# rosetta-snobol4 (Snobol4Rosetta)

Every SNOBOL4 solution of Rosetta Code, from RosettaCodeData (https://github.com/acmeism/RosettaCodeData) at 1d475861d 2026-07-16, Task/*/SNOBOL4/: 180 programs, each under its own file name (a -N for a second solution of a name). TASKS.tsv maps each entry to its task. Rosetta Code's content is licensed GFDL 1.2; corpus is test data and never ships.

## What was changed (2026-11-15, the grader)

The programs are hosted here and CONVERTED IN PLACE by `sno_upcase_edition.py` (Lon 2026-11-15: "Just do a simple regex conversion instead. Keep the spacing identical."): built-in function names, keywords, predefined names and goto letters are written in upper case, and an angle-bracket subscript in square brackets, one character for one; a user's own names, labels and string literals are left as written. 181 files, 1054 lines changed; the originals are at the origin above. Most Rosetta solutions are written for a case-folding SNOBOL4, and `sbl -bf`, the oracle, is case-sensitive.

## How it is cut

The package is cut by the read-in-place road (`util_build_package_suite.py --lang snobol4 --mine CENSUS --mine-silent-rc --twice`), `ALL.source` naming this folder: one answer file `NAME.out` a program, cut from `sbl -bf` twice. Under Lon's rules of 2026-11-15:

- an error from the oracle is an answer (`CONTRACT.tsv` fatal gradable): its answer is what sbl printed, the error block included, and want_rc its exit status;
- a silent program is graded by its exit status alone: 30 programs are fragments with no END statement, which sbl refuses on standard error alone and ends 1.

152 of the 180 are entries (want_rc 0: 113, 1: 34, 231: 5). Out of the denominator: 18 read standard input and ship none (`NEEDS-INPUT`, owed), 6 answer differently on two runs, 2 never end, 1 reads the environment (`EXCLUDED.tsv`), and execute-a-markov-algorithm is five programs in one file (held by name). Before this cut the package graded 20.

## The inputs (2026-11-15 23:5x CST, on Lon's word: "Write inputs of ours")

Nineteen programs read standard input and none ships with them. `strip-block-comments.in` and `text-between.in` are the programs' OWN
data: each says to run it as `sbl -r`, under which INPUT reads the lines after its END, and the oracle here runs `-bf`, so those lines are
its stdin. The other seventeen inputs are OURS, written by the grader to exercise each program as its code reads (two integers, a list of
numbers, a word list with anagram groups, the Rosetta task's own sentence for strip-a-set-of-characters, "møøse" for the two string-length
programs, three rows in the readings format for text-processing-2, and so on). Every answer is still the oracle's. With them the package
grades 175 of its 180 programs: out are environment-variables (reads the environment), ethiopian-multiplication and system-time (answer
differently on two runs), loops-infinite (never ends) and execute-a-markov-algorithm (five programs in one file).

## SEVEN PROGRAMS WRITE EACH OF THEIR NAMES IN ONE SPELLING (2026-12-05 CST, on Lon's word that morning in the president's window: "The case must match in SPITBOL, we are case sensitive. So fix programs that have a bug with referencing two versions of the variable using sperate spellings due to lower/upper case differences.")

The programs were written for a SNOBOL4 that folds case; `sbl -bf` does not, and each ended in an undefined-name error (ERROR 022 or 038) on a name written in two cases. Each is changed IN ITS SOURCE, here, one character for one and nothing but the case of a name; each answer is cut again from `sbl -bf -D1` twice alike (the builder's rule of 2026-12-05: a program whose row has no dump cell is cut with the dump, its cell 1) and now ends clean, and the seven entries read PASS on SCRIP in mode 3.

| program | the change |
|---|---|
| `nim-game` | the call `getcount()` is written `GETCOUNT()`, the spelling of its `DEFINE` and its label. The program reads standard input, so it is fed `nim-game.in`, OURS (an out-of-range `0`, a non-number `x`, then `1`, `1`, `1`: the computer takes three each time and wins); it printed nothing of the game before, since it ended at that call. Its `--stlimit` cell is out: the dump cell implies it |
| `sieve-of-eratosthenes` | `:s(return)` is written `:S(RETURN)` |
| `string-case-2` | `uc`, `lc`, `ucfirst` and `swapc`, the calls and the value each function returns, are written `UC`, `LC`, `UCFIRST` and `SWAPC` as `DEFINE` and the labels have them, and the four bodies read their argument `STR`, the spelling of the `DEFINE` argument, where they read the global `str`; the answer is the Rosetta page's five lines (`alphaBETA`, `alphabeta`, `ALPHABETA`, `AlphaBETA`, `ALPHAbeta`) |
| `runtime-evaluation-in-an-environment-1` and `-2` | inside the string that `CODE` compiles, `define(` is written `DEFINE(` and `:(return)` is written `:(RETURN)`, SPITBOL's system label; the answer is `6` |
| `detect-division-by-zero` | `:S(continue)` is written `:S(CONTINUE)`, SPITBOL's system label |
| `short-circuit-evaluation` | `nl OUTPUT = :(return)` is written `:(RETURN)` |

`short-circuit-evaluation` still prints its table on one line, and that is its answer: no other fault is cured. `ALL.csv` has the seven rows read again with their ranks as they were, and `PARTITION.tsv` is built again (`util_suite_partition.py build`, no suite key).

## END lines written (2026-12-05)

Thirty programs had no END line, and `sbl -bf` refuses such a program with `No END statement found in source file(s).`, rc 1. SCRIP needs no END line (Lon 2026-12-05: "The end of the file is the end of the program, or the label END."), so each program has one END line appended in this folder and its answer cut again from `sbl -bf`, twice alike: factorial-1, factorial-2, factorial-3, fibonacci-sequence-2, -3, -4, generic-swap, hello-world-line-printer-1, -2, memory-allocation-1 to -8, metaprogramming-1, -2, -5, -6, primality-by-trial-division-1, program-termination, regular-expressions-1, -2, -3, shell-one-liner-1, sorting-algorithms-gnome-sort-1, substring-top-and-tail, variables. Twenty-one are silent and are graded by their exit status, 0; the seven of memory-allocation-5, -6, metaprogramming-1, -2, -5 and regular-expressions-1, -2 answer a compile error, which is their answer. Their `ALL.rc` lines are out, `ALL.csv` takes n_lines and want_rc, and `PARTITION.tsv` is built again at its own params (designer_03's list, ruled by officer_02).
