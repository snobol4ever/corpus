// What SNOBOL4 and Snocone share: the words of the run-time and the pieces of an expression.
// Truth read: src/parsers/snobol4/snobol4.l, src/parsers/snocone/snocone_lex.c, src/driver/vocab.c (pattern primitives),
// src/runtime/keywords.c (the & keywords), src/runtime/builtins.inc (rows of the vocabulary "sno").
import { alt, cap, cap0 } from './util.mjs';

export const ID = '[A-Za-z[^\\x00-\\x7F]][A-Za-z0-9_.[^\\x00-\\x7F]]*';
export const IDEND = '(?![A-Za-z0-9_.[^\\x00-\\x7F]])';

// src/driver/vocab.c, k_sno_prims: the pattern primitives that take an argument, and those that are values.
export const PATTERN_FUNCTIONS = ['ANY', 'NOTANY', 'SPAN', 'BREAK', 'BREAKX', 'LEN', 'POS', 'RPOS', 'TAB', 'RTAB', 'ARBNO', 'FENCE'];
export const PATTERN_VALUES = ['ARB', 'REM', 'FAIL', 'SUCCEED', 'FENCE', 'FLUSH', 'ABORT', 'BAL'];
// src/runtime/builtins.inc, vocabulary "sno", the names that are plain words; then the standard functions the existing grammar of the corpus listed.
export const FUNCTIONS = ['APPLY', 'ARRAY', 'CODE', 'CONVERT', 'DATA', 'DATATYPE', 'DATE', 'DIFFER', 'DUPL', 'EQ', 'EVAL', 'EXIT', 'GE', 'GT', 'IDENT', 'IDENTICAL', 'INTEGER', 'ITEM', 'LE', 'LEQ',
  'LGE', 'LGT', 'LLE', 'LLT', 'LNE', 'LPAD', 'LT', 'NE', 'OPSYN', 'PROTOTYPE', 'REMDR', 'REPLACE', 'REVERSE', 'RPAD', 'SIZE', 'SUBSTR', 'TABLE', 'TIME', 'TRIM', 'VALUE',
  'ARG', 'DEFINE', 'LOAD', 'LOCAL', 'UNLOAD', 'CHAR', 'COPY', 'FIELD', 'RSORT', 'SORT', 'ATAN', 'CHOP', 'COS', 'EXP', 'LN', 'SIN', 'SQRT', 'TAN', 'BACKSPACE', 'DETACH', 'EJECT', 'ENDFILE',
  'INPUT', 'OUTPUT', 'REWIND', 'SET', 'CLEAR', 'COLLECT', 'DUMP', 'HOST', 'SETEXIT', 'STOPTR', 'TRACE'];
// src/runtime/keywords.c, and the pattern keywords of the language.
export const KEYWORDS = ['ABEND', 'ABORT', 'ALPHABET', 'ANCHOR', 'ARB', 'BAL', 'CASE', 'CODE', 'COMPARE', 'DUMP', 'ERRLIMIT', 'ERRTEXT', 'ERRTYPE', 'FAIL', 'FENCE', 'FILE', 'FNCLEVEL', 'FTRACE',
  'FULLSCAN', 'INPUT', 'LASTFILE', 'LASTLINE', 'LASTNO', 'LCASE', 'LINE', 'MAXINT', 'MAXLNGTH', 'OUTPUT', 'PROFILE', 'REM', 'RTNTYPE', 'STCOUNT', 'STLIMIT', 'STNO', 'SUCCEED', 'TRACE', 'TRIM',
  'UCASE'];
export const IO_VARIABLES = ['INPUT', 'OUTPUT', 'TERMINAL'];
export const GOTO_SPECIAL = ['RETURN', 'FRETURN', 'NRETURN', 'END', 'ABORT', 'CONTINUE', 'SCONTINUE'];

// The prototype inside DEFINE('name(args)locals') and DATA('name(fields)'), for one kind of quote.
function prototype(x, fn, q, qname, nameScope, argScope, localScope) {
  return {
    begin: '(?i:\\b(' + fn + '))(\\()\\s*(' + q + ')',
    end: q + '|$',
    beginCaptures: cap('support.function.' + x, 'punctuation.section.parens.begin.' + x, 'string.quoted.' + qname + '.' + x + ' punctuation.definition.string.begin.' + x),
    endCaptures: cap0('string.quoted.' + qname + '.' + x + ' punctuation.definition.string.end.' + x),
    name: 'meta.prototype.' + x,
    patterns: [
      { match: '\\G\\s*(' + ID + ')', captures: cap(nameScope) },
      { begin: '\\(', end: '\\)|(?=' + q + ')', beginCaptures: cap0('punctuation.section.parens.begin.' + x), endCaptures: cap0('punctuation.section.parens.end.' + x),
        patterns: [{ match: ID, name: argScope }, { match: ',', name: 'punctuation.separator.comma.' + x }] },
      { match: ID, name: localScope },
      { match: ',', name: 'punctuation.separator.comma.' + x },
      { match: '[^' + q + '\\s]', name: 'string.quoted.' + qname + '.' + x },
    ],
  };
}

