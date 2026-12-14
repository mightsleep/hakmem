//! Instruction sets as values: pick one where a hot loop starts, pass it
//! down, and the primitives inside compile to its instructions.
//!
//! A token is a zero-sized proof that the CPU has a set of features.
//! [`Portable`] and [`Native`] exist everywhere; `X86V2`, `X86V3` and `X86V4` (x86) only come out
//! of [`detect`] (or an `unsafe` promise). [`Isa::run`] runs a closure
//! compiled with the token's features, and [`dispatch!`](crate::dispatch)
//! does the detection and the `run` in one go:
//!
//! ```
//! use hakmem::isa::Isa;
//!
//! fn gather<I: Isa>(cpu: I, xs: &[u64], mask: u64) -> u64 {
//!     xs.iter().fold(0, |a, &x| a ^ cpu.pext(x, mask))
//! }
//!
//! let xs = [0b1011u64, 0b0110];
//! let r = hakmem::dispatch!(|cpu| gather(cpu, &xs, 0b0110));
//! assert_eq!(r, 0b01 ^ 0b11);
//! ```
//!
//! Detection happens once per `dispatch!`, so it belongs above the loop,
//! not in it. Everything the closure calls has to inline into it: a
//! helper kept out of line (`#[inline(never)]`, or too big for LLVM's
//! taste) is compiled without the features, and each primitive in it
//! becomes a call. Design notes, section 3.
//!
//! The closure itself is such a helper, and a long one stays out of line
//! whatever it is told. A body of more than a screen is a [`Kernel`],
//! through [`Level::call`].

// `inline(always)` on everything a token does: a primitive that stays out
// of line is compiled without the features, which is the whole bug.
#![allow(clippy::inline_always)]

use core::fmt::Debug;

use crate::word::{
    compress_broadword, expand_broadword, select_broadword64, xor_smear, xor_smear_down,
};

mod sealed {
    pub trait Sealed {}
}

/// A body for a token, as a type: what [`Isa::call`] and [`Level::call`]
/// run where a closure will not do.
///
/// A closure handed to [`Isa::run`] is a function of its own, with no
/// target feature until LLVM inlines it into the one that has them, and
/// nothing can make LLVM do so: past some length it stays a call, the
/// whole body is compiled for the baseline, and every intrinsic in it is
/// a call as well. It still computes the same; a kernel of a few hundred
/// operations ran twenty times slower. A method can be told: write
/// `#[inline(always)]` on [`run`](Self::run), and on every function it
/// calls that takes the token.
///
/// ```
/// use hakmem::Lanes;
/// use hakmem::isa::{Isa, Kernel};
///
/// struct Spaces<'a>(&'a [u8; 64]);
///
/// impl Kernel for Spaces<'_> {
///     type Output = u64;
///     #[inline(always)]
///     fn run<I: Isa>(self, cpu: I) -> u64 {
///         I::U8x64::load(cpu, self.0)
///             .cmp_eq(I::U8x64::splat(cpu, b' '))
///             .to_bitmask()
///     }
/// }
///
/// let text = [b' '; 64];
/// assert_eq!(hakmem::isa::detect().call(Spaces(&text)), u64::MAX);
/// ```
pub trait Kernel {
    /// What the kernel gives back.
    type Output;

    /// The body. `#[inline(always)]` in every implementation: without it
    /// the trait is a closure again.
    fn run<I: Isa>(self, cpu: I) -> Self::Output;
}

