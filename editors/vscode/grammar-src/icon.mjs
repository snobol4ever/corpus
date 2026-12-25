// Icon, and Unicon's additions. Truth read: src/parsers/icon/icon_lex.c of the compiler (its keyword table, string and cset scanners, the operators, the $ preprocessor lines);
// the built-in functions are the rows of the vocabulary "icn" of src/runtime/builtins.inc.
import { alt, cap, cap0 } from './util.mjs';
const ID = '[A-Za-z_][A-Za-z0-9_]*';
const CONTROL = ['to', 'by', 'every', 'do', 'if', 'then', 'else', 'while', 'until', 'repeat', 'return', 'suspend', 'fail', 'break', 'next', 'case', 'of', 'default', 'create', 'initial', 'end',
  'initially', 'thread', 'critical'];
const FUNCTIONS = ('Active Alert Bg Clip Clone Color ColorValue CopyArea Couple DrawArc DrawCircle DrawCurve DrawImage DrawLine DrawPoint DrawPolygon DrawRectangle DrawSegment DrawString EraseArea EvGet ' +
  'Event Fg FillArc FillCircle FillPolygon FillRectangle Font FreeColor GotoRC GotoXY Lower NewColor PaletteChars PaletteColor PaletteKey Pattern Pending Pixel QueryPointer Raise ReadImage TextWidth ' +
  'Uncouple WAttrib WDefault WFlush WSync WriteImage abs acos any args array asin atan atanh bal callout center char chdir close cofail collect copy cos cset delay delete detab display dtor entab ' +
  'errorclear eventmask exit exp find flush function get getch getche getenv iand icom image insert integer ior ishift istate ixor kbhit key left list load loadfunc lock log many map match member ' +
  'move name numeric open ord pop pos proc pull push put read reads real remove rename repl reverse right rtod runerr seek seq serial set sin sort sortf sqrt stop string structure system tab ' +
  'table tan trim trylock type unlock upto variable where write writes').split(' ');
// The & keywords of Icon and of Unicon: values that never change, and variables of the running program.
const KW_CONSTANT = ['null', 'fail', 'ascii', 'cset', 'digits', 'lcase', 'letters', 'ucase', 'e', 'phi', 'pi', 'input', 'output', 'errout', 'main', 'features', 'host', 'version', 'progname'];
const KW_VARIABLE = ['pos', 'subject', 'random', 'trace', 'dump', 'error', 'errornumber', 'errortext', 'errorvalue', 'clock', 'date', 'dateline', 'time', 'now', 'level', 'line', 'file', 'source',
  'current', 'collections', 'allocated', 'regions', 'storage', 'window', 'x', 'y', 'row', 'col', 'control', 'meta', 'shift', 'interval', 'lpress', 'mpress', 'rpress', 'lrelease', 'mrelease', 'rrelease',
  'ldrag', 'mdrag', 'rdrag', 'resize', 'eventcode', 'eventsource', 'eventvalue', 'uclock', 'udateline', 'uerrortext', 'ufeatures', 'uversion'];
const ESCAPE = { match: '\\\\(?:x[0-9A-Fa-f]{1,2}|[0-7]{1,3}|\\^.|.)', name: 'constant.character.escape.icn' };
const params = (scope) => [{ include: '#comments' }, { match: ID, name: scope }, { match: ',', name: 'punctuation.separator.comma.icn' }, { match: '\\[|\\]', name: 'punctuation.section.brackets.icn' },
  { match: ':', name: 'punctuation.separator.colon.icn' }, { include: '#literals' }];
