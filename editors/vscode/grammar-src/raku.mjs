// Raku. Truth read: the compiler's Raku front end src/parsers/raku/rk_ast (rka_02_scan.c the scanner, rka_03_term.c the quoting forms q qq Q qw qww qx and the heredocs, rka_08_rx.c regexes,
// rka_09_pod.c pod); the method names are the rows "rkm" of src/runtime/builtins.inc (words.json); the lists of declarators, phasers and word operators are the words those files compare with.
import fs from 'node:fs';
import { alt, cap, cap0 } from './util.mjs';
const WORDS = JSON.parse(fs.readFileSync(new URL('./words.json', import.meta.url), 'utf8'));
const NAME = "[\\p{L}_]\\w*(?:[-'][\\p{L}_]\\w*)*";
const ID = NAME + '(?:::' + NAME + ')*';
const NOTID = "(?![\\w'-]*\\w)(?!-[A-Za-z_])";          // what may not follow a word for it to be a whole word
const B = "(?<![\\w$@%&.:'-])";                       // what may not stand before a bare word
const word = (list) => B + '(?:' + alt(list) + ')' + "(?![\\w]|[-'][A-Za-z_])";
const SCOPE = ['my', 'our', 'has', 'state', 'constant', 'anon', 'augment', 'supersede', 'let', 'temp', 'unit', 'also'];
const FUNC = ['sub', 'method', 'submethod', 'macro'];
const MULTI = ['multi', 'proto', 'only'];
const PKG = ['class', 'role', 'grammar', 'module', 'package', 'enum', 'subset', 'knowhow', 'native'];
const CONTROL = ['if', 'elsif', 'else', 'unless', 'with', 'orwith', 'without', 'for', 'while', 'until', 'loop', 'repeat', 'given', 'when', 'default', 'do', 'gather', 'take', 'react', 'whenever', 'supply',
  'emit', 'start', 'try', 'return', 'return-rw', 'next', 'last', 'redo', 'proceed', 'succeed', 'die', 'fail', 'exit', 'done', 'once', 'quietly', 'lazy', 'eager', 'hyper', 'race', 'sink', 'await', 'make', 'made'];
const IMPORT = ['use', 'no', 'need', 'import', 'require'];
const TRAIT = ['is', 'does', 'returns', 'of', 'handles', 'where', 'but', 'will', 'trusts', 'hides'];
const PHASER = ['BEGIN', 'CHECK', 'INIT', 'END', 'ENTER', 'LEAVE', 'KEEP', 'UNDO', 'FIRST', 'NEXT', 'LAST', 'PRE', 'POST', 'CATCH', 'CONTROL', 'QUIT', 'CLOSE', 'DOC'];
const WORDOP = ['and', 'or', 'not', 'xor', 'andthen', 'orelse', 'notandthen', 'div', 'mod', 'gcd', 'lcm', 'x', 'xx', 'eq', 'ne', 'lt', 'le', 'gt', 'ge', 'cmp', 'leg', 'eqv', 'before', 'after', 'min', 'max',
  'minmax', 'so', 'ff', 'fff', 'unicmp', 'coll', 'o', 'Z', 'X', 'R'];
const CONST = ['True', 'False', 'Nil', 'Inf', 'NaN', 'pi', 'tau', 'Empty', 'Less', 'Same', 'More'];
const TYPES = ('Any Mu Cool Int UInt Num Rat FatRat Complex Real Numeric Str Bool Array List Seq Hash Map Set SetHash Bag BagHash Mix MixHash Pair Range Junction Whatever WhateverCode Callable Code Block ' +
  'Sub Method Routine Regex Match Grammar Signature Parameter Capture Exception Failure Promise Supply Supplier Channel Proc IO Instant Duration Date DateTime Version Nil Positional Associative Iterable ' +
  'Iterator Stringy Buf Blob Scalar Slip Order Kernel Lock Thread Scheduler Backtrace int int8 int16 int32 int64 uint uint8 uint16 uint32 uint64 num num32 num64 str byte atomicint utf8 ObjAt ' +
  'Attribute Allomorph IntStr NumStr RatStr ComplexStr Encoding Distribution Compiler CallFrame Cancellation Tap Semaphore X').split(' ');