/// A set of CPU features, as a zero-sized value that proves the CPU has
/// them. Sealed: the levels are hakmem's.
///
/// The per-width methods are the hooks [`Word`](crate::Word) routes
/// through; the generic ones (`pext`, `select`, ...) are what code reads.
pub trait Isa:
    Copy + Eq + core::hash::Hash + Send + Sync + Debug + 'static + sealed::Sealed
{
    /// Sixteen byte lanes with this token's instructions: a PSHUFB register
    /// on x86 with SSSE3, NEON on aarch64, two SWAR words elsewhere.
    type U8x16: crate::lanes::Lanes<Isa = Self, Bitmask = u16>;
    /// Thirty-two byte lanes with this token's instructions: two
    /// [`U8x16`](Self::U8x16) side by side.
    type U8x32: crate::lanes::Lanes<Isa = Self, Bitmask = u32>;
    /// Sixty-four byte lanes with this token's instructions: two
    /// [`U8x32`](Self::U8x32) side by side.
    type U8x64: crate::lanes::Lanes<Isa = Self, Bitmask = u64>;

    /// `f`, compiled with this token's target features. Everything `f`
    /// inlines gets them too.
    fn run<R>(self, f: impl FnOnce(Self) -> R) -> R;

    /// `kernel`, compiled with this token's target features: [`run`] for a
    /// body too long for a closure. See [`Kernel`].
    ///
    /// [`run`]: Self::run
    fn call<K: Kernel>(self, kernel: K) -> K::Output;

    #[doc(hidden)]
    fn pext_u32(self, x: u32, mask: u32) -> u32;
    #[doc(hidden)]
    fn pext_u64(self, x: u64, mask: u64) -> u64;
    #[doc(hidden)]
    fn pdep_u32(self, x: u32, mask: u32) -> u32;
    #[doc(hidden)]
    fn pdep_u64(self, x: u64, mask: u64) -> u64;
    /// The even and the odd bits of `x`, each compacted: a Morton decode.
    /// Two PEXT where the level has them; otherwise one ladder over a
    /// `u64` holding both halves.
    #[doc(hidden)]
    #[inline(always)]
    fn unzip_u32(self, x: u32) -> (u32, u32) {
        crate::word::unzip_broadword(x)
    }
    /// The same for a `u64`: two PEXT, or the gathering ladder twice, the
    /// odd bits shifted down first.
    #[doc(hidden)]
    #[inline(always)]
    fn unzip_u64(self, x: u64) -> (u64, u64) {
        (
            crate::word::gather_even_u64(x),
            crate::word::gather_even_u64(x >> 1),
        )
    }
    #[doc(hidden)]
    fn select_u64(self, x: u64, k: u32) -> u32;
    #[doc(hidden)]
    fn xor_scan_u64(self, x: u64) -> u64;
    #[doc(hidden)]
    fn xor_scan_down_u64(self, x: u64) -> u64;

    /// [`Word::pext`](crate::Word::pext) with this token's instructions.
    #[inline(always)]
    fn pext<W: crate::Word>(self, x: W, mask: W) -> W {
        x.pext_in(mask, self)
    }
    /// [`Word::pdep`](crate::Word::pdep) with this token's instructions.
    #[inline(always)]
    fn pdep<W: crate::Word>(self, x: W, mask: W) -> W {
        x.pdep_in(mask, self)
    }
    /// [`Word::unzip`](crate::Word::unzip) with this token's instructions.
    #[inline(always)]
    fn unzip<W: crate::Word>(self, x: W) -> (W, W) {
        x.unzip_in(self)
    }
    /// [`Word::zip`](crate::Word::zip) with this token's instructions.
    #[inline(always)]
    fn zip<W: crate::Word>(self, a: W, b: W) -> W {
        a.zip_in(b, self)
    }
    /// [`Bits::select`](crate::Bits::select) with this token's instructions.
    #[inline(always)]
    fn select<W: crate::Word>(self, x: W, k: u32) -> Option<u32> {
        (k < x.count_ones()).then(|| x.select_lowest_in(k, self))
    }
    /// [`Word::xor_scan`](crate::Word::xor_scan) with this token's instructions.
    #[inline(always)]
    fn xor_scan<W: crate::Word>(self, x: W) -> W {
        x.xor_scan_in(self)
    }
    /// [`Word::xor_scan_down`](crate::Word::xor_scan_down) with this
    /// token's instructions.
    #[inline(always)]
    fn xor_scan_down<W: crate::Word>(self, x: W) -> W {
        x.xor_scan_down_in(self)
    }
}

/// No features: the broadword definitions, everywhere.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq, Hash)]
pub struct Portable;

impl sealed::Sealed for Portable {}

