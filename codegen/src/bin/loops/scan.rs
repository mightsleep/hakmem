//! Bytes to masks, sixty-four at a time, on the widest registers the
//! machine has.
//!
//! Sixty-four bytes in sixteen lanes are four movemasks a class; a class
//! costs one extraction a register, and the extractions are the
//! bottleneck (about one a cycle). Thirty-two lanes halve them and
//! sixty-four make it one, so the kernels are written once over
//! [`Lanes`] and run at every width hakmem has: `I::U8x16`, `I::U8x32`
//! and `I::U8x64` of a level `I`, which are a register where the level
//! has one that wide and a pair of narrower ones where it does not.
//! `--speed` compares them. This file was where the wider lanes were
//! first written, with their own tokens and intrinsics; they are
//! hakmem's now, and nothing here is `unsafe`.
//!
//! Two kernels. [`Level::newlines`] is the whole text's newline mask,
//! which is all the line walk needs: one compare and one extraction a
//! register. [`Level::classes`] classifies one block into every class,
//! and the parser asks for it only on the lines it reads.

use hakmem::isa::Isa;
use hakmem::lanes::Lanes;

/// The characters objdump's grammar turns on, one class each.
pub const CHARS: [u8; 6] = *b"\n\t#:<>";
pub const NL: usize = 0;
pub const TAB: usize = 1;
pub const HASH: usize = 2;
pub const COLON: usize = 3;
pub const LT: usize = 4;
pub const GT: usize = 5;

/// A byte is in class `k` iff `LO[low nibble] & HI[high nibble]` has bit
/// `7 - k`: the classes fill the byte from the top, so the movemask of
/// the lookup is class 0 and each `x + x` brings up the next. Built from
/// `CHARS`; `tables_are_exact` checks that no other byte lands in a class.
pub const LO: [u8; 16] = table(false);
pub const HI: [u8; 16] = table(true);

const fn table(high: bool) -> [u8; 16] {
    let mut t = [0u8; 16];
    let mut k = 0;
    while k < CHARS.len() {
        let c = CHARS[k];
        let i = if high { c >> 4 } else { c & 15 };
        t[i as usize] |= 0x80 >> k;
        k += 1;
    }
    t
}

/// One bit per byte of a block, per class.
pub type Masks = [u64; CHARS.len()];

/// The newline mask of every 64 bytes, the tail padded with zeros.
#[inline(always)]
fn newlines_in<B: Lanes<Bitmask: Into<u64>>>(t: B::Isa, text: &[u8], out: &mut Vec<u64>) {
    out.reserve(text.len().div_ceil(64));
    let nl = B::splat(t, b'\n');
    let (blocks, tail) = text.as_chunks::<64>();
    for block in blocks {
        let mut m = 0;
        let mut i = 0;
        while i < 64 {
            m |= B::load(t, &block[i..i + B::LANES])
                .cmp_eq(nl)
                .to_bitmask()
                .into()
                << i;
            i += B::LANES;
        }
        out.push(m);
    }
    if !tail.is_empty() {
        out.push(
            tail.iter()
                .enumerate()
                .fold(0, |m, (i, &b)| m | u64::from(b == b'\n') << i),
        );
    }
}

/// Every class of one block: one lookup a register, then per class one
/// extraction a register and an add to bring up the next class. Plain
/// loops over a fixed array, no `array::map`: its closure stayed out of
/// line once, outside the target features, and every lookup was a call.
#[inline(always)]
fn classes_in<B: Lanes<Bitmask: Into<u64>>>(t: B::Isa, block: &[u8; 64]) -> Masks {
    let n = 64 / B::LANES;
    let mut x = [B::splat(t, 0); 4];
    for (i, r) in x.iter_mut().enumerate().take(n) {
        *r = B::load(t, &block[i * B::LANES..(i + 1) * B::LANES]).lut16_nibbles(LO, HI);
    }
    let mut out = [0u64; CHARS.len()];
    for m in &mut out {
        for (i, r) in x.iter_mut().enumerate().take(n) {
            *m |= r.to_bitmask().into() << (i * B::LANES);
            *r = r.add(*r);
        }
    }
    out
}

#[inline(always)]
fn classes_all_in<B: Lanes<Bitmask: Into<u64>>>(t: B::Isa, text: &[u8], out: &mut Vec<Masks>) {
    let (blocks, tail) = text.as_chunks::<64>();
    out.reserve(blocks.len() + 1);
    for block in blocks {
        out.push(classes_in::<B>(t, block));
    }
    if !tail.is_empty() {
        out.push(classes_in::<B>(t, &pad(tail)));
    }
}

pub fn pad(bytes: &[u8]) -> [u8; 64] {
    let mut b = [0u8; 64];
    b[..bytes.len()].copy_from_slice(bytes);
    b
}

/// How many lanes a register of the kernels has.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum Width {
    W64,
    W32,
    W16,
}

/// Which registers classify: a width at one of hakmem's levels. The
/// widest at the best level the CPU has, or any of them for `--check` and
/// `--speed`.
#[derive(Clone, Copy)]
pub struct Level {
    width: Width,
    isa: hakmem::isa::Level,
}

