# Changelog

## 0.4.0, unreleased

`permute::Benes64`: any bijection on `0..64` compiled at `const` time
into an 11-stage Beneš network of delta swaps (`Benes64::new`,
`Benes64::from_sources`, `apply`, `inverse`), with zero-mask stages
folding away when the network is `const`. `x86::pclmulqdq::dilate2_u64`
spreads the low 32 bits of a word by 2 in one instruction (`clmul(x, x)`
squares a polynomial over GF(2), doubling every exponent).

`Lanes::TABLE256` and `Lanes::lut256`: a 256-entry byte table lookup
where the carrier has one worth asking — one `vqtbl4q_u8` and three
`vqtbx4q_u8` on NEON, and direct byte indexing on SWAR (`U8x8`,
`Swar16`), where `permute`, `permute2`, `permute4`, `shuffle` and
`concat_shift` now also run directly instead of through a default loop.
On NEON, `permute2` and `permute4` use `vqtbl2q_u8`/`vqtbl4q_u8`
directly, `to_bitmask` reduces 64 lanes inside vector registers with
three pairwise sums and one move out, and `isa::detect()` on `aarch64`
returns `Native` so dispatched kernels get NEON instead of `Portable`
SWAR.

`isa::Kernel`, `Isa::call` and `Level::call`: a body for a token as a
type. The closure of `dispatch!` is a function with no target feature
until LLVM inlines it into the trampoline, and a long one it leaves a
call: the body is then compiled for the baseline and every intrinsic in
it is a call too. A kernel of line breaking, a few hundred operations on
`U8x64`, ran at 0.08 GB/s through `dispatch!` on `X86V3` and at 1.45
with the features. `Kernel::run` is a method, so `#[inline(always)]` on
it holds. `dispatch!` stays for a body of a few lines.

`Lanes` is sealed. A carrier is the registers of a level and the levels
are hakmem's, as `Isa` has been from the start; a carrier written
outside the crate could not reach a kernel written on a token. Sealed,
the trait can grow. `Word` and `Bits` stay open: a word has laws, and
`laws` is the acceptance test of a carrier written elsewhere. Breaking
for an `impl Lanes` outside the crate; there is no replacement.

`Lanes::permute`: lane `i` becomes `self[idx_i mod LANES]`. `shuffle`
keeps PSHUFB's contract, a lane with its top bit set becomes zero, which
on 64 lanes is a `vpmovb2m` and a masked `vpermb`; a caller whose
indices are lanes pays for a test he does not need. `permute` is the
plain `vpermb` there, and one AND before PSHUFB on 16 and 32 lanes.
Three lookups a word of a grapheme classifier written on `U8x64` ran
10 to 15 % slower with `shuffle` than on the intrinsics.

`X86V4` now also asks for AVX-512 VBMI2, BITALG and VPOPCNTDQ, so a
kernel under the token may use `vpcompressb`, `vpshufbitqmb` and the
vector popcounts. No CPU loses the level: the ones with AVX-512 and
without these (Skylake-X, Cascade Lake) have no VBMI, and Cannon Lake
has no GFNI. `X86V4::FEATURES` is longer, and a build proves the level
(`Native` in place of `X86V4` from `detect()`) only with the three new
features enabled as well.

A word as a piece of a stream. `Bits::delay`, `add_carry`, `scan_thru`
and `runs_from` take `carry: &mut bool`, read what the word before left
there and leave what the next one needs: the stream one position later,
the sum of two streams as long numbers, Parabix's ScanThru (a marker on
a class walks to the end of its run), and the runs that begin at chosen
starts. The last two are one addition each, where `fill_up` at stride 1
takes six rounds and stops at the top of the word. They come from a
grapheme segmenter, whose rules are twelve lines of these.

`prefix_xor_carry` and `find_escaped` take the carry the same way:
`x.find_escaped(&mut carry)` returns the word, where
`x.find_escaped(carry)` returned a pair. Breaking. A formula of ten
streams reads with one carry a line; with pairs it did not.

`Bits::odd_in_runs`: the second of every pair in a run, the odd places
counted from zero, over a stream with one bit of carry (a run that
comes in after a whole pair goes on as a new one would). It is GB12 and
GB13 of the grapheme rules, where a run of regional indicators is flags,
and it is what `find_escaped` always was: the character after a first
backslash with no second. `find_escaped` is now written that way, with
one addition where it had two, the same results and the same speed
(1.45 ns a word either way; the chain through the carry is what it
waits for).