impl Isa for Portable {
    type U8x16 = crate::lanes::Swar16<Self>;
    type U8x32 = crate::lanes::Pair<Self::U8x16>;
    type U8x64 = crate::lanes::Pair<Self::U8x32>;
    #[inline(always)]
    fn run<R>(self, f: impl FnOnce(Self) -> R) -> R {
        f(self)
    }
    #[inline(always)]
    fn call<K: Kernel>(self, kernel: K) -> K::Output {
        kernel.run(self)
    }
    #[inline(always)]
    fn pext_u32(self, x: u32, mask: u32) -> u32 {
        compress_broadword(x, mask)
    }
    #[inline(always)]
    fn pext_u64(self, x: u64, mask: u64) -> u64 {
        compress_broadword(x, mask)
    }
    #[inline(always)]
    fn pdep_u32(self, x: u32, mask: u32) -> u32 {
        expand_broadword(x, mask)
    }
    #[inline(always)]
    fn pdep_u64(self, x: u64, mask: u64) -> u64 {
        expand_broadword(x, mask)
    }
    #[inline(always)]
    fn select_u64(self, x: u64, k: u32) -> u32 {
        select_broadword64(x, k)
    }
    #[inline(always)]
    fn xor_scan_u64(self, x: u64) -> u64 {
        xor_smear(x)
    }
    #[inline(always)]
    fn xor_scan_down_u64(self, x: u64) -> u64 {
        xor_smear_down(x)
    }
}

/// What the build proves, primitive by primitive.
///
/// PEXT where `target_feature = "bmi2"`, PCLMULQDQ where `"pclmulqdq"`,
/// broadword elsewhere or with the `portable` feature. The methods on
/// words (`x.select(k)`) are this token. `run` changes nothing.
#[derive(Clone, Copy, Debug, Default, PartialEq, Eq, Hash)]
pub struct Native;

impl sealed::Sealed for Native {}

/// The build has BMI2, and the hardware path is not turned off.
macro_rules! native_bmi2 {
    ($hw:expr, $sw:expr) => {{
        #[cfg(all(
            target_arch = "x86_64",
            target_feature = "bmi2",
            not(feature = "portable")
        ))]
        {
            // SAFETY: the build enables BMI2 for every function (the cfg
            // on this arm); rustc still wants it said.
            unsafe { $hw }
        }
        #[cfg(not(all(
            target_arch = "x86_64",
            target_feature = "bmi2",
            not(feature = "portable")
        )))]
        {
            $sw
        }
    }};
}

/// The build has PCLMULQDQ, and the hardware path is not turned off.
macro_rules! native_clmul {
    ($hw:expr, $sw:expr) => {{
        #[cfg(all(
            target_arch = "x86_64",
            target_feature = "pclmulqdq",
            not(feature = "portable")
        ))]
        {
            // SAFETY: the build enables PCLMULQDQ for every function (the
            // cfg on this arm); rustc still wants it said.
            unsafe { $hw }
        }
        #[cfg(not(all(
            target_arch = "x86_64",
            target_feature = "pclmulqdq",
            not(feature = "portable")
        )))]
        {
            $sw
        }
    }};
}

