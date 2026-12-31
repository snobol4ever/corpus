// Snocone: SNOBOL4's expressions in a language of braces. Truth read: src/parsers/snocone/snocone_lex.c of the compiler (the keyword table KW_TABLE and the scanner's states).
import { alt, cap, cap0 } from './util.mjs';
import { ID, IDEND, commonRepository } from './sno-common.mjs';
const x = 'sc';
const common = commonRepository(x, { doubled: true, multiline: true });
// KW_TABLE of snocone_lex.c.
const CONTROL = ['if', 'else', 'while', 'do', 'for', 'switch', 'case', 'default', 'break', 'continue', 'goto', 'return', 'freturn', 'nreturn'];
export default {
  name: 'Snocone',
  scopeName: 'source.sc',
  patterns: [{ match: '\\A#!.*$', name: 'comment.line.shebang.sc' }, { include: '#code' }],
  repository: {
    ...common,
    code: { patterns: [
      { include: '#comments' },
      // function NAME(args) and procedure NAME(args)
      { begin: '\\b(function|procedure)\\s+(' + ID + ')\\s*(\\()', end: '\\)', name: 'meta.function.sc',
        beginCaptures: cap('storage.type.function.sc', 'entity.name.function.sc', 'punctuation.section.parens.begin.sc'), endCaptures: cap0('punctuation.section.parens.end.sc'),
        patterns: [{ include: '#comments' }, { match: ID, name: 'variable.parameter.sc' }, { match: ',', name: 'punctuation.separator.comma.sc' }] },
      { match: '\\b(function|procedure)\\b', name: 'storage.type.function.sc' },
      // struct NAME { field, field }
      { begin: '\\b(struct)\\s+(' + ID + ')\\s*(\\{)', end: '\\}', name: 'meta.struct.sc',
        beginCaptures: cap('storage.type.struct.sc', 'entity.name.type.sc', 'punctuation.section.block.begin.sc'), endCaptures: cap0('punctuation.section.block.end.sc'),
        patterns: [{ include: '#comments' }, { match: ID, name: 'variable.other.member.sc' }, { match: ',', name: 'punctuation.separator.comma.sc' }] },
      { match: '\\bstruct\\b', name: 'storage.type.struct.sc' },
      { match: '\\b(import)\\b', name: 'keyword.control.import.sc' },
      { match: '\\b(goto)\\s+(' + ID + ')', captures: cap('keyword.control.sc', 'entity.name.label.reference.sc') },
      { match: '\\b(?:' + alt(CONTROL) + ')' + IDEND, name: 'keyword.control.sc' },
      // NAME: at the start of a line is a label
      { match: '^\\s*(' + ID + ')\\s*(:)(?!\\s*[SF]?\\()', captures: cap('entity.name.label.sc', 'punctuation.separator.label.sc') },
      { include: '#prototypes' }, { include: '#strings' }, { include: '#keywords' }, { include: '#numbers' }, { include: '#names' },
      { match: '[-+*/^]=', name: 'keyword.operator.assignment.compound.sc' },
      { include: '#operators' },
      { match: '\\{', name: 'punctuation.section.block.begin.sc' },
      { match: '\\}', name: 'punctuation.section.block.end.sc' },
      { match: '\\(', name: 'punctuation.section.parens.begin.sc' },
      { match: '\\)', name: 'punctuation.section.parens.end.sc' },
      { match: '\\[', name: 'punctuation.section.brackets.begin.sc' },
      { match: '\\]', name: 'punctuation.section.brackets.end.sc' },
      { match: ',', name: 'punctuation.separator.comma.sc' },
      { match: ';', name: 'punctuation.terminator.statement.sc' },
      { match: ':', name: 'punctuation.separator.colon.sc' },
    ] },
    comments: { patterns: [
      { begin: '/\\*', end: '\\*/', name: 'comment.block.sc', beginCaptures: cap0('punctuation.definition.comment.begin.sc'), endCaptures: cap0('punctuation.definition.comment.end.sc') },
      { begin: '//', end: '$', name: 'comment.line.double-slash.sc', beginCaptures: cap0('punctuation.definition.comment.sc') },
    ] },
  },
};
