import { test } from 'node:test';
import assert from 'node:assert/strict';
import { trace } from './dsa-backtracking-demos.ts';

const end = (o: Parameters<typeof trace>[0]) => trace(o).steps.at(-1)!;
const abc = ['A', 'B', 'C'];

test('subsets, pairs and orders keep what the Python functions print', () => {
  assert.deepEqual(end({ items: abc, mode: 'subsets' }).found, ['∅', 'A', 'AB', 'ABC', 'AC', 'B', 'BC', 'C']);
  assert.deepEqual(end({ items: abc, mode: 'pairs' }).found, ['AB', 'AC', 'BC']);
  assert.deepEqual(end({ items: abc, mode: 'orders' }).found, ['ABC', 'ACB', 'BAC', 'BCA', 'CAB', 'CBA']);
});

test('every choice is undone and the path ends empty', () => {
  const { steps } = trace({ items: abc, mode: 'orders' });
  const count = (act: string) => steps.filter((s) => s.act === act).length;
  assert.equal(count('choose'), count('undo'));
  assert.deepEqual(steps.at(-1)!.path, []);
});

test('pruning keeps the same answers with fewer calls', () => {
  const items = [50, 10, 60, 20];
  const all = end({ items, mode: 'sum', target: 70 });
  const cut = end({ items, mode: 'sum', target: 70, prune: true });
  assert.deepEqual(cut.found, all.found);
  assert.deepEqual(cut.found, ['10 + 60', '20 + 50']);
  assert.equal(all.calls, 16);
  assert.ok(cut.calls < all.calls);
});

test('the skip rule removes repeats; skipping from i > 0 loses an answer', () => {
  const run = (skip: 'none' | 'start' | 'zero') => end({ items: [20, 20, 30, 50], mode: 'sum', target: 70, prune: true, skip }).found;
  assert.deepEqual(run('none'), ['20 + 20 + 30', '20 + 50', '20 + 50']);
  assert.deepEqual(run('start'), ['20 + 20 + 30', '20 + 50']);
  assert.deepEqual(run('zero'), ['20 + 50']);
});

test('the drawn tree, the cuts and the amounts follow the search', () => {
  const { nodes, steps } = trace({ items: [10, 20, 50, 60], mode: 'sum', target: 30, prune: true });
  assert.deepEqual(steps.map((s) => (s.item ? `${s.act} ${s.item}` : s.act)), [
    'start', 'choose 10', 'choose 20', 'undo 20', 'cut 50', 'undo 10', 'choose 20', 'cut 50', 'undo 20', 'cut 50', 'done',
  ]);
  assert.deepEqual(steps.filter((s) => s.act === 'cut').map((s) => s.left), [20, 10, 30]);
  assert.equal(nodes.filter((n) => n.kind === 'cut').length, 6);
  const labels = (id: number): string[] => (nodes[id].parent === null ? [] : [...labels(nodes[id].parent!), nodes[id].label]);
  for (const s of steps.filter((x) => x.act === 'choose')) assert.deepEqual(labels(s.node), s.path);
  assert.deepEqual(nodes.filter((n) => n.kept).map((n) => labels(n.id)), [['10', '20']]);
});

test('call counts match the Python functions', () => {
  const calls = (items: number[], target: number, prune: boolean, skip: 'none' | 'start' | 'zero' = 'none') => end({ items, mode: 'sum', target, prune, skip }).calls;
  assert.equal(calls([10, 20, 50, 60], 70, true), 9);
  assert.equal(calls([10, 20, 50, 60], 30, true), 4);
  assert.deepEqual((['none', 'start', 'zero'] as const).map((s) => calls([20, 20, 30, 50], 70, true, s)), [11, 8, 6]);
  const skipped = trace({ items: [20, 20, 30, 50], mode: 'sum', target: 70, prune: true, skip: 'start' });
  assert.equal(skipped.nodes.filter((n) => n.kind === 'skip').length, 1);
});
