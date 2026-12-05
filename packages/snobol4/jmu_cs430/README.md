# jmu_cs430

SnoJmu: the 42 SNOBOL4 teaching programs of a James Madison University course, CS430
(https://users.cs.jmu.edu/adamses/Web/CS430/CodeExamples/Snobol/ 30 programs, and .../CS430/Lectures/snobol4p/ 12; fetched 2026-11-15;
no licence stated), read IN PLACE from `/home/packages/snobol4/jmu_cs430` (`ALL.source`). No program of it is stored here.

The programs came with DOS line ends, which SPITBOL refuses as an illegal character, and many are in lower case. So they were
CONVERTED IN PLACE by `sno_upcase_edition.py` (Lon 2026-11-15: "You can uppercase the keywords and function names" / "Just do a simple
regex conversion instead. Keep the spacing identical."): line ends made LF, each `.SNO` extension written `.sno`, and built-in function
names, keywords, the predefined names, the goto letters and END, RETURN, FRETURN, NRETURN in upper case, an angle-bracket subscript
with square brackets; one character for one, every string literal and user name left as written.

| | |
|---|---|
| programs | 42 |
| rows | 20, each answer `NAME.out` cut twice from `sbl -bf` with identical results (12 answered before the case conversion) |
| declared out | 11 `NO_ORACLE_ANSWER` in `EXCLUDED.tsv`: 7 the oracle ends with an error, 3 give no answer inside 60 s, 1 answers differently on two runs |
| owed | 11: 10 read standard input and the collection ships no input for them, 1 prints nothing |

No SCRIP reading was taken at the cut (Lon 2026-11-14); the cycle grades it. Built by
`util_build_package_suite.py corpus/packages/snobol4/jmu_cs430 --lang snobol4 --mine CENSUS.tsv --twice` (the grader 2026-11-15).

## RE-CUT 2026-11-15: AN ERROR FROM THE ORACLE IS AN ANSWER

Lon, 2026-11-15 13:3x CST, in the grader's window, verbatim: "go scrutinize all excluded SNOBOL4 programs. SNOBOL4 should be rock solid." / "You do
realize when the oracle produces and error then SCRIP should produce the same error. Yes? Do you get that?" So `CONTRACT.tsv` says `fatal gradable`
and the package was cut again from `sbl -bf`, twice, with `--mine-silent-rc`. THE COUNTS ABOVE THIS SECTION ARE THE FIRST CUT'S; THESE STAND:

| | |
|---|---|
| rows | 25: 20 print an answer; 3 end with SPITBOL's run-time error and are graded on its text and exit status; 1 are refused at compile time (exit 231) and are graded on the line and code of each diagnostic; 1 print nothing and are graded by exit status |
| declared out | 6 `NO_ORACLE_ANSWER` in `EXCLUDED.tsv`: 3 answer differently on two runs; 3 give no answer inside 60 s |
| owed | 11 read standard input and the collection ships no input for them |

## The inputs (2026-11-16 00:xx CST, on Lon's word of 2026-11-15 23:1x: "Write inputs of ours")

13 program(s) of this package read standard input and none ships with it; each is fed `NAME.in`, beside its path in this folder, and every answer is still the oracle's (`sbl -bf`).
OURS, written by the grader to exercise the program as its code reads (a few lines of text, numbers, a name, moves of a game, statements to run): `CodeExamples/EXAMPLE.sno`, `CodeExamples/FINAL.sno`, `CodeExamples/FINAL2.sno`, `CodeExamples/FINAL3.sno`, `CodeExamples/SECOND.sno`, `CodeExamples/areplace2.sno`, `CodeExamples/myTry.sno`, `CodeExamples/myplace.sno`, `CodeExamples/vowels.sno`, `CodeExamples/vowels2.sno`, `snobol4p/CODE.sno`, `snobol4p/richter.sno`, `snobol4p/test4.sno` (and `snobol4p/quest1.sno`, below).

## `snobol4p/quest1.sno` WRITES EACH OF ITS NAMES IN ONE SPELLING (2026-12-05 CST, on Lon's word that morning in the president's window: "The case must match in SPITBOL, we are case sensitive. So fix programs that have a bug with referencing two versions of the variable using sperate spellings due to lower/upper case differences.")

THE CHECKOUT DIFFERS FROM ITS UPSTREAM in this one file, `/home/packages/snobol4/jmu_cs430/snobol4p/quest1.sno` (225 bytes before and after; the original is the origin's, as fetched 2026-11-15): the program was written for a SNOBOL4 that folds case, and it assigns `Number`, `Digit` and `Count` and then reads `number`, `digit` and `count`, which `sbl -bf` takes for three other, null variables, so its loop never ends (the row of `EXCLUDED.tsv` and of `ALL.omit` that read DOES-NOT-END). Three lines are changed, one character for one, each name written as its first assignment spells it: `again       Number Digit =`, `Count = Count + 1`, `OUTPUT = Count`. It is read standard input, fed `snobol4p/quest1.in`, OURS, one line of 19 characters holding eight digits (`abc 123 def 4567 x9`); `sbl -bf` twice answers `8`, and the entry is graded on it. `snobol4p/fowler.sno` stays out: its label `LBLprintResults` is reached as `LBLPRINTrESULTS` and a name is misspelled beside, `volwPattern` for `vowelPattern`.

## `snobol4p/richter.sno` WRITES ITS LABEL QEND IN ONE SPELLING (2026-12-05 CST, on Lon's word that morning in the president's window: "The case must match in SPITBOL, we are case sensitive. So fix programs that have a bug with referencing two versions of the variable using sperate spellings due to lower/upper case differences.")

THE CHECKOUT DIFFERS FROM ITS UPSTREAM in this one more file, `/home/packages/snobol4/jmu_cs430/snobol4p/richter.sno` (the original is the origin's, as fetched 2026-11-15; one line, `read  line = INPUT  :F(Qend)`, is changed by one character): the label is written `qend` and the goto `F(Qend)`, which `sbl -bf` reads as another, undefined label (ERROR 038 at line 5, after the program's own input ends). The goto is written `F(qend)`, nothing else changed. It is fed `snobol4p/richter.in`, OURS as before; `richter.out` is cut again from `sbl -bf`, twice alike, and ends with the program's own last line, ` this program has terminated`.
