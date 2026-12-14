//! Byte lanes: the SIMD half of the algebra, on stable Rust.
//!
//! [`Word`] treats a register as one number, so a carry runs the whole
//! width. [`Lanes`] treats it as `LANES` independent bytes: nothing
//! crosses a lane. The two meet at [`Lanes::to_bitmask`], which turns a
//! lane mask into a [`Word`] with one bit per lane; from there the carry
//! tricks of [`Bits`] take over. That boundary is where simdjson's first
//! stage hands its masks to its second.
//!
//! [`U8x8`] is eight lanes in a `u64` by SWAR, always
//! available and the one the exhaustive tests run on. Sixteen lanes come
//! per instruction set: `X86x16` in an XMM register at an x86 level with
//! SSSE3, `Neon16` on aarch64, [`Swar16`] as two `U8x8` halves anywhere.
//! [`U8x16`] is the one the build proves, and `U8x16::load(bytes)` needs
//! nothing more; under a token from [`crate::isa`], `I::U8x16` is that
//! level's, made with `I::U8x16::load(cpu, bytes)`.
//!
//! Wider is the same trait. [`U8x32`] and [`U8x64`] are a YMM and a ZMM
//! register where the level has AVX2 or AVX-512 (`X86x32`, `X86x64`), and
//! a [`Pair`] of the narrower carrier anywhere else; `I::U8x32` and
//! `I::U8x64` under a token. Every operation keeps its meaning over the
//! whole register: `shuffle` reaches all 64 lanes, where the instruction
//! named after it reaches sixteen.
//!
//! A carrier's value is a proof that the CPU has its instructions, which
//! is why the [`Lanes`] constructors take the token and why the intrinsic
//! calls, the crate's only `unsafe` besides [`Word`]'s, are sound.
//!
//! The one lane instruction that has no scalar sibling is the 16-entry
//! table lookup ([`Lanes::lut16`], PSHUFB / `tbl`): two of them, one on
//! each nibble, classify a byte into any set in three operations.
//! simdjson's structural and whitespace masks are exactly that:
//!
//! ```
//! use hakmem::lanes::{Lanes, U8x16};
//!
//! // Bit per high nibble on the right, per low nibble on the left; a
//! // byte is in the set iff the two tables share a bit. Bits 0..4 mark
//! // the structural characters `{ } [ ] : ,`, bits 4..6 whitespace.
//! const LO: [u8; 16] = [16, 0, 0, 0, 0, 0, 0, 0, 0, 32, 34, 12, 1, 44, 0, 0];
//! const HI: [u8; 16] = [32, 0, 17, 2, 0, 4, 0, 8, 0, 0, 0, 0, 0, 0, 0, 0];
//!
//! fn classify(block: U8x16) -> (u16, u16) {
//!     let class = block.lut16_nibbles(LO, HI);
//!     let structural = class.and(U8x16::splat(15)).cmp_eq(U8x16::zero()).not();
//!     let whitespace = class.and(U8x16::splat(48)).cmp_eq(U8x16::zero()).not();
//!     (structural.to_bitmask(), whitespace.to_bitmask())
//! }
//!
//! let (structural, whitespace) = classify(U8x16::load(b"{\"a\": [1, 2]}   "));
//! assert_eq!(structural, 0b0001_1001_0101_0001);
//! assert_eq!(whitespace, 0b1110_0010_0010_0000);
//!
//! // The tables are right for every byte, not just these sixteen.
//! for c in 0..=255u8 {
//!     let (s, w) = classify(U8x16::splat(c));
//!     assert_eq!(s == u16::MAX, b"{}[]:,".contains(&c), "{c:#04x}");
//!     assert_eq!(w == u16::MAX, b" \t\n\r".contains(&c), "{c:#04x}");
//! }
//! ```
//!
//! The second lane instruction without a scalar sibling is GFNI's
//! `gf2p8affineqb`, an 8×8 bit matrix applied to every byte:
//! [`Lanes::affine`] with an [`Affine8`], the map that every byte
//! shift, rotate, reversal, and any composition of them, is an instance
//! of. Without GFNI the same map is two nibble lookups by linearity,
//! which is why `lut16` is the primitive and `affine` is provided.

// `inline(always)` on every operation of a carrier, as on everything a token
// does: one that stays out of line is compiled without the features and
// its intrinsics become calls. A long kernel is where LLVM leaves them out.
#![allow(clippy::inline_always)]

use crate::affine::Affine8;
use crate::bits::Bits;
use crate::isa::{Isa, Portable};
use crate::word::Word;

/// The provided methods' scratch, checked against [`Lanes::LANES`] at
/// compile time.
const fn scratch<L: Lanes>() -> [u8; 64] {
    const { assert!(L::LANES <= 64, "Lanes: more than 64 lanes") };
    [0; 64]
}

mod sealed {
    pub trait Sealed {}
}

/// `LANES` independent 8-bit lanes in one register.
///
/// Required methods are the instructions a carrier has; the provided
/// ones are compositions with the same laws everywhere. Compares yield
/// masks, `0xFF` or `0x00` per lane, so they chain with `and` / `or` /
/// `not` and fold into a [`Word`] with [`to_bitmask`](Self::to_bitmask).
///
/// Sealed: a carrier is the registers of a level, and the levels are
/// hakmem's ([`Isa`]). A [`Word`] has laws a foreign carrier can meet;
/// lanes have instructions.
pub trait Lanes: Copy + Eq + core::fmt::Debug + sealed::Sealed {
    /// Number of lanes, at most 64: the provided methods work in a
    /// 64-byte scratch. AVX-512 fits, and so does a compile error.
    const LANES: usize;
    /// The word [`to_bitmask`](Self::to_bitmask) produces: one bit per lane.
    type Bitmask: Word;
    /// The instruction set the lanes are in. A value of a carrier proves
    /// the CPU has it, which is why the constructors take the token.
    type Isa: Isa;

    /// The token of the lanes' instruction set.
    #[must_use]
    fn isa(self) -> Self::Isa;

    /// `b` in every lane.
    #[must_use]
    fn splat(isa: Self::Isa, b: u8) -> Self;
    /// Lanes from `LANES` bytes, lane 0 first.
    ///
    /// # Panics
    ///
    /// If `bytes.len() != LANES`.
    #[must_use]
    fn load(isa: Self::Isa, bytes: &[u8]) -> Self;
    /// Lane `i`.
    ///
    /// # Panics
    ///
    /// If `i >= LANES`.
    #[must_use]
    fn lane(self, i: usize) -> u8;

    /// Bitwise AND.
    #[must_use]
    fn and(self, other: Self) -> Self;
    /// Bitwise OR.
    #[must_use]
    fn or(self, other: Self) -> Self;
    /// Bitwise XOR.
    #[must_use]
    fn xor(self, other: Self) -> Self;
    /// Bitwise NOT.
    #[must_use]
    fn not(self) -> Self;
    /// Wrapping add per lane; no carry leaves a lane.
    #[must_use]
    fn add(self, other: Self) -> Self;
    /// Wrapping subtract per lane; no borrow leaves a lane.
    #[must_use]
    fn sub(self, other: Self) -> Self;
    /// Shift every lane left by `n`; `n >= 8` clears every lane.
    #[must_use]
    fn shl(self, n: u32) -> Self;
    /// Shift every lane right by `n`; `n >= 8` clears every lane.
    #[must_use]
    fn shr(self, n: u32) -> Self;

    /// Mask of lanes where `self == other`.
    #[must_use]
    fn cmp_eq(self, other: Self) -> Self;
    /// Mask of lanes where `self <= other`, unsigned.
    #[must_use]
    fn cmp_le(self, other: Self) -> Self;

    /// Table lookup with PSHUFB's contract: a lane with its top bit
    /// clear becomes `table[lane & 15]`, a lane with its top bit set
    /// becomes zero.
    #[must_use]
    #[doc(alias("pshufb", "tbl"))]
    fn lut16(self, table: [u8; 16]) -> Self;

    /// One bit per lane, bit `i` = the top bit of lane `i`. On a compare
    /// mask this is the set of lanes that matched.
    #[must_use]
    #[doc(alias("movemask", "pmovmskb"))]
    fn to_bitmask(self) -> Self::Bitmask;

    /// [`permute`](Self::permute) with two side by side as the table, the first the low lanes: what a
    /// [`Pair`] asks its halves for. Two permutes and a blend on the index bit that names the half,
    /// unless the carrier has a table that long.
    #[doc(hidden)]
    #[inline(always)]
    #[must_use]
    fn permute2(table: [Self; 2], idx: Self) -> Self {
        const { assert!(Self::LANES.is_power_of_two() && Self::LANES <= 64) };
        // At most 64, so it fits.
        #[allow(clippy::cast_possible_truncation)]
        let half_bit = Self::splat(idx.isa(), Self::LANES as u8);
        let low = idx.and(half_bit).cmp_eq(Self::zero(idx.isa()));
        table[1].permute(idx).blend(table[0].permute(idx), low)
    }

    /// [`permute`](Self::permute) with four side by side as the table: what a [`Pair`] of pairs asks
    /// for.
    #[doc(hidden)]
    #[inline(always)]
    #[must_use]
    fn permute4(table: [Self; 4], idx: Self) -> Self {
        const { assert!(Self::LANES.is_power_of_two() && Self::LANES <= 32) };
        // At most 32, so it fits.
        #[allow(clippy::cast_possible_truncation)]
        let half_bit = Self::splat(idx.isa(), 2 * Self::LANES as u8);
        let low = idx.and(half_bit).cmp_eq(Self::zero(idx.isa()));
        Self::permute2([table[2], table[3]], idx)
            .blend(Self::permute2([table[0], table[1]], idx), low)
    }

    /// The bitmask of two side by side, `lo` in the low bits: what a [`Pair`] asks its halves for.
    /// Two bitmasks joined, unless the carrier has a shorter way to both at once.
    #[doc(hidden)]
    #[inline(always)]
    #[must_use]
    fn bitmask2(lo: Self, hi: Self) -> <Self::Bitmask as pair::Half>::Double
    where
        Self::Bitmask: pair::Half,
    {
        pair::Half::join(lo.to_bitmask(), hi.to_bitmask())
    }

    /// The bitmask of four side by side, the first in the low bits: what a [`Pair`] of pairs asks
    /// for.
    #[doc(hidden)]
    #[inline(always)]
    #[must_use]
    fn bitmask4(of: [Self; 4]) -> <<Self::Bitmask as pair::Half>::Double as pair::Half>::Double
    where
        Self::Bitmask: pair::Half,
        <Self::Bitmask as pair::Half>::Double: pair::Half,
    {
        pair::Half::join(Self::bitmask2(of[0], of[1]), Self::bitmask2(of[2], of[3]))
    }

    /// Every lane zero.
    #[inline(always)]
    #[must_use]
    fn zero(isa: Self::Isa) -> Self {
        Self::splat(isa, 0)
    }

    /// Mask of lanes where `self < other`, unsigned.
    #[inline(always)]
    #[must_use]
    fn cmp_lt(self, other: Self) -> Self {
        self.cmp_le(other).and(self.cmp_eq(other).not())
    }

    /// Mask of lanes where `self >= other`, unsigned.
    #[inline(always)]
    #[must_use]
    fn cmp_ge(self, other: Self) -> Self {
        other.cmp_le(self)
    }

    /// Mask of lanes where `self > other`, unsigned.
    #[inline(always)]
    #[must_use]
    fn cmp_gt(self, other: Self) -> Self {
        other.cmp_lt(self)
    }

    /// Per lane, `other` where `mask` is set and `self` elsewhere.
    #[inline(always)]
    #[must_use]
    fn blend(self, other: Self, mask: Self) -> Self {
        mask.and(other).or(mask.not().and(self))
    }

    /// Unsigned minimum per lane.
    #[inline(always)]
    #[must_use]
    fn min(self, other: Self) -> Self {
        other.blend(self, self.cmp_le(other))
    }

    /// Unsigned maximum per lane.
    #[inline(always)]
    #[must_use]
    fn max(self, other: Self) -> Self {
        self.blend(other, self.cmp_le(other))
    }

    /// The low nibble of every lane looked up in `lo`, the high nibble
    /// in `hi`, combined with AND: the byte classifier of the module docs.
    #[inline(always)]
    #[must_use]
    fn lut16_nibbles(self, lo: [u8; 16], hi: [u8; 16]) -> Self {
        self.and(Self::splat(self.isa(), 0x0F))
            .lut16(lo)
            .and(self.shr(4).lut16(hi))
    }

    /// Whether [`lut256`](Self::lut256) is the carrier's own and cheaper than two permutes of
    /// sixty-four with something to pick between them: a kernel with a map of the whole byte asks
    /// before it takes the map apart.
    #[doc(hidden)]
    const TABLE256: bool = false;

    /// Every lane looked up in a table of all the bytes there are: lane `i` becomes
    /// `table[self_i]`.
    #[doc(hidden)]
    #[inline(always)]
    #[must_use]
    fn lut256(self, table: &[u8; 256]) -> Self {
        let mut out = scratch::<Self>();
        for (i, o) in out.iter_mut().enumerate().take(Self::LANES) {
            *o = table[usize::from(self.lane(i))];
        }
        Self::load(self.isa(), &out[..Self::LANES])
    }

    // --- the five lane-only primitives, portable definitions ----------

    /// Byte permute by data, `self` as the table: lane `i` becomes
    /// `self[idx_i mod LANES]`. Every index is a lane, so nothing is
    /// tested and nothing is zeroed: on 64 lanes this is one VPERMB.
    /// [`shuffle`](Self::shuffle) is the one that zeroes.
    #[inline(always)]
    #[must_use]
    #[doc(alias("vpermb", "swizzle"))]
    fn permute(self, idx: Self) -> Self {
        let mut out = scratch::<Self>();
        for (i, o) in out.iter_mut().enumerate().take(Self::LANES) {
            *o = self.lane(usize::from(idx.lane(i)) % Self::LANES);
        }
        Self::load(self.isa(), &out[..Self::LANES])
    }

    /// Byte permute by data, PSHUFB's contract with `self` as the table:
    /// lane `i` becomes `self[idx_i mod LANES]`, or zero where `idx_i` has
    /// its top bit set. [`lut16`](Self::lut16) is this with a constant
    /// table; this is the same instruction with the table in a register.
    #[inline(always)]
    #[must_use]
    fn shuffle(self, idx: Self) -> Self {
        let mut out = scratch::<Self>();
        for (i, o) in out.iter_mut().enumerate().take(Self::LANES) {
            let j = idx.lane(i);
            *o = if j & 0x80 == 0 {
                self.lane(usize::from(j) % Self::LANES)
            } else {
                0
            };
        }
        Self::load(self.isa(), &out[..Self::LANES])
    }

