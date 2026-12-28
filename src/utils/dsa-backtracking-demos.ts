// Pure step tracer for the backtracking demos (post 16). Mirrors demo-dsa/p22_backtracking.py.

export type Mode = 'subsets' | 'pairs' | 'orders' | 'sum';
/** How equal prices are skipped: never, `i > start`, or the common wrong rule `i > 0`. */
export type Skip = 'none' | 'start' | 'zero';
type Act = 'start' | 'choose' | 'undo' | 'cut' | 'skip' | 'done';

export interface TreeNode {
  id: number;
  parent: number | null;
  label: string;
  /** step at which the node first shows */
  at: number;
  kind: 'call' | 'cut' | 'skip';
  /** true when the path ending here is kept as an answer */
  kept: boolean;
}
export interface Step {
  act: Act;
  node: number;
  path: string[];
  found: string[];
  /** calls of the recursive function so far */
  calls: number;
  /** on a choose step: this path was just kept */
  kept: boolean;
  /** the value that was chosen, undone, cut or skipped */
  item: string;
  /** what is still to be paid, for mode `sum` */
  left: number;
}
export interface Trace { nodes: TreeNode[]; steps: Step[] }

interface Options {
  items: (string | number)[];
  mode: Mode;
  target?: number;
  prune?: boolean;
  skip?: Skip;
}

export function trace({ items, mode, target = 0, prune = false, skip = 'none' }: Options): Trace {
  const list = mode === 'sum' ? [...items].sort((a, b) => Number(a) - Number(b)) : items;
  const nodes: TreeNode[] = [];
  const steps: Step[] = [];
  const path: (string | number)[] = [];
  const found: string[] = [];
  const used = list.map(() => false);
  let calls = 0;

  const total = () => path.reduce<number>((sum, x) => sum + Number(x), 0);
  const addNode = (parent: number | null, label: string, kind: TreeNode['kind']) => {
    nodes.push({ id: nodes.length, parent, label, at: steps.length, kind, kept: false });
    return nodes.length - 1;
  };
  const push = (act: Act, node: number, item: string | number = '', kept = false) =>
    steps.push({ act, node, item: String(item), kept, path: path.map(String), found: [...found], calls, left: target - total() });

  const complete = () =>
    mode === 'subsets' ? true
    : mode === 'pairs' ? path.length === 2
    : mode === 'orders' ? path.length === list.length
    : total() === target;

  const keep = (node: number) => {
    if (!complete()) return false;
    nodes[node].kept = true;
    found.push(mode === 'sum' ? path.join(' + ') : path.join('') || '∅');
    return true;
  };

  const walk = (node: number, start: number) => {
    // Pairs and orders stop at full length; a pruned sum stops once nothing is left.
    if (mode !== 'subsets' && complete() && (mode !== 'sum' || prune)) return;
    for (let i = mode === 'orders' ? 0 : start; i < list.length; i++) {
      const item = list[i];
      if (mode === 'orders' && used[i]) continue;
      if ((skip === 'start' && i > start && item === list[i - 1]) || (skip === 'zero' && i > 0 && item === list[i - 1])) {
        push('skip', addNode(node, String(item), 'skip'), item);
        continue;
      }
      if (prune && Number(item) > target - total()) {
        const first = addNode(node, String(item), 'cut');
        for (let j = i + 1; j < list.length; j++) addNode(node, String(list[j]), 'cut');
        push('cut', first, item);
        break;
      }
      const child = addNode(node, String(item), 'call');
      used[i] = true;
      path.push(item);
      calls++;
      const kept = keep(child);
      push('choose', child, item, kept);
      walk(child, i + 1);
      path.pop();
      used[i] = false;
      push('undo', node, item);
    }
  };

  const root = addNode(null, '∅', 'call');
  calls = 1;
  const kept = keep(root);
  push('start', root, '', kept);
  walk(root, 0);
  push('done', root);
  return { nodes, steps };
}