`Words::window(i)`: the `BITS` bits of a slice from bit `i` on, zeros
past the end, no word read that is not there. What every reader of a bit
stream writes first.

`Word` has operators. `&`, `|`, `^`, `!`, and `<<` and `>>` by a `u32`
are supertraits of `Word`, and the methods `and`, `or`, `xor`, `not`,
`shl` and `shr` are gone: `(a & !b) | c` where it was
`a.and(b.not()).or(c)`, for a type parameter as for a `u64`. Breaking
twice. Code generic over `W: Word` changes its spelling, one call at a
time and with nothing else to decide. A carrier written outside the
crate writes the same six operations as six `impl` blocks from
`core::ops` in place of six methods; the contract is the one the
methods had, a shift amount below `BITS` included. `Lanes` keeps its
methods.

## 0.3.0, 2026-12-08: A Fugue in Sixty-Four Lanes

`Hilbert2::from_morton_in_place` with AVX-512 VBMI, and `encode_columns`
through it: the keys in byte planes, as `Hilbert3` has them, in place of
the kernel that kept them in their lanes. A plane is the same byte of 64
keys, so one `vpermb` steps the whole batch where a `vpermi2b` stepped a
register of eight keys and looked up zeros in the other 56 bytes. A byte
is four levels: two steps through a 64-entry table that holds the two
digits and the frame below, the frame at the place the index reads it,
so the entry with its low half replaced is the next index. The turn is a
round of `vpermi2b` over pairs of registers per bit of the byte's place
in its key, three for a `u64` and two for a `u32`; a round trades that
bit for a bit of the register's number and is its own inverse, so the
same rounds turn the planes back. On Zen 5, 1024 keys: 0.45 ns a key on
`u64` against 1.15 and 0.16 on `u32` against 0.35 for the conversion
alone, 0.54 µs against 1.3 from two columns of coordinates. The 128-entry
table of three levels a step went with the old kernel; NEON keeps its
own.

`Hilbert2::to_morton_in_place` batches too, and `decode_columns` through
it: the same walk through the table read the other way, which a frame
allows because it sends the sixteen nibbles to the sixteen pairs of
digits one to one (asserted when the tables are built). 0.45 ns a key on
`u64` against 1.4 for the two suffix XORs per key and 0.16 on `u32`
against 1.1; 0.69 µs for 1024 keys into two columns against 1.7 per key.

The keys past the last whole batch of 64 go through one more batch under
masks when there are enough of them to pay for it, 28 for the encode and
the `u32` decode and 36 for the `u64` decode, where a batch of 63 costs
25 to 50 ns and a key by itself 1 to 4; fewer are converted per key as
before. A masked load reads only the keys its mask names.

`Hilbert2::from_morton_in_place` with AVX2 alone, where it was per key:
the byte planes at 32 keys each. `pshufb` reads four bits, which is a
frame and one cell, so a step is one level: the machine as it stands,
sixteen entries, the frame below where the next index reads it and the
digit above, where `pshufb` does not look, so the next index is the
entry with the next cell put in by OR. Two layouts of the table take turns,
the frame below the cell and above it, and each cell is read where it
lies in its byte. The turn is the 8 × 8 transpose of bytes by unpacks
(4 × 4 for `u32`), its own inverse. Measured on Zen 5 with the AVX-512
kernels switched off: 0.87 ns a key on `u64` against 3.7 per key and
0.45 on `u32` against 1.6, in a build without flags. Two levels a step
through a table with the frame folded into the index as two XORs, in
the cell basis `(x, x ^ y)`, was 1.06 on `u64`: half the lookups and
more of everything else.
The decode stays per key there: two suffix XORs are about as fast.

