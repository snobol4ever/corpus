// Prolog, as SWI-Prolog writes it. Truth read: src/parsers/prolog/prolog_lex.c of the compiler (character classes, 0'c characters, radix and rational numbers, quoted atoms,
// double-quoted and back-quoted strings, the two comment forms); built-in predicates: src/parsers/prolog/prolog_stands.inc and the rows "pl" of src/runtime/builtins.inc
// (words.json), and by hand the standard predicates every Prolog text uses.
import fs from 'node:fs';
import { alt, cap, cap0 } from './util.mjs';
const WORDS = JSON.parse(fs.readFileSync(new URL('./words.json', import.meta.url), 'utf8'));
const STANDARD = ('abolish append asserta assertz assert atom_chars atom_codes atom_concat atom_length atom_number atom_string atom_to_term atomic_list_concat bagof catch char_code clause close ' +
  'consult current_input current_output current_predicate current_prolog_flag delete dynamic discontiguous ensure_loaded exclude findall flush_output foldl format garbage_collect get_char get_code ' +
  'include last length maplist member memberchk msort multifile nb_getval nb_setval b_getval b_setval nth0 nth1 number_chars number_codes number_string number_vars numlist open peek_char predsort ' +
  'print print_message put_char read read_term retract retractall reverse select set_prolog_flag setof sort split_string string_chars string_codes string_concat string_length string_to_atom ' +
  'sub_atom sub_string sum_list sumlist max_list min_list list_to_set subtract intersection union exclude partition tab term_to_atom throw use_module module var nonvar write_term aggregate_all ' +
  'succ_or_fail nb_current assertion must_be is_dict tabling table string_code char_type code_type upcase_atom downcase_atom term_string sformat with_output_to read_term_from_atom number_vars ' +
  'keysort pairs_keys_values pairs_keys pairs_values last sumlist exclude nl halt').split(' ');
const DIRECTIVES = ['module', 'use_module', 'ensure_loaded', 'include', 'dynamic', 'discontiguous', 'multifile', 'table', 'initialization', 'op', 'set_prolog_flag', 'meta_predicate', 'module_transparent',
  'thread_local', 'public', 'if', 'elif', 'else', 'endif', 'consult', 'license', 'encoding', 'style_check', 'set_stream', 'volatile', 'create_prolog_flag', 'reexport', 'format_predicate'];
const SYM = '[-+*/\\\\^<>=~:.?@#&$]';
const ALNUM = '[\\p{L}\\p{N}_]';
const ESC = { match: '\\\\(?:x\\h+\\\\?|[0-7]+\\\\?|u\\h{4}|U\\h{8}|.)|\\\\$', name: 'constant.character.escape.pl' };
const FMT = { match: '~(?:\\d+|\\*)?[acdDeEfgGinpqrRsStw|+~]', name: 'constant.other.placeholder.pl' };
const quoted = (q, scope) => ({ begin: q, end: q + '(?!' + q + ')|(?<!\\\\|\\\\\\n)$', name: scope, beginCaptures: cap0('punctuation.definition.string.begin.pl'), endCaptures: cap0('punctuation.definition.string.end.pl'),
  patterns: [ESC, { match: q + q, name: 'constant.character.escape.pl' }, FMT] });
