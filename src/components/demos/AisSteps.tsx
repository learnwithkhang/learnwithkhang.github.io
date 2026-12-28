import { useState } from 'react';
import { Btn } from './Ais01Bars.tsx';
import type { Pair } from './AisPick.tsx';
import { T } from './FeText.tsx';
import '../../styles/ai-swe.css';

export interface Step { title: Pair; out: Pair | string; note: Pair; tone?: 'good' | 'bad' }

/** Numbered steps, one panel at a time: what appeared, and what it means. */
export default function AisSteps({ steps, label }: { steps: Step[]; label?: Pair }) {
  const [at, setAt] = useState(0);
  const s = steps[at];
  return (
    <div className="fek">
      <div className="ais-steps">
        {steps.map((x, i) => <button key={x.title[0]} type="button" className={i === at ? 'ais-dot on' : i < at ? 'ais-dot done' : 'ais-dot'} aria-pressed={i === at} onClick={() => setAt(i)}>{i + 1}<span className="sr-only"><T en={`. ${x.title[0]}`} vi={`. ${x.title[1]}`} /></span></button>)}
      </div>
      <div className={`fek-card ${s.tone ?? ''}`}><b><T en={s.title[0]} vi={s.title[1]} /></b><pre className="ais-pre">{typeof s.out === 'string' ? s.out : <T en={s.out[0]} vi={s.out[1]} />}</pre></div>
      <p className="fek-note" aria-live="polite">{label && <strong><T en={`${label[0]} `} vi={`${label[1]} `} /></strong>}<T en={s.note[0]} vi={s.note[1]} /></p>
      <div className="fek-row">
        <Btn en="Back" vi="Lùi" disabled={at === 0} onClick={() => setAt(at - 1)} />
        <Btn en="Next step" vi="Bước tiếp" disabled={at === steps.length - 1} onClick={() => setAt(at + 1)} />
      </div>
    </div>
  );
}