// A build-wide target feature does not make a `#[target_feature]` call
// safe: rustc wants the feature on the calling function, which a trait
// method cannot carry. The `cfg` is the proof instead.
#[allow(unsafe_code)]
impl Isa for Native {
    type U8x16 = crate::lanes::NativeU8x16;
    type U8x32 = crate::lanes::NativeU8x32;
    type U8x64 = crate::lanes::NativeU8x64;
    #[inline(always)]
    fn run<R>(self, f: impl FnOnce(Self) -> R) -> R {
        f(self)
    }
    #[inline(always)]
    fn call<K: Kernel>(self, kernel: K) -> K::Output {
        kernel.run(self)
    }
    #[inline(always)]
    fn pext_u32(self, x: u32, mask: u32) -> u32 {
        native_bmi2!(
            crate::x86::bmi2::pext_u32(x, mask),
            compress_broadword(x, mask)
        )
    }
    #[inline(always)]
    fn pext_u64(self, x: u64, mask: u64) -> u64 {
        native_bmi2!(
            crate::x86::bmi2::pext_u64(x, mask),
            compress_broadword(x, mask)
        )
    }
    #[inline(always)]
    fn pdep_u32(self, x: u32, mask: u32) -> u32 {
        native_bmi2!(
            crate::x86::bmi2::pdep_u32(x, mask),
            expand_broadword(x, mask)
        )
    }
    #[inline(always)]
    fn unzip_u32(self, x: u32) -> (u32, u32) {
        native_bmi2!(
            (
                crate::x86::bmi2::pext_u32(x, 0x5555_5555),
                crate::x86::bmi2::pext_u32(x, 0xAAAA_AAAA)
            ),
            crate::word::unzip_broadword(x)
        )
    }
    #[inline(always)]
    fn unzip_u64(self, x: u64) -> (u64, u64) {
        native_bmi2!(
            (
                crate::x86::bmi2::pext_u64(x, 0x5555_5555_5555_5555),
                crate::x86::bmi2::pext_u64(x, 0xAAAA_AAAA_AAAA_AAAA)
            ),
            (
                crate::word::gather_even_u64(x),
                crate::word::gather_even_u64(x >> 1)
            )
        )
    }
    #[inline(always)]
    #[allow(clippy::cast_possible_truncation)]
    fn pdep_u64(self, x: u64, mask: u64) -> u64 {
        native_bmi2!(
            crate::x86::bmi2::pdep_u64(x, mask),
            native_clmul!(
                if mask == 0x5555_5555_5555_5555 {
                    // `x as u32` keeps the 32 bits that `0x5555_5555_5555_5555` deposits.
                    crate::x86::pclmulqdq::dilate2_u64(x as u32)
                } else {
                    expand_broadword(x, mask)
                },
                expand_broadword(x, mask)
            )
        )
    }
    #[inline(always)]
    fn select_u64(self, x: u64, k: u32) -> u32 {
        native_bmi2!(crate::x86::bmi2::select_u64(x, k), select_broadword64(x, k))
    }
    #[inline(always)]
    fn xor_scan_u64(self, x: u64) -> u64 {
        native_clmul!(crate::x86::pclmulqdq::xor_scan_u64(x), xor_smear(x))
    }
    #[inline(always)]
    fn xor_scan_down_u64(self, x: u64) -> u64 {
        native_clmul!(
            crate::x86::pclmulqdq::xor_scan_down_u64(x),
            xor_smear_down(x)
        )
    }
}

