//! BIGMIN and LITMAX on `u64` keys (32 levels, `u32` coordinates), the
//! way a lazy scan calls them: `bigmin(0, ..)` for the first key, then
//! with the first key past the end of every run, one call per run of
//! the rectangle; `litmax` the same downwards. Each curve runs its own
//! sequence, so Hilbert, with fewer runs, makes fewer calls. Against
//! Tropf and Herzog's loop, one bit a step, on the Z-order sequence:
//! `zoc`, and the same loop with the dilated masks as constants. Then
//! 4 096 bounds drawn at random between a rectangle's first and last
//! key and outside it, grouped by rectangle, as seeks from an index
//! lookup meet them.
//!
//! Those rows time calls that do not wait for each other, which a core
//! overlaps. A scan cannot: it seeks to the answer and reads the next
//! key before it asks again. The latency rows run the lazy scan's
//! bounds with each one made to depend on the previous answer, and a
//! kernel with a long chain of dependent steps pays for it there.
//!
//! Throughput is calls; time per iteration is all the rectangles.
//! hakmem takes the rectangle as ranges on every call, and as a
//! `Rect2` prepared once in the rows so named; the incumbents
//! get it prepared (`zoc` a `Bbox`, the loop the corner codes).

// A criterion group ends in `finish`, which significant_drop_tightening
// does not see.
#![allow(
    missing_docs,
    clippy::significant_drop_tightening,
    clippy::too_many_lines
)]

use std::hint::black_box;

use criterion::{Criterion, Throughput, criterion_group, criterion_main};
use hakmem::prelude::*;
use zoc::{Bbox, Z};

/// A rectangle, inclusive.
type Rect = ((u64, u64), (u64, u64));

/// Deterministic xorshift.
fn rng(seed: u64) -> impl FnMut() -> u64 {
    let mut s = seed;
    move || {
        s ^= s << 13;
        s ^= s >> 7;
        s ^= s << 17;
        s
    }
}

/// `n` rectangles anywhere on the `2^32` grid, sides from 1 to `2^k`.
fn rects(n: usize, side_bits: u32) -> Vec<Rect> {
    let mut next = rng(0x51AB_17E5_0C0F_FEE1 ^ u64::from(side_bits));
    let side = 1u64 << 32;
    (0..n)
        .map(|_| {
            let w = 1 + next() % (1 << side_bits);
            let h = 1 + next() % (1 << side_bits);
            let (x0, y0) = (next() % (side - w), next() % (side - h));
            ((x0, x0 + w - 1), (y0, y0 + h - 1))
        })
        .collect()
}

/// The exact cover of `r` on curve `C`.
fn runs<C: Curve2<Word = u64>>(r: Rect) -> Vec<(u64, u64)> {
    let mut out = vec![(0, 0); 1 << 16];
    let n = C::cover(r.0.0..=r.0.1, r.1.0..=r.1.1, &mut out).len();
    assert!(n < out.len(), "room for the exact cover");
    out.truncate(n);
    out
}

/// The bounds a lazy scan up passes to `bigmin`: 0, then one past each
/// run; the last call answers `None`.
fn up<C: Curve2<Word = u64>>(r: Rect) -> Vec<u64> {
    let runs = runs::<C>(r);
    let mut v = vec![0];
    v.extend(runs.iter().filter_map(|&(_, b)| b.checked_add(1)));
    for (&from, &(a, _)) in v.iter().zip(&runs) {
        assert_eq!(
            C::bigmin(from, r.0.0..=r.0.1, r.1.0..=r.1.1).map(C::key),
            Some(a)
        );
    }
    v
}

/// The bounds a lazy scan down passes to `litmax`.
fn down<C: Curve2<Word = u64>>(r: Rect) -> Vec<u64> {
    let runs = runs::<C>(r);
    let mut v = vec![u64::MAX];
    v.extend(runs.iter().rev().filter_map(|&(a, _)| a.checked_sub(1)));
    for (&to, &(_, b)) in v.iter().zip(runs.iter().rev()) {
        assert_eq!(
            C::litmax(to, r.0.0..=r.0.1, r.1.0..=r.1.1).map(C::key),
            Some(b)
        );
    }
    v
}