impl core::fmt::Debug for Level {
    fn fmt(&self, f: &mut core::fmt::Formatter<'_>) -> core::fmt::Result {
        let lanes = match self.width {
            Width::W64 => 64,
            Width::W32 => 32,
            Width::W16 => 16,
        };
        write!(f, "{lanes} lanes, {:?}", self.isa)
    }
}

impl Level {
    pub fn detect() -> Self {
        Self {
            width: Width::W64,
            isa: hakmem::isa::detect(),
        }
    }

    /// Widest first, and within a width the best level first.
    pub fn all() -> Vec<Self> {
        let mut levels: Vec<_> = hakmem::isa::available().collect();
        levels.reverse();
        [Width::W64, Width::W32, Width::W16]
            .into_iter()
            .flat_map(|width| levels.iter().map(move |&isa| Self { width, isa }))
            .collect()
    }

    pub fn newlines(self, text: &[u8]) -> Vec<u64> {
        let mut out = Vec::new();
        self.newlines_into(text, &mut out);
        out
    }

    pub fn newlines_into(self, text: &[u8], out: &mut Vec<u64>) {
        let width = self.width;
        hakmem::dispatch!(self.isa, |cpu| newlines_at(cpu, width, text, out));
    }

    pub fn classes(self, block: &[u8; 64]) -> Masks {
        let width = self.width;
        hakmem::dispatch!(self.isa, |cpu| classes_at(cpu, width, block))
    }

    /// Every class of every block: the bulk pass the tool used to make,
    /// kept for `--speed` and `--check`.
    pub fn classes_all(self, text: &[u8]) -> Vec<Masks> {
        let mut out = Vec::new();
        self.classes_all_into(text, &mut out);
        out
    }

    pub fn classes_all_into(self, text: &[u8], out: &mut Vec<Masks>) {
        let width = self.width;
        hakmem::dispatch!(self.isa, |cpu| classes_all_at(cpu, width, text, out));
    }
}

// The width is picked inside the level's trampoline, so each arm is the
// kernel compiled with the level's features.

#[inline(always)]
fn newlines_at<I: Isa>(cpu: I, width: Width, text: &[u8], out: &mut Vec<u64>) {
    match width {
        Width::W64 => newlines_in::<I::U8x64>(cpu, text, out),
        Width::W32 => newlines_in::<I::U8x32>(cpu, text, out),
        Width::W16 => newlines_in::<I::U8x16>(cpu, text, out),
    }
}
#[inline(always)]
fn classes_at<I: Isa>(cpu: I, width: Width, block: &[u8; 64]) -> Masks {
    match width {
        Width::W64 => classes_in::<I::U8x64>(cpu, block),
        Width::W32 => classes_in::<I::U8x32>(cpu, block),
        Width::W16 => classes_in::<I::U8x16>(cpu, block),
    }
}
#[inline(always)]
fn classes_all_at<I: Isa>(cpu: I, width: Width, text: &[u8], out: &mut Vec<Masks>) {
    match width {
        Width::W64 => classes_all_in::<I::U8x64>(cpu, text, out),
        Width::W32 => classes_all_in::<I::U8x32>(cpu, text, out),
        Width::W16 => classes_all_in::<I::U8x16>(cpu, text, out),
    }
}

/// A byte at a time: what `--check` holds every level to.
pub fn classes_naive(text: &[u8]) -> Vec<Masks> {
    let mut out = vec![[0u64; CHARS.len()]; text.len().div_ceil(64)];
    for (i, &b) in text.iter().enumerate() {
        for (k, &c) in CHARS.iter().enumerate() {
            if b == c {
                out[i / 64][k] |= 1 << (i % 64);
            }
        }
    }
    out
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn tables_are_exact() {
        for b in 0..=255u8 {
            let class = LO[usize::from(b & 15)] & HI[usize::from(b >> 4)];
            let want = CHARS.iter().position(|&c| c == b).map_or(0, |k| 0x80 >> k);
            assert_eq!(class, want, "byte {b:#04x}");
        }
    }

    #[test]
    fn every_level_matches_the_byte_scan() {
        let mut s = 0x9E37_79B9_7F4A_7C15u64;
        let alphabet = b"\n\t #:<>0123456789abcdefxyz(%),.$*+_{}[]\x00\xff\x8a";
        let text: Vec<u8> = (0..10_000)
            .map(|_| {
                s ^= s << 13;
                s ^= s >> 7;
                s ^= s << 17;
                alphabet[(s % alphabet.len() as u64) as usize]
            })
            .collect();
        for level in Level::all() {
            for len in [0, 1, 15, 16, 31, 32, 63, 64, 65, 127, 1000, 10_000] {
                let t = &text[..len];
                let want = classes_naive(t);
                assert!(level.classes_all(t) == want, "{level:?} classes, len {len}");
                for (w, block) in t.chunks(64).enumerate() {
                    assert!(
                        level.classes(&pad(block)) == want[w],
                        "{level:?} classes of block {w}, len {len}"
                    );
                }
                let nl: Vec<u64> = want.iter().map(|m| m[NL]).collect();
                assert!(level.newlines(t) == nl, "{level:?} newlines, len {len}");
            }
        }
    }
}