    /// Lanes `n..n + LANES` of the concatenation `self ++ other`, zeros
    /// past its end: PALIGNR. `n = 0` is `self`, `n = LANES` is `other`,
    /// `n >= 2 LANES` is zero. A window sliding across two registers.
    #[inline(always)]
    #[must_use]
    fn concat_shift(self, other: Self, n: usize) -> Self {
        let mut out = scratch::<Self>();
        for (i, o) in out.iter_mut().enumerate().take(Self::LANES) {
            let j = i + n;
            *o = if j < Self::LANES {
                self.lane(j)
            } else if j < 2 * Self::LANES {
                other.lane(j - Self::LANES)
            } else {
                0
            };
        }
        Self::load(self.isa(), &out[..Self::LANES])
    }

    /// Saturating add per lane: `min(x + y, 255)`.
    #[inline(always)]
    #[must_use]
    fn add_sat(self, other: Self) -> Self {
        self.add(other.min(self.not()))
    }

    /// Saturating subtract per lane: `max(x - y, 0)`.
    #[inline(always)]
    #[must_use]
    fn sub_sat(self, other: Self) -> Self {
        self.sub(self.min(other))
    }

    /// Interleave the low halves: `self[0], other[0], self[1], other[1], ...`
    /// (PUNPCKLBW, `zip1`). With [`unpack_hi`](Self::unpack_hi) a
    /// transpose in `log₂ LANES` rounds, and the widening of bytes to
    /// 16-bit lanes when `other` is zero.
    #[inline(always)]
    #[must_use]
    fn unpack_lo(self, other: Self) -> Self {
        let mut out = scratch::<Self>();
        for k in 0..Self::LANES / 2 {
            out[2 * k] = self.lane(k);
            out[2 * k + 1] = other.lane(k);
        }
        Self::load(self.isa(), &out[..Self::LANES])
    }

    /// Interleave the high halves: `self[LANES/2], other[LANES/2], ...`
    /// (PUNPCKHBW, `zip2`).
    #[inline(always)]
    #[must_use]
    fn unpack_hi(self, other: Self) -> Self {
        let mut out = scratch::<Self>();
        let half = Self::LANES / 2;
        for k in 0..half {
            out[2 * k] = self.lane(half + k);
            out[2 * k + 1] = other.lane(half + k);
        }
        Self::load(self.isa(), &out[..Self::LANES])
    }

    /// Sum over all lanes of `|self - other|` (PSADBW, `uabd` + `addv`):
    /// the horizontal reduce. Against zero it sums the lanes, which is
    /// how a nibble-table popcount is finished.
    #[inline(always)]
    #[must_use]
    fn sum_abs_diff(self, other: Self) -> u32 {
        let d = self.max(other).sub(self.min(other));
        (0..Self::LANES).map(|i| u32::from(d.lane(i))).sum()
    }

    /// PMADDUBSW: for every pair of lanes `k`, the dot product
    /// `self[2k] * w[2k] + self[2k + 1] * w[2k + 1]` with `self` unsigned
    /// and `w` signed, saturated to `i16` and stored little-endian in the
    /// two lanes of the pair. The result is `LANES / 2` sixteen-bit lanes
    /// in the same register, as the instruction leaves them; the parser of
    /// eight decimal digits in three multiplies starts here.
    #[inline(always)]
    #[must_use]
    fn mul_add_pairs(self, weights: Self) -> Self {
        let mut out = scratch::<Self>();
        for k in 0..Self::LANES / 2 {
            let (a0, a1) = (i32::from(self.lane(2 * k)), i32::from(self.lane(2 * k + 1)));
            let (w0, w1) = (
                i32::from(weights.lane(2 * k).cast_signed()),
                i32::from(weights.lane(2 * k + 1).cast_signed()),
            );
            // Saturation is the instruction's, and `i16::try_from` is exact.
            let s = i16::try_from(a0 * w0 + a1 * w1).unwrap_or(if a0 * w0 + a1 * w1 < 0 {
                i16::MIN
            } else {
                i16::MAX
            });
            out[2 * k..2 * k + 2].copy_from_slice(&s.to_le_bytes());
        }
        Self::load(self.isa(), &out[..Self::LANES])
    }

    // --- byte maps: GF(2) affine, and the shapes built on it ------------

    /// Apply an [`Affine8`] map to every lane: `gf2p8affineqb`, one
    /// instruction with GFNI. Without it, linearity splits the map into
    /// two nibble lookups (`A·x = A·hi ⊕ A·lo`), so two
    /// [`lut16`](Self::lut16) and an XOR, the tables folded at compile
    /// time whenever the map is a constant; the SWAR carrier folds
    /// parities instead ([`Affine8::apply8`]).
    #[inline(always)]
    #[must_use]
    #[doc(alias("gf2p8affineqb", "gfni"))]
    fn affine(self, map: Affine8) -> Self {
        affine_by_lut16(self, map)
    }

    /// Reverse the bits of every lane: [`Affine8::REVERSE`]; `rbit` on
    /// NEON.
    #[inline(always)]
    #[must_use]
    fn reverse_bits(self) -> Self {
        self.affine(Affine8::REVERSE)
    }

    /// Arithmetic shift right per lane: the top bit fills the vacated
    /// bits, so `n >= 8` leaves every lane `0x00` or `0xFF`. Without a
    /// signed byte shift (SSE) or GFNI: the logical shift, OR the
    /// sign mask shifted into place.
    #[inline(always)]
    #[must_use]
    fn sra(self, n: u32) -> Self {
        sra_by_shifts(self, n)
    }

    /// Rotate every lane left by `n mod 8`.
    #[inline(always)]
    #[must_use]
    fn rotl(self, n: u32) -> Self {
        rotl_by_shifts(self, n)
    }

    /// Rotate every lane right by `n mod 8`.
    #[inline(always)]
    #[must_use]
    fn rotr(self, n: u32) -> Self {
        self.rotl((8 - n % 8) % 8)
    }

    /// `(x + y + 1) / 2` per lane, no overflow (PAVGB, `urhadd`):
    /// Hacker's Delight 2-5, `(x | y) − ((x ^ y) >> 1)`. Of `0x00` and
    /// `0xFF` it makes `0x80`, the sign mask, in registers and without
    /// a load; SSE has no byte shift to make it any other way.
    #[inline(always)]
    #[must_use]
    fn avg_round(self, other: Self) -> Self {
        self.or(other).sub(self.xor(other).shr(1))
    }

    /// `(x + y) / 2` per lane, rounding down (`uhadd`):
    /// `(x & y) + ((x ^ y) >> 1)`.
    #[inline(always)]
    #[must_use]
    fn avg_floor(self, other: Self) -> Self {
        self.and(other).add(self.xor(other).shr(1))
    }

    /// Any Boolean function of three registers, bit by bit, from its
    /// truth table: VPTERNLOG's contract, as [`Bits::ternary`] on words.
    /// The table of a function `f` is `f(0xF0, 0xCC, 0xAA)`
    /// ([`truth_table`](crate::bits::truth_table)).
    #[inline(always)]
    #[must_use]
    fn ternary(self, b: Self, c: Self, table: u8) -> Self {
        let leaf = |t: u8| match t & 3 {
            0 => Self::zero(self.isa()),
            1 => c.not(),
            2 => c,
            _ => Self::zero(self.isa()).not(),
        };
        let on_b = |t: u8| b.and(leaf(t >> 2)).or(b.not().and(leaf(t)));
        self.and(on_b(table >> 4)).or(self.not().and(on_b(table)))
    }
}

/// [`Lanes::affine`] by two nibble lookups: `A·x = A·hi ⊕ A·lo`.
#[inline(always)]
pub(crate) fn affine_by_lut16<L: Lanes>(x: L, map: Affine8) -> L {
    let (lo, hi) = map.tables();
    x.and(L::splat(x.isa(), 0x0F))
        .lut16(lo)
        .xor(x.shr(4).lut16(hi))
}

/// [`Lanes::sra`] by the logical shift and the sign mask shifted into place.
#[inline(always)]
pub(crate) fn sra_by_shifts<L: Lanes>(x: L, n: u32) -> L {
    let n = n.min(8);
    let sign = x.cmp_ge(L::splat(x.isa(), 0x80));
    x.shr(n).or(sign.shl(8 - n))
}

/// [`Lanes::rotl`] by two shifts.
#[inline(always)]
pub(crate) fn rotl_by_shifts<L: Lanes>(x: L, n: u32) -> L {
    let n = n % 8;
    if n == 0 { x } else { x.shl(n).or(x.shr(8 - n)) }
}

/// Eight lanes in a `u64` by SWAR: portable, and the carrier the
/// exhaustive tests sweep. Lane `i` is bits `8 i .. 8 i + 8`.
#[derive(Clone, Copy, PartialEq, Eq, Debug)]
pub struct U8x8(u64);

const MSBS_STEP_8: u64 = 0x8080_8080_8080_8080;
const LOW7_STEP_8: u64 = !MSBS_STEP_8;
/// Multiplying the lanes' top bits by this gathers them into bits
/// `56..64`, lane `i` at bit `56 + i`; every partial product lands on
/// its own bit, so nothing carries.
const GATHER_MSBS_8: u64 = 0x0002_0408_1020_4081;

impl U8x8 {
    /// Lanes from the word's bytes, lane 0 in the low byte.
    #[inline(always)]
    #[must_use]
    pub const fn new(word: u64) -> Self {
        Self(word)
    }

    /// The word.
    #[inline(always)]
    #[must_use]
    pub const fn bits(self) -> u64 {
        self.0
    }

    /// Top bit of every lane as a full mask, `0xFF` or `0x00`.
    #[inline(always)]
    const fn spread_msbs(msbs: u64) -> u64 {
        ((msbs & MSBS_STEP_8) >> 7) * 0xFF
    }
}

/// SWAR is sound on any CPU, so these need no token.
impl U8x8 {
    /// `b` in every lane.
    #[inline(always)]
    #[must_use]
    pub fn splat(b: u8) -> Self {
        Self(u64::splat_byte(b))
    }

    /// Lanes from 8 bytes, lane 0 first.
    ///
    /// # Panics
    ///
    /// If `bytes.len() != 8`.
    #[inline(always)]
    #[must_use]
    pub const fn load(bytes: &[u8]) -> Self {
        let mut w = [0; 8];
        w.copy_from_slice(bytes);
        Self(u64::from_le_bytes(w))
    }

    /// Every lane zero.
    #[inline(always)]
    #[must_use]
    pub const fn zero() -> Self {
        Self(0)
    }
}

impl sealed::Sealed for U8x8 {}

impl Lanes for U8x8 {
    const LANES: usize = 8;
    type Bitmask = u8;
    type Isa = Portable;

    #[inline(always)]
    fn isa(self) -> Portable {
        Portable
    }

    #[inline(always)]
    fn splat(_: Portable, b: u8) -> Self {
        Self::splat(b)
    }

    #[inline(always)]
    fn load(_: Portable, bytes: &[u8]) -> Self {
        Self::load(bytes)
    }

    #[inline(always)]
    fn lane(self, i: usize) -> u8 {
        self.0.to_le_bytes()[i]
    }

    #[inline(always)]
    fn and(self, other: Self) -> Self {
        Self(self.0 & other.0)
    }

    #[inline(always)]
    fn or(self, other: Self) -> Self {
        Self(self.0 | other.0)
    }

    #[inline(always)]
    fn xor(self, other: Self) -> Self {
        Self(self.0 ^ other.0)
    }

    #[inline(always)]
    fn not(self) -> Self {
        Self(!self.0)
    }

    /// Hacker's Delight 2-18: add the low seven bits of every lane, put
    /// the top bits back by XOR, so no carry crosses a lane.
    #[inline(always)]
    fn add(self, other: Self) -> Self {
        let low = (self.0 & LOW7_STEP_8) + (other.0 & LOW7_STEP_8);
        Self(low ^ ((self.0 ^ other.0) & MSBS_STEP_8))
    }

    /// Hacker's Delight 2-18, the subtraction: set every top bit so no
    /// borrow crosses a lane, subtract the low seven bits, fix the tops.
    #[inline(always)]
    fn sub(self, other: Self) -> Self {
        let low = (self.0 | MSBS_STEP_8) - (other.0 & LOW7_STEP_8);
        Self(low ^ ((self.0 ^ !other.0) & MSBS_STEP_8))
    }

    #[inline(always)]
    fn shl(self, n: u32) -> Self {
        if n >= 8 {
            return Self::zero();
        }
        Self((self.0 << n) & u64::splat_byte(0xFFu8 << n))
    }

    #[inline(always)]
    fn shr(self, n: u32) -> Self {
        if n >= 8 {
            return Self::zero();
        }
        Self((self.0 >> n) & u64::splat_byte(0xFF >> n))
    }

    #[inline(always)]
    fn cmp_eq(self, other: Self) -> Self {
        Self(Self::spread_msbs((self.0 ^ other.0).zero_bytes()))
    }

    /// The lane compare of Hacker's Delight 6-1 with full 8-bit lanes:
    /// top bit set iff `self <= other`.
    #[inline(always)]
    fn cmp_le(self, other: Self) -> Self {
        let (x, y) = (self.0, other.0);
        let le = (((y | MSBS_STEP_8) - (x & LOW7_STEP_8)) | (x ^ y)) ^ (x & !y);
        Self(Self::spread_msbs(le))
    }

    #[inline(always)]
    fn lut16(self, table: [u8; 16]) -> Self {
        let mut out = [0u8; 8];
        for (o, lane) in out.iter_mut().zip(self.0.to_le_bytes()) {
            let mask = !((lane.cast_signed() >> 7).cast_unsigned());
            *o = table[usize::from(lane & 0x0F)] & mask;
        }
        Self(u64::from_le_bytes(out))
    }

    const TABLE256: bool = true;

    #[inline(always)]
    fn lut256(self, table: &[u8; 256]) -> Self {
        let mut out = [0u8; 8];
        for (o, lane) in out.iter_mut().zip(self.0.to_le_bytes()) {
            *o = table[usize::from(lane)];
        }
        Self(u64::from_le_bytes(out))
    }

    #[inline(always)]
    fn permute(self, idx: Self) -> Self {
        let (t, mut out) = (self.0, 0u64);
        for (k, b) in idx.0.to_le_bytes().into_iter().enumerate() {
            out |= ((t >> (8 * (b & 7))) & 0xFF) << (8 * k);
        }
        Self(out)
    }

    #[inline(always)]
    fn shuffle(self, idx: Self) -> Self {
        let (t, mut out) = (self.0, 0u64);
        for (k, b) in idx.0.to_le_bytes().into_iter().enumerate() {
            let mask = u64::from(!(b.cast_signed() >> 7).cast_unsigned());
            out |= ((t >> (8 * (b & 7))) & mask) << (8 * k);
        }
        Self(out)
    }

    #[inline(always)]
    fn concat_shift(self, other: Self, n: usize) -> Self {
        Self(match n {
            0 => self.0,
            1..=7 => {
                // `n <= 7`, so `n * 8 <= 56`.
                #[allow(clippy::cast_possible_truncation)]
                let s = (n * 8) as u32;
                self.0 >> s | other.0 << (64 - s)
            }
            8 => other.0,
            9..=15 => {
                // `n - 8 <= 7`, so `(n - 8) * 8 <= 56`.
                #[allow(clippy::cast_possible_truncation)]
                let s = ((n - 8) * 8) as u32;
                other.0 >> s
            }
            _ => 0,
        })
    }

