# mdhender_sil

SnoSil: the 22 SNOBOL4 test programs of Michael D Henderson's SIL interpreter in Go (https://github.com/mdhender/sil at 398c46e,
`internal/programs/sno`; BSD 2-Clause), read IN PLACE from `/home/packages/snobol4/mdhender_sil` (`ALL.source`). No program
of it is stored here.

| | |
|---|---|
| programs | 22 |
| rows | 13, each answer `NAME.out` cut twice from `sbl -bf` with identical results |
| declared out | 8 `NO_ORACLE_ANSWER` in `EXCLUDED.tsv`: 6 the oracle ends with an error (they are the collection's error cases: an undefined label, an undefined function, the statement limit, a stack overflow, and two that redefine a system function), 2 that answer differently on two runs |
| owed | 1, `noend.sno`: nothing on standard output, its error is on standard error alone |

MEASURED 2026-11-15: all 13 answers equal the collection's own `NAME.out` byte for byte. CHANGED IN PLACE (skill snobol4 section 7, Lon 2026-11-14: an angle-bracket subscript is rewritten with square brackets where the package lives; the cqo 2026-11-15, row snobol4-sil-doors-and-sieve-spell-their-subscripts-with-square-brackets): `doors.sno` and `sieve.sno` spell `NAME<...>` as `NAME[...]`, one character for one (2 and 3 lines), since SCRIP refuses the angle form by the ruling of 2026-10-02; `sbl -bf` answers the same bytes for both spellings, each cut twice, equal to `doors.out` and `sieve.out`, so no answer moved. No SCRIP reading was taken at the cut (Lon
2026-11-14: host the container with the oracle's answers, the grading comes later); the cycle grades it. Built by
`util_build_package_suite.py corpus/packages/snobol4/mdhender_sil --lang snobol4 --mine CENSUS.tsv --twice` (the grader 2026-11-15).

## RE-CUT 2026-11-15: AN ERROR FROM THE ORACLE IS AN ANSWER

Lon, 2026-11-15 13:3x CST, in the grader's window, verbatim: "go scrutinize all excluded SNOBOL4 programs. SNOBOL4 should be rock solid." / "You do
realize when the oracle produces and error then SCRIP should produce the same error. Yes? Do you get that?" So `CONTRACT.tsv` says `fatal gradable`
and the package was cut again from `sbl -bf`, twice, with `--mine-silent-rc`. THE COUNTS ABOVE THIS SECTION ARE THE FIRST CUT'S; THESE STAND:

| | |
|---|---|
| rows | 20: 14 print an answer; 4 end with SPITBOL's run-time error and are graded on its text and exit status; 1 are refused at compile time (exit 231) and are graded on the line and code of each diagnostic; 1 print nothing and are graded by exit status |
| declared out | 2 `NO_ORACLE_ANSWER` in `EXCLUDED.tsv`: 2 answer differently on two runs |

## Re-cut 2026-11-16 01:xx CST (the grader)

Entries added: `charcode`, `stackover`. Each ends with SPITBOL's error and had read DIFFERS-BETWEEN-RUNS only because SPITBOL prints its three throughput lines (`stmt / microsec`, `millisec`, `second`) when a run takes 1 ms or more; those lines are its clock and are not graded (harness 71a90580f, skill snobol4 7). Every landed answer is byte-identical.

## The checkout differs from its upstream (2026-12-05)

`internal/programs/sno/noend.sno` gains one line, `END`, at its end, in place in the unhosted checkout under `/home/packages/snobol4/mdhender_sil` (Lon 2026-12-05 10:2x CST, in the grader's window, verbatim: "Make sure you write END lines in all those programs that could be useful to run." / "We do not expect and END in SCRIP."). SCRIP ends a program at the end of its text, and sbl -bf asks for the END line, so the line lets the oracle answer the program SCRIP runs. `noend.out` is cut again from sbl -bf, twice alike, rc 0 (`this never gets compiled`), and `noend_driver.out` with -D1, twice alike: the program now ends at the END of the file it includes, so its dump reads `&FILE = 'noend.sno'` and `&LINE = 15`. SCRIP 76613054e2 answers both byte for byte.
