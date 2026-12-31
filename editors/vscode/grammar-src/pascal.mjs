// Pascal (ISO, Free Pascal, Delphi forms); letters' case does not matter. Truth read: src/parsers/pascal/pascal.l of the compiler (its reserved words, comment and string forms),
// src/parsers/pascal/pascal_systypes.inc (the type names of the system unit, through words.json), src/driver/vocab.c (the standard routines the compiler offers).
import fs from 'node:fs';
import { alt, cap, cap0 } from './util.mjs';
const WORDS = JSON.parse(fs.readFileSync(new URL('./words.json', import.meta.url), 'utf8'));
const ID = '[A-Za-z_][A-Za-z0-9_]*';
const CONTROL = ['begin', 'end', 'if', 'then', 'else', 'while', 'do', 'repeat', 'until', 'for', 'to', 'downto', 'case', 'of', 'otherwise', 'with', 'goto', 'try', 'except', 'finally', 'raise', 'on',
  'exit', 'break', 'continue', 'inherited', 'asm'];
const DECL = ['program', 'unit', 'library', 'uses', 'interface', 'implementation', 'initialization', 'finalization', 'var', 'const', 'type', 'label', 'resourcestring', 'threadvar', 'procedure',
  'function', 'constructor', 'destructor', 'operator', 'property', 'record', 'object', 'class', 'packed', 'bitpacked', 'array', 'set', 'file', 'generic', 'specialize', 'exports', 'out'];
const MODIFIER = ['forward', 'external', 'virtual', 'override', 'overload', 'abstract', 'reintroduce', 'cdecl', 'stdcall', 'register', 'pascal', 'safecall', 'inline', 'far', 'near', 'assembler',
  'private', 'protected', 'public', 'published', 'strict', 'static', 'absolute', 'default', 'read', 'write', 'nodefault', 'stored', 'deprecated', 'platform', 'varargs', 'export', 'interrupt'];
const WORDOPS = ['and', 'or', 'not', 'xor', 'div', 'mod', 'shl', 'shr', 'in', 'is', 'as', 'and_then', 'or_else'];
// src/driver/vocab.c, k_vname: the standard routines; then the ones every Free Pascal text uses.
const ROUTINES = ('abs addr append arctan assert chr copy cos dispose eof eoln exp fileexists format frac halt ioresult ln mark mkdir move now paramcount paramstr pos random randomize readln release ' +
  'reset rewrite rmdir round setlength sin sqr sqrt stringofchar trunc upcase write writeln length read new ord pred succ odd inc dec high low sizeof assign close insert delete concat str val ' +
  'lowercase uppercase trim inttostr strtoint floattostr strtofloat fillchar freemem getmem include exclude page put get pack unpack flush seek filepos filesize erase rename blockread blockwrite ' +
  'int pi power max min swap hi lo chdir getdir runerror assigned free create destroy writestr readstr').split(' ');
const TYPES = [...new Set([...WORDS.pasTypes, 'integer', 'real', 'boolean', 'char', 'string', 'text', 'byte', 'word', 'longint', 'shortint', 'smallint', 'cardinal', 'int64', 'qword', 'single',
  'double', 'extended', 'pointer', 'ansistring', 'shortstring', 'widestring', 'unicodestring', 'widechar', 'pchar', 'variant', 'tobject', 'textfile'])];
