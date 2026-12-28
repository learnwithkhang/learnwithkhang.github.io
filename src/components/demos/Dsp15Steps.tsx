import { T } from './FeText.tsx';
import '../../styles/dsp15.css';

/** Back and Next for a list of steps, with a counter. */
export function Stepper({ at, count, onChange }: { at: number; count: number; onChange: (at: number) => void }) {
  return (
    <div className="fek-row">
      <button type="button" className="sd-btn" disabled={at === 0} onClick={() => onChange(at - 1)}><T en="Back" vi="Lùi" /></button>
      <button type="button" className="sd-btn" disabled={at === count - 1} onClick={() => onChange(at + 1)}><T en="Next" vi="Bước tiếp" /></button>
      <span><T en={`step ${at + 1} of ${count}`} vi={`bước ${at + 1}/${count}`} /></span>
    </div>
  );
}

interface Column { value: number; height: number; state: '' | 'on' | 'end' | 'off'; mark?: string; sub?: string }

/** One bar per array item: the value inside, a pointer name above and a small line below. */
export function Bars({ columns }: { columns: Column[] }) {
  return (
    <div className="dsp15-row">
      {columns.map((c, i) => (
        <div key={i} className={`dsp15-col ${c.state}`}>
          <span className="dsp15-mark">{c.mark}</span>
          <span className="dsp15-bar" style={{ height: c.height }}>{c.value}</span>
          <span className="dsp15-sub">{c.sub}</span>
        </div>
      ))}
    </div>
  );
}
