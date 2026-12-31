#!/usr/bin/env node
// The test of the colour grammars, run outside VS Code: node tools/test.mjs [LANG...]
// It fails (exit code 1) when: a grammar of package.json does not load; a language configuration is not valid JSON; over the real sample files of a language more than
// MAX_PLAIN of the non-blank characters get no colour scope, or more than MAX_INVALID get an "invalid" scope; a Markdown fence of one of our languages is not handed to that
// language's grammar; or a hand-written expectation (tools/expect.mjs) finds a known piece of a known line under a wrong scope.
import fs from 'node:fs';
import path from 'node:path';
import { makeRegistry, tokenize, coverage, samplePath, HERE, EXT } from './lib.mjs';
import { EXPECT } from './expect.mjs';
const MAX_PLAIN = 0.02, MAX_INVALID = 0.01, MAX_FILE_PLAIN = 0.25;
const only = process.argv.slice(2);
const samples = JSON.parse(fs.readFileSync(path.join(HERE, 'samples.json'), 'utf8'));
const { registry, byLang, pkg } = makeRegistry();
let failed = 0;
const fail = (msg) => { failed++; console.log('FAIL  ' + msg); };
const pass = (msg) => console.log('ok    ' + msg);

// 1. the package: every file it names exists and parses
for (const l of pkg.contributes.languages) {
  if (!l.configuration) continue;
  try { JSON.parse(fs.readFileSync(path.join(EXT, l.configuration), 'utf8')); } catch (e) { fail('language configuration of ' + l.id + ': ' + e.message); }
}
const grammars = {};
for (const g of pkg.contributes.grammars) {
  try {
    const loaded = await registry.loadGrammar(g.scopeName);
    if (!loaded) throw new Error('no grammar came back');
    loaded.tokenizeLine('x', null);
    grammars[g.scopeName] = loaded;
  } catch (e) { fail('grammar ' + g.scopeName + ' (' + g.path + ') does not load: ' + e.message); }
}
pass(Object.keys(grammars).length + ' of ' + pkg.contributes.grammars.length + ' grammars load; ' + pkg.contributes.languages.length + ' languages declared');