/// One x86 level: a token that only detection (or an `unsafe` promise)
/// makes, the trampoline under its features, the primitives through the
/// leaves, and its 16-lane carrier. The levels differ in their feature
/// string and in GFNI, nothing else.
#[cfg(all(target_arch = "x86_64", target_feature = "sse2"))]
macro_rules! x86_level {
    (
        $(#[$doc:meta])*
        $module:ident, $name:ident, $features:literal, $detect:path, gfni = $gfni:literal, bmi2 = $bmi2:literal, clmul = $clmul:literal,
        u8x32 = $x32:ty, u8x64 = $x64:ty
    ) => {
        #[allow(unsafe_code)]
        mod $module {
            use super::{Isa, X86Level, sealed};
            use crate::x86::{bmi2, pclmulqdq};

            $(#[$doc])*
            #[derive(Clone, Copy, PartialEq, Eq, Hash)]
            pub struct $name(());

            impl core::fmt::Debug for $name {
                // Debug output, not a hot path.
                #[allow(clippy::missing_inline_in_public_items)]
                fn fmt(&self, f: &mut core::fmt::Formatter<'_>) -> core::fmt::Result {
                    f.write_str(stringify!($name))
                }
            }

            impl $name {
                /// The token, if the CPU and the OS have every feature of
                /// the level (the OS: it saves the vector registers).
                #[inline]
                #[must_use]
                pub fn detect() -> Option<Self> {
                    $detect().then_some(Self(()))
                }

                /// The token, unchecked.
                ///
                /// # Safety
                ///
                /// The CPU has every feature in `FEATURES` and the OS saves
                /// the registers they use.
                #[inline]
                #[must_use]
                pub const unsafe fn new_unchecked() -> Self {
                    Self(())
                }

                /// The `target_feature` string of the level.
                pub const FEATURES: &str = $features;
            }

            impl sealed::Sealed for $name {}

            // SAFETY, for every method: the token exists, so the CPU has
            // the level's features (`detect` or the caller of
            // `new_unchecked` said so), and a leaf is called only where the
            // level has its feature (`bmi2`, `clmul` below).
            impl Isa for $name {
                type U8x16 = crate::lanes::X86x16<Self>;
                type U8x32 = $x32;
                type U8x64 = $x64;
                #[inline]
                fn run<R>(self, f: impl FnOnce(Self) -> R) -> R {
                    #[target_feature(enable = $features)]
                    #[inline]
                    fn trampoline<R>(cpu: $name, f: impl FnOnce($name) -> R) -> R {
                        f(cpu)
                    }
                    // SAFETY: see above.
                    unsafe { trampoline(self, f) }
                }
                #[inline]
                fn call<K: $crate::isa::Kernel>(self, kernel: K) -> K::Output {
                    #[target_feature(enable = $features)]
                    #[inline]
                    fn trampoline<K: $crate::isa::Kernel>(cpu: $name, kernel: K) -> K::Output {
                        kernel.run(cpu)
                    }
                    // SAFETY: see above.
                    unsafe { trampoline(self, kernel) }
                }
                #[inline(always)]
                fn pext_u32(self, x: u32, mask: u32) -> u32 {
                    // SAFETY: see above.
                    if $bmi2 { unsafe { bmi2::pext_u32(x, mask) } } else { crate::word::compress_broadword(x, mask) }
                }
                #[inline(always)]
                fn pext_u64(self, x: u64, mask: u64) -> u64 {
                    // SAFETY: see above.
                    if $bmi2 { unsafe { bmi2::pext_u64(x, mask) } } else { crate::word::compress_broadword(x, mask) }
                }
                #[inline(always)]
                fn pdep_u32(self, x: u32, mask: u32) -> u32 {
                    // SAFETY: see above.
                    if $bmi2 { unsafe { bmi2::pdep_u32(x, mask) } } else { crate::word::expand_broadword(x, mask) }
                }
                #[inline(always)]
                fn unzip_u32(self, x: u32) -> (u32, u32) {
                    // SAFETY: see above.
                    if $bmi2 { unsafe { (bmi2::pext_u32(x, 0x5555_5555), bmi2::pext_u32(x, 0xAAAA_AAAA)) } } else { crate::word::unzip_broadword(x) }
                }
                #[inline(always)]
                fn unzip_u64(self, x: u64) -> (u64, u64) {
                    const EVEN: u64 = 0x5555_5555_5555_5555;
                    // SAFETY: see above.
                    if $bmi2 { unsafe { (bmi2::pext_u64(x, EVEN), bmi2::pext_u64(x, !EVEN)) } } else { (crate::word::gather_even_u64(x), crate::word::gather_even_u64(x >> 1)) }
                }
                #[inline(always)]
                #[allow(clippy::cast_possible_truncation)]
                fn pdep_u64(self, x: u64, mask: u64) -> u64 {
                    // SAFETY: see above.
                    if $bmi2 {
                        unsafe { bmi2::pdep_u64(x, mask) }
                    } else if $clmul && mask == 0x5555_5555_5555_5555 {
                        unsafe { pclmulqdq::dilate2_u64(x as u32) }
                    } else {
                        crate::word::expand_broadword(x, mask)
                    }
                }
                #[inline(always)]
                fn select_u64(self, x: u64, k: u32) -> u32 {
                    // SAFETY: see above.
                    if $bmi2 { unsafe { bmi2::select_u64(x, k) } } else { crate::word::select_broadword64(x, k) }
                }
                #[inline(always)]
                fn xor_scan_u64(self, x: u64) -> u64 {
                    // SAFETY: see above.
                    if $clmul { unsafe { pclmulqdq::xor_scan_u64(x) } } else { crate::word::xor_smear(x) }
                }
                #[inline(always)]
                fn xor_scan_down_u64(self, x: u64) -> u64 {
                    // SAFETY: see above.
                    if $clmul { unsafe { pclmulqdq::xor_scan_down_u64(x) } } else { crate::word::xor_smear_down(x) }
                }
            }

            impl X86Level for $name {
                const GFNI: bool = $gfni;
                #[inline]
                unsafe fn assume() -> Self {
                    Self(())
                }
            }
        }

        pub use $module::$name;
    };
}

#[cfg(all(target_arch = "x86_64", target_feature = "sse2"))]
x86_level! {
    /// x86-64-v3 and PCLMULQDQ: Haswell, Zen 1 and later.
    ///
    /// PEXT, PDEP and the carry-less scan; POPCNT, TZCNT and LZCNT for
    /// everything the compiler derives; the AVX2 batch kernels.
    /// PCLMULQDQ is in no psABI level; every CPU with v3 we know of has
    /// it, and the check asks anyway.
    x86v3, X86V3,
    "sse3,ssse3,sse4.1,sse4.2,popcnt,cmpxchg16b,avx,avx2,bmi1,bmi2,fma,lzcnt,movbe,f16c,xsave,pclmulqdq",
    crate::cpu::x86v3, gfni = false, bmi2 = true, clmul = true,
    u8x32 = crate::lanes::X86x32<Self>, u8x64 = crate::lanes::Pair<Self::U8x32>
}

#[cfg(all(target_arch = "x86_64", target_feature = "sse2"))]
x86_level! {
    /// x86-64-v4 with VBMI, VBMI2, BITALG, VPOPCNTDQ and GFNI: Ice Lake,
    /// Zen 4 and later.
    ///
    /// Everything [`X86V3`](super::X86V3) has, the AVX-512 VBMI batch kernels, and
    /// byte maps in one `gf2p8affineqb` (shifts, rotates and bit reversal
    /// of the lanes included). VBMI2, BITALG and VPOPCNTDQ are here for
    /// the caller's kernels under the token (`vpcompressb`,
    /// `vpshufbitqmb`, `vpopcnt`): every CPU with VBMI and GFNI has them.
    x86v4, X86V4,
    "sse3,ssse3,sse4.1,sse4.2,popcnt,cmpxchg16b,avx,avx2,bmi1,bmi2,fma,lzcnt,movbe,f16c,xsave,pclmulqdq,avx512f,avx512dq,avx512cd,avx512bw,avx512vl,avx512vbmi,avx512vbmi2,avx512bitalg,avx512vpopcntdq,gfni",
    crate::cpu::x86v4, gfni = true, bmi2 = true, clmul = true,
    u8x32 = crate::lanes::X86x32<Self>, u8x64 = crate::lanes::X86x64<Self>
}

#[cfg(all(target_arch = "x86_64", target_feature = "sse2"))]
x86_level! {
    /// x86-64-v2: Nehalem, Bulldozer, Silvermont and later.
    ///
    /// POPCNT for every count the compiler derives and PSHUFB for the
    /// lanes; no BMI2 and no PCLMULQDQ, so PEXT, PDEP, select and the scans
    /// stay broadword, and no batch kernel.
    x86v2, X86V2,
    "sse3,ssse3,sse4.1,sse4.2,popcnt,cmpxchg16b",
    crate::cpu::x86v2, gfni = false, bmi2 = false, clmul = false,
    u8x32 = crate::lanes::Pair<Self::U8x16>, u8x64 = crate::lanes::Pair<Self::U8x32>
}

/// The levels, as one value to match on.
#[derive(Clone, Copy, Debug, PartialEq, Eq, Hash)]
pub enum Level {
    /// [`Portable`].
    Portable(Portable),
    /// `X86V3`, on x86.
    #[cfg(all(target_arch = "x86_64", target_feature = "sse2"))]
    X86V3(X86V3),
    /// `X86V2`, on x86.
    #[cfg(all(target_arch = "x86_64", target_feature = "sse2"))]
    X86V2(X86V2),
    /// `X86V4`, on x86.
    #[cfg(all(target_arch = "x86_64", target_feature = "sse2"))]
    X86V4(X86V4),
    /// [`Native`], when the build already proves as much as the CPU has
    /// to offer: a token would compile the body for less than the build
    /// has (x86-64-v3 where the build says Zen 5, and AVX-512 lost).
    Native(Native),
}

impl Level {
    /// `kernel` with a token of this level, compiled once per level: what
    /// [`dispatch!`](crate::dispatch) does for a closure. Above the loop,
    /// not in it.
    #[inline]
    pub fn call<K: Kernel>(self, kernel: K) -> K::Output {
        match self {
            Self::Portable(t) => t.call(kernel),
            #[cfg(all(target_arch = "x86_64", target_feature = "sse2"))]
            Self::X86V2(t) => t.call(kernel),
            #[cfg(all(target_arch = "x86_64", target_feature = "sse2"))]
            Self::X86V3(t) => t.call(kernel),
            #[cfg(all(target_arch = "x86_64", target_feature = "sse2"))]
            Self::X86V4(t) => t.call(kernel),
            Self::Native(t) => t.call(kernel),
        }
    }
}

/// The level a dispatch should run.
///
/// The higher of what the build proves and what the CPU has: a token
/// where the CPU has more than the build, [`Level::Native`] where the
/// build already has it all. With the `portable` feature, on soft-float
/// targets (kernels), and under Miri without the features in the build,
/// [`Level::Portable`].
///
/// The CPU is asked once a process and the answer cached, as
/// `std::is_x86_feature_detected!` caches it: every CPU the process runs
/// on is taken to have the same features, which x86 operating systems
/// and firmware keep true.
#[inline]
#[must_use]
// A constant in some builds, CPUID in the rest.
#[allow(clippy::missing_const_for_fn)]
#[allow(unsafe_code)]
pub fn detect() -> Level {
    #[cfg(all(
        target_arch = "x86_64",
        target_feature = "sse2",
        not(feature = "portable")
    ))]
    {
        use crate::cpu::{self, x86v2_in_build, x86v3_in_build, x86v4_in_build};
        if x86v4_in_build() {
            return Level::Native(Native);
        }
        // One load of the cache for both questions.
        let has = cpu::levels();
        if has & cpu::X86V4 != 0 {
            // SAFETY: the CPU has the level, `cpu` just said so.
            return Level::X86V4(unsafe { X86V4::new_unchecked() });
        }
        if x86v3_in_build() {
            return Level::Native(Native);
        }
        if has & cpu::X86V3 != 0 {
            // SAFETY: as above.
            return Level::X86V3(unsafe { X86V3::new_unchecked() });
        }
        if x86v2_in_build() {
            return Level::Native(Native);
        }
        if has & cpu::X86V2 != 0 {
            // SAFETY: as above.
            return Level::X86V2(unsafe { X86V2::new_unchecked() });
        }
    }
    // NEON is in every aarch64 build that has floats at all: the build proves all there is.
    #[cfg(all(
        target_arch = "aarch64",
        target_feature = "neon",
        not(feature = "portable"),
        not(miri)
    ))]
    {
        return Level::Native(Native);
    }
    #[allow(unreachable_code)]
    Level::Portable(Portable)
}

