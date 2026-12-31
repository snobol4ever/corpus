# corpus / benchmarks / snobol4

The SNOBOL4 benchmarks, one text a program for SPITBOL, CSNOBOL4, Snoflake and SCRIP; demo/ holds those of the pattern demos.
`/home/harness/snobol4-bench.py` measures them.

A program reads on line 1 its rounds and on line 2 a limit in units of TIME(), 0 for none; its data follows.
With no input one round runs. It prints `rounds N` and `NAME result`; NAME.ref holds the output of one round.
NAME.input, where a program has data, begins with the two lines `1` and `0`, so `scrip NAME.sno < NAME.input` runs one round.
NAME.stack and NAME.heap are SPITBOL's -s and -d in KB.

A text is plain SNOBOL4: no binary `?`, no name that differs from another by case alone, results that do not depend on how a string counts characters.
CSNOBOL4 and Snoflake have no FENCE(pattern); a program that needs it says so by their error 5.
One round does the same work on every engine and is small enough for the slowest, about 10000 steps.
CHANGES.tsv tells what differs from each author's text.
