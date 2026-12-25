#!/usr/bin/env node
// Working tool: node show.mjs LANG FILE [FROM [TO]] : prints each token of the lines with its scopes (the root scope left out).
import fs from 'node:fs';
import { makeRegistry, tokenize } from './lib.mjs';
const [lang, file, from, to] = process.argv.slice(2);
const { registry, byLang } = makeRegistry();
const g = await registry.loadGrammar(byLang[lang] || lang);
const text = file === '-' ? fs.readFileSync(0, 'utf8') : fs.readFileSync(file, 'utf8');
const lines = tokenize(g, text);
const a = Number(from || 1), b = Number(to || (from ? from : lines.length));
for (let i = a; i <= Math.min(b, lines.length); i++) {
  console.log(i + ': ' + lines[i - 1].map(k => k.t).join(''));
  for (const k of lines[i - 1]) if (k.t.trim()) console.log('      ' + JSON.stringify(k.t).padEnd(22) + ' ' + k.sc.slice(1).join(' '));
}