const { test } = require('node:test');
const assert = require('node:assert');
const { increment } = require('./counter.js');

test('increments zero to one', () => {
  assert.strictEqual(increment(0), 1);
});

test('increments a negative count', () => {
  assert.strictEqual(increment(-1), 0);
  assert.strictEqual(increment(-100), -99);
});

test('increments a positive count', () => {
  assert.strictEqual(increment(5), 6);
});

test('repeated calls keep adding one', () => {
  let count = 0;
  count = increment(count);
  assert.strictEqual(count, 1);
  count = increment(count);
  count = increment(count);
  assert.strictEqual(count, 3);
});

test('is pure: does not mutate the input', () => {
  const n = 41;
  increment(n);
  assert.strictEqual(n, 41);
});