/// Every level this CPU has, lowest first, and [`Level::Native`] where
/// the build proves a level of its own: for tests that want each path
/// the machine can run.
// Once per bit vector or per process, not per query.
#[allow(clippy::missing_inline_in_public_items)]
pub fn available() -> impl Iterator<Item = Level> {
    let top = detect();
    #[cfg(all(target_arch = "x86_64", target_feature = "sse2"))]
    let (v2, v3, v4) = (
        X86V2::detect().map(Level::X86V2),
        X86V3::detect().map(Level::X86V3),
        X86V4::detect().map(Level::X86V4),
    );
    #[cfg(not(all(target_arch = "x86_64", target_feature = "sse2")))]
    let (v2, v3, v4) = (None, None, None);
    [
        Some(Level::Portable(Portable)),
        v2,
        v3,
        v4,
        matches!(top, Level::Native(_)).then_some(top),
    ]
    .into_iter()
    .flatten()
}

/// Which batch kernels a call may run: the level's, and whatever the
/// build proves on its own (a build with `+avx2` and no rest of
/// x86-64-v3, as the Miri cells are, still runs the AVX2 kernels).
#[cfg(all(
    target_arch = "x86_64",
    target_feature = "sse2",
    not(feature = "portable")
))]
#[derive(Clone, Copy)]
pub(crate) struct Batch {
    /// AVX2, with the OS saving `ymm`.
    pub avx2: bool,
    /// AVX-512 F, BW and VBMI, with the OS saving `zmm`.
    pub vbmi: bool,
    /// And GFNI.
    pub vbmi_gfni: bool,
}