    #[inline(always)]
    fn to_bitmask(self) -> u8 {
        // The product's top byte is the gathered bits; the shift keeps it.
        #[allow(clippy::cast_possible_truncation)]
        let gathered = ((self.0 & MSBS_STEP_8).wrapping_mul(GATHER_MSBS_8) >> 56) as u8;
        gathered
    }

    /// Eight parity folds: [`Affine8::apply8`].
    #[inline(always)]
    fn affine(self, map: Affine8) -> Self {
        Self(map.apply8(self.0))
    }

    /// Reverse the word, then put its bytes back in order.
    #[inline(always)]
    fn reverse_bits(self) -> Self {
        Self(self.0.reverse_bits().swap_bytes())
    }
}

// --- 16 lanes on x86: SSSE3 ----------------------------------------------

/// The intrinsics are `unsafe` solely because they need the target
/// feature, and a value of `X86x16<L>` proves the CPU has it: the only
/// way to make one is a constructor that takes the level's token. The
/// attribute route is closed: `#[target_feature]` cannot go on safe trait
/// methods, and the build configuration does not count for the check.
#[cfg(all(target_arch = "x86_64", target_feature = "sse2"))]
#[allow(unsafe_code)]
mod x86 {
    use core::arch::x86_64::{
        __m128i, _mm_add_epi8, _mm_adds_epu8, _mm_alignr_epi8, _mm_and_si128, _mm_avg_epu8,
        _mm_cmpeq_epi8, _mm_cvtsi32_si128, _mm_cvtsi128_si64, _mm_gf2p8affine_epi64_epi8,
        _mm_maddubs_epi16, _mm_min_epu8, _mm_movemask_epi8, _mm_or_si128, _mm_sad_epu8,
        _mm_set_epi64x, _mm_set1_epi8, _mm_set1_epi64x, _mm_shuffle_epi8, _mm_sll_epi16,
        _mm_srl_epi16, _mm_srli_si128, _mm_sub_epi8, _mm_subs_epu8, _mm_unpackhi_epi8,
        _mm_unpacklo_epi8, _mm_xor_si128,
    };
    use core::marker::PhantomData;

    use super::{Affine8, Lanes, U8x8, affine_by_lut16, rotl_by_shifts, sra_by_shifts};
    use crate::isa::X86Level;

    /// Sixteen lanes in an XMM register, at an x86 level with SSSE3:
    /// PSHUFB for the lookups, and GFNI for the byte maps where the level
    /// has it.
    #[derive(Clone, Copy)]
    pub struct X86x16<L>(__m128i, PhantomData<L>);

    // SAFETY, for every intrinsic below: a value of `X86x16<L>` exists, so
    // the CPU has `L`'s features (SSSE3 and SSE2 on every x86 level), and
    // GFNI where `L::GFNI` says so.
    impl<L: X86Level> X86x16<L> {
        #[inline(always)]
        const fn r(v: __m128i) -> Self {
            Self(v, PhantomData)
        }

        /// Lanes from two words: lanes `0..8` from `lo`, `8..16` from `hi`.
        #[inline(always)]
        #[must_use]
        pub fn from_halves_in(isa: L, lo: u64, hi: u64) -> Self {
            let _ = isa;
            // SAFETY: see above.
            Self::r(unsafe { _mm_set_epi64x(hi.cast_signed(), lo.cast_signed()) })
        }

        /// The two words, lanes `0..8` and `8..16`.
        #[inline(always)]
        #[must_use]
        pub fn halves(self) -> (u64, u64) {
            // SAFETY: see above.
            let (lo, hi) = unsafe {
                (
                    _mm_cvtsi128_si64(self.0),
                    _mm_cvtsi128_si64(_mm_srli_si128::<8>(self.0)),
                )
            };
            (lo.cast_unsigned(), hi.cast_unsigned())
        }

        /// 16-bit lanes shifted, and the bits that crossed a byte masked:
        /// SSE has no byte shift.
        #[inline(always)]
        fn shift_by_words(self, n: u32, left: bool) -> Self {
            if n >= 8 {
                return Self::zero(self.isa());
            }
            // SAFETY: see above.
            let count = unsafe { _mm_cvtsi32_si128(n.cast_signed()) };
            if left {
                // SAFETY: see above.
                Self::r(unsafe { _mm_sll_epi16(self.0, count) })
                    .and(Self::splat(self.isa(), 0xFFu8 << n))
            } else {
                // SAFETY: see above.
                Self::r(unsafe { _mm_srl_epi16(self.0, count) })
                    .and(Self::splat(self.isa(), 0xFF >> n))
            }
        }
    }

    impl<L: X86Level> crate::lanes::sealed::Sealed for X86x16<L> {}

    impl<L: X86Level> Lanes for X86x16<L> {
        const LANES: usize = 16;
        type Bitmask = u16;
        type Isa = L;

        #[inline(always)]
        fn isa(self) -> L {
            // SAFETY: the value exists, see above.
            unsafe { L::assume() }
        }

        #[inline(always)]
        fn splat(isa: L, b: u8) -> Self {
            let _ = isa;
            // SAFETY: see above.
            Self::r(unsafe { _mm_set1_epi8(b.cast_signed()) })
        }

        #[inline(always)]
        fn load(isa: L, bytes: &[u8]) -> Self {
            assert!(
                bytes.len() == 16,
                "U8x16::load needs 16 bytes, got {}",
                bytes.len()
            );
            let (lo, hi) = (U8x8::load(&bytes[..8]), U8x8::load(&bytes[8..]));
            Self::from_halves_in(isa, lo.bits(), hi.bits())
        }

        #[inline(always)]
        fn lane(self, i: usize) -> u8 {
            let (lo, hi) = self.halves();
            if i < 8 {
                U8x8::new(lo).lane(i)
            } else {
                U8x8::new(hi).lane(i - 8)
            }
        }

        #[inline(always)]
        fn and(self, other: Self) -> Self {
            // SAFETY: see above.
            Self::r(unsafe { _mm_and_si128(self.0, other.0) })
        }

        #[inline(always)]
        fn or(self, other: Self) -> Self {
            // SAFETY: see above.
            Self::r(unsafe { _mm_or_si128(self.0, other.0) })
        }

        #[inline(always)]
        fn xor(self, other: Self) -> Self {
            // SAFETY: see above.
            Self::r(unsafe { _mm_xor_si128(self.0, other.0) })
        }

        #[inline(always)]
        fn not(self) -> Self {
            // SAFETY: see above.
            Self::r(unsafe { _mm_xor_si128(self.0, _mm_set1_epi8(-1)) })
        }

        #[inline(always)]
        fn add(self, other: Self) -> Self {
            // SAFETY: see above.
            Self::r(unsafe { _mm_add_epi8(self.0, other.0) })
        }

        #[inline(always)]
        fn sub(self, other: Self) -> Self {
            // SAFETY: see above.
            Self::r(unsafe { _mm_sub_epi8(self.0, other.0) })
        }

        /// A matrix with GFNI; otherwise 16-bit shifts and a mask.
        #[inline(always)]
        fn shl(self, n: u32) -> Self {
            if L::GFNI {
                self.affine(Affine8::shl(n))
            } else {
                self.shift_by_words(n, true)
            }
        }

        #[inline(always)]
        fn shr(self, n: u32) -> Self {
            if L::GFNI {
                self.affine(Affine8::shr(n))
            } else {
                self.shift_by_words(n, false)
            }
        }

        #[inline(always)]
        fn cmp_eq(self, other: Self) -> Self {
            // SAFETY: see above.
            Self::r(unsafe { _mm_cmpeq_epi8(self.0, other.0) })
        }

        /// `a <= b` iff `min(a, b) == a`.
        #[inline(always)]
        fn cmp_le(self, other: Self) -> Self {
            // SAFETY: see above.
            Self::r(unsafe { _mm_cmpeq_epi8(_mm_min_epu8(self.0, other.0), self.0) })
        }

        #[inline(always)]
        fn lut16(self, table: [u8; 16]) -> Self {
            // SAFETY: see above.
            Self::r(unsafe { _mm_shuffle_epi8(Self::load(self.isa(), &table).0, self.0) })
        }

        #[inline(always)]
        fn to_bitmask(self) -> u16 {
            // movemask yields 16 bits in an i32; the truncation keeps them all.
            #[allow(clippy::cast_possible_truncation, clippy::cast_sign_loss)]
            // SAFETY: see above.
            let bits = unsafe { _mm_movemask_epi8(self.0) } as u16;
            bits
        }

        /// PSHUFB on the low four index bits, the top one cleared.
        #[inline(always)]
        fn permute(self, idx: Self) -> Self {
            self.shuffle(idx.and(Self::splat(self.isa(), 0x0F)))
        }

        /// Thirty-two bytes across two XMM tables: `pshufb` zeroes when bit 7 is set, so
        /// `i + 0x70` keeps `0..16` and `i - 16` keeps `16..32` with no compare or blend.
        #[inline(always)]
        fn permute2(table: [Self; 2], idx: Self) -> Self {
            // SAFETY: see above (SSSE3).
            Self::r(unsafe {
                let i = _mm_and_si128(idx.0, _mm_set1_epi8(0x1F));
                let i0 = _mm_add_epi8(i, _mm_set1_epi8(0x70));
                let i1 = _mm_sub_epi8(i, _mm_set1_epi8(16));
                _mm_or_si128(
                    _mm_shuffle_epi8(table[0].0, i0),
                    _mm_shuffle_epi8(table[1].0, i1),
                )
            })
        }

        /// Sixty-four bytes across four XMM tables: each quarter is moved to `0..16` (with
        /// `0x70` added where needed so all other quarters have bit 7 set and `pshufb` zeroes
        /// them), then combined with OR and no compare or blend.
        #[inline(always)]
        fn permute4(table: [Self; 4], idx: Self) -> Self {
            // SAFETY: see above (SSSE3).
            Self::r(unsafe {
                let i = _mm_and_si128(idx.0, _mm_set1_epi8(0x3F));
                let bias = _mm_set1_epi8(0x70);
                let i0 = _mm_add_epi8(i, bias);
                let i1 = _mm_add_epi8(_mm_xor_si128(i, _mm_set1_epi8(0x10)), bias);
                let i2 = _mm_add_epi8(_mm_xor_si128(i, _mm_set1_epi8(0x20)), bias);
                let i3 = _mm_sub_epi8(i, _mm_set1_epi8(48));
                let lo = _mm_or_si128(
                    _mm_shuffle_epi8(table[0].0, i0),
                    _mm_shuffle_epi8(table[1].0, i1),
                );
                let hi = _mm_or_si128(
                    _mm_shuffle_epi8(table[2].0, i2),
                    _mm_shuffle_epi8(table[3].0, i3),
                );
                _mm_or_si128(lo, hi)
            })
        }

        #[inline(always)]
        fn shuffle(self, idx: Self) -> Self {
            // SAFETY: see above.
            Self::r(unsafe { _mm_shuffle_epi8(self.0, idx.0) })
        }

        /// PALIGNR takes an immediate; the match folds to one instruction
        /// wherever `n` is a constant after inlining.
        #[inline(always)]
        fn concat_shift(self, other: Self, n: usize) -> Self {
            macro_rules! alignr {
                ($($k:literal),*) => {
                    match n {
                        // SAFETY: see above.
                        $($k => Self::r(unsafe { _mm_alignr_epi8::<$k>(other.0, self.0) }),)*
                        17..=31 => other.concat_shift(Self::zero(self.isa()), n - 16),
                        _ => Self::zero(self.isa()),
                    }
                };
            }
            alignr!(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16)
        }

        #[inline(always)]
        fn add_sat(self, other: Self) -> Self {
            // SAFETY: see above.
            Self::r(unsafe { _mm_adds_epu8(self.0, other.0) })
        }

        #[inline(always)]
        fn sub_sat(self, other: Self) -> Self {
            // SAFETY: see above.
            Self::r(unsafe { _mm_subs_epu8(self.0, other.0) })
        }

        #[inline(always)]
        fn unpack_lo(self, other: Self) -> Self {
            // SAFETY: see above.
            Self::r(unsafe { _mm_unpacklo_epi8(self.0, other.0) })
        }

        #[inline(always)]
        fn unpack_hi(self, other: Self) -> Self {
            // SAFETY: see above.
            Self::r(unsafe { _mm_unpackhi_epi8(self.0, other.0) })
        }

        /// PSADBW leaves a sum in each 64-bit half.
        #[inline(always)]
        fn sum_abs_diff(self, other: Self) -> u32 {
            // SAFETY: see above.
            let (lo, hi) = Self::r(unsafe { _mm_sad_epu8(self.0, other.0) }).halves();
            // Each half is at most 8 × 255.
            #[allow(clippy::cast_possible_truncation)]
            let sum = (lo + hi) as u32;
            sum
        }

        #[inline(always)]
        fn mul_add_pairs(self, weights: Self) -> Self {
            // SAFETY: see above.
            Self::r(unsafe { _mm_maddubs_epi16(self.0, weights.0) })
        }

        #[inline(always)]
        fn avg_round(self, other: Self) -> Self {
            // SAFETY: see above.
            Self::r(unsafe { _mm_avg_epu8(self.0, other.0) })
        }

        /// One `gf2p8affineqb` with GFNI. Its immediate is the constant
        /// term, but an immediate must be a literal and the map is a
        /// value, so the constant goes in as an XOR after the instruction;
        /// a linear map, which every named one is, needs nothing after it.
        /// Without GFNI, two nibble lookups.
        #[inline(always)]
        fn affine(self, map: Affine8) -> Self {
            if !L::GFNI {
                return affine_by_lut16(self, map);
            }
            // SAFETY: see above; `L::GFNI` was checked just before.
            let linear = Self::r(unsafe {
                _mm_gf2p8affine_epi64_epi8::<0>(self.0, _mm_set1_epi64x(map.matrix().cast_signed()))
            });
            if map.is_linear() {
                linear
            } else {
                linear.xor(Self::splat(self.isa(), map.add()))
            }
        }

        #[inline(always)]
        fn sra(self, n: u32) -> Self {
            if L::GFNI {
                self.affine(Affine8::sra(n))
            } else {
                sra_by_shifts(self, n)
            }
        }

        #[inline(always)]
        fn rotl(self, n: u32) -> Self {
            if L::GFNI {
                self.affine(Affine8::rotl(n))
            } else {
                rotl_by_shifts(self, n)
            }
        }

        #[inline(always)]
        fn rotr(self, n: u32) -> Self {
            if L::GFNI {
                self.affine(Affine8::rotr(n))
            } else {
                rotl_by_shifts(self, (8 - n % 8) % 8)
            }
        }
    }

