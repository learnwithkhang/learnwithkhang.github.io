import assert from 'node:assert/strict';
import { test } from 'node:test';
import { attend, draw, nextOptions, softmax, trainStep, withTemperature } from './ai-swe-llm-demos.ts';

const corpus = ['a b x .', 'a b y .', 'a b y .', 'c b z .'].map((s) => s.split(' '));

test('next options: the first token is counted from sentence starts only', () => {
  assert.deepEqual(nextOptions(corpus, []), [{ token: 'a', p: 0.75 }, { token: 'c', p: 0.25 }]);
});

test('next options: two tokens of context beat one', () => {
  assert.deepEqual(nextOptions(corpus, ['c', 'b']), [{ token: 'z', p: 1 }]);
  assert.deepEqual(nextOptions(corpus, ['a', 'b']).map((o) => o.token), ['y', 'x']);
});

test('next options: an unseen pair falls back to the last token, and a full stop ends the text', () => {
  assert.equal(nextOptions(corpus, ['q', 'b']).length, 3);
  assert.deepEqual(nextOptions(corpus, ['a', 'b', 'x', '.']), []);
});

test('draw: r picks by cumulative probability', () => {
  const o = [{ token: 'a', p: 0.5 }, { token: 'b', p: 0.5 }];
  assert.deepEqual([draw(o, 0), draw(o, 0.49), draw(o, 0.5), draw(o, 0.999)], ['a', 'a', 'b', 'b']);
});

test('training: each step makes the right token more likely and keeps the total at 1', () => {
  let s = [0, 0, 0, 0];
  let before = 0.25;
  for (let i = 0; i < 50; i++) {
    s = trainStep(s, 2);
    const p = softmax(s);
    assert.ok(p[2] > before);
    assert.ok(Math.abs(p.reduce((a, b) => a + b, 0) - 1) < 1e-9);
    before = p[2];
  }
  assert.ok(before > 0.9);
});

test('temperature: 1 changes nothing, low sharpens, high flattens, 0 keeps the top', () => {
  const p = [0.5, 0.3, 0.2];
  assert.deepEqual(withTemperature(p, 1).map((x) => Math.round(x * 100)), [50, 30, 20]);
  assert.ok(withTemperature(p, 0.3)[0] > 0.8);
  assert.ok(withTemperature(p, 2)[0] < 0.45);
  assert.deepEqual(withTemperature(p, 0), [1, 0, 0]);
});

test('attention: the key that matches the query gets most of the weight', () => {
  const keys = [[3, 0], [0, 3], [0, 0]];
  assert.deepEqual(attend([1, 0], keys).scores, [3, 0, 0]);
  assert.ok(attend([1, 0], keys).weights[0] > 0.9);
  assert.ok(attend([0, 1], keys).weights[1] > 0.9);
  assert.deepEqual(attend([0, 0], keys).weights.map((w) => w.toFixed(3)), ['0.333', '0.333', '0.333']);
});
