#!/bin/bash
# Shows that the test fails when it should: four spoiled copies of the package's grammars, one fault each; every one must end with exit code 1. Run: bash tools/test-bites.sh
cd "$(dirname "$0")" || exit 1
T=$(mktemp -d "${TMPDIR:-/tmp}/scrip-grammar-bites.XXXXXX"); trap 'rm -rf "$T"' EXIT
spoil() { rm -rf "$T/x"; mkdir "$T/x"; cp -r ../package.json ../syntaxes ../language-configuration "$T/x/"; }
bad=0
run() { SCRIP_EXT_DIR="$T/x" node test.mjs "$2" > "$T/out" 2>&1; code=$?; echo "== $1: exit code $code"; grep -m2 FAIL "$T/out" | cut -c1-220; [ "$code" = 1 ] || bad=1; }
spoil; sed -i 's/"match": "\\\\A#!\.\*\$"/"match": "(unclosed"/' "$T/x/syntaxes/icon.tmLanguage.json"; run "a grammar with a broken regular expression (Icon)" icon
spoil; node -e 'const fs=require("fs"),f=process.argv[1];const g=JSON.parse(fs.readFileSync(f));g.repository.code.patterns=g.repository.code.patterns.slice(0,9);fs.writeFileSync(f,JSON.stringify(g))' "$T/x/syntaxes/prolog.tmLanguage.json"; run "a grammar that leaves much text without a colour (Prolog, its rules cut short)" prolog
spoil; sed -i 's/comment\.line\.asterisk\.sno/string.unquoted.sno/' "$T/x/syntaxes/snobol4.tmLanguage.json"; run "a known line under a wrong scope (SNOBOL4 comment lines scoped as strings)" snobol4
spoil; node -e 'const fs=require("fs"),f=process.argv[1];const g=JSON.parse(fs.readFileSync(f));g.patterns=g.patterns.filter(p=>!/prolog/.test(p.begin));fs.writeFileSync(f,JSON.stringify(g))' "$T/x/syntaxes/scrip-fences.tmLanguage.json"; run "a Markdown fence not handed to its language (Prolog fences removed)" scriptix
if [ $bad = 0 ]; then echo "the test failed on every spoiled copy, as it should"; else echo "THE TEST PASSED ON A SPOILED COPY"; fi
exit $bad
