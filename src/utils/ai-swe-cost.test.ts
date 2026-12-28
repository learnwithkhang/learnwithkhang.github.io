import assert from 'node:assert/strict';
import test from 'node:test';
import { conversationTokens, costUsd, inputOfTurn, prefixCostUsd } from './ai-swe-cost.ts';

const shape = { system: 800, question: 50, answer: 150 };

test('each request carries all earlier turns', () => {
  assert.equal(inputOfTurn(shape, 1), 850);
  assert.equal(inputOfTurn(shape, 3), 1250);
  assert.deepEqual(conversationTokens(shape, 3), { input: 850 + 1050 + 1250, output: 450 });
});

test('cost uses separate prices for input and output', () => {
  assert.equal(costUsd('opus', 1_000_000, 100_000), 6);
  assert.equal(costUsd('haiku', 1_000_000, 0), 0.1);
});

test('a cached prefix is written once and then read', () => {
  assert.equal(prefixCostUsd('opus', 1_000_000, 3, false), 12);
  assert.ok(Math.abs(prefixCostUsd('opus', 1_000_000, 3, true) - 5.4) < 1e-9);
  assert.ok(prefixCostUsd('opus', 1000, 1, true) > prefixCostUsd('opus', 1000, 1, false));
});
