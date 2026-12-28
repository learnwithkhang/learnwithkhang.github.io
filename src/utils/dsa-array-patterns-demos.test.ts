import assert from 'node:assert/strict';
import { test } from 'node:test';
import { bannerSteps, stackSteps, windowSteps } from './dsa-array-patterns-demos.ts';

// A fixed sequence, so a failure can be replayed.
let seed = 7;
const next = (n: number) => (seed = (seed * 48271) % 2147483647) % n;
const inputs = Array.from({ length: 300 }, () => Array.from({ length: 2 + next(9) }, () => 1 + next(9)));

test('banner demo ends on the best of all pairs', () => {
  for (const poles of inputs) {
    const all = poles.flatMap((a, i) => poles.slice(i + 1).map((b, j) => (j + 1) * Math.min(a, b)));
    assert.equal(bannerSteps(poles).at(-1)!.best, Math.max(...all), String(poles));
  }
});

test('window demo ends on the shortest run that reaches the target, and its total matches the window', () => {
  for (const volumes of inputs) {
    const target = 1 + next(30);
    const sum = (a: number, b: number) => volumes.slice(a, b).reduce((x, y) => x + y, 0);
    const lengths = volumes.flatMap((_, i) => volumes.map((_, j) => j + 1).filter((end) => end > i && sum(i, end) >= target).map((end) => end - i));
    const steps = windowSteps(volumes, target);
    assert.equal(steps.at(-1)!.best, lengths.length ? Math.min(...lengths) : 0, `${volumes} ${target}`);
    for (const s of steps) assert.equal(s.total, sum(s.left, s.right + 1));
  }
});

test('stack demo ends with the true waits, and the stack prices never rise', () => {
  for (const prices of inputs) {
    const want = prices.map((p, i) => Math.max(0, prices.findIndex((q, j) => j > i && q > p) - i));
    const steps = stackSteps(prices);
    assert.deepEqual(steps.at(-1)!.waits, want, String(prices));
    for (const s of steps) s.stack.slice(1).forEach((day, i) => assert.ok(prices[day] <= prices[s.stack[i]]));
  }
});

test('banner notes name the side that is dropped next', () => {
  for (const poles of inputs) {
    const steps = bannerSteps(poles);
    steps.slice(0, -1).forEach((s, i) => {
      const side = steps[i + 1].left > s.left ? 'left' : 'right';
      assert.match(s.note.en, new RegExp(`The ${side} pole`), String(poles));
      assert.equal(s.note.en.includes('ties'), poles[s.left] === poles[s.right]);
    });
  }
});

test('window notes agree with the total, and never ask to grow past the last trade', () => {
  for (const volumes of inputs) {
    for (const s of windowSteps(volumes, 7)) assert.equal(/at least|still enough/.test(s.note.en), s.total >= 7, s.note.en);
    assert.doesNotMatch(windowSteps(volumes, 7).at(-1)!.note.en, /grow again/);
  }
  assert.match(windowSteps([1, 2, 1, 1, 1], 7).at(-1)!.note.en, /no run reaches it/);
});
