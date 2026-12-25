// The SCRIP document: a Markdown text whose fenced code blocks are programs. Truth read: src/driver/polyglot.c of the compiler (poly_fence_run, poly_fence_tag, scrip_fence_of):
// a fence is three or more back-ticks or tildes after at most three blanks; the first word of its info text, up to a blank, a tab or "{", names the language, in any case of letters.
// Two grammars come from this source: the injection into Markdown's fenced blocks, and the grammar of a .scrip file (Markdown, with the same injection).
import { cap } from './util.mjs';
// scrip_fence_of: tag -> language; here tag -> [language id in VS Code, root scope of its grammar]
export const FENCES = [
  [['snobol4', 'snobol', 'spitbol'], 'snobol4', 'source.sno'],
  [['snocone', 'scrip'], 'snocone', 'source.sc'],
  [['rebus'], 'rebus', 'source.reb'],
  [['icon', 'unicon'], 'icon', 'source.icn'],
  [['prolog'], 'prolog', 'source.pl'],
  [['pascal'], 'pascal', 'source.pascal'],
  [['raku'], 'raku', 'source.raku'],
];
const fence = ([tags, lang, scope]) => ({
  begin: '(^|\\G)(\\s*)(\x60{3,}|~{3,})\\s*(?i:(' + tags.join('|') + ')((?:[ \\t{])[^\x60]*)?$)',
  end: '(^|\\G)(\\2|\\s{0,3})(\\3)\\s*$',
  name: 'markup.fenced_code.block.markdown',
  beginCaptures: { 3: { name: 'punctuation.definition.markdown' }, 4: { name: 'fenced_code.block.language.markdown' }, 5: { name: 'fenced_code.block.language.attributes.markdown' } },
  endCaptures: { 3: { name: 'punctuation.definition.markdown' } },
  patterns: [{ begin: '(^|\\G)(\\s*)(.*)', while: '(^|\\G)(?!\\s*([\x60~]{3,})\\s*$)', contentName: 'meta.embedded.block.' + lang, patterns: [{ include: scope }] }],
});
export default {
  'scrip-fences': { scopeName: 'scrip.fences.injection', injectionSelector: 'L:text.html.markdown, L:text.scriptix', patterns: FENCES.map(fence) },
  scriptix: { name: 'SCRIPtix', scopeName: 'text.scriptix', patterns: [{ include: 'text.html.markdown' }] },
};
