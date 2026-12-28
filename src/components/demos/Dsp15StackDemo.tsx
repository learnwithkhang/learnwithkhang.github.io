import { useState } from 'react';
import { stackSteps } from '../../utils/dsa-array-patterns-demos.ts';
import { Bars, Stepper } from './Dsp15Steps.tsx';
import { Choice, T } from './FeText.tsx';

const INPUTS = {
  post: [31, 29, 28, 30, 33, 32],
  falling: [35, 34, 32, 31, 29, 28],
  rising: [28, 29, 30, 31, 33, 35],
};

export default function Dsp15StackDemo() {
  const [input, setInput] = useState<keyof typeof INPUTS>('post');
  const [at, setAt] = useState(0);
  const prices = INPUTS[input];
  const steps = stackSteps(prices);
  const s = steps[at];
  return (
    <div className="fek">
      <Choice label="prices" value={input} onChange={(v) => { setInput(v); setAt(0); }} options={[
        { value: 'post', en: 'From the text', vi: 'Ví dụ trong bài' },
        { value: 'falling', en: 'Falling', vi: 'Giảm liên tục' },
        { value: 'rising', en: 'Rising', vi: 'Tăng liên tục' },
      ]} />
      <Bars columns={prices.map((p, i) => ({ value: p, height: 20 + (p - 27) * 11, state: i === s.day ? 'end' : s.stack.includes(i) ? 'on' : '', mark: i === s.day ? 'day' : '', sub: s.waits[i] === null ? '?' : String(s.waits[i]) }))} />
      <p><T en="Under each bar: days waited." vi="Dưới mỗi cột: số ngày phải chờ." /> <code>stack = [{s.stack.map((d) => `${d}:${prices[d]}`).join(', ')}]</code></p>
      <Stepper at={at} count={steps.length} onChange={setAt} />
      <p className="fek-note" aria-live="polite"><T en={s.note.en} vi={s.note.vi} /></p>
    </div>
  );
}
