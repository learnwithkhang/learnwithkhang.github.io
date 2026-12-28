import { useState } from 'react';
import { bannerSteps } from '../../utils/dsa-array-patterns-demos.ts';
import { Bars, Stepper } from './Dsp15Steps.tsx';
import { Choice, T } from './FeText.tsx';

const INPUTS = {
  post: [3, 7, 2, 5, 4, 6],
  tall: [2, 3, 9, 9, 3, 2],
  rising: [1, 2, 3, 4, 5, 6],
};

export default function Dsp15BannerDemo() {
  const [input, setInput] = useState<keyof typeof INPUTS>('post');
  const [at, setAt] = useState(0);
  const poles = INPUTS[input];
  const steps = bannerSteps(poles);
  const s = steps[at];
  return (
    <div className="fek">
      <Choice label="poles" value={input} onChange={(v) => { setInput(v); setAt(0); }} options={[
        { value: 'post', en: 'From the text', vi: 'Ví dụ trong bài' },
        { value: 'tall', en: 'Tall in the middle', vi: 'Cao ở giữa' },
        { value: 'rising', en: 'Rising', vi: 'Tăng dần' },
      ]} />
      <Bars columns={poles.map((h, i) => ({ value: h, height: 14 + h * 12, state: i === s.left || i === s.right ? 'end' : i < s.left || i > s.right ? 'off' : '', mark: i === s.left ? 'L' : i === s.right ? 'R' : '', sub: String(i) }))} />
      <Stepper at={at} count={steps.length} onChange={setAt} />
      <p><code>area = {s.area}</code> · <code>best = {s.best}</code></p>
      <p className="fek-note" aria-live="polite"><T en={s.note.en} vi={s.note.vi} /></p>
    </div>
  );
}