/// `count` bounds between the rectangle's first and last key whose
/// cell lies outside it.
#[allow(clippy::many_single_char_names)]
fn scattered<C: Curve2<Word = u64>>(
    r: Rect,
    count: usize,
    next: &mut impl FnMut() -> u64,
) -> Vec<u64> {
    let runs = runs::<C>(r);
    // One run: every key between its ends is in the rectangle.
    if runs.len() == 1 {
        return Vec::new();
    }
    let (lo, hi) = (runs[0].0, runs[runs.len() - 1].1);
    let mut v = Vec::with_capacity(count);
    while v.len() < count {
        let k = lo + next() % (hi - lo + 1);
        let (x, y) = C::from_key(k).decode();
        if !((r.0.0..=r.0.1).contains(&x) && (r.1.0..=r.1.1).contains(&y)) {
            v.push(k);
        }
    }
    v
}

fn bbox(r: Rect) -> Bbox<2, u32> {
    #[allow(clippy::cast_possible_truncation)]
    let z = |x: u64, y: u64| Z::<2, u32>::interlace(&[x as u32, y as u32]);
    Bbox::new(z(r.0.0, r.1.0), z(r.0.1, r.1.1))
}

/// `zoc` agrees with hakmem on every call that has an answer.
fn check_zoc(rects: &[Rect], up: &[Vec<u64>], down: &[Vec<u64>]) {
    for ((&r, up), down) in rects.iter().zip(up).zip(down) {
        let b = bbox(r);
        for &k in up {
            if let Some(m) = Morton2::<u64>::bigmin(k, r.0.0..=r.0.1, r.1.0..=r.1.1) {
                assert_eq!(
                    b.bigmin(&Z::new(k)).point,
                    m.code(),
                    "bigmin {k:#x} in {r:?}"
                );
            }
        }
        for &k in down {
            if let Some(m) = Morton2::<u64>::litmax(k, r.0.0..=r.0.1, r.1.0..=r.1.1) {
                assert_eq!(
                    b.litmax(&Z::new(k)).point,
                    m.code(),
                    "litmax {k:#x} in {r:?}"
                );
            }
        }
    }
}

/// Tropf and Herzog's BIGMIN with the dilated masks as constants: the
/// loop `zoc` runs, without spreading a mask on every step. `zmin` and
/// `zmax` are the codes of the rectangle's low and high corners; the
/// least code above `z` in it, which for a `z` outside is the least at
/// or above.
fn tropf_bigmin(z: u64, mut zmin: u64, mut zmax: u64) -> Option<u64> {
    let mut bigmin = None;
    for b in (0..64 - z.leading_zeros().min(zmax.leading_zeros())).rev() {
        let dim = if b & 1 == 0 {
            0x5555_5555_5555_5555
        } else {
            0xAAAA_AAAA_AAAA_AAAA
        };
        let (bit, below) = (1u64 << b, dim & ((1u64 << b) - 1));
        match ((z >> b) & 1, (zmin >> b) & 1, (zmax >> b) & 1) {
            (0, 0, 1) => {
                bigmin = Some((zmin & !below) | bit);
                zmax = (zmax & !bit) | below;
            }
            (0, 1, 1) => return Some(zmin),
            (1, 0, 0) => return bigmin,
            (1, 0, 1) => zmin = (zmin & !below) | bit,
            _ => {}
        }
    }
    bigmin
}

/// One timed row: every rectangle's bounds, `f` with the bound and the
/// rectangle's position.
fn row(
    g: &mut criterion::BenchmarkGroup<'_, criterion::measurement::WallTime>,
    name: &str,
    seqs: &[Vec<u64>],
    f: impl Fn(u64, usize) -> u64,
) {
    let calls: usize = seqs.iter().map(Vec::len).sum();
    g.throughput(Throughput::Elements(calls as u64));
    g.bench_function(name, |b| {
        b.iter(|| {
            for (i, seq) in seqs.iter().enumerate() {
                for &k in seq {
                    black_box(f(black_box(k), i));
                }
            }
        });
    });
}