    /// `Native` with SSSE3 in the build: the build is the proof, so the
    /// plain constructors need no token.
    #[cfg(all(target_feature = "ssse3", not(feature = "portable")))]
    impl X86x16<crate::isa::Native> {
        /// `b` in every lane.
        #[inline(always)]
        #[must_use]
        pub fn splat(b: u8) -> Self {
            <Self as Lanes>::splat(crate::isa::Native, b)
        }

        /// Lanes from 16 bytes, lane 0 first.
        ///
        /// # Panics
        ///
        /// If `bytes.len() != 16`.
        #[inline(always)]
        #[must_use]
        pub fn load(bytes: &[u8]) -> Self {
            <Self as Lanes>::load(crate::isa::Native, bytes)
        }

        /// Every lane zero.
        #[inline(always)]
        #[must_use]
        pub fn zero() -> Self {
            <Self as Lanes>::zero(crate::isa::Native)
        }

        /// Lanes from two words: lanes `0..8` from `lo`, `8..16` from `hi`.
        #[inline(always)]
        #[must_use]
        pub fn from_halves(lo: u64, hi: u64) -> Self {
            Self::from_halves_in(crate::isa::Native, lo, hi)
        }
    }

    /// The wider registers: AVX2 and AVX-512. Most of their byte
    /// instructions work in each 128-bit quarter by itself, where the
    /// contract of [`Lanes`] is the whole register, so `shuffle`, the
    /// unpacks and `concat_shift` cost more than their mnemonic here.
    mod wide {
        use core::arch::x86_64::{
            __m256i, __m512i, _mm_cvtsi32_si128, _mm256_add_epi8, _mm256_adds_epu8,
            _mm256_and_si256, _mm256_avg_epu8, _mm256_blendv_epi8, _mm256_broadcastsi128_si256,
            _mm256_castsi256_si128, _mm256_cmpeq_epi8, _mm256_extracti128_si256,
            _mm256_gf2p8affine_epi64_epi8, _mm256_loadu_si256, _mm256_maddubs_epi16,
            _mm256_max_epu8, _mm256_min_epu8, _mm256_movemask_epi8, _mm256_or_si256,
            _mm256_permute2x128_si256, _mm256_sad_epu8, _mm256_set_m128i, _mm256_set1_epi8,
            _mm256_set1_epi64x, _mm256_shuffle_epi8, _mm256_sll_epi16, _mm256_slli_epi16,
            _mm256_srl_epi16, _mm256_storeu_si256, _mm256_sub_epi8, _mm256_subs_epu8,
            _mm256_unpackhi_epi8, _mm256_unpacklo_epi8, _mm256_xor_si256, _mm512_add_epi8,
            _mm512_adds_epu8, _mm512_and_si512, _mm512_avg_epu8, _mm512_broadcast_i32x4,
            _mm512_castsi256_si512, _mm512_castsi512_si256, _mm512_cmpeq_epi8_mask,
            _mm512_cmple_epu8_mask, _mm512_cmplt_epu8_mask, _mm512_extracti64x4_epi64,
            _mm512_gf2p8affine_epi64_epi8, _mm512_inserti64x4, _mm512_loadu_si512,
            _mm512_maddubs_epi16, _mm512_maskz_permutex2var_epi8, _mm512_maskz_permutexvar_epi8,
            _mm512_max_epu8, _mm512_min_epu8, _mm512_movepi8_mask, _mm512_movm_epi8,
            _mm512_or_si512, _mm512_permutex2var_epi8, _mm512_permutexvar_epi8,
            _mm512_reduce_add_epi64, _mm512_sad_epu8, _mm512_set1_epi8, _mm512_set1_epi64,
            _mm512_shuffle_epi8, _mm512_storeu_si512, _mm512_sub_epi8, _mm512_subs_epu8,
            _mm512_xor_si512,
        };
        use core::marker::PhantomData;

        use super::super::{Affine8, Lanes, Pair, affine_by_lut16, rotl_by_shifts, sra_by_shifts};
        use super::X86x16;
        use crate::isa::{X86Avx2, X86Avx512};

        /// Thirty-two lanes in a YMM register, at an x86 level with AVX2.
        #[derive(Clone, Copy)]
        pub struct X86x32<L>(__m256i, PhantomData<L>);

        // SAFETY, for every intrinsic below: a value of `X86x32<L>` exists,
        // so the CPU has `L`'s features, AVX2 among them, and GFNI where
        // `L::GFNI` says so.
        impl<L: X86Avx2> X86x32<L> {
            #[inline(always)]
            const fn r(v: __m256i) -> Self {
                Self(v, PhantomData)
            }

            /// Lanes `0..16` from `lo`, `16..32` from `hi`.
            #[inline(always)]
            #[must_use]
            pub fn from_halves(lo: X86x16<L>, hi: X86x16<L>) -> Self {
                // SAFETY: see above.
                Self::r(unsafe { _mm256_set_m128i(hi.0, lo.0) })
            }

            /// The two halves, lanes `0..16` and `16..32`.
            #[inline(always)]
            #[must_use]
            pub fn halves(self) -> (X86x16<L>, X86x16<L>) {
                // SAFETY: see above.
                unsafe {
                    (
                        X86x16::r(_mm256_castsi256_si128(self.0)),
                        X86x16::r(_mm256_extracti128_si256::<1>(self.0)),
                    )
                }
            }

            #[inline(always)]
            fn bytes(self) -> [u8; 32] {
                let mut out = [0u8; 32];
                // SAFETY: see above; an unaligned store of 32 bytes into 32.
                unsafe { _mm256_storeu_si256(out.as_mut_ptr().cast(), self.0) };
                out
            }

            /// 16-bit lanes shifted, and the bits that crossed a byte
            /// masked: AVX2 has no byte shift either.
            #[inline(always)]
            fn shift_by_words(self, n: u32, left: bool) -> Self {
                if n >= 8 {
                    return Self::zero(self.isa());
                }
                // SAFETY: see above.
                let count = unsafe { _mm_cvtsi32_si128(n.cast_signed()) };
                if left {
                    // SAFETY: see above.
                    Self::r(unsafe { _mm256_sll_epi16(self.0, count) })
                        .and(Self::splat(self.isa(), 0xFFu8 << n))
                } else {
                    // SAFETY: see above.
                    Self::r(unsafe { _mm256_srl_epi16(self.0, count) })
                        .and(Self::splat(self.isa(), 0xFF >> n))
                }
            }
        }

        impl<L: X86Avx2> crate::lanes::sealed::Sealed for X86x32<L> {}

        impl<L: X86Avx2> Lanes for X86x32<L> {
            const LANES: usize = 32;
            type Bitmask = u32;
            type Isa = L;

            #[inline(always)]
            fn isa(self) -> L {
                // SAFETY: the value exists, see above.
                unsafe { L::assume() }
            }

            #[inline(always)]
            fn splat(isa: L, b: u8) -> Self {
                let _ = isa;
                // SAFETY: see above.
                Self::r(unsafe { _mm256_set1_epi8(b.cast_signed()) })
            }

            #[inline(always)]
            fn load(isa: L, bytes: &[u8]) -> Self {
                let _ = isa;
                assert!(
                    bytes.len() == 32,
                    "U8x32::load needs 32 bytes, got {}",
                    bytes.len()
                );
                // SAFETY: see above; an unaligned load of the 32 bytes
                // the assert counted.
                Self::r(unsafe { _mm256_loadu_si256(bytes.as_ptr().cast()) })
            }

            #[inline(always)]
            fn lane(self, i: usize) -> u8 {
                self.bytes()[i]
            }

            #[inline(always)]
            fn and(self, other: Self) -> Self {
                // SAFETY: see above.
                Self::r(unsafe { _mm256_and_si256(self.0, other.0) })
            }

            #[inline(always)]
            fn or(self, other: Self) -> Self {
                // SAFETY: see above.
                Self::r(unsafe { _mm256_or_si256(self.0, other.0) })
            }

            #[inline(always)]
            fn xor(self, other: Self) -> Self {
                // SAFETY: see above.
                Self::r(unsafe { _mm256_xor_si256(self.0, other.0) })
            }

            #[inline(always)]
            fn not(self) -> Self {
                // SAFETY: see above.
                Self::r(unsafe { _mm256_xor_si256(self.0, _mm256_set1_epi8(-1)) })
            }

            #[inline(always)]
            fn add(self, other: Self) -> Self {
                // SAFETY: see above.
                Self::r(unsafe { _mm256_add_epi8(self.0, other.0) })
            }

            #[inline(always)]
            fn sub(self, other: Self) -> Self {
                // SAFETY: see above.
                Self::r(unsafe { _mm256_sub_epi8(self.0, other.0) })
            }

            #[inline(always)]
            fn shl(self, n: u32) -> Self {
                if L::GFNI {
                    self.affine(Affine8::shl(n))
                } else {
                    self.shift_by_words(n, true)
                }
            }

            #[inline(always)]
            fn shr(self, n: u32) -> Self {
                if L::GFNI {
                    self.affine(Affine8::shr(n))
                } else {
                    self.shift_by_words(n, false)
                }
            }

            #[inline(always)]
            fn cmp_eq(self, other: Self) -> Self {
                // SAFETY: see above.
                Self::r(unsafe { _mm256_cmpeq_epi8(self.0, other.0) })
            }

            /// `a <= b` iff `min(a, b) == a`.
            #[inline(always)]
            fn cmp_le(self, other: Self) -> Self {
                // SAFETY: see above.
                Self::r(unsafe { _mm256_cmpeq_epi8(_mm256_min_epu8(self.0, other.0), self.0) })
            }

            /// The table in both halves: VPSHUFB looks up within its own.
            #[inline(always)]
            fn lut16(self, table: [u8; 16]) -> Self {
                let table = <X86x16<L> as Lanes>::load(self.isa(), &table);
                // SAFETY: see above.
                Self::r(unsafe {
                    _mm256_shuffle_epi8(_mm256_broadcastsi128_si256(table.0), self.0)
                })
            }

            #[inline(always)]
            fn to_bitmask(self) -> u32 {
                // SAFETY: see above.
                unsafe { _mm256_movemask_epi8(self.0) }.cast_unsigned()
            }

            #[inline(always)]
            fn min(self, other: Self) -> Self {
                // SAFETY: see above.
                Self::r(unsafe { _mm256_min_epu8(self.0, other.0) })
            }

            #[inline(always)]
            fn max(self, other: Self) -> Self {
                // SAFETY: see above.
                Self::r(unsafe { _mm256_max_epu8(self.0, other.0) })
            }

            /// As [`shuffle`](Lanes::shuffle), with the top bit cleared
            /// for VPSHUFB; the blend reads bit 4 of the index as given.
            #[inline(always)]
            fn permute(self, idx: Self) -> Self {
                let low4 = idx.and(Self::splat(self.isa(), 0x0F));
                // SAFETY: see above.
                Self::r(unsafe {
                    let low = _mm256_permute2x128_si256::<0x00>(self.0, self.0);
                    let high = _mm256_permute2x128_si256::<0x11>(self.0, self.0);
                    _mm256_blendv_epi8(
                        _mm256_shuffle_epi8(low, low4.0),
                        _mm256_shuffle_epi8(high, low4.0),
                        _mm256_slli_epi16::<3>(idx.0),
                    )
                })
            }

            /// Sixty-four bytes across two YMM tables: four `vpshufb` and three `vpblendvb`,
            /// reading index bits 4 and 5 directly through word shifts.
            #[inline(always)]
            fn permute2(table: [Self; 2], idx: Self) -> Self {
                // SAFETY: see above.
                Self::r(unsafe {
                    let low4 = _mm256_and_si256(idx.0, _mm256_set1_epi8(0x0F));
                    let s4 = _mm256_slli_epi16::<3>(idx.0);
                    let s5 = _mm256_slli_epi16::<2>(idx.0);
                    let t0 = _mm256_permute2x128_si256::<0x00>(table[0].0, table[0].0);
                    let t1 = _mm256_permute2x128_si256::<0x11>(table[0].0, table[0].0);
                    let t2 = _mm256_permute2x128_si256::<0x00>(table[1].0, table[1].0);
                    let t3 = _mm256_permute2x128_si256::<0x11>(table[1].0, table[1].0);
                    let lo = _mm256_blendv_epi8(
                        _mm256_shuffle_epi8(t0, low4),
                        _mm256_shuffle_epi8(t1, low4),
                        s4,
                    );
                    let hi = _mm256_blendv_epi8(
                        _mm256_shuffle_epi8(t2, low4),
                        _mm256_shuffle_epi8(t3, low4),
                        s4,
                    );
                    _mm256_blendv_epi8(lo, hi, s5)
                })
            }

            /// VPSHUFB reads four index bits and stays in its half, so
            /// each half of the table is laid in both halves and shuffled
            /// by the whole index, and index bit 4 picks between the two:
            /// shifted to the top of its byte, it is what VPBLENDVB reads.
            /// A top bit set zeroes both, as the contract asks.
            #[inline(always)]
            fn shuffle(self, idx: Self) -> Self {
                // SAFETY: see above.
                Self::r(unsafe {
                    let low = _mm256_permute2x128_si256::<0x00>(self.0, self.0);
                    let high = _mm256_permute2x128_si256::<0x11>(self.0, self.0);
                    _mm256_blendv_epi8(
                        _mm256_shuffle_epi8(low, idx.0),
                        _mm256_shuffle_epi8(high, idx.0),
                        _mm256_slli_epi16::<3>(idx.0),
                    )
                })
            }

            /// As two pairs of XMM registers: VPALIGNR in a YMM slides
            /// each half by itself, which is another function.
            #[inline(always)]
            fn concat_shift(self, other: Self, n: usize) -> Self {
                let pair = |x: Self| {
                    let (lo, hi) = x.halves();
                    Pair::from_halves(lo, hi)
                };
                let (lo, hi) = pair(self).concat_shift(pair(other), n).halves();
                Self::from_halves(lo, hi)
            }

            #[inline(always)]
            fn add_sat(self, other: Self) -> Self {
                // SAFETY: see above.
                Self::r(unsafe { _mm256_adds_epu8(self.0, other.0) })
            }

            #[inline(always)]
            fn sub_sat(self, other: Self) -> Self {
                // SAFETY: see above.
                Self::r(unsafe { _mm256_subs_epu8(self.0, other.0) })
            }

            /// The unpacks interleave within each half; the low halves of
            /// both results are the interleave of lanes `0..16`.
            #[inline(always)]
            fn unpack_lo(self, other: Self) -> Self {
                // SAFETY: see above.
                Self::r(unsafe {
                    _mm256_permute2x128_si256::<0x20>(
                        _mm256_unpacklo_epi8(self.0, other.0),
                        _mm256_unpackhi_epi8(self.0, other.0),
                    )
                })
            }

            #[inline(always)]
            fn unpack_hi(self, other: Self) -> Self {
                // SAFETY: see above.
                Self::r(unsafe {
                    _mm256_permute2x128_si256::<0x31>(
                        _mm256_unpacklo_epi8(self.0, other.0),
                        _mm256_unpackhi_epi8(self.0, other.0),
                    )
                })
            }

