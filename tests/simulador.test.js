const { test } = require('node:test');
const assert = require('node:assert/strict');
const { simular } = require('../dist/simulador.js');
test('calcula o cenário informado e limita o resultado a zero', () => {
  assert.deepEqual(simular(1000, 10, 5, 20), { brutoIbs: 100, brutoCbs: 50, total: 130 });
  assert.equal(simular(100, 10, 5, 50).total, 0);
});
test('rejeita valores negativos, não finitos e alíquotas acima de 100%', () => {
  for (const args of [[-1, 1, 1, 0], [1, 101, 1, 0], [1, 1, Infinity, 0]]) assert.throws(() => simular(...args), RangeError);
});
