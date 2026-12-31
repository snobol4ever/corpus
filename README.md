# corpus

Programs for the SCRIP compiler of [snobol4ever](https://github.com/snobol4ever): donated packages, demos, benchmarks, include files. The unit tests are in the repository [tests](https://github.com/snobol4ever/tests).

    LANGUAGE/packages/NAME/        programs of others, one folder a package, with what each reference compiler prints for them
    LANGUAGE/demos/                larger programs that show the language
    LANGUAGE/benchmarks/           programs that measure speed
    LANGUAGE/include/              the files that programs include or import: snobol4/include, snocone/include
    LANGUAGE/programs/             other programs
    scriptix/demos/                programs in several languages
    jupyter/notebooks/, jupyter/demos/    notebooks for SCRIP's kernel
    editors/                       settings for VS Code, Sublime Text, Kate, Neovim, Helix and JupyterLab
    reference/                     grammars and descriptions of languages

LANGUAGE is snobol4, snocone, rebus, icon, unicon, prolog, pascal or raku. Perl 5 and NQP programs, which are fed to Raku, are in raku/packages.

In a package, ALL.csv has a row for each program; NAME.ref is the expected output, NAME.in the input. A package whose own authors ship NAME.out keeps that name. ALL.source names the
folder that holds the programs when they are not stored here.

SCRIP looks for this repository in S4E_CORPUS or /home/corpus, its tools look in $SCRIP_HOME/corpus.

Our own texts and programs are dedicated to the public domain (LICENSE). Each package of others keeps its own licence: NOTICE and the files in the package say which. What stands here may be given out again as long as its attribution goes with it; a work that may not be given out on such terms is not stored here.