// The repository entries both grammars use. x is the ending of the scope names ("sno" or "sc"); doubled says whether a doubled quote stands for one quote inside a string.
export function commonRepository(x, { doubled, multiline }) {
  const strEnd = multiline ? '' : '|$';
  const str = (q, qname) => ({
    begin: q, end: q + (doubled ? '(?!' + q + ')' : '') + strEnd, name: 'string.quoted.' + qname + '.' + x,
    beginCaptures: cap0('punctuation.definition.string.begin.' + x), endCaptures: cap0('punctuation.definition.string.end.' + x),
    patterns: doubled ? [{ match: q + q, name: 'constant.character.escape.' + x }] : [],
  });
  return {
    strings: { patterns: [str("'", 'single'), str('"', 'double')] },
    prototypes: { patterns: [
      prototype(x, 'DEFINE', "'", 'single', 'entity.name.function.' + x, 'variable.parameter.' + x, 'variable.other.local.' + x),
      prototype(x, 'DEFINE', '"', 'double', 'entity.name.function.' + x, 'variable.parameter.' + x, 'variable.other.local.' + x),
      prototype(x, 'DATA', "'", 'single', 'entity.name.type.' + x, 'variable.other.member.' + x, 'variable.other.member.' + x),
      prototype(x, 'DATA', '"', 'double', 'entity.name.type.' + x, 'variable.other.member.' + x, 'variable.other.member.' + x),
    ] },
    keywords: { patterns: [
      { match: '(&)(?i:' + alt(KEYWORDS) + ')' + IDEND, name: 'variable.language.keyword.' + x, captures: cap('punctuation.definition.variable.' + x) },
      { match: '(&)' + ID, name: 'variable.other.keyword.' + x, captures: cap('punctuation.definition.variable.' + x) },
    ] },
    numbers: { patterns: [
      { match: '(?<![A-Za-z0-9_.])(?:\\d+\\.\\d*(?:[eEdD][+-]?\\d+)?|\\d+[eEdD][+-]?\\d+)', name: 'constant.numeric.float.' + x },
      { match: '(?<![A-Za-z0-9_.])\\d+', name: 'constant.numeric.integer.' + x },
    ] },
    names: { patterns: [
      { match: '(?i:\\b(?:' + alt(PATTERN_FUNCTIONS) + '))(?=\\()', name: 'support.function.pattern.' + x },
      { match: '(?i:\\b(?:' + alt(FUNCTIONS) + '))(?=\\()', name: 'support.function.' + x },
      { match: ID + '(?=\\()', name: 'entity.name.function.call.' + x },
      { match: '\\b(?:' + alt(PATTERN_VALUES) + ')' + IDEND, name: 'support.constant.pattern.' + x },
      { match: '\\b(?:' + alt(IO_VARIABLES) + ')' + IDEND, name: 'support.variable.io.' + x },
      { match: ID, name: 'variable.other.' + x },
    ] },
    operators: { patterns: [
      { match: '(?<=[ \\t])[.$](?=[ \\t]|$)', name: 'keyword.operator.pattern-assignment.' + x },
      { match: '(?<=[ \\t])\\|(?=[ \\t]|$)', name: 'keyword.operator.alternation.' + x },
      { match: '(?<=[ \\t])\\?(?=[ \\t]|$)', name: 'keyword.operator.match.' + x },
      { match: '(?<=[ \\t])(?:\\*\\*|[-+*/^!])(?=[ \\t]|$)', name: 'keyword.operator.arithmetic.' + x },
      { match: '\\$', name: 'keyword.operator.indirection.' + x },
      { match: '\\.', name: 'keyword.operator.name.' + x },
      { match: '\\*', name: 'keyword.operator.deferred.' + x },
      { match: '@', name: 'keyword.operator.cursor.' + x },
      { match: '[-+]', name: 'keyword.operator.arithmetic.' + x },
      { match: '=', name: 'keyword.operator.assignment.' + x },
      { match: '[|?~%#&/^!\\\\]', name: 'keyword.operator.' + x },
    ] },
  };
}