/// One latency row: the same bounds, each made to wait for the previous
/// answer through a zero the compiler cannot see, as a scan waits for
/// the seek before it reads the next key.
fn lat_row(
    g: &mut criterion::BenchmarkGroup<'_, criterion::measurement::WallTime>,
    name: &str,
    seqs: &[Vec<u64>],
    f: impl Fn(u64, usize) -> u64,
) {
    let calls: usize = seqs.iter().map(Vec::len).sum();
    let zero = black_box(0u64);
    g.throughput(Throughput::Elements(calls as u64));
    g.bench_function(name, |b| {
        b.iter(|| {
            let mut prev = 0u64;
            for (i, seq) in seqs.iter().enumerate() {
                for &k in seq {
                    prev = f(k ^ (prev & zero), i);
                }
            }
            black_box(prev)
        });
    });
}

fn bench(c: &mut Criterion) {
    // Enough rectangles that the sequence of calls does not fit in a
    // branch predictor: with 256 of them a Zen 5 learns it and the
    // Hilbert rows come out a quarter faster than on bounds it has not
    // seen. The Z-order kernel has no such branch and does not care.
    for (side_bits, n) in [(6u32, 2048usize), (10, 128)] {
        let rects = rects(n, side_bits);
        // The incumbents get their rectangle prepared, as an engine
        // would hold it: `zoc` a `Bbox`, the loop the corner codes.
        let boxes: Vec<_> = rects.iter().map(|&r| bbox(r)).collect();
        let corners: Vec<(u64, u64)> = rects
            .iter()
            .map(|r| {
                let z = |x, y| Morton2::<u64>::encode(x, y).code();
                (z(r.0.0, r.1.0), z(r.0.1, r.1.1))
            })
            .collect();
        let z_up: Vec<_> = rects.iter().map(|&r| up::<Morton2<u64>>(r)).collect();
        let h_up: Vec<_> = rects.iter().map(|&r| up::<Hilbert2<u64>>(r)).collect();
        let z_down: Vec<_> = rects.iter().map(|&r| down::<Morton2<u64>>(r)).collect();
        let h_down: Vec<_> = rects.iter().map(|&r| down::<Hilbert2<u64>>(r)).collect();
        let mut next = rng(0x2545_F491_4F6C_DD1D);
        let z_rand: Vec<_> = rects
            .iter()
            .map(|&r| scattered::<Morton2<u64>>(r, (4096 / n).max(1), &mut next))
            .collect();
        let h_rand: Vec<_> = rects
            .iter()
            .map(|&r| scattered::<Hilbert2<u64>>(r, (4096 / n).max(1), &mut next))
            .collect();
        check_zoc(&rects, &z_up, &z_down);
        check_zoc(&rects, &z_rand, &z_rand);
        for seqs in [&z_up, &z_rand] {
            for ((&r, &(lo, hi)), seq) in rects.iter().zip(&corners).zip(seqs) {
                for &k in seq {
                    let want =
                        Morton2::<u64>::bigmin(k, r.0.0..=r.0.1, r.1.0..=r.1.1).map(Morton2::code);
                    assert_eq!(tropf_bigmin(k, lo, hi), want, "Tropf {k:#x} in {r:?}");
                }
            }
        }
        let calls = |v: &[Vec<u64>]| v.iter().map(Vec::len).sum::<usize>();
        eprintln!(
            "sides to 2^{side_bits}, {n} rectangles: lazy scan calls Morton2 {}, Hilbert2 {}",
            calls(&z_up),
            calls(&h_up)
        );

        let morton_up = |k, i: usize| {
            let r: Rect = rects[i];
            Morton2::<u64>::bigmin(k, r.0.0..=r.0.1, r.1.0..=r.1.1).map_or(0, Morton2::code)
        };
        let hilbert_up = |k, i: usize| {
            let r: Rect = rects[i];
            Hilbert2::<u64>::bigmin(k, r.0.0..=r.0.1, r.1.0..=r.1.1).map_or(0, Hilbert2::index)
        };
        let prepared: Vec<Rect2<u64>> = rects
            .iter()
            .map(|r| Rect2::new(r.0.0..=r.0.1, r.1.0..=r.1.1).expect("on the grid"))
            .collect();
        let morton_in =
            |k, i: usize| Morton2::<u64>::bigmin_in(k, &prepared[i]).map_or(0, Morton2::code);
        let hilbert_in =
            |k, i: usize| Hilbert2::<u64>::bigmin_in(k, &prepared[i]).map_or(0, Hilbert2::index);
        let tropf_up = |k, i: usize| tropf_bigmin(k, corners[i].0, corners[i].1).unwrap_or(0);
        let zoc_up = |k, i: usize| boxes[i].bigmin(&Z::new(k)).point;

        for (label, z, h) in [
            ("lazy scan", &z_up, &h_up),
            ("scattered bounds", &z_rand, &h_rand),
        ] {
            let mut g = c.benchmark_group(format!("bigmin/{label}, sides to 2^{side_bits}"));
            row(&mut g, "Morton2", z, morton_up);
            row(&mut g, "Morton2 prepared", z, morton_in);
            row(&mut g, "Hilbert2", h, hilbert_up);
            row(&mut g, "Hilbert2 prepared", h, hilbert_in);
            row(&mut g, "Tropf loop", z, tropf_up);
            row(&mut g, "zoc", z, zoc_up);
            g.finish();
        }

        let mut g = c.benchmark_group(format!("bigmin/latency, sides to 2^{side_bits}"));
        lat_row(&mut g, "Morton2 prepared", &z_up, morton_in);
        lat_row(&mut g, "Hilbert2 prepared", &h_up, hilbert_in);
        lat_row(&mut g, "Tropf loop", &z_up, tropf_up);
        lat_row(&mut g, "zoc", &z_up, zoc_up);
        g.finish();

        let mut g = c.benchmark_group(format!("litmax/latency, sides to 2^{side_bits}"));
        lat_row(&mut g, "Morton2 prepared", &z_down, |k, i| {
            Morton2::<u64>::litmax_in(k, &prepared[i]).map_or(0, Morton2::code)
        });
        lat_row(&mut g, "Hilbert2 prepared", &h_down, |k, i| {
            Hilbert2::<u64>::litmax_in(k, &prepared[i]).map_or(0, Hilbert2::index)
        });
        g.finish();

        let mut g = c.benchmark_group(format!("litmax/lazy scan, sides to 2^{side_bits}"));
        row(&mut g, "Morton2", &z_down, |k, i| {
            let r = rects[i];
            Morton2::<u64>::litmax(k, r.0.0..=r.0.1, r.1.0..=r.1.1).map_or(0, Morton2::code)
        });
        row(&mut g, "Hilbert2", &h_down, |k, i| {
            let r = rects[i];
            Hilbert2::<u64>::litmax(k, r.0.0..=r.0.1, r.1.0..=r.1.1).map_or(0, Hilbert2::index)
        });
        row(&mut g, "Morton2 prepared", &z_down, |k, i| {
            Morton2::<u64>::litmax_in(k, &prepared[i]).map_or(0, Morton2::code)
        });
        row(&mut g, "Hilbert2 prepared", &h_down, |k, i| {
            Hilbert2::<u64>::litmax_in(k, &prepared[i]).map_or(0, Hilbert2::index)
        });
        row(&mut g, "zoc", &z_down, |k, i| {
            boxes[i].litmax(&Z::new(k)).point
        });
        g.finish();
    }
}

criterion_group!(benches, bench);
criterion_main!(benches);
