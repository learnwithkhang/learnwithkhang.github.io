import { useState } from 'react';
import { ACCOUNTS, OPS, unionFrames } from '../../utils/dsa-graph-patterns-demos.ts';
import { Choice, T } from './FeText.tsx';

type OnOff = 'on' | 'off';

function Tree({ node, parent }: { node: string; parent: Record<string, string> }) {
  const children = ACCOUNTS.filter((x) => x !== node && parent[x] === node);
  return (
    <li>
      {node}
      {children.length > 0 && <ul>{children.map((child) => <Tree key={child} node={child} parent={parent} />)}</ul>}
    </li>
  );
}

export default function Dsp17UnionDemo() {
  const [size, setSize] = useState<OnOff>('off');
  const [compress, setCompress] = useState<OnOff>('off');
  const [step, setStep] = useState(0);
  const frames = unionFrames(OPS, size === 'on', compress === 'on');
  const { op, parent, groups, followed, merged } = frames[step];
  const done = step === frames.length - 1;
  const reset = <V,>(set: (v: V) => void) => (v: V) => { set(v); setStep(0); };
  const call = !op ? 'start' : op.kind === 'union' ? `union(${op.a}, ${op.b})` : `find(${op.a})`;
  const links = `${followed} parent ${followed === 1 ? 'link' : 'links'}`;
  const onOff = [{ value: 'off' as const, en: 'Off', vi: 'Tắt' }, { value: 'on' as const, en: 'On', vi: 'Bật' }];

  return (
    <div className="fek">
      <Choice label="union by size" value={size} onChange={reset(setSize)} options={onOff} />
      <Choice label="path compression" value={compress} onChange={reset(setCompress)} options={onOff} />
      <div className="dsp17-forest">
        {ACCOUNTS.filter((x) => parent[x] === x).map((root) => <div key={root}><ul><Tree node={root} parent={parent} /></ul></div>)}
      </div>
      <div className="fek-row">
        <button type="button" className="sd-btn" disabled={step === 0} onClick={() => setStep(step - 1)}><T en="Back" vi="Lùi" /></button>
        <button type="button" className="sd-btn" disabled={done} onClick={() => setStep(step + 1)}><T en="Next call" vi="Lệnh kế" /></button>
        <code>{call} · groups: {groups} · links followed: {followed}</code>
      </div>
      <p className={done ? (followed > 1 ? 'fek-note bad' : 'fek-note good') : 'fek-note'} aria-live="polite">
        {!op && <T en="The top of each tree is its root. Step through with both rules off, then turn them on and compare the shape." vi="Đỉnh mỗi cây là root. Cứ bấm hết một lượt khi tắt cả hai, rồi bật lên và so hình dạng cây." />}
        {op?.kind === 'union' && merged && <T en={`Two groups became one. Finding the two roots followed ${links}.`} vi={`Hai nhóm gộp làm một. Để tìm hai root đã đi qua ${followed} liên kết parent.`} />}
        {op?.kind === 'find' && <T en={`find(${op.a}) followed ${links} to reach the root.`} vi={`find(${op.a}) đã đi qua ${followed} liên kết parent mới tới root.`} />}
      </p>
    </div>
  );
}
