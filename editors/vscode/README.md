# SCRIP for VS Code

One VS Code package (`scrip.scrip`) for the languages the SCRIP compiler reads. It holds two things:

- **Syntax colours** (TextMate grammars) and editing rules (comments, brackets, closing pairs, words) for SNOBOL4, Snocone, Rebus, Icon and Unicon, Prolog, Pascal, Raku,
  and SCRIP documents (Markdown files whose code blocks are programs in those languages). These need nothing but VS Code.
- **The glue to the compiler**: the language client (`lsp_client.js`, starts `scrip --lsp`), the debugger (`dap_proxy.js`, starts `scrip --dap`), the command "SCRIP: Run file" with its task
  and problem matchers, and the notebook cell language that follows a cell's `%%Language` line (`extension.js`). These need the `scrip` binary; the setting `scrip.path` names it
  (`/home/install/bin/scrip` when not set). Where that file does not exist, VS Code shows one warning at start and the colours still work.

| Language | VS Code id | File endings | Grammar | Source of the grammar |
|---|---|---|---|---|
| SNOBOL4, SPITBOL | `snobol4` | `.sno` `.spt` `.sbl` `.inc` | `syntaxes/snobol4.tmLanguage.json` | `grammar-src/snobol4.mjs`, `sno-common.mjs` |
| Snocone | `snocone` | `.sc` | `syntaxes/snocone.tmLanguage.json` | `grammar-src/snocone.mjs`, `sno-common.mjs` |
| Rebus | `rebus` | `.reb` | `syntaxes/rebus.tmLanguage.json` | `grammar-src/rebus.mjs` |
| Icon, Unicon | `icon` | `.icn` | `syntaxes/icon.tmLanguage.json` | `grammar-src/icon.mjs` |
| Prolog | `prolog` | `.pl` `.pro` `.prolog` `.plt` | `syntaxes/prolog.tmLanguage.json` | `grammar-src/prolog.mjs` |
| Pascal | `pascal` | `.pas` `.p` `.pp` `.lpr` `.dpr` | `syntaxes/pascal.tmLanguage.json` | `grammar-src/pascal.mjs` |
| Raku | `raku` | `.raku` `.rakumod` `.rakutest` `.rakudoc` `.p6` `.pl6` `.pm6` | `syntaxes/raku.tmLanguage.json` | `grammar-src/raku.mjs` |
| SCRIP document (SCRIPtix) | `scriptix`, and every Markdown file | `.scrip`, `.md` | `syntaxes/scriptix.tmLanguage.json`, `syntaxes/scrip-fences.tmLanguage.json` | `grammar-src/markdown.mjs` |

The file endings are those of the compiler's own table (`src/driver/exts.c`), and `.inc` for SNOBOL4 include files.
The language id `scrip` (no file ending, no grammar) is the one a notebook cell has before its `%%Language` line is read.

## SCRIP documents

A SCRIP document (SCRIPtix) is a Markdown file whose fenced code blocks are programs. The block's first word after the fence names its language, in any case of letters, as the compiler reads it
(`src/driver/polyglot.c`): `snobol4` `snobol` `spitbol`, `snocone` `scrip`, `rebus`, `icon` `unicon`, `prolog`, `pascal`, `raku`. The package colours such a block by its language in every Markdown
file (`.md` stays VS Code's Markdown, with its preview) and in `.scrip` files. Blocks of other languages stay as VS Code colours them.

## File endings shared with other languages

VS Code gives a file ending to the package that registered it last, so with this package installed:

- `.pl` opens as Prolog, not Perl. To give it back to Perl put `"files.associations": { "*.pl": "perl" }` in the settings (of the user, or of one folder).
- `.inc` opens as SNOBOL4 (include files); `.sc` as Snocone; `.p` and `.pp` as Pascal. The same settings line, with the other language's id, gives an ending back.
- Raku: VS Code has a built-in Raku grammar; this package's grammar takes its place for the language id `raku`.

A file without a known ending is recognised by its first line where that is safe (`#!` lines, `-INCLUDE`, `:- module(`, `program Name;`, `use v6`).

## Build, test, install

All commands are run in this folder (`editors/vscode`). They need Node.js; the test and the packing fetch their own packages with npm.

**Build the grammars.** Each grammar is a readable source, `grammar-src/NAME.mjs`; change the source, never the JSON.

    node grammar-src/build.mjs                 # writes syntaxes/*.tmLanguage.json (or: npm run build-grammars)
    node tools/extract-builtins.mjs            # only when the compiler's tables of names changed: writes grammar-src/words.json

`grammar-src/words.json` holds the names taken from the compiler's own tables (built-in functions, Pascal's system types, Prolog's built-ins, Raku's methods);
`tools/extract-builtins.mjs` reads them from the compiler's source folder (`$SCRIP_SRC`, or `~/claude_president/src`).