#[cfg(all(
    target_arch = "x86_64",
    target_feature = "sse2",
    not(feature = "portable")
))]
#[inline]
pub(crate) fn batch() -> Batch {
    let level = detect();
    let v4 = matches!(level, Level::X86V4(_));
    let v3 = v4 || matches!(level, Level::X86V3(_));
    let vbmi = cfg!(all(
        target_feature = "avx512f",
        target_feature = "avx512bw",
        target_feature = "avx512vbmi"
    ));
    Batch {
        avx2: v3 || cfg!(target_feature = "avx2"),
        vbmi: v4 || vbmi,
        vbmi_gfni: v4 || (vbmi && cfg!(target_feature = "gfni")),
    }
}

/// Detects the level once (or takes one) and runs the body with a token
/// of it, compiled once per level.
///
/// ```
/// use hakmem::isa::{Isa, Level};
///
/// let x = 0b1011_0100u64;
/// assert_eq!(hakmem::dispatch!(|cpu| cpu.select(x, 2)), Some(5));
/// for level in hakmem::isa::available() {
///     assert_eq!(hakmem::dispatch!(level, |cpu| cpu.pext(x, 0xF0)), 0b1011);
/// }
/// ```
#[macro_export]
macro_rules! dispatch {
    (|$cpu:ident| $body:expr) => {
        $crate::dispatch!($crate::isa::detect(), |$cpu| $body)
    };
    ($level:expr, |$cpu:ident| $body:expr) => {
        match $level {
            $crate::isa::Level::Portable(t) => $crate::isa::Isa::run(t, |$cpu| $body),
            #[cfg(all(target_arch = "x86_64", target_feature = "sse2"))]
            $crate::isa::Level::X86V3(t) => $crate::isa::Isa::run(t, |$cpu| $body),
            #[cfg(all(target_arch = "x86_64", target_feature = "sse2"))]
            $crate::isa::Level::X86V4(t) => $crate::isa::Isa::run(t, |$cpu| $body),
            $crate::isa::Level::Native(t) => $crate::isa::Isa::run(t, |$cpu| $body),
            // Last, so the closures of the other arms keep their numbers.
            #[cfg(all(target_arch = "x86_64", target_feature = "sse2"))]
            $crate::isa::Level::X86V2(t) => $crate::isa::Isa::run(t, |$cpu| $body),
        }
    };
}