`Lanes` at 32 and 64: `I::U8x32` and `I::U8x64` on every level, next to
`I::U8x16`, and `U8x32` and `U8x64` for what the build proves. `X86x32`
is a YMM register at a level with AVX2 and `X86x64` a ZMM register at
one with AVX-512 BW, VBMI and GFNI; everywhere else the carrier is
`Pair<L>`, two of the narrower one side by side, which is also what the
registers are tested against (`laws::lanes_agree`). The contract did not
change with the width: `shuffle`, `unpack_lo`, `unpack_hi` and
`concat_shift` act on the whole register, where VPSHUFB, VPUNPCK and
VPALIGNR in a YMM or ZMM act on each 128 bits by themselves. With
AVX-512 that is one VPERMB or VPERMI2B; with AVX2 `shuffle` is two
VPSHUFB and a blend, an unpack is two unpacks and a VPERM2I128, and
`concat_shift` goes through two XMM pairs. A compare on 64 lanes is a
mask register, and `cmp_eq(..).to_bitmask()` compiles to VPCMPEQB into
`k` and a KMOVQ. Classifying a 9 MB disassembly into six classes
(`codegen/src/bin/loops/scan.rs`, the same kernel at every width), on
Zen 5: 29 GB/s at 64 lanes, 26 at 32 lanes with AVX2, 11 at 16 lanes.
A pair runs at the speed of its halves: 10 GB/s at any width without
AVX2.

