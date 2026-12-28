// Pure logic for the demos and figures of the post dsa-graph-patterns.

export const FLOOR = ['E.....#.', '.###..#.', '...#....', '.#...##.', '.#.#...E'];
export const SEALED = ['E...#...', '.##.#.#.', '....##..', '.#...###', '...#.#.E'];

type Square = string; // "row,col"

const neighbours = (grid: string[], row: number, col: number): [number, number][] =>
  ([[row - 1, col], [row + 1, col], [row, col - 1], [row, col + 1]] as [number, number][]).filter(
    ([r, c]) => r >= 0 && r < grid.length && c >= 0 && c < grid[0].length && grid[r][c] !== '#',
  );

export const exits = (grid: string[]): Square[] =>
  grid.flatMap((line, r) => [...line].flatMap((mark, c) => (mark === 'E' ? [`${r},${c}`] : [])));

/** Breadth-first search from all `starts` at once. rings[k] holds the squares k moves from the nearest start. */
export function rings(grid: string[], starts: Square[]): Square[][] {
  const seen = new Set(starts);
  const out: Square[][] = [];
  let ring = [...starts];
  while (ring.length) {
    out.push(ring);
    const next: Square[] = [];
    for (const square of ring) {
      const [row, col] = square.split(',').map(Number);
      for (const [r, c] of neighbours(grid, row, col)) {
        const key = `${r},${c}`;
        if (!seen.has(key)) { seen.add(key); next.push(key); }
      }
    }
    ring = next;
  }
  return out;
}

type Jobs = Record<string, string[]>; // job -> the jobs it needs first

export const JOBS: Jobs = {
  trades: [],
  prices: [],
  positions: ['trades'],
  pnl: ['positions', 'prices'],
  risk: ['positions', 'prices'],
  report: ['pnl', 'risk'],
};
export const LOOPED: Jobs = { ...JOBS, positions: ['trades', 'report'] };

interface OrderFrame { taken: string | null; waiting: Record<string, number>; ready: string[]; order: string[] }

/** One frame for the start, then one for every job taken from the ready queue. */
export function orderFrames(needs: Jobs): OrderFrame[] {
  const names = Object.keys(needs);
  const waiting = Object.fromEntries(names.map((n) => [n, needs[n].length]));
  const ready = names.filter((n) => waiting[n] === 0);
  const order: string[] = [];
  const frame = (taken: string | null): OrderFrame => ({ taken, waiting: { ...waiting }, ready: [...ready], order: [...order] });
  const frames = [frame(null)];
  while (ready.length) {
    const job = ready.shift()!;
    order.push(job);
    for (const later of names.filter((n) => needs[n].includes(job))) if (--waiting[later] === 0) ready.push(later);
    frames.push(frame(job));
  }
  return frames;
}

type Op = { kind: 'union'; a: string; b: string } | { kind: 'find'; a: string };

export const ACCOUNTS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
const link = (a: string, b: string): Op => ({ kind: 'union', a, b });
export const OPS: Op[] = [link('A', 'B'), link('B', 'C'), link('C', 'D'), link('D', 'E'), link('E', 'F'), link('G', 'H'), link('F', 'G'), { kind: 'find', a: 'A' }, { kind: 'find', a: 'A' }];

interface UnionFrame { op: Op | null; parent: Record<string, string>; groups: number; followed: number; merged: boolean }

/** Runs OPS one at a time. `followed` counts the parent links this operation walked to reach its roots. */
export function unionFrames(ops: Op[], bySize: boolean, compress: boolean): UnionFrame[] {
  const parent = Object.fromEntries(ACCOUNTS.map((x) => [x, x]));
  const size = Object.fromEntries(ACCOUNTS.map((x) => [x, 1]));
  let groups = ACCOUNTS.length;
  let followed = 0;
  const find = (item: string): string => {
    let root = item;
    while (parent[root] !== root) { root = parent[root]; followed++; }
    if (compress) while (parent[item] !== root) { const next = parent[item]; parent[item] = root; item = next; }
    return root;
  };
  const frames: UnionFrame[] = [{ op: null, parent: { ...parent }, groups, followed: 0, merged: false }];
  for (const op of ops) {
    followed = 0;
    let merged = false;
    if (op.kind === 'find') find(op.a);
    else {
      let a = find(op.a);
      let b = find(op.b);
      if (a !== b) {
        // Without the size rule the first root always goes under the second one.
        if (!bySize || size[a] < size[b]) [a, b] = [b, a];
        parent[b] = a;
        size[a] += size[b];
        groups--;
        merged = true;
      }
    }
    frames.push({ op, parent: { ...parent }, groups, followed, merged });
  }
  return frames;
}