            /// VPSADBW leaves a sum in each 64-bit quarter.
            #[inline(always)]
            fn sum_abs_diff(self, other: Self) -> u32 {
                // SAFETY: see above.
                let sums = Self::r(unsafe { _mm256_sad_epu8(self.0, other.0) }).bytes();
                // Each quarter is at most 8 × 255: two bytes.
                (0..4)
                    .map(|q| u32::from(u16::from_le_bytes([sums[8 * q], sums[8 * q + 1]])))
                    .sum()
            }

            #[inline(always)]
            fn mul_add_pairs(self, weights: Self) -> Self {
                // SAFETY: see above.
                Self::r(unsafe { _mm256_maddubs_epi16(self.0, weights.0) })
            }

            #[inline(always)]
            fn avg_round(self, other: Self) -> Self {
                // SAFETY: see above.
                Self::r(unsafe { _mm256_avg_epu8(self.0, other.0) })
            }

            /// As on sixteen lanes: one `gf2p8affineqb` with GFNI and the
            /// constant term as an XOR, two nibble lookups without.
            #[inline(always)]
            fn affine(self, map: Affine8) -> Self {
                if !L::GFNI {
                    return affine_by_lut16(self, map);
                }
                // SAFETY: see above; `L::GFNI` was checked just before.
                let linear = Self::r(unsafe {
                    _mm256_gf2p8affine_epi64_epi8::<0>(
                        self.0,
                        _mm256_set1_epi64x(map.matrix().cast_signed()),
                    )
                });
                if map.is_linear() {
                    linear
                } else {
                    linear.xor(Self::splat(self.isa(), map.add()))
                }
            }

            #[inline(always)]
            fn sra(self, n: u32) -> Self {
                if L::GFNI {
                    self.affine(Affine8::sra(n))
                } else {
                    sra_by_shifts(self, n)
                }
            }

            #[inline(always)]
            fn rotl(self, n: u32) -> Self {
                if L::GFNI {
                    self.affine(Affine8::rotl(n))
                } else {
                    rotl_by_shifts(self, n)
                }
            }

            #[inline(always)]
            fn rotr(self, n: u32) -> Self {
                if L::GFNI {
                    self.affine(Affine8::rotr(n))
                } else {
                    rotl_by_shifts(self, (8 - n % 8) % 8)
                }
            }
        }

        /// Sixty-four lanes in a ZMM register, at an x86 level with
        /// AVX-512 BW, VBMI and GFNI.
        ///
        /// A compare is a mask register and
        /// [`to_bitmask`](Lanes::to_bitmask) reads one, so a compare
        /// folded straight into a bitmask never becomes bytes; VPERMB
        /// and VPERMI2B cross the whole register in one instruction.
        #[derive(Clone, Copy)]
        pub struct X86x64<L>(__m512i, PhantomData<L>);

        /// Lane numbers, and the two interleaves of `self` (0..64) with
        /// `other` (64..128) as VPERMI2B indexes them.
        const IOTA: [u8; 64] = {
            let mut t = [0u8; 64];
            let mut i = 0;
            while i < 64 {
                // Below 64.
                #[allow(clippy::cast_possible_truncation)]
                {
                    t[i] = i as u8;
                }
                i += 1;
            }
            t
        };
        const fn interleave(from: u8) -> [u8; 64] {
            let mut t = [0u8; 64];
            let mut k = 0;
            while k < 32 {
                // Below 32.
                #[allow(clippy::cast_possible_truncation)]
                let lane = from + k as u8;
                t[2 * k] = lane;
                t[2 * k + 1] = 64 + lane;
                k += 1;
            }
            t
        }
        const UNPACK_LO: [u8; 64] = interleave(0);
        const UNPACK_HI: [u8; 64] = interleave(32);

        // SAFETY, for every intrinsic below: a value of `X86x64<L>` exists,
        // so the CPU has `L`'s features: AVX-512 F, BW and VBMI, and GFNI.
        impl<L: X86Avx512> X86x64<L> {
            #[inline(always)]
            const fn r(v: __m512i) -> Self {
                Self(v, PhantomData)
            }

            /// Lanes `0..32` from `lo`, `32..64` from `hi`.
            #[inline(always)]
            #[must_use]
            pub fn from_halves(lo: X86x32<L>, hi: X86x32<L>) -> Self {
                // SAFETY: see above.
                Self::r(unsafe { _mm512_inserti64x4::<1>(_mm512_castsi256_si512(lo.0), hi.0) })
            }

            /// The two halves, lanes `0..32` and `32..64`.
            #[inline(always)]
            #[must_use]
            pub fn halves(self) -> (X86x32<L>, X86x32<L>) {
                // SAFETY: see above.
                unsafe {
                    (
                        X86x32::r(_mm512_castsi512_si256(self.0)),
                        X86x32::r(_mm512_extracti64x4_epi64::<1>(self.0)),
                    )
                }
            }

            #[inline(always)]
            fn bytes(self) -> [u8; 64] {
                let mut out = [0u8; 64];
                // SAFETY: see above; an unaligned store of 64 bytes into 64.
                unsafe { _mm512_storeu_si512(out.as_mut_ptr().cast(), self.0) };
                out
            }

            #[inline(always)]
            fn constant(isa: L, bytes: &[u8; 64]) -> Self {
                <Self as Lanes>::load(isa, bytes)
            }
        }

        impl<L: X86Avx512> crate::lanes::sealed::Sealed for X86x64<L> {}

        impl<L: X86Avx512> Lanes for X86x64<L> {
            const LANES: usize = 64;
            type Bitmask = u64;
            type Isa = L;

            #[inline(always)]
            fn isa(self) -> L {
                // SAFETY: the value exists, see above.
                unsafe { L::assume() }
            }

            #[inline(always)]
            fn splat(isa: L, b: u8) -> Self {
                let _ = isa;
                // SAFETY: see above.
                Self::r(unsafe { _mm512_set1_epi8(b.cast_signed()) })
            }

            #[inline(always)]
            fn load(isa: L, bytes: &[u8]) -> Self {
                let _ = isa;
                assert!(
                    bytes.len() == 64,
                    "U8x64::load needs 64 bytes, got {}",
                    bytes.len()
                );
                // SAFETY: see above; an unaligned load of the 64 bytes
                // the assert counted.
                Self::r(unsafe { _mm512_loadu_si512(bytes.as_ptr().cast()) })
            }

            #[inline(always)]
            fn lane(self, i: usize) -> u8 {
                self.bytes()[i]
            }

            #[inline(always)]
            fn and(self, other: Self) -> Self {
                // SAFETY: see above.
                Self::r(unsafe { _mm512_and_si512(self.0, other.0) })
            }

            #[inline(always)]
            fn or(self, other: Self) -> Self {
                // SAFETY: see above.
                Self::r(unsafe { _mm512_or_si512(self.0, other.0) })
            }

            #[inline(always)]
            fn xor(self, other: Self) -> Self {
                // SAFETY: see above.
                Self::r(unsafe { _mm512_xor_si512(self.0, other.0) })
            }

            #[inline(always)]
            fn not(self) -> Self {
                // SAFETY: see above.
                Self::r(unsafe { _mm512_xor_si512(self.0, _mm512_set1_epi8(-1)) })
            }

            #[inline(always)]
            fn add(self, other: Self) -> Self {
                // SAFETY: see above.
                Self::r(unsafe { _mm512_add_epi8(self.0, other.0) })
            }

            #[inline(always)]
            fn sub(self, other: Self) -> Self {
                // SAFETY: see above.
                Self::r(unsafe { _mm512_sub_epi8(self.0, other.0) })
            }

            #[inline(always)]
            fn shl(self, n: u32) -> Self {
                self.affine(Affine8::shl(n))
            }

            #[inline(always)]
            fn shr(self, n: u32) -> Self {
                self.affine(Affine8::shr(n))
            }

            #[inline(always)]
            fn cmp_eq(self, other: Self) -> Self {
                // SAFETY: see above.
                Self::r(unsafe { _mm512_movm_epi8(_mm512_cmpeq_epi8_mask(self.0, other.0)) })
            }

            #[inline(always)]
            fn cmp_le(self, other: Self) -> Self {
                // SAFETY: see above.
                Self::r(unsafe { _mm512_movm_epi8(_mm512_cmple_epu8_mask(self.0, other.0)) })
            }

            #[inline(always)]
            fn cmp_lt(self, other: Self) -> Self {
                // SAFETY: see above.
                Self::r(unsafe { _mm512_movm_epi8(_mm512_cmplt_epu8_mask(self.0, other.0)) })
            }

            /// The table in all four quarters.
            #[inline(always)]
            fn lut16(self, table: [u8; 16]) -> Self {
                let table = <X86x16<L> as Lanes>::load(self.isa(), &table);
                // SAFETY: see above.
                Self::r(unsafe { _mm512_shuffle_epi8(_mm512_broadcast_i32x4(table.0), self.0) })
            }

            #[inline(always)]
            fn to_bitmask(self) -> u64 {
                // SAFETY: see above.
                unsafe { _mm512_movepi8_mask(self.0) }
            }

            #[inline(always)]
            fn min(self, other: Self) -> Self {
                // SAFETY: see above.
                Self::r(unsafe { _mm512_min_epu8(self.0, other.0) })
            }

            #[inline(always)]
            fn max(self, other: Self) -> Self {
                // SAFETY: see above.
                Self::r(unsafe { _mm512_max_epu8(self.0, other.0) })
            }

            /// VPERMB reads six index bits, the whole register, and no
            /// other: the instruction is the contract.
            #[inline(always)]
            fn permute(self, idx: Self) -> Self {
                // SAFETY: see above.
                Self::r(unsafe { _mm512_permutexvar_epi8(idx.0, self.0) })
            }

            /// VPERMB reads six index bits, the whole register; the top
            /// bit zeroes through the mask.
            #[inline(always)]
            fn shuffle(self, idx: Self) -> Self {
                // SAFETY: see above.
                Self::r(unsafe {
                    _mm512_maskz_permutexvar_epi8(!_mm512_movepi8_mask(idx.0), idx.0, self.0)
                })
            }

            /// VPERMI2B over the two registers with the lane numbers moved
            /// up by `n`; the mask zeroes the lanes past the end.
            #[inline(always)]
            fn concat_shift(self, other: Self, n: usize) -> Self {
                let Ok(n) = u8::try_from(n) else {
                    return Self::zero(self.isa());
                };
                if n >= 128 {
                    return Self::zero(self.isa());
                }
                let idx = Self::constant(self.isa(), &IOTA).add(Self::splat(self.isa(), n));
                // SAFETY: see above.
                Self::r(unsafe {
                    let inside = _mm512_cmplt_epu8_mask(idx.0, _mm512_set1_epi8(i8::MIN));
                    _mm512_maskz_permutex2var_epi8(inside, self.0, idx.0, other.0)
                })
            }

            #[inline(always)]
            fn add_sat(self, other: Self) -> Self {
                // SAFETY: see above.
                Self::r(unsafe { _mm512_adds_epu8(self.0, other.0) })
            }

            #[inline(always)]
            fn sub_sat(self, other: Self) -> Self {
                // SAFETY: see above.
                Self::r(unsafe { _mm512_subs_epu8(self.0, other.0) })
            }

            #[inline(always)]
            fn unpack_lo(self, other: Self) -> Self {
                let idx = Self::constant(self.isa(), &UNPACK_LO);
                // SAFETY: see above.
                Self::r(unsafe { _mm512_permutex2var_epi8(self.0, idx.0, other.0) })
            }

            #[inline(always)]
            fn unpack_hi(self, other: Self) -> Self {
                let idx = Self::constant(self.isa(), &UNPACK_HI);
                // SAFETY: see above.
                Self::r(unsafe { _mm512_permutex2var_epi8(self.0, idx.0, other.0) })
            }

            #[inline(always)]
            fn sum_abs_diff(self, other: Self) -> u32 {
                // SAFETY: see above.
                let sum = unsafe { _mm512_reduce_add_epi64(_mm512_sad_epu8(self.0, other.0)) };
                // At most 64 × 255.
                #[allow(clippy::cast_possible_truncation, clippy::cast_sign_loss)]
                let sum = sum as u32;
                sum
            }

            #[inline(always)]
            fn mul_add_pairs(self, weights: Self) -> Self {
                // SAFETY: see above.
                Self::r(unsafe { _mm512_maddubs_epi16(self.0, weights.0) })
            }

            #[inline(always)]
            fn avg_round(self, other: Self) -> Self {
                // SAFETY: see above.
                Self::r(unsafe { _mm512_avg_epu8(self.0, other.0) })
            }

            #[inline(always)]
            fn affine(self, map: Affine8) -> Self {
                // SAFETY: see above.
                let linear = Self::r(unsafe {
                    _mm512_gf2p8affine_epi64_epi8::<0>(
                        self.0,
                        _mm512_set1_epi64(map.matrix().cast_signed()),
                    )
                });
                if map.is_linear() {
                    linear
                } else {
                    linear.xor(Self::splat(self.isa(), map.add()))
                }
            }

            #[inline(always)]
            fn sra(self, n: u32) -> Self {
                self.affine(Affine8::sra(n))
            }

            #[inline(always)]
            fn rotl(self, n: u32) -> Self {
                self.affine(Affine8::rotl(n))
            }

            #[inline(always)]
            fn rotr(self, n: u32) -> Self {
                self.affine(Affine8::rotr(n))
            }
        }

        // The bytes, as every other carrier compares and prints them.
        macro_rules! bytes_eq_debug {
            ($t:ident, $bound:ident, $name:literal) => {
                impl<L: $bound> PartialEq for $t<L> {
                    #[inline(always)]
                    fn eq(&self, other: &Self) -> bool {
                        self.bytes() == other.bytes()
                    }
                }

                impl<L: $bound> Eq for $t<L> {}

                impl<L: $bound> core::fmt::Debug for $t<L> {
                    // Debug output, not a hot path.
                    #[allow(clippy::missing_inline_in_public_items)]
                    fn fmt(&self, f: &mut core::fmt::Formatter<'_>) -> core::fmt::Result {
                        f.debug_tuple($name).field(&self.bytes()).finish()
                    }
                }
            };
        }

        // A level that is its own proof (`Native`, when the build has the
        // features) needs no token for the plain constructors.
        macro_rules! plain_constructors {
            ($t:ident, $bound:ident, $lanes:literal) => {
                impl<L: $bound + Default> $t<L> {
                    /// `b` in every lane.
                    #[inline(always)]
                    #[must_use]
                    pub fn splat(b: u8) -> Self {
                        <Self as Lanes>::splat(L::default(), b)
                    }

                    #[doc = concat!("Lanes from ", $lanes, " bytes, lane 0 first.")]
                    /// # Panics
                    #[doc = concat!("If `bytes.len() != ", $lanes, "`.")]
                    #[inline(always)]
                    #[must_use]
                    pub fn load(bytes: &[u8]) -> Self {
                        <Self as Lanes>::load(L::default(), bytes)
                    }

                    /// Every lane zero.
                    #[inline(always)]
                    #[must_use]
                    pub fn zero() -> Self {
                        <Self as Lanes>::zero(L::default())
                    }
                }
            };
        }