`bigmin` and `litmax` on `Morton2` and `Hilbert2`: among the keys of a
rectangle, the least at or above a bound and the greatest at or below
one (Tropf and Herzog's BIGMIN and LITMAX, here for the Hilbert curve
too). A scan of keys sorted on the curve calls `bigmin` with the first
key it reads outside the rectangle, one seek per run; `bigmin(0, x, y)`
starts it. No loop over the levels to find the node that holds the
answer: the ancestors of the bound are its own high bits, and on
Hilbert their frames are the two suffix XORs of `to_morton`, so for
every level at once two leading-zero counts per axis say whether a
later sibling meets the rectangle, and the deepest is a trailing-zero
count. Inside that node the answer is a corner on Z-order and, on
Hilbert, the run of a 64-state machine over the levels (frame and
which bounds cut the node per axis; a table of 1 024 entries built by
a `const fn` from the encode's level map). Z-order never leaves the
code: dilation keeps order and the highest differing bit, so the
comparisons and counts run on the code's two lanes, the sibling is
picked by one-bit masks, and there is no PEXT or PDEP. In a lazy scan
on `u64` (Zen 5, `target-cpu=native`; `benches/bigmin.rs`) a call is
6.7 ns on Z-order (130 instructions, five a cycle) and 16 to 18 ns on
Hilbert, which makes half the calls: a rectangle costs Z-order 15 to
30 % less, and Hilbert half the seeks. Tropf and Herzog's loop is 60
to 80 ns a call on the same scan, as `zoc` 0.6 and with constant
masks alike: nine to twelve times. On bounds at random outside the
rectangle the loop is 37 to 58 ns and Z-order stays at 6.7. When each
call waits for the one before, as in a scan that seeks before it asks
again, Z-order takes 6.7 ns, Hilbert 19 to 21 and the loop 62 to 99.
Laws against the cells (exhaustive on `u8`, every rectangle and every
bound, both curves), against `intersects`, and walking the exact
`cover` up with `bigmin` and down with `litmax`. And against each
other: complementing a key walks the curve backwards, which is the
curve of a mirrored grid, so `litmax(to)` is `!bigmin(!to)` on the
rectangle mirrored in both axes for Z-order and in `x` alone for
Hilbert (`laws::litmax_is_bigmin_mirrored`). Both kernels are kept:
on Z-order `litmax` by itself is a third cheaper than the round trip.

`Rect2` holds a rectangle made inclusive, clipped and, for Z-order,
dilated once, for `bigmin_in` and `litmax_in` on both curves and on
`Curve2`. Z-order then takes 6.2 ns a call, `litmax` 4.2, and without
BMI2 6.9 against 11.5 through ranges, the dilation being the
difference.

## 0.2.0, 2026-09-26: A Nocturne of Curves

`hakmem::hilbert::Hilbert2`: 2D Hilbert indices over any `Word`,
full width or by order. The decode is two suffix XORs over the Morton
code (Hacker's Delight 16-2) and a Morton decode. The encode's
per-level maps generate `AGL(2, 2) ≅ S₄`, so no parity and no adder
computes them; a bit-sliced Kogge–Stone over the affine maps does,
rawrunprotected's 2016 construction with the linear parts folded
into GF(4), the adder's carry chain over a four-element field, here
on any carrier; four rounds for a `u64` after a pairing round, four
to seven times the speed of the four-state loop (cookbook recipe 13,
design notes section 4). Benched against `fast_hilbert` and `lindel`
in `benches/hilbert.rs` and the README. `hakmem::hilbert3::Hilbert3` and
`Morton3`: the 3D curve of rawrunprotected's tables, whose frames are
`A₄ ≅ AGL(1, 4)`, so the decode is the 2D encode's scan in log depth
(1.6 to 1.7 times the table loop); the encode, whose transition monoid
has no structure, is the twelve-state machine memoised into a
table of 96 bytes built by a `const fn` from the algebra,
on par with the incumbent. Both tables factor through
`A₄ = V₄ ⋊ C₃`, 24 entries between two XORs a level, checked at
compile time. Checked against the published tables on
every cell of every order up to 5. Cookbook recipe 14. Laws against the
textbook `xy2d` / `d2xy` loops, the path property and the order
recursion, exhaustive on `u16` up to order 8. `Bits::suffix_xor` and
the `Word::xor_scan_down` primitive behind it, with a PCLMULQDQ path
(the high half of the product by all-ones); `gray_decode` is now that
scan by another name.

Batch conversions, in place over a slice of keys the caller owns:
`Hilbert2::from_morton_in_place` / `to_morton_in_place` and the same
for `Hilbert3`, on `u32` and `u64`. The caller fills the keys with
Morton codes from any point layout; the kernel sees words only (design
notes section 3). With AVX-512 VBMI a step is one `vpermi2b` per
register of keys: in 2D through 128 entries, three levels a step, the
frame taken modulo the reflection of both axes and carried as a XOR
mask on the cells (the unreduced table would be 256); in 3D through
the 96-byte encode table, a level a step, the frame riding in the
index byte. With NEON the 2D reduction two levels a step, 32 entries
in two registers for `tbl`, and the 3D tables in `tbl` and `tbx`. With
AVX2 alone the 3D machine modulo its translations, 24 entries in two
PSHUFB a level: 5.3 ns a key encoding and 5.7 decoding against 12.6
and 8.7 per key (`x86-64-v3` on the same core). Otherwise the per-key
conversion. On Zen 5: 1.6 ns a key for the 2D `u64` encode from
coordinates against 11.9 for `fast_hilbert`, 0.90 against 8.3 for
16-bit coordinates, 1.7 against 15.2 for the 3D tables, the `u64` keys
in byte planes: a plane is one level of 64 keys, so a `vpermi2b`
serves 64 keys and not eight, for two transposes by `vpmultishiftqb`
and three rounds of `vpermt2b` each way. Laws: the
batch equals the per-key conversion both ways, on every length to 300
(the tails of the 16-, 32- and 64-key batches) and around the 512-key
groups of the planes. Miri runs the AVX2 kernel
(`nix run .#miri-hakmem`, a new cell) and not yet the VBMI ones, whose
AVX-512 intrinsics Miri is still learning (rust-lang/miri#5345); the
`+bmi2` CI cell runs AVX2 natively, and the NEON kernels run on the aarch64 CI
runner. The 3D decode batches too,
through the inverse of the encode table (a bijection of the octants per
state, checked at compile time): 1.8 ns a key against 8.8 for the
algebraic scan per key and 15.1 for the tables. `_order` forms of all
four for curves of fewer levels, as `encode_order` / `decode_order` per
key: a lane swap (2D) or a rotation of every bit triple (3D) over the
Morton codes, then the full-width batch. The per-key 3D encode indexes
its table padded to 128 entries under a mask: no bounds check, and the
loop over points still vectorises, 18.3 µs per 1024 points portable and
13.2 with `+bmi2` against 19.0 and 15.0 for the tables, where it tied
or trailed before.

`Hilbert3::<u64>::encode_columns` and `decode_columns`: three columns of
coordinates to indices and back, no Morton code on the way. With
AVX-512 VBMI and GFNI the columns feed the byte planes directly, one
`vpmultishiftqb` per axis at offsets `l`, `l - 1` and `l - 2`, which the
rotation of the multishift makes right at `l = 0`; the way back leaves
level `i` at byte `7 - i` and a `gf2p8affineqb` transposes each key's
8 × 8 bits into a byte of `x`, one of `y` and one of `z`. 1.2 ns a point
encoding and 1.0 decoding, against 1.7 and 1.8 through Morton codes
and the batch. Elsewhere the Morton code and the batch. Laws: the
per-point conversion both ways, full-width coordinates whose bits
above 21 must drop, every length to 200 and around the groups; a new
Miri run with GFNI.

`Morton2::encode_columns` and `decode_columns` on `u32` and `u64`: with
AVX2 a coordinate's bytes widen to 16 bits, each nibble takes a byte,
and one PSHUFB through 16 entries spreads it over the even bits (the
odd for `y`); decoding, two PSHUFB per axis and a pack inside 16 bits.
0.14 ns a point encoding and 0.22 decoding on `u64`, three times
PDEP and PEXT and seven to nine times the portable form a build
without flags had. Chosen at run time; per point elsewhere.

`Hilbert2::encode_columns` and `decode_columns` on `u32` and `u64`, the
shape geodata arrives in: the Morton columns into the output, then
`from_morton_in_place`, 1.3 ns a point on `u64` with or without build
flags, against 2.8 through the per-point Morton code in a build without
them. Decoding goes per key to Morton codes in blocks of 256 on the
stack and through the Morton columns. Skipping the Morton code as
`Hilbert3` does would need 2D byte planes for a tenth of the time.

`Hilbert2::cover` and `Morton2::cover`: a rectangle as at most
`out.len()` sorted inclusive ranges of keys holding every cell of it,
exact when the budget allows. The depth comes from counting, not
walking: a run starts where the curve's predecessor leaves the
rectangle, which on Z-order is a borrow and a count of arithmetic
progressions per level, and on Hilbert a step entering across a side,
counted per frame by a small automaton over one column of nodes, the
frames read off the indices of the four corners (the decoder's frames
form the Klein group, so a frame is two parities). A guess from the
perimeter and a step or two find the deepest level with at most two
budgets of runs. Then two walks, three levels a step with the 64
descendants as one `u64` mask per frame: one writes
the gaps into the output as scratch and counts them by bit length,
the threshold that leaves `budget` runs is found by class (bit length
and three bits of mantissa, the classes of an offset allocator, a
quickselect only when a class holds several values), and the other
closes the gaps below it. The
least over-cover that cover allows, no allocation. Laws cell by cell
on the `u16` grid (coverage, exactness, the optimal merge), by points
on `u64`, and the counts against the walk on every `u8` rectangle.
0.3 µs a rectangle for 16 Morton ranges, 1.0 for Hilbert, 1.0 and 2.8
for 64.

`Hilbert2::intersects` and `Morton2::intersects`: whether a block of
keys `a..=b` holds a cell of a rectangle, the pruning test of a sparse
index over data sorted on the curve (ClickHouse runs it per granule,
by cutting the interval into aligned blocks and decoding each). Here
one descent: a node is an interval of keys and a square of cells, so
either disjointness rules it out and either containment (with the
other met) settles it, and only the nodes on the paths of `a` and `b`
are partly in the interval; three levels a step, the interval and the
rectangle each two masks of the 64 descendants. On `u64`, 40 to 90 ns
for a hit, 100 for a near miss, 10 for a granule nowhere near; a
level at a time it was 5 to 7 times that, except the last, which is
the one the first benchmark measured. Laws against
the cells on `u16` and against `cover` on `u64`, whose gaps must miss.

The batch conversions dispatch at run time on `x86_64`: each kernel
compiled under its own `#[target_feature]`, chosen once a call by
CPUID and XCR0 (`cpu.rs`, `core::arch` and one atomic, so still
`no_std` and without dependencies), and by the compiler alone when
the build has the features. A build without flags gets the kernels:
the 2D `u64` encode from coordinates 2.8 ns a point against 6.9, the
3D columns 1.2 and 1.1 as with `target-cpu=native`. The `portable`
feature and Miri keep the compile-time choice.

`hakmem::lanes`: the SIMD half of the algebra on stable Rust. `Lanes` is
the trait for independent 8-bit lanes (bitwise, wrapping add and
subtract, per-lane shifts, unsigned compares to masks, the 16-entry
table lookup of PSHUFB / `tbl`, and `to_bitmask`, the fold of a lane mask
into a `Word` where the carry algebra takes over). Carriers: `U8x8`,
eight lanes in a `u64` by SWAR, and `U8x16`, sixteen lanes on SSSE3 or
NEON, two SWAR halves otherwise. Laws: per-lane definitions, table
composition, agreement with `Bits`' byte tests, and the wide carrier
against its halves; the SWAR carrier is swept over every byte pair. The
five lane-only primitives the SIMD corpus is written in: `shuffle` (byte
permute by data), `concat_shift` (a window across two registers),
`add_sat` / `sub_sat`, `unpack_lo` / `unpack_hi` (interleave), and the
two horizontal ones, `sum_abs_diff` and `mul_add_pairs`.

`hakmem::affine::Affine8`: the affine maps on the bits of a byte, 8×8
matrices over GF(2) with a constant, `const` throughout, composition
as matrix multiplication. `Lanes::affine` applies one to every lane
(`gf2p8affineqb` with `+gfni`, two nibble lookups by linearity
otherwise, parity folds on the SWAR carrier); `reverse_bits`, `sra`,
`rotl` and `rotr` are named maps, and so are the x86 lane shifts under
GFNI. `Lanes::avg_round` / `avg_floor` (PAVGB, `urhadd`; Hacker's
Delight 2-5). `Bits::ternary` and `Lanes::ternary` with
`bits::truth_table`: VPTERNLOG's immediate is the function at
`(0xF0, 0xCC, 0xAA)`. `Bits::signed_add_overflows` /
`signed_sub_overflows` from the sign bits (Hacker's Delight 2-13).
Cookbook recipes 8 to 10. MSRV 1.89, for the GFNI intrinsics.

The chess programming canon, first two: `Bits::next_subset` and
`Bits::subsets`, the carry-rippler over the subsets of a mask, and the
gather family, `Bits::gather` with `gather_factor` / `gather_factor_by`,
a multiply as PEXT (Kindergarten bitboards), with `gather_is_exact_by`
as the brute-force check and `strided_gather_is_exact` as the theorem
that covers files and diagonals. Cookbook recipes 11 and 12.

`hakmem::curve`: `Curve2` over `Morton2` and `Hilbert2`, `Curve3` over
`Morton3` and `Hilbert3`, for an index that should change curve by
changing a type: `encode`, `decode`, `key`, `from_key`, and in 2D
`cover` and `intersects`. `From` between a Hilbert key and the Morton
code of the same cell. Keys and `Wide` print as the numbers they are
in `{:b}`, `{:x}` and `{:X}`, default to zero, and `Wide` orders as
an unsigned integer. `cover` and `intersects` take any range, `..`
included, and `cover` returns the part of the buffer it filled.

`examples/`: a spatial index over row groups, the primes below 10^7
with `Rank9`, the first stage of simdjson, and fuzzy search, written the
way a user would write them. Writing them found the next four:
`Words::bit`, `set_bit` and `clear_bit`; `Bits::prefix_xor_carry`, the
prefix parity over a stream of words in the shape of `find_escaped`, so
the two chain block by block alike; `myers::Search::occurrences`, one
`Occurrence` per run of ends at its best end, with its start found by
walking back with the pattern reversed (the merge was the part the
example got wrong first); and `alloc` on by default.

The public API is checked in under `public-api/`, one file per target
(the instruction-set tokens differ by architecture), and a nix check
fails when the crate says otherwise, so a change to it is in the diff of the
commit that makes it; cargo-semver-checks runs against the last release
in its own workflow. Methods answer to their instruction names in the
docs search (`pext`, `pdep`, `popcnt`, `movemask`, `pshufb`, `z-order`),
and the two claims that something does not compile are doctests that
fail to, with the error code.

`hakmem::isa`: instruction sets as values (design notes section 3).
A caller that dispatched the usual way, a loop under
`#[target_feature]` picked after a CPUID check, got the portable
primitives anyway, since `cfg` is decided once per crate: 291
instructions and no PEXT for a `compact`. A token (`Portable`,
`Native`, `X86V2` for x86-64-v2, `X86V3` for x86-64-v3 with PCLMULQDQ,
`X86V4` for x86-64-v4 with VBMI and GFNI) is a zero-sized proof that
the CPU has its features; `dispatch!` detects once and runs a body
compiled for the level it found, and `cpu.pext(x, m)` in it is a PEXT
in a build without flags. `detect` takes the higher of the build and
the CPU, so a build that already proves the level keeps `Native` and
the dispatch folds away; `available` lists every level the machine
can run.
`Word` routes its five hardware primitives through `_in(…, isa)`
forms, the plain methods being `Native`; `hakmem::x86` has the leaves,
safe `#[target_feature]` functions with exactly the features they
use, for code under someone else's dispatch. Sixteen lanes are per
level: `X86x16<L>`, `Swar16`, `Neon16`, `I::U8x16` under a token and
`U8x16` the build's; under `X86V4` a byte map is one `gf2p8affineqb`
without flags. `Words::count_ones`, `rank`, `select` and the new
`for_each_position`, and `Rank9::build`, `rank` and `select`, ask the
CPU once a call: without flags, at 1024 words, 3.4 times the speed of
`count_ones` and 3.5 of `select`, twice `Rank9`'s dense select, and
no slower at one word or with `-C target-cpu=native`. `_in` forms take
a token for loops that have chosen. The batch kernels take the level
too, so a CPU with VBMI and no GFNI (Cannon Lake) now runs the AVX2
ones. `tests/isa.rs` checks every level the machine has in one
`cargo test`, where it used to take one build per `RUSTFLAGS`.
Soft-float x86 targets (`x86_64-unknown-none`, kernels) build again:
the tokens, `X86x16`, the batch kernels and the PCLMULQDQ leaf want
SSE2 in the build, and `detect` there answers `Portable` without
asking the CPU, whose answer is about userspace's registers. A kernel
built with `+bmi2` still gets PEXT through `Native`.

`codegen/` holds the README's claims about instructions as FileCheck
directives next to the wrappers they are about, and the count of each
mnemonic per function as a snapshot a nix check diffs, like the public
API: a build without flags and one with `+bmi2,+pclmulqdq,+ssse3,+avx2`.
It found `select` paying for its popcount in software under the flags
the README recommended. A second pair of cells reads the benches' linked
binaries, a release build with sixteen codegen units, and checks in the
hakmem functions that survived there as functions of their own: a kernel
that shows up has lost its inlining. It would have caught the
out-of-line `Word::pext` that made the 2D Hilbert decode eight times
slower before a release had it. A third reads every innermost loop the
benches time and checks in what it is made of: its instructions by the
hakmem function they were inlined from, the calls it still makes, and
llvm-mca's cycles per iteration (`codegen/src/bin/loops.rs`, which
reads objdump's listing with hakmem's own byte classifier and, as a
draft of wider lanes for 0.3, 32- and 64-lane registers beside it). Miri runs its three cells side by side in two
minutes where the old six took twenty; the AVX-512 cells wait for Miri
to interpret AVX-512 (rust-lang/miri#5345).

The README starts from the jobs people bring (spatial keys, succinct
bit vectors, fuzzy text, bits and bytes), a table of each against the
crate people use, and the laws as the reason to believe the table.
`benches/hilbert.rs` races `Morton2` against the three most downloaded
Morton crates, `morton`, `morton-encoding` and `zorder`: the columns
win by five to ten times, and a point at a time it ties. It lost two
rows first, and `Word::unzip` (with `Isa::unzip`) is what won them
back: the even and the odd bits compacted, two PEXT of the code with
BMI2, one ladder for both halves of a `u32` key without, the Morton
decode on every carrier and held to two compresses by a law. Its
inverse, `Word::zip` (`Isa::zip`), is the Morton encode by name, two
PDEP or two expands, with laws of its own; without flags the `u64`
`unzip` gathers by the shift ladder, and the 2D Hilbert decode, which
inlines it, went from 2.9 to 2.6 µs for 1024 points.

Releases go out from a tag: `.github/workflows/release.yml` publishes
by crates.io's trusted publishing, after a maintainer approves, through
`nix run .#publish`, which uploads only a tagged, dated, clean tree
whose tarball is the one the checks passed. A new check, `hakmem-package`,
holds the tarball's file list to `release/package.txt`; writing it found
0.2's tarball about to carry the public-API snapshots and the review
bot's configuration, and the MSRV cell testing a tarball without the
licences, built from a filtered tree. Both are fixed. Badges of checks
new in a push read "pending" until their first run instead of red.

### Changed, for anyone on 0.1

A clean break, no deprecated aliases: 0.2 is a new major for Cargo,
and the old names were wrong in ways an alias would have kept.

- `Word` asks for `Ord`, `Hash`, `Binary`, `LowerHex`, `UpperHex`,
  `Send`, `Sync` and `'static` besides `Copy + Eq + Debug`, and says
  out loud that `BITS` is a multiple of 8, at most `2^16`. Every
  carrier in the crate already was all of it; a carrier of your own
  may need derives, and an `Ord` that compares from the top.
- `Word::select_lowest` returns `BITS` when there is no `k`-th set bit,
  on every build and every carrier; `word::select_broadword64` returns
  64. It used to panic, return garbage or return 64, by flags.
- The `slice` functions are methods of the `Words` trait on `[W]`, in
  the prelude: `slice::rank(&words, i)` is `words.rank(i)`, and so on.
  `popcount` is `count_ones`; `next_set_after` is `next_set_from`,
  which is what it always did.
- `Rank9::build` returns the directory it built; `Rank9::new`, which
  views directories built before, is `Rank9::from_parts`.
- `grid::set_block(…, true)` and `(…, false)` are `fill_block` and
  `clear_block`.
- `myers::edit_distance::<W>` is `distance_in::<W>` and
  `min_distance::<W>` is `substring_distance::<W>`; `distance` still
  picks the width itself.
- `Dilated::into_int` is `to_int`, as `Copy` types spell it.
- The prelude trades `Positions` (name it from `hakmem::set`) for
  `Words`, `Lanes`, `Curve2` and `Curve3`.
- `alloc` is a default feature; `default-features = false` is the
  crate with nothing that allocates, as it was.
- `myers::search` borrows the pattern for as long as the text: the
  search keeps it, to find where each occurrence starts.
- The `Lanes` constructors take the carrier's token, `splat(isa, b)`,
  `load(isa, bytes)` and `zero(isa)`, and a carrier has `type Isa` and
  `isa()`: a value of an SSSE3 carrier is the proof the CPU has SSSE3.
  `U8x16::load(bytes)` and `U8x8::splat(b)` read as before, being
  inherent; code generic over `L: Lanes` passes `x.isa()`.
- `U8x16` is an alias for the build's carrier (`X86x16<Native>`,
  `Neon16` or `Swar16<Native>`), not a type of its own.
- `Word` gains `pext_in`, `pdep_in`, `select_lowest_in`, `xor_scan_in`
  and `xor_scan_down_in`, with portable defaults, and the plain methods
  call them with `Native`. A carrier of your own that overrode `pext`
  for speed overrides `pext_in` now, or a token gets the default.

## 0.1.0, 2026-09-19

First release, of a learning project far from production; the README's
Status section says what to expect. One trait (`Bits`) over
`u8`…`u128` and `Wide<N>`: runs, rank/select/positions, scans (prefix
XOR/OR, Gray, `find_escaped`, Kogge–Stone fills), compact/expand,
Hacker's Delight ch. 2 basics and Gosper's hack, SWAR byte lanes, delta
swaps and 8×8 board permutations, dilated integers and Morton codes,
slice and 2D-grid operations, Myers edit distance / search. Every
combinator ships with laws; laws are property-tested on all carriers
with and without BMI2/PCLMULQDQ and exhaustively for widths up to 16
bits. `hakmem::cookbook` explains how the shipped kernels were composed.
Every primitive has a constant-time portable definition; `pext` and `pdep`
follow Hacker's Delight 7-4 and 7-5. `hakmem::rank9::Rank9` is an O(1)
rank/select directory over a borrowed `&[u64]`, rank9 plus a
select9-shaped inventory, with storage the caller supplies, no allocator,
pinned to `slice` by laws.

API decisions before the first release: `Word` is open, with portable
defaults for the derivable primitives, so a carrier outside the crate
is one `impl` block and the laws are its acceptance test. `rank_below`
is `rank` everywhere. Run lengths and fill strides are total. Added
`slice::positions`, `myers::distance` (carrier chosen by pattern
length), `permute::board8::{Dir, slide}` for sliding attacks in all
eight directions, and, behind the `alloc` feature, `rank9::Rank9Buf`.
