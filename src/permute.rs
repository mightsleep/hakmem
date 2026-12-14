//! Permutations built from delta swaps.
//!
//! A delta swap exchanges two sets of bits a fixed distance apart in
//! three operations (`t = (x ^ (x >> s)) & m; x ^ t ^ (t << s)`). Every
//! bit permutation is a composition of at most `2·log₂ BITS − 1` of them
//! (a Beneš network): [`Benes64`] routes any bijection on `0..64` at
//! compile time, and [`board8`] provides the three-swap 8×8 transposes,
//! flips, rotations and sliding-piece rays for `u64`.

/// A 64-bit bit permutation compiled into an 11-stage Beneš network of
/// delta swaps.
///
/// Every bijection on `0..64` factors into at most 11 delta swaps with
/// shifts `[32, 16, 8, 4, 2, 1, 2, 4, 8, 16, 32]`. Construct at compile
/// time with [`Benes64::new`] (zero-mask stages fold away on a `const`
/// network) and invert in one step with [`Benes64::inverse`].
///
/// ```
/// use hakmem::permute::{Benes64, board8};
///
/// // Compile-time 8x8 transpose routed by the Beneš network.
/// const TRANSPOSE: Benes64 = Benes64::new({
///     let mut to = [0u8; 64];
///     let mut i = 0;
///     while i < 64 {
///         to[i] = ((i % 8) * 8 + i / 8) as u8;
///         i += 1;
///     }
///     to
/// });
/// let x = 0x0123_4567_89AB_CDEF;
/// assert_eq!(TRANSPOSE.apply(x), board8::transpose(x));
/// assert_eq!(TRANSPOSE.inverse().apply(TRANSPOSE.apply(x)), x);
/// ```
#[derive(Clone, Copy, Debug, PartialEq, Eq, Hash)]
pub struct Benes64 {
    masks: [u64; 11],
}

impl Benes64 {
    /// Shifts of the 11 Beneš stages, outer to inner and back out.
    pub const SHIFTS: [u32; 11] = [32, 16, 8, 4, 2, 1, 2, 4, 8, 16, 32];

    /// Routes the bijection where input bit `i` moves to output bit `to[i]`.
    ///
    /// # Panics
    ///
    /// Panics if `to` is not a bijection on `0..64`.
    #[inline]
    #[must_use]
    #[allow(clippy::cast_possible_truncation)]
    pub const fn new(to: [u8; 64]) -> Self {
        let mut seen = 0u64;
        let mut idx = 0;
        while idx < 64 {
            assert!(to[idx] < 64, "Benes64 destination bit out of range 0..64");
            let bit = 1u64 << to[idx];
            assert!(
                seen & bit == 0,
                "Benes64 permutation has duplicate destination"
            );
            seen |= bit;
            idx += 1;
        }

        let mut masks = [0u64; 11];
        let mut cur = to;
        let mut depth = 0usize;
        while depth < 5 {
            let block_size = 64usize >> depth;
            let half = block_size >> 1;
            let blocks = 1usize << depth;
            let mut next = [0u8; 64];
            let mut blk = 0usize;
            while blk < blocks {
                let base = blk * block_size;
                let mut inv = [0u8; 64];
                let mut pos = 0;
                while pos < block_size {
                    inv[cur[base + pos] as usize] = pos as u8;
                    pos += 1;
                }
                // 2-color the bipartite switch graph: each wire and its input partner `wire ^ half`
                // go to opposite subnetworks, as do each output wire and its partner `out ^ half`.
                let mut sub = [0xFFu8; 64];
                let mut start = 0;
                while start < block_size {
                    if sub[start] == 0xFF {
                        let mut wire = start;
                        loop {
                            sub[wire] = 0;
                            let out_partner = (cur[base + wire] as usize) ^ half;
                            let partner = inv[out_partner] as usize;
                            sub[partner] = 1;
                            let next_wire = partner ^ half;
                            if sub[next_wire] != 0xFF {
                                break;
                            }
                            wire = next_wire;
                        }
                    }
                    start += 1;
                }
                let mut sw = 0;
                while sw < half {
                    if sub[sw] == 1 {
                        masks[depth] |= 1u64 << (base + sw);
                    }
                    if sub[inv[sw] as usize] == 1 {
                        masks[10 - depth] |= 1u64 << (base + sw);
                    }
                    sw += 1;
                }
                let mut wire = 0;
                while wire < block_size {
                    let local_in = wire & (half - 1);
                    let local_out = cur[base + wire] & ((half - 1) as u8);
                    let dest_block = if sub[wire] == 0 { base } else { base + half };
                    next[dest_block + local_in] = local_out;
                    wire += 1;
                }
                blk += 1;
            }
            cur = next;
            depth += 1;
        }
        // Middle stage (shift 1): 32 independent 2-wire switches.
        let mut pair = 0usize;
        while pair < 32 {
            if cur[2 * pair] == 1 {
                masks[5] |= 1u64 << (2 * pair);
            }
            pair += 1;
        }
        Self { masks }
    }

