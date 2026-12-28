window.BENCHMARK_DATA = {
  "lastUpdate": 1798463802771,
  "repoUrl": "https://github.com/mightsleep/hakmem",
  "entries": {
    "Benchmark": [
      {
        "commit": {
          "author": {
            "email": "acannix@proton.me",
            "name": "Michal",
            "username": "mightsleep"
          },
          "committer": {
            "email": "acannix@proton.me",
            "name": "Michal",
            "username": "mightsleep"
          },
          "distinct": true,
          "id": "24d2c0788f59b40211de1cfd58dcb60384fde7bf",
          "message": "hakmem 0.1.0: initial import\n\nCI: crane matrix, nextest, doctests, MSRV from package tarball\n\nCI: dynamic matrix from the flake, treefmt, gh-pages docs and bench trend\n\nCI: cargo-deny and audit, dependabot",
          "timestamp": "2026-09-19T17:48:47+02:00",
          "tree_id": "5238c57f12f51b00ad6d12b33ce340d13faa5b07",
          "url": "https://github.com/mightsleep/hakmem/commit/24d2c0788f59b40211de1cfd58dcb60384fde7bf"
        },
        "date": 1789834799153,
        "tool": "cargo",
        "benches": [
          {
            "name": "select64_vs_broadword/hakmem",
            "value": 682,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/broadword::select1_raw",
            "value": 3092,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m16_n64",
            "value": 269,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m16_n64",
            "value": 448,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m16_n64",
            "value": 1348,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m16_n64",
            "value": 1809,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m16_n64",
            "value": 1441,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m16_n64",
            "value": 1037,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_simd_k4/m16_n64",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_simd_k32/m16_n64",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m16_n64",
            "value": 1414,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m32_n256",
            "value": 993,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m32_n256",
            "value": 1517,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m32_n256",
            "value": 4454,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m32_n256",
            "value": 6327,
            "range": "± 62",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m32_n256",
            "value": 29693,
            "range": "± 83",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m32_n256",
            "value": 11533,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_simd_k4/m32_n256",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_simd_k32/m32_n256",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m32_n256",
            "value": 10518,
            "range": "± 291",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n256",
            "value": 1014,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n256",
            "value": 1560,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n256",
            "value": 5042,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n256",
            "value": 6651,
            "range": "± 66",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n256",
            "value": 32822,
            "range": "± 360",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n256",
            "value": 12827,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_simd_k4/m64_n256",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_simd_k32/m64_n256",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n256",
            "value": 20943,
            "range": "± 290",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n1024",
            "value": 3879,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n1024",
            "value": 5738,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n1024",
            "value": 15942,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n1024",
            "value": 24047,
            "range": "± 423",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n1024",
            "value": 405335,
            "range": "± 882",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n1024",
            "value": 378900,
            "range": "± 7200",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_simd_k4/m64_n1024",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_simd_k32/m64_n1024",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n1024",
            "value": 82232,
            "range": "± 506",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m128_n1024",
            "value": 5821,
            "range": "± 209",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m128_n1024",
            "value": 17374,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m128_n1024",
            "value": 24750,
            "range": "± 58",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m128_n1024",
            "value": 431568,
            "range": "± 2297",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m128_n1024",
            "value": 405227,
            "range": "± 4228",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_simd_k4/m128_n1024",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_simd_k32/m128_n1024",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m128_n1024",
            "value": 164501,
            "range": "± 571",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m256_n1024",
            "value": 19906,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m256_n1024",
            "value": 25958,
            "range": "± 285",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m256_n1024",
            "value": 477077,
            "range": "± 809",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m256_n1024",
            "value": 462889,
            "range": "± 1006",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_simd_k4/m256_n1024",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_simd_k32/m256_n1024",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m256_n1024",
            "value": 329094,
            "range": "± 816",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m512_n1024",
            "value": 28365,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m512_n1024",
            "value": 576631,
            "range": "± 15437",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m512_n1024",
            "value": 543938,
            "range": "± 977",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_simd_k4/m512_n1024",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_simd_k32/m512_n1024",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m512_n1024",
            "value": 657303,
            "range": "± 6943",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u64/len64_edits4",
            "value": 288,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len64_edits4",
            "value": 507,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len64_edits4",
            "value": 2283,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k8/len64_edits4",
            "value": 1549,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len64_edits4",
            "value": 1548,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len64_edits4",
            "value": 5555,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len128_edits8",
            "value": 935,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len128_edits8",
            "value": 4375,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k16/len128_edits8",
            "value": 2811,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len128_edits8",
            "value": 2806,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len128_edits8",
            "value": 21282,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits8",
            "value": 16595,
            "range": "± 72",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k16/len512_edits8",
            "value": 10392,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits8",
            "value": 10390,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits8",
            "value": 330372,
            "range": "± 1141",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits32",
            "value": 16588,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k64/len512_edits32",
            "value": 17711,
            "range": "± 52",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits32",
            "value": 10387,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits32",
            "value": 331284,
            "range": "± 682",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/dense",
            "value": 681,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/dense",
            "value": 3360,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/dense",
            "value": 5086,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/sparse",
            "value": 682,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/sparse",
            "value": 3362,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/sparse",
            "value": 2558,
            "range": "± 16",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "acannix@proton.me",
            "name": "Michal",
            "username": "mightsleep"
          },
          "committer": {
            "email": "acannix@proton.me",
            "name": "Michal",
            "username": "mightsleep"
          },
          "distinct": true,
          "id": "6c53747a169e20f571f854b655d7eca01bc94879",
          "message": "CI: bump action pins & criterion 0.8, README clippy",
          "timestamp": "2026-09-19T18:24:28+02:00",
          "tree_id": "4426fce59464bec00a372a8d23e280a6173d364f",
          "url": "https://github.com/mightsleep/hakmem/commit/6c53747a169e20f571f854b655d7eca01bc94879"
        },
        "date": 1789835967967,
        "tool": "cargo",
        "benches": [
          {
            "name": "select64_vs_broadword/hakmem",
            "value": 696,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/broadword::select1_raw",
            "value": 3092,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m16_n64",
            "value": 262,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m16_n64",
            "value": 427,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m16_n64",
            "value": 1344,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m16_n64",
            "value": 1817,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m16_n64",
            "value": 1451,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m16_n64",
            "value": 1039,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_simd_k4/m16_n64",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_simd_k32/m16_n64",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m16_n64",
            "value": 1402,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m32_n256",
            "value": 987,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m32_n256",
            "value": 1415,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m32_n256",
            "value": 4407,
            "range": "± 49",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m32_n256",
            "value": 6342,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m32_n256",
            "value": 31556,
            "range": "± 273",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m32_n256",
            "value": 11518,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_simd_k4/m32_n256",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_simd_k32/m32_n256",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m32_n256",
            "value": 10535,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n256",
            "value": 1008,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n256",
            "value": 1471,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n256",
            "value": 5034,
            "range": "± 67",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n256",
            "value": 6685,
            "range": "± 58",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n256",
            "value": 33996,
            "range": "± 468",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n256",
            "value": 12827,
            "range": "± 244",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_simd_k4/m64_n256",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_simd_k32/m64_n256",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n256",
            "value": 20847,
            "range": "± 112",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n1024",
            "value": 3873,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n1024",
            "value": 5384,
            "range": "± 70",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n1024",
            "value": 15697,
            "range": "± 167",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n1024",
            "value": 24106,
            "range": "± 75",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n1024",
            "value": 415392,
            "range": "± 1493",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n1024",
            "value": 393350,
            "range": "± 1557",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_simd_k4/m64_n1024",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_simd_k32/m64_n1024",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n1024",
            "value": 82177,
            "range": "± 200",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m128_n1024",
            "value": 5451,
            "range": "± 70",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m128_n1024",
            "value": 17190,
            "range": "± 199",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m128_n1024",
            "value": 24874,
            "range": "± 124",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m128_n1024",
            "value": 437021,
            "range": "± 5617",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m128_n1024",
            "value": 418699,
            "range": "± 1271",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_simd_k4/m128_n1024",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_simd_k32/m128_n1024",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m128_n1024",
            "value": 164136,
            "range": "± 620",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m256_n1024",
            "value": 19636,
            "range": "± 234",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m256_n1024",
            "value": 26081,
            "range": "± 217",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m256_n1024",
            "value": 484842,
            "range": "± 12075",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m256_n1024",
            "value": 471503,
            "range": "± 1624",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_simd_k4/m256_n1024",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_simd_k32/m256_n1024",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m256_n1024",
            "value": 328170,
            "range": "± 510",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m512_n1024",
            "value": 28516,
            "range": "± 407",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m512_n1024",
            "value": 585487,
            "range": "± 4620",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m512_n1024",
            "value": 571975,
            "range": "± 2453",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_simd_k4/m512_n1024",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_simd_k32/m512_n1024",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m512_n1024",
            "value": 656288,
            "range": "± 5246",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u64/len64_edits4",
            "value": 284,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len64_edits4",
            "value": 483,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len64_edits4",
            "value": 2306,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k8/len64_edits4",
            "value": 1548,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len64_edits4",
            "value": 1548,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len64_edits4",
            "value": 5501,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len128_edits8",
            "value": 894,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len128_edits8",
            "value": 4418,
            "range": "± 103",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k16/len128_edits8",
            "value": 2813,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len128_edits8",
            "value": 2816,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len128_edits8",
            "value": 21208,
            "range": "± 116",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits8",
            "value": 17002,
            "range": "± 380",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k16/len512_edits8",
            "value": 10425,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits8",
            "value": 10422,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits8",
            "value": 329753,
            "range": "± 2634",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits32",
            "value": 16953,
            "range": "± 374",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k64/len512_edits32",
            "value": 17738,
            "range": "± 109",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits32",
            "value": 10436,
            "range": "± 308",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits32",
            "value": 329507,
            "range": "± 1151",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/dense",
            "value": 699,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/dense",
            "value": 3353,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/dense",
            "value": 5068,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/sparse",
            "value": 698,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/sparse",
            "value": 3352,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/sparse",
            "value": 2573,
            "range": "± 62",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "acannix@proton.me",
            "name": "Michal",
            "username": "mightsleep"
          },
          "committer": {
            "email": "acannix@proton.me",
            "name": "Michal",
            "username": "mightsleep"
          },
          "distinct": true,
          "id": "a37cacfefca30106ca605d966e2b8644c9d9ea7d",
          "message": "bench: making graphs actually usable",
          "timestamp": "2026-09-19T20:20:29+02:00",
          "tree_id": "80cf72732310a18be5314d773899cd6dbecf130f",
          "url": "https://github.com/mightsleep/hakmem/commit/a37cacfefca30106ca605d966e2b8644c9d9ea7d"
        },
        "date": 1789842421151,
        "tool": "cargo",
        "benches": [
          {
            "name": "select64_vs_broadword/hakmem",
            "value": 701,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/broadword::select1_raw",
            "value": 3096,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m16_n64",
            "value": 262,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m16_n64",
            "value": 425,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m16_n64",
            "value": 1342,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m16_n64",
            "value": 1815,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m16_n64",
            "value": 1441,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m16_n64",
            "value": 1038,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m16_n64",
            "value": 1417,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m32_n256",
            "value": 1005,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m32_n256",
            "value": 1439,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m32_n256",
            "value": 4407,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m32_n256",
            "value": 6347,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m32_n256",
            "value": 29466,
            "range": "± 95",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m32_n256",
            "value": 11534,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m32_n256",
            "value": 10493,
            "range": "± 62",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n256",
            "value": 1005,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n256",
            "value": 1474,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n256",
            "value": 5030,
            "range": "± 72",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n256",
            "value": 6678,
            "range": "± 52",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n256",
            "value": 32774,
            "range": "± 103",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n256",
            "value": 12824,
            "range": "± 51",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n256",
            "value": 20882,
            "range": "± 215",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n1024",
            "value": 3870,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n1024",
            "value": 5398,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n1024",
            "value": 15687,
            "range": "± 169",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n1024",
            "value": 24132,
            "range": "± 120",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n1024",
            "value": 403244,
            "range": "± 19665",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n1024",
            "value": 378431,
            "range": "± 1374",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n1024",
            "value": 82225,
            "range": "± 1125",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m128_n1024",
            "value": 5473,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m128_n1024",
            "value": 17184,
            "range": "± 216",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m128_n1024",
            "value": 24917,
            "range": "± 118",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m128_n1024",
            "value": 430696,
            "range": "± 19472",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m128_n1024",
            "value": 405650,
            "range": "± 18514",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m128_n1024",
            "value": 164288,
            "range": "± 582",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m256_n1024",
            "value": 19622,
            "range": "± 276",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m256_n1024",
            "value": 26128,
            "range": "± 208",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m256_n1024",
            "value": 479670,
            "range": "± 18858",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m256_n1024",
            "value": 442259,
            "range": "± 19324",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m256_n1024",
            "value": 328593,
            "range": "± 861",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m512_n1024",
            "value": 28493,
            "range": "± 376",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m512_n1024",
            "value": 572505,
            "range": "± 15996",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m512_n1024",
            "value": 532020,
            "range": "± 18574",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m512_n1024",
            "value": 656559,
            "range": "± 20562",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u64/len64_edits4",
            "value": 281,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len64_edits4",
            "value": 483,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len64_edits4",
            "value": 2295,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len64_edits4",
            "value": 1548,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len64_edits4",
            "value": 1548,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len64_edits4",
            "value": 5552,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len128_edits8",
            "value": 893,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len128_edits8",
            "value": 4442,
            "range": "± 97",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len128_edits8",
            "value": 2822,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len128_edits8",
            "value": 2816,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len128_edits8",
            "value": 21265,
            "range": "± 56",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits8",
            "value": 16981,
            "range": "± 368",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits8",
            "value": 10455,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits8",
            "value": 10464,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits8",
            "value": 329797,
            "range": "± 6087",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits32",
            "value": 16670,
            "range": "± 388",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits32",
            "value": 17723,
            "range": "± 619",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits32",
            "value": 10463,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits32",
            "value": 330310,
            "range": "± 1506",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/dense",
            "value": 699,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/dense",
            "value": 3353,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/dense",
            "value": 5069,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/sparse",
            "value": 696,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/sparse",
            "value": 3353,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/sparse",
            "value": 2559,
            "range": "± 35",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "acannix@proton.me",
            "name": "Michal",
            "username": "mightsleep"
          },
          "committer": {
            "email": "acannix@proton.me",
            "name": "Michal",
            "username": "mightsleep"
          },
          "distinct": true,
          "id": "8d7ed1fc8c69549873d6c61302bd046ddb6facdb",
          "message": "api: open Word with defaults, total runs/fills, rank rename, myers::distance, board8::slide, slice::positions, alloc Rank9Buf",
          "timestamp": "2026-09-19T22:32:44+02:00",
          "tree_id": "864c5cb57a0559ac4b0277d05e8163c70b51d110",
          "url": "https://github.com/mightsleep/hakmem/commit/8d7ed1fc8c69549873d6c61302bd046ddb6facdb"
        },
        "date": 1789850717279,
        "tool": "cargo",
        "benches": [
          {
            "name": "compact64/target/dense",
            "value": 1597,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/dense",
            "value": 9294,
            "range": "± 84",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/dense",
            "value": 40519,
            "range": "± 67",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/target/sparse",
            "value": 1597,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/sparse",
            "value": 9293,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/sparse",
            "value": 7770,
            "range": "± 117",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/dense",
            "value": 1597,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/dense",
            "value": 11496,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/dense",
            "value": 35356,
            "range": "± 1754",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/sparse",
            "value": 1597,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/sparse",
            "value": 11499,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/sparse",
            "value": 7373,
            "range": "± 81",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/hakmem",
            "value": 701,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/broadword::select1_raw",
            "value": 3093,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m16_n64",
            "value": 262,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m16_n64",
            "value": 426,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m16_n64",
            "value": 1341,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m16_n64",
            "value": 1818,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m16_n64",
            "value": 1448,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m16_n64",
            "value": 1040,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m16_n64",
            "value": 1329,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m32_n256",
            "value": 987,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m32_n256",
            "value": 1437,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m32_n256",
            "value": 4406,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m32_n256",
            "value": 6370,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m32_n256",
            "value": 31387,
            "range": "± 95",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m32_n256",
            "value": 11555,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m32_n256",
            "value": 9766,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n256",
            "value": 1004,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n256",
            "value": 1474,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n256",
            "value": 5033,
            "range": "± 72",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n256",
            "value": 6699,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n256",
            "value": 34660,
            "range": "± 135",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n256",
            "value": 12852,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n256",
            "value": 19449,
            "range": "± 72",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n1024",
            "value": 3871,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n1024",
            "value": 5398,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n1024",
            "value": 15697,
            "range": "± 164",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n1024",
            "value": 24393,
            "range": "± 93",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n1024",
            "value": 417041,
            "range": "± 15092",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n1024",
            "value": 420051,
            "range": "± 14049",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n1024",
            "value": 76300,
            "range": "± 305",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m128_n1024",
            "value": 5476,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m128_n1024",
            "value": 17193,
            "range": "± 191",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m128_n1024",
            "value": 25105,
            "range": "± 107",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m128_n1024",
            "value": 440916,
            "range": "± 16748",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m128_n1024",
            "value": 429062,
            "range": "± 28091",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m128_n1024",
            "value": 152603,
            "range": "± 421",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m256_n1024",
            "value": 19631,
            "range": "± 230",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m256_n1024",
            "value": 26180,
            "range": "± 184",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m256_n1024",
            "value": 496874,
            "range": "± 8983",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m256_n1024",
            "value": 465799,
            "range": "± 15476",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m256_n1024",
            "value": 306139,
            "range": "± 2338",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m512_n1024",
            "value": 29095,
            "range": "± 987",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m512_n1024",
            "value": 631238,
            "range": "± 7834",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m512_n1024",
            "value": 597446,
            "range": "± 17997",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m512_n1024",
            "value": 610856,
            "range": "± 4544",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u64/len64_edits4",
            "value": 281,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len64_edits4",
            "value": 484,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len64_edits4",
            "value": 2290,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len64_edits4",
            "value": 1545,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len64_edits4",
            "value": 1546,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len64_edits4",
            "value": 5211,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len128_edits8",
            "value": 888,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len128_edits8",
            "value": 4419,
            "range": "± 89",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len128_edits8",
            "value": 2809,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len128_edits8",
            "value": 2811,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len128_edits8",
            "value": 19863,
            "range": "± 103",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits8",
            "value": 16928,
            "range": "± 499",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits8",
            "value": 10399,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits8",
            "value": 10397,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits8",
            "value": 307468,
            "range": "± 1217",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits32",
            "value": 16748,
            "range": "± 365",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits32",
            "value": 17714,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits32",
            "value": 10400,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits32",
            "value": 309797,
            "range": "± 1382",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/dense",
            "value": 2103,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/dense",
            "value": 1725,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/dense",
            "value": 3577,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/dense",
            "value": 5223,
            "range": "± 217",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/dense",
            "value": 8694,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/dense",
            "value": 11029,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/dense",
            "value": 14398,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/dense",
            "value": 13421,
            "range": "± 67",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/sparse",
            "value": 2104,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/sparse",
            "value": 1726,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/sparse",
            "value": 3576,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/sparse",
            "value": 6184,
            "range": "± 491",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/sparse",
            "value": 3992,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/sparse",
            "value": 4946,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/sparse",
            "value": 21155,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/sparse",
            "value": 20004,
            "range": "± 131",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/dense",
            "value": 699,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/dense",
            "value": 3354,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/dense",
            "value": 5077,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/sparse",
            "value": 694,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/sparse",
            "value": 3354,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/sparse",
            "value": 2587,
            "range": "± 14",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Michal",
            "username": "mightsleep",
            "email": "acannix@proton.me"
          },
          "committer": {
            "name": "Michal",
            "username": "mightsleep",
            "email": "acannix@proton.me"
          },
          "id": "ae4e9959d9f39767a2b07637ebfa4d953909da57",
          "message": "0.1.0: changelog dated, linked from README",
          "timestamp": "2026-09-19T20:52:15Z",
          "url": "https://github.com/mightsleep/hakmem/commit/ae4e9959d9f39767a2b07637ebfa4d953909da57"
        },
        "date": 1789965442350,
        "tool": "cargo",
        "benches": [
          {
            "name": "compact64/target/dense",
            "value": 1093,
            "range": "± 61",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/dense",
            "value": 6682,
            "range": "± 215",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/dense",
            "value": 24423,
            "range": "± 648",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/target/sparse",
            "value": 1048,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/sparse",
            "value": 6511,
            "range": "± 211",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/sparse",
            "value": 3970,
            "range": "± 138",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/dense",
            "value": 1021,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/dense",
            "value": 7606,
            "range": "± 357",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/dense",
            "value": 22787,
            "range": "± 742",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/sparse",
            "value": 1023,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/sparse",
            "value": 7542,
            "range": "± 298",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/sparse",
            "value": 4046,
            "range": "± 260",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/hakmem",
            "value": 785,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/broadword::select1_raw",
            "value": 3388,
            "range": "± 194",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m16_n64",
            "value": 184,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m16_n64",
            "value": 281,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m16_n64",
            "value": 880,
            "range": "± 52",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m16_n64",
            "value": 1186,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m16_n64",
            "value": 1055,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m16_n64",
            "value": 857,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m16_n64",
            "value": 1034,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m32_n256",
            "value": 747,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m32_n256",
            "value": 1037,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m32_n256",
            "value": 3113,
            "range": "± 135",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m32_n256",
            "value": 4699,
            "range": "± 178",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m32_n256",
            "value": 24840,
            "range": "± 568",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m32_n256",
            "value": 8225,
            "range": "± 325",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m32_n256",
            "value": 7610,
            "range": "± 269",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n256",
            "value": 786,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n256",
            "value": 1143,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n256",
            "value": 3130,
            "range": "± 52",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n256",
            "value": 4711,
            "range": "± 244",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n256",
            "value": 26166,
            "range": "± 843",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n256",
            "value": 8701,
            "range": "± 288",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n256",
            "value": 15245,
            "range": "± 516",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n1024",
            "value": 2927,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n1024",
            "value": 3902,
            "range": "± 53",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n1024",
            "value": 11027,
            "range": "± 386",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n1024",
            "value": 17087,
            "range": "± 1061",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n1024",
            "value": 309032,
            "range": "± 8126",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n1024",
            "value": 303593,
            "range": "± 10702",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n1024",
            "value": 55143,
            "range": "± 796",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m128_n1024",
            "value": 4044,
            "range": "± 130",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m128_n1024",
            "value": 11485,
            "range": "± 394",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m128_n1024",
            "value": 17330,
            "range": "± 834",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m128_n1024",
            "value": 333660,
            "range": "± 17870",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m128_n1024",
            "value": 322809,
            "range": "± 3854",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m128_n1024",
            "value": 111171,
            "range": "± 2365",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m256_n1024",
            "value": 12434,
            "range": "± 198",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m256_n1024",
            "value": 18692,
            "range": "± 396",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m256_n1024",
            "value": 366584,
            "range": "± 7871",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m256_n1024",
            "value": 365350,
            "range": "± 5239",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m256_n1024",
            "value": 224209,
            "range": "± 5933",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m512_n1024",
            "value": 20179,
            "range": "± 411",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m512_n1024",
            "value": 433633,
            "range": "± 14842",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m512_n1024",
            "value": 434740,
            "range": "± 17386",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m512_n1024",
            "value": 434024,
            "range": "± 8079",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u64/len64_edits4",
            "value": 206,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len64_edits4",
            "value": 315,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len64_edits4",
            "value": 1556,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len64_edits4",
            "value": 908,
            "range": "± 51",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len64_edits4",
            "value": 901,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len64_edits4",
            "value": 3982,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len128_edits8",
            "value": 620,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len128_edits8",
            "value": 3146,
            "range": "± 78",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len128_edits8",
            "value": 1720,
            "range": "± 88",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len128_edits8",
            "value": 1604,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len128_edits8",
            "value": 14824,
            "range": "± 170",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits8",
            "value": 12234,
            "range": "± 497",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits8",
            "value": 5821,
            "range": "± 56",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits8",
            "value": 5787,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits8",
            "value": 219676,
            "range": "± 12866",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits32",
            "value": 12031,
            "range": "± 446",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits32",
            "value": 13391,
            "range": "± 386",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits32",
            "value": 5795,
            "range": "± 237",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits32",
            "value": 226315,
            "range": "± 10096",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/dense",
            "value": 1630,
            "range": "± 59",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/dense",
            "value": 857,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/dense",
            "value": 2568,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/dense",
            "value": 3336,
            "range": "± 172",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/dense",
            "value": 6464,
            "range": "± 398",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/dense",
            "value": 6673,
            "range": "± 161",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/dense",
            "value": 10088,
            "range": "± 123",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/dense",
            "value": 9500,
            "range": "± 454",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/sparse",
            "value": 1443,
            "range": "± 62",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/sparse",
            "value": 907,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/sparse",
            "value": 2575,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/sparse",
            "value": 3310,
            "range": "± 84",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/sparse",
            "value": 2756,
            "range": "± 109",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/sparse",
            "value": 3593,
            "range": "± 150",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/sparse",
            "value": 14814,
            "range": "± 295",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/sparse",
            "value": 13264,
            "range": "± 289",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/dense",
            "value": 838,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/dense",
            "value": 2714,
            "range": "± 140",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/dense",
            "value": 2309,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/sparse",
            "value": 765,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/sparse",
            "value": 2649,
            "range": "± 160",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/sparse",
            "value": 2287,
            "range": "± 81",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "acannix@proton.me",
            "name": "mightsleep",
            "username": "mightsleep"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cdca6002c2f18edbab4848fd2977d02325371136",
          "message": "Merge pull request #6 from mightsleep/hilbert\n\nmaybe 0.2.0: A Nocturne of Curves; lanes, affine, Hilbert 2D and 3D",
          "timestamp": "2026-09-25T00:36:31+02:00",
          "tree_id": "610e1b3ee64ad072b2ba92956b6132b645053955",
          "url": "https://github.com/mightsleep/hakmem/commit/cdca6002c2f18edbab4848fd2977d02325371136"
        },
        "date": 1790289909097,
        "tool": "cargo",
        "benches": [
          {
            "name": "compact64/target/dense",
            "value": 1805,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/dense",
            "value": 9749,
            "range": "± 417",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/dense",
            "value": 24704,
            "range": "± 123",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/target/sparse",
            "value": 1804,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/sparse",
            "value": 9741,
            "range": "± 131",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/sparse",
            "value": 6431,
            "range": "± 187",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/dense",
            "value": 1805,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/dense",
            "value": 12964,
            "range": "± 298",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/dense",
            "value": 25725,
            "range": "± 79",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/sparse",
            "value": 1804,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/sparse",
            "value": 12976,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/sparse",
            "value": 8284,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/hakmem",
            "value": 710,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/broadword::select1_raw",
            "value": 3354,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m16_n64",
            "value": 290,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m16_n64",
            "value": 432,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m16_n64",
            "value": 1525,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m16_n64",
            "value": 1908,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m16_n64",
            "value": 1550,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m16_n64",
            "value": 1151,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m16_n64",
            "value": 1368,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m32_n256",
            "value": 1113,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m32_n256",
            "value": 1523,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m32_n256",
            "value": 5109,
            "range": "± 55",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m32_n256",
            "value": 6655,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m32_n256",
            "value": 32100,
            "range": "± 596",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m32_n256",
            "value": 12513,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m32_n256",
            "value": 10852,
            "range": "± 73",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n256",
            "value": 1140,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n256",
            "value": 1568,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n256",
            "value": 5784,
            "range": "± 62",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n256",
            "value": 7047,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n256",
            "value": 35926,
            "range": "± 1484",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n256",
            "value": 13932,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n256",
            "value": 21622,
            "range": "± 224",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n1024",
            "value": 4372,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n1024",
            "value": 5890,
            "range": "± 73",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n1024",
            "value": 18369,
            "range": "± 397",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n1024",
            "value": 25260,
            "range": "± 99",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n1024",
            "value": 425837,
            "range": "± 14246",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n1024",
            "value": 415715,
            "range": "± 6187",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n1024",
            "value": 86050,
            "range": "± 3841",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m128_n1024",
            "value": 6097,
            "range": "± 93",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m128_n1024",
            "value": 19987,
            "range": "± 200",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m128_n1024",
            "value": 26023,
            "range": "± 116",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m128_n1024",
            "value": 457945,
            "range": "± 16604",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m128_n1024",
            "value": 454530,
            "range": "± 7087",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m128_n1024",
            "value": 173516,
            "range": "± 7547",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m256_n1024",
            "value": 22943,
            "range": "± 253",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m256_n1024",
            "value": 27518,
            "range": "± 191",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m256_n1024",
            "value": 496972,
            "range": "± 3870",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m256_n1024",
            "value": 463677,
            "range": "± 19150",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m256_n1024",
            "value": 344274,
            "range": "± 8200",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m512_n1024",
            "value": 30454,
            "range": "± 295",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m512_n1024",
            "value": 595062,
            "range": "± 15651",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m512_n1024",
            "value": 581532,
            "range": "± 15490",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m512_n1024",
            "value": 691947,
            "range": "± 16390",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u64/len64_edits4",
            "value": 315,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len64_edits4",
            "value": 501,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len64_edits4",
            "value": 2486,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len64_edits4",
            "value": 1623,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len64_edits4",
            "value": 1624,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len64_edits4",
            "value": 5386,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len128_edits8",
            "value": 948,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len128_edits8",
            "value": 4766,
            "range": "± 89",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len128_edits8",
            "value": 2975,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len128_edits8",
            "value": 2975,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len128_edits8",
            "value": 21306,
            "range": "± 74",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits8",
            "value": 18202,
            "range": "± 266",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits8",
            "value": 11084,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits8",
            "value": 11086,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits8",
            "value": 345224,
            "range": "± 834",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits32",
            "value": 18297,
            "range": "± 229",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits32",
            "value": 19961,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits32",
            "value": 11085,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits32",
            "value": 344267,
            "range": "± 5442",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/dense",
            "value": 2460,
            "range": "± 63",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/dense",
            "value": 1933,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/dense",
            "value": 3675,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/dense",
            "value": 5684,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/dense",
            "value": 10181,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/dense",
            "value": 12876,
            "range": "± 361",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/dense",
            "value": 16979,
            "range": "± 124",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/dense",
            "value": 14974,
            "range": "± 208",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/sparse",
            "value": 2463,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/sparse",
            "value": 1940,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/sparse",
            "value": 3671,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/sparse",
            "value": 5682,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/sparse",
            "value": 3796,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/sparse",
            "value": 4884,
            "range": "± 83",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/sparse",
            "value": 22074,
            "range": "± 82",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/sparse",
            "value": 21169,
            "range": "± 65",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/dense",
            "value": 711,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/dense",
            "value": 6833,
            "range": "± 146",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/dense",
            "value": 3735,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/sparse",
            "value": 711,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/sparse",
            "value": 6832,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/sparse",
            "value": 2730,
            "range": "± 59",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "acannix@proton.me",
            "name": "mightsleep",
            "username": "mightsleep"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a1fbbc80b97f3f6bd2187a437240e382cbfc1f64",
          "message": "Merge pull request #8 from mightsleep/isa\n\nisa: instruction sets as values, and checks that read what a user's crate gets",
          "timestamp": "2026-09-26T02:15:29+02:00",
          "tree_id": "fd9b95b9183529e88f5fa6730a3e24308746f9ed",
          "url": "https://github.com/mightsleep/hakmem/commit/a1fbbc80b97f3f6bd2187a437240e382cbfc1f64"
        },
        "date": 1790382241235,
        "tool": "cargo",
        "benches": [
          {
            "name": "compact64/target/dense",
            "value": 2871,
            "range": "± 433",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/dense",
            "value": 9216,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/dense",
            "value": 40771,
            "range": "± 594",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/target/sparse",
            "value": 2872,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/sparse",
            "value": 9218,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/sparse",
            "value": 7678,
            "range": "± 59",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/dense",
            "value": 2859,
            "range": "± 476",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/dense",
            "value": 11691,
            "range": "± 261",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/dense",
            "value": 35588,
            "range": "± 221",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/sparse",
            "value": 1924,
            "range": "± 478",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/sparse",
            "value": 11683,
            "range": "± 260",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/sparse",
            "value": 8649,
            "range": "± 177",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/hakmem",
            "value": 698,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/broadword::select1_raw",
            "value": 3094,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m16_n64",
            "value": 262,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m16_n64",
            "value": 426,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m16_n64",
            "value": 1343,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m16_n64",
            "value": 1824,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m16_n64",
            "value": 1455,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m16_n64",
            "value": 1041,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m16_n64",
            "value": 1331,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m32_n256",
            "value": 1004,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m32_n256",
            "value": 1437,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m32_n256",
            "value": 4406,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m32_n256",
            "value": 6379,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m32_n256",
            "value": 30923,
            "range": "± 161",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m32_n256",
            "value": 11571,
            "range": "± 202",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m32_n256",
            "value": 9782,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n256",
            "value": 1006,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n256",
            "value": 1475,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n256",
            "value": 5036,
            "range": "± 73",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n256",
            "value": 6718,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n256",
            "value": 37549,
            "range": "± 340",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n256",
            "value": 12862,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n256",
            "value": 19456,
            "range": "± 252",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n1024",
            "value": 3873,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n1024",
            "value": 5399,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n1024",
            "value": 15687,
            "range": "± 497",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n1024",
            "value": 24148,
            "range": "± 72",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n1024",
            "value": 418632,
            "range": "± 22854",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n1024",
            "value": 400340,
            "range": "± 11486",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n1024",
            "value": 76336,
            "range": "± 246",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m128_n1024",
            "value": 5491,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m128_n1024",
            "value": 17199,
            "range": "± 1193",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m128_n1024",
            "value": 25072,
            "range": "± 129",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m128_n1024",
            "value": 443629,
            "range": "± 18476",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m128_n1024",
            "value": 447123,
            "range": "± 18834",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m128_n1024",
            "value": 152813,
            "range": "± 845",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m256_n1024",
            "value": 19625,
            "range": "± 235",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m256_n1024",
            "value": 26254,
            "range": "± 168",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m256_n1024",
            "value": 493847,
            "range": "± 16693",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m256_n1024",
            "value": 470773,
            "range": "± 32924",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m256_n1024",
            "value": 307100,
            "range": "± 9912",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m512_n1024",
            "value": 28726,
            "range": "± 382",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m512_n1024",
            "value": 630566,
            "range": "± 14481",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m512_n1024",
            "value": 565968,
            "range": "± 20816",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m512_n1024",
            "value": 611678,
            "range": "± 23661",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u64/len64_edits4",
            "value": 281,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len64_edits4",
            "value": 484,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len64_edits4",
            "value": 2309,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len64_edits4",
            "value": 1548,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len64_edits4",
            "value": 1548,
            "range": "± 68",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len64_edits4",
            "value": 5211,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len128_edits8",
            "value": 892,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len128_edits8",
            "value": 4486,
            "range": "± 72",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len128_edits8",
            "value": 2813,
            "range": "± 112",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len128_edits8",
            "value": 2814,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len128_edits8",
            "value": 19863,
            "range": "± 137",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits8",
            "value": 16701,
            "range": "± 367",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits8",
            "value": 10412,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits8",
            "value": 10426,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits8",
            "value": 307734,
            "range": "± 1439",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits32",
            "value": 16863,
            "range": "± 393",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits32",
            "value": 17733,
            "range": "± 142",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits32",
            "value": 10418,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits32",
            "value": 307230,
            "range": "± 1492",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/dense",
            "value": 2382,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/dense",
            "value": 1731,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/dense",
            "value": 3580,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/dense",
            "value": 5232,
            "range": "± 375",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/dense",
            "value": 8826,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/dense",
            "value": 11241,
            "range": "± 522",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/dense",
            "value": 14461,
            "range": "± 62",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/dense",
            "value": 13425,
            "range": "± 52",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/sparse",
            "value": 2383,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/sparse",
            "value": 1730,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/sparse",
            "value": 3570,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/sparse",
            "value": 5236,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/sparse",
            "value": 3868,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/sparse",
            "value": 4208,
            "range": "± 261",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/sparse",
            "value": 21150,
            "range": "± 206",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/sparse",
            "value": 20044,
            "range": "± 85",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/dense",
            "value": 696,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/dense",
            "value": 5782,
            "range": "± 103",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/dense",
            "value": 5072,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/sparse",
            "value": 700,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/sparse",
            "value": 5772,
            "range": "± 57",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/sparse",
            "value": 2567,
            "range": "± 16",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "acannix@proton.me",
            "name": "mightsleep",
            "username": "mightsleep"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "50719ec9a33cabcd70357117c83c9d5535631898",
          "message": "Merge pull request #9 from mightsleep/doc",
          "timestamp": "2026-09-26T03:57:35+02:00",
          "tree_id": "ee4ee1ae697a09875ca60dfdbc6fe024f31d0c59",
          "url": "https://github.com/mightsleep/hakmem/commit/50719ec9a33cabcd70357117c83c9d5535631898"
        },
        "date": 1790388347930,
        "tool": "cargo",
        "benches": [
          {
            "name": "compact64/target/dense",
            "value": 1916,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/dense",
            "value": 9204,
            "range": "± 79",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/dense",
            "value": 40720,
            "range": "± 142",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/target/sparse",
            "value": 2873,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/sparse",
            "value": 9200,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/sparse",
            "value": 7665,
            "range": "± 76",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/dense",
            "value": 2869,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/dense",
            "value": 11681,
            "range": "± 77",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/dense",
            "value": 35628,
            "range": "± 2558",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/sparse",
            "value": 1915,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/sparse",
            "value": 11671,
            "range": "± 77",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/sparse",
            "value": 7685,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/hakmem",
            "value": 708,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/broadword::select1_raw",
            "value": 3103,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m16_n64",
            "value": 262,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m16_n64",
            "value": 428,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m16_n64",
            "value": 1342,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m16_n64",
            "value": 1823,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m16_n64",
            "value": 1451,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m16_n64",
            "value": 1039,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m16_n64",
            "value": 1329,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m32_n256",
            "value": 1004,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m32_n256",
            "value": 1434,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m32_n256",
            "value": 4404,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m32_n256",
            "value": 6372,
            "range": "± 51",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m32_n256",
            "value": 31453,
            "range": "± 108",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m32_n256",
            "value": 11533,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m32_n256",
            "value": 9777,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n256",
            "value": 1004,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n256",
            "value": 1474,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n256",
            "value": 5026,
            "range": "± 76",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n256",
            "value": 6711,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n256",
            "value": 34236,
            "range": "± 165",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n256",
            "value": 12823,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n256",
            "value": 19444,
            "range": "± 72",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n1024",
            "value": 3871,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n1024",
            "value": 5413,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n1024",
            "value": 15676,
            "range": "± 148",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n1024",
            "value": 24153,
            "range": "± 61",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n1024",
            "value": 423135,
            "range": "± 16081",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n1024",
            "value": 399457,
            "range": "± 16582",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n1024",
            "value": 76257,
            "range": "± 563",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m128_n1024",
            "value": 5489,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m128_n1024",
            "value": 17168,
            "range": "± 248",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m128_n1024",
            "value": 25034,
            "range": "± 109",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m128_n1024",
            "value": 442529,
            "range": "± 16508",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m128_n1024",
            "value": 435177,
            "range": "± 17336",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m128_n1024",
            "value": 152651,
            "range": "± 483",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m256_n1024",
            "value": 19579,
            "range": "± 252",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m256_n1024",
            "value": 26248,
            "range": "± 158",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m256_n1024",
            "value": 490905,
            "range": "± 8141",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m256_n1024",
            "value": 470138,
            "range": "± 18282",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m256_n1024",
            "value": 306159,
            "range": "± 770",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m512_n1024",
            "value": 28672,
            "range": "± 365",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m512_n1024",
            "value": 589829,
            "range": "± 15680",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m512_n1024",
            "value": 568857,
            "range": "± 15980",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m512_n1024",
            "value": 610494,
            "range": "± 17437",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u64/len64_edits4",
            "value": 281,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len64_edits4",
            "value": 486,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len64_edits4",
            "value": 2311,
            "range": "± 244",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len64_edits4",
            "value": 1551,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len64_edits4",
            "value": 1551,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len64_edits4",
            "value": 5210,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len128_edits8",
            "value": 893,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len128_edits8",
            "value": 4430,
            "range": "± 72",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len128_edits8",
            "value": 2812,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len128_edits8",
            "value": 2812,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len128_edits8",
            "value": 19858,
            "range": "± 106",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits8",
            "value": 16697,
            "range": "± 374",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits8",
            "value": 10403,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits8",
            "value": 10404,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits8",
            "value": 307697,
            "range": "± 1483",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits32",
            "value": 16712,
            "range": "± 368",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits32",
            "value": 17726,
            "range": "± 111",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits32",
            "value": 10410,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits32",
            "value": 306983,
            "range": "± 1259",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/dense",
            "value": 2377,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/dense",
            "value": 1724,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/dense",
            "value": 3564,
            "range": "± 127",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/dense",
            "value": 5224,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/dense",
            "value": 8813,
            "range": "± 159",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/dense",
            "value": 11193,
            "range": "± 102",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/dense",
            "value": 14471,
            "range": "± 89",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/dense",
            "value": 13404,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/sparse",
            "value": 2379,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/sparse",
            "value": 1728,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/sparse",
            "value": 3563,
            "range": "± 188",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/sparse",
            "value": 5224,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/sparse",
            "value": 3863,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/sparse",
            "value": 4201,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/sparse",
            "value": 21131,
            "range": "± 303",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/sparse",
            "value": 19992,
            "range": "± 78",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/dense",
            "value": 700,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/dense",
            "value": 5768,
            "range": "± 53",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/dense",
            "value": 5067,
            "range": "± 70",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/sparse",
            "value": 698,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/sparse",
            "value": 5766,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/sparse",
            "value": 2574,
            "range": "± 31",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "acannix@proton.me",
            "name": "mightsleep",
            "username": "mightsleep"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f9b0c34a9f5792bcdbf2d9139cd4a8e8c1eb79a3",
          "message": "Merge pull request #10 from mightsleep/nix-ci\n\ngetting better ci in nix",
          "timestamp": "2026-09-26T18:07:58+02:00",
          "tree_id": "45461c8c41cfa34f6480012b3476a370f4e95ea5",
          "url": "https://github.com/mightsleep/hakmem/commit/f9b0c34a9f5792bcdbf2d9139cd4a8e8c1eb79a3"
        },
        "date": 1790439362331,
        "tool": "cargo",
        "benches": [
          {
            "name": "compact64/target/dense",
            "value": 1673,
            "range": "± 67",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/dense",
            "value": 8740,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/dense",
            "value": 33674,
            "range": "± 430",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/target/sparse",
            "value": 1680,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/sparse",
            "value": 8776,
            "range": "± 63",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/sparse",
            "value": 8125,
            "range": "± 472",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/dense",
            "value": 1674,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/dense",
            "value": 9925,
            "range": "± 144",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/dense",
            "value": 29065,
            "range": "± 364",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/sparse",
            "value": 1672,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/sparse",
            "value": 9938,
            "range": "± 59",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/sparse",
            "value": 5233,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/hakmem",
            "value": 1005,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/broadword::select1_raw",
            "value": 4412,
            "range": "± 88",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m16_n64",
            "value": 244,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m16_n64",
            "value": 359,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m16_n64",
            "value": 1063,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m16_n64",
            "value": 1600,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m16_n64",
            "value": 1358,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m16_n64",
            "value": 1080,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m16_n64",
            "value": 1103,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m32_n256",
            "value": 970,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m32_n256",
            "value": 1338,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m32_n256",
            "value": 3860,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m32_n256",
            "value": 5832,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m32_n256",
            "value": 29418,
            "range": "± 429",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m32_n256",
            "value": 10404,
            "range": "± 113",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m32_n256",
            "value": 8856,
            "range": "± 73",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n256",
            "value": 993,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n256",
            "value": 1366,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n256",
            "value": 4129,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n256",
            "value": 6171,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n256",
            "value": 32544,
            "range": "± 272",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n256",
            "value": 11550,
            "range": "± 390",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n256",
            "value": 17598,
            "range": "± 171",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n1024",
            "value": 3845,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n1024",
            "value": 5174,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n1024",
            "value": 14841,
            "range": "± 82",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n1024",
            "value": 22402,
            "range": "± 131",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n1024",
            "value": 392875,
            "range": "± 8553",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n1024",
            "value": 378785,
            "range": "± 4345",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n1024",
            "value": 68585,
            "range": "± 693",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m128_n1024",
            "value": 5233,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m128_n1024",
            "value": 15392,
            "range": "± 74",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m128_n1024",
            "value": 22982,
            "range": "± 169",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m128_n1024",
            "value": 414167,
            "range": "± 5206",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m128_n1024",
            "value": 401920,
            "range": "± 9011",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m128_n1024",
            "value": 136575,
            "range": "± 782",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m256_n1024",
            "value": 16301,
            "range": "± 157",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m256_n1024",
            "value": 24469,
            "range": "± 144",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m256_n1024",
            "value": 460905,
            "range": "± 6301",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m256_n1024",
            "value": 444356,
            "range": "± 13301",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m256_n1024",
            "value": 274055,
            "range": "± 1447",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m512_n1024",
            "value": 26921,
            "range": "± 269",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m512_n1024",
            "value": 557083,
            "range": "± 18289",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m512_n1024",
            "value": 532104,
            "range": "± 10586",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m512_n1024",
            "value": 547963,
            "range": "± 15686",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u64/len64_edits4",
            "value": 264,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len64_edits4",
            "value": 408,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len64_edits4",
            "value": 2065,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len64_edits4",
            "value": 1189,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len64_edits4",
            "value": 1190,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len64_edits4",
            "value": 4305,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len128_edits8",
            "value": 791,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len128_edits8",
            "value": 4109,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len128_edits8",
            "value": 2121,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len128_edits8",
            "value": 2127,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len128_edits8",
            "value": 18170,
            "range": "± 481",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits8",
            "value": 15962,
            "range": "± 282",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits8",
            "value": 7721,
            "range": "± 57",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits8",
            "value": 7723,
            "range": "± 61",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits8",
            "value": 275401,
            "range": "± 1148",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits32",
            "value": 15954,
            "range": "± 215",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits32",
            "value": 17416,
            "range": "± 136",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits32",
            "value": 7730,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits32",
            "value": 275237,
            "range": "± 900",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/dense",
            "value": 1865,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/dense",
            "value": 1147,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/dense",
            "value": 3460,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/dense",
            "value": 4405,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/dense",
            "value": 7916,
            "range": "± 62",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/dense",
            "value": 8826,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/dense",
            "value": 13591,
            "range": "± 96",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/dense",
            "value": 12402,
            "range": "± 424",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/sparse",
            "value": 1861,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/sparse",
            "value": 1127,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/sparse",
            "value": 3458,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/sparse",
            "value": 4397,
            "range": "± 66",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/sparse",
            "value": 2847,
            "range": "± 98",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/sparse",
            "value": 3109,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/sparse",
            "value": 19226,
            "range": "± 268",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/sparse",
            "value": 17478,
            "range": "± 75",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/dense",
            "value": 1003,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/dense",
            "value": 3786,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/dense",
            "value": 3100,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/sparse",
            "value": 1001,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/sparse",
            "value": 3788,
            "range": "± 72",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/sparse",
            "value": 3164,
            "range": "± 41",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "acannix@proton.me",
            "name": "mightsleep",
            "username": "mightsleep"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c1cec56510e9c44cab23a314c477f6d27b21ae4a",
          "message": "Merge pull request #11 from mightsleep/nix-ci\n\nsmall additions to ci",
          "timestamp": "2026-09-27T18:17:19+02:00",
          "tree_id": "5cef36b5955700f2c87654325e0a4ee5675a2ec1",
          "url": "https://github.com/mightsleep/hakmem/commit/c1cec56510e9c44cab23a314c477f6d27b21ae4a"
        },
        "date": 1790526342819,
        "tool": "cargo",
        "benches": [
          {
            "name": "compact64/target/dense",
            "value": 1188,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/dense",
            "value": 10992,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/dense",
            "value": 31868,
            "range": "± 84",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/target/sparse",
            "value": 1187,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/sparse",
            "value": 10990,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/sparse",
            "value": 5815,
            "range": "± 49",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/dense",
            "value": 1187,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/dense",
            "value": 13589,
            "range": "± 97",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/dense",
            "value": 28487,
            "range": "± 478",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/sparse",
            "value": 1187,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/sparse",
            "value": 13590,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/sparse",
            "value": 5277,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/hakmem",
            "value": 886,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/broadword::select1_raw",
            "value": 2659,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m16_n64",
            "value": 239,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m16_n64",
            "value": 383,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m16_n64",
            "value": 969,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m16_n64",
            "value": 1407,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m16_n64",
            "value": 981,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m16_n64",
            "value": 996,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m16_n64",
            "value": 1253,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m32_n256",
            "value": 900,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m32_n256",
            "value": 1388,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m32_n256",
            "value": 3502,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m32_n256",
            "value": 5103,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m32_n256",
            "value": 30279,
            "range": "± 91",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m32_n256",
            "value": 7826,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m32_n256",
            "value": 9991,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n256",
            "value": 918,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n256",
            "value": 1452,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n256",
            "value": 3759,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n256",
            "value": 5416,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n256",
            "value": 34450,
            "range": "± 275",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n256",
            "value": 8688,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n256",
            "value": 19883,
            "range": "± 46",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n1024",
            "value": 3533,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n1024",
            "value": 5384,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n1024",
            "value": 13407,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n1024",
            "value": 19568,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n1024",
            "value": 378746,
            "range": "± 1658",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n1024",
            "value": 421172,
            "range": "± 32864",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n1024",
            "value": 78294,
            "range": "± 411",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m128_n1024",
            "value": 5548,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m128_n1024",
            "value": 13899,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m128_n1024",
            "value": 20200,
            "range": "± 90",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m128_n1024",
            "value": 397003,
            "range": "± 33847",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m128_n1024",
            "value": 444285,
            "range": "± 29695",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m128_n1024",
            "value": 156545,
            "range": "± 719",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m256_n1024",
            "value": 14819,
            "range": "± 66",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m256_n1024",
            "value": 21400,
            "range": "± 87",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m256_n1024",
            "value": 446331,
            "range": "± 19407",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m256_n1024",
            "value": 491914,
            "range": "± 21353",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m256_n1024",
            "value": 313132,
            "range": "± 1759",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m512_n1024",
            "value": 23645,
            "range": "± 140",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m512_n1024",
            "value": 543663,
            "range": "± 28409",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m512_n1024",
            "value": 592345,
            "range": "± 19924",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m512_n1024",
            "value": 626096,
            "range": "± 5999",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u64/len64_edits4",
            "value": 258,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len64_edits4",
            "value": 454,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len64_edits4",
            "value": 1859,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len64_edits4",
            "value": 974,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len64_edits4",
            "value": 979,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len64_edits4",
            "value": 4909,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len128_edits8",
            "value": 964,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len128_edits8",
            "value": 3685,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len128_edits8",
            "value": 1753,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len128_edits8",
            "value": 1759,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len128_edits8",
            "value": 20300,
            "range": "± 79",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits8",
            "value": 14178,
            "range": "± 143",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits8",
            "value": 6474,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits8",
            "value": 6474,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits8",
            "value": 314268,
            "range": "± 651",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits32",
            "value": 14174,
            "range": "± 167",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits32",
            "value": 13744,
            "range": "± 216",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits32",
            "value": 6478,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits32",
            "value": 314053,
            "range": "± 759",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/dense",
            "value": 2432,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/dense",
            "value": 7929,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/dense",
            "value": 3456,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/dense",
            "value": 5241,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/dense",
            "value": 8657,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/dense",
            "value": 9174,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/dense",
            "value": 14359,
            "range": "± 61",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/dense",
            "value": 13958,
            "range": "± 71",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/sparse",
            "value": 2429,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/sparse",
            "value": 7922,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/sparse",
            "value": 3467,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/sparse",
            "value": 5247,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/sparse",
            "value": 2560,
            "range": "± 93",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/sparse",
            "value": 3156,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/sparse",
            "value": 20825,
            "range": "± 119",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/sparse",
            "value": 20154,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/dense",
            "value": 888,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/dense",
            "value": 2604,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/dense",
            "value": 3769,
            "range": "± 265",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/sparse",
            "value": 888,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/sparse",
            "value": 2603,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/sparse",
            "value": 2652,
            "range": "± 24",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Michal",
            "username": "mightsleep",
            "email": "acannix@proton.me"
          },
          "committer": {
            "name": "Michal",
            "username": "mightsleep",
            "email": "acannix@proton.me"
          },
          "id": "69301a370c7a392117082ef7a74974144cacf2db",
          "message": "ci: badges from the plan's cells, not from every job",
          "timestamp": "2026-09-27T16:35:29Z",
          "url": "https://github.com/mightsleep/hakmem/commit/69301a370c7a392117082ef7a74974144cacf2db"
        },
        "date": 1790570310474,
        "tool": "cargo",
        "benches": [
          {
            "name": "compact64/target/dense",
            "value": 1188,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/dense",
            "value": 10990,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/dense",
            "value": 31863,
            "range": "± 82",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/target/sparse",
            "value": 1187,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/sparse",
            "value": 10987,
            "range": "± 56",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/sparse",
            "value": 5839,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/dense",
            "value": 1187,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/dense",
            "value": 13584,
            "range": "± 63",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/dense",
            "value": 27171,
            "range": "± 891",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/sparse",
            "value": 1187,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/sparse",
            "value": 13582,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/sparse",
            "value": 5276,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/hakmem",
            "value": 886,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/broadword::select1_raw",
            "value": 2656,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m16_n64",
            "value": 236,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m16_n64",
            "value": 380,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m16_n64",
            "value": 972,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m16_n64",
            "value": 1405,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m16_n64",
            "value": 1014,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m16_n64",
            "value": 994,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m16_n64",
            "value": 1253,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m32_n256",
            "value": 899,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m32_n256",
            "value": 1388,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m32_n256",
            "value": 3505,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m32_n256",
            "value": 5098,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m32_n256",
            "value": 30555,
            "range": "± 274",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m32_n256",
            "value": 7826,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m32_n256",
            "value": 9985,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n256",
            "value": 918,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n256",
            "value": 1449,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n256",
            "value": 3760,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n256",
            "value": 5414,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n256",
            "value": 33567,
            "range": "± 115",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n256",
            "value": 8683,
            "range": "± 142",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n256",
            "value": 19878,
            "range": "± 107",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n1024",
            "value": 3531,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n1024",
            "value": 5389,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n1024",
            "value": 13406,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n1024",
            "value": 19566,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n1024",
            "value": 383526,
            "range": "± 963",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n1024",
            "value": 418700,
            "range": "± 26118",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n1024",
            "value": 78287,
            "range": "± 207",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m128_n1024",
            "value": 5539,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m128_n1024",
            "value": 13893,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m128_n1024",
            "value": 20186,
            "range": "± 58",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m128_n1024",
            "value": 405778,
            "range": "± 15217",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m128_n1024",
            "value": 444295,
            "range": "± 27053",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m128_n1024",
            "value": 156478,
            "range": "± 361",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m256_n1024",
            "value": 14818,
            "range": "± 67",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m256_n1024",
            "value": 21366,
            "range": "± 68",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m256_n1024",
            "value": 445021,
            "range": "± 31759",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m256_n1024",
            "value": 490963,
            "range": "± 34160",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m256_n1024",
            "value": 312898,
            "range": "± 982",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m512_n1024",
            "value": 23580,
            "range": "± 126",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m512_n1024",
            "value": 533602,
            "range": "± 21774",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m512_n1024",
            "value": 591304,
            "range": "± 24449",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m512_n1024",
            "value": 625938,
            "range": "± 8486",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u64/len64_edits4",
            "value": 259,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len64_edits4",
            "value": 454,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len64_edits4",
            "value": 1865,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len64_edits4",
            "value": 971,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len64_edits4",
            "value": 976,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len64_edits4",
            "value": 4904,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len128_edits8",
            "value": 965,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len128_edits8",
            "value": 3681,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len128_edits8",
            "value": 1750,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len128_edits8",
            "value": 1754,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len128_edits8",
            "value": 20281,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits8",
            "value": 14132,
            "range": "± 126",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits8",
            "value": 6427,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits8",
            "value": 6434,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits8",
            "value": 314034,
            "range": "± 2696",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits32",
            "value": 14128,
            "range": "± 123",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits32",
            "value": 13419,
            "range": "± 246",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits32",
            "value": 6449,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits32",
            "value": 313976,
            "range": "± 636",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/dense",
            "value": 2429,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/dense",
            "value": 7923,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/dense",
            "value": 3538,
            "range": "± 464",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/dense",
            "value": 5245,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/dense",
            "value": 8660,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/dense",
            "value": 9164,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/dense",
            "value": 14369,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/dense",
            "value": 13920,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/sparse",
            "value": 2429,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/sparse",
            "value": 7920,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/sparse",
            "value": 3550,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/sparse",
            "value": 5249,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/sparse",
            "value": 2556,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/sparse",
            "value": 3154,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/sparse",
            "value": 20829,
            "range": "± 114",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/sparse",
            "value": 20127,
            "range": "± 59",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/dense",
            "value": 888,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/dense",
            "value": 2602,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/dense",
            "value": 3126,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/sparse",
            "value": 888,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/sparse",
            "value": 2602,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/sparse",
            "value": 2651,
            "range": "± 5",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "mightsleep",
            "username": "mightsleep",
            "email": "acannix@proton.me"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "0155a6052c1660e4d16b94f1186b5446ec297fb5",
          "message": "Merge pull request #12 from mightsleep/update_flake_lock_action\n\nflake.lock: weekly update",
          "timestamp": "2026-09-29T22:20:59Z",
          "url": "https://github.com/mightsleep/hakmem/commit/0155a6052c1660e4d16b94f1186b5446ec297fb5"
        },
        "date": 1791175312338,
        "tool": "cargo",
        "benches": [
          {
            "name": "compact64/target/dense",
            "value": 1480,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/dense",
            "value": 10974,
            "range": "± 371",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/dense",
            "value": 32160,
            "range": "± 260",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/target/sparse",
            "value": 1480,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/sparse",
            "value": 10972,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/sparse",
            "value": 6056,
            "range": "± 66",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/dense",
            "value": 1480,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/dense",
            "value": 13238,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/dense",
            "value": 26300,
            "range": "± 1250",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/sparse",
            "value": 1480,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/sparse",
            "value": 13240,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/sparse",
            "value": 6439,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/hakmem",
            "value": 893,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/broadword::select1_raw",
            "value": 2659,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m16_n64",
            "value": 238,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m16_n64",
            "value": 381,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m16_n64",
            "value": 1012,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m16_n64",
            "value": 1412,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m16_n64",
            "value": 989,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m16_n64",
            "value": 981,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m16_n64",
            "value": 1254,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m32_n256",
            "value": 898,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m32_n256",
            "value": 1393,
            "range": "± 86",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m32_n256",
            "value": 3682,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m32_n256",
            "value": 5088,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m32_n256",
            "value": 29850,
            "range": "± 77",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m32_n256",
            "value": 7755,
            "range": "± 190",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m32_n256",
            "value": 10063,
            "range": "± 153",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n256",
            "value": 916,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n256",
            "value": 1451,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n256",
            "value": 3937,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n256",
            "value": 5438,
            "range": "± 49",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n256",
            "value": 33611,
            "range": "± 169",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n256",
            "value": 8636,
            "range": "± 53",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n256",
            "value": 20034,
            "range": "± 46",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n1024",
            "value": 3526,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n1024",
            "value": 5379,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n1024",
            "value": 14126,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n1024",
            "value": 19372,
            "range": "± 101",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n1024",
            "value": 374229,
            "range": "± 5131",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n1024",
            "value": 424706,
            "range": "± 20513",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n1024",
            "value": 78534,
            "range": "± 225",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m128_n1024",
            "value": 5537,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m128_n1024",
            "value": 14657,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m128_n1024",
            "value": 20056,
            "range": "± 114",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m128_n1024",
            "value": 397558,
            "range": "± 4649",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m128_n1024",
            "value": 443524,
            "range": "± 27458",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m128_n1024",
            "value": 157060,
            "range": "± 514",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m256_n1024",
            "value": 15525,
            "range": "± 67",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m256_n1024",
            "value": 21436,
            "range": "± 154",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m256_n1024",
            "value": 448780,
            "range": "± 20563",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m256_n1024",
            "value": 499115,
            "range": "± 20685",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m256_n1024",
            "value": 313607,
            "range": "± 2258",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m512_n1024",
            "value": 23909,
            "range": "± 214",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m512_n1024",
            "value": 534125,
            "range": "± 20473",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m512_n1024",
            "value": 588217,
            "range": "± 33135",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m512_n1024",
            "value": 627733,
            "range": "± 17934",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u64/len64_edits4",
            "value": 257,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len64_edits4",
            "value": 450,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len64_edits4",
            "value": 1936,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len64_edits4",
            "value": 978,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len64_edits4",
            "value": 978,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len64_edits4",
            "value": 4912,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len128_edits8",
            "value": 967,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len128_edits8",
            "value": 3799,
            "range": "± 61",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len128_edits8",
            "value": 1767,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len128_edits8",
            "value": 1766,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len128_edits8",
            "value": 20459,
            "range": "± 1253",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits8",
            "value": 14582,
            "range": "± 176",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits8",
            "value": 6498,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits8",
            "value": 6499,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits8",
            "value": 315704,
            "range": "± 645",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits32",
            "value": 14595,
            "range": "± 484",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits32",
            "value": 14005,
            "range": "± 452",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits32",
            "value": 6502,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits32",
            "value": 315702,
            "range": "± 1813",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/dense",
            "value": 2367,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/dense",
            "value": 7923,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/dense",
            "value": 3433,
            "range": "± 132",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/dense",
            "value": 5824,
            "range": "± 70",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/dense",
            "value": 8539,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/dense",
            "value": 8968,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/dense",
            "value": 14471,
            "range": "± 66",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/dense",
            "value": 13527,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/sparse",
            "value": 2369,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/sparse",
            "value": 7918,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/sparse",
            "value": 3431,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/sparse",
            "value": 5815,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/sparse",
            "value": 2544,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/sparse",
            "value": 2754,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/sparse",
            "value": 20761,
            "range": "± 134",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/sparse",
            "value": 19696,
            "range": "± 46",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/dense",
            "value": 895,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/dense",
            "value": 2639,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/dense",
            "value": 3942,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/sparse",
            "value": 895,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/sparse",
            "value": 2639,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/sparse",
            "value": 2651,
            "range": "± 124",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "acannix@proton.me",
            "name": "mightsleep",
            "username": "mightsleep"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7d97aec3ed217381cd0528234f7d741feceaa98f",
          "message": "Merge pull request #14 from mightsleep/bump-actions\n\nBump action pins",
          "timestamp": "2026-10-08T00:30:15+02:00",
          "tree_id": "f42b8cceb8669ef8feb2f80487794b00c913a828",
          "url": "https://github.com/mightsleep/hakmem/commit/7d97aec3ed217381cd0528234f7d741feceaa98f"
        },
        "date": 1791412886128,
        "tool": "cargo",
        "benches": [
          {
            "name": "compact64/target/dense",
            "value": 1597,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/dense",
            "value": 9292,
            "range": "± 58",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/dense",
            "value": 37719,
            "range": "± 122",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/target/sparse",
            "value": 1598,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/sparse",
            "value": 9294,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/sparse",
            "value": 7776,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/dense",
            "value": 2551,
            "range": "± 480",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/dense",
            "value": 11665,
            "range": "± 396",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/dense",
            "value": 37403,
            "range": "± 328",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/sparse",
            "value": 1596,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/sparse",
            "value": 11661,
            "range": "± 60",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/sparse",
            "value": 7195,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/hakmem",
            "value": 785,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/broadword::select1_raw",
            "value": 3396,
            "range": "± 234",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m16_n64",
            "value": 263,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m16_n64",
            "value": 422,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m16_n64",
            "value": 1342,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m16_n64",
            "value": 1738,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m16_n64",
            "value": 1486,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m16_n64",
            "value": 1036,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m16_n64",
            "value": 1421,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m32_n256",
            "value": 987,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m32_n256",
            "value": 1424,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m32_n256",
            "value": 4402,
            "range": "± 46",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m32_n256",
            "value": 6064,
            "range": "± 158",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m32_n256",
            "value": 29980,
            "range": "± 616",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m32_n256",
            "value": 12066,
            "range": "± 57",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m32_n256",
            "value": 10492,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n256",
            "value": 1008,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n256",
            "value": 1469,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n256",
            "value": 5030,
            "range": "± 75",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n256",
            "value": 6392,
            "range": "± 147",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n256",
            "value": 31682,
            "range": "± 464",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n256",
            "value": 13422,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n256",
            "value": 20906,
            "range": "± 159",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n1024",
            "value": 3874,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n1024",
            "value": 5412,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n1024",
            "value": 15693,
            "range": "± 151",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n1024",
            "value": 23030,
            "range": "± 630",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n1024",
            "value": 392334,
            "range": "± 2487",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n1024",
            "value": 365396,
            "range": "± 1815",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n1024",
            "value": 82343,
            "range": "± 199",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m128_n1024",
            "value": 5482,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m128_n1024",
            "value": 17174,
            "range": "± 173",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m128_n1024",
            "value": 23810,
            "range": "± 598",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m128_n1024",
            "value": 410290,
            "range": "± 17486",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m128_n1024",
            "value": 376273,
            "range": "± 2667",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m128_n1024",
            "value": 164643,
            "range": "± 908",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m256_n1024",
            "value": 19617,
            "range": "± 209",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m256_n1024",
            "value": 25025,
            "range": "± 623",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m256_n1024",
            "value": 448057,
            "range": "± 29180",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m256_n1024",
            "value": 416985,
            "range": "± 18144",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m256_n1024",
            "value": 329137,
            "range": "± 906",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m512_n1024",
            "value": 27722,
            "range": "± 667",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m512_n1024",
            "value": 528446,
            "range": "± 18074",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m512_n1024",
            "value": 497638,
            "range": "± 18883",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m512_n1024",
            "value": 657959,
            "range": "± 7605",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u64/len64_edits4",
            "value": 283,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len64_edits4",
            "value": 482,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len64_edits4",
            "value": 2223,
            "range": "± 49",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len64_edits4",
            "value": 1555,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len64_edits4",
            "value": 1555,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len64_edits4",
            "value": 5575,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len128_edits8",
            "value": 893,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len128_edits8",
            "value": 4356,
            "range": "± 101",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len128_edits8",
            "value": 2814,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len128_edits8",
            "value": 2814,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len128_edits8",
            "value": 21310,
            "range": "± 178",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits8",
            "value": 16522,
            "range": "± 403",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits8",
            "value": 10407,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits8",
            "value": 10411,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits8",
            "value": 330862,
            "range": "± 1447",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits32",
            "value": 16520,
            "range": "± 406",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits32",
            "value": 17943,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits32",
            "value": 10420,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits32",
            "value": 330839,
            "range": "± 2202",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/dense",
            "value": 2353,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/dense",
            "value": 1737,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/dense",
            "value": 3589,
            "range": "± 155",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/dense",
            "value": 5372,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/dense",
            "value": 8727,
            "range": "± 273",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/dense",
            "value": 11635,
            "range": "± 214",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/dense",
            "value": 14342,
            "range": "± 91",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/dense",
            "value": 13462,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/sparse",
            "value": 2353,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/sparse",
            "value": 1729,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/sparse",
            "value": 3583,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/sparse",
            "value": 5370,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/sparse",
            "value": 3138,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/sparse",
            "value": 4472,
            "range": "± 75",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/sparse",
            "value": 20683,
            "range": "± 95",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/sparse",
            "value": 19902,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/dense",
            "value": 798,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/dense",
            "value": 5896,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/dense",
            "value": 4685,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/sparse",
            "value": 799,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/sparse",
            "value": 5895,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/sparse",
            "value": 2410,
            "range": "± 60",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "mightsleep",
            "username": "mightsleep",
            "email": "acannix@proton.me"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "7d97aec3ed217381cd0528234f7d741feceaa98f",
          "message": "Merge pull request #14 from mightsleep/bump-actions\n\nBump action pins",
          "timestamp": "2026-10-07T22:30:15Z",
          "url": "https://github.com/mightsleep/hakmem/commit/7d97aec3ed217381cd0528234f7d741feceaa98f"
        },
        "date": 1791780174285,
        "tool": "cargo",
        "benches": [
          {
            "name": "compact64/target/dense",
            "value": 1598,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/dense",
            "value": 9291,
            "range": "± 49",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/dense",
            "value": 37728,
            "range": "± 101",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/target/sparse",
            "value": 1599,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/sparse",
            "value": 9289,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/sparse",
            "value": 7777,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/dense",
            "value": 1597,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/dense",
            "value": 11656,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/dense",
            "value": 37402,
            "range": "± 389",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/sparse",
            "value": 2549,
            "range": "± 471",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/sparse",
            "value": 11661,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/sparse",
            "value": 7195,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/hakmem",
            "value": 786,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/broadword::select1_raw",
            "value": 3091,
            "range": "± 53",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m16_n64",
            "value": 264,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m16_n64",
            "value": 421,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m16_n64",
            "value": 1340,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m16_n64",
            "value": 1745,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m16_n64",
            "value": 1487,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m16_n64",
            "value": 1034,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m16_n64",
            "value": 1429,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m32_n256",
            "value": 987,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m32_n256",
            "value": 1425,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m32_n256",
            "value": 4404,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m32_n256",
            "value": 6075,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m32_n256",
            "value": 28846,
            "range": "± 373",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m32_n256",
            "value": 12073,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m32_n256",
            "value": 10509,
            "range": "± 80",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n256",
            "value": 1009,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n256",
            "value": 1467,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n256",
            "value": 5036,
            "range": "± 75",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n256",
            "value": 6406,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n256",
            "value": 31413,
            "range": "± 123",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n256",
            "value": 13420,
            "range": "± 291",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n256",
            "value": 20952,
            "range": "± 1753",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n1024",
            "value": 3875,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n1024",
            "value": 5372,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n1024",
            "value": 15672,
            "range": "± 163",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n1024",
            "value": 23011,
            "range": "± 107",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n1024",
            "value": 383780,
            "range": "± 2025",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n1024",
            "value": 376364,
            "range": "± 2313",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n1024",
            "value": 82781,
            "range": "± 2393",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m128_n1024",
            "value": 5465,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m128_n1024",
            "value": 17165,
            "range": "± 182",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m128_n1024",
            "value": 23857,
            "range": "± 81",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m128_n1024",
            "value": 400492,
            "range": "± 8490",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m128_n1024",
            "value": 405304,
            "range": "± 8397",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m128_n1024",
            "value": 171728,
            "range": "± 5734",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m256_n1024",
            "value": 19619,
            "range": "± 323",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m256_n1024",
            "value": 25170,
            "range": "± 198",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m256_n1024",
            "value": 445792,
            "range": "± 6169",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m256_n1024",
            "value": 428243,
            "range": "± 22193",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m256_n1024",
            "value": 329381,
            "range": "± 2201",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m512_n1024",
            "value": 27999,
            "range": "± 340",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m512_n1024",
            "value": 543069,
            "range": "± 4327",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m512_n1024",
            "value": 499035,
            "range": "± 24885",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m512_n1024",
            "value": 657965,
            "range": "± 17172",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u64/len64_edits4",
            "value": 283,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len64_edits4",
            "value": 484,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len64_edits4",
            "value": 2260,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len64_edits4",
            "value": 1546,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len64_edits4",
            "value": 1547,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len64_edits4",
            "value": 5617,
            "range": "± 114",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len128_edits8",
            "value": 891,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len128_edits8",
            "value": 4426,
            "range": "± 79",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len128_edits8",
            "value": 2811,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len128_edits8",
            "value": 2812,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len128_edits8",
            "value": 21336,
            "range": "± 100",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits8",
            "value": 16843,
            "range": "± 365",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits8",
            "value": 10404,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits8",
            "value": 10403,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits8",
            "value": 337161,
            "range": "± 11192",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits32",
            "value": 16842,
            "range": "± 357",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits32",
            "value": 17934,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits32",
            "value": 10404,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits32",
            "value": 332205,
            "range": "± 9459",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/dense",
            "value": 2351,
            "range": "± 122",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/dense",
            "value": 1727,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/dense",
            "value": 3627,
            "range": "± 66",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/dense",
            "value": 5383,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/dense",
            "value": 8731,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/dense",
            "value": 11617,
            "range": "± 79",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/dense",
            "value": 14372,
            "range": "± 284",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/dense",
            "value": 13450,
            "range": "± 55",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/sparse",
            "value": 2352,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/sparse",
            "value": 1727,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/sparse",
            "value": 3584,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/sparse",
            "value": 5378,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/sparse",
            "value": 3140,
            "range": "± 49",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/sparse",
            "value": 4471,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/sparse",
            "value": 20702,
            "range": "± 88",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/sparse",
            "value": 19907,
            "range": "± 65",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/dense",
            "value": 798,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/dense",
            "value": 5896,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/dense",
            "value": 4687,
            "range": "± 244",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/sparse",
            "value": 799,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/sparse",
            "value": 5895,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/sparse",
            "value": 2410,
            "range": "± 20",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "mightsleep",
            "username": "mightsleep",
            "email": "acannix@proton.me"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "7d97aec3ed217381cd0528234f7d741feceaa98f",
          "message": "Merge pull request #14 from mightsleep/bump-actions\n\nBump action pins",
          "timestamp": "2026-10-07T22:30:15Z",
          "url": "https://github.com/mightsleep/hakmem/commit/7d97aec3ed217381cd0528234f7d741feceaa98f"
        },
        "date": 1792385673126,
        "tool": "cargo",
        "benches": [
          {
            "name": "compact64/target/dense",
            "value": 1187,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/dense",
            "value": 10972,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/dense",
            "value": 32788,
            "range": "± 86",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/target/sparse",
            "value": 1188,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/sparse",
            "value": 10975,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/sparse",
            "value": 5875,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/dense",
            "value": 1187,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/dense",
            "value": 13256,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/dense",
            "value": 26660,
            "range": "± 85",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/sparse",
            "value": 1187,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/sparse",
            "value": 13256,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/sparse",
            "value": 6206,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/hakmem",
            "value": 895,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/broadword::select1_raw",
            "value": 2661,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m16_n64",
            "value": 237,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m16_n64",
            "value": 383,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m16_n64",
            "value": 1012,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m16_n64",
            "value": 1397,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m16_n64",
            "value": 956,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m16_n64",
            "value": 981,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m16_n64",
            "value": 1255,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m32_n256",
            "value": 898,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m32_n256",
            "value": 1397,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m32_n256",
            "value": 3685,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m32_n256",
            "value": 5049,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m32_n256",
            "value": 31686,
            "range": "± 350",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m32_n256",
            "value": 7775,
            "range": "± 59",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m32_n256",
            "value": 10071,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n256",
            "value": 917,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n256",
            "value": 1447,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n256",
            "value": 3941,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n256",
            "value": 5375,
            "range": "± 70",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n256",
            "value": 33319,
            "range": "± 122",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n256",
            "value": 8648,
            "range": "± 55",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n256",
            "value": 20032,
            "range": "± 61",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n1024",
            "value": 3525,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n1024",
            "value": 5387,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n1024",
            "value": 14122,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n1024",
            "value": 19307,
            "range": "± 142",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n1024",
            "value": 380396,
            "range": "± 2114",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n1024",
            "value": 418926,
            "range": "± 27970",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n1024",
            "value": 79240,
            "range": "± 250",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m128_n1024",
            "value": 5544,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m128_n1024",
            "value": 14610,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m128_n1024",
            "value": 19965,
            "range": "± 128",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m128_n1024",
            "value": 403937,
            "range": "± 27227",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m128_n1024",
            "value": 448622,
            "range": "± 4607",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m128_n1024",
            "value": 157071,
            "range": "± 332",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m256_n1024",
            "value": 15540,
            "range": "± 69",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m256_n1024",
            "value": 21222,
            "range": "± 133",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m256_n1024",
            "value": 442881,
            "range": "± 23178",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m256_n1024",
            "value": 495185,
            "range": "± 27647",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m256_n1024",
            "value": 316155,
            "range": "± 1075",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m512_n1024",
            "value": 23534,
            "range": "± 226",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m512_n1024",
            "value": 530938,
            "range": "± 15329",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m512_n1024",
            "value": 586634,
            "range": "± 19978",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m512_n1024",
            "value": 627820,
            "range": "± 36997",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u64/len64_edits4",
            "value": 259,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len64_edits4",
            "value": 450,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len64_edits4",
            "value": 1872,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len64_edits4",
            "value": 973,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len64_edits4",
            "value": 974,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len64_edits4",
            "value": 4913,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len128_edits8",
            "value": 966,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len128_edits8",
            "value": 3685,
            "range": "± 66",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len128_edits8",
            "value": 1757,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len128_edits8",
            "value": 1758,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len128_edits8",
            "value": 20457,
            "range": "± 52",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits8",
            "value": 14149,
            "range": "± 202",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits8",
            "value": 6455,
            "range": "± 125",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits8",
            "value": 6457,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits8",
            "value": 315660,
            "range": "± 1967",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits32",
            "value": 14145,
            "range": "± 195",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits32",
            "value": 14032,
            "range": "± 460",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits32",
            "value": 6479,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits32",
            "value": 315787,
            "range": "± 1249",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/dense",
            "value": 2370,
            "range": "± 65",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/dense",
            "value": 7924,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/dense",
            "value": 3403,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/dense",
            "value": 5837,
            "range": "± 51",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/dense",
            "value": 8542,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/dense",
            "value": 8970,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/dense",
            "value": 14539,
            "range": "± 82",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/dense",
            "value": 13538,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/sparse",
            "value": 2369,
            "range": "± 66",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/sparse",
            "value": 7921,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/sparse",
            "value": 3400,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/sparse",
            "value": 5818,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/sparse",
            "value": 2547,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/sparse",
            "value": 2840,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/sparse",
            "value": 30732,
            "range": "± 649",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/sparse",
            "value": 19693,
            "range": "± 61",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/dense",
            "value": 891,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/dense",
            "value": 2640,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/dense",
            "value": 3940,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/sparse",
            "value": 891,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/sparse",
            "value": 2640,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/sparse",
            "value": 2400,
            "range": "± 8",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "acannix@proton.me",
            "name": "mightsleep",
            "username": "mightsleep"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8de55ad4c359df0f7cb4b43311441be777f0e46a",
          "message": "Merge pull request #16 from mightsleep/dependabot/cargo/sucds-0.10.0\n\nbuild(deps): bump sucds from 0.9.1 to 0.10.0",
          "timestamp": "2026-10-23T00:46:20+02:00",
          "tree_id": "894ef49bb581c82236c22e3d29f8ecad5bf74629",
          "url": "https://github.com/mightsleep/hakmem/commit/8de55ad4c359df0f7cb4b43311441be777f0e46a"
        },
        "date": 1792709900958,
        "tool": "cargo",
        "benches": [
          {
            "name": "compact64/target/dense",
            "value": 1387,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/dense",
            "value": 6808,
            "range": "± 123",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/dense",
            "value": 18426,
            "range": "± 321",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/target/sparse",
            "value": 1380,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/sparse",
            "value": 6822,
            "range": "± 727",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/sparse",
            "value": 3948,
            "range": "± 84",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/dense",
            "value": 1431,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/dense",
            "value": 9350,
            "range": "± 83",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/dense",
            "value": 22147,
            "range": "± 1840",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/sparse",
            "value": 1420,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/sparse",
            "value": 9101,
            "range": "± 547",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/sparse",
            "value": 4260,
            "range": "± 289",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/hakmem",
            "value": 442,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/broadword::select1_raw",
            "value": 592,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m16_n64",
            "value": 185,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m16_n64",
            "value": 259,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m16_n64",
            "value": 1074,
            "range": "± 82",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m16_n64",
            "value": 1434,
            "range": "± 73",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m16_n64",
            "value": 867,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m16_n64",
            "value": 820,
            "range": "± 46",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m16_n64",
            "value": 791,
            "range": "± 67",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m32_n256",
            "value": 724,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m32_n256",
            "value": 915,
            "range": "± 76",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m32_n256",
            "value": 3892,
            "range": "± 131",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m32_n256",
            "value": 5293,
            "range": "± 382",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m32_n256",
            "value": 20698,
            "range": "± 879",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m32_n256",
            "value": 5578,
            "range": "± 87",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m32_n256",
            "value": 6339,
            "range": "± 116",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n256",
            "value": 739,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n256",
            "value": 963,
            "range": "± 51",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n256",
            "value": 4062,
            "range": "± 119",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n256",
            "value": 5448,
            "range": "± 72",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n256",
            "value": 23189,
            "range": "± 1195",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n256",
            "value": 6138,
            "range": "± 401",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n256",
            "value": 12650,
            "range": "± 779",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n1024",
            "value": 2938,
            "range": "± 132",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n1024",
            "value": 3558,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n1024",
            "value": 15412,
            "range": "± 1608",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n1024",
            "value": 20325,
            "range": "± 414",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n1024",
            "value": 242184,
            "range": "± 9994",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n1024",
            "value": 229468,
            "range": "± 2577",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n1024",
            "value": 49442,
            "range": "± 1079",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m128_n1024",
            "value": 3636,
            "range": "± 235",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m128_n1024",
            "value": 15371,
            "range": "± 388",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m128_n1024",
            "value": 20651,
            "range": "± 185",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m128_n1024",
            "value": 258041,
            "range": "± 9366",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m128_n1024",
            "value": 244595,
            "range": "± 3784",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m128_n1024",
            "value": 99154,
            "range": "± 4013",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m256_n1024",
            "value": 16194,
            "range": "± 220",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m256_n1024",
            "value": 21887,
            "range": "± 1811",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m256_n1024",
            "value": 289179,
            "range": "± 10664",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m256_n1024",
            "value": 278656,
            "range": "± 14228",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m256_n1024",
            "value": 202554,
            "range": "± 23299",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m512_n1024",
            "value": 24051,
            "range": "± 1781",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m512_n1024",
            "value": 350079,
            "range": "± 8369",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m512_n1024",
            "value": 329553,
            "range": "± 17652",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m512_n1024",
            "value": 408629,
            "range": "± 60135",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u64/len64_edits4",
            "value": 205,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len64_edits4",
            "value": 306,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len64_edits4",
            "value": 1769,
            "range": "± 105",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len64_edits4",
            "value": 1148,
            "range": "± 136",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len64_edits4",
            "value": 1148,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len64_edits4",
            "value": 3180,
            "range": "± 196",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len128_edits8",
            "value": 591,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len128_edits8",
            "value": 3438,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len128_edits8",
            "value": 2121,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len128_edits8",
            "value": 2128,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len128_edits8",
            "value": 13084,
            "range": "± 1123",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits8",
            "value": 13294,
            "range": "± 172",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits8",
            "value": 8134,
            "range": "± 55",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits8",
            "value": 8113,
            "range": "± 512",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits8",
            "value": 201055,
            "range": "± 15687",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits32",
            "value": 13261,
            "range": "± 1043",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits32",
            "value": 11217,
            "range": "± 183",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits32",
            "value": 8212,
            "range": "± 91",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits32",
            "value": 200514,
            "range": "± 878",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/dense",
            "value": 1500,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/dense",
            "value": 1074,
            "range": "± 94",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/dense",
            "value": 2231,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/dense",
            "value": 3166,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/dense",
            "value": 5981,
            "range": "± 83",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/dense",
            "value": 6186,
            "range": "± 70",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/dense",
            "value": 9777,
            "range": "± 782",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/dense",
            "value": 8434,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/sparse",
            "value": 1479,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/sparse",
            "value": 1078,
            "range": "± 63",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/sparse",
            "value": 2228,
            "range": "± 291",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/sparse",
            "value": 3156,
            "range": "± 64",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/sparse",
            "value": 1408,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/sparse",
            "value": 1737,
            "range": "± 185",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/sparse",
            "value": 12828,
            "range": "± 1400",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/sparse",
            "value": 11575,
            "range": "± 109",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/dense",
            "value": 454,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/dense",
            "value": 620,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/dense",
            "value": 2365,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/sparse",
            "value": 445,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/sparse",
            "value": 619,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/sparse",
            "value": 1062,
            "range": "± 18",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "acannix@proton.me",
            "name": "mightsleep",
            "username": "mightsleep"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bef77b3cf2bfdfbc05e3466ed4200344467ace0b",
          "message": "Merge pull request #15 from mightsleep/update_flake_lock_action\n\nflake.lock: weekly update",
          "timestamp": "2026-11-08T02:00:30+01:00",
          "tree_id": "ad8fce1f339db719d9301bf2df8b412553d2bfba",
          "url": "https://github.com/mightsleep/hakmem/commit/bef77b3cf2bfdfbc05e3466ed4200344467ace0b"
        },
        "date": 1794100254064,
        "tool": "cargo",
        "benches": [
          {
            "name": "compact64/target/dense",
            "value": 1681,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/dense",
            "value": 7560,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/dense",
            "value": 19142,
            "range": "± 1407",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/target/sparse",
            "value": 1681,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/sparse",
            "value": 7567,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/sparse",
            "value": 4993,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/dense",
            "value": 1681,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/dense",
            "value": 10228,
            "range": "± 96",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/dense",
            "value": 18620,
            "range": "± 739",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/sparse",
            "value": 1681,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/sparse",
            "value": 10224,
            "range": "± 60",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/sparse",
            "value": 4762,
            "range": "± 311",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/hakmem",
            "value": 592,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/broadword::select1_raw",
            "value": 1094,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m16_n64",
            "value": 227,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m16_n64",
            "value": 333,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m16_n64",
            "value": 1078,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m16_n64",
            "value": 1666,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m16_n64",
            "value": 1125,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m16_n64",
            "value": 958,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m16_n64",
            "value": 1062,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m32_n256",
            "value": 865,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m32_n256",
            "value": 1180,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m32_n256",
            "value": 3888,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m32_n256",
            "value": 5829,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m32_n256",
            "value": 24400,
            "range": "± 92",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m32_n256",
            "value": 8502,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m32_n256",
            "value": 8472,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n256",
            "value": 883,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n256",
            "value": 1218,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n256",
            "value": 4122,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n256",
            "value": 6215,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n256",
            "value": 27103,
            "range": "± 236",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n256",
            "value": 9466,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n256",
            "value": 16766,
            "range": "± 71",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n1024",
            "value": 3397,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n1024",
            "value": 4588,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n1024",
            "value": 14891,
            "range": "± 121",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n1024",
            "value": 22039,
            "range": "± 457",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n1024",
            "value": 309429,
            "range": "± 3627",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n1024",
            "value": 294473,
            "range": "± 827",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n1024",
            "value": 66683,
            "range": "± 321",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m128_n1024",
            "value": 4596,
            "range": "± 46",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m128_n1024",
            "value": 15315,
            "range": "± 100",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m128_n1024",
            "value": 22747,
            "range": "± 62",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m128_n1024",
            "value": 336857,
            "range": "± 5807",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m128_n1024",
            "value": 318036,
            "range": "± 2874",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m128_n1024",
            "value": 133799,
            "range": "± 719",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m256_n1024",
            "value": 16265,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m256_n1024",
            "value": 24315,
            "range": "± 112",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m256_n1024",
            "value": 365225,
            "range": "± 1928",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m256_n1024",
            "value": 340176,
            "range": "± 5162",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m256_n1024",
            "value": 267432,
            "range": "± 1666",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m512_n1024",
            "value": 26913,
            "range": "± 150",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m512_n1024",
            "value": 445025,
            "range": "± 5515",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m512_n1024",
            "value": 416236,
            "range": "± 12788",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m512_n1024",
            "value": 536660,
            "range": "± 10823",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u64/len64_edits4",
            "value": 246,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len64_edits4",
            "value": 389,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len64_edits4",
            "value": 2229,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len64_edits4",
            "value": 1293,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len64_edits4",
            "value": 1294,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len64_edits4",
            "value": 4181,
            "range": "± 157",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len128_edits8",
            "value": 732,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len128_edits8",
            "value": 4271,
            "range": "± 87",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len128_edits8",
            "value": 2389,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len128_edits8",
            "value": 2388,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len128_edits8",
            "value": 16561,
            "range": "± 136",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits8",
            "value": 16289,
            "range": "± 165",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits8",
            "value": 8960,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits8",
            "value": 8961,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits8",
            "value": 267654,
            "range": "± 965",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits32",
            "value": 16270,
            "range": "± 149",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits32",
            "value": 15397,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits32",
            "value": 8959,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits32",
            "value": 267237,
            "range": "± 789",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/dense",
            "value": 1908,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/dense",
            "value": 1635,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/dense",
            "value": 2852,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/dense",
            "value": 4233,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/dense",
            "value": 7663,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/dense",
            "value": 8199,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/dense",
            "value": 13093,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/dense",
            "value": 11631,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/sparse",
            "value": 1911,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/sparse",
            "value": 1624,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/sparse",
            "value": 2849,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/sparse",
            "value": 4234,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/sparse",
            "value": 2266,
            "range": "± 66",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/sparse",
            "value": 2923,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/sparse",
            "value": 17127,
            "range": "± 109",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/sparse",
            "value": 16737,
            "range": "± 420",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/dense",
            "value": 590,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/dense",
            "value": 1169,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/dense",
            "value": 3100,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/sparse",
            "value": 590,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/sparse",
            "value": 1170,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/sparse",
            "value": 2200,
            "range": "± 13",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "mightsleep",
            "username": "mightsleep",
            "email": "acannix@proton.me"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "bef77b3cf2bfdfbc05e3466ed4200344467ace0b",
          "message": "Merge pull request #15 from mightsleep/update_flake_lock_action\n\nflake.lock: weekly update",
          "timestamp": "2026-11-08T01:00:30Z",
          "url": "https://github.com/mightsleep/hakmem/commit/bef77b3cf2bfdfbc05e3466ed4200344467ace0b"
        },
        "date": 1794229249842,
        "tool": "cargo",
        "benches": [
          {
            "name": "compact64/target/dense",
            "value": 1368,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/dense",
            "value": 6557,
            "range": "± 153",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/dense",
            "value": 18260,
            "range": "± 289",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/target/sparse",
            "value": 1393,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/sparse",
            "value": 6523,
            "range": "± 79",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/sparse",
            "value": 3928,
            "range": "± 89",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/dense",
            "value": 1391,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/dense",
            "value": 9219,
            "range": "± 92",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/dense",
            "value": 21489,
            "range": "± 1348",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/sparse",
            "value": 1434,
            "range": "± 155",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/sparse",
            "value": 9076,
            "range": "± 152",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/sparse",
            "value": 3925,
            "range": "± 94",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/hakmem",
            "value": 437,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/broadword::select1_raw",
            "value": 585,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m16_n64",
            "value": 183,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m16_n64",
            "value": 266,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m16_n64",
            "value": 988,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m16_n64",
            "value": 1353,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m16_n64",
            "value": 845,
            "range": "± 78",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m16_n64",
            "value": 820,
            "range": "± 57",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m16_n64",
            "value": 957,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m32_n256",
            "value": 721,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m32_n256",
            "value": 919,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m32_n256",
            "value": 3766,
            "range": "± 73",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m32_n256",
            "value": 5187,
            "range": "± 103",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m32_n256",
            "value": 19805,
            "range": "± 375",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m32_n256",
            "value": 5500,
            "range": "± 106",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m32_n256",
            "value": 6399,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n256",
            "value": 744,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n256",
            "value": 953,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n256",
            "value": 4031,
            "range": "± 61",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n256",
            "value": 5339,
            "range": "± 60",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n256",
            "value": 21727,
            "range": "± 1141",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n256",
            "value": 5921,
            "range": "± 135",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n256",
            "value": 12291,
            "range": "± 845",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n1024",
            "value": 2756,
            "range": "± 62",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n1024",
            "value": 3590,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n1024",
            "value": 15106,
            "range": "± 358",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n1024",
            "value": 20605,
            "range": "± 399",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n1024",
            "value": 244808,
            "range": "± 5240",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n1024",
            "value": 229717,
            "range": "± 24817",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n1024",
            "value": 49681,
            "range": "± 654",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m128_n1024",
            "value": 3619,
            "range": "± 72",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m128_n1024",
            "value": 15384,
            "range": "± 575",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m128_n1024",
            "value": 21073,
            "range": "± 1586",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m128_n1024",
            "value": 265839,
            "range": "± 1811",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m128_n1024",
            "value": 246660,
            "range": "± 3876",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m128_n1024",
            "value": 101810,
            "range": "± 6023",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m256_n1024",
            "value": 16457,
            "range": "± 114",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m256_n1024",
            "value": 21854,
            "range": "± 107",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m256_n1024",
            "value": 293003,
            "range": "± 3801",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m256_n1024",
            "value": 282397,
            "range": "± 1524",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m256_n1024",
            "value": 204085,
            "range": "± 1225",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m512_n1024",
            "value": 23543,
            "range": "± 237",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m512_n1024",
            "value": 352226,
            "range": "± 3622",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m512_n1024",
            "value": 332525,
            "range": "± 10174",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m512_n1024",
            "value": 409543,
            "range": "± 5799",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u64/len64_edits4",
            "value": 211,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len64_edits4",
            "value": 317,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len64_edits4",
            "value": 1741,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len64_edits4",
            "value": 1151,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len64_edits4",
            "value": 1143,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len64_edits4",
            "value": 3930,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len128_edits8",
            "value": 590,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len128_edits8",
            "value": 3372,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len128_edits8",
            "value": 2152,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len128_edits8",
            "value": 2155,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len128_edits8",
            "value": 13288,
            "range": "± 687",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits8",
            "value": 13084,
            "range": "± 93",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits8",
            "value": 8209,
            "range": "± 72",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits8",
            "value": 8221,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits8",
            "value": 203499,
            "range": "± 1909",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits32",
            "value": 13035,
            "range": "± 84",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits32",
            "value": 11325,
            "range": "± 80",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits32",
            "value": 8233,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits32",
            "value": 202309,
            "range": "± 1197",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/dense",
            "value": 1507,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/dense",
            "value": 1077,
            "range": "± 178",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/dense",
            "value": 2276,
            "range": "± 143",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/dense",
            "value": 3174,
            "range": "± 331",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/dense",
            "value": 6086,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/dense",
            "value": 6290,
            "range": "± 76",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/dense",
            "value": 10083,
            "range": "± 74",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/dense",
            "value": 8598,
            "range": "± 581",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/sparse",
            "value": 1513,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/sparse",
            "value": 1078,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/sparse",
            "value": 2285,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/sparse",
            "value": 3173,
            "range": "± 52",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/sparse",
            "value": 1415,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/sparse",
            "value": 1663,
            "range": "± 128",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/sparse",
            "value": 12816,
            "range": "± 73",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/sparse",
            "value": 11704,
            "range": "± 62",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/dense",
            "value": 456,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/dense",
            "value": 626,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/dense",
            "value": 2401,
            "range": "± 174",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/sparse",
            "value": 460,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/sparse",
            "value": 628,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/sparse",
            "value": 1080,
            "range": "± 195",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "acannix@proton.me",
            "name": "mightsleep",
            "username": "mightsleep"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8432555f34fa0862ee0c6ababcce58aa572b466b",
          "message": "Merge pull request #21 from mightsleep/update_flake_lock_action\n\nflake.lock: weekly update",
          "timestamp": "2026-11-13T16:48:24+01:00",
          "tree_id": "d3913d5ca89089e324aadf94174ee7fe6691f363",
          "url": "https://github.com/mightsleep/hakmem/commit/8432555f34fa0862ee0c6ababcce58aa572b466b"
        },
        "date": 1794585386934,
        "tool": "cargo",
        "benches": [
          {
            "name": "compact64/target/dense",
            "value": 1400,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/dense",
            "value": 7560,
            "range": "± 79",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/dense",
            "value": 19179,
            "range": "± 1856",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/target/sparse",
            "value": 1400,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/sparse",
            "value": 7567,
            "range": "± 60",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/sparse",
            "value": 4991,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/dense",
            "value": 1401,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/dense",
            "value": 10250,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/dense",
            "value": 20003,
            "range": "± 2299",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/sparse",
            "value": 1400,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/sparse",
            "value": 10241,
            "range": "± 74",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/sparse",
            "value": 6426,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/hakmem",
            "value": 593,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/broadword::select1_raw",
            "value": 1093,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m16_n64",
            "value": 228,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m16_n64",
            "value": 336,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m16_n64",
            "value": 1081,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m16_n64",
            "value": 1632,
            "range": "± 49",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m16_n64",
            "value": 1107,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m16_n64",
            "value": 960,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m16_n64",
            "value": 1158,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m32_n256",
            "value": 864,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m32_n256",
            "value": 1177,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m32_n256",
            "value": 3888,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m32_n256",
            "value": 5768,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m32_n256",
            "value": 24419,
            "range": "± 185",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m32_n256",
            "value": 9374,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m32_n256",
            "value": 9176,
            "range": "± 323",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n256",
            "value": 883,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n256",
            "value": 1219,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n256",
            "value": 4128,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n256",
            "value": 6125,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n256",
            "value": 26759,
            "range": "± 268",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n256",
            "value": 10435,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n256",
            "value": 18326,
            "range": "± 102",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n1024",
            "value": 3406,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n1024",
            "value": 4539,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n1024",
            "value": 14921,
            "range": "± 76",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n1024",
            "value": 21933,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n1024",
            "value": 316903,
            "range": "± 2182",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n1024",
            "value": 294706,
            "range": "± 992",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n1024",
            "value": 72214,
            "range": "± 654",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m128_n1024",
            "value": 4843,
            "range": "± 171",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m128_n1024",
            "value": 15367,
            "range": "± 75",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m128_n1024",
            "value": 22661,
            "range": "± 64",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m128_n1024",
            "value": 332901,
            "range": "± 1643",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m128_n1024",
            "value": 301908,
            "range": "± 2190",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m128_n1024",
            "value": 143972,
            "range": "± 2817",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m256_n1024",
            "value": 16272,
            "range": "± 53",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m256_n1024",
            "value": 23993,
            "range": "± 124",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m256_n1024",
            "value": 363311,
            "range": "± 16413",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m256_n1024",
            "value": 356320,
            "range": "± 1334",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m256_n1024",
            "value": 288967,
            "range": "± 3929",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m512_n1024",
            "value": 26548,
            "range": "± 918",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m512_n1024",
            "value": 441364,
            "range": "± 12110",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m512_n1024",
            "value": 435974,
            "range": "± 5550",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m512_n1024",
            "value": 575901,
            "range": "± 14782",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u64/len64_edits4",
            "value": 246,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len64_edits4",
            "value": 388,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len64_edits4",
            "value": 2151,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len64_edits4",
            "value": 1293,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len64_edits4",
            "value": 1294,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len64_edits4",
            "value": 4536,
            "range": "± 190",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len128_edits8",
            "value": 732,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len128_edits8",
            "value": 4122,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len128_edits8",
            "value": 2387,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len128_edits8",
            "value": 2389,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len128_edits8",
            "value": 17981,
            "range": "± 83",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits8",
            "value": 15672,
            "range": "± 169",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits8",
            "value": 8961,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits8",
            "value": 8962,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits8",
            "value": 289489,
            "range": "± 2050",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits32",
            "value": 15799,
            "range": "± 162",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits32",
            "value": 15176,
            "range": "± 381",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits32",
            "value": 8963,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits32",
            "value": 289360,
            "range": "± 1010",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/dense",
            "value": 1914,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/dense",
            "value": 1624,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/dense",
            "value": 2861,
            "range": "± 193",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/dense",
            "value": 4237,
            "range": "± 46",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/dense",
            "value": 7628,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/dense",
            "value": 8204,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/dense",
            "value": 13099,
            "range": "± 53",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/dense",
            "value": 11664,
            "range": "± 49",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/sparse",
            "value": 1914,
            "range": "± 70",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/sparse",
            "value": 1618,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/sparse",
            "value": 2860,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/sparse",
            "value": 4235,
            "range": "± 46",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/sparse",
            "value": 2254,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/sparse",
            "value": 3479,
            "range": "± 72",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/sparse",
            "value": 17104,
            "range": "± 114",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/sparse",
            "value": 16806,
            "range": "± 114",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/dense",
            "value": 592,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/dense",
            "value": 1169,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/dense",
            "value": 3103,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/sparse",
            "value": 593,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/sparse",
            "value": 1170,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/sparse",
            "value": 2101,
            "range": "± 23",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "acannix@proton.me",
            "name": "mightsleep",
            "username": "mightsleep"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8492220bba2010918b4962c677662f9393d9304e",
          "message": "Merge pull request #20 from mightsleep/dependabot/cargo/sucds-0.11.0\n\nbuild(deps): bump sucds from 0.10.0 to 0.11.0",
          "timestamp": "2026-11-13T16:48:53+01:00",
          "tree_id": "9f995e81555330db31e5dc79bb7725a08f718eba",
          "url": "https://github.com/mightsleep/hakmem/commit/8492220bba2010918b4962c677662f9393d9304e"
        },
        "date": 1794585504334,
        "tool": "cargo",
        "benches": [
          {
            "name": "compact64/target/dense",
            "value": 1075,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/dense",
            "value": 6926,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/dense",
            "value": 26901,
            "range": "± 627",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/target/sparse",
            "value": 1076,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/sparse",
            "value": 6907,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/sparse",
            "value": 4305,
            "range": "± 56",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/dense",
            "value": 1074,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/dense",
            "value": 7961,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/dense",
            "value": 22923,
            "range": "± 291",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/sparse",
            "value": 1075,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/sparse",
            "value": 7984,
            "range": "± 53",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/sparse",
            "value": 3999,
            "range": "± 110",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/hakmem",
            "value": 803,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/broadword::select1_raw",
            "value": 3548,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m16_n64",
            "value": 199,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m16_n64",
            "value": 291,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m16_n64",
            "value": 905,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m16_n64",
            "value": 1223,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m16_n64",
            "value": 1002,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m16_n64",
            "value": 830,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m16_n64",
            "value": 1073,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m32_n256",
            "value": 769,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m32_n256",
            "value": 1062,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m32_n256",
            "value": 3348,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m32_n256",
            "value": 4531,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m32_n256",
            "value": 22913,
            "range": "± 123",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m32_n256",
            "value": 7838,
            "range": "± 162",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m32_n256",
            "value": 7500,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n256",
            "value": 780,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n256",
            "value": 1094,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n256",
            "value": 3574,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n256",
            "value": 4756,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n256",
            "value": 25346,
            "range": "± 170",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n256",
            "value": 8665,
            "range": "± 114",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n256",
            "value": 14957,
            "range": "± 85",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n1024",
            "value": 3034,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n1024",
            "value": 4122,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n1024",
            "value": 12837,
            "range": "± 55",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n1024",
            "value": 17323,
            "range": "± 74",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n1024",
            "value": 302665,
            "range": "± 1673",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n1024",
            "value": 295579,
            "range": "± 1744",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n1024",
            "value": 57784,
            "range": "± 396",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m128_n1024",
            "value": 4204,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m128_n1024",
            "value": 13307,
            "range": "± 69",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m128_n1024",
            "value": 17892,
            "range": "± 123",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m128_n1024",
            "value": 324059,
            "range": "± 3210",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m128_n1024",
            "value": 320294,
            "range": "± 1868",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m128_n1024",
            "value": 115698,
            "range": "± 733",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m256_n1024",
            "value": 14078,
            "range": "± 96",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m256_n1024",
            "value": 18747,
            "range": "± 158",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m256_n1024",
            "value": 362002,
            "range": "± 2365",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m256_n1024",
            "value": 350840,
            "range": "± 3454",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m256_n1024",
            "value": 231798,
            "range": "± 1560",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m512_n1024",
            "value": 20577,
            "range": "± 167",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m512_n1024",
            "value": 431673,
            "range": "± 11405",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m512_n1024",
            "value": 420904,
            "range": "± 8083",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m512_n1024",
            "value": 461560,
            "range": "± 11344",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u64/len64_edits4",
            "value": 212,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len64_edits4",
            "value": 337,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len64_edits4",
            "value": 1588,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len64_edits4",
            "value": 965,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len64_edits4",
            "value": 965,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len64_edits4",
            "value": 4212,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len128_edits8",
            "value": 656,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len128_edits8",
            "value": 3152,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len128_edits8",
            "value": 1728,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len128_edits8",
            "value": 1725,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len128_edits8",
            "value": 15484,
            "range": "± 116",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits8",
            "value": 12132,
            "range": "± 134",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits8",
            "value": 6245,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits8",
            "value": 6249,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits8",
            "value": 231547,
            "range": "± 879",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits32",
            "value": 12123,
            "range": "± 138",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits32",
            "value": 12669,
            "range": "± 484",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits32",
            "value": 6251,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits32",
            "value": 231306,
            "range": "± 378",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/dense",
            "value": 1460,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/dense",
            "value": 893,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/dense",
            "value": 2679,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/dense",
            "value": 3466,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/dense",
            "value": 6284,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/dense",
            "value": 6946,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/dense",
            "value": 10063,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/dense",
            "value": 9447,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/sparse",
            "value": 1461,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/sparse",
            "value": 895,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/sparse",
            "value": 2679,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/sparse",
            "value": 3467,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/sparse",
            "value": 2424,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/sparse",
            "value": 2263,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/sparse",
            "value": 16747,
            "range": "± 691",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/sparse",
            "value": 13736,
            "range": "± 165",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/dense",
            "value": 796,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/dense",
            "value": 2969,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/dense",
            "value": 2631,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/sparse",
            "value": 796,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/sparse",
            "value": 2970,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/sparse",
            "value": 2227,
            "range": "± 4",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "mightsleep",
            "username": "mightsleep",
            "email": "acannix@proton.me"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "8492220bba2010918b4962c677662f9393d9304e",
          "message": "Merge pull request #20 from mightsleep/dependabot/cargo/sucds-0.11.0\n\nbuild(deps): bump sucds from 0.10.0 to 0.11.0",
          "timestamp": "2026-11-13T15:48:53Z",
          "url": "https://github.com/mightsleep/hakmem/commit/8492220bba2010918b4962c677662f9393d9304e"
        },
        "date": 1794833627086,
        "tool": "cargo",
        "benches": [
          {
            "name": "compact64/target/dense",
            "value": 1401,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/dense",
            "value": 7573,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/dense",
            "value": 19166,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/target/sparse",
            "value": 1400,
            "range": "± 70",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/sparse",
            "value": 7554,
            "range": "± 79",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/sparse",
            "value": 4990,
            "range": "± 158",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/dense",
            "value": 1400,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/dense",
            "value": 10219,
            "range": "± 76",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/dense",
            "value": 18640,
            "range": "± 1470",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/sparse",
            "value": 1401,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/sparse",
            "value": 10215,
            "range": "± 85",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/sparse",
            "value": 4773,
            "range": "± 200",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/hakmem",
            "value": 590,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/broadword::select1_raw",
            "value": 1095,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m16_n64",
            "value": 227,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m16_n64",
            "value": 333,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m16_n64",
            "value": 1084,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m16_n64",
            "value": 1634,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m16_n64",
            "value": 1118,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m16_n64",
            "value": 958,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m16_n64",
            "value": 1153,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m32_n256",
            "value": 864,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m32_n256",
            "value": 1179,
            "range": "± 46",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m32_n256",
            "value": 3894,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m32_n256",
            "value": 5781,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m32_n256",
            "value": 24113,
            "range": "± 86",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m32_n256",
            "value": 9354,
            "range": "± 93",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m32_n256",
            "value": 9186,
            "range": "± 636",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n256",
            "value": 883,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n256",
            "value": 1211,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n256",
            "value": 4127,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n256",
            "value": 6121,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n256",
            "value": 26983,
            "range": "± 257",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n256",
            "value": 10414,
            "range": "± 356",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n256",
            "value": 18303,
            "range": "± 430",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n1024",
            "value": 3395,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n1024",
            "value": 4504,
            "range": "± 109",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n1024",
            "value": 14922,
            "range": "± 485",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n1024",
            "value": 21921,
            "range": "± 511",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n1024",
            "value": 311584,
            "range": "± 2600",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n1024",
            "value": 299614,
            "range": "± 6037",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n1024",
            "value": 72063,
            "range": "± 646",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m128_n1024",
            "value": 4579,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m128_n1024",
            "value": 15300,
            "range": "± 177",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m128_n1024",
            "value": 22655,
            "range": "± 59",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m128_n1024",
            "value": 329021,
            "range": "± 696",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m128_n1024",
            "value": 304170,
            "range": "± 7642",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m128_n1024",
            "value": 144182,
            "range": "± 10062",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m256_n1024",
            "value": 16304,
            "range": "± 277",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m256_n1024",
            "value": 24031,
            "range": "± 127",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m256_n1024",
            "value": 375557,
            "range": "± 15273",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m256_n1024",
            "value": 348322,
            "range": "± 897",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m256_n1024",
            "value": 287957,
            "range": "± 1330",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m512_n1024",
            "value": 26537,
            "range": "± 194",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m512_n1024",
            "value": 437945,
            "range": "± 13313",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m512_n1024",
            "value": 422506,
            "range": "± 12112",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m512_n1024",
            "value": 575474,
            "range": "± 17821",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u64/len64_edits4",
            "value": 246,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len64_edits4",
            "value": 386,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len64_edits4",
            "value": 2154,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len64_edits4",
            "value": 1293,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len64_edits4",
            "value": 1293,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len64_edits4",
            "value": 4533,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len128_edits8",
            "value": 730,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len128_edits8",
            "value": 4119,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len128_edits8",
            "value": 2388,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len128_edits8",
            "value": 2389,
            "range": "± 113",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len128_edits8",
            "value": 18010,
            "range": "± 1440",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits8",
            "value": 15921,
            "range": "± 405",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits8",
            "value": 8957,
            "range": "± 160",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits8",
            "value": 8956,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits8",
            "value": 288950,
            "range": "± 1377",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits32",
            "value": 15852,
            "range": "± 163",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits32",
            "value": 15175,
            "range": "± 60",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits32",
            "value": 8958,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits32",
            "value": 288879,
            "range": "± 1381",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/dense",
            "value": 1912,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/dense",
            "value": 1638,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/dense",
            "value": 2849,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/dense",
            "value": 5069,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/dense",
            "value": 7642,
            "range": "± 262",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/dense",
            "value": 8176,
            "range": "± 164",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/dense",
            "value": 12653,
            "range": "± 93",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/dense",
            "value": 11627,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/sparse",
            "value": 1911,
            "range": "± 79",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/sparse",
            "value": 1641,
            "range": "± 120",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/sparse",
            "value": 2843,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/sparse",
            "value": 5066,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/sparse",
            "value": 2192,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/sparse",
            "value": 2667,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/sparse",
            "value": 16756,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/sparse",
            "value": 16791,
            "range": "± 1449",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/dense",
            "value": 590,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/dense",
            "value": 1172,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/dense",
            "value": 3103,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/sparse",
            "value": 590,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/sparse",
            "value": 1172,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/sparse",
            "value": 2099,
            "range": "± 11",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "mightsleep",
            "username": "mightsleep",
            "email": "acannix@proton.me"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "8492220bba2010918b4962c677662f9393d9304e",
          "message": "Merge pull request #20 from mightsleep/dependabot/cargo/sucds-0.11.0\n\nbuild(deps): bump sucds from 0.10.0 to 0.11.0",
          "timestamp": "2026-11-13T15:48:53Z",
          "url": "https://github.com/mightsleep/hakmem/commit/8492220bba2010918b4962c677662f9393d9304e"
        },
        "date": 1795445273400,
        "tool": "cargo",
        "benches": [
          {
            "name": "compact64/target/dense",
            "value": 1401,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/dense",
            "value": 7565,
            "range": "± 115",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/dense",
            "value": 19170,
            "range": "± 531",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/target/sparse",
            "value": 1401,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/sparse",
            "value": 7567,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/sparse",
            "value": 4991,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/dense",
            "value": 1401,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/dense",
            "value": 10264,
            "range": "± 601",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/dense",
            "value": 18717,
            "range": "± 613",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/sparse",
            "value": 1401,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/sparse",
            "value": 10252,
            "range": "± 82",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/sparse",
            "value": 4776,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/hakmem",
            "value": 590,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/broadword::select1_raw",
            "value": 1095,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m16_n64",
            "value": 229,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m16_n64",
            "value": 329,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m16_n64",
            "value": 1078,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m16_n64",
            "value": 1632,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m16_n64",
            "value": 1121,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m16_n64",
            "value": 957,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m16_n64",
            "value": 1155,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m32_n256",
            "value": 865,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m32_n256",
            "value": 1177,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m32_n256",
            "value": 3895,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m32_n256",
            "value": 5781,
            "range": "± 114",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m32_n256",
            "value": 24633,
            "range": "± 371",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m32_n256",
            "value": 9358,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m32_n256",
            "value": 9189,
            "range": "± 387",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n256",
            "value": 883,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n256",
            "value": 1209,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n256",
            "value": 4123,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n256",
            "value": 6123,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n256",
            "value": 26840,
            "range": "± 213",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n256",
            "value": 10416,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n256",
            "value": 18312,
            "range": "± 314",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n1024",
            "value": 3396,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n1024",
            "value": 4515,
            "range": "± 382",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n1024",
            "value": 14908,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n1024",
            "value": 21927,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n1024",
            "value": 310590,
            "range": "± 4289",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n1024",
            "value": 291849,
            "range": "± 2164",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n1024",
            "value": 72161,
            "range": "± 276",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m128_n1024",
            "value": 4588,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m128_n1024",
            "value": 15317,
            "range": "± 77",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m128_n1024",
            "value": 22649,
            "range": "± 52",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m128_n1024",
            "value": 330773,
            "range": "± 2056",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m128_n1024",
            "value": 302941,
            "range": "± 11584",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m128_n1024",
            "value": 143991,
            "range": "± 1047",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m256_n1024",
            "value": 16292,
            "range": "± 94",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m256_n1024",
            "value": 24067,
            "range": "± 142",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m256_n1024",
            "value": 370069,
            "range": "± 2174",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m256_n1024",
            "value": 351469,
            "range": "± 1747",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m256_n1024",
            "value": 287634,
            "range": "± 3822",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m512_n1024",
            "value": 26472,
            "range": "± 164",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m512_n1024",
            "value": 436291,
            "range": "± 8782",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m512_n1024",
            "value": 411452,
            "range": "± 4179",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m512_n1024",
            "value": 575616,
            "range": "± 14517",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u64/len64_edits4",
            "value": 246,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len64_edits4",
            "value": 383,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len64_edits4",
            "value": 2151,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len64_edits4",
            "value": 1293,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len64_edits4",
            "value": 1294,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len64_edits4",
            "value": 4534,
            "range": "± 212",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len128_edits8",
            "value": 726,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len128_edits8",
            "value": 4120,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len128_edits8",
            "value": 2389,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len128_edits8",
            "value": 2389,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len128_edits8",
            "value": 17987,
            "range": "± 229",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits8",
            "value": 15829,
            "range": "± 153",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits8",
            "value": 8960,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits8",
            "value": 8962,
            "range": "± 119",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits8",
            "value": 289318,
            "range": "± 2179",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits32",
            "value": 15821,
            "range": "± 149",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits32",
            "value": 15186,
            "range": "± 70",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits32",
            "value": 8960,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits32",
            "value": 289192,
            "range": "± 905",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/dense",
            "value": 1914,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/dense",
            "value": 1640,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/dense",
            "value": 2853,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/dense",
            "value": 5070,
            "range": "± 51",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/dense",
            "value": 7627,
            "range": "± 59",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/dense",
            "value": 8182,
            "range": "± 66",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/dense",
            "value": 12649,
            "range": "± 62",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/dense",
            "value": 11600,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/sparse",
            "value": 1913,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/sparse",
            "value": 1642,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/sparse",
            "value": 2848,
            "range": "± 56",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/sparse",
            "value": 5076,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/sparse",
            "value": 2195,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/sparse",
            "value": 2669,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/sparse",
            "value": 16781,
            "range": "± 297",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/sparse",
            "value": 16900,
            "range": "± 65",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/dense",
            "value": 590,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/dense",
            "value": 1171,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/dense",
            "value": 3102,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/sparse",
            "value": 590,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/sparse",
            "value": 1172,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/sparse",
            "value": 2097,
            "range": "± 8",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "acannix@proton.me",
            "name": "mightsleep",
            "username": "mightsleep"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2e6094a4a11ca7991458de1bf3114c2db93230e8",
          "message": "Merge pull request #22 from mightsleep/dependabot/cargo/sux-0.15.4\n\nbuild(deps): bump sux from 0.15.3 to 0.15.4",
          "timestamp": "2026-11-23T22:23:05+01:00",
          "tree_id": "be6a64f34522288e5597ea4ab4303332f11e4344",
          "url": "https://github.com/mightsleep/hakmem/commit/2e6094a4a11ca7991458de1bf3114c2db93230e8"
        },
        "date": 1795469588492,
        "tool": "cargo",
        "benches": [
          {
            "name": "compact64/target/dense",
            "value": 1400,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/dense",
            "value": 7569,
            "range": "± 52",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/dense",
            "value": 19165,
            "range": "± 90",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/target/sparse",
            "value": 1401,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/sparse",
            "value": 7573,
            "range": "± 102",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/sparse",
            "value": 4991,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/dense",
            "value": 1400,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/dense",
            "value": 10251,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/dense",
            "value": 20019,
            "range": "± 458",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/sparse",
            "value": 1401,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/sparse",
            "value": 10218,
            "range": "± 85",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/sparse",
            "value": 6425,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/hakmem",
            "value": 589,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/broadword::select1_raw",
            "value": 1095,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m16_n64",
            "value": 227,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m16_n64",
            "value": 327,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m16_n64",
            "value": 1079,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m16_n64",
            "value": 1631,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m16_n64",
            "value": 1117,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m16_n64",
            "value": 956,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m16_n64",
            "value": 1154,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m32_n256",
            "value": 863,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m32_n256",
            "value": 1179,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m32_n256",
            "value": 3887,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m32_n256",
            "value": 5778,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m32_n256",
            "value": 25114,
            "range": "± 422",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m32_n256",
            "value": 9360,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m32_n256",
            "value": 9177,
            "range": "± 53",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n256",
            "value": 887,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n256",
            "value": 1212,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n256",
            "value": 4123,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n256",
            "value": 6117,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n256",
            "value": 28381,
            "range": "± 313",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n256",
            "value": 10417,
            "range": "± 181",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n256",
            "value": 18296,
            "range": "± 136",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n1024",
            "value": 3400,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n1024",
            "value": 4514,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n1024",
            "value": 14888,
            "range": "± 132",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n1024",
            "value": 21900,
            "range": "± 89",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n1024",
            "value": 308625,
            "range": "± 1119",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n1024",
            "value": 299106,
            "range": "± 1998",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n1024",
            "value": 72014,
            "range": "± 388",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m128_n1024",
            "value": 4585,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m128_n1024",
            "value": 15338,
            "range": "± 78",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m128_n1024",
            "value": 22641,
            "range": "± 307",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m128_n1024",
            "value": 334761,
            "range": "± 6463",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m128_n1024",
            "value": 332458,
            "range": "± 1784",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m128_n1024",
            "value": 144057,
            "range": "± 1214",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m256_n1024",
            "value": 16316,
            "range": "± 86",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m256_n1024",
            "value": 24047,
            "range": "± 674",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m256_n1024",
            "value": 365172,
            "range": "± 8683",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m256_n1024",
            "value": 344527,
            "range": "± 9176",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m256_n1024",
            "value": 287799,
            "range": "± 1364",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m512_n1024",
            "value": 26533,
            "range": "± 329",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m512_n1024",
            "value": 436320,
            "range": "± 3655",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m512_n1024",
            "value": 422174,
            "range": "± 4422",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m512_n1024",
            "value": 575477,
            "range": "± 16014",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u64/len64_edits4",
            "value": 246,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len64_edits4",
            "value": 383,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len64_edits4",
            "value": 2153,
            "range": "± 77",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len64_edits4",
            "value": 1294,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len64_edits4",
            "value": 1294,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len64_edits4",
            "value": 4533,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len128_edits8",
            "value": 729,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len128_edits8",
            "value": 4105,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len128_edits8",
            "value": 2389,
            "range": "± 65",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len128_edits8",
            "value": 2389,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len128_edits8",
            "value": 17986,
            "range": "± 135",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits8",
            "value": 15807,
            "range": "± 145",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits8",
            "value": 8961,
            "range": "± 169",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits8",
            "value": 8960,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits8",
            "value": 289158,
            "range": "± 791",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits32",
            "value": 15693,
            "range": "± 137",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits32",
            "value": 15176,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits32",
            "value": 8960,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits32",
            "value": 289041,
            "range": "± 3172",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/dense",
            "value": 1912,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/dense",
            "value": 1637,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/dense",
            "value": 2852,
            "range": "± 107",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/dense",
            "value": 5060,
            "range": "± 73",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/dense",
            "value": 7620,
            "range": "± 55",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/dense",
            "value": 8158,
            "range": "± 87",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/dense",
            "value": 12776,
            "range": "± 65",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/dense",
            "value": 11585,
            "range": "± 72",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/sparse",
            "value": 1911,
            "range": "± 66",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/sparse",
            "value": 1640,
            "range": "± 58",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/sparse",
            "value": 2852,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/sparse",
            "value": 5059,
            "range": "± 74",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/sparse",
            "value": 2200,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/sparse",
            "value": 2667,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/sparse",
            "value": 16772,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/sparse",
            "value": 16770,
            "range": "± 89",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/dense",
            "value": 590,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/dense",
            "value": 1171,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/dense",
            "value": 3101,
            "range": "± 186",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/sparse",
            "value": 589,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/sparse",
            "value": 1171,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/sparse",
            "value": 2096,
            "range": "± 37",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "mightsleep",
            "username": "mightsleep",
            "email": "acannix@proton.me"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "834bbf4a74ae056954a0387b7f3e72ab272bc67b",
          "message": "Merge pull request #25 from mightsleep/update_flake_lock_action\n\nflake.lock: weekly update",
          "timestamp": "2026-12-01T21:41:30Z",
          "url": "https://github.com/mightsleep/hakmem/commit/834bbf4a74ae056954a0387b7f3e72ab272bc67b"
        },
        "date": 1796657464328,
        "tool": "cargo",
        "benches": [
          {
            "name": "compact64/target/dense",
            "value": 1212,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/dense",
            "value": 7000,
            "range": "± 93",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/dense",
            "value": 27256,
            "range": "± 449",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/target/sparse",
            "value": 1210,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/sparse",
            "value": 6973,
            "range": "± 61",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/sparse",
            "value": 4339,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/dense",
            "value": 1203,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/dense",
            "value": 7895,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/dense",
            "value": 25213,
            "range": "± 898",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/sparse",
            "value": 1203,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/sparse",
            "value": 7897,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/sparse",
            "value": 5049,
            "range": "± 89",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/hakmem",
            "value": 796,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/broadword::select1_raw",
            "value": 3535,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m16_n64",
            "value": 191,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m16_n64",
            "value": 290,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m16_n64",
            "value": 901,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m16_n64",
            "value": 1224,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m16_n64",
            "value": 1009,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m16_n64",
            "value": 812,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m16_n64",
            "value": 1062,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m32_n256",
            "value": 760,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m32_n256",
            "value": 1059,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m32_n256",
            "value": 3351,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m32_n256",
            "value": 4511,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m32_n256",
            "value": 22708,
            "range": "± 90",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m32_n256",
            "value": 7762,
            "range": "± 141",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m32_n256",
            "value": 7628,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n256",
            "value": 784,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n256",
            "value": 1104,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n256",
            "value": 3603,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n256",
            "value": 4797,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n256",
            "value": 25212,
            "range": "± 169",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n256",
            "value": 8669,
            "range": "± 218",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n256",
            "value": 14953,
            "range": "± 60",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n1024",
            "value": 3042,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n1024",
            "value": 4133,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n1024",
            "value": 12848,
            "range": "± 69",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n1024",
            "value": 17397,
            "range": "± 60",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n1024",
            "value": 303136,
            "range": "± 1599",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n1024",
            "value": 297260,
            "range": "± 1404",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n1024",
            "value": 57852,
            "range": "± 352",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m128_n1024",
            "value": 4196,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m128_n1024",
            "value": 13274,
            "range": "± 65",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m128_n1024",
            "value": 17911,
            "range": "± 76",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m128_n1024",
            "value": 321813,
            "range": "± 1266",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m128_n1024",
            "value": 315952,
            "range": "± 1705",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m128_n1024",
            "value": 115603,
            "range": "± 625",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m256_n1024",
            "value": 14113,
            "range": "± 90",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m256_n1024",
            "value": 18837,
            "range": "± 127",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m256_n1024",
            "value": 357300,
            "range": "± 2398",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m256_n1024",
            "value": 350920,
            "range": "± 2214",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m256_n1024",
            "value": 231335,
            "range": "± 1357",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m512_n1024",
            "value": 20595,
            "range": "± 235",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m512_n1024",
            "value": 433654,
            "range": "± 12374",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m512_n1024",
            "value": 423443,
            "range": "± 9893",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m512_n1024",
            "value": 460077,
            "range": "± 9751",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u64/len64_edits4",
            "value": 211,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len64_edits4",
            "value": 336,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len64_edits4",
            "value": 1588,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len64_edits4",
            "value": 959,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len64_edits4",
            "value": 961,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len64_edits4",
            "value": 4217,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len128_edits8",
            "value": 656,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len128_edits8",
            "value": 3167,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len128_edits8",
            "value": 1715,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len128_edits8",
            "value": 1716,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len128_edits8",
            "value": 15544,
            "range": "± 81",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits8",
            "value": 12198,
            "range": "± 159",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits8",
            "value": 6289,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits8",
            "value": 6279,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits8",
            "value": 232927,
            "range": "± 1157",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits32",
            "value": 12196,
            "range": "± 155",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits32",
            "value": 12459,
            "range": "± 108",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits32",
            "value": 6302,
            "range": "± 51",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits32",
            "value": 233274,
            "range": "± 1091",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/dense",
            "value": 1464,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/dense",
            "value": 879,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/dense",
            "value": 2691,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/dense",
            "value": 3623,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/dense",
            "value": 6336,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/dense",
            "value": 6937,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/dense",
            "value": 10095,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/dense",
            "value": 9457,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/sparse",
            "value": 1467,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/sparse",
            "value": 892,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/sparse",
            "value": 2692,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/sparse",
            "value": 3645,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/sparse",
            "value": 2089,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/sparse",
            "value": 2240,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/sparse",
            "value": 16080,
            "range": "± 645",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/sparse",
            "value": 13746,
            "range": "± 71",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/dense",
            "value": 798,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/dense",
            "value": 2979,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/dense",
            "value": 2638,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/sparse",
            "value": 799,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/sparse",
            "value": 2979,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/sparse",
            "value": 2235,
            "range": "± 6",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "acannix@proton.me",
            "name": "mightsleep",
            "username": "mightsleep"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "031ccac9fbf9e70408f56883d24ace3e1e7f991c",
          "message": "Merge pull request #28 from mightsleep/fugue\n\n0.3.0: A Fugue in Sixty-Four Lanes",
          "timestamp": "2026-12-08T22:49:26+01:00",
          "tree_id": "0e703d286fe678f0d495c4a66a4bbed4a6055aaa",
          "url": "https://github.com/mightsleep/hakmem/commit/031ccac9fbf9e70408f56883d24ace3e1e7f991c"
        },
        "date": 1796767032560,
        "tool": "cargo",
        "benches": [
          {
            "name": "compact64/target/dense",
            "value": 1401,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/dense",
            "value": 7574,
            "range": "± 78",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/dense",
            "value": 19164,
            "range": "± 58",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/target/sparse",
            "value": 1400,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/sparse",
            "value": 7565,
            "range": "± 219",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/sparse",
            "value": 4992,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/dense",
            "value": 1401,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/dense",
            "value": 10219,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/dense",
            "value": 19971,
            "range": "± 344",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/sparse",
            "value": 1402,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/sparse",
            "value": 10220,
            "range": "± 96",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/sparse",
            "value": 6435,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/hakmem",
            "value": 589,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/broadword::select1_raw",
            "value": 1095,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m16_n64",
            "value": 227,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m16_n64",
            "value": 328,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m16_n64",
            "value": 1084,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m16_n64",
            "value": 1643,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m16_n64",
            "value": 1123,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m16_n64",
            "value": 966,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m16_n64",
            "value": 1152,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m32_n256",
            "value": 865,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m32_n256",
            "value": 1177,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m32_n256",
            "value": 3895,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m32_n256",
            "value": 5786,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m32_n256",
            "value": 23920,
            "range": "± 136",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m32_n256",
            "value": 9356,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m32_n256",
            "value": 9197,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n256",
            "value": 882,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n256",
            "value": 1208,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n256",
            "value": 4145,
            "range": "± 108",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n256",
            "value": 6135,
            "range": "± 87",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n256",
            "value": 27863,
            "range": "± 309",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n256",
            "value": 10418,
            "range": "± 66",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n256",
            "value": 18332,
            "range": "± 239",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n1024",
            "value": 3394,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n1024",
            "value": 4499,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n1024",
            "value": 14934,
            "range": "± 85",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n1024",
            "value": 21924,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n1024",
            "value": 327395,
            "range": "± 843",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n1024",
            "value": 304418,
            "range": "± 752",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n1024",
            "value": 72137,
            "range": "± 393",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m128_n1024",
            "value": 4623,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m128_n1024",
            "value": 15368,
            "range": "± 55",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m128_n1024",
            "value": 22639,
            "range": "± 61",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m128_n1024",
            "value": 329713,
            "range": "± 6374",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m128_n1024",
            "value": 320334,
            "range": "± 11374",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m128_n1024",
            "value": 144349,
            "range": "± 1275",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m256_n1024",
            "value": 16298,
            "range": "± 89",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m256_n1024",
            "value": 24067,
            "range": "± 120",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m256_n1024",
            "value": 386214,
            "range": "± 1572",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m256_n1024",
            "value": 365523,
            "range": "± 25469",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m256_n1024",
            "value": 288246,
            "range": "± 1182",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m512_n1024",
            "value": 26567,
            "range": "± 193",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m512_n1024",
            "value": 462630,
            "range": "± 11023",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m512_n1024",
            "value": 429817,
            "range": "± 7067",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m512_n1024",
            "value": 577684,
            "range": "± 8186",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u64/len64_edits4",
            "value": 247,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len64_edits4",
            "value": 382,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len64_edits4",
            "value": 2154,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len64_edits4",
            "value": 1293,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len64_edits4",
            "value": 1294,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len64_edits4",
            "value": 4530,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len128_edits8",
            "value": 726,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len128_edits8",
            "value": 4141,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len128_edits8",
            "value": 2389,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len128_edits8",
            "value": 2389,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len128_edits8",
            "value": 17980,
            "range": "± 170",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits8",
            "value": 15912,
            "range": "± 1093",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits8",
            "value": 8959,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits8",
            "value": 8963,
            "range": "± 181",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits8",
            "value": 289708,
            "range": "± 3240",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits32",
            "value": 15884,
            "range": "± 158",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits32",
            "value": 15191,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits32",
            "value": 8960,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits32",
            "value": 290021,
            "range": "± 771",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/dense",
            "value": 1912,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/dense",
            "value": 1638,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/dense",
            "value": 2843,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/dense",
            "value": 5064,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/dense",
            "value": 7647,
            "range": "± 79",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/dense",
            "value": 8176,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/dense",
            "value": 12655,
            "range": "± 148",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/dense",
            "value": 11627,
            "range": "± 202",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/sparse",
            "value": 1913,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/sparse",
            "value": 1642,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/sparse",
            "value": 2843,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/sparse",
            "value": 5055,
            "range": "± 72",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/sparse",
            "value": 2187,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/sparse",
            "value": 2669,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/sparse",
            "value": 16797,
            "range": "± 73",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/sparse",
            "value": 16781,
            "range": "± 210",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/dense",
            "value": 590,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/dense",
            "value": 1170,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/dense",
            "value": 3108,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/sparse",
            "value": 590,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/sparse",
            "value": 1170,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/sparse",
            "value": 2116,
            "range": "± 22",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "acannix@proton.me",
            "name": "mightsleep",
            "username": "mightsleep"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "118b77f7b57f40df27d5015c011bd2f65929df14",
          "message": "Merge pull request #30 from mightsleep/stream-bits\n\n0.4.0 opens: Bits over a stream, Words::window, Word has operators",
          "timestamp": "2026-12-10T23:24:38+01:00",
          "tree_id": "7c44bd2e6a00213c8bdb65cf444dda3923ccb289",
          "url": "https://github.com/mightsleep/hakmem/commit/118b77f7b57f40df27d5015c011bd2f65929df14"
        },
        "date": 1796941941860,
        "tool": "cargo",
        "benches": [
          {
            "name": "compact64/target/dense",
            "value": 1401,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/dense",
            "value": 7576,
            "range": "± 80",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/dense",
            "value": 19181,
            "range": "± 500",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/target/sparse",
            "value": 1401,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/sparse",
            "value": 7558,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/sparse",
            "value": 5000,
            "range": "± 62",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/dense",
            "value": 1401,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/dense",
            "value": 10255,
            "range": "± 65",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/dense",
            "value": 20043,
            "range": "± 338",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/sparse",
            "value": 1401,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/sparse",
            "value": 10254,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/sparse",
            "value": 6430,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/hakmem",
            "value": 589,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/broadword::select1_raw",
            "value": 1096,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m16_n64",
            "value": 228,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m16_n64",
            "value": 331,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m16_n64",
            "value": 1086,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m16_n64",
            "value": 1629,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m16_n64",
            "value": 1115,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m16_n64",
            "value": 965,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m16_n64",
            "value": 1153,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m32_n256",
            "value": 865,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m32_n256",
            "value": 1174,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m32_n256",
            "value": 3949,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m32_n256",
            "value": 5775,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m32_n256",
            "value": 24791,
            "range": "± 148",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m32_n256",
            "value": 9355,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m32_n256",
            "value": 9200,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n256",
            "value": 883,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n256",
            "value": 1212,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n256",
            "value": 4203,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n256",
            "value": 6122,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n256",
            "value": 26723,
            "range": "± 108",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n256",
            "value": 10406,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n256",
            "value": 18327,
            "range": "± 69",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n1024",
            "value": 3399,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n1024",
            "value": 4509,
            "range": "± 88",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n1024",
            "value": 14968,
            "range": "± 69",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n1024",
            "value": 21907,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n1024",
            "value": 313064,
            "range": "± 14321",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n1024",
            "value": 289679,
            "range": "± 1035",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n1024",
            "value": 72107,
            "range": "± 450",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m128_n1024",
            "value": 4576,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m128_n1024",
            "value": 15483,
            "range": "± 103",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m128_n1024",
            "value": 22641,
            "range": "± 53",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m128_n1024",
            "value": 326686,
            "range": "± 800",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m128_n1024",
            "value": 308620,
            "range": "± 13718",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m128_n1024",
            "value": 144150,
            "range": "± 3661",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m256_n1024",
            "value": 16511,
            "range": "± 156",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m256_n1024",
            "value": 24056,
            "range": "± 101",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m256_n1024",
            "value": 364007,
            "range": "± 1732",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m256_n1024",
            "value": 346604,
            "range": "± 839",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m256_n1024",
            "value": 288228,
            "range": "± 1954",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m512_n1024",
            "value": 26523,
            "range": "± 234",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m512_n1024",
            "value": 440625,
            "range": "± 4395",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m512_n1024",
            "value": 408901,
            "range": "± 11245",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m512_n1024",
            "value": 576334,
            "range": "± 7015",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u64/len64_edits4",
            "value": 246,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len64_edits4",
            "value": 380,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len64_edits4",
            "value": 2159,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len64_edits4",
            "value": 1293,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len64_edits4",
            "value": 1294,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len64_edits4",
            "value": 4533,
            "range": "± 71",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len128_edits8",
            "value": 726,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len128_edits8",
            "value": 4131,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len128_edits8",
            "value": 2389,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len128_edits8",
            "value": 2390,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len128_edits8",
            "value": 17990,
            "range": "± 1028",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits8",
            "value": 15825,
            "range": "± 138",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits8",
            "value": 8961,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits8",
            "value": 8962,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits8",
            "value": 289563,
            "range": "± 777",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits32",
            "value": 15843,
            "range": "± 270",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits32",
            "value": 15194,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits32",
            "value": 8964,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits32",
            "value": 289564,
            "range": "± 2631",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/dense",
            "value": 1915,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/dense",
            "value": 1638,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/dense",
            "value": 2851,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/dense",
            "value": 4793,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/dense",
            "value": 7640,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/dense",
            "value": 8183,
            "range": "± 60",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/dense",
            "value": 12659,
            "range": "± 64",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/dense",
            "value": 11596,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/sparse",
            "value": 1935,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/sparse",
            "value": 1641,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/sparse",
            "value": 2854,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/sparse",
            "value": 4789,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/sparse",
            "value": 2272,
            "range": "± 90",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/sparse",
            "value": 2669,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/sparse",
            "value": 16810,
            "range": "± 49",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/sparse",
            "value": 16780,
            "range": "± 59",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/dense",
            "value": 590,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/dense",
            "value": 1172,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/dense",
            "value": 3105,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/sparse",
            "value": 590,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/sparse",
            "value": 1171,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/sparse",
            "value": 2095,
            "range": "± 16",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "acannix@proton.me",
            "name": "mightsleep",
            "username": "mightsleep"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d49431bd6301265ebe1b2273417dd3db59ee843b",
          "message": "Merge pull request #32 from mightsleep/aarch64-native\n\ndetect on aarch64 says Native",
          "timestamp": "2026-12-13T16:28:49+01:00",
          "tree_id": "ac2b9bcd488e91cf6ba7a8d760b29074006216a7",
          "url": "https://github.com/mightsleep/hakmem/commit/d49431bd6301265ebe1b2273417dd3db59ee843b"
        },
        "date": 1797176227842,
        "tool": "cargo",
        "benches": [
          {
            "name": "compact64/target/dense",
            "value": 1596,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/dense",
            "value": 9284,
            "range": "± 134",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/dense",
            "value": 40476,
            "range": "± 77",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/target/sparse",
            "value": 1596,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/sparse",
            "value": 9276,
            "range": "± 171",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/sparse",
            "value": 7773,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/dense",
            "value": 1596,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/dense",
            "value": 11651,
            "range": "± 1312",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/dense",
            "value": 37395,
            "range": "± 684",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/sparse",
            "value": 1596,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/sparse",
            "value": 11659,
            "range": "± 249",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/sparse",
            "value": 7192,
            "range": "± 77",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/hakmem",
            "value": 784,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/broadword::select1_raw",
            "value": 3095,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m16_n64",
            "value": 263,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m16_n64",
            "value": 385,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m16_n64",
            "value": 1318,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m16_n64",
            "value": 1713,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m16_n64",
            "value": 1396,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m16_n64",
            "value": 1040,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m16_n64",
            "value": 1400,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m32_n256",
            "value": 986,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m32_n256",
            "value": 1381,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m32_n256",
            "value": 4380,
            "range": "± 84",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m32_n256",
            "value": 6041,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m32_n256",
            "value": 28824,
            "range": "± 215",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m32_n256",
            "value": 13187,
            "range": "± 70",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m32_n256",
            "value": 10461,
            "range": "± 291",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n256",
            "value": 1010,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n256",
            "value": 1424,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n256",
            "value": 5002,
            "range": "± 70",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n256",
            "value": 6358,
            "range": "± 59",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n256",
            "value": 31520,
            "range": "± 702",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n256",
            "value": 14677,
            "range": "± 192",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n256",
            "value": 21047,
            "range": "± 81",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n1024",
            "value": 3872,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n1024",
            "value": 5328,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n1024",
            "value": 15658,
            "range": "± 172",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n1024",
            "value": 22994,
            "range": "± 66",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n1024",
            "value": 385152,
            "range": "± 2281",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n1024",
            "value": 360433,
            "range": "± 12501",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n1024",
            "value": 82226,
            "range": "± 280",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m128_n1024",
            "value": 5440,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m128_n1024",
            "value": 17149,
            "range": "± 637",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m128_n1024",
            "value": 23753,
            "range": "± 90",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m128_n1024",
            "value": 405025,
            "range": "± 15575",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m128_n1024",
            "value": 386445,
            "range": "± 1644",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m128_n1024",
            "value": 164047,
            "range": "± 3980",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m256_n1024",
            "value": 19597,
            "range": "± 240",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m256_n1024",
            "value": 24987,
            "range": "± 160",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m256_n1024",
            "value": 451577,
            "range": "± 16559",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m256_n1024",
            "value": 422664,
            "range": "± 18867",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m256_n1024",
            "value": 327799,
            "range": "± 4119",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m512_n1024",
            "value": 27740,
            "range": "± 436",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m512_n1024",
            "value": 539109,
            "range": "± 19109",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m512_n1024",
            "value": 517119,
            "range": "± 11363",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m512_n1024",
            "value": 656766,
            "range": "± 55661",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u64/len64_edits4",
            "value": 283,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len64_edits4",
            "value": 443,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len64_edits4",
            "value": 2197,
            "range": "± 46",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len64_edits4",
            "value": 1543,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len64_edits4",
            "value": 1544,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len64_edits4",
            "value": 5493,
            "range": "± 368",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len128_edits8",
            "value": 852,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len128_edits8",
            "value": 4321,
            "range": "± 87",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len128_edits8",
            "value": 2808,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len128_edits8",
            "value": 2809,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len128_edits8",
            "value": 21166,
            "range": "± 513",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits8",
            "value": 16542,
            "range": "± 384",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits8",
            "value": 10403,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits8",
            "value": 10403,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits8",
            "value": 329207,
            "range": "± 3763",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits32",
            "value": 16541,
            "range": "± 362",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits32",
            "value": 17969,
            "range": "± 217",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits32",
            "value": 10481,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits32",
            "value": 329319,
            "range": "± 932",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/dense",
            "value": 2353,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/dense",
            "value": 1715,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/dense",
            "value": 3578,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/dense",
            "value": 5825,
            "range": "± 238",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/dense",
            "value": 8674,
            "range": "± 80",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/dense",
            "value": 11358,
            "range": "± 125",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/dense",
            "value": 14034,
            "range": "± 79",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/dense",
            "value": 13489,
            "range": "± 175",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/sparse",
            "value": 2361,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/sparse",
            "value": 1722,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/sparse",
            "value": 3578,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/sparse",
            "value": 5411,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/sparse",
            "value": 3140,
            "range": "± 95",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/sparse",
            "value": 4949,
            "range": "± 133",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/sparse",
            "value": 20719,
            "range": "± 109",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/sparse",
            "value": 20511,
            "range": "± 228",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/dense",
            "value": 817,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/dense",
            "value": 5889,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/dense",
            "value": 4684,
            "range": "± 61",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/sparse",
            "value": 818,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/sparse",
            "value": 5889,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/sparse",
            "value": 2558,
            "range": "± 32",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "acannix@proton.me",
            "name": "mightsleep",
            "username": "mightsleep"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "da31d2b59fb57b2e827cf75ee6e01cb108be224f",
          "message": "Merge pull request #33 from mightsleep/neon-bitmask\n\nthe bitmask of sixty-four lanes on NEON in the vector registers",
          "timestamp": "2026-12-13T17:19:41+01:00",
          "tree_id": "7527dab57cbf12699be5467791ff695588ef2e15",
          "url": "https://github.com/mightsleep/hakmem/commit/da31d2b59fb57b2e827cf75ee6e01cb108be224f"
        },
        "date": 1797179235820,
        "tool": "cargo",
        "benches": [
          {
            "name": "compact64/target/dense",
            "value": 1453,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/dense",
            "value": 6677,
            "range": "± 153",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/dense",
            "value": 21280,
            "range": "± 968",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/target/sparse",
            "value": 1490,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/sparse",
            "value": 6885,
            "range": "± 66",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/sparse",
            "value": 4025,
            "range": "± 49",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/dense",
            "value": 1462,
            "range": "± 114",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/dense",
            "value": 9535,
            "range": "± 431",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/dense",
            "value": 20092,
            "range": "± 157",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/sparse",
            "value": 1484,
            "range": "± 72",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/sparse",
            "value": 9669,
            "range": "± 1317",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/sparse",
            "value": 3873,
            "range": "± 202",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/hakmem",
            "value": 460,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/broadword::select1_raw",
            "value": 609,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m16_n64",
            "value": 190,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m16_n64",
            "value": 250,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m16_n64",
            "value": 1059,
            "range": "± 51",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m16_n64",
            "value": 1428,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m16_n64",
            "value": 888,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m16_n64",
            "value": 848,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m16_n64",
            "value": 812,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m32_n256",
            "value": 736,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m32_n256",
            "value": 938,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m32_n256",
            "value": 3984,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m32_n256",
            "value": 5253,
            "range": "± 106",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m32_n256",
            "value": 20631,
            "range": "± 1029",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m32_n256",
            "value": 5777,
            "range": "± 610",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m32_n256",
            "value": 6609,
            "range": "± 81",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n256",
            "value": 759,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n256",
            "value": 955,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n256",
            "value": 4062,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n256",
            "value": 5420,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n256",
            "value": 22847,
            "range": "± 189",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n256",
            "value": 6341,
            "range": "± 345",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n256",
            "value": 13109,
            "range": "± 3873",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n1024",
            "value": 2984,
            "range": "± 161",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n1024",
            "value": 3617,
            "range": "± 79",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n1024",
            "value": 15231,
            "range": "± 1378",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n1024",
            "value": 20451,
            "range": "± 595",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n1024",
            "value": 245340,
            "range": "± 2291",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n1024",
            "value": 233352,
            "range": "± 18598",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n1024",
            "value": 50405,
            "range": "± 1344",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m128_n1024",
            "value": 3629,
            "range": "± 161",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m128_n1024",
            "value": 15459,
            "range": "± 324",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m128_n1024",
            "value": 20797,
            "range": "± 1821",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m128_n1024",
            "value": 259853,
            "range": "± 11642",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m128_n1024",
            "value": 253039,
            "range": "± 4826",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m128_n1024",
            "value": 100386,
            "range": "± 1044",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m256_n1024",
            "value": 16169,
            "range": "± 102",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m256_n1024",
            "value": 21589,
            "range": "± 810",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m256_n1024",
            "value": 287144,
            "range": "± 4987",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m256_n1024",
            "value": 274059,
            "range": "± 4420",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m256_n1024",
            "value": 198674,
            "range": "± 4347",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m512_n1024",
            "value": 23148,
            "range": "± 1706",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m512_n1024",
            "value": 346174,
            "range": "± 14231",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m512_n1024",
            "value": 325217,
            "range": "± 1919",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m512_n1024",
            "value": 397951,
            "range": "± 41764",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u64/len64_edits4",
            "value": 200,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len64_edits4",
            "value": 287,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len64_edits4",
            "value": 1678,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len64_edits4",
            "value": 1139,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len64_edits4",
            "value": 1123,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len64_edits4",
            "value": 3083,
            "range": "± 68",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len128_edits8",
            "value": 550,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len128_edits8",
            "value": 3230,
            "range": "± 58",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len128_edits8",
            "value": 2104,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len128_edits8",
            "value": 2109,
            "range": "± 53",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len128_edits8",
            "value": 12594,
            "range": "± 246",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits8",
            "value": 12611,
            "range": "± 271",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits8",
            "value": 8116,
            "range": "± 544",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits8",
            "value": 7872,
            "range": "± 812",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits8",
            "value": 194262,
            "range": "± 5142",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits32",
            "value": 12470,
            "range": "± 304",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits32",
            "value": 10667,
            "range": "± 809",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits32",
            "value": 8206,
            "range": "± 526",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits32",
            "value": 200557,
            "range": "± 3075",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/dense",
            "value": 1505,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/dense",
            "value": 1080,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/dense",
            "value": 2243,
            "range": "± 65",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/dense",
            "value": 3114,
            "range": "± 63",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/dense",
            "value": 6012,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/dense",
            "value": 6146,
            "range": "± 88",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/dense",
            "value": 9910,
            "range": "± 204",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/dense",
            "value": 8515,
            "range": "± 93",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/sparse",
            "value": 1506,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/sparse",
            "value": 1128,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/sparse",
            "value": 2268,
            "range": "± 95",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/sparse",
            "value": 3056,
            "range": "± 74",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/sparse",
            "value": 1416,
            "range": "± 97",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/sparse",
            "value": 1731,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/sparse",
            "value": 12781,
            "range": "± 278",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/sparse",
            "value": 11689,
            "range": "± 98",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/dense",
            "value": 448,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/dense",
            "value": 633,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/dense",
            "value": 2386,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/sparse",
            "value": 449,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/sparse",
            "value": 622,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/sparse",
            "value": 1074,
            "range": "± 99",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "acannix@proton.me",
            "name": "mightsleep",
            "username": "mightsleep"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a80b220e3035e57ed703f43b1e3890a6b7e234f8",
          "message": "Merge pull request #34 from mightsleep/neon-permute\n\na table of two and of four registers on NEON is one tbl",
          "timestamp": "2026-12-13T17:29:16+01:00",
          "tree_id": "7cf631df7de149848d650ea1018d634ca6018199",
          "url": "https://github.com/mightsleep/hakmem/commit/a80b220e3035e57ed703f43b1e3890a6b7e234f8"
        },
        "date": 1797179833567,
        "tool": "cargo",
        "benches": [
          {
            "name": "compact64/target/dense",
            "value": 1069,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/dense",
            "value": 6978,
            "range": "± 341",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/dense",
            "value": 28696,
            "range": "± 445",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/target/sparse",
            "value": 1068,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/sparse",
            "value": 6968,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/sparse",
            "value": 5457,
            "range": "± 264",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/dense",
            "value": 1072,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/dense",
            "value": 7915,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/dense",
            "value": 22649,
            "range": "± 1075",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/sparse",
            "value": 1072,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/sparse",
            "value": 7956,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/sparse",
            "value": 4017,
            "range": "± 107",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/hakmem",
            "value": 804,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/broadword::select1_raw",
            "value": 3561,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m16_n64",
            "value": 199,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m16_n64",
            "value": 291,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m16_n64",
            "value": 906,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m16_n64",
            "value": 1225,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m16_n64",
            "value": 980,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m16_n64",
            "value": 818,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m16_n64",
            "value": 1072,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m32_n256",
            "value": 762,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m32_n256",
            "value": 1057,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m32_n256",
            "value": 3351,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m32_n256",
            "value": 4513,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m32_n256",
            "value": 22072,
            "range": "± 96",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m32_n256",
            "value": 7656,
            "range": "± 99",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m32_n256",
            "value": 7752,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n256",
            "value": 775,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n256",
            "value": 1088,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n256",
            "value": 3581,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n256",
            "value": 4759,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n256",
            "value": 24878,
            "range": "± 196",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n256",
            "value": 8550,
            "range": "± 97",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n256",
            "value": 15472,
            "range": "± 73",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n1024",
            "value": 3031,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n1024",
            "value": 4120,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n1024",
            "value": 12821,
            "range": "± 52",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n1024",
            "value": 17527,
            "range": "± 107",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n1024",
            "value": 307690,
            "range": "± 1956",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n1024",
            "value": 298960,
            "range": "± 1952",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n1024",
            "value": 60620,
            "range": "± 316",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m128_n1024",
            "value": 4204,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m128_n1024",
            "value": 13314,
            "range": "± 64",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m128_n1024",
            "value": 17940,
            "range": "± 388",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m128_n1024",
            "value": 322932,
            "range": "± 1501",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m128_n1024",
            "value": 313984,
            "range": "± 1488",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m128_n1024",
            "value": 120465,
            "range": "± 448",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m256_n1024",
            "value": 14029,
            "range": "± 92",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m256_n1024",
            "value": 18746,
            "range": "± 92",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m256_n1024",
            "value": 354624,
            "range": "± 651",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m256_n1024",
            "value": 346941,
            "range": "± 756",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m256_n1024",
            "value": 239888,
            "range": "± 490",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m512_n1024",
            "value": 20472,
            "range": "± 155",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m512_n1024",
            "value": 427402,
            "range": "± 2714",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m512_n1024",
            "value": 416391,
            "range": "± 4272",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m512_n1024",
            "value": 479624,
            "range": "± 1922",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u64/len64_edits4",
            "value": 210,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len64_edits4",
            "value": 334,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len64_edits4",
            "value": 1587,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len64_edits4",
            "value": 955,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len64_edits4",
            "value": 961,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len64_edits4",
            "value": 4236,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len128_edits8",
            "value": 648,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len128_edits8",
            "value": 3152,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len128_edits8",
            "value": 1713,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len128_edits8",
            "value": 1714,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len128_edits8",
            "value": 15857,
            "range": "± 76",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits8",
            "value": 12142,
            "range": "± 135",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits8",
            "value": 6231,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits8",
            "value": 6239,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits8",
            "value": 241610,
            "range": "± 995",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits32",
            "value": 12147,
            "range": "± 138",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits32",
            "value": 12314,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits32",
            "value": 6239,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits32",
            "value": 241784,
            "range": "± 559",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/dense",
            "value": 1462,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/dense",
            "value": 876,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/dense",
            "value": 2699,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/dense",
            "value": 3667,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/dense",
            "value": 6318,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/dense",
            "value": 6915,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/dense",
            "value": 10112,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/dense",
            "value": 9463,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/sparse",
            "value": 1463,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/sparse",
            "value": 889,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/sparse",
            "value": 2694,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/sparse",
            "value": 3652,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/sparse",
            "value": 2099,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/sparse",
            "value": 2245,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/sparse",
            "value": 16283,
            "range": "± 603",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/sparse",
            "value": 13766,
            "range": "± 118",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/dense",
            "value": 797,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/dense",
            "value": 2979,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/dense",
            "value": 2506,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/sparse",
            "value": 797,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/sparse",
            "value": 2973,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/sparse",
            "value": 2156,
            "range": "± 14",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "acannix@proton.me",
            "name": "mightsleep",
            "username": "mightsleep"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4ee8a500d8a21697ed564cbdaea558f575b547fb",
          "message": "Merge pull request #31 from mightsleep/dependabot/cargo/sux-0.15.6\n\nbuild(deps): bump sux from 0.15.5 to 0.15.6",
          "timestamp": "2026-12-13T17:35:46+01:00",
          "tree_id": "8943fa085286189a4959f120b9f3704cfd71287d",
          "url": "https://github.com/mightsleep/hakmem/commit/4ee8a500d8a21697ed564cbdaea558f575b547fb"
        },
        "date": 1797180307405,
        "tool": "cargo",
        "benches": [
          {
            "name": "compact64/target/dense",
            "value": 1439,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/dense",
            "value": 7574,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/dense",
            "value": 19212,
            "range": "± 117",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/target/sparse",
            "value": 1439,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/sparse",
            "value": 7573,
            "range": "± 67",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/sparse",
            "value": 5021,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/dense",
            "value": 1400,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/dense",
            "value": 10251,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/dense",
            "value": 20018,
            "range": "± 731",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/sparse",
            "value": 1400,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/sparse",
            "value": 10218,
            "range": "± 102",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/sparse",
            "value": 6427,
            "range": "± 67",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/hakmem",
            "value": 590,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/broadword::select1_raw",
            "value": 1096,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m16_n64",
            "value": 227,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m16_n64",
            "value": 328,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m16_n64",
            "value": 1078,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m16_n64",
            "value": 1633,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m16_n64",
            "value": 1115,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m16_n64",
            "value": 965,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m16_n64",
            "value": 1153,
            "range": "± 60",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m32_n256",
            "value": 865,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m32_n256",
            "value": 1176,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m32_n256",
            "value": 3887,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m32_n256",
            "value": 5780,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m32_n256",
            "value": 24021,
            "range": "± 543",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m32_n256",
            "value": 9354,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m32_n256",
            "value": 9272,
            "range": "± 192",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n256",
            "value": 883,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n256",
            "value": 1209,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n256",
            "value": 4127,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n256",
            "value": 6126,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n256",
            "value": 26713,
            "range": "± 340",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n256",
            "value": 10416,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n256",
            "value": 18334,
            "range": "± 162",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n1024",
            "value": 3396,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n1024",
            "value": 4494,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n1024",
            "value": 14924,
            "range": "± 77",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n1024",
            "value": 21923,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n1024",
            "value": 312652,
            "range": "± 2021",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n1024",
            "value": 286216,
            "range": "± 930",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n1024",
            "value": 72110,
            "range": "± 154",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m128_n1024",
            "value": 4575,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m128_n1024",
            "value": 15379,
            "range": "± 60",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m128_n1024",
            "value": 22614,
            "range": "± 53",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m128_n1024",
            "value": 327384,
            "range": "± 7010",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m128_n1024",
            "value": 308366,
            "range": "± 3014",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m128_n1024",
            "value": 143993,
            "range": "± 2504",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m256_n1024",
            "value": 16212,
            "range": "± 95",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m256_n1024",
            "value": 23997,
            "range": "± 105",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m256_n1024",
            "value": 365333,
            "range": "± 8632",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m256_n1024",
            "value": 340818,
            "range": "± 989",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m256_n1024",
            "value": 288127,
            "range": "± 1936",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m512_n1024",
            "value": 26436,
            "range": "± 166",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m512_n1024",
            "value": 437954,
            "range": "± 11836",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m512_n1024",
            "value": 403784,
            "range": "± 12153",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m512_n1024",
            "value": 576204,
            "range": "± 12027",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u64/len64_edits4",
            "value": 248,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len64_edits4",
            "value": 381,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len64_edits4",
            "value": 2140,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len64_edits4",
            "value": 1293,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len64_edits4",
            "value": 1294,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len64_edits4",
            "value": 4540,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len128_edits8",
            "value": 726,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len128_edits8",
            "value": 4104,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len128_edits8",
            "value": 2388,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len128_edits8",
            "value": 2389,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len128_edits8",
            "value": 17977,
            "range": "± 103",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits8",
            "value": 15710,
            "range": "± 165",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits8",
            "value": 8959,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits8",
            "value": 8960,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits8",
            "value": 289497,
            "range": "± 6899",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits32",
            "value": 15667,
            "range": "± 159",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits32",
            "value": 15183,
            "range": "± 94",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits32",
            "value": 8959,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits32",
            "value": 289498,
            "range": "± 5891",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/dense",
            "value": 1915,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/dense",
            "value": 1639,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/dense",
            "value": 2865,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/dense",
            "value": 4798,
            "range": "± 60",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/dense",
            "value": 7644,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/dense",
            "value": 8174,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/dense",
            "value": 12750,
            "range": "± 126",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/dense",
            "value": 11632,
            "range": "± 65",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/sparse",
            "value": 1914,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/sparse",
            "value": 1663,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/sparse",
            "value": 2847,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/sparse",
            "value": 4781,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/sparse",
            "value": 2272,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/sparse",
            "value": 2669,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/sparse",
            "value": 16776,
            "range": "± 120",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/sparse",
            "value": 16794,
            "range": "± 1267",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/dense",
            "value": 590,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/dense",
            "value": 1171,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/dense",
            "value": 3108,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/sparse",
            "value": 590,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/sparse",
            "value": 1172,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/sparse",
            "value": 2108,
            "range": "± 10",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "mightsleep",
            "username": "mightsleep",
            "email": "acannix@proton.me"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "4ee8a500d8a21697ed564cbdaea558f575b547fb",
          "message": "Merge pull request #31 from mightsleep/dependabot/cargo/sux-0.15.6\n\nbuild(deps): bump sux from 0.15.5 to 0.15.6",
          "timestamp": "2026-12-13T16:35:46Z",
          "url": "https://github.com/mightsleep/hakmem/commit/4ee8a500d8a21697ed564cbdaea558f575b547fb"
        },
        "date": 1797282145604,
        "tool": "cargo",
        "benches": [
          {
            "name": "compact64/target/dense",
            "value": 1196,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/dense",
            "value": 11176,
            "range": "± 253",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/dense",
            "value": 33639,
            "range": "± 447",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/target/sparse",
            "value": 1193,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/sparse",
            "value": 11010,
            "range": "± 103",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/sparse",
            "value": 7377,
            "range": "± 97",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/dense",
            "value": 1196,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/dense",
            "value": 13277,
            "range": "± 101",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/dense",
            "value": 28679,
            "range": "± 657",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/sparse",
            "value": 1191,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/sparse",
            "value": 13293,
            "range": "± 132",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/sparse",
            "value": 5372,
            "range": "± 59",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/hakmem",
            "value": 898,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/broadword::select1_raw",
            "value": 2664,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m16_n64",
            "value": 239,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m16_n64",
            "value": 382,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m16_n64",
            "value": 1018,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m16_n64",
            "value": 1395,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m16_n64",
            "value": 1002,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m16_n64",
            "value": 972,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m16_n64",
            "value": 1469,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m32_n256",
            "value": 900,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m32_n256",
            "value": 1388,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m32_n256",
            "value": 3685,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m32_n256",
            "value": 5040,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m32_n256",
            "value": 29538,
            "range": "± 276",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m32_n256",
            "value": 8746,
            "range": "± 63",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m32_n256",
            "value": 11929,
            "range": "± 225",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n256",
            "value": 918,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n256",
            "value": 1454,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n256",
            "value": 3948,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n256",
            "value": 5363,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n256",
            "value": 33157,
            "range": "± 768",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n256",
            "value": 9732,
            "range": "± 114",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n256",
            "value": 23613,
            "range": "± 415",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n1024",
            "value": 3531,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n1024",
            "value": 5383,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n1024",
            "value": 14141,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n1024",
            "value": 19290,
            "range": "± 131",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n1024",
            "value": 376220,
            "range": "± 1694",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n1024",
            "value": 427076,
            "range": "± 18385",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n1024",
            "value": 93171,
            "range": "± 1947",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m128_n1024",
            "value": 5523,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m128_n1024",
            "value": 14671,
            "range": "± 102",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m128_n1024",
            "value": 19949,
            "range": "± 113",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m128_n1024",
            "value": 399043,
            "range": "± 7190",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m128_n1024",
            "value": 451734,
            "range": "± 17761",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m128_n1024",
            "value": 185666,
            "range": "± 3330",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m256_n1024",
            "value": 15579,
            "range": "± 89",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m256_n1024",
            "value": 21198,
            "range": "± 172",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m256_n1024",
            "value": 464469,
            "range": "± 31963",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m256_n1024",
            "value": 484811,
            "range": "± 29901",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m256_n1024",
            "value": 370999,
            "range": "± 5387",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m512_n1024",
            "value": 23526,
            "range": "± 195",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m512_n1024",
            "value": 532565,
            "range": "± 22085",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m512_n1024",
            "value": 588017,
            "range": "± 38226",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m512_n1024",
            "value": 750301,
            "range": "± 12446",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u64/len64_edits4",
            "value": 258,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len64_edits4",
            "value": 455,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len64_edits4",
            "value": 1871,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len64_edits4",
            "value": 979,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len64_edits4",
            "value": 979,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len64_edits4",
            "value": 5774,
            "range": "± 164",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len128_edits8",
            "value": 962,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len128_edits8",
            "value": 3680,
            "range": "± 56",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len128_edits8",
            "value": 1766,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len128_edits8",
            "value": 1787,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len128_edits8",
            "value": 24573,
            "range": "± 536",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits8",
            "value": 14300,
            "range": "± 294",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits8",
            "value": 6584,
            "range": "± 108",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits8",
            "value": 6666,
            "range": "± 75",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits8",
            "value": 381174,
            "range": "± 7414",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits32",
            "value": 14179,
            "range": "± 229",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits32",
            "value": 13635,
            "range": "± 119",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits32",
            "value": 6489,
            "range": "± 82",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits32",
            "value": 377784,
            "range": "± 5978",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/dense",
            "value": 2492,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/dense",
            "value": 7921,
            "range": "± 192",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/dense",
            "value": 3364,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/dense",
            "value": 5937,
            "range": "± 63",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/dense",
            "value": 8640,
            "range": "± 237",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/dense",
            "value": 9183,
            "range": "± 151",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/dense",
            "value": 14326,
            "range": "± 56",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/dense",
            "value": 13505,
            "range": "± 107",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/sparse",
            "value": 2432,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/sparse",
            "value": 7943,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/sparse",
            "value": 3362,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/sparse",
            "value": 6001,
            "range": "± 136",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/sparse",
            "value": 2421,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/sparse",
            "value": 3019,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/sparse",
            "value": 29341,
            "range": "± 1279",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/sparse",
            "value": 19958,
            "range": "± 274",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/dense",
            "value": 892,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/dense",
            "value": 2643,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/dense",
            "value": 3937,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/sparse",
            "value": 891,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/sparse",
            "value": 2644,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/sparse",
            "value": 2659,
            "range": "± 35",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "acannix@proton.me",
            "name": "mightsleep",
            "username": "mightsleep"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b678689344d531cbc500554f417fa123f89c7644",
          "message": "Merge pull request #35 from mightsleep/v0.4\n\n0.4.0: Kernel dispatch, stream bits, Word ops, NEON/SWAR lanes, Benes64",
          "timestamp": "2026-12-14T23:09:25+01:00",
          "tree_id": "f6b0b99bea3bfa16cda2538ec4a131ba199b2ef6",
          "url": "https://github.com/mightsleep/hakmem/commit/b678689344d531cbc500554f417fa123f89c7644"
        },
        "date": 1797286639581,
        "tool": "cargo",
        "benches": [
          {
            "name": "compact64/target/dense",
            "value": 1401,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/dense",
            "value": 7567,
            "range": "± 251",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/dense",
            "value": 19169,
            "range": "± 84",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/target/sparse",
            "value": 1401,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/sparse",
            "value": 7573,
            "range": "± 68",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/sparse",
            "value": 4990,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/dense",
            "value": 1401,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/dense",
            "value": 10256,
            "range": "± 93",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/dense",
            "value": 19983,
            "range": "± 460",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/sparse",
            "value": 1401,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/sparse",
            "value": 10254,
            "range": "± 101",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/sparse",
            "value": 6428,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/hakmem",
            "value": 590,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/broadword::select1_raw",
            "value": 1095,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m16_n64",
            "value": 227,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m16_n64",
            "value": 328,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m16_n64",
            "value": 1077,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m16_n64",
            "value": 1632,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m16_n64",
            "value": 1114,
            "range": "± 193",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m16_n64",
            "value": 966,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m16_n64",
            "value": 1152,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m32_n256",
            "value": 865,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m32_n256",
            "value": 1176,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m32_n256",
            "value": 3890,
            "range": "± 121",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m32_n256",
            "value": 5776,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m32_n256",
            "value": 25477,
            "range": "± 116",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m32_n256",
            "value": 9352,
            "range": "± 283",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m32_n256",
            "value": 9203,
            "range": "± 116",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n256",
            "value": 883,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n256",
            "value": 1209,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n256",
            "value": 4128,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n256",
            "value": 6123,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n256",
            "value": 27280,
            "range": "± 257",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n256",
            "value": 10402,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n256",
            "value": 18321,
            "range": "± 147",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n1024",
            "value": 3395,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n1024",
            "value": 4499,
            "range": "± 158",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n1024",
            "value": 14920,
            "range": "± 143",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n1024",
            "value": 21911,
            "range": "± 49",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n1024",
            "value": 309641,
            "range": "± 571",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n1024",
            "value": 285591,
            "range": "± 1502",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n1024",
            "value": 72110,
            "range": "± 1162",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m128_n1024",
            "value": 4571,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m128_n1024",
            "value": 15382,
            "range": "± 142",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m128_n1024",
            "value": 22631,
            "range": "± 146",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m128_n1024",
            "value": 330149,
            "range": "± 6895",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m128_n1024",
            "value": 306497,
            "range": "± 503",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m128_n1024",
            "value": 144322,
            "range": "± 6330",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m256_n1024",
            "value": 16245,
            "range": "± 77",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m256_n1024",
            "value": 24056,
            "range": "± 106",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m256_n1024",
            "value": 372058,
            "range": "± 1903",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m256_n1024",
            "value": 338842,
            "range": "± 1009",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m256_n1024",
            "value": 288399,
            "range": "± 3299",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m512_n1024",
            "value": 26515,
            "range": "± 160",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m512_n1024",
            "value": 435249,
            "range": "± 21412",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m512_n1024",
            "value": 402770,
            "range": "± 6513",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m512_n1024",
            "value": 578697,
            "range": "± 12496",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u64/len64_edits4",
            "value": 246,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len64_edits4",
            "value": 381,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len64_edits4",
            "value": 2152,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len64_edits4",
            "value": 1292,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len64_edits4",
            "value": 1294,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len64_edits4",
            "value": 4534,
            "range": "± 52",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len128_edits8",
            "value": 725,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len128_edits8",
            "value": 4145,
            "range": "± 71",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len128_edits8",
            "value": 2387,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len128_edits8",
            "value": 2388,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len128_edits8",
            "value": 17980,
            "range": "± 236",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits8",
            "value": 15852,
            "range": "± 165",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits8",
            "value": 8956,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits8",
            "value": 8959,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits8",
            "value": 289417,
            "range": "± 10152",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits32",
            "value": 15856,
            "range": "± 332",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits32",
            "value": 15177,
            "range": "± 122",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits32",
            "value": 8959,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits32",
            "value": 290870,
            "range": "± 16804",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/dense",
            "value": 1916,
            "range": "± 69",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/dense",
            "value": 1640,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/dense",
            "value": 2857,
            "range": "± 231",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/dense",
            "value": 4793,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/dense",
            "value": 7623,
            "range": "± 53",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/dense",
            "value": 8167,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/dense",
            "value": 12662,
            "range": "± 101",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/dense",
            "value": 11617,
            "range": "± 51",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/sparse",
            "value": 1916,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/sparse",
            "value": 1641,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/sparse",
            "value": 2848,
            "range": "± 98",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/sparse",
            "value": 4797,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/sparse",
            "value": 2272,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/sparse",
            "value": 2670,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/sparse",
            "value": 16785,
            "range": "± 123",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/sparse",
            "value": 16856,
            "range": "± 829",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/dense",
            "value": 590,
            "range": "± 77",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/dense",
            "value": 1172,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/dense",
            "value": 3106,
            "range": "± 116",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/sparse",
            "value": 590,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/sparse",
            "value": 1172,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/sparse",
            "value": 2108,
            "range": "± 21",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "mightsleep",
            "username": "mightsleep",
            "email": "acannix@proton.me"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "e24e5b6cd016e7720be466e3a822a1f50c77045c",
          "message": "Merge pull request #36 from mightsleep/update_flake_lock_action\n\nflake.lock: weekly update",
          "timestamp": "2026-12-15T00:36:37Z",
          "url": "https://github.com/mightsleep/hakmem/commit/e24e5b6cd016e7720be466e3a822a1f50c77045c"
        },
        "date": 1797854275544,
        "tool": "cargo",
        "benches": [
          {
            "name": "compact64/target/dense",
            "value": 1427,
            "range": "± 102",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/dense",
            "value": 6691,
            "range": "± 663",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/dense",
            "value": 19164,
            "range": "± 465",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/target/sparse",
            "value": 1461,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/sparse",
            "value": 6846,
            "range": "± 675",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/sparse",
            "value": 3932,
            "range": "± 176",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/dense",
            "value": 1423,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/dense",
            "value": 9327,
            "range": "± 638",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/dense",
            "value": 21079,
            "range": "± 552",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/sparse",
            "value": 1424,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/sparse",
            "value": 9468,
            "range": "± 434",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/sparse",
            "value": 4128,
            "range": "± 149",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/hakmem",
            "value": 433,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/broadword::select1_raw",
            "value": 596,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m16_n64",
            "value": 184,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m16_n64",
            "value": 242,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m16_n64",
            "value": 998,
            "range": "± 49",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m16_n64",
            "value": 1380,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m16_n64",
            "value": 865,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m16_n64",
            "value": 822,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m16_n64",
            "value": 797,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m32_n256",
            "value": 732,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m32_n256",
            "value": 895,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m32_n256",
            "value": 3830,
            "range": "± 89",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m32_n256",
            "value": 5074,
            "range": "± 116",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m32_n256",
            "value": 20387,
            "range": "± 216",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m32_n256",
            "value": 5672,
            "range": "± 88",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m32_n256",
            "value": 6438,
            "range": "± 96",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n256",
            "value": 743,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n256",
            "value": 948,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n256",
            "value": 3893,
            "range": "± 126",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n256",
            "value": 5420,
            "range": "± 65",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n256",
            "value": 22929,
            "range": "± 154",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n256",
            "value": 6299,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n256",
            "value": 12699,
            "range": "± 327",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n1024",
            "value": 2800,
            "range": "± 60",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n1024",
            "value": 3576,
            "range": "± 59",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n1024",
            "value": 15335,
            "range": "± 269",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n1024",
            "value": 20309,
            "range": "± 276",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n1024",
            "value": 244919,
            "range": "± 12065",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n1024",
            "value": 231797,
            "range": "± 9484",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n1024",
            "value": 50408,
            "range": "± 1732",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m128_n1024",
            "value": 3611,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m128_n1024",
            "value": 15314,
            "range": "± 346",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m128_n1024",
            "value": 20214,
            "range": "± 807",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m128_n1024",
            "value": 259197,
            "range": "± 4056",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m128_n1024",
            "value": 243908,
            "range": "± 6166",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m128_n1024",
            "value": 97757,
            "range": "± 2111",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m256_n1024",
            "value": 15402,
            "range": "± 1161",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m256_n1024",
            "value": 21077,
            "range": "± 394",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m256_n1024",
            "value": 287274,
            "range": "± 6903",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m256_n1024",
            "value": 270591,
            "range": "± 5353",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m256_n1024",
            "value": 196965,
            "range": "± 3584",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m512_n1024",
            "value": 22056,
            "range": "± 793",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m512_n1024",
            "value": 326224,
            "range": "± 10299",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m512_n1024",
            "value": 326026,
            "range": "± 6805",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m512_n1024",
            "value": 397719,
            "range": "± 9772",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u64/len64_edits4",
            "value": 195,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len64_edits4",
            "value": 273,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len64_edits4",
            "value": 1596,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len64_edits4",
            "value": 1128,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len64_edits4",
            "value": 1130,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len64_edits4",
            "value": 3154,
            "range": "± 144",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len128_edits8",
            "value": 550,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len128_edits8",
            "value": 3242,
            "range": "± 60",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len128_edits8",
            "value": 2072,
            "range": "± 46",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len128_edits8",
            "value": 2105,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len128_edits8",
            "value": 13183,
            "range": "± 207",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits8",
            "value": 12955,
            "range": "± 396",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits8",
            "value": 8197,
            "range": "± 136",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits8",
            "value": 8290,
            "range": "± 399",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits8",
            "value": 202505,
            "range": "± 5136",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits32",
            "value": 13036,
            "range": "± 107",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits32",
            "value": 11256,
            "range": "± 100",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits32",
            "value": 8141,
            "range": "± 56",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits32",
            "value": 192141,
            "range": "± 4845",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/dense",
            "value": 1446,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/dense",
            "value": 1030,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/dense",
            "value": 2200,
            "range": "± 93",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/dense",
            "value": 3047,
            "range": "± 63",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/dense",
            "value": 5983,
            "range": "± 119",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/dense",
            "value": 5951,
            "range": "± 107",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/dense",
            "value": 9857,
            "range": "± 228",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/dense",
            "value": 8498,
            "range": "± 198",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/sparse",
            "value": 1516,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/sparse",
            "value": 1064,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/sparse",
            "value": 2156,
            "range": "± 90",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/sparse",
            "value": 3158,
            "range": "± 51",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/sparse",
            "value": 1345,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/sparse",
            "value": 1834,
            "range": "± 55",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/sparse",
            "value": 12583,
            "range": "± 309",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/sparse",
            "value": 11677,
            "range": "± 186",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/dense",
            "value": 453,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/dense",
            "value": 628,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/dense",
            "value": 2403,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/sparse",
            "value": 453,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/sparse",
            "value": 608,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/sparse",
            "value": 1037,
            "range": "± 26",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "mightsleep",
            "username": "mightsleep",
            "email": "acannix@proton.me"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "e24e5b6cd016e7720be466e3a822a1f50c77045c",
          "message": "Merge pull request #36 from mightsleep/update_flake_lock_action\n\nflake.lock: weekly update",
          "timestamp": "2026-12-15T00:36:37Z",
          "url": "https://github.com/mightsleep/hakmem/commit/e24e5b6cd016e7720be466e3a822a1f50c77045c"
        },
        "date": 1798463801434,
        "tool": "cargo",
        "benches": [
          {
            "name": "compact64/target/dense",
            "value": 1401,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/dense",
            "value": 7571,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/dense",
            "value": 20004,
            "range": "± 1036",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/target/sparse",
            "value": 1401,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/broadword/sparse",
            "value": 7579,
            "range": "± 60",
            "unit": "ns/iter"
          },
          {
            "name": "compact64/loop/sparse",
            "value": 6429,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/dense",
            "value": 1401,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/dense",
            "value": 10085,
            "range": "± 146",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/dense",
            "value": 18691,
            "range": "± 256",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/target/sparse",
            "value": 1400,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/broadword/sparse",
            "value": 10079,
            "range": "± 219",
            "unit": "ns/iter"
          },
          {
            "name": "expand64/loop/sparse",
            "value": 4776,
            "range": "± 63",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/hakmem",
            "value": 590,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "select64_vs_broadword/broadword::select1_raw",
            "value": 1095,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m16_n64",
            "value": 227,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m16_n64",
            "value": 328,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m16_n64",
            "value": 1080,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m16_n64",
            "value": 1632,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m16_n64",
            "value": 1106,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m16_n64",
            "value": 960,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m16_n64",
            "value": 1153,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m32_n256",
            "value": 864,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m32_n256",
            "value": 1179,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m32_n256",
            "value": 3887,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m32_n256",
            "value": 5780,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m32_n256",
            "value": 25398,
            "range": "± 965",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m32_n256",
            "value": 9377,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m32_n256",
            "value": 9202,
            "range": "± 433",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n256",
            "value": 887,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n256",
            "value": 1210,
            "range": "± 70",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n256",
            "value": 4128,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n256",
            "value": 6130,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n256",
            "value": 27752,
            "range": "± 570",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n256",
            "value": 10445,
            "range": "± 51",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n256",
            "value": 18298,
            "range": "± 1222",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u64/m64_n1024",
            "value": 3400,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m64_n1024",
            "value": 4517,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m64_n1024",
            "value": 14912,
            "range": "± 74",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m64_n1024",
            "value": 21930,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m64_n1024",
            "value": 309431,
            "range": "± 9592",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m64_n1024",
            "value": 295132,
            "range": "± 3412",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m64_n1024",
            "value": 72177,
            "range": "± 3110",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_u128/m128_n1024",
            "value": 4590,
            "range": "± 55",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m128_n1024",
            "value": 15326,
            "range": "± 223",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m128_n1024",
            "value": 22655,
            "range": "± 472",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m128_n1024",
            "value": 332458,
            "range": "± 2218",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m128_n1024",
            "value": 309124,
            "range": "± 1661",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m128_n1024",
            "value": 144053,
            "range": "± 1770",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide4/m256_n1024",
            "value": 16209,
            "range": "± 88",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m256_n1024",
            "value": 24015,
            "range": "± 170",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m256_n1024",
            "value": 367118,
            "range": "± 3026",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m256_n1024",
            "value": 347330,
            "range": "± 1486",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m256_n1024",
            "value": 288090,
            "range": "± 5734",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/hakmem_wide8/m512_n1024",
            "value": 26570,
            "range": "± 408",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel/m512_n1024",
            "value": 441816,
            "range": "± 11511",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/triple_accel_exp/m512_n1024",
            "value": 416247,
            "range": "± 12017",
            "unit": "ns/iter"
          },
          {
            "name": "edit_distance/strsim/m512_n1024",
            "value": 576055,
            "range": "± 7014",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u64/len64_edits4",
            "value": 246,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len64_edits4",
            "value": 382,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len64_edits4",
            "value": 2149,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len64_edits4",
            "value": 1293,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len64_edits4",
            "value": 1294,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len64_edits4",
            "value": 4532,
            "range": "± 94",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_u128/len128_edits8",
            "value": 729,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len128_edits8",
            "value": 4112,
            "range": "± 71",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len128_edits8",
            "value": 2389,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len128_edits8",
            "value": 2390,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len128_edits8",
            "value": 17983,
            "range": "± 113",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits8",
            "value": 15771,
            "range": "± 167",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits8",
            "value": 8961,
            "range": "± 162",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits8",
            "value": 8964,
            "range": "± 99",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits8",
            "value": 289365,
            "range": "± 1030",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/hakmem_wide8/len512_edits32",
            "value": 15678,
            "range": "± 172",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_simd_k/len512_edits32",
            "value": 15184,
            "range": "± 84",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/triple_accel_exp/len512_edits32",
            "value": 8963,
            "range": "± 146",
            "unit": "ns/iter"
          },
          {
            "name": "similar_strings/strsim/len512_edits32",
            "value": 289387,
            "range": "± 7519",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/dense",
            "value": 1918,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/dense",
            "value": 1640,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/dense",
            "value": 2870,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/dense",
            "value": 4344,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/dense",
            "value": 7649,
            "range": "± 277",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/dense",
            "value": 8461,
            "range": "± 62",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/dense",
            "value": 12646,
            "range": "± 263",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/dense",
            "value": 11600,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "rank/hakmem/sparse",
            "value": 1913,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sux/sparse",
            "value": 1643,
            "range": "± 75",
            "unit": "ns/iter"
          },
          {
            "name": "rank/sucds/sparse",
            "value": 2844,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "rank/vers/sparse",
            "value": 4239,
            "range": "± 561",
            "unit": "ns/iter"
          },
          {
            "name": "select/hakmem/sparse",
            "value": 2275,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "select/sux/sparse",
            "value": 3070,
            "range": "± 51",
            "unit": "ns/iter"
          },
          {
            "name": "select/sucds/sparse",
            "value": 16768,
            "range": "± 226",
            "unit": "ns/iter"
          },
          {
            "name": "select/vers/sparse",
            "value": 16790,
            "range": "± 85",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/dense",
            "value": 590,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/dense",
            "value": 1172,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/dense",
            "value": 3094,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "select64/target/sparse",
            "value": 590,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "select64/broadword/sparse",
            "value": 1172,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "select64/loop/sparse",
            "value": 2045,
            "range": "± 73",
            "unit": "ns/iter"
          }
        ]
      }
    ]
  }
}