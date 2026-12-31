// SNOBOL4 (also SPITBOL): a language of lines. Truth read: src/parsers/snobol4/snobol4.l of the compiler.
// Column 1 decides: "*" a comment line, "-" a control line, "+" or "." a continuation, a letter or digit a label, a blank the statement body.
import { alt, cap, cap0 } from './util.mjs';
import { ID, IDEND, GOTO_SPECIAL, commonRepository } from './sno-common.mjs';
const x = 'sno';
const common = commonRepository(x, { doubled: false, multiline: false });
export default {
  name: 'SNOBOL4',
  scopeName: 'source.sno',
  patterns: [
    { match: '\\A#!.*$', name: 'comment.line.shebang.sno' },
    { match: '^(\\*).*$', name: 'comment.line.asterisk.sno', captures: cap('punctuation.definition.comment.sno') },
    { begin: '^-[A-Za-z]*', end: '$', beginCaptures: cap0('keyword.control.directive.sno'), name: 'meta.preprocessor.sno',
      patterns: [{ include: '#strings' }, { include: '#numbers' }, { match: '[^\\s\'"]+', name: 'constant.other.directive.sno' }] },
    { match: '^[+.]', name: 'punctuation.separator.continuation.sno' },
    { match: '^(?:END|end)(?=[ \\t;]|$)', name: 'keyword.control.end.sno' },
    { match: '^[A-Za-z0-9][^ \\t;]*', name: 'entity.name.label.sno' },
    { include: '#statement' },
  ],
  repository: {
    ...common,
    statement: { patterns: [
      { match: '(;)(\\*.*)$', captures: cap('punctuation.terminator.statement.sno', 'comment.line.asterisk.sno') },
      { match: '(;)([A-Za-z0-9][^ \\t;]*)?', captures: cap('punctuation.terminator.statement.sno', 'entity.name.label.sno') },
      { include: '#goto' },
      { include: '#expression' },
    ] },
    expression: { patterns: [
      { include: '#prototypes' }, { include: '#strings' }, { include: '#keywords' }, { include: '#numbers' }, { include: '#names' }, { include: '#operators' }, { include: '#punctuation' },
    ] },
    // The goto field: from the colon to the end of the statement. :(L)  :S(L)  :F(L)  :S(L)F(M)  :<code>  :($name)
    goto: {
      begin: ':', end: '(?=;)|$', beginCaptures: cap0('punctuation.separator.goto.sno'), name: 'meta.goto.sno',
      patterns: [
        { match: '[SsFf](?=[ \\t]*[(<\\[])', name: 'keyword.control.conditional.sno' },
        { begin: '[(<\\[]', end: '[)>\\]]|(?=;)|$', beginCaptures: cap0('punctuation.section.goto.begin.sno'), endCaptures: cap0('punctuation.section.goto.end.sno'),
          patterns: [
            { begin: '\\$', end: '(?=[)>\\]]|;|$)', beginCaptures: cap0('keyword.operator.indirection.sno'), patterns: [{ include: '#goto-nested' }, { include: '#expression' }] },
            { match: '(?i:\\b(?:' + alt(GOTO_SPECIAL) + '))' + IDEND, name: 'keyword.control.flow.sno' },
            { match: ID, name: 'entity.name.label.reference.sno' },
            { include: '#goto-nested' },
            { include: '#expression' },
          ] },
        { match: '\\S', name: 'invalid.illegal.goto.sno' },
      ],
    },
    'goto-nested': { begin: '\\(', end: '\\)|(?=;)|$', beginCaptures: cap0('punctuation.section.parens.begin.sno'), endCaptures: cap0('punctuation.section.parens.end.sno'),
      patterns: [{ include: '#goto-nested' }, { include: '#expression' }] },
    punctuation: { patterns: [
      { match: '\\(', name: 'punctuation.section.parens.begin.sno' },
      { match: '\\)', name: 'punctuation.section.parens.end.sno' },
      { match: '[\\[<]', name: 'punctuation.section.brackets.begin.sno' },
      { match: '[\\]>]', name: 'punctuation.section.brackets.end.sno' },
      { match: ',', name: 'punctuation.separator.comma.sno' },
    ] },
  },
};
