//! BIGMIN and LITMAX: among the keys of a rectangle, the least at or
//! above a bound and the greatest at or below one (Tropf and Herzog,
//! 1981). A scan of keys sorted on the curve reads a run of the
//! rectangle, meets a key outside it, and asks for the next key inside:
//! one seek per run instead of reading the gap.
//!
//! Two phases, no loop over the levels. The ancestors of the bound are
//! its own high bits, so for every level at once a few word operations
//! say whether a later (for LITMAX, earlier) sibling of the bound's
//! ancestor meets the rectangle, and the deepest such level is a
//! trailing-zero count: the node holding the answer. Inside it the
//! answer is the least (greatest) key of the node's part of the
//! rectangle, which on Z-order is a corner of that part.

// `unreachable_pub` wants `pub(crate)` here and clippy wants `pub`; the
// rustc lint is the one the crate chose.
#![allow(clippy::redundant_pub_crate)]

use core::ops::RangeBounds;

use crate::word::Word;

/// The bits strictly below the highest set bit of `t`; none for zero.
#[inline]
fn below_top<W: Word>(t: W) -> W {
    // `t | 1` has the same highest bit unless `t` is 0 or 1, where
    // nothing lies below it either: no branch, no shift by `BITS`.
    W::ONES.shr(1).shr(t.or(W::ONE).leading_zeros())
}

/// All ones or all zeros.
#[inline]
const fn ones_if<W: Word>(b: bool) -> W {
    if b { W::ONES } else { W::ZERO }
}

/// One for a nonzero bit, zero otherwise.
#[inline]
const fn from_bit<W: Word>(b: u32) -> W {
    if b == 0 { W::ZERO } else { W::ONE }
}

/// Bit `i` of `w`.
#[inline]
fn bit<W: Word>(w: W, i: u32) -> u32 {
    u32::from(!w.shr(i).and(W::ONE).is_zero())
}

/// Along one axis, for every level at its position in `at`: whether the
/// lower half and whether the upper half of that level's ancestor of
/// coordinate `c` meets `lo..=hi`. The level-`l` bit is bit `l − 1` of
/// a coordinate, or bit `2(l − 1)` of a coordinate dilated into the
/// even bits, where order and the highest differing bit are the same.
///
/// A half is a prefix of `c` above bit `l − 1`, then that bit. Above
/// the highest bit where `c` differs from a bound the prefix equals the
/// bound's, and the bound's own bit decides; at and below it the whole
/// comparison of `c` with the bound does. Two leading-zero counts.
#[inline]
pub(crate) fn halves<W: Word>(c: W, lo: W, hi: W, at: W) -> (W, W) {
    let km = below_top(c.xor(hi));
    let lt = ones_if::<W>(c < hi);
    let le0 = lt.or(km.not());
    let le1 = km.and(lt).or(km.not().and(hi));
    let kn = below_top(c.xor(lo));
    let gt = ones_if::<W>(c > lo);
    let ge0 = kn.and(gt).or(kn.not().and(lo.not()));
    let ge1 = gt.or(kn.not());
    (le0.and(ge0).and(at), le1.and(ge1).and(at))
}

/// A rectangle of cells prepared for [`bigmin_in`](crate::Curve2::bigmin_in)
/// and [`litmax_in`](crate::Curve2::litmax_in): the bounds made inclusive
/// and clipped to the grid of a 2D curve over `W`, `BITS / 2` levels.
///
/// A lazy scan asks one rectangle many times; this does the part that
/// depends only on the rectangle once.
///
/// ```
/// use hakmem::prelude::*;
///
/// let r = Rect2::<u8>::new(1..=2, 0..1).unwrap();
/// assert_eq!((r.x(), r.y()), ((1, 2), (0, 0)));
/// assert_eq!(
///     Morton2::bigmin_in(2, &r),
///     Morton2::<u8>::bigmin(2, 1..=2, 0..1)
/// );
/// // Past the 16 × 16 grid of `u8` keys nothing is left.
/// assert!(Rect2::<u8>::new(16.., ..).is_none());
/// ```
#[derive(Clone, Copy, Debug, PartialEq, Eq, Hash)]
pub struct Rect2<W> {
    x0: W,
    x1: W,
    y0: W,
    y1: W,
    // The bounds dilated into the even bits, the lanes the Z-order
    // kernels work in: `[x0, x1, y0, y1]`.
    lanes: [W; 4],
}

