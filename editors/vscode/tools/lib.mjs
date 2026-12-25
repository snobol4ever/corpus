// Loads the grammars of the package (the folder above this one) and tokenises text with them, outside VS Code.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const vsctm = require('vscode-textmate');
const oniguruma = require('vscode-oniguruma');
export const HERE = path.dirname(new URL(import.meta.url).pathname);
// The package whose grammars are loaded: this one, or the copy named by SCRIP_EXT_DIR (test-bites.sh spoils copies).
export const EXT = process.env.SCRIP_EXT_DIR || path.join(HERE, '..');
// VS Code's own Markdown grammar, which SCRIP documents build on; VSCODE_MARKDOWN_GRAMMAR names it where VS Code is installed elsewhere.
const MARKDOWN = process.env.VSCODE_MARKDOWN_GRAMMAR || '/usr/share/code/resources/app/extensions/markdown-basics/syntaxes/markdown.tmLanguage.json';
// The sample list names a file inside this repository by its path from the repository's root (or from the folder SCRIP_SAMPLES_ROOT names), a file elsewhere on the machine by $SCRIP_HOME/PATH, SCRIP_HOME being /home when it is not set.
export const REPO = process.env.SCRIP_SAMPLES_ROOT || path.join(HERE, '..', '..', '..');
export function samplePath(p) { return p.startsWith('$SCRIP_HOME/') ? path.join(process.env.SCRIP_HOME || '/home', p.slice('$SCRIP_HOME/'.length)) : path.isAbsolute(p) ? p : path.join(REPO, p); }
let onigReady = null;
function onig() {
  if (!onigReady) {
    const wasm = fs.readFileSync(require.resolve('vscode-oniguruma/release/onig.wasm')).buffer;
    onigReady = oniguruma.loadWASM(wasm).then(() => ({
      createOnigScanner: (p) => new oniguruma.OnigScanner(p),
      createOnigString: (s) => new oniguruma.OnigString(s),
    }));
  }
  return onigReady;
}
export function readPackage(extDir = EXT) { return JSON.parse(fs.readFileSync(path.join(extDir, 'package.json'), 'utf8')); }
export function makeRegistry(extDir = EXT) {
  const pkg = readPackage(extDir);
  if (!fs.existsSync(MARKDOWN)) console.error('VS Code\'s Markdown grammar is not at ' + MARKDOWN + ' (set VSCODE_MARKDOWN_GRAMMAR): SCRIP documents cannot be tokenised.');
  const files = { 'text.html.markdown': MARKDOWN };
  const inject = {};
  for (const g of pkg.contributes.grammars) {
    files[g.scopeName] = path.join(extDir, g.path);
    for (const to of g.injectTo || []) (inject[to] = inject[to] || []).push(g.scopeName);
  }
  const registry = new vsctm.Registry({
    onigLib: onig(),
    loadGrammar: async (scope) => {
      const f = files[scope];
      if (!f || !fs.existsSync(f)) return null;
      return vsctm.parseRawGrammar(fs.readFileSync(f, 'utf8'), f);
    },
    getInjections: (scope) => inject[scope] || [],
  });
  const byLang = {};
  for (const g of pkg.contributes.grammars) if (g.language) byLang[g.language] = g.scopeName;
  return { registry, files, byLang, pkg };
}
// Tokenises a whole text; returns one array of tokens per line: { s: start, e: end, t: text, sc: scopes }.
export function tokenize(grammar, text, maxLine = 4000) {
  const lines = text.split(/\r?\n/);
  let stack = vsctm.INITIAL;
  const out = [];
  for (const line of lines) {
    const l = line.length > maxLine ? line.slice(0, maxLine) : line;
    const r = grammar.tokenizeLine(l, stack, 2000);
    stack = r.ruleStack;
    out.push(r.tokens.map(k => ({ s: k.startIndex, e: k.endIndex, t: l.slice(k.startIndex, k.endIndex), sc: k.scopes })));
  }
  return out;
}
// A scope that gives no colour of its own: the root of a grammar, a wrapper, the Markdown block around embedded code.
export function isPlainScope(s) {
  return /^(source|text)\.[a-z0-9.]+$/.test(s) || s.startsWith('meta.') || s.startsWith('markup.fenced_code') || s === 'markup.raw.block.markdown';
}
export function isPlain(scopes) { return scopes.every(isPlainScope); }
export function nonBlank(t) { return t.replace(/\s+/g, '').length; }
// Counts, over the tokens whose scopes satisfy 'inside' (all tokens when it is absent), the non-blank characters and those without a colour scope.
export function coverage(lines, inside) {
  let all = 0, plain = 0, illegal = 0; const words = new Map();
  for (const toks of lines) for (const k of toks) {
    if (inside && !inside(k.sc)) continue;
    const n = nonBlank(k.t); if (!n) continue;
    all += n;
    if (k.sc.some(s => s.startsWith('invalid.'))) illegal += n;
    if (isPlain(k.sc)) { plain += n; const w = k.t.trim().slice(0, 40); words.set(w, (words.get(w) || 0) + 1); }
  }
  return { all, plain, illegal, words };
}