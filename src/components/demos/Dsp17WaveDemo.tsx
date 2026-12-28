import { useState } from 'react';
import { FLOOR, SEALED, exits, rings } from '../../utils/dsa-graph-patterns-demos.ts';
import { Choice, T } from './FeText.tsx';

type Floor = 'open' | 'sealed';
type Start = 'one' | 'all';

export default function Dsp17WaveDemo() {
  const [floor, setFloor] = useState<Floor>('open');
  const [start, setStart] = useState<Start>('one');
  const [step, setStep] = useState(0);
  const grid = floor === 'open' ? FLOOR : SEALED;
  const doors = exits(grid);
  const all = rings(grid, start === 'all' ? doors : doors.slice(-1));
  const distance = new Map(all.slice(0, step + 1).flatMap((ring, d) => ring.map((square) => [square, d] as const)));
  const free = [...grid.join('')].filter((mark) => mark !== '#').length;
  const done = step === all.length - 1;
  const missed = free - all.flat().length;
  const reset = <V,>(set: (v: V) => void) => (v: V) => { set(v); setStep(0); };

  return (
    <div className="fek">
      <Choice label="starts" value={start} onChange={reset(setStart)} options={[{ value: 'one', en: 'Bottom exit only', vi: 'Chỉ cửa dưới' }, { value: 'all', en: 'Both exits at once', vi: 'Cả hai cửa cùng lúc' }]} />
      <Choice label="floor" value={floor} onChange={reset(setFloor)} options={[{ value: 'open', en: 'All reachable', vi: 'Đi được hết' }, { value: 'sealed', en: 'Sealed room', vi: 'Có phòng bị bít' }]} />
      <div className="dsp17-grid" role="img" aria-label={`ring ${step}, ${distance.size} of ${free} squares reached`}>
        {grid.flatMap((line, r) => [...line].map((mark, c) => {
          const d = distance.get(`${r},${c}`);
          const kind = mark === '#' ? ' wall' : `${mark === 'E' ? ' exit' : ''}${d === step ? ' now' : ''}`;
          return <span key={`${r},${c}`} className={`dsp17-cell${kind}`}>{d ?? (mark === 'E' ? 'E' : '')}</span>;
        }))}
      </div>
      <div className="fek-row">
        <button type="button" className="sd-btn" disabled={step === 0} onClick={() => setStep(step - 1)}><T en="Back" vi="Lùi" /></button>
        <button type="button" className="sd-btn" disabled={done} onClick={() => setStep(step + 1)}><T en="Next ring" vi="Vòng kế" /></button>
        <code>queue: {all[step].length} · seen: {distance.size}/{free}</code>
      </div>
      <p className={done ? 'fek-note good' : 'fek-note'} aria-live="polite">
        {step === 0 && <T en="Press Next ring. The gold squares are what the queue holds now. Then switch the starts and compare." vi="Bấm Vòng kế. Ô vàng là những gì queue đang giữ. Sau đó đổi điểm xuất phát rồi so lại." />}
        {step > 0 && !done && <T en={`Every gold square is ${step} ${step === 1 ? 'move' : 'moves'} from the nearest start, so none of them needs a second look.`} vi={`Ô vàng nào cũng cách điểm xuất phát gần nhất đúng ${step} bước, nên không ô nào phải xét lại.`} />}
        {done && missed === 0 && <T en={`Finished in ${all.length - 1} rings. Every free square has its distance, and each entered the queue once.`} vi={`Xong sau ${all.length - 1} vòng. Ô trống nào cũng có khoảng cách, và mỗi ô chỉ vào queue một lần.`} />}
        {done && missed > 0 && <T en={`The queue is empty and ${missed} free squares have no number: no start can reach them.`} vi={`Queue đã hết mà còn ${missed} ô trống chưa có số: từ cửa không đi tới được.`} />}
      </p>
    </div>
  );
}
