import test from 'node:test';
import assert from 'node:assert/strict';
import { wrapWords } from './svg-text.ts';

test('keeps a short text on one line', () => {
  assert.deepEqual(wrapWords('React: hooks', 20), ['React: hooks']);
});
test('breaks at spaces and never exceeds the limit', () => {
  assert.deepEqual(wrapWords('React: state, data, performance', 20), ['React: state, data,', 'performance']);
});
test('a line may be exactly as long as the limit', () => {
  assert.deepEqual(wrapWords('ab cd ef', 5), ['ab cd', 'ef']);
});
test('a word longer than the limit keeps its own line', () => {
  assert.deepEqual(wrapWords('a characteristics b', 5), ['a', 'characteristics', 'b']);
});