export default {
  name: 'Icon',
  scopeName: 'source.icn',
  patterns: [{ match: '\\A#!.*$', name: 'comment.line.shebang.icn' }, { include: '#code' }],
  repository: {
    code: { patterns: [
      { include: '#comments' }, { include: '#preprocessor' }, { include: '#declarations' }, { include: '#literals' }, { include: '#words' }, { include: '#operators' }, { include: '#punctuation' },
    ] },
    comments: { begin: '#', end: '$', name: 'comment.line.number-sign.icn', beginCaptures: cap0('punctuation.definition.comment.icn') },
    preprocessor: {
      begin: '^\\s*(\\$(?:define|undef|include|ifdef|ifndef|else|endif|line|error))\\b(?:[ \\t]+(' + ID + '))?', end: '$', name: 'meta.preprocessor.icn',
      beginCaptures: cap('keyword.control.directive.icn', 'entity.name.function.preprocessor.icn'),
      patterns: [{ include: '#comments' }, { include: '#literals' }, { include: '#words' }, { include: '#operators' }, { include: '#punctuation' }],
    },
    declarations: { patterns: [
      { begin: '\\b(procedure|method)\\s+(' + ID + ')\\s*(\\()', end: '\\)', name: 'meta.function.icn',
        beginCaptures: cap('storage.type.function.icn', 'entity.name.function.icn', 'punctuation.section.parens.begin.icn'), endCaptures: cap0('punctuation.section.parens.end.icn'),
        patterns: params('variable.parameter.icn') },
      { begin: '\\b(record)\\s+(' + ID + ')\\s*(\\()', end: '\\)', name: 'meta.record.icn',
        beginCaptures: cap('storage.type.record.icn', 'entity.name.type.record.icn', 'punctuation.section.parens.begin.icn'), endCaptures: cap0('punctuation.section.parens.end.icn'),
        patterns: params('variable.other.member.icn') },
      { begin: '\\b(class)\\s+(' + ID + ')', end: '\\)|$', name: 'meta.class.icn',
        beginCaptures: cap('storage.type.class.icn', 'entity.name.type.class.icn'), endCaptures: cap0('punctuation.section.parens.end.icn'),
        patterns: [{ include: '#comments' }, { match: ':', name: 'punctuation.separator.inheritance.icn' },
          { begin: '\\(', end: '(?=\\))', beginCaptures: cap0('punctuation.section.parens.begin.icn'), patterns: params('variable.other.member.icn') },
          { match: ID, name: 'entity.other.inherited-class.icn' }] },
      { match: '\\b(?:procedure|method)\\b', name: 'storage.type.function.icn' },
      { match: '\\brecord\\b', name: 'storage.type.record.icn' },
      { match: '\\bclass\\b', name: 'storage.type.class.icn' },
      { match: '\\b(?:global|local|static|abstract)\\b', name: 'storage.modifier.icn' },
      { match: '\\b(?:link|invocable|import|package)\\b', name: 'keyword.control.import.icn' },
    ] },
    literals: { patterns: [
      { begin: '"""', end: '"""', name: 'string.quoted.triple.icn', beginCaptures: cap0('punctuation.definition.string.begin.icn'), endCaptures: cap0('punctuation.definition.string.end.icn') },
      { begin: '"', end: '"|(?<!_|_\\n)$', name: 'string.quoted.double.icn', beginCaptures: cap0('punctuation.definition.string.begin.icn'), endCaptures: cap0('punctuation.definition.string.end.icn'),
        patterns: [ESCAPE] },
      { begin: "'", end: "'|(?<!_|_\\n)$", name: 'string.quoted.single.cset.icn', beginCaptures: cap0('punctuation.definition.string.begin.icn'), endCaptures: cap0('punctuation.definition.string.end.icn'),
        patterns: [ESCAPE] },
      { match: '\\b\\d+[rR][0-9A-Za-z]+\\b', name: 'constant.numeric.integer.radix.icn' },
      { match: '\\b\\d+\\.\\d*(?:[eE][+-]?\\d+)?|\\b\\d+[eE][+-]?\\d+\\b|(?<![\\w.)\\]])\\.\\d+(?:[eE][+-]?\\d+)?', name: 'constant.numeric.float.icn' },
      { match: '\\b\\d+[KkMmGgTtPp]?\\b', name: 'constant.numeric.integer.icn' },
      { match: '(&)(?:' + alt(KW_CONSTANT) + ')\\b', name: 'constant.language.keyword.icn', captures: cap('punctuation.definition.constant.icn') },
      { match: '(&)(?:' + alt(KW_VARIABLE) + ')\\b', name: 'variable.language.keyword.icn', captures: cap('punctuation.definition.variable.icn') },
      { match: '(&)[a-z]+\\b', name: 'variable.language.keyword.other.icn', captures: cap('punctuation.definition.variable.icn') },
    ] },
    words: { patterns: [
      { match: '\\bnot\\b', name: 'keyword.operator.logical.icn' },
      { match: '\\b(?:' + alt(CONTROL) + ')\\b', name: 'keyword.control.icn' },
      { match: '(?<![.\\w])(?:' + alt(FUNCTIONS) + ')(?=\\s*\\()', name: 'support.function.icn' },
      { match: ID + '(?=\\()', name: 'entity.name.function.call.icn' },
      { match: ID, name: 'variable.other.icn' },
    ] },
    operators: { patterns: [
      { match: '(?:\\|\\|\\||\\|\\||\\+\\+|--|\\*\\*|~?===|~?==|<<=?|>>=?|<=|>=|~=|[-+*/%^<>=&?@])?:=:?|<->|<-', name: 'keyword.operator.assignment.icn' },
      { match: '~?===|~?==|<<=?|>>=?|<=|>=|~=|[<>=]', name: 'keyword.operator.comparison.icn' },
      { match: '\\|\\|\\||\\|\\|', name: 'keyword.operator.concatenation.icn' },
      { match: '\\+\\+|--|\\*\\*', name: 'keyword.operator.set.icn' },
      { match: '[-+*/%^]', name: 'keyword.operator.arithmetic.icn' },
      { match: '[|&?!@\\\\~.:$\x60]', name: 'keyword.operator.icn' },
    ] },
    punctuation: { patterns: [
      { match: '\\(', name: 'punctuation.section.parens.begin.icn' }, { match: '\\)', name: 'punctuation.section.parens.end.icn' },
      { match: '\\[', name: 'punctuation.section.brackets.begin.icn' }, { match: '\\]', name: 'punctuation.section.brackets.end.icn' },
      { match: '\\{', name: 'punctuation.section.block.begin.icn' }, { match: '\\}', name: 'punctuation.section.block.end.icn' },
      { match: ',', name: 'punctuation.separator.comma.icn' }, { match: ';', name: 'punctuation.terminator.statement.icn' },
    ] },
  },
};