/// The x86 levels with SSSE3, which is what [`X86x16`](crate::lanes::X86x16)
/// needs. Sealed like [`Isa`].
#[cfg(all(target_arch = "x86_64", target_feature = "sse2"))]
#[allow(unsafe_code)]
pub trait X86Level: Isa {
    /// The level has GFNI: byte maps are one `gf2p8affineqb`.
    const GFNI: bool;

    /// The token, from a value that already proves the level (a carrier
    /// of it exists).
    ///
    /// # Safety
    ///
    /// The CPU has the level's features.
    #[doc(hidden)]
    unsafe fn assume() -> Self;
}

// `Native` is an x86 level with SSSE3 when the build says so.
#[cfg(all(
    target_arch = "x86_64",
    target_feature = "ssse3",
    not(feature = "portable")
))]
#[allow(unsafe_code)]
impl X86Level for Native {
    const GFNI: bool = cfg!(target_feature = "gfni");
    #[inline]
    unsafe fn assume() -> Self {
        Self
    }
}

/// The x86 levels with AVX2, which is what
/// [`X86x32`](crate::lanes::X86x32) needs. Sealed like [`Isa`].
#[cfg(all(target_arch = "x86_64", target_feature = "sse2"))]
pub trait X86Avx2: X86Level {}

/// The x86 levels with AVX-512 BW, VBMI and GFNI, which is what
/// [`X86x64`](crate::lanes::X86x64) needs. Sealed like [`Isa`].
#[cfg(all(target_arch = "x86_64", target_feature = "sse2"))]
pub trait X86Avx512: X86Avx2 {}

#[cfg(all(target_arch = "x86_64", target_feature = "sse2"))]
impl X86Avx2 for X86V3 {}
#[cfg(all(target_arch = "x86_64", target_feature = "sse2"))]
impl X86Avx2 for X86V4 {}
#[cfg(all(target_arch = "x86_64", target_feature = "sse2"))]
impl X86Avx512 for X86V4 {}

// `Native` is one of them when the build says so.
#[cfg(all(
    target_arch = "x86_64",
    target_feature = "avx2",
    not(feature = "portable")
))]
impl X86Avx2 for Native {}
#[cfg(all(
    target_arch = "x86_64",
    target_feature = "avx512bw",
    target_feature = "avx512vbmi",
    target_feature = "gfni",
    not(feature = "portable")
))]
impl X86Avx512 for Native {}
