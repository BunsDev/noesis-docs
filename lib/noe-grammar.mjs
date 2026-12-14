// TextMate grammar for Noesis programs (.noe), registered with Shiki in
// source.config.ts so ```noe fences highlight. It mirrors the token set in
// crates/core/src/language.rs: one keyword list, two types, eight binary
// operators, decimal integers, JSON double-quoted labels, and # comments.
export const noeGrammar = {
  name: 'noe',
  aliases: ['noesis'],
  scopeName: 'source.noe',
  patterns: [
    { name: 'comment.line.number-sign.noe', match: '#.*$' },
    {
      name: 'string.quoted.double.noe',
      begin: '"',
      end: '"',
      patterns: [{ name: 'constant.character.escape.noe', match: '\\\\.' }],
    },
    {
      match: '\\b(familiar)\\s+([A-Za-z][A-Za-z0-9_]*)',
      captures: {
        1: { name: 'keyword.declaration.noe' },
        2: { name: 'entity.name.type.noe' },
      },
    },
    {
      match: '\\b(input|belief)\\s+([A-Za-z][A-Za-z0-9_]*)',
      captures: {
        1: { name: 'keyword.declaration.noe' },
        2: { name: 'variable.other.definition.noe' },
      },
    },
    {
      name: 'keyword.control.noe',
      match: '\\b(intent|propose|assess|when|sandbox|wasm|check|view|show)\\b',
    },
    { name: 'keyword.operator.word.noe', match: '\\b(not|and|or)\\b' },
    { name: 'storage.type.noe', match: '\\b(int|bool)\\b' },
    { name: 'constant.language.boolean.noe', match: '\\b(true|false)\\b' },
    { name: 'constant.numeric.integer.noe', match: '\\b[0-9]+\\b' },
    { name: 'keyword.operator.comparison.noe', match: '==|!=|<=|>=|<|>' },
    { name: 'keyword.operator.assignment.noe', match: '=' },
    { name: 'punctuation.noe', match: '[{}():]' },
  ],
};
