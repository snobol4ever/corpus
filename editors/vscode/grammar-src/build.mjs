#!/usr/bin/env node
// Writes syntaxes/NAME.tmLanguage.json from the grammar sources of this folder: node grammar-src/build.mjs [NAME...]
import fs from 'node:fs';
import path from 'node:path';
const here = path.dirname(new URL(import.meta.url).pathname);
const out = path.join(here, '..', 'syntaxes');
const all = fs.readdirSync(here).filter(f => f.endsWith('.mjs') && !['build.mjs', 'util.mjs', 'sno-common.mjs', 'words.json'].includes(f)).map(f => f.slice(0, -4));
const want = process.argv.slice(2).length ? process.argv.slice(2) : all;
for (const name of want) {
  const mod = await import(path.join(here, name + '.mjs'));
  const list = mod.default.scopeName ? { [name]: mod.default } : mod.default;   // one source may give several grammars
  for (const [n, g] of Object.entries(list)) {
    const doc = { '$schema': 'https://raw.githubusercontent.com/martinring/tmlanguage/master/tmlanguage.json', comment: 'Written by grammar-src/build.mjs from grammar-src/' + name + '.mjs; change the source, not this file.', ...g };
    fs.writeFileSync(path.join(out, n + '.tmLanguage.json'), JSON.stringify(doc, null, 1) + '\n');
    console.log('wrote', n + '.tmLanguage.json', JSON.stringify(doc).length, 'bytes');
  }
}
