# rust_benchgame -- the Benchmarks Game in Rust

18 entries. The programs, their inputs and their licence stay in the root that ALL.source names; this folder holds names, paths and answers alone.

Each program runs at the game's own test size (ALL.args) and reads the game's input on standard input where it takes one (ALL.stdin).

Each answer is the ORACLE's (rustc 1.101.0 (4fe83d837 2026-12-22)), asked twice and alike. Ask them all again and compare:

    SCRIP=/home/harness/oracle JOBS=4 /home/harness/t rust_benchgame

WITNESS.tsv sets the output that the tree brings beside each answer: 18 the same, 0 different, 0 with none.

EXCLUDED.tsv names the 43 programs that are no entry: 1 BUILD_FAILS, 3 C_INTERFACE_RULED_OUT_BY_LON, 39 NEEDS_PACKAGE.
