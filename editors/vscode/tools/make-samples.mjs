#!/usr/bin/env node
// Makes the list of sample files the test reads: node tools/make-samples.mjs [N [OUTPUT]]   (N: at most so many files from each place, 150 when not given; OUTPUT: tools/samples.json when not given)
// For each language a fixed list of real files, evenly spread over the sorted list of each place: the files of this repository that git tracks (written as paths from the
// repository's root), and the compiler's own programs and test programs where this machine has them (written as $SCRIP_HOME/PATH; SCRIP_HOME is /home when it is not set).
// A new list gives other numbers in the test.
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
const HERE = path.dirname(new URL(import.meta.url).pathname), REPO = process.env.SCRIP_SAMPLES_ROOT || path.join(HERE, '..', '..', '..'), H = process.env.SCRIP_HOME || '/home', MARK = '$SCRIP_HOME/';
const N = Number(process.argv[2] || 150), OUT = process.argv[3] || path.join(HERE, 'samples.json'), MAX_BYTES = 400 * 1024;
const src = {
  snobol4: [['', ['sno', 'spt', 'sbl', 'inc']]],
  snocone: [['', ['sc']], [MARK + 'claude_president/bootstrap', ['sc']]],
  rebus: [['', ['reb']]],
  icon: [['', ['icn']], [MARK + 'claude_president/prelude', ['icn']]],
  prolog: [['', ['pl', 'pro']], [MARK + 'claude_president/prelude', ['pl']], [MARK + 'oracles/scrip-prolog-ladder', ['pl']]],
  pascal: [['', ['pas', 'pp']], [MARK + 'claude_president/prelude', ['pas']], [MARK + 'oracles/scrip-pascal-ir', ['pas']]],
  raku: [['', ['raku', 'rakumod']], [MARK + 'claude_president/prelude', ['raku', 'rakumod']], [MARK + 'oracles/scrip-raku-ladder', ['raku']]],
  scriptix: [['tests/scriptix', ['md']], ['demos', ['md']], [MARK + 'harness/scriptix', ['md']]],
};
const small = (f) => { try { const st = fs.statSync(f); return st.isFile() && st.size < MAX_BYTES; } catch { return false; } };
const byteOrder = (a, b) => Buffer.compare(Buffer.from(a), Buffer.from(b));
// the tracked files of this repository, once
const tracked = execSync('git ls-files -z', { cwd: REPO, maxBuffer: 1 << 28 }).toString().split('\0').filter(Boolean);
const out = {};
for (const [lang, places] of Object.entries(src)) {
  let all = [];
  for (const [place, exts] of places) {
    const ends = (f) => exts.some(e => f.endsWith('.' + e));
    let list;
    if (place.startsWith(MARK)) {
      const root = path.join(H, place.slice(MARK.length));
      if (!fs.existsSync(root)) { console.log(lang, place, 'is not on this machine'); continue; }
      const names = exts.map(e => '-name "*.' + e + '"').join(' -o ');
      const txt = execSync('find ' + root + ' -type f \\( ' + names + ' \\) -not -path "*/.git/*" -not -path "*/node_modules/*"', { maxBuffer: 1 << 28 }).toString();
      list = txt.split('\n').filter(Boolean).filter(small).map(f => MARK + path.relative(H, f));
    } else {
      list = tracked.filter(f => (!place || f.startsWith(place + '/')) && ends(f) && !f.includes('node_modules/') && small(path.join(REPO, f)));
    }
    list.sort(byteOrder);
    // at most N from each place, evenly spread
    const step = Math.max(1, Math.floor(list.length / N));
    const pick = list.filter((_, i) => i % step === 0).slice(0, N);
    all = all.concat(pick);
    console.log(lang, place || '(this repository)', list.length, '->', pick.length);
  }
  out[lang] = all;
}
fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