impl<W: Word> Rect2<W> {
    /// The rectangle `x` × `y` clipped to the grid, or `None` when
    /// nothing of it is left.
    #[must_use]
    #[inline]
    pub fn new(x: impl RangeBounds<W>, y: impl RangeBounds<W>) -> Option<Self> {
        let (x0, x1, y0, y1) = Self::clip(x, y)?;
        let ((dx0, dy0), (dx1, dy1)) = (lanes(x0.zip(y0)), lanes(x1.zip(y1)));
        Some(Self {
            x0,
            x1,
            y0,
            y1,
            lanes: [dx0, dx1, dy0, dy1],
        })
    }

    /// The bounds `(x0, x1, y0, y1)` that [`new`](Self::new) keeps, for
    /// a kernel that needs nothing else.
    #[inline]
    pub(crate) fn clip(x: impl RangeBounds<W>, y: impl RangeBounds<W>) -> Option<(W, W, W, W)> {
        let ((x0, x1), (y0, y1)) = (crate::cover::inclusive(&x)?, crate::cover::inclusive(&y)?);
        let side = W::low_ones(W::BITS / 2);
        let (x1, y1) = (x1.min(side), y1.min(side));
        (x0 <= x1 && y0 <= y1).then_some((x0, x1, y0, y1))
    }

    /// The columns, inclusive.
    #[must_use]
    #[inline]
    pub const fn x(&self) -> (W, W) {
        (self.x0, self.x1)
    }

    /// The rows, inclusive.
    #[must_use]
    #[inline]
    pub const fn y(&self) -> (W, W) {
        (self.y0, self.y1)
    }

    #[inline]
    pub(crate) const fn bounds(&self) -> (W, W, W, W) {
        (self.x0, self.x1, self.y0, self.y1)
    }
}

/// The even-bit lanes of a Morton code: `x`, and `y` shifted down one.
/// Dilation keeps order and the highest differing bit, so the kernels
/// below compare and count leading zeros on these as on coordinates,
/// with the levels at the even positions.
#[inline]
fn lanes<W: Word>(code: W) -> (W, W) {
    let even = W::splat_byte(0x55);
    (code.and(even), code.shr(1).and(even))
}

/// The least Morton code at or above `from` whose cell lies in the
/// rectangle, codes `x` in the even bits. No PEXT or PDEP: everything
/// stays in the code's own lanes, and the sibling is picked by masks.
#[inline]
#[allow(clippy::many_single_char_names)]
pub(crate) fn morton_bigmin<W: Word>(from: W, r: &Rect2<W>) -> Option<W> {
    let even = W::splat_byte(0x55);
    let (xc, yc) = lanes(from);
    let [x0, x1, y0, y1] = r.lanes;
    if x0 <= xc && xc <= x1 && y0 <= yc && yc <= y1 {
        return Some(from);
    }
    let (ix0, ix1) = halves(xc, x0, x1, even);
    let (iy0, iy1) = halves(yc, y0, y1, even);
    // Siblings of digit 1, 2, 3 (ex | ey << 1) that meet the rectangle,
    // where the bound's digit d leaves them later: d = 0, d < 2, d < 3.
    let t1 = xc.or(yc).not().and(ix1).and(iy0);
    let t2 = yc.not().and(ix0).and(iy1);
    let t3 = xc.and(yc).not().and(ix1).and(iy1);
    let later = t1.or(t2).or(t3);
    if later.is_zero() {
        return None;
    }
    // The deepest level, and at it the least sibling, as one-bit masks.
    let sel = later.and(W::ZERO.wrapping_sub(later));
    let (c1, c2, c3) = (t1.and(sel), t2.and(sel), t3.and(sel));
    let ex = c1.or(c3.and(c2.not()));
    let ey = c2.or(c3).and(c1.not());
    // That sibling's node, and the least cell of its part of the box.
    let above = sel.xor(sel.wrapping_sub(W::ONE)).not();
    let ox = xc.and(above).or(ex);
    let oy = yc.and(above).or(ey);
    Some(ox.max(x0).or(oy.max(y0).shl(1)))
}

