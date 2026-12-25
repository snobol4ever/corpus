# NQP programs, as texts fed to the Raku parser

342 programs written in NQP ("Not Quite Perl", the language Rakudo itself is written in). They are stored here to be read AS RAKU:
Lon, 2026-12-20: "Raku, NQP, and Perl 5 programs being fed into Raku. It will act like the oracle should act when SCRIP has the dialect
switch turned on." The reference is Rakudo v2026.05 (rakudo-m -c FILE): an NQP text is mostly taken as Raku up to a name only NQP knows
("Could not find nqp::hash, did you forget 'use nqp;' ?"); a few compile, a few get a syntax error of Raku.
The list the measure reads is ~/tests/raku/trees/nqp/LIST.tsv (switch --lang=raku).

## Where the texts come from

The source tree of Rakudo v2026.05 as it is built (rakudo-2026.05 with its nqp 2026.05 and MoarVM 2026.05 inside). Each file keeps its
name, its suffix and its folders below the tree's root:

| folder | texts | what |
|---|---|---|
| src/ | 81 | Rakudo's own NQP sources (src/Perl6, src/Raku, src/vm/moar, src/Perl6/Metamodel, src/Perl6/bootstrap.c ...) |
| nqp/t/ | 153 | NQP's test suite (*.t) |
| nqp/src, nqp/examples, nqp/tools | 104 | NQP's own sources: src/NQP, src/HLL, src/QAST, src/QRegex, src/how, src/core, src/vm/{moar,jvm,js}; examples/ |
| nqp/MoarVM/ | 1 | lib/MAST/Nodes.nqp |
| 3rdparty/nqp-configure/, tools/ | 3 | the build's NQP scripts |

Left out: the folders gen/ (generated files that repeat src/), the 8 files over 200 KB (src/Perl6/Actions.nqp, Grammar.nqp, World.nqp,
bootstrap.c/BOOTSTRAP.nqp, src/Raku/Grammar.nqp, src/vm/moar/dispatchers.nqp, nqp/MoarVM/lib/MAST/Ops.nqp, nqp/src/vm/jvm/QAST/Compiler.nqp)
and one file that is a second copy (nqp/3rdparty/nqp-configure/bin/make.nqp). Nothing was changed in any file.

## Licence

Rakudo, NQP, nqp-configure and MoarVM are distributed under the Artistic License 2.0; the file LICENSE here is Rakudo's copy of it
(Copyright (c) 2000-2006, The Perl Foundation). The texts are copyright of their authors (Rakudo: The Perl Foundation / the Raku
contributors, see Rakudo's CREDITS; MoarVM: Jonathan Worthington and others). The corpus's own dedication (CC0, see NOTICE at the
corpus's root) does not cover these files.