    /// Routes the bijection where output bit `j` receives input bit `from[j]`.
    ///
    /// # Panics
    ///
    /// Panics if `from` is not a bijection on `0..64`.
    #[inline]
    #[must_use]
    #[allow(clippy::cast_possible_truncation)]
    pub const fn from_sources(from: [u8; 64]) -> Self {
        let mut seen = 0u64;
        let mut to = [0u8; 64];
        let mut dst = 0;
        while dst < 64 {
            assert!(from[dst] < 64, "Benes64 source bit out of range 0..64");
            let bit = 1u64 << from[dst];
            assert!(seen & bit == 0, "Benes64 permutation has duplicate source");
            seen |= bit;
            to[from[dst] as usize] = dst as u8;
            dst += 1;
        }
        Self::new(to)
    }

    /// The 11 delta-swap masks corresponding to [`Self::SHIFTS`].
    #[inline]
    #[must_use]
    pub const fn masks(self) -> [u64; 11] {
        self.masks
    }

    /// The inverse permutation: each delta swap is its own inverse, so reversing
    /// the stages inverts the whole network.
    #[inline]
    #[must_use]
    pub const fn inverse(self) -> Self {
        let m = self.masks;
        Self {
            masks: [
                m[10], m[9], m[8], m[7], m[6], m[5], m[4], m[3], m[2], m[1], m[0],
            ],
        }
    }

    /// Applies the permutation to `x`.
    #[inline]
    #[must_use]
    pub const fn apply(self, mut x: u64) -> u64 {
        let mut stage = 0;
        while stage < 11 {
            let mask = self.masks[stage];
            if mask != 0 {
                let shift = Self::SHIFTS[stage];
                let diff = (x ^ (x >> shift)) & mask;
                x ^= diff ^ (diff << shift);
            }
            stage += 1;
        }
        x
    }
}

/// An 8×8 bit matrix in a `u64`: bit `8·row + col`. For chess
/// bitboards this is the usual little-endian rank-file mapping
/// (`a1 = 0`, `h8 = 63`, rows = ranks, cols = files).
pub mod board8 {
    use crate::bits::Bits;

    /// Transpose about the main diagonal: bit `(r, c)` moves to `(c, r)`.
    /// Three delta swaps (Hacker's Delight 7-3).
    ///
    /// ```
    /// use hakmem::permute::board8::transpose;
    ///
    /// // A single bit at row 1, col 5 → row 5, col 1.
    /// assert_eq!(transpose(1 << (8 * 1 + 5)), 1 << (8 * 5 + 1));
    /// ```
    #[inline]
    #[must_use]
    pub fn transpose(x: u64) -> u64 {
        let x = x.delta_swap(0x00AA_00AA_00AA_00AA, 7);
        let x = x.delta_swap(0x0000_CCCC_0000_CCCC, 14);
        x.delta_swap(0x0000_0000_F0F0_F0F0, 28)
    }

    /// Reverse the row order: `(r, c)` → `(7 − r, c)`. One byte swap.
    #[inline]
    #[must_use]
    pub const fn flip_vertical(x: u64) -> u64 {
        x.swap_bytes()
    }

    /// Reverse the column order: `(r, c)` → `(r, 7 − c)`. Three delta
    /// swaps reversing the bits of every byte.
    #[inline]
    #[must_use]
    pub fn mirror_horizontal(x: u64) -> u64 {
        let x = x.delta_swap(0x5555_5555_5555_5555, 1);
        let x = x.delta_swap(0x3333_3333_3333_3333, 2);
        x.delta_swap(0x0F0F_0F0F_0F0F_0F0F, 4)
    }

