# exercism_snobol4

The Exercism SNOBOL4 track: https://github.com/exercism/snobol4, the folder exercises. Licence: MIT. Version c70af7b (2026-12-10), the 24 practice exercises:
acronym, affine-cipher, armstrong-numbers, bob, circular-buffer, collatz-conjecture, hello-world, isogram, kindergarten-garden,
largest-series-product, leap, line-up, matching-brackets, micro-blog, pangram, pig-latin, raindrops, run-length-encoding, series,
sgf-parsing, sublist, triangle, two-fer, wordy.
Read IN PLACE from `/home/packages/snobol4/exercism_snobol4/exercises` (`ALL.source`); no program of it is stored here.

THE ORACLE IS CSNOBOL4 (Lon 2026-12-08, `CONTRACT.tsv` oracle): the track is written for it (its `bin/verify-exercises` copies `.meta/example.sno` over
the stub and runs `snobol4 test.sno`). Its test harness uses three things SPITBOL lacks: case folding, `IO_FINDUNIT()` and the four-argument
`INPUT(.var, unit, options, file)`. They are met so that one text runs on CSNOBOL4, `sbl -bf` and SCRIP alike:

| | |
|---|---|
| case | every name outside a string literal upper-cased, and a string that is a DEFINE prototype, a `$( )` name or a goto for CODE (`sno_upcase.py --fold`; the whole conversion is `convert.py PRACTICE_DIR`, both kept at `/home/claude_president/.scratch/exercism`); `cmprep.sno` builds a label from DATATYPE's first letters, so its suffix is written `'.CMPREP'` |
| `IO_FINDUNIT()` | a SCRIP extension since SCRIP 9ed2348d94, CSNOBOL4's own algorithm (256 down to 20, a free unit) |
| `INPUT` | `inhale.sno` and `listtests.sno` call SPITBOL's three-argument form; `test.sno` includes `global.inc`, `is.inc`, `FENCE.inc`, `io.inc`, `assign.inc` first, and `io.inc` remaps `INPUT` to CSNOBOL4's form when it is not SPITBOL |
| `bq.sno` | CSNOBOL4's snolib file the tests include (defined, never called), copied into `corpus/snobol4/include` (Philip L. Budne, CSNOBOL4's licence) |

Each exercise is one entry, `practice/E/test`, run with the model solution standing as `E.sno`; its answer is the test run's report, cut twice from
CSNOBOL4 with identical results. matching-brackets prints nothing: its model solution jumps to `END` inside the code the test compiles, under CSNOBOL4 too
(triangle did the same at 4830193; upstream fixed it).

The suite runs in SCRIP's dialect spitbol (`compile_args`), against CSNOBOL4's answers: `inhale.sno` and `listtests.sno` call SPITBOL's `INPUT`, and SCRIP
refuses `OPSYN` of `INPUT` (error 248), so no include can remap it; `io.inc`'s SPITBOL branch runs there.

| | |
|---|---|
| entries | 24 |
| SCRIP 9ed2348d94 | 11 PASS m3, 11 PASS m4 (the 2026-12-08 cut) |
| SCRIP 1bdbcaede2 | 24 PASS m3, 24 PASS m4 (the 2026-12-10 cut) |
