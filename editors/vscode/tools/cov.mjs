#!/usr/bin/env node
// Working tool: node cov.mjs LANG [TOP] [LIMIT] : share of characters without a colour scope over the sample files, and the most frequent such pieces.
import fs from 'node:fs';
import path from 'node:path';
import { makeRegistry, tokenize, coverage, samplePath, HERE } from './lib.mjs';
const lang = process.argv[2], top = Number(process.argv[3] || 30), limit = Number(process.argv[4] || 1e9);
const samples = JSON.parse(fs.readFileSync(path.join(HERE, 'samples.json'), 'utf8'));
const { registry, byLang } = makeRegistry();
const g = await registry.loadGrammar(byLang[lang]);
if (!g) { console.log('NO GRAMMAR for', lang); process.exit(1); }
let all = 0, plain = 0, illegal = 0; const words = new Map(); const worst = []; const t0 = Date.now();
const inside = lang === 'scriptix' ? (sc) => sc.some(s => s.startsWith('meta.embedded.block.')) : null;
for (const f of samples[lang].slice(0, limit)) {
  const text = fs.readFileSync(samplePath(f), 'utf8');
  const c = coverage(tokenize(g, text), inside);
  all += c.all; plain += c.plain; illegal += c.illegal;
  for (const [w, n] of c.words) words.set(w, (words.get(w) || 0) + n);
  worst.push([c.all ? c.plain / c.all : 0, c.all ? c.illegal / c.all : 0, c.all, f]);
}
console.log(lang, 'files', Math.min(limit, samples[lang].length), 'chars', all, 'no-colour', (100 * plain / all).toFixed(2) + '%', 'invalid', (100 * illegal / all).toFixed(2) + '%', (Date.now() - t0) + 'ms');
console.log([...words].sort((a, b) => b[1] - a[1]).slice(0, top).map(([w, n]) => n + ':' + JSON.stringify(w)).join('  '));
worst.sort((a, b) => (b[0] + b[1]) - (a[0] + a[1]));
for (const w of worst.slice(0, 5)) console.log((100 * w[0]).toFixed(1) + '% no-colour', (100 * w[1]).toFixed(1) + '% invalid', w[2], w[3]);