/// The greatest Morton code at or below `to` whose cell lies in the
/// rectangle: [`morton_bigmin`] mirrored.
#[inline]
#[allow(clippy::many_single_char_names)]
pub(crate) fn morton_litmax<W: Word>(to: W, r: &Rect2<W>) -> Option<W> {
    let even = W::splat_byte(0x55);
    let (xc, yc) = lanes(to);
    let [x0, x1, y0, y1] = r.lanes;
    if x0 <= xc && xc <= x1 && y0 <= yc && yc <= y1 {
        return Some(to);
    }
    let (ix0, ix1) = halves(xc, x0, x1, even);
    let (iy0, iy1) = halves(yc, y0, y1, even);
    // Siblings of digit 0, 1, 2 that meet the rectangle, where the
    // bound's digit leaves them earlier: d > 0, d > 1, d = 3.
    let t0 = xc.or(yc).and(ix0).and(iy0);
    let t1 = yc.and(ix1).and(iy0);
    let t2 = xc.and(yc).and(ix0).and(iy1);
    let earlier = t0.or(t1).or(t2);
    if earlier.is_zero() {
        return None;
    }
    // The deepest level, and at it the greatest sibling.
    let sel = earlier.and(W::ZERO.wrapping_sub(earlier));
    let (c1, c2) = (t1.and(sel), t2.and(sel));
    let ex = c1.and(c2.not());
    let ey = c2;
    // That sibling's node, and the greatest cell of its part of the box.
    let below = sel.wrapping_sub(W::ONE);
    let above = sel.or(below).not();
    let inside = below.and(even);
    let ox = xc.and(above).or(ex).or(inside);
    let oy = yc.and(above).or(ey).or(inside);
    Some(ox.min(x1).or(oy.min(y1).shl(1)))
}

/// A bound state of one axis for the next half `c` of a node, the
/// level's bits of the rectangle's bounds `lo`, `hi`: 0 neither bound
/// cuts the node, 1 the lower, 2 the upper, 3 both; 4 when the half
/// misses the rectangle.
#[rustfmt::skip]
const fn half_state(s: u8, lo: u8, hi: u8, c: u8) -> u8 {
    match (s, c) {
        (0, _) => 0,
        (1, 0) => if lo == 0 { 1 } else { 4 },
        (1, _) => if lo == 0 { 0 } else { 1 },
        (2, 0) => if hi == 0 { 2 } else { 0 },
        (2, _) => if hi == 0 { 4 } else { 2 },
        // Both bounds in the node: their bits agree above the split.
        (_, 0) => if lo == 0 && hi == 0 { 3 } else if lo == 0 { 1 } else { 4 },
        _ => if lo == 1 && hi == 1 { 3 } else if hi == 1 { 2 } else { 4 },
    }
}

/// The second phase on Hilbert as a machine over the levels: inside a
/// node that meets the rectangle, take the first (`last`: the last)
/// child in curve order that meets it, until both axes are free and the
/// node lies inside (cookbook, recipe 15).
/// Greedy is exact: the children hold increasing intervals of indices.
/// State `frame << 4 | sx << 2 | sy`, the frame `(swap, flip)` of
/// [`crate::hilbert`], `sx`, `sy` as in [`half_state`]; input the
/// level's bits of `x0 | x1 << 1 | y0 << 2 | y1 << 3`; entry the next
/// state and the digit at bit 6.
const fn hilbert_machine(last: bool) -> [u16; 1024] {
    let digits = crate::hilbert::DIGITS;
    let mut t = [0u16; 1024];
    let mut st: u8 = 0;
    while st < 64 {
        let (frame, sx, sy) = ((st >> 4) as usize, (st >> 2) & 3, st & 3);
        let mut sym: u8 = 0;
        while sym < 16 {
            let (lx, hx, ly, hy) = (sym & 1, (sym >> 1) & 1, (sym >> 2) & 1, (sym >> 3) & 1);
            let mut k: u8 = 0;
            while k < 4 {
                let d = if last { 3 - k } else { k };
                // The quadrant of digit `d` in this frame.
                let mut q: u8 = 0;
                while digits[frame][q as usize].0 != d {
                    q += 1;
                }
                let below = digits[frame][q as usize].1;
                let nx = half_state(sx, lx, hx, q & 1);
                let ny = half_state(sy, ly, hy, q >> 1);
                if nx < 4 && ny < 4 {
                    t[(st as usize) << 4 | sym as usize] =
                        (below as u16) << 4 | (nx as u16) << 2 | ny as u16 | (d as u16) << 6;
                    break;
                }
                k += 1;
            }
            sym += 1;
        }
        st += 1;
    }
    t
}

