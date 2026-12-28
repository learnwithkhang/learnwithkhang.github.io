import assert from 'node:assert/strict';
import test from 'node:test';
import { ACCOUNTS, FLOOR, JOBS, LOOPED, OPS, SEALED, exits, orderFrames, rings, unionFrames } from './dsa-graph-patterns-demos.ts';

test('starting from every exit puts each square at its distance from the nearest one', () => {
  const together = rings(FLOOR, exits(FLOOR));
  const single = exits(FLOOR).map((door) => rings(FLOOR, [door]));
  const distance = (all: string[][], square: string) => all.findIndex((ring) => ring.includes(square));
  for (const square of together.flat()) {
    assert.equal(distance(together, square), Math.min(...single.map((all) => distance(all, square))), square);
  }
  assert.equal(together.flat().length, [...FLOOR.join('')].filter((m) => m !== '#').length);
});

test('a sealed room is never reached', () => {
  assert.ok(rings(SEALED, exits(SEALED)).flat().length < [...SEALED.join('')].filter((m) => m !== '#').length);
});

test('every job is taken after its needs, and a cycle leaves jobs behind', () => {
  const { order } = orderFrames(JOBS).at(-1)!;
  assert.equal(order.length, 6);
  for (const job of order) for (const need of JOBS[job]) assert.ok(order.indexOf(need) < order.indexOf(job));
  assert.deepEqual(orderFrames(LOOPED).at(-1)!.order, ['trades', 'prices']);
});

test('the size rule and path compression change the shape, never the groups', () => {
  const runs = [[true, true], [true, false], [false, true], [false, false]].map(([s, c]) => unionFrames(OPS, s, c));
  for (const frames of runs) assert.equal(frames.at(-1)!.groups, ACCOUNTS.length - 7);
  const lastFinds = (bySize: boolean, compress: boolean) => unionFrames(OPS, bySize, compress).slice(-2).map((f) => f.followed);
  assert.deepEqual(lastFinds(false, false), [6, 6]);
  assert.deepEqual(lastFinds(false, true), [6, 1]);
  assert.deepEqual(lastFinds(true, false), [0, 0]);
});

test('each job frame keeps its own counts and queue', () => {
  const [first, second] = orderFrames(JOBS);
  assert.deepEqual([first.ready, first.waiting.report, first.waiting.positions], [['trades', 'prices'], 2, 1]);
  assert.deepEqual([second.taken, second.waiting.positions, second.ready], ['trades', 0, ['prices', 'positions']]);
});

test('with both rules every account hangs right under A', () => {
  const frames = unionFrames(OPS, true, true);
  assert.deepEqual(frames.slice(1).map((f) => f.followed), [0, 1, 1, 1, 1, 0, 1, 0, 0]);
  assert.deepEqual(frames.slice(1).map((f) => f.merged), [true, true, true, true, true, true, true, false, false]);
  const { parent } = frames.at(-1)!;
  const root = (x: string): string => (parent[x] === x ? x : root(parent[x]));
  assert.ok(ACCOUNTS.every((x) => root(x) === 'A'));
});
