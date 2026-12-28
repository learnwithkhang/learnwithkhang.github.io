import { useState } from 'react';
import type { Step, TreeNode, Trace } from '../../utils/dsa-backtracking-demos.ts';
import { T } from './FeText.tsx';

interface TreeProps { nodes: TreeNode[]; parent: number; at: number; current: number; onPath: Set<number> }

const Branch = ({ nodes, parent, at, current, onPath }: TreeProps) => {
  const kids = nodes.filter((n) => n.parent === parent && n.at <= at);
  if (!kids.length) return null;
  return (
    <ul>
      {kids.map((n) => (
        <li key={n.id}>
          <Chip node={n} current={current} onPath={onPath} />
          <Branch nodes={nodes} parent={n.id} at={at} current={current} onPath={onPath} />
        </li>
      ))}
    </ul>
  );
};

const Chip = ({ node, current, onPath }: { node: TreeNode; current: number; onPath: Set<number> }) => {
  const state = node.kind !== 'call' ? node.kind : node.id === current ? 'now' : onPath.has(node.id) ? 'path' : 'seen';
  return (
    <span className={`dsp16-node is-${state}${node.kept ? ' is-kept' : ''}`}>
      {node.label}
      {node.kept && <span aria-label="kept"> ✓</span>}
      {node.kind === 'cut' && <small> <T en="cut" vi="cắt" /></small>}
      {node.kind === 'skip' && <small> <T en="skip" vi="bỏ qua" /></small>}
    </span>
  );
};

/** The one-line note for a step. Each sentence is true in the state the step shows. */
function note(step: Step) {
  const path = step.path.join(', ') || '∅';
  const kept = step.kept ? { en: ' This path is an answer, so a copy is kept.', vi: ' Đường này là một đáp án nên lưu một bản sao.' } : { en: '', vi: '' };
  switch (step.act) {
    case 'start':
      return { en: `Nothing is chosen yet. Press Next.${kept.en}`, vi: `Chưa chọn gì. Bấm Tiếp.${kept.vi}` };
    case 'choose':
      return {
        en: `Choose ${step.item}: the path is now [${path}], so go one level down.${kept.en}`,
        vi: `Chọn ${step.item}: path giờ là [${path}], đi xuống một tầng.${kept.vi}`,
      };
    case 'undo':
      return {
        en: `Everything under ${step.item} is done. Undo it: the path is back to [${path}].`,
        vi: `Mọi nhánh dưới ${step.item} đã xong. Bỏ chọn: path quay về [${path}].`,
      };
    case 'cut':
      return {
        en: `${step.item} is more than the ${step.left} still needed. Later prices are not smaller, so the loop stops here.`,
        vi: `${step.item} lớn hơn ${step.left} còn thiếu. Các giá phía sau không nhỏ hơn, nên dừng vòng lặp ở đây.`,
      };
    case 'skip':
      return {
        en: `This ${step.item} equals the price just before it, so the rule skips the whole branch.`,
        vi: `${step.item} này bằng giá đứng ngay trước, nên luật bỏ qua cả nhánh.`,
      };
    default:
      return {
        en: `Done: ${step.found.length} answer(s) kept after ${step.calls} calls, and the path is empty again.`,
        vi: `Xong: giữ ${step.found.length} đáp án sau ${step.calls} lần gọi, và path lại rỗng.`,
      };
  }
}

export function Stepper({ trace, sum = false }: { trace: Trace; sum?: boolean }) {
  const [at, setAt] = useState(0);
  const last = trace.steps.length - 1;
  const step = trace.steps[at];
  const onPath = new Set<number>();
  for (let n: number | null = step.node; n !== null; n = trace.nodes[n].parent) onPath.add(n);
  // a node created during step `at` is already part of what that step shows
  const text = note(step);
  return (
    <>
      <div className="fek-row">
        <button type="button" className="sd-btn" disabled={at === 0} onClick={() => setAt(at - 1)}><T en="Back" vi="Lùi" /></button>
        <button type="button" className="sd-btn" disabled={at === last} onClick={() => setAt(at + 1)}><T en="Next" vi="Tiếp" /></button>
        <button type="button" className="sd-btn" disabled={at === last} onClick={() => setAt(last)}><T en="To the end" vi="Chạy tới cuối" /></button>
        <button type="button" className="sd-btn" disabled={at === 0} onClick={() => setAt(0)}><T en="Restart" vi="Làm lại" /></button>
        <span className="dsp16-count">{at} / {last}</span>
      </div>
      <p className="fek-note" aria-live="polite"><span data-lang-en>{text.en}</span><span data-lang-vi>{text.vi}</span></p>
      <div className="fek-cols two">
        <div className="fek-card">
          <b><T en="Tree so far" vi="Cây tới lúc này" /></b>
          <div className="dsp16-tree">
            <Chip node={trace.nodes[0]} current={step.node} onPath={onPath} />
            <Branch nodes={trace.nodes} parent={0} at={at} current={step.node} onPath={onPath} />
          </div>
        </div>
        <div className="fek-card">
          <b><code>path</code></b>
          <p className="dsp16-list">{step.path.length ? step.path.map((p, i) => <code key={i}>{p}</code>) : <code>[ ]</code>}</p>
          <b><code>found</code> ({step.found.length})</b>
          <p className="dsp16-list">{step.found.length ? step.found.map((f, i) => <code key={i}>{f}</code>) : <code>[ ]</code>}</p>
          <b><T en="Calls" vi="Số lần gọi" /></b>
          <p>{step.calls}{sum && step.act !== 'done' && <> · <T en="still needed" vi="còn thiếu" /> {step.left}</>}</p>
        </div>
      </div>
    </>
  );
}