static HILBERT_UP: [u16; 1024] = hilbert_machine(false);
static HILBERT_DOWN: [u16; 1024] = hilbert_machine(true);

/// Runs [`hilbert_machine`] from the node at level `b` with origin
/// `(ox, oy)` in `frame`, below the index `n` fixed so far.
#[allow(clippy::many_single_char_names)]
#[inline]
fn hilbert_inside<W: Word>(
    last: bool,
    r: (W, W, W, W),
    b: u32,
    frame: u32,
    (ox, oy): (W, W),
    mut n: W,
) -> W {
    let (x0, x1, y0, y1) = r;
    let tab = if last { &HILBERT_DOWN } else { &HILBERT_UP };
    let span = W::low_ones(b);
    let cut = |o: W, lo: W, hi: W| u32::from(o < lo) | u32::from(o.or(span) > hi) << 1;
    let mut st = frame << 4 | cut(ox, x0, x1) << 2 | cut(oy, y0, y1);
    let mut l = b;
    while l > 0 {
        if st.trailing_zeros() >= 4 {
            // Inside the rectangle: the first cell, or the last.
            return if last { n.or(W::low_ones(2 * l)) } else { n };
        }
        l -= 1;
        let sym = bit(x0, l) | bit(x1, l) << 1 | bit(y0, l) << 2 | bit(y1, l) << 3;
        let e = u32::from(tab[(st << 4 | sym) as usize]);
        n = n.or(crate::cover::small::<W>(e >> 6 & 3).shl(2 * l));
        st = e & 63;
    }
    n
}

/// `(i0, i1)` read at `s`: `i1` where `s` is set, `i0` elsewhere.
#[inline]
fn pick<W: Word>((i0, i1): (W, W), s: W) -> W {
    i1.and(s).or(i0.and(s.not()))
}

/// The index digits `(lo, hi)` per level, the frames `(swap, flip)` of
/// every ancestor (the parities of the digits 0 or 3, and 3, above), and
/// the cell `(x, y)`: [`crate::hilbert::Hilbert2::to_morton`] unzipped.
#[inline]
fn hilbert_path<W: Word>(index: W, levels: u32) -> [W; 6] {
    let all = W::low_ones(levels);
    let (lo, hi) = index.unzip();
    let swap = lo.xor(hi).not().and(all).xor_scan_down().shr(1);
    let flip = hi.and(lo).xor_scan_down().shr(1);
    let x = hi.xor(swap.and(lo)).xor(flip).and(all);
    let y = x.xor(lo);
    [lo, hi, swap, flip, x, y]
}

