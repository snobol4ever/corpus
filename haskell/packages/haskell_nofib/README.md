# haskell_nofib -- nofib

135 entries. The programs, their inputs and their licence stay in the root that ALL.source names; this folder holds names, paths and answers alone.

Each program runs at nofib's fast size, else its normal size (ALL.args), and reads the tree's own input file (ALL.stdin). The run-time options of nofib's
Makefiles (+RTS ...) are not given. The two shootout programs whose input nofib makes at build time read the Benchmarks Game's input instead, and banner reads
its template.

Each answer is the ORACLE's (ghc 9.14.2), asked twice and alike. Ask them all again and compare:

    SCRIP=/home/harness/oracle JOBS=4 /home/harness/t haskell_nofib

WITNESS.tsv sets the output that the tree brings beside each answer: 104 the same, 1 different, 30 with none.

EXCLUDED.tsv names the 37 programs that are no entry: 9 BUILD_FAILS, 2 C_INTERFACE_RULED_OUT_BY_LON, 26 NEEDS_PACKAGE.