    /// Rotate 90° clockwise (rows upward, columns rightward):
    /// `(r, c)` → `(7 − c, r)`.
    #[inline]
    #[must_use]
    pub fn rotate_90_cw(x: u64) -> u64 {
        flip_vertical(transpose(x))
    }

    /// Rotate 90° counter-clockwise: `(r, c)` → `(c, 7 − r)`.
    #[inline]
    #[must_use]
    pub fn rotate_90_ccw(x: u64) -> u64 {
        transpose(flip_vertical(x))
    }

    /// Rotate 180°: `(r, c)` → `(7 − r, 7 − c)`. Bit reversal.
    #[inline]
    #[must_use]
    pub const fn rotate_180(x: u64) -> u64 {
        x.reverse_bits()
    }

    const FILE_A: u64 = 0x0101_0101_0101_0101;
    const FILE_H: u64 = FILE_A << 7;

    /// A sliding direction on the board.
    #[derive(Clone, Copy, Debug, PartialEq, Eq)]
    pub enum Dir {
        /// Up a file: `+8`.
        North,
        /// Down a file: `-8`.
        South,
        /// Along a rank towards h: `+1`.
        East,
        /// Along a rank towards a: `-1`.
        West,
        /// `+9`.
        NorthEast,
        /// `+7`.
        NorthWest,
        /// `-7`.
        SouthEast,
        /// `-9`.
        SouthWest,
    }

    impl Dir {
        /// The eight directions, the queen's set.
        pub const ALL: [Self; 8] = [
            Self::North,
            Self::South,
            Self::East,
            Self::West,
            Self::NorthEast,
            Self::NorthWest,
            Self::SouthEast,
            Self::SouthWest,
        ];

        /// Stride, whether it shifts up, and the squares a step may land
        /// on (everything but the file a step off the board wraps into).
        const fn step(self) -> (u32, bool, u64) {
            match self {
                Self::North => (8, true, u64::MAX),
                Self::South => (8, false, u64::MAX),
                Self::East => (1, true, !FILE_A),
                Self::West => (1, false, !FILE_H),
                Self::NorthEast => (9, true, !FILE_A),
                Self::NorthWest => (7, true, !FILE_H),
                Self::SouthEast => (7, false, !FILE_A),
                Self::SouthWest => (9, false, !FILE_H),
            }
        }

        /// One step of every bit of `x` in this direction; bits that would
        /// leave the board vanish.
        #[inline]
        #[must_use]
        pub const fn shift(self, x: u64) -> u64 {
            let (s, up, keep) = self.step();
            (if up { x << s } else { x >> s }) & keep
        }
    }

    /// Squares attacked by the sliding pieces `pieces` in direction `dir`.
    ///
    /// With `empty` the empty squares: every square reached up to and
    /// including the first occupied one. Kogge–Stone through
    /// [`Bits::fill_up`] / [`Bits::fill_down`] with the wrap file masked
    /// out of the propagation, then one more step. Eight calls make a
    /// queen; no table.
    ///
    /// ```
    /// use hakmem::permute::board8::{Dir, slide};
    ///
    /// // A rook on a1, a blocker on a5 and one on e1.
    /// let rook = 1u64;
    /// let occupied = 1u64 << 32 | 1 << 4;
    /// assert_eq!(slide(rook, !occupied, Dir::North), 0x0000_0001_0101_0100);
    /// assert_eq!(slide(rook, !occupied, Dir::East), 0b1_1110);
    /// assert_eq!(slide(rook, !occupied, Dir::West), 0);
    /// ```
    #[inline]
    #[must_use]
    pub fn slide(pieces: u64, empty: u64, dir: Dir) -> u64 {
        let (s, up, keep) = dir.step();
        let propagate = empty & keep;
        let filled = if up {
            pieces.fill_up(propagate, s)
        } else {
            pieces.fill_down(propagate, s)
        };
        dir.shift(filled)
    }
}

#[cfg(test)]
mod tests {
    use super::{Benes64, board8};