const sym = (re, name) => ({ match: '(?<!' + SYM + ')(?:' + re + ')(?!' + SYM + ')', name });
export default {
  name: 'Prolog',
  scopeName: 'source.pl',
  patterns: [{ match: '\\A#!.*$', name: 'comment.line.shebang.pl' }, { include: '#code' }],
  repository: {
    code: { patterns: [
      { begin: '%', end: '$', name: 'comment.line.percentage.pl', beginCaptures: cap0('punctuation.definition.comment.pl') },
      { begin: '/\\*', end: '\\*/', name: 'comment.block.pl', beginCaptures: cap0('punctuation.definition.comment.begin.pl'), endCaptures: cap0('punctuation.definition.comment.end.pl') },
      // 0'c: the code of a character
      { match: "(?<!" + ALNUM + ")0'(?:\\\\(?:x\\h+\\\\?|[0-7]+\\\\?|.)|''|[^\\\\])", name: 'constant.character.pl' },
      quoted('"', 'string.quoted.double.pl'),
      quoted('\x60', 'string.quoted.other.backtick.pl'),
      // a directive's word after :-
      { match: '^(:-)\\s*(' + alt(DIRECTIVES) + ')(?!' + ALNUM + ')', captures: cap('keyword.control.directive.pl', 'keyword.control.directive.pl') },
      // the head of a clause: an atom in column 1
      { match: "^(?:[a-z]" + ALNUM + "*|'(?:[^'\\\\]|\\\\.|'')*')(?=\\(|\\s*(?::-|-->)|\\s*\\.\\s*(?:%.*)?$)", name: 'entity.name.function.pl' },
      { begin: "'", end: "'(?!')|(?<!\\\\|\\\\\\n)$", name: 'string.quoted.single.atom.pl', beginCaptures: cap0('punctuation.definition.string.begin.pl'), endCaptures: cap0('punctuation.definition.string.end.pl'),
        patterns: [ESC, { match: "''", name: 'constant.character.escape.pl' }, FMT] },
      // numbers
      { match: "(?<!" + ALNUM + ")(?:0x\\h+|0o[0-7]+|0b[01]+|\\d+'[0-9A-Za-z]+)(?!" + ALNUM + ")", name: 'constant.numeric.integer.radix.pl' },
      { match: '(?<!' + ALNUM + ')\\d+(?:_\\d+)*(?:\\.\\d+(?:[eE][+-]?\\d+)?(?:Inf|NaN)?|[eE][+-]?\\d+)(?!' + ALNUM + ')', name: 'constant.numeric.float.pl' },
      { match: '(?<!' + ALNUM + ')\\d+(?:_\\d+)*[rR]\\d+(?:_\\d+)*(?!' + ALNUM + ')', name: 'constant.numeric.rational.pl' },
      { match: '(?<!' + ALNUM + ')\\d+(?:_\\d+)*(?!' + ALNUM + ')', name: 'constant.numeric.integer.pl' },
      // variables
      { match: '(?<!' + ALNUM + ')_(?!' + ALNUM + ')', name: 'variable.language.anonymous.pl' },
      { match: '(?<!' + ALNUM + ')[\\p{Lu}_]' + ALNUM + '*', name: 'variable.other.pl' },
      // words
      { match: '(?<!' + ALNUM + ')(?:is|mod|rem|div|rdiv|xor|divmod|as)(?!' + ALNUM + '|\\()', name: 'keyword.operator.word.pl' },
      { match: '(?<!' + ALNUM + ')(?:true|false|fail|otherwise)(?!' + ALNUM + '|\\()', name: 'constant.language.pl' },
      { match: '(?<!' + ALNUM + ')(?:dynamic|discontiguous|multifile|table|initialization|meta_predicate|module_transparent|thread_local|public|volatile)(?!' + ALNUM + '|\\()', name: 'storage.modifier.pl' },
      { match: '(?<!' + ALNUM + ')(?:' + alt([...WORDS.pl, ...STANDARD]) + ')(?=\\()', name: 'support.function.pl' },
      { match: '(?<!' + ALNUM + ')(?:nl|halt|repeat|listing|told|seen|garbage_collect|trace|notrace|abort|break)(?!' + ALNUM + '|\\()', name: 'support.function.pl' },
      { match: '[\\p{Ll}]' + ALNUM + '*(?=\\()', name: 'entity.name.function.call.pl' },
      { match: '[\\p{Ll}\\p{Lo}]' + ALNUM + '*', name: 'constant.other.atom.pl' },
      // the end of a clause
      { match: '(?<!' + SYM + ')\\.(?=\\s|%|$)', name: 'punctuation.terminator.clause.pl' },
      // operators: an atom of symbol characters is read whole
      sym(':-|-->|\\?-', 'keyword.control.neck.pl'),
      sym('->|\\*->', 'keyword.control.conditional.pl'),
      sym('\\\\\\+', 'keyword.operator.logical.negation.pl'),
      sym('=\\.\\.|=@=|\\\\=@=|==|\\\\==|=|\\\\=|@<|@=<|@>|@>=|=:=|=\\\\=|<|>|=<|>=', 'keyword.operator.comparison.pl'),
      sym('\\+|-|\\*|/|//|\\*\\*|\\^|<<|>>|/\\\\|\\\\/|\\\\', 'keyword.operator.arithmetic.pl'),
      { match: SYM + '+', name: 'keyword.operator.pl' },
      { match: '!', name: 'keyword.control.cut.pl' },
      { match: ';', name: 'keyword.control.disjunction.pl' },
      { match: ',', name: 'punctuation.separator.comma.pl' },
      { match: '\\|\\|?', name: 'punctuation.separator.list-tail.pl' },
      { match: '\\(', name: 'punctuation.section.parens.begin.pl' }, { match: '\\)', name: 'punctuation.section.parens.end.pl' },
      { match: '\\[', name: 'punctuation.section.brackets.begin.pl' }, { match: '\\]', name: 'punctuation.section.brackets.end.pl' },
      { match: '\\{', name: 'punctuation.section.braces.begin.pl' }, { match: '\\}', name: 'punctuation.section.braces.end.pl' },
    ] },
  },
};