// 2. real files: the share of characters without a colour
const fenceOf = { snobol4: 'snobol4', snobol: 'snobol4', spitbol: 'snobol4', scrip: 'snocone', snocone: 'snocone', rebus: 'rebus', icon: 'icon', unicon: 'icon', prolog: 'prolog', pascal: 'pascal', raku: 'raku' };
for (const lang of Object.keys(samples)) {
  if (only.length && !only.includes(lang)) continue;
  const g = grammars[byLang[lang]];
  if (!g) { fail(lang + ': no grammar to tokenise the sample files with'); continue; }
  const inside = lang === 'scriptix' ? (sc) => sc.some(s => s.startsWith('meta.embedded.block.')) : null;
  let all = 0, plain = 0, illegal = 0, badFiles = 0, fences = 0, fencesSeen = 0; const worst = [];
  // a listed file that is not on this machine is a failure, not a silent gap: the numbers would be of another set of files
  const missing = samples[lang].filter(f => !fs.existsSync(samplePath(f)));
  if (missing.length) { fail(lang + ': ' + missing.length + ' of the ' + samples[lang].length + ' listed sample files are not on this machine (first: ' + missing[0] + '); node tools/make-samples.mjs writes a new list'); continue; }
  for (const f of samples[lang]) {
    const text = fs.readFileSync(samplePath(f), 'utf8');
    let lines;
    try { lines = tokenize(g, text); } catch (e) { fail(lang + ': the grammar breaks on ' + f + ': ' + String(e.message || e).slice(0, 200)); break; }
    const c = coverage(lines, inside);
    all += c.all; plain += c.plain; illegal += c.illegal;
    if (c.all >= 200 && c.plain / c.all > MAX_FILE_PLAIN) { badFiles++; worst.push((100 * c.plain / c.all).toFixed(0) + '% ' + f); }
    if (lang === 'scriptix') {
      // every fence that names one of our languages must open an embedded block of that language on its next line
      const src = text.split(/\r?\n/);
      for (let i = 0; i < src.length; i++) {
        const m = /^ {0,3}(\x60{3,}|~{3,})[ \t]*([A-Za-z0-9]+)/.exec(src[i]);
        if (!m || !fenceOf[m[2].toLowerCase()]) continue;
        if (lines[i].some(k => k.sc.some(s => s.startsWith('meta.embedded.block.')))) continue;   // a fence line inside another block is text
        if (i + 1 >= src.length || /^ {0,3}(\x60{3,}|~{3,})\s*$/.test(src[i + 1])) continue;      // an empty block
        fences++;
        const wantScope = 'meta.embedded.block.' + fenceOf[m[2].toLowerCase()];
        if (lines[i + 1].some(k => k.sc.includes(wantScope))) fencesSeen++;
        else if (fences - fencesSeen <= 3) console.log('      fence not handed on: ' + f + ':' + (i + 1) + ' ' + src[i]);
      }
    }
  }
  const ps = all ? plain / all : 1, is = all ? illegal / all : 0;
  const line = lang.padEnd(9) + samples[lang].length + ' files, ' + all + ' non-blank characters' + (lang === 'scriptix' ? ' inside code blocks' : '') + ': ' + (100 * ps).toFixed(2) + '% without a colour, '
    + (100 * is).toFixed(2) + '% marked invalid, ' + badFiles + ' files over ' + (100 * MAX_FILE_PLAIN) + '%';
  if (!all || ps > MAX_PLAIN || is > MAX_INVALID || badFiles > samples[lang].length * 0.02) { fail(line); for (const w of worst.slice(0, 3)) console.log('      ' + w); } else pass(line);
  if (lang === 'scriptix') { const l2 = 'scriptix ' + fencesSeen + ' of ' + fences + ' code fences of our languages are handed to their grammar'; if (!fences || fencesSeen !== fences) fail(l2); else pass(l2); }
}

// 3. known lines, known scopes
for (const [lang, cases] of Object.entries(EXPECT)) {
  if (only.length && !only.includes(lang)) continue;
  const g = grammars[byLang[lang]];
  if (!g) { fail(lang + ': no grammar for the expectations'); continue; }
  let n = 0, bad = 0;
  for (const c of cases) {
    let lines;
    try { lines = tokenize(g, c.src); } catch (e) { bad++; fail(lang + ': the grammar breaks on an expectation text: ' + String(e.message || e).slice(0, 200)); continue; }
    for (const [ln, piece, scope, nth] of c.want) {
      n++;
      // the piece is one token, or several that stand side by side (a sigil and its name); every one of them must carry the scope
      const L = lines[ln - 1] || [], runs = [];
      for (let a = 0; a < L.length; a++) { let t = ''; for (let b = a; b < L.length && t.trim().length < piece.length; b++) { t += L[b].t; if (t.trim() === piece && L[a].t.trim() && L[b].t.trim()) runs.push(L.slice(a, b + 1)); } }
      const run = runs[(nth || 1) - 1], has = (sc) => sc.some(s => s === scope || s.startsWith(scope + '.'));
      const okay = run && run.every(t => has(t.sc));
      const k = run && (run.find(t => !has(t.sc)) || run[0]);
      if (!okay) { bad++; fail(lang + ': ' + JSON.stringify(c.src.split('\n')[ln - 1]) + ': ' + JSON.stringify(piece) + ' should be ' + scope + ', is ' + (k ? k.sc.slice(1).join(' ') || '(no scope)' : '(not a token of its own: ' + (lines[ln - 1] || []).map(t => t.t).filter(t => t.trim()).join('\u00b7') + ')')); }
    }
  }
  if (!bad) pass(lang.padEnd(9) + n + ' expectations on ' + cases.length + ' pieces of text hold');
}
console.log(failed ? 'FAILED: ' + failed + ' failures' : 'ALL PASS');
process.exit(failed ? 1 : 0);
