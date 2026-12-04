import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluate, puzzles } from './app.mjs';

test('balances the first puzzle with the selected integer sum', () => {
  assert.deepEqual(evaluate(puzzles[0], [3, 1, 0]), { left: 11, right: 11, difference: 0, terms: [2, 3, 6] });
});

test('repeated values remain independently selectable', () => {
  assert.equal(evaluate(puzzles[1], [1, 2, 4]).right, 15);
  assert.throws(() => evaluate(puzzles[1], [1, 1, 4]), RangeError);
});

test('an empty pan weighs zero and an unknown token is rejected', () => {
  assert.equal(evaluate(puzzles[2], []).difference, -23);
  assert.throws(() => evaluate(puzzles[2], [8]), RangeError);
});
