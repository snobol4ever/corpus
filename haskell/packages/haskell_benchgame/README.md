# haskell_benchgame -- the Benchmarks Game in Haskell

20 entries. The programs, their inputs and their licence stay in the root that ALL.source names; this folder holds names, paths and answers alone.

Each program runs at the game's own test size (ALL.args) and reads the game's input on standard input where it takes one (ALL.stdin).

Each answer is the ORACLE's (ghc 9.14.2), asked twice and alike. Ask them all again and compare:

    SCRIP=/home/harness/oracle JOBS=4 /home/harness/t haskell_benchgame

WITNESS.tsv sets the output that the tree brings beside each answer: 19 the same, 1 different, 0 with none.

EXCLUDED.tsv names the 18 programs that are no entry: 1 C_INTERFACE_RULED_OUT_BY_LON, 17 NEEDS_PACKAGE.
