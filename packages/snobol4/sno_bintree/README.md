# sno_bintree (Snobol4BinTree)

ad2108's traverse-binary-tree-in-snobol4 (https://github.com/ad2108/traverse-binary-tree-in-snobol4, commit 21c82c0 of 2026-07-05, MIT): one
program that builds and traverses a binary tree, read in place (`ALL.source`), upper-cased in place by `sno_upcase_edition.py` (25 lines).
SPITBOL ends it with error 022, a function the program calls by a name it never defines in that case; that error is its answer.

The first SCRIP reading (mode 3, SCRIP 38179ce886): 0 of 1.

The name `null` renamed `nullval` in place (Lon 2026-12-05 09:4x CST, in the grader's window, verbatim: "do rename null in traverse-tree.sno"): SCRIP reserves `null`, `NULL` and `epsilon` as constants (Lon 2026-09-29 and 2026-11-17), so the program stood excluded `SCRIP_EXTENSION_KEPT_BY_LON`. The checkout under `/home/packages/snobol4/sno_bintree` differs from upstream by that rename (`\bnull\b` to `nullval`, 13 lines, comments included) beside the upper-casing. MEASURED: `sbl -bf -d131072k -s4096k` answers the renamed program as it answered the original, line for line but its throughput counters, alike twice, ERROR 022 at line 90, so `traverse-tree.out` stands and the entry is graded.

The nine calls `VALUE(` written `value(` in place, the case of the DATA field (Lon 2026-12-05, in the president's window, verbatim: "The case must match in SPITBOL, we are case sensitive. So fix programs that have a bug with referencing two versions of the variable using sperate spellings due to lower/upper case differences."). `sbl -bf` does not fold case, so `VALUE(btree)` was an undefined function and the program ended ERROR 022 at line 90; SCRIP keeps `VALUE` as a builtin of its own (skill snobol4). MEASURED by the grader on the edited program: `sbl -bf -d131072k -s4096k` prints the three traversals, 26 lines, rc 0, nothing on stderr, alike on two runs, and that is `traverse-tree.out`; SCRIP (snapshot 466) answers it byte for byte.