const comments = [
  { begin: '\\{\\$', end: '\\}', name: 'meta.preprocessor.pascal', beginCaptures: cap0('punctuation.definition.directive.begin.pascal'), endCaptures: cap0('punctuation.definition.directive.end.pascal'),
    patterns: [{ match: '\\G[A-Za-z]+', name: 'keyword.control.directive.pascal' }, { match: '[^}\\s]+', name: 'constant.other.directive.pascal' }] },
  { begin: '\\(\\*\\$', end: '\\*\\)', name: 'meta.preprocessor.pascal', beginCaptures: cap0('punctuation.definition.directive.begin.pascal'), endCaptures: cap0('punctuation.definition.directive.end.pascal'),
    patterns: [{ match: '\\G[A-Za-z]+', name: 'keyword.control.directive.pascal' }, { match: '(?:[^*\\s]|\\*(?!\\)))+', name: 'constant.other.directive.pascal' }] },
  { begin: '\\{', end: '\\}', name: 'comment.block.curly.pascal', beginCaptures: cap0('punctuation.definition.comment.begin.pascal'), endCaptures: cap0('punctuation.definition.comment.end.pascal') },
  { begin: '\\(\\*', end: '\\*\\)', name: 'comment.block.paren-star.pascal', beginCaptures: cap0('punctuation.definition.comment.begin.pascal'), endCaptures: cap0('punctuation.definition.comment.end.pascal') },
  { begin: '//', end: '$', name: 'comment.line.double-slash.pascal', beginCaptures: cap0('punctuation.definition.comment.pascal') },
];
const w = (list) => '(?i:\\b(?:' + alt(list) + ')\\b)';
export default {
  name: 'Pascal',
  scopeName: 'source.pascal',
  patterns: [{ include: '#code' }],
  repository: {
    comments: { patterns: comments },
    code: { patterns: [
      { include: '#comments' },
      { begin: "'", end: "'(?!')|$", name: 'string.quoted.single.pascal', beginCaptures: cap0('punctuation.definition.string.begin.pascal'), endCaptures: cap0('punctuation.definition.string.end.pascal'),
        patterns: [{ match: "''", name: 'constant.character.escape.pascal' }] },
      { match: '#(?:\\$\\h+|\\d+|%[01]+|&[0-7]+)', name: 'constant.character.pascal' },
      { match: '\\$\\h+', name: 'constant.numeric.integer.hexadecimal.pascal' },
      { match: '&[0-7]+', name: 'constant.numeric.integer.octal.pascal' },
      { match: '%[01]+', name: 'constant.numeric.integer.binary.pascal' },
      { match: '\\b\\d+(?:\\.\\d+(?:[eE][+-]?\\d+)?|[eE][+-]?\\d+)', name: 'constant.numeric.float.pascal' },
      { match: '\\b\\d+\\b', name: 'constant.numeric.integer.pascal' },
      // the name a declaration gives
      { match: '(?i:\\b(program|unit|library)\\b)\\s+(' + ID + '(?:\\.' + ID + ')*)', captures: cap('storage.type.module.pascal', 'entity.name.section.pascal') },
      { match: '(?i:\\b(procedure|function|constructor|destructor)\\b)\\s+((?:' + ID + '\\.)*)(' + ID + ')', captures: cap('storage.type.function.pascal', 'entity.name.type.pascal', 'entity.name.function.pascal') },
      { match: '(?i:\\b(label|goto)\\b)\\s+(' + ID + '|\\d+)', captures: cap('keyword.control.pascal', 'entity.name.label.pascal') },
      { match: '^\\s*(' + ID + ')\\s*(=)\\s*(?=(?i:packed\\s+|bitpacked\\s+)?(?i:record|class|object|interface|array|set|file|\\^|\\()\\b|\\^)', captures: cap('entity.name.type.pascal', 'keyword.operator.comparison.pascal') },
      { match: '(?i:\\b(?:true|false|nil|maxint)\\b)', name: 'constant.language.pascal' },
      { match: w(WORDOPS), name: 'keyword.operator.word.pascal' },
      { match: w(CONTROL), name: 'keyword.control.pascal' },
      { match: '(?i:\\b(?:procedure|function|constructor|destructor|operator)\\b)', name: 'storage.type.function.pascal' },
      { match: w(DECL), name: 'storage.type.pascal' },
      { match: w(TYPES) + '(?!\\s*\\()', name: 'support.type.pascal' },
      { match: '(?<!\\.)' + w(ROUTINES), name: 'support.function.pascal' },
      { match: w(MODIFIER) + '(?=\\s*;)', name: 'storage.modifier.pascal' },
      { match: '(?i:\\b(?:private|protected|public|published|strict)\\b)', name: 'storage.modifier.pascal' },
      { match: ID + '(?=\\s*\\()', name: 'entity.name.function.call.pascal' },
      { match: ID, name: 'variable.other.pascal' },
      { match: ':=|\\+=|-=|\\*=|/=', name: 'keyword.operator.assignment.pascal' },
      { match: '<>|<=|>=|<|>|=|><', name: 'keyword.operator.comparison.pascal' },
      { match: '\\.\\.', name: 'keyword.operator.range.pascal' },
      { match: '\\*\\*|[-+*/]', name: 'keyword.operator.arithmetic.pascal' },
      { match: '[@^]', name: 'keyword.operator.pointer.pascal' },
      { match: ';', name: 'punctuation.terminator.statement.pascal' },
      { match: ',', name: 'punctuation.separator.comma.pascal' },
      { match: ':', name: 'punctuation.separator.colon.pascal' },
      { match: '\\.', name: 'punctuation.accessor.pascal' },
      { match: '\\(\\.|\\[', name: 'punctuation.section.brackets.begin.pascal' }, { match: '\\.\\)|\\]', name: 'punctuation.section.brackets.end.pascal' },
      { match: '\\(', name: 'punctuation.section.parens.begin.pascal' }, { match: '\\)', name: 'punctuation.section.parens.end.pascal' },
    ] },
  },
};
