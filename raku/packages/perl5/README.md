# Perl 5 programs, as texts fed to the Raku parser

408 modules and scripts written in Perl 5. They are stored here to be read AS RAKU: Lon, 2026-12-20: "Raku, NQP, and Perl 5 programs
being fed into Raku. It will act like the oracle should act when SCRIP has the dialect switch turned on." The reference is Rakudo
v2026.05 (rakudo-m -c FILE): it refuses nearly every one within its first lines with a syntax error made for Perl 5 habits ("This
appears to be Perl code ...", "Unsupported use of ...", the heredoc's old form). The list the measure reads is
~/tests/raku/trees/perl5/LIST.tsv (switch --lang=raku).

## Where the texts come from

The library of perl 5.38.2 as Ubuntu installs it (package perl-modules-5.38, version 5.38.2-3.2ubuntu0.7, folder
/usr/share/perl/5.38.2: 1,154 *.pm and *.pl). 408 of them, spread over its folders: of each folder about 58 % chosen evenly from the
smallest to the largest file (a folder of three or fewer: all); only 10 of Unicode/Collate/Locale, 8 of unicore/To and 15 of
unicore/lib, whose files are all alike; no file over 200 KB. Each file keeps its name, its suffix and its folders below that root.
Nothing was changed in any file.

## Licence

Perl is Copyright (C) 1987-2023 by Larry Wall and others. It may be redistributed and modified under the terms of either the GNU
General Public License (version 1 or any later version) or the "Artistic License" which comes with Perl. A few modules and the
Unicode tables (unicore/) carry terms of their own (Expat, Unicode, zlib ...): the file COPYRIGHT here is the copyright file of the
Ubuntu package, which names the terms file by file. The corpus's own dedication (CC0, see NOTICE at the corpus's root) does not
cover these files.
