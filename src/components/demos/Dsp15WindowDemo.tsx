import { useState } from 'react';
import { windowSteps } from '../../utils/dsa-array-patterns-demos.ts';
import { Bars, Stepper } from './Dsp15Steps.tsx';
import { Choice, T } from './FeText.tsx';

const INPUTS = {
  post: [2, 3, 1, 2, 4, 3],
  burst: [1, 1, 1, 8, 1, 1],
  quiet: [1, 2, 1, 1, 1],
};

export default function Dsp15WindowDemo() {
  const [input, setInput] = useState<keyof typeof INPUTS>('post');
  const [target, setTarget] = useState<'4' | '7' | '10'>('7');
  const [at, setAt] = useState(0);
  const volumes = INPUTS[input];
  const steps = windowSteps(volumes, Number(target));
  const s = steps[at];
  return (
    <div className="fek">
      <Choice label="volumes" value={input} onChange={(v) => { setInput(v); setAt(0); }} options={[
        { value: 'post', en: 'From the text', vi: 'Ví dụ trong bài' },
        { value: 'burst', en: 'One big trade', vi: 'Một lệnh lớn' },
        { value: 'quiet', en: 'All small', vi: 'Toàn lệnh nhỏ' },
      ]} />
      <Choice label="target" value={target} onChange={(v) => { setTarget(v); setAt(0); }} options={[
        { value: '4', en: '4', vi: '4' },
        { value: '7', en: '7', vi: '7' },
        { value: '10', en: '10', vi: '10' },
      ]} />
      <Bars columns={volumes.map((v, i) => ({ value: v, height: 16 + v * 10, state: i >= s.left && i <= s.right ? 'on' : 'off', mark: i === s.left && i === s.right ? 'LR' : i === s.left ? 'L' : i === s.right ? 'R' : '', sub: String(i) }))} />
      <Stepper at={at} count={steps.length} onChange={setAt} />
      <p><code>total = {s.total}</code> · <code>best = {s.best}</code></p>
      <p className="fek-note" aria-live="polite"><T en={s.note.en} vi={s.note.vi} /></p>
    </div>
  );
}
