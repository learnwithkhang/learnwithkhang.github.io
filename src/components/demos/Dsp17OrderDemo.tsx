import { useState } from 'react';
import { JOBS, LOOPED, orderFrames } from '../../utils/dsa-graph-patterns-demos.ts';
import { Choice, T } from './FeText.tsx';

type Input = 'fine' | 'looped';

export default function Dsp17OrderDemo() {
  const [input, setInput] = useState<Input>('fine');
  const [step, setStep] = useState(0);
  const needs = input === 'fine' ? JOBS : LOOPED;
  const frames = orderFrames(needs);
  const { taken, waiting, ready, order } = frames[step];
  const done = step === frames.length - 1;
  const left = Object.keys(needs).length - order.length;

  return (
    <div className="fek">
      <Choice label="jobs" value={input} onChange={(v) => { setInput(v); setStep(0); }} options={[{ value: 'fine', en: 'No cycle', vi: 'Không có cycle' }, { value: 'looped', en: 'positions also needs report', vi: 'positions cần thêm report' }]} />
      <table className="dsp17-jobs">
        <thead><tr><th>job</th><th><T en="needs" vi="cần" /></th><th><T en="still waiting for" vi="còn đợi" /></th></tr></thead>
        <tbody>
          {Object.entries(needs).map(([job, before]) => (
            <tr key={job} className={job === taken ? 'now' : order.includes(job) ? 'done' : undefined}>
              <th><code>{job}</code></th>
              <td>{before.join(', ') || '-'}</td>
              <td>{order.includes(job) ? <T en="taken" vi="đã lấy" /> : waiting[job]}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <code>ready: [{ready.join(', ')}]<br />order: [{order.join(', ')}]</code>
      <div className="fek-row">
        <button type="button" className="sd-btn" disabled={step === 0} onClick={() => setStep(step - 1)}><T en="Back" vi="Lùi" /></button>
        <button type="button" className="sd-btn" disabled={done} onClick={() => setStep(step + 1)}><T en="Take next job" vi="Lấy job kế" /></button>
      </div>
      <p className={done ? (left ? 'fek-note bad' : 'fek-note good') : 'fek-note'} aria-live="polite">
        {step === 0 && <T en="Jobs waiting for 0 others start in the ready queue. Press Take next job." vi="Job nào đợi 0 job khác thì vào sẵn queue ready. Bấm Lấy job kế." />}
        {step > 0 && !done && <T en={`${taken} is taken, so every job that needs it now waits for one less.`} vi={`Đã lấy ${taken}, nên job nào cần nó giờ đợi bớt đi một.`} />}
        {done && left === 0 && <T en="All 6 jobs are in the order, and each comes after everything it needs." vi="Đủ 6 job trong thứ tự, job nào cũng đứng sau những thứ nó cần." />}
        {done && left > 0 && <T en={`Nothing is ready and ${left} jobs remain. positions, pnl, risk and report wait for each other: a cycle.`} vi={`Không còn gì ready mà vẫn còn ${left} job. positions, pnl, risk và report đợi lẫn nhau: đó là cycle.`} />}
      </p>
    </div>
  );
}
