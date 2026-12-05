# matrixmike_tests

SnoMatrix: https://github.com/MatrixMike/snobol4Tests.
Licence: none stated; no program of it is stored in the corpus. Version 3003bbd (2019-01-07). Read IN PLACE from `/home/packages/snobol4/matrixmike_tests` (`ALL.source`); no program of it is stored here.

The programs were CONVERTED IN PLACE by `sno_upcase_edition.py` (Lon 2026-11-15: "You can uppercase the keywords and function names" / "Just do a simple
regex conversion instead. Keep the spacing identical." / one folder a collection): DOS line ends made LF; built-in function names, keywords, the predefined
names, the goto letters and END, RETURN, FRETURN, NRETURN in upper case; an angle-bracket subscript with square brackets; a column-one `;`, `#`, `!` or `|`
comment mark written `*`. One character for one; every string literal and user name is left as written.

| | |
|---|---|
| programs read | 18 |
| rows | 6, each answer `NAME.out` cut twice from `sbl -bf` with identical results |
| declared out | 5 `NO_ORACLE_ANSWER` in `EXCLUDED.tsv`: 3 the oracle ends with an error; 2 answer differently on two runs |
| owed | 7: 5 read standard input the collection ships none for; 2 print nothing on standard output |
| never run | 1, screened out before the census: `test9.sno` (it calls HOST(1)) |

No SCRIP reading was taken at the cut (Lon 2026-11-14: host the container with the oracle's answers, the grading comes later); the cycle grades it.
Built by `util_build_package_suite.py corpus/packages/snobol4/matrixmike_tests --lang snobol4 --mine CENSUS.tsv --twice` (the grader 2026-11-15).

## RE-CUT 2026-11-15: AN ERROR FROM THE ORACLE IS AN ANSWER

Lon, 2026-11-15 13:3x CST, in the grader's window, verbatim: "go scrutinize all excluded SNOBOL4 programs. SNOBOL4 should be rock solid." / "You do
realize when the oracle produces and error then SCRIP should produce the same error. Yes? Do you get that?" So `CONTRACT.tsv` says `fatal gradable`
and the package was cut again from `sbl -bf`, twice, with `--mine-silent-rc`. THE COUNTS ABOVE THIS SECTION ARE THE FIRST CUT'S; THESE STAND:

| | |
|---|---|
| rows | 10: 6 print an answer; 2 end with SPITBOL's run-time error and are graded on its text and exit status; 2 print nothing and are graded by exit status |
| declared out | 3 `NO_ORACLE_ANSWER` in `EXCLUDED.tsv`: 3 answer differently on two runs |
| owed | 5 read standard input and the collection ships no input for them |
| never run | 1, screened out before the census (a network connection, a shell command, the host) |

## The inputs (2026-11-16 00:xx CST, on Lon's word of 2026-11-15 23:1x: "Write inputs of ours")

5 program(s) of this package read standard input and none ships with it; each is fed `NAME.in`, beside its path in this folder, and every answer is still the oracle's (`sbl -bf`).
THE PROGRAM'S OWN DATA (the lines after its END, which `sbl -r` reads as input and the oracle's `-bf` run does not): `sudoku.sno`.
OURS, written by the grader to exercise the program as its code reads (a few lines of text, numbers, a name, moves of a game, statements to run): `fcounts.sno`, `test2.sno`, `test4.sno`, `url2.sno`.

## initialv is a container (2026-12-05)

`initialv.sno` has no END line and is spliced by `-INCLUDE` into `initialv_driver.sno`, the entry that grades it; an END written in it would end its includer (Lon 2026-12-05: "Make sure you write END lines in all those programs that could be useful to run."). It is an INCLUDED_BY line of `CONTAINERS.tsv` (`util_container_or_library.py verify` re-derives it), its entry, empty answer and `ALL.rc` line are out (`ALL.rc` held only it and is removed), `ALL.csv` is renumbered and `PARTITION.tsv` built again at its own params (designer_03's second END list, ruled by officer_02).