        plain_constructors!(X86x32, X86Avx2, "32");
        plain_constructors!(X86x64, X86Avx512, "64");

        bytes_eq_debug!(X86x32, X86Avx2, "U8x32");
        bytes_eq_debug!(X86x64, X86Avx512, "U8x64");
    }

    pub use wide::{X86x32, X86x64};
}

#[cfg(all(target_arch = "x86_64", target_feature = "sse2"))]
pub use x86::{X86x16, X86x32, X86x64};

// --- 16 lanes on aarch64: NEON --------------------------------------------------------

/// Same boundary as the SSSE3 module: the intrinsics are `unsafe` only for
/// the feature requirement, and `cfg` settles that at compile time.
#[cfg(all(
    target_arch = "aarch64",
    target_feature = "neon",
    not(feature = "portable")
))]
#[allow(unsafe_code)]
mod neon {
    use core::arch::aarch64::{
        uint8x16_t, uint8x16x2_t, uint8x16x4_t, vabdq_u8, vaddlvq_u8, vaddq_u8, vandq_u8, vceqq_u8,
        vcleq_u8, vcltzq_s8, vcombine_s16, vcombine_u8, vcreate_u8, vdupq_n_s8, vdupq_n_u8,
        veorq_u8, vget_high_s8, vget_high_u8, vget_lane_u64, vget_low_s8, vget_low_s16,
        vget_low_u8, vgetq_lane_u32, vgetq_lane_u64, vhaddq_u8, vld1q_u8, vmovl_s8, vmovl_u8,
        vmull_high_s16, vmull_s16, vmvnq_u8, vorrq_u8, vpaddq_s32, vpaddq_u8, vqaddq_u8,
        vqmovn_s32, vqsubq_u8, vqtbl1q_u8, vqtbl2q_u8, vqtbl4q_u8, vqtbx4q_u8, vrbitq_u8,
        vreinterpret_u64_u8, vreinterpretq_s8_u8, vreinterpretq_s16_u16, vreinterpretq_u8_s8,
        vreinterpretq_u8_s16, vreinterpretq_u16_u8, vreinterpretq_u32_u8, vreinterpretq_u64_u8,
        vrhaddq_u8, vshlq_s8, vshlq_u8, vshrn_n_u16, vsubq_u8, vzip1q_u8, vzip2q_u8,
    };

    use super::{Lanes, U8x8};
    use crate::isa::Native;

    /// Sixteen lanes in a NEON register.
    #[derive(Clone, Copy)]
    pub struct Neon16(uint8x16_t);

    impl Neon16 {
        /// Lanes from two words: lanes `0..8` from `lo`, `8..16` from `hi`.
        #[inline(always)]
        #[must_use]
        pub fn from_halves(lo: u64, hi: u64) -> Self {
            // SAFETY: NEON is enabled by cfg.
            Self(unsafe { vcombine_u8(vcreate_u8(lo), vcreate_u8(hi)) })
        }

        /// The two words, lanes `0..8` and `8..16`.
        #[inline(always)]
        #[must_use]
        pub fn halves(self) -> (u64, u64) {
            // SAFETY: NEON is enabled by cfg.
            unsafe {
                let v = vreinterpretq_u64_u8(self.0);
                (vgetq_lane_u64::<0>(v), vgetq_lane_u64::<1>(v))
            }
        }
    }

    /// NEON in the build is the proof, so the plain constructors need no
    /// token.
    impl Neon16 {
        /// `b` in every lane.
        #[inline(always)]
        #[must_use]
        pub fn splat(b: u8) -> Self {
            <Self as Lanes>::splat(Native, b)
        }

        /// Lanes from 16 bytes, lane 0 first.
        ///
        /// # Panics
        ///
        /// If `bytes.len() != 16`.
        #[inline(always)]
        #[must_use]
        pub fn load(bytes: &[u8]) -> Self {
            <Self as Lanes>::load(Native, bytes)
        }

        /// Every lane zero.
        #[inline(always)]
        #[must_use]
        pub fn zero() -> Self {
            <Self as Lanes>::zero(Native)
        }
    }

    impl Neon16 {
        /// The top bit of every lane, moved to where the lane stands in its byte of the bitmask.
        #[inline(always)]
        fn place(self) -> uint8x16_t {
            const PLACES: [u8; 16] = [1, 2, 4, 8, 16, 32, 64, 128, 1, 2, 4, 8, 16, 32, 64, 128];
            // SAFETY: NEON is enabled by cfg; sixteen bytes to load.
            unsafe {
                vandq_u8(
                    vcltzq_s8(vreinterpretq_s8_u8(self.0)),
                    vld1q_u8(PLACES.as_ptr()),
                )
            }
        }
    }

    impl crate::lanes::sealed::Sealed for Neon16 {}

    impl Lanes for Neon16 {
        const LANES: usize = 16;
        type Bitmask = u16;
        type Isa = Native;

        #[inline(always)]
        fn isa(self) -> Native {
            Native
        }

        #[inline(always)]
        fn splat(_: Native, b: u8) -> Self {
            // SAFETY: NEON is enabled by cfg.
            Self(unsafe { vdupq_n_u8(b) })
        }

        #[inline(always)]
        fn load(_: Native, bytes: &[u8]) -> Self {
            assert!(
                bytes.len() == 16,
                "U8x16::load needs 16 bytes, got {}",
                bytes.len()
            );
            let (lo, hi) = (U8x8::load(&bytes[..8]), U8x8::load(&bytes[8..]));
            Self::from_halves(lo.bits(), hi.bits())
        }

        #[inline(always)]
        fn lane(self, i: usize) -> u8 {
            let (lo, hi) = self.halves();
            if i < 8 {
                U8x8::new(lo).lane(i)
            } else {
                U8x8::new(hi).lane(i - 8)
            }
        }

        #[inline(always)]
        fn and(self, other: Self) -> Self {
            // SAFETY: NEON is enabled by cfg.
            Self(unsafe { vandq_u8(self.0, other.0) })
        }

        #[inline(always)]
        fn or(self, other: Self) -> Self {
            // SAFETY: NEON is enabled by cfg.
            Self(unsafe { vorrq_u8(self.0, other.0) })
        }

        #[inline(always)]
        fn xor(self, other: Self) -> Self {
            // SAFETY: NEON is enabled by cfg.
            Self(unsafe { veorq_u8(self.0, other.0) })
        }

        #[inline(always)]
        fn not(self) -> Self {
            // SAFETY: NEON is enabled by cfg.
            Self(unsafe { vmvnq_u8(self.0) })
        }

        #[inline(always)]
        fn add(self, other: Self) -> Self {
            // SAFETY: NEON is enabled by cfg.
            Self(unsafe { vaddq_u8(self.0, other.0) })
        }

        #[inline(always)]
        fn sub(self, other: Self) -> Self {
            // SAFETY: NEON is enabled by cfg.
            Self(unsafe { vsubq_u8(self.0, other.0) })
        }

        /// A negative count shifts right; the lane shift needs no mask.
        #[inline(always)]
        fn shl(self, n: u32) -> Self {
            if n >= 8 {
                return Self::zero();
            }
            // `n < 8` fits an i8.
            #[allow(clippy::cast_possible_truncation, clippy::cast_possible_wrap)]
            let count = n as i8;
            // SAFETY: NEON is enabled by cfg.
            Self(unsafe { vshlq_u8(self.0, vdupq_n_s8(count)) })
        }

        #[inline(always)]
        fn shr(self, n: u32) -> Self {
            if n >= 8 {
                return Self::zero();
            }
            #[allow(clippy::cast_possible_truncation, clippy::cast_possible_wrap)]
            let count = -(n as i8);
            // SAFETY: NEON is enabled by cfg.
            Self(unsafe { vshlq_u8(self.0, vdupq_n_s8(count)) })
        }

        #[inline(always)]
        fn cmp_eq(self, other: Self) -> Self {
            // SAFETY: NEON is enabled by cfg.
            Self(unsafe { vceqq_u8(self.0, other.0) })
        }

        #[inline(always)]
        fn cmp_le(self, other: Self) -> Self {
            // SAFETY: NEON is enabled by cfg.
            Self(unsafe { vcleq_u8(self.0, other.0) })
        }

        /// `tbl` returns zero for any index `>= 16`; keeping bit 7 of the
        /// lane in the index gives PSHUFB's contract for free.
        #[inline(always)]
        fn lut16(self, table: [u8; 16]) -> Self {
            // SAFETY: NEON is enabled by cfg.
            Self(unsafe { vqtbl1q_u8(Self::load(&table).0, vandq_u8(self.0, vdupq_n_u8(0x8F))) })
        }

        /// No movemask on NEON: widen the top bits to full lanes, narrow
        /// every 16-bit pair to a nibble per lane (`shrn` by 4), then
        /// gather one bit of each nibble.
        #[inline(always)]
        fn to_bitmask(self) -> u16 {
            // SAFETY: NEON is enabled by cfg.
            let mut x = unsafe {
                let full = vcltzq_s8(vreinterpretq_s8_u8(self.0));
                let nibbles = vshrn_n_u16::<4>(vreinterpretq_u16_u8(full));
                vget_lane_u64::<0>(vreinterpret_u64_u8(nibbles))
            } & 0x1111_1111_1111_1111;
            x = (x | x >> 3) & 0x3333_3333_3333_3333;
            x = (x | x >> 6) & 0x0F0F_0F0F_0F0F_0F0F;
            x = (x | x >> 12) & 0x00FF_00FF_00FF_00FF;
            x = (x | x >> 24) & 0x0000_FFFF_0000_FFFF;
            x |= x >> 48;
            // Sixteen gathered bits.
            #[allow(clippy::cast_possible_truncation)]
            let bits = x as u16;
            bits
        }

        const TABLE256: bool = true;

        /// `tbl` reads zero past its table and `tbx` leaves what was there, so one of the first and
        /// three of the second, each with the index moved down by what came before, are a table of
        /// all the bytes with nothing compared and nothing picked.
        #[inline(always)]
        fn lut256(self, table: &[u8; 256]) -> Self {
            // SAFETY: NEON is enabled by cfg; sixty-four bytes behind each quarter of the table.
            unsafe {
                let part = |k: usize| {
                    let p = table.as_ptr().add(64 * k);
                    uint8x16x4_t(
                        vld1q_u8(p),
                        vld1q_u8(p.add(16)),
                        vld1q_u8(p.add(32)),
                        vld1q_u8(p.add(48)),
                    )
                };
                let mut out = vqtbl4q_u8(part(0), self.0);
                out = vqtbx4q_u8(out, part(1), vsubq_u8(self.0, vdupq_n_u8(64)));
                out = vqtbx4q_u8(out, part(2), vsubq_u8(self.0, vdupq_n_u8(128)));
                Self(vqtbx4q_u8(out, part(3), vsubq_u8(self.0, vdupq_n_u8(192))))
            }
        }

        /// A table of two registers is one `tbl`: an index past it reads zero, so the index is cut
        /// to the table first.
        #[inline(always)]
        fn permute2(table: [Self; 2], idx: Self) -> Self {
            // SAFETY: NEON is enabled by cfg.
            Self(unsafe {
                vqtbl2q_u8(
                    uint8x16x2_t(table[0].0, table[1].0),
                    vandq_u8(idx.0, vdupq_n_u8(0x1F)),
                )
            })
        }

        /// And a table of four, which is sixty-four bytes looked up by sixteen in one instruction.
        #[inline(always)]
        fn permute4(table: [Self; 4], idx: Self) -> Self {
            // SAFETY: NEON is enabled by cfg.
            Self(unsafe {
                vqtbl4q_u8(
                    uint8x16x4_t(table[0].0, table[1].0, table[2].0, table[3].0),
                    vandq_u8(idx.0, vdupq_n_u8(0x3F)),
                )
            })
        }

        /// Two registers to one word with nothing left to gather: each lane keeps the one bit that
        /// is its place in a byte, and three sums of neighbours bring eight lanes to a byte.
        #[inline(always)]
        fn bitmask2(lo: Self, hi: Self) -> u32 {
            // SAFETY: NEON is enabled by cfg.
            unsafe {
                let sum = vpaddq_u8(lo.place(), hi.place());
                let sum = vpaddq_u8(sum, sum);
                vgetq_lane_u32::<0>(vreinterpretq_u32_u8(vpaddq_u8(sum, sum)))
            }
        }

        /// Four registers to one word, and one move out of the vector registers for all sixty-four
        /// lanes.
        #[inline(always)]
        fn bitmask4(of: [Self; 4]) -> u64 {
            // SAFETY: NEON is enabled by cfg.
            unsafe {
                let low = vpaddq_u8(of[0].place(), of[1].place());
                let high = vpaddq_u8(of[2].place(), of[3].place());
                let sum = vpaddq_u8(low, high);
                vgetq_lane_u64::<0>(vreinterpretq_u64_u8(vpaddq_u8(sum, sum)))
            }
        }

        #[inline(always)]
        fn permute(self, idx: Self) -> Self {
            // SAFETY: NEON is enabled by cfg.
            Self(unsafe { vqtbl1q_u8(self.0, vandq_u8(idx.0, vdupq_n_u8(0x0F))) })
        }

        #[inline(always)]
        fn shuffle(self, idx: Self) -> Self {
            // SAFETY: NEON is enabled by cfg.
            Self(unsafe { vqtbl1q_u8(self.0, vandq_u8(idx.0, vdupq_n_u8(0x8F))) })
        }

        /// A two-table lookup over `self ++ other`: `tbl` returns zero for
        /// any index past the 32 bytes, which is the contract's zero fill.
        #[inline(always)]
        fn concat_shift(self, other: Self, n: usize) -> Self {
            if n >= 32 {
                return Self::zero();
            }
            // `n < 32` fits a u8.
            #[allow(clippy::cast_possible_truncation)]
            let start = n as u8;
            let iota = Self::load(&[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]);
            // SAFETY: NEON is enabled by cfg.
            Self(unsafe {
                vqtbl2q_u8(
                    uint8x16x2_t(self.0, other.0),
                    vaddq_u8(iota.0, vdupq_n_u8(start)),
                )
            })
        }

        #[inline(always)]
        fn add_sat(self, other: Self) -> Self {
            // SAFETY: NEON is enabled by cfg.
            Self(unsafe { vqaddq_u8(self.0, other.0) })
        }

        #[inline(always)]
        fn sub_sat(self, other: Self) -> Self {
            // SAFETY: NEON is enabled by cfg.
            Self(unsafe { vqsubq_u8(self.0, other.0) })
        }

        #[inline(always)]
        fn unpack_lo(self, other: Self) -> Self {
            // SAFETY: NEON is enabled by cfg.
            Self(unsafe { vzip1q_u8(self.0, other.0) })
        }

        #[inline(always)]
        fn unpack_hi(self, other: Self) -> Self {
            // SAFETY: NEON is enabled by cfg.
            Self(unsafe { vzip2q_u8(self.0, other.0) })
        }

