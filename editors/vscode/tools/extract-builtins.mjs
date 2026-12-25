#!/usr/bin/env node
// Reads the compiler's own tables of names (read only) and writes grammar-src/words.json, which the grammar sources read when they are built.
// The compiler's source folder is $SCRIP_SRC, or ~/claude_president/src when that is not set.
//   src/runtime/builtins.inc            the one table of built-ins, a row per name and vocabulary (sno, icn, pas, rk, rkm, pl)
//   src/parsers/prolog/prolog_stands.inc the Prolog built-ins that stand
//   src/parsers/pascal/pascal_systypes.inc the type names of Pascal's system unit
import fs from 'node:fs';
const C = (process.env.SCRIP_SRC || process.env.HOME + '/claude_president/src') + '/';
const voc = {};
for (const line of fs.readFileSync(C + 'runtime/builtins.inc', 'utf8').split('\n')) {
  const m = /^BT_ROW\(\s*\d+\s*,\s*(\w+)\s*,\s*"((?:[^"\\]|\\.)*)"/.exec(line);
  if (m) (voc[m[1]] = voc[m[1]] || new Set()).add(m[2]);
}
const quoted = (file, re) => { const s = new Set(); for (const m of fs.readFileSync(C + file, 'utf8').matchAll(re)) s.add(m[1]); return s; };
const word = /^[A-Za-z][A-Za-z0-9_]*$/, rakuWord = /^[A-Za-z][A-Za-z0-9_]*(?:-[A-Za-z][A-Za-z0-9_]*)*$/;
const out = {
  sno: [...voc.sno].filter(n => /^[A-Z][A-Z0-9]*$/.test(n)),
  icn: [...voc.icn].filter(n => word.test(n) && !n.startsWith('ICN_')),
  pas: [...new Set([...voc.pas].map(n => n.replace(/^__pas_/, '').toLowerCase()).filter(n => word.test(n)))],
  pasTypes: [...quoted('parsers/pascal/pascal_systypes.inc', /"([A-Za-z][A-Za-z0-9_]*)"/g)].map(n => n.toLowerCase()).filter(n => !n.startsWith('fpc_')),
  pl: [...new Set([...[...voc.pl].filter(n => /^[a-z][A-Za-z0-9_]*$/.test(n)), ...quoted('parsers/prolog/prolog_stands.inc', /\{ *"([a-z][A-Za-z0-9_]*)" *, *\d+ *\}/g)])],
  rk: [...voc.rk].filter(n => rakuWord.test(n)),
  rkm: [...voc.rkm].filter(n => rakuWord.test(n)),
};
for (const k of Object.keys(out)) out[k].sort();
fs.writeFileSync(new URL('../grammar-src/words.json', import.meta.url), '{\n' + Object.entries(out).map(([k, v]) => JSON.stringify(k) + ': ' + JSON.stringify(v)).join(',\n') + '\n}\n');
for (const [k, v] of Object.entries(out)) console.log(k, v.length, v.slice(0, 12).join(' '));
