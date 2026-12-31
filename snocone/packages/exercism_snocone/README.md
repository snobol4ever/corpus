# exercism_snocone

The Exercism SNOBOL4 track (https://github.com/exercism/snobol4, version 4830193 of 2026-12-07, MIT), all 11 practice exercises, written in
SCRIP's Snocone (Lon 2026-12-08: "Convert all of the exercism SNOBOL4 programs into our SCRIP Snocone." / "As an additional library for exercism
in addition to the SNOBOL4 exercism one."). The SNOBOL4 originals are the package `snobol4/exercism_snobol4`. The programs are stored here.

Each exercise `practice/E/` holds two files:

| | |
|---|---|
| `E.sc` | the model solution (the track's `.meta/example.sno`) as one Snocone function of the exercise's inputs: `abbreviate(phrase)`, `isArmstrong(number)`, `response(heyBob)`, `run(capacity, operations)`, `steps(number)`, `hello()`, `isIsogram(phrase)`, `leapYear(year)`, `isPangram(sentence)`, `raindrops(number)`, `triangle(kind, sides)`. Written by hand, structured (if, while, locals) in place of the original's labels and gotos |
| `test.sc` | `import "E";`, a `cmprep` that compares as strings, and one line for each case of the upstream `test.sno` (its description, inputs and expected value as written there, a builtin name in them upper-cased), then the count line and `&CODE` the failures, the report the SNOBOL4 test prints |

The test files are generated from upstream by `gen_sc_tests.py` (kept at `/home/claude_president/.scratch/exercism`, with the oracle wrapper `oracle-sc/scrip` and `recut_sc.py`).
One entry an exercise, `practice/E/test`: 11 entries, 151 cases.

| | |
|---|---|
| oracle | `scrip --transpile` then `sbl -bf` (`CONTRACT.tsv`): all 11 report every case passing; the answers of 10 are byte-identical to `exercism_snobol4`'s (cut from CSNOBOL4); triangle reports its 21 cases here, where the track's SNOBOL4 solution ends the run in silence |
| SCRIP 9ed2348d94 | 11 PASS m3, 11 PASS m4 (2026-12-08) |