**Test.** The test runs outside VS Code with the packages `vscode-textmate` and `vscode-oniguruma` (the engine VS Code itself colours with) and VS Code's own Markdown grammar
(`/usr/share/code/...`, or the file `VSCODE_MARKDOWN_GRAMMAR` names).

    (cd tools && npm ci)                       # once: the two packages, into tools/node_modules (not kept in git)
    node tools/test.mjs                        # exit code 0 and a last line ALL PASS; node tools/test.mjs raku for one language
    bash tools/test-bites.sh                   # the test run on four spoiled copies of the grammars: each must fail

The test fails when a grammar or a language configuration named in `package.json` does not load; when, over the real sample files of a language, more than 2% of the non-blank characters
get no colour scope or more than 1% are marked invalid; when a Markdown fence of one of these languages is not handed to its grammar; or when a hand-written expectation
(`tools/expect.mjs`: a known piece of a known line and the scope it must have) does not hold.
The sample files are listed in `tools/samples.json`: files of this repository, and the compiler's own programs and test programs as they stand on the project's machine
(`$SCRIP_HOME/claude_president`, `$SCRIP_HOME/oracles`, `$SCRIP_HOME/harness`; `SCRIP_HOME` is `/home` when it is not set). A listed file that is missing makes the test fail; `node tools/make-samples.mjs` writes a new list from what the machine has,
and a new list gives other numbers. `node tools/show.mjs LANGUAGE FILE [FROM [TO]]` prints each token of a file with its scopes; `node tools/cov.mjs LANGUAGE` the most frequent pieces without a colour.

**Pack and install.**

    npx --yes @vscode/vsce package --allow-missing-repository --skip-license -o scrip-0.2.0.vsix
    code --install-extension scrip-0.2.0.vsix
    code --uninstall-extension scrip.scrip-languages    # only where that earlier colours-only package is installed: both declare the same languages
    code --list-extensions --show-versions              # shows scrip.scrip@0.2.0

The packed file holds `package.json`, `extension.js`, `lsp_client.js`, `dap_proxy.js`, `syntaxes/`, `language-configuration/` and the language client's packages in `node_modules/`;
`grammar-src/` and `tools/` stay out of it (`.vscodeignore`).

## What is not coloured, said plainly

- A TextMate grammar reads tokens, not meaning: a user's function and a user's variable are told apart only by the `(` that follows, and no name is checked against its declaration.
- SNOBOL4: text after the `END` label is coloured as program text; a continuation line that continues a goto field or a `DEFINE` prototype is coloured as a plain statement.
- Icon: the preprocessor's `$ifdef` branches are all coloured as live code.
- Prolog: a clause head is recognised in column 1 only; operators a program declares with `op/3` are not known; a quoted atom or string runs to the end of its line unless the line ends with a backslash.
- Pascal: nested comments are not followed; a type name is recognised where its declaration starts a line with `Name = record|class|array|...`.
- Raku: a bare `/.../` is taken for a regex only where a term is expected (after `~~`, `(`, `,`, `=`, `when`, `if`, `grep` and the like); `<a b c>` likewise; heredocs are followed for `q:to/NAME/` forms;
  user-declared operators and `Q` forms with doubled or unusual brackets are not followed; inside regexes the colouring is approximate.
- SCRIP documents: nothing but the fenced blocks differs from Markdown.