/// The least Hilbert index at or above `from` whose cell lies in
/// `x0..=x1` × `y0..=y1`. Phase 1 as for Z-order, with each sibling's
/// half read through its ancestor's frame; phase 2 the machine.
#[allow(clippy::many_single_char_names)]
#[inline]
pub(crate) fn hilbert_bigmin<W: Word>(from: W, r: (W, W, W, W)) -> Option<W> {
    let levels = W::BITS / 2;
    let (x0, x1, y0, y1) = r;
    let [lo, hi, swap, flip, xc, yc] = hilbert_path(from, levels);
    if x0 <= xc && xc <= x1 && y0 <= yc && yc <= y1 {
        return Some(from);
    }
    let ix = halves(xc, x0, x1, W::low_ones(levels));
    let iy = halves(yc, y0, y1, W::low_ones(levels));
    // Digit e = hi << 1 | lo sits at x = hi ^ swap·lo ^ flip, y = x ^ lo.
    let sf = swap.xor(flip);
    let s1 = pick(ix, sf).and(pick(iy, sf.not()));
    let s2 = pick(ix, flip.not()).and(pick(iy, flip.not()));
    let s3 = pick(ix, sf.not()).and(pick(iy, sf));
    let later = lo
        .not()
        .and(hi.not())
        .and(s1)
        .or(hi.not().and(s2))
        .or(hi.and(lo).not().and(s3))
        .and(W::low_ones(levels));
    if later.is_zero() {
        return None;
    }
    let b = later.trailing_zeros();
    let d = bit(lo, b) | bit(hi, b) << 1;
    let siblings = bit(s1, b) << 1 | bit(s2, b) << 2 | bit(s3, b) << 3;
    let e = (siblings & (!0u32 << (d + 1))).trailing_zeros();
    Some(hilbert_sibling(false, r, b, e, [swap, flip, xc, yc], from))
}

/// The greatest Hilbert index at or below `to` whose cell lies in
/// `x0..=x1` × `y0..=y1`: [`hilbert_bigmin`] mirrored.
#[allow(clippy::many_single_char_names)]
#[inline]
pub(crate) fn hilbert_litmax<W: Word>(to: W, r: (W, W, W, W)) -> Option<W> {
    let levels = W::BITS / 2;
    let (x0, x1, y0, y1) = r;
    let [lo, hi, swap, flip, xc, yc] = hilbert_path(to, levels);
    if x0 <= xc && xc <= x1 && y0 <= yc && yc <= y1 {
        return Some(to);
    }
    let ix = halves(xc, x0, x1, W::low_ones(levels));
    let iy = halves(yc, y0, y1, W::low_ones(levels));
    let sf = swap.xor(flip);
    let s0 = pick(ix, flip).and(pick(iy, flip));
    let s1 = pick(ix, sf).and(pick(iy, sf.not()));
    let s2 = pick(ix, flip.not()).and(pick(iy, flip.not()));
    let earlier = lo
        .or(hi)
        .and(s0)
        .or(hi.and(s1))
        .or(hi.and(lo).and(s2))
        .and(W::low_ones(levels));
    if earlier.is_zero() {
        return None;
    }
    let b = earlier.trailing_zeros();
    let d = bit(lo, b) | bit(hi, b) << 1;
    let siblings = bit(s0, b) | bit(s1, b) << 1 | bit(s2, b) << 2;
    let e = (siblings & ((1u32 << d) - 1)).ilog2();
    Some(hilbert_sibling(true, r, b, e, [swap, flip, xc, yc], to))
}

/// Digit `e` at level `b` of the bound's ancestor: that sibling's cell,
/// frame and index prefix, then the machine inside it.
#[inline]
fn hilbert_sibling<W: Word>(
    last: bool,
    r: (W, W, W, W),
    b: u32,
    e: u32,
    [swap, flip, xc, yc]: [W; 4],
    bound: W,
) -> W {
    let (sw, fl) = (bit(swap, b), bit(flip, b));
    let (eh, el) = (e >> 1, e & 1);
    let cx = eh ^ (sw & el) ^ fl;
    let cy = cx ^ el;
    let frame = (sw ^ u32::from(e == 0 || e == 3)) | (fl ^ u32::from(e == 3)) << 1;
    let above = W::low_ones(b + 1).not();
    let ox = xc.and(above).or(from_bit::<W>(cx).shl(b));
    let oy = yc.and(above).or(from_bit::<W>(cy).shl(b));
    let prefix = bound
        .and(W::low_ones(2 * b + 2).not())
        .or(crate::cover::small::<W>(e).shl(2 * b));
    hilbert_inside(last, r, b, frame, (ox, oy), prefix)
}