        #[inline(always)]
        fn sum_abs_diff(self, other: Self) -> u32 {
            // SAFETY: NEON is enabled by cfg.
            u32::from(unsafe { vaddlvq_u8(vabdq_u8(self.0, other.0)) })
        }

        /// No PMADDUBSW on NEON: widen both sides to 16 bits, multiply to
        /// 32, add the pairs, narrow with saturation.
        #[inline(always)]
        fn mul_add_pairs(self, weights: Self) -> Self {
            // SAFETY: NEON is enabled by cfg.
            Self(unsafe {
                let a_lo = vreinterpretq_s16_u16(vmovl_u8(vget_low_u8(self.0)));
                let a_hi = vreinterpretq_s16_u16(vmovl_u8(vget_high_u8(self.0)));
                let w = vreinterpretq_s8_u8(weights.0);
                let w_lo = vmovl_s8(vget_low_s8(w));
                let w_hi = vmovl_s8(vget_high_s8(w));
                let p0 = vmull_s16(vget_low_s16(a_lo), vget_low_s16(w_lo));
                let p1 = vmull_high_s16(a_lo, w_lo);
                let p2 = vmull_s16(vget_low_s16(a_hi), vget_low_s16(w_hi));
                let p3 = vmull_high_s16(a_hi, w_hi);
                let sums = vcombine_s16(
                    vqmovn_s32(vpaddq_s32(p0, p1)),
                    vqmovn_s32(vpaddq_s32(p2, p3)),
                );
                vreinterpretq_u8_s16(sums)
            })
        }

        #[inline(always)]
        fn reverse_bits(self) -> Self {
            // SAFETY: NEON is enabled by cfg.
            Self(unsafe { vrbitq_u8(self.0) })
        }

        /// A negative count on signed lanes is the arithmetic shift;
        /// past the width it leaves the sign.
        #[inline(always)]
        fn sra(self, n: u32) -> Self {
            // `n.min(8)` fits an i8.
            #[allow(clippy::cast_possible_truncation, clippy::cast_possible_wrap)]
            let count = -(n.min(8) as i8);
            // SAFETY: NEON is enabled by cfg.
            Self(unsafe {
                vreinterpretq_u8_s8(vshlq_s8(vreinterpretq_s8_u8(self.0), vdupq_n_s8(count)))
            })
        }

        #[inline(always)]
        fn avg_round(self, other: Self) -> Self {
            // SAFETY: NEON is enabled by cfg.
            Self(unsafe { vrhaddq_u8(self.0, other.0) })
        }

        #[inline(always)]
        fn avg_floor(self, other: Self) -> Self {
            // SAFETY: NEON is enabled by cfg.
            Self(unsafe { vhaddq_u8(self.0, other.0) })
        }
    }
}
#[cfg(all(
    target_arch = "aarch64",
    target_feature = "neon",
    not(feature = "portable")
))]
pub use neon::Neon16;

// --- 16 lanes anywhere: two SWAR words ----------------------------------

mod swar {
    use core::marker::PhantomData;

    use super::{Affine8, Lanes, U8x8};
    use crate::isa::{Isa, Portable};

    /// Sixteen lanes as two [`U8x8`] halves: sound on any CPU, so it
    /// serves any level that can be made without asking the CPU
    /// ([`Portable`], and [`Native`](crate::isa::Native) in a build without
    /// SSSE3 or NEON).
    // One field, as on NEON: the public API may not depend on how many
    // halves a target keeps (public-api/ has a file for each).
    #[derive(Clone, Copy)]
    pub struct Swar16<I = Portable>([U8x8; 2], PhantomData<I>);

    impl<I: Isa + Default> Swar16<I> {
        #[inline(always)]
        const fn r(halves: [U8x8; 2]) -> Self {
            Self(halves, PhantomData)
        }

        /// Lanes from two words: lanes `0..8` from `lo`, `8..16` from `hi`.
        // Not `const`: the SIMD carriers can't be, and an API that is
        // `const` on some targets compiles on some machines.
        #[allow(clippy::missing_const_for_fn)]
        #[inline(always)]
        #[must_use]
        pub fn from_halves(lo: u64, hi: u64) -> Self {
            Self::r([U8x8::new(lo), U8x8::new(hi)])
        }

        /// The two words, lanes `0..8` and `8..16`.
        #[allow(clippy::missing_const_for_fn)]
        #[inline(always)]
        #[must_use]
        pub fn halves(self) -> (u64, u64) {
            (self.0[0].bits(), self.0[1].bits())
        }

        /// `b` in every lane. No token: SWAR runs anywhere.
        #[inline(always)]
        #[must_use]
        pub fn splat(b: u8) -> Self {
            Self::r([U8x8::splat(b), U8x8::splat(b)])
        }

        /// Lanes from 16 bytes, lane 0 first.
        ///
        /// # Panics
        ///
        /// If `bytes.len() != 16`.
        #[inline(always)]
        #[must_use]
        pub fn load(bytes: &[u8]) -> Self {
            assert!(
                bytes.len() == 16,
                "U8x16::load needs 16 bytes, got {}",
                bytes.len()
            );
            Self::r([U8x8::load(&bytes[..8]), U8x8::load(&bytes[8..])])
        }

        /// Every lane zero.
        #[inline(always)]
        #[must_use]
        pub fn zero() -> Self {
            Self::splat(0)
        }

        #[inline(always)]
        fn map(self, other: Self, f: impl Fn(U8x8, U8x8) -> U8x8) -> Self {
            Self::r([f(self.0[0], other.0[0]), f(self.0[1], other.0[1])])
        }

        #[inline(always)]
        fn each(self, f: impl Fn(U8x8) -> U8x8) -> Self {
            Self::r([f(self.0[0]), f(self.0[1])])
        }
    }

    impl<I: Isa + Default> crate::lanes::sealed::Sealed for Swar16<I> {}

    impl<I: Isa + Default> Lanes for Swar16<I> {
        const LANES: usize = 16;
        type Bitmask = u16;
        type Isa = I;

        #[inline(always)]
        fn isa(self) -> I {
            I::default()
        }

        #[inline(always)]
        fn splat(_: I, b: u8) -> Self {
            Self::splat(b)
        }

        #[inline(always)]
        fn load(_: I, bytes: &[u8]) -> Self {
            Self::load(bytes)
        }

        #[inline(always)]
        fn lane(self, i: usize) -> u8 {
            if i < 8 {
                self.0[0].lane(i)
            } else {
                self.0[1].lane(i - 8)
            }
        }

        #[inline(always)]
        fn and(self, other: Self) -> Self {
            self.map(other, U8x8::and)
        }

        #[inline(always)]
        fn or(self, other: Self) -> Self {
            self.map(other, U8x8::or)
        }

        #[inline(always)]
        fn xor(self, other: Self) -> Self {
            self.map(other, U8x8::xor)
        }

        #[inline(always)]
        fn not(self) -> Self {
            self.each(U8x8::not)
        }

        #[inline(always)]
        fn add(self, other: Self) -> Self {
            self.map(other, U8x8::add)
        }

        #[inline(always)]
        fn sub(self, other: Self) -> Self {
            self.map(other, U8x8::sub)
        }

        #[inline(always)]
        fn shl(self, n: u32) -> Self {
            self.each(|h| h.shl(n))
        }

        #[inline(always)]
        fn shr(self, n: u32) -> Self {
            self.each(|h| h.shr(n))
        }

        #[inline(always)]
        fn cmp_eq(self, other: Self) -> Self {
            self.map(other, U8x8::cmp_eq)
        }

        #[inline(always)]
        fn cmp_le(self, other: Self) -> Self {
            self.map(other, U8x8::cmp_le)
        }

        #[inline(always)]
        fn lut16(self, table: [u8; 16]) -> Self {
            self.each(|h| h.lut16(table))
        }

        const TABLE256: bool = true;

        #[inline(always)]
        fn lut256(self, table: &[u8; 256]) -> Self {
            self.each(|h| h.lut256(table))
        }

        /// Sixteen-byte table in two registers: select word and shift, no stack traffic.
        #[inline(always)]
        fn permute(self, idx: Self) -> Self {
            let (t0, t1) = (self.0[0].bits(), self.0[1].bits());
            let look = |w: u64| {
                let mut out = 0u64;
                for (k, b) in w.to_le_bytes().into_iter().enumerate() {
                    let word = if b & 8 == 0 { t0 } else { t1 };
                    out |= ((word >> (8 * (b & 7))) & 0xFF) << (8 * k);
                }
                U8x8::new(out)
            };
            Self::r([look(idx.0[0].bits()), look(idx.0[1].bits())])
        }

        /// Direct 32-byte lookup, avoiding two 16-byte permutes and a SWAR blend.
        #[inline(always)]
        fn permute2(table: [Self; 2], idx: Self) -> Self {
            let mut bytes = [0u8; 32];
            for (dst, v) in bytes.as_chunks_mut::<16>().0.iter_mut().zip(table) {
                dst[..8].copy_from_slice(&v.0[0].bits().to_le_bytes());
                dst[8..].copy_from_slice(&v.0[1].bits().to_le_bytes());
            }
            let look = |w: u64| {
                let b = w.to_le_bytes();
                U8x8::load(&[
                    bytes[usize::from(b[0] & 31)],
                    bytes[usize::from(b[1] & 31)],
                    bytes[usize::from(b[2] & 31)],
                    bytes[usize::from(b[3] & 31)],
                    bytes[usize::from(b[4] & 31)],
                    bytes[usize::from(b[5] & 31)],
                    bytes[usize::from(b[6] & 31)],
                    bytes[usize::from(b[7] & 31)],
                ])
            };
            Self::r([look(idx.0[0].bits()), look(idx.0[1].bits())])
        }

        /// Direct 64-byte lookup, avoiding four 16-byte permutes and three SWAR blends.
        #[inline(always)]
        fn permute4(table: [Self; 4], idx: Self) -> Self {
            let mut bytes = [0u8; 64];
            for (dst, v) in bytes.as_chunks_mut::<16>().0.iter_mut().zip(table) {
                dst[..8].copy_from_slice(&v.0[0].bits().to_le_bytes());
                dst[8..].copy_from_slice(&v.0[1].bits().to_le_bytes());
            }
            let look = |w: u64| {
                let b = w.to_le_bytes();
                U8x8::load(&[
                    bytes[usize::from(b[0] & 63)],
                    bytes[usize::from(b[1] & 63)],
                    bytes[usize::from(b[2] & 63)],
                    bytes[usize::from(b[3] & 63)],
                    bytes[usize::from(b[4] & 63)],
                    bytes[usize::from(b[5] & 63)],
                    bytes[usize::from(b[6] & 63)],
                    bytes[usize::from(b[7] & 63)],
                ])
            };
            Self::r([look(idx.0[0].bits()), look(idx.0[1].bits())])
        }

        /// Sixteen-byte shuffle in two registers: branchless zeroing when bit 7 is set.
        #[inline(always)]
        fn shuffle(self, idx: Self) -> Self {
            let (t0, t1) = (self.0[0].bits(), self.0[1].bits());
            let look = |w: u64| {
                let mut out = 0u64;
                for (k, b) in w.to_le_bytes().into_iter().enumerate() {
                    let word = if b & 8 == 0 { t0 } else { t1 };
                    let mask = u64::from(!(b.cast_signed() >> 7).cast_unsigned());
                    out |= ((word >> (8 * (b & 7))) & mask) << (8 * k);
                }
                U8x8::new(out)
            };
            Self::r([look(idx.0[0].bits()), look(idx.0[1].bits())])
        }

        #[inline(always)]
        fn concat_shift(self, other: Self, n: usize) -> Self {
            let [a0, a1] = self.0;
            let [b0, b1] = other.0;
            Self::r(match n {
                0..=7 => [a0.concat_shift(a1, n), a1.concat_shift(b0, n)],
                8..=15 => [a1.concat_shift(b0, n - 8), b0.concat_shift(b1, n - 8)],
                16..=23 => [
                    b0.concat_shift(b1, n - 16),
                    b1.concat_shift(U8x8::zero(), n - 16),
                ],
                24..=31 => [b1.concat_shift(U8x8::zero(), n - 24), U8x8::zero()],
                _ => [U8x8::zero(), U8x8::zero()],
            })
        }

        #[inline(always)]
        fn to_bitmask(self) -> u16 {
            u16::from(self.0[0].to_bitmask()) | u16::from(self.0[1].to_bitmask()) << 8
        }

        #[inline(always)]
        fn affine(self, map: Affine8) -> Self {
            self.each(|h| h.affine(map))
        }

        #[inline(always)]
        fn reverse_bits(self) -> Self {
            self.each(U8x8::reverse_bits)
        }
    }
}

pub use swar::Swar16;

/// The carrier of [`Native`](crate::isa::Native): SSSE3 or NEON when the
/// build has it, two SWAR words otherwise. What [`U8x16`] is.
#[cfg(all(
    target_arch = "x86_64",
    target_feature = "ssse3",
    not(feature = "portable")
))]
pub type NativeU8x16 = X86x16<crate::isa::Native>;
/// The carrier of [`Native`](crate::isa::Native): SSSE3 or NEON when the
/// build has it, two SWAR words otherwise. What [`U8x16`] is.
#[cfg(all(
    target_arch = "aarch64",
    target_feature = "neon",
    not(feature = "portable")
))]
pub type NativeU8x16 = Neon16;
/// The carrier of [`Native`](crate::isa::Native): SSSE3 or NEON when the
/// build has it, two SWAR words otherwise. What [`U8x16`] is.
#[cfg(not(any(
    all(
        target_arch = "x86_64",
        target_feature = "ssse3",
        not(feature = "portable")
    ),
    all(
        target_arch = "aarch64",
        target_feature = "neon",
        not(feature = "portable")
    )
)))]
pub type NativeU8x16 = Swar16<crate::isa::Native>;

/// Sixteen lanes with the instructions the build proves: what
/// `U8x16::splat(b)` and `U8x16::load(bytes)` make, no token asked. For
/// another level, `I::U8x16` with that level's token.
pub type U8x16 = NativeU8x16;

// --- twice the lanes anywhere: two carriers side by side ----------------

mod pair {
    /// `$body` for each half of a pair, written out twice. A closure here
    /// would be a function of its own, with no target feature: where the
    /// kernel around it is long enough that LLVM leaves it a call, every
    /// intrinsic in it stays a call too.
    macro_rules! each {
        ($pair:expr, |$half:ident| $body:expr) => {{
            let pair = $pair;
            Pair([
                {
                    let $half = pair.0[0];
                    $body
                },
                {
                    let $half = pair.0[1];
                    $body
                },
            ])
        }};
    }

    use super::{Affine8, Lanes};
    use crate::word::Word;

