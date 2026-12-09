import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluate, nearestBalance, puzzles } from './app.mjs';

test('fractional and unrepresentable totals are invalid for integer balances', () => {
  assert.throws(() => evaluate({ target: 2, weights: [.5] }, [0]), RangeError);
  assert.throws(() => evaluate({ target: 2, weights: [Number.MAX_SAFE_INTEGER, 1] }, [0, 1]), RangeError);
});

test('the nearest solution preserves selections and distinguishes equal values', () => {
  const selected = new Set([2, 4]);
  assert.deepEqual(nearestBalance(puzzles[1], selected), [1, 2, 4]);
  assert.deepEqual([...selected], [2, 4]);
  assert.deepEqual(nearestBalance(puzzles[0], [0, 1, 3]), [0, 1, 3]);
  assert.equal(nearestBalance({ target: 3, weights: [2, 2] }, []), null);
});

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
