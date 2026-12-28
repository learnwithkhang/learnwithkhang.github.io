import { useState } from 'react';
import type { Pair } from './AisPick.tsx';
import { T } from './FeText.tsx';
import '../../styles/ai-swe.css';

export interface Panel { tab: Pair; cards: { title: Pair; body: Pair | string; code?: boolean; tone?: 'good' | 'bad' }[]; note: Pair }

/** Tabs over a few panels, for comparing versions of the same thing. */
export default function AisSwitch({ panels }: { panels: Panel[] }) {
  const [at, setAt] = useState(0);
  const p = panels[at];
  return (
    <div className="fek">
      <div className="fek-row">
        {panels.map((x, i) => <button key={x.tab[0]} type="button" className={i === at ? 'sd-btn is-on' : 'sd-btn'} aria-pressed={i === at} onClick={() => setAt(i)}><T en={x.tab[0]} vi={x.tab[1]} /></button>)}
      </div>
      <div className={p.cards.length > 1 ? 'fek-cols two' : undefined}>
        {p.cards.map((c) => {
          const body = typeof c.body === 'string' ? c.body : <T en={c.body[0]} vi={c.body[1]} />;
          return <div key={c.title[0]} className={`fek-card ${c.tone ?? ''}`}><b><T en={c.title[0]} vi={c.title[1]} /></b>{c.code ? <pre className="ais-pre">{body}</pre> : <p className="ais-body">{body}</p>}</div>;
        })}
      </div>
      <p className="fek-note" aria-live="polite"><T en={p.note[0]} vi={p.note[1]} /></p>
    </div>
  );
}
