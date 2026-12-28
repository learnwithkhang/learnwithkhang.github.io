import { useState } from 'react';
import { T } from './FeText.tsx';
import '../../styles/ai-swe.css';

export type Pair = [en: string, vi: string];
/** One statement: its text, the index of the right choice, and why. */
export interface PickRow { text: Pair; answer: number; why: Pair }

/** A list of statements with the same choices for each; the reason appears after choosing. */
export default function AisPick({ rows, choices, start }: { rows: PickRow[]; choices: Pair[]; start: Pair }) {
  const [picks, setPicks] = useState<(number | null)[]>(rows.map(() => null));
  const answered = picks.filter((p) => p !== null).length;
  const right = picks.filter((p, i) => p === rows[i].answer).length;
  return (
    <div className="fek">
      {rows.map((r, i) => {
        const p = picks[i];
        const state = p === null ? '' : p === r.answer ? ' right' : ' wrong';
        return (
          <div key={r.text[0]}>
            <div className={`ais-who${choices.length > 2 ? ' many' : ''}${state}`}>
              <span><T en={r.text[0]} vi={r.text[1]} /></span>
              {choices.map((c, k) => (
                <button key={c[0]} type="button" className={p === k ? 'sd-btn is-on' : 'sd-btn'} aria-pressed={p === k} onClick={() => setPicks(picks.map((x, n) => (n === i ? k : x)))}>
                  <T en={c[0]} vi={c[1]} />
                </button>
              ))}
            </div>
            {p !== null && <p className={p === r.answer ? 'fek-note good' : 'fek-note bad'} role="status"><strong>{p === r.answer ? <T en="Right. " vi="Đúng. " /> : <T en="Not quite. " vi="Chưa đúng. " />}</strong><T en={r.why[0]} vi={r.why[1]} /></p>}
          </div>
        );
      })}
      <p className="fek-note" aria-live="polite">{answered ? <T en={`${right} right out of ${answered} answered.`} vi={`Đúng ${right} trên ${answered} câu đã chọn.`} /> : <T en={start[0]} vi={start[1]} />}</p>
    </div>
  );
}