    /// A bitmask word and the word twice its width: what
    /// [`Lanes::to_bitmask`] of a [`Pair`] is made of.
    // Public in a private module: the bound on `Pair` has to name it, and
    // nobody else has to. The three words below are all there will be.
    pub trait Half: Word {
        /// The word of twice the bits.
        type Double: Word;
        /// `lo` in the low half, `hi` in the high half.
        fn join(lo: Self, hi: Self) -> Self::Double;
    }

    macro_rules! half {
        ($($half:ty => $double:ty),*) => {$(
            impl Half for $half {
                type Double = $double;
                #[inline(always)]
                fn join(lo: Self, hi: Self) -> $double {
                    <$double>::from(lo) | <$double>::from(hi) << <$half>::BITS
                }
            }
        )*};
    }

    half!(u8 => u16, u16 => u32, u32 => u64);

    /// Twice the lanes of `L`: two registers side by side, the low lanes
    /// in the first.
    ///
    /// Sound wherever `L` is, so it is how a level without a wider
    /// register has the wider carrier, and what a wider register is
    /// checked against. Per-lane operations run on each half. The three
    /// that cross lanes are compositions of the halves' own:
    /// [`shuffle`](Lanes::shuffle) is two shuffles and a blend on the
    /// index bit that names the half, [`unpack_lo`](Lanes::unpack_lo) is
    /// both unpacks of the low halves, and
    /// [`concat_shift`](Lanes::concat_shift) is two windows over four
    /// registers.
    #[derive(Clone, Copy, PartialEq, Eq)]
    pub struct Pair<L>([L; 2]);

    impl<L: Lanes> Pair<L> {
        /// Lanes `0..L::LANES` from `lo`, the rest from `hi`.
        #[inline(always)]
        #[must_use]
        pub const fn from_halves(lo: L, hi: L) -> Self {
            Self([lo, hi])
        }

        /// The two halves, low lanes first.
        #[inline(always)]
        #[must_use]
        pub fn halves(self) -> (L, L) {
            self.0.into()
        }

        #[inline(always)]
        fn map(self, other: Self, f: impl Fn(L, L) -> L) -> Self {
            Self([f(self.0[0], other.0[0]), f(self.0[1], other.0[1])])
        }

        #[inline(always)]
        fn each(self, f: impl Fn(L) -> L) -> Self {
            Self([f(self.0[0]), f(self.0[1])])
        }
    }

    /// With a level the build proves, the plain constructors need no token.
    impl<L: Lanes<Isa: Default>> Pair<L>
    where
        L::Bitmask: Half,
    {
        /// `b` in every lane.
        #[inline(always)]
        #[must_use]
        pub fn splat(b: u8) -> Self {
            <Self as Lanes>::splat(L::Isa::default(), b)
        }

        /// Lanes from `2 * L::LANES` bytes, lane 0 first.
        ///
        /// # Panics
        ///
        /// If `bytes.len()` is anything else.
        #[inline(always)]
        #[must_use]
        pub fn load(bytes: &[u8]) -> Self {
            <Self as Lanes>::load(L::Isa::default(), bytes)
        }

        /// Every lane zero.
        #[inline(always)]
        #[must_use]
        pub fn zero() -> Self {
            Self::splat(0)
        }
    }

    impl<L: Lanes> crate::lanes::sealed::Sealed for Pair<L> {}

    impl<L: Lanes> Lanes for Pair<L>
    where
        L::Bitmask: Half,
    {
        const LANES: usize = 2 * L::LANES;
        type Bitmask = <L::Bitmask as Half>::Double;
        type Isa = L::Isa;

        #[inline(always)]
        fn isa(self) -> L::Isa {
            self.0[0].isa()
        }

        #[inline(always)]
        fn splat(isa: L::Isa, b: u8) -> Self {
            Self([L::splat(isa, b); 2])
        }

        #[inline(always)]
        fn load(isa: L::Isa, bytes: &[u8]) -> Self {
            assert!(
                bytes.len() == Self::LANES,
                "Pair::load needs {} bytes, got {}",
                Self::LANES,
                bytes.len()
            );
            let (lo, hi) = bytes.split_at(L::LANES);
            Self([L::load(isa, lo), L::load(isa, hi)])
        }

        #[inline(always)]
        fn lane(self, i: usize) -> u8 {
            if i < L::LANES {
                self.0[0].lane(i)
            } else {
                self.0[1].lane(i - L::LANES)
            }
        }

        #[inline(always)]
        fn and(self, other: Self) -> Self {
            self.map(other, L::and)
        }

        #[inline(always)]
        fn or(self, other: Self) -> Self {
            self.map(other, L::or)
        }

        #[inline(always)]
        fn xor(self, other: Self) -> Self {
            self.map(other, L::xor)
        }

        #[inline(always)]
        fn not(self) -> Self {
            self.each(L::not)
        }

        #[inline(always)]
        fn add(self, other: Self) -> Self {
            self.map(other, L::add)
        }

        #[inline(always)]
        fn sub(self, other: Self) -> Self {
            self.map(other, L::sub)
        }

        #[inline(always)]
        fn shl(self, n: u32) -> Self {
            each!(self, |h| h.shl(n))
        }

        #[inline(always)]
        fn shr(self, n: u32) -> Self {
            each!(self, |h| h.shr(n))
        }

        #[inline(always)]
        fn cmp_eq(self, other: Self) -> Self {
            self.map(other, L::cmp_eq)
        }

        #[inline(always)]
        fn cmp_le(self, other: Self) -> Self {
            self.map(other, L::cmp_le)
        }

        #[inline(always)]
        fn lut16(self, table: [u8; 16]) -> Self {
            each!(self, |h| h.lut16(table))
        }

        #[inline(always)]
        fn to_bitmask(self) -> Self::Bitmask {
            L::bitmask2(self.0[0], self.0[1])
        }

        const TABLE256: bool = L::TABLE256;

        #[inline(always)]
        fn lut256(self, table: &[u8; 256]) -> Self {
            each!(self, |h| h.lut256(table))
        }

        #[inline(always)]
        fn bitmask2(lo: Self, hi: Self) -> <Self::Bitmask as Half>::Double
        where
            Self::Bitmask: Half,
        {
            L::bitmask4([lo.0[0], lo.0[1], hi.0[0], hi.0[1]])
        }

        // The provided per-lane methods, sent to the halves so that each
        // keeps the instruction its carrier has for it.

        #[inline(always)]
        fn cmp_lt(self, other: Self) -> Self {
            self.map(other, L::cmp_lt)
        }

        #[inline(always)]
        fn blend(self, other: Self, mask: Self) -> Self {
            Self([
                self.0[0].blend(other.0[0], mask.0[0]),
                self.0[1].blend(other.0[1], mask.0[1]),
            ])
        }

        #[inline(always)]
        fn min(self, other: Self) -> Self {
            self.map(other, L::min)
        }

        #[inline(always)]
        fn max(self, other: Self) -> Self {
            self.map(other, L::max)
        }

        #[inline(always)]
        fn lut16_nibbles(self, lo: [u8; 16], hi: [u8; 16]) -> Self {
            each!(self, |h| h.lut16_nibbles(lo, hi))
        }

        #[inline(always)]
        fn add_sat(self, other: Self) -> Self {
            self.map(other, L::add_sat)
        }

        #[inline(always)]
        fn sub_sat(self, other: Self) -> Self {
            self.map(other, L::sub_sat)
        }

        #[inline(always)]
        fn sum_abs_diff(self, other: Self) -> u32 {
            self.0[0].sum_abs_diff(other.0[0]) + self.0[1].sum_abs_diff(other.0[1])
        }

        #[inline(always)]
        fn mul_add_pairs(self, weights: Self) -> Self {
            self.map(weights, L::mul_add_pairs)
        }

        #[inline(always)]
        fn affine(self, map: Affine8) -> Self {
            each!(self, |h| h.affine(map))
        }

        #[inline(always)]
        fn reverse_bits(self) -> Self {
            self.each(L::reverse_bits)
        }

        #[inline(always)]
        fn sra(self, n: u32) -> Self {
            each!(self, |h| h.sra(n))
        }

        #[inline(always)]
        fn rotl(self, n: u32) -> Self {
            each!(self, |h| h.rotl(n))
        }

        #[inline(always)]
        fn avg_round(self, other: Self) -> Self {
            self.map(other, L::avg_round)
        }

        #[inline(always)]
        fn avg_floor(self, other: Self) -> Self {
            self.map(other, L::avg_floor)
        }

        #[inline(always)]
        fn ternary(self, b: Self, c: Self, table: u8) -> Self {
            Self([
                self.0[0].ternary(b.0[0], c.0[0], table),
                self.0[1].ternary(b.0[1], c.0[1], table),
            ])
        }

        // The three that cross lanes.

        /// A half's permute reads its index modulo the half's lanes, so
        /// the halves are asked for a permute with both of them as the
        /// table: two of their own and a blend, or one where a carrier
        /// has a table that long.
        #[inline(always)]
        fn permute(self, idx: Self) -> Self {
            each!(idx, |i| L::permute2(self.0, i))
        }

        #[inline(always)]
        fn permute2(table: [Self; 2], idx: Self) -> Self {
            let [low, high] = table;
            each!(idx, |i| L::permute4(
                [low.0[0], low.0[1], high.0[0], high.0[1]],
                i
            ))
        }

        /// A half's shuffle reads its index modulo the half's lanes and
        /// zeroes on the top bit, so each half of the table is shuffled by
        /// the whole index and the bit worth `L::LANES` picks between them.
        #[inline(always)]
        fn shuffle(self, idx: Self) -> Self {
            const { assert!(L::LANES.is_power_of_two() && L::LANES <= 64) };
            // At most 64, so it fits.
            #[allow(clippy::cast_possible_truncation)]
            let half_bit = L::splat(self.isa(), L::LANES as u8);
            let zero = L::zero(self.isa());
            each!(idx, |i| {
                let low = i.and(half_bit).cmp_eq(zero);
                self.0[1].shuffle(i).blend(self.0[0].shuffle(i), low)
            })
        }

        /// The window starts in one of four registers and ends in the
        /// next, for either half of the result.
        #[inline(always)]
        fn concat_shift(self, other: Self, n: usize) -> Self {
            let zero = L::zero(self.isa());
            let part = |k: usize| match k {
                0 => self.0[0],
                1 => self.0[1],
                2 => other.0[0],
                3 => other.0[1],
                _ => zero,
            };
            let (q, r) = (n / L::LANES, n % L::LANES);
            Self([
                part(q).concat_shift(part(q + 1), r),
                part(q + 1).concat_shift(part(q + 2), r),
            ])
        }

        #[inline(always)]
        fn unpack_lo(self, other: Self) -> Self {
            Self([
                self.0[0].unpack_lo(other.0[0]),
                self.0[0].unpack_hi(other.0[0]),
            ])
        }

        #[inline(always)]
        fn unpack_hi(self, other: Self) -> Self {
            Self([
                self.0[1].unpack_lo(other.0[1]),
                self.0[1].unpack_hi(other.0[1]),
            ])
        }
    }

    impl<L: Lanes> core::fmt::Debug for Pair<L>
    where
        L::Bitmask: Half,
    {
        // Debug output, not a hot path.
        #[allow(clippy::missing_inline_in_public_items)]
        fn fmt(&self, f: &mut core::fmt::Formatter<'_>) -> core::fmt::Result {
            let mut bytes = [0u8; 64];
            for (i, byte) in bytes.iter_mut().enumerate().take(Self::LANES) {
                *byte = self.lane(i);
            }
            let name = match Self::LANES {
                16 => "U8x16",
                32 => "U8x32",
                64 => "U8x64",
                _ => "Pair",
            };
            f.debug_tuple(name).field(&&bytes[..Self::LANES]).finish()
        }
    }
}

pub use pair::Pair;

/// Thirty-two lanes of [`Native`](crate::isa::Native): a YMM register
/// when the build has AVX2, two [`U8x16`] side by side otherwise.
#[cfg(all(
    target_arch = "x86_64",
    target_feature = "avx2",
    not(feature = "portable")
))]
pub type NativeU8x32 = X86x32<crate::isa::Native>;
/// Thirty-two lanes of [`Native`](crate::isa::Native): a YMM register
/// when the build has AVX2, two [`U8x16`] side by side otherwise.
#[cfg(not(all(
    target_arch = "x86_64",
    target_feature = "avx2",
    not(feature = "portable")
)))]
pub type NativeU8x32 = Pair<NativeU8x16>;
/// Sixty-four lanes of [`Native`](crate::isa::Native): a ZMM register
/// when the build has AVX-512 BW, VBMI and GFNI, two [`U8x32`] side by
/// side otherwise.
#[cfg(all(
    target_arch = "x86_64",
    target_feature = "avx512bw",
    target_feature = "avx512vbmi",
    target_feature = "gfni",
    not(feature = "portable")
))]
pub type NativeU8x64 = X86x64<crate::isa::Native>;
/// Sixty-four lanes of [`Native`](crate::isa::Native): a ZMM register
/// when the build has AVX-512 BW, VBMI and GFNI, two [`U8x32`] side by
/// side otherwise.
#[cfg(not(all(
    target_arch = "x86_64",
    target_feature = "avx512bw",
    target_feature = "avx512vbmi",
    target_feature = "gfni",
    not(feature = "portable")
)))]
pub type NativeU8x64 = Pair<NativeU8x32>;

/// Thirty-two lanes with the instructions the build proves. For another
/// level, `I::U8x32` with that level's token.
pub type U8x32 = NativeU8x32;
/// Sixty-four lanes with the instructions the build proves: one bit a
/// lane fills a `u64`. For another level, `I::U8x64` with that level's
/// token.
pub type U8x64 = NativeU8x64;

// One `Eq` and one `Debug` for every 16-lane carrier, over `halves`: the
// portable one used to derive its own and print two `U8x8`s where the
// others printed sixteen bytes, so a failing test read differently on
// every machine it failed on.
macro_rules! halves_eq_debug {
    ($([$($g:tt)*] $t:ty),*) => {$(
        impl<$($g)*> PartialEq for $t {
            #[inline(always)]
            fn eq(&self, other: &Self) -> bool {
                self.halves() == other.halves()
            }
        }

        impl<$($g)*> Eq for $t {}

        impl<$($g)*> core::fmt::Debug for $t {
            // Debug output, not a hot path.
            #[allow(clippy::missing_inline_in_public_items)]
            fn fmt(&self, f: &mut core::fmt::Formatter<'_>) -> core::fmt::Result {
                let (lo, hi) = self.halves();
                let mut bytes = [0u8; 16];
                bytes[..8].copy_from_slice(&lo.to_le_bytes());
                bytes[8..].copy_from_slice(&hi.to_le_bytes());
                f.debug_tuple("U8x16").field(&bytes).finish()
            }
        }
    )*};
}

halves_eq_debug!([I: Isa + Default] Swar16<I>);
#[cfg(all(target_arch = "x86_64", target_feature = "sse2"))]
halves_eq_debug!([L: crate::isa::X86Level] X86x16<L>);
#[cfg(all(
    target_arch = "aarch64",
    target_feature = "neon",
    not(feature = "portable")
))]
halves_eq_debug!([] Neon16);