const ROUTINES = ('say put print note printf sprintf dd prompt slurp spurt open close lines words get getc chars elems end keys values kv pairs antipairs push pop shift unshift append prepend splice join ' +
  'split comb map grep first sort reverse unique squish flat min max sum reduce produce zip cross roll pick shuffle abs sqrt floor ceiling round truncate exp log log10 log2 sin cos tan atan2 rand srand ' +
  'defined so not chr ord chrs ords uc lc tc fc index rindex substr trim chomp chop flip indent samecase wordcase elems exists delete item list hash set bag mix pair sleep now time run shell exit warn ' +
  'EVAL EVALFILE ok nok is isnt is-deeply is-approx like unlike cmp-ok isa-ok does-ok can-ok dies-ok lives-ok throws-like plan pass flunk skip todo diag subtest bail-out done-testing callsame ' +
  'callwith nextsame nextwith samewith nextcallee succ pred infix circumfix postfix prefix postcircumfix term signal emit cache eager categorize classify repeated rotate permutations combinations ' +
  'head tail skip minmax nodemap deepmap duckmap is-prime expmod polymod base parse-base lsb msb gist raku perl Str Int Num Bool').split(' ');
const X = 'raku';
const str = (begin, end, name, patterns) => ({ begin, end, name, beginCaptures: cap0('punctuation.definition.string.begin.raku'), endCaptures: cap0('punctuation.definition.string.end.raku'), patterns: patterns || [] });
const INTERP = [{ include: '#escapes' }, { include: '#interpolation' }];
const QADV = '((?::!?\\w+(?:\\([^)]*\\))?)*)';
const QPLAIN = B + '(q|Q|qw|qww|qx|Qw|Qx|Qs|Qb|Qc)' + QADV, QQ = B + '(qq|qqw|qqww|qqx|qs|qb|qc)' + QADV, QPREFIX = B + '(q|qq|Q|qw|qww|qqw|qqww|qx|qqx|Qw|Qx|qs|Qs|qb|Qb|qc|Qc)' + QADV;
const RXPREFIX = B + '(m|rx|ms|mm)((?::!?\\w+(?:\\([^)]*\\))?)*)';
const pairs = [['\\[', '\\]'], ['\\{', '\\}'], ['<', '>'], ['\u00ab', '\u00bb'], ['\uff62', '\uff63']];
const qforms = [];
[...pairs, ['/', '/'], ['\\|', '\\|'], ['!', '!']].forEach(([o, c], i) => {
  const nest = o !== c ? [{ begin: o, end: c, patterns: [{ include: '#q-nest-' + i }] }] : [];
  for (const [prefix, interpolates] of [[QQ, true], [QPLAIN, false]]) qforms.push({ begin: prefix + '\\s*(' + o + ')', end: c, name: 'string.quoted.other.q.raku',
    beginCaptures: cap('storage.type.quote.raku', 'entity.other.attribute-name.adverb.raku', 'punctuation.definition.string.begin.raku'), endCaptures: cap0('punctuation.definition.string.end.raku'),
    patterns: [{ match: '\\\\.', name: 'constant.character.escape.raku' }, ...nest, ...(interpolates ? [{ include: '#interpolation' }] : [])] });
});
const REGEX_CONTEXT = '(?:(?<=~~ )|(?<=[(,=:{\\[!&|;] )|(?<=[(,=:{\\[;])|(?<=^)|(?<=\\bwhen )|(?<=\\bif )|(?<=\\bgrep )|(?<=\\bsplit )|(?<=\\bcomb )|(?<=\\bmatch )|(?<=\\bsubst )|(?<=\\breturn )|(?<=\\bfirst )|(?<=\\bmap )|(?<=\\band )|(?<=\\bor ))';
const WQ_CONTEXT = '(?:(?<=[=(,\\[{:;~] )|(?<=[=(,\\[{:;~])|(?<=^)|(?<=\\bfor )|(?<=\\bin )|(?<=\\beq )|(?<=\\bne )|(?<=\\bxx )|(?<=\\breturn )|(?<=\\bsay )|(?<=\\bput )|(?<=\\bprint )|(?<=\\bany )|(?<=\\bis ))';
export default {
  name: 'Raku',
  scopeName: 'source.raku',
  patterns: [{ match: '\\A#!.*$', name: 'comment.line.shebang.raku' }, { include: '#code' }],
  repository: {
    code: { patterns: [
      { include: '#pod' }, { include: '#comments' }, { include: '#heredoc' }, { include: '#quotes' }, { include: '#strings' }, { include: '#regex-literals' }, { include: '#declarations' },
      { include: '#numbers' }, { include: '#variables' }, { include: '#words' }, { include: '#operators' }, { include: '#punctuation' },
    ] },
    pod: { patterns: [
      { begin: '^\\s*(=begin)\\s+(\\S+).*$', end: '^\\s*(=end)\\s+\\2.*$', name: 'comment.block.documentation.raku', beginCaptures: cap('keyword.other.pod.raku', 'entity.name.section.pod.raku'),
        endCaptures: cap('keyword.other.pod.raku') },
      { begin: '^=finish\\b.*$', end: '(?!)', name: 'comment.block.documentation.raku', beginCaptures: cap0('keyword.other.pod.raku') },
      { begin: '^\\s*(=(?:for|head\\d*|item\\d*|para|code|input|output|comment|title|subtitle|table|defn|pod|config|encoding|NAME|AUTHOR|VERSION|TITLE|SUBTITLE|SYNOPSIS|DESCRIPTION)\\b)', end: '^\\s*$',
        name: 'comment.block.documentation.raku', beginCaptures: cap('keyword.other.pod.raku') },
    ] },
    comments: { patterns: [
      // #\x60( ... ) and its sisters: a comment between brackets, which may hold brackets of the same kind
      ...[['\\(', '\\)'], ['\\[', '\\]'], ['\\{', '\\}'], ['<', '>'], ['\u00ab', '\u00bb']].map(([o, c], i) => ({ begin: '#\x60' + o, end: c, name: 'comment.block.embedded.raku',
        beginCaptures: cap0('punctuation.definition.comment.begin.raku'), endCaptures: cap0('punctuation.definition.comment.end.raku'), patterns: [{ include: '#comment-nest-' + i }] })),
      { begin: '#[|=]', end: '$', name: 'comment.line.documentation.raku', beginCaptures: cap0('punctuation.definition.comment.raku') },
      { begin: '#', end: '$', name: 'comment.line.number-sign.raku', beginCaptures: cap0('punctuation.definition.comment.raku') },
    ] },
    ...Object.fromEntries([['\\(', '\\)'], ['\\[', '\\]'], ['\\{', '\\}'], ['<', '>'], ['\u00ab', '\u00bb']].map(([o, c], i) => ['comment-nest-' + i, { begin: o, end: c, patterns: [{ include: '#comment-nest-' + i }] }])),
    ...Object.fromEntries(pairs.map(([o, c], i) => ['q-nest-' + i, { patterns: [{ match: '\\\\.', name: 'constant.character.escape.raku' }, { begin: o, end: c, patterns: [{ include: '#q-nest-' + i }] }] }])),
    // q:to/END/ ... END: the rest of the opening line is still code, the lines after it are the text
    heredoc: { begin: B + '(q|qq|Q)((?::\\w+)*:(?:to|heredoc)(?::\\w+)*)\\s*(/)(\\w+)(/)', end: '^\\s*(\\4)\\s*$', contentName: 'string.unquoted.heredoc.raku',
      beginCaptures: cap('storage.type.quote.raku', 'entity.other.attribute-name.adverb.raku', 'punctuation.definition.string.begin.raku', 'keyword.control.heredoc.raku', 'punctuation.definition.string.end.raku'),
      endCaptures: cap('keyword.control.heredoc.raku'),
      patterns: [{ begin: '\\G', end: '$', patterns: [{ include: '#code' }] }, { include: '#interpolation-qq' }] },
    quotes: { patterns: [
      ...qforms,
      { begin: QPREFIX + '\\s+(\\()', end: '\\)', name: 'string.quoted.other.q.raku', beginCaptures: cap('storage.type.quote.raku', 'entity.other.attribute-name.adverb.raku', 'punctuation.definition.string.begin.raku'),
        endCaptures: cap0('punctuation.definition.string.end.raku'), patterns: [{ begin: '\\(', end: '\\)' }] },
    ] },
    strings: { patterns: [
      str('"', '"', 'string.quoted.double.raku', INTERP),
      str("'", "'", 'string.quoted.single.raku', [{ match: "\\\\[\\\\']", name: 'constant.character.escape.raku' }]),
      str('\uff62', '\uff63', 'string.quoted.other.literal.raku'),
      str('\u201c', '\u201d', 'string.quoted.double.raku', INTERP),
      str('\u2018', '\u2019', 'string.quoted.single.raku'),
      str('<<(?=\\S)(?=[^<>\\n]*>>)', '>>', 'string.quoted.other.words.raku', INTERP),
      str('\u00ab(?=[^\u00ab\u00bb\\n]*\u00bb)', '\u00bb', 'string.quoted.other.words.raku', INTERP),
      // <word word>: a list of words, where a term is expected; and the key of a hash after a name
      { match: WQ_CONTEXT + '(<)(?![=<-])([^<>\\n]*)(>)', captures: cap('punctuation.definition.string.begin.raku', 'string.quoted.other.words.raku', 'punctuation.definition.string.end.raku') },
      { match: '(?<=[\\w\\])}>])(<)([A-Za-z_*!?][^<>\\s]*)(>)', captures: cap('punctuation.definition.string.begin.raku', 'string.quoted.other.words.raku', 'punctuation.definition.string.end.raku') },
    ] },
    escapes: { match: '\\\\(?:x\\[[^\\]]*\\]|x\\h+|c\\[[^\\]]*\\]|c\\d+|o\\[[^\\]]*\\]|o[0-7]+|.)', name: 'constant.character.escape.raku' },
    interpolation: { patterns: [
      { match: '(\\$)(?:[*!.^?]?' + ID + "|_|/|!|\\d+)(?:(?:\\.[\\w-]+)+(?=\\()|<[\\w-]+>)?", name: 'variable.other.interpolated.raku', captures: cap('punctuation.definition.variable.raku') },
      { match: '([@%&])[*!.^?]?' + ID + '(?=[\\[{<(])', name: 'variable.other.interpolated.raku', captures: cap('punctuation.definition.variable.raku') },
      { begin: '\\{', end: '\\}', name: 'meta.interpolation.raku', beginCaptures: cap0('punctuation.section.embedded.begin.raku'), endCaptures: cap0('punctuation.section.embedded.end.raku'),
        patterns: [{ include: '#braces' }, { include: '#code' }] },
    ] },
    'interpolation-qq': { patterns: [{ include: '#interpolation' }] },
    braces: { begin: '\\{', end: '\\}', beginCaptures: cap0('punctuation.section.block.begin.raku'), endCaptures: cap0('punctuation.section.block.end.raku'), patterns: [{ include: '#braces' }, { include: '#code' }] },
    'regex-literals': { patterns: [
      { begin: RXPREFIX + '\\s*(/)', end: '/', name: 'string.regexp.raku', beginCaptures: cap('storage.type.quote.raku', 'entity.other.attribute-name.adverb.raku', 'punctuation.definition.string.begin.raku'),
        endCaptures: cap0('punctuation.definition.string.end.raku'), patterns: [{ include: '#regex' }] },
      { begin: RXPREFIX + '\\s*(\\{)', end: '\\}', name: 'string.regexp.raku', beginCaptures: cap('storage.type.quote.raku', 'entity.other.attribute-name.adverb.raku', 'punctuation.definition.string.begin.raku'),
        endCaptures: cap0('punctuation.definition.string.end.raku'), patterns: [{ include: '#regex' }] },
      { begin: RXPREFIX + '\\s*(\\[)', end: '\\]', name: 'string.regexp.raku', beginCaptures: cap('storage.type.quote.raku', 'entity.other.attribute-name.adverb.raku', 'punctuation.definition.string.begin.raku'),
        endCaptures: cap0('punctuation.definition.string.end.raku'), patterns: [{ begin: '\\[', end: '\\]', patterns: [{ include: '#regex' }] }, { include: '#regex' }] },
      { begin: B + '(s|S|ss|tr|TR)((?::!?\\w+(?:\\([^)]*\\))?)*)(/)', end: '(/)((?:[^/\\\\]|\\\\.)*)(/)', name: 'string.regexp.raku',
        beginCaptures: cap('storage.type.quote.raku', 'entity.other.attribute-name.adverb.raku', 'punctuation.definition.string.begin.raku'),
        endCaptures: cap('punctuation.definition.string.raku', 'string.quoted.other.replacement.raku', 'punctuation.definition.string.end.raku'), patterns: [{ include: '#regex' }] },
      { begin: REGEX_CONTEXT + '\\s*(/)(?![/=])', end: '/|$', name: 'string.regexp.raku', beginCaptures: cap('punctuation.definition.string.begin.raku'), endCaptures: cap0('punctuation.definition.string.end.raku'),
        patterns: [{ include: '#regex' }] },
    ] },
    regex: { patterns: [
      { begin: '(?<=\\s|^)#', end: '$', name: 'comment.line.number-sign.raku' },
      { match: '\\\\.', name: 'constant.character.escape.raku' },
      { match: "'(?:[^'\\\\]|\\\\.)*'|\"(?:[^\"\\\\]|\\\\.)*\"", name: 'string.quoted.raku' },
      { match: '<[-+!]?\\[(?:[^\\]\\\\]|\\\\.)*\\](?:\\s*[-+]\\s*\\[(?:[^\\]\\\\]|\\\\.)*\\])*>', name: 'constant.other.character-class.regexp.raku' },
      { begin: '<(?=[?!.&|:\\w$@%{-])', end: '>', name: 'meta.assertion.regexp.raku', beginCaptures: cap0('punctuation.definition.assertion.begin.raku'), endCaptures: cap0('punctuation.definition.assertion.end.raku'),
        patterns: [{ match: '\\G[?!.&|]*(' + ID + ')', captures: cap('entity.name.function.call.rule.raku') }, { include: '#regex' }] },
      { match: '(\\$)<[\\w-]+>|(\\$)\\d+', name: 'variable.other.capture.raku' },
      { match: '\\$(?=\\s*(?:[/)\\]|}]|$))', name: 'keyword.control.anchor.regexp.raku' },
      { include: '#variables' },
      { match: '\\*\\*\\s*\\d+(?:\\.\\.(?:\\d+|\\*))?|[*+?]|%%?', name: 'keyword.operator.quantifier.regexp.raku' },
      { match: '\\^\\^|\\$\\$|\\^|\\$|<<|>>|\u00ab|\u00bb', name: 'keyword.control.anchor.regexp.raku' },
      { match: '\\|\\||&&|\\||&|~|=', name: 'keyword.operator.regexp.raku' },
      { match: ':!?\\w+|::?', name: 'keyword.other.adverb.regexp.raku' },
      { include: '#braces' },
      { match: '[()\\[\\]]', name: 'punctuation.section.group.regexp.raku' },
      { match: '\\.', name: 'constant.other.wildcard.regexp.raku' },
      { match: "[^\\s/\\\\<>{}()\\[\\]'\"$@%*+?|&~^.:#=]+", name: 'string.regexp.literal.raku' },
      { match: '[<>]', name: 'punctuation.definition.assertion.raku' },
    ] },
    declarations: { patterns: [
      // regex NAME { ... }, token NAME { ... }, rule NAME { ... }: the block is a regex
      { begin: B + '(regex|token|rule)\\b\\s*(' + NAME + "(?::(?:sym)?<[^>]*>)?)?[^{;]*?(\\{)", end: '\\}', name: 'meta.regex.declaration.raku',
        beginCaptures: cap('storage.type.function.raku', 'entity.name.function.raku', 'punctuation.section.block.begin.raku'), endCaptures: cap0('punctuation.section.block.end.raku'),
        patterns: [{ include: '#regex' }, { match: '/', name: 'string.regexp.literal.raku' }] },
      { match: B + '(' + alt(FUNC) + ')\\s+([!^]?' + ID + "(?::(?:sym)?<[^>]*>)?)", captures: cap('storage.type.function.raku', 'entity.name.function.raku') },
      { match: B + '(' + alt(MULTI) + ')\\s+(?!' + alt([...FUNC, 'regex', 'token', 'rule']) + '\\b)(' + ID + "(?::<[^>]*>)?)", captures: cap('storage.modifier.multi.raku', 'entity.name.function.raku') },
      { match: B + '(' + alt(PKG) + ')\\s+(' + ID + ')', captures: cap('storage.type.class.raku', 'entity.name.type.raku') },
      { match: word([...FUNC, 'regex', 'token', 'rule']), name: 'storage.type.function.raku' },
      { match: word(MULTI), name: 'storage.modifier.multi.raku' },
      { match: word(PKG), name: 'storage.type.class.raku' },
      { match: word(SCOPE), name: 'storage.modifier.raku' },
    ] },
    numbers: { patterns: [
      { match: B + 'v\\d+(?:\\.(?:\\d+|\\*|[a-z]))*\\+?(?![\\w-])', name: 'constant.other.version.raku' },
      { match: '(?<![\\w.])0x[\\h_]+|(?<![\\w.])0o[0-7_]+|(?<![\\w.])0b[01_]+|(?<![\\w.])0d[\\d_]+', name: 'constant.numeric.integer.radix.raku' },
      { match: ':\\d+<[\\w./*]+>', name: 'constant.numeric.integer.radix.raku' },
      { match: '(?<![\\w.])(?:\\d[\\d_]*)?\\.\\d[\\d_]*(?:[eE][+-]?\\d+)?i?|(?<![\\w.])\\d[\\d_]*[eE][+-]?\\d+i?', name: 'constant.numeric.float.raku' },
      { match: '(?<!\\w)\\d[\\d_]*i?', name: 'constant.numeric.integer.raku' },
    ] },
    variables: { patterns: [
      { match: '(\\$)(?:[_/!]|\\d+)(?![\\w])|(?<![\\w$@%&])([@%])_(?![\\w])', name: 'variable.language.raku', captures: cap('punctuation.definition.variable.raku', 'punctuation.definition.variable.raku') },
      { match: '(\\$)<[\\w-]+>', name: 'variable.other.capture.raku', captures: cap('punctuation.definition.variable.raku') },
      { match: '([$@%&][*?])' + ID, name: 'variable.language.dynamic.raku', captures: cap('punctuation.definition.variable.raku') },
      { match: '([$@%&][!.])' + ID, name: 'variable.other.member.raku', captures: cap('punctuation.definition.variable.raku') },
      { match: '(\\$)[\\^:=~]?' + ID, name: 'variable.other.scalar.raku', captures: cap('punctuation.definition.variable.raku') },
      { match: '(@)[\\^:=~]?' + ID, name: 'variable.other.array.raku', captures: cap('punctuation.definition.variable.raku') },
      { match: '(%)[\\^:=~]?' + ID, name: 'variable.other.hash.raku', captures: cap('punctuation.definition.variable.raku') },
      { match: '(&)[\\^:=~]?' + ID + "(?::<[^>\\s]*>)?", name: 'variable.other.callable.raku', captures: cap('punctuation.definition.variable.raku') },
      { match: '(&)(?:infix|prefix|postfix|circumfix|postcircumfix):?[<\\[\u00ab][^>\\]\\s]*[>\\]\u00bb]+', name: 'variable.other.callable.raku', captures: cap('punctuation.definition.variable.raku') },
      { match: '[$@%&](?=[({\\[.<])|\\$(?=[\\s,;)=]|$)', name: 'variable.other.anonymous.raku' },
    ] },
    words: { patterns: [
      { match: B + ID + '(?=\\s*=>)', name: 'string.unquoted.key.raku' },
      { match: '(?<![\\w:]):!?' + NAME, name: 'entity.other.attribute-name.adverb.raku' },
      { match: word(['self']) + '|::\\?CLASS|\\$\\?CLASS', name: 'variable.language.raku' },
      { match: word(CONST), name: 'constant.language.raku' },
      { match: word(PHASER) + '(?=\\s*\\{|\\s+\\w)', name: 'keyword.control.phaser.raku' },
      { match: word(IMPORT), name: 'keyword.control.import.raku' },
      { match: word(CONTROL), name: 'keyword.control.raku' },
      { match: word(TRAIT), name: 'keyword.other.trait.raku' },
      { match: word(WORDOP) + '(?!\\s*=>)', name: 'keyword.operator.word.raku' },
      { match: '(\\.[?+*^&=]?|!)(' + alt(WORDS.rkm) + ')' + NOTID, captures: cap('punctuation.accessor.raku', 'support.function.method.raku') },
      { match: '(?<![\\s!])(\\.[?+*^&=]?|!)(' + ID + ')', captures: cap('punctuation.accessor.raku', 'entity.name.function.call.method.raku') },
      { match: '(?<=\\s)(\\.[?+*^&=]?)(' + ID + ')', captures: cap('punctuation.accessor.raku', 'entity.name.function.call.method.raku') },
      { match: B + '(?:' + alt(TYPES) + ')(?::[DU_])?' + NOTID + '(?!::)', name: 'support.type.raku' },
      { match: B + '[A-Z]\\w*(?:::\\w+)*(?::[DU_])?' + NOTID, name: 'entity.name.type.raku' },
      { match: B + '(?:' + alt(ROUTINES) + ')' + NOTID, name: 'support.function.raku' },
      { match: B + ID, name: 'entity.name.function.call.raku' },
      { match: '::' + ID + '|' + ID, name: 'entity.name.type.raku' },
    ] },
    operators: { patterns: [
      { match: '<?->|-->', name: 'keyword.operator.arrow.raku' },
      { match: '=>', name: 'keyword.operator.pair.raku' },
      { match: '~~|!~~', name: 'keyword.operator.smartmatch.raku' },
      { match: '\\?\\?|!!', name: 'keyword.operator.ternary.raku' },
      { match: '\\.\\.\\.\\^?|\\^?\\.\\.\\^?|\u2026', name: 'keyword.operator.range.raku' },
      { match: '===|=:=|==|!=|<=>|<=|>=|\u2264|\u2265|\u2260', name: 'keyword.operator.comparison.raku' },
      { match: '(?:\\*\\*|//|\\|\\||&&|<<|>>|[-+*/%~|&^.,xX])?=(?![=>~:])|::=|:=|\u21d2', name: 'keyword.operator.assignment.raku' },
      { match: '&&|\\|\\||\\^\\^|//|!', name: 'keyword.operator.logical.raku' },
      { match: '\\+\\+|--|\\*\\*|[-+*/%]|\u00d7|\u00f7|\u2212', name: 'keyword.operator.arithmetic.raku' },
      { match: '[<>]', name: 'keyword.operator.comparison.raku' },
      { match: '[~|&^?\u00bb\u00ab\u2218\u2208\u2209\u222a\u2229\u2286\u2282\u2287\u2283\\\\@%$]', name: 'keyword.operator.raku' },
    ] },
    punctuation: { patterns: [
      { match: ';', name: 'punctuation.terminator.statement.raku' }, { match: ',', name: 'punctuation.separator.comma.raku' }, { match: '::?', name: 'punctuation.separator.colon.raku' },
      { match: '\\.', name: 'punctuation.accessor.raku' },
      { match: '\\(', name: 'punctuation.section.parens.begin.raku' }, { match: '\\)', name: 'punctuation.section.parens.end.raku' },
      { match: '\\[', name: 'punctuation.section.brackets.begin.raku' }, { match: '\\]', name: 'punctuation.section.brackets.end.raku' },
      { match: '\\{', name: 'punctuation.section.block.begin.raku' }, { match: '\\}', name: 'punctuation.section.block.end.raku' },
      { match: '[\\p{S}\\p{P}\\p{No}]', name: 'keyword.operator.other.raku' },
    ] },
  },
};
