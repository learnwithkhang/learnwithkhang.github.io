import { T } from './FeText.tsx';
import '../../styles/ai-swe.css';

export interface Bar { name: string; p: number; right?: boolean; note?: string }

/** Probability bars; with onPick every bar is a button. */
export function Bars({ bars, onPick }: { bars: Bar[]; onPick?: (name: string) => void }) {
  return (
    <div className="ais-bars">
      {bars.map((b) => {
        const cls = b.right ? 'ais-bar right' : 'ais-bar';
        const inside = (
          <>
            <span className="name">{b.name}</span>
            <span className="track"><span className="fill" style={{ width: `${(b.p * 100).toFixed(1)}%` }} /></span>
            <span className="num">{b.note ?? `${Math.round(b.p * 100)}%`}</span>
          </>
        );
        return onPick
          ? <button key={b.name} type="button" className={cls} onClick={() => onPick(b.name)}>{inside}</button>
          : <div key={b.name} className={cls}>{inside}</div>;
      })}
    </div>
  );
}

export const Btn = ({ en, vi, onClick, disabled }: { en: string; vi: string; onClick: () => void; disabled?: boolean }) => (
  <button type="button" className="sd-btn" onClick={onClick} disabled={disabled}><T en={en} vi={vi} /></button>
);