    fn reference(to: &[u8; 64], x: u64) -> u64 {
        let mut out = 0u64;
        for (i, &dst) in to.iter().enumerate() {
            if (x >> i) & 1 != 0 {
                out |= 1u64 << dst;
            }
        }
        out
    }

    #[test]
    fn benes_matches_reference_on_structured_and_random_permutations() {
        // Identity
        let id: [u8; 64] = core::array::from_fn(|i| u8::try_from(i).unwrap());
        let b_id = Benes64::new(id);
        assert_eq!(b_id.masks(), [0; 11]);
        assert_eq!(b_id.apply(0xDEAD_BEEF_CAFE_BABE), 0xDEAD_BEEF_CAFE_BABE);

        // Bit reversal and 8x8 transpose
        let rev: [u8; 64] = core::array::from_fn(|i| u8::try_from(63 - i).unwrap());
        let b_rev = Benes64::new(rev);
        let tr: [u8; 64] = core::array::from_fn(|i| u8::try_from((i % 8) * 8 + i / 8).unwrap());
        let b_tr = Benes64::new(tr);
        for x in [
            0u64,
            1,
            u64::MAX,
            0x0123_4567_89AB_CDEF,
            0xA55A_3CC3_F00F_1234,
        ] {
            assert_eq!(b_rev.apply(x), x.reverse_bits());
            assert_eq!(b_tr.apply(x), board8::transpose(x));
        }

        // 200 random bijections: check every single bit + random words + inverse + from_sources
        let mut seed = 0x9E37_79B9_7F4A_7C15u64;
        let mut next = || {
            seed ^= seed << 13;
            seed ^= seed >> 7;
            seed ^= seed << 17;
            seed
        };
        for _ in 0..200 {
            let mut to = id;
            for i in (1..64).rev() {
                let j = usize::try_from(next() % (i as u64 + 1)).unwrap();
                to.swap(i, j);
            }
            let benes = Benes64::new(to);
            let inv = benes.inverse();
            // `from_sources(to)` maps `from[j] -> j`, which is the exact inverse of `new(to)`.
            assert_eq!(
                Benes64::from_sources(to).apply(0x1357_9BDF_2468_ACE0),
                inv.apply(0x1357_9BDF_2468_ACE0)
            );
            for bit in 0..64u32 {
                let single = 1u64 << bit;
                let moved = benes.apply(single);
                assert_eq!(moved, 1u64 << to[bit as usize]);
                assert_eq!(inv.apply(moved), single);
            }
            for _ in 0..8 {
                let x = next();
                let y = benes.apply(x);
                assert_eq!(y, reference(&to, x));
                assert_eq!(inv.apply(y), x);
            }
        }
    }

    #[test]
    #[should_panic(expected = "duplicate destination")]
    fn benes_rejects_non_bijection() {
        let mut bad: [u8; 64] = core::array::from_fn(|i| u8::try_from(i).unwrap());
        bad[1] = 0;
        let _ = Benes64::new(bad);
    }

    #[cfg(all(target_arch = "x86_64", target_feature = "sse2"))]
    #[allow(unsafe_code)]
    #[test]
    fn pclmulqdq_dilate2_matches_expand_broadword() {
        extern crate std;
        if !std::is_x86_feature_detected!("pclmulqdq") {
            return;
        }
        let mut seed = 0x2545_F491_4F6C_DD1Du64;
        for x in [0u32, 1, 0xFFFF, 0xFFFF_FFFF, 0xAAAA_5555, 0x8000_0001] {
            let got = unsafe { crate::x86::pclmulqdq::dilate2_u64(x) };
            let want = crate::word::expand_broadword(u64::from(x), 0x5555_5555_5555_5555);
            assert_eq!(got, want, "x={x:#x}");
        }
        for _ in 0..1000 {
            seed ^= seed << 13;
            seed ^= seed >> 7;
            seed ^= seed << 17;
            #[allow(clippy::cast_possible_truncation)]
            let x = seed as u32;
            let got = unsafe { crate::x86::pclmulqdq::dilate2_u64(x) };
            let want = crate::word::expand_broadword(u64::from(x), 0x5555_5555_5555_5555);
            assert_eq!(got, want, "x={x:#x}");
        }
    }
}
