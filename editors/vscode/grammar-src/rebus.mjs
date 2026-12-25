// Rebus: SNOBOL4's values and patterns in Icon-like clothes; letters' case does not matter in its reserved words. Truth read: src/parsers/rebus/rebus.l of the compiler.
import { alt, cap, cap0 } from './util.mjs';
import { ID, commonRepository } from './sno-common.mjs';
const common = commonRepository('reb', { doubled: false, multiline: false });
const CONTROL = ['CASE', 'DEFAULT', 'DO', 'ELSE', 'END', 'EXIT', 'FAIL', 'FOR', 'FROM', 'BY', 'IF', 'NEXT', 'OF', 'REPEAT', 'RETURN', 'STOP', 'THEN', 'TO', 'UNLESS', 'UNTIL', 'WHILE'];
export default {
  name: 'Rebus',
  scopeName: 'source.reb',
  patterns: [
    { begin: '#', end: '$', name: 'comment.line.number-sign.reb', beginCaptures: cap0('punctuation.definition.comment.reb') },
    { begin: '(?i:\\b(function|procedure)\\b)\\s+(' + ID + ')\\s*(\\()', end: '\\)', name: 'meta.function.reb',
      beginCaptures: cap('storage.type.function.reb', 'entity.name.function.reb', 'punctuation.section.parens.begin.reb'), endCaptures: cap0('punctuation.section.parens.end.reb'),
      patterns: [{ match: ID, name: 'variable.parameter.reb' }, { match: ',', name: 'punctuation.separator.comma.reb' }] },
    { begin: '(?i:\\b(record)\\b)\\s+(' + ID + ')\\s*(\\()', end: '\\)', name: 'meta.record.reb',
      beginCaptures: cap('storage.type.record.reb', 'entity.name.type.reb', 'punctuation.section.parens.begin.reb'), endCaptures: cap0('punctuation.section.parens.end.reb'),
      patterns: [{ match: ID, name: 'variable.other.member.reb' }, { match: ',', name: 'punctuation.separator.comma.reb' }] },
    { match: '(?i:\\b(?:function|procedure|record)\\b)', name: 'storage.type.reb' },
    { match: '(?i:\\b(?:local|initial)\\b)', name: 'storage.modifier.reb' },
    { match: '(?i:\\b(?:' + alt(CONTROL) + ')\\b)(?!\\()', name: 'keyword.control.reb' },
    { include: '#strings' }, { include: '#keywords' }, { include: '#numbers' }, { include: '#names' },
    { match: ':=:|\\|\\|:=|\\+:=|-:=|:=|<-|\\?-', name: 'keyword.operator.assignment.reb' },
    { match: '~==|~=|>>=|<<=|>>|<<|>=|<=|==|=|<|>', name: 'keyword.operator.comparison.reb' },
    { match: '\\|\\|', name: 'keyword.operator.concatenation.reb' },
    { match: '\\*\\*|[-+*/%^]', name: 'keyword.operator.arithmetic.reb' },
    { match: '\\+:|[|?.$@~!\\\\&]', name: 'keyword.operator.reb' },
    { match: '\\(', name: 'punctuation.section.parens.begin.reb' }, { match: '\\)', name: 'punctuation.section.parens.end.reb' },
    { match: '\\[', name: 'punctuation.section.brackets.begin.reb' }, { match: '\\]', name: 'punctuation.section.brackets.end.reb' },
    { match: '\\{', name: 'punctuation.section.block.begin.reb' }, { match: '\\}', name: 'punctuation.section.block.end.reb' },
    { match: ',', name: 'punctuation.separator.comma.reb' }, { match: ';', name: 'punctuation.terminator.statement.reb' }, { match: ':', name: 'punctuation.separator.colon.reb' },
  ],
  repository: { strings: common.strings, keywords: common.keywords, numbers: common.numbers, names: common.names },
};
