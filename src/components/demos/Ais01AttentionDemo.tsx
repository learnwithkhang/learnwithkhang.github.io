import { useState } from 'react';
import { Choice, T } from './FeText.tsx';
import '../../styles/ai-swe.css';

type Ending = 'order' | 'shares';
interface Line { words: string[]; focus: number; weights: Record<number, number>; en: string; vi: string }
// Weights are set by hand for the word in focus; the note says so.
const LINES: Record<'en' | 'vi', Record<Ending, Line>> = {
  en: {
    order: { words: 'An placed an order for 100 FPT shares . Later An cancelled it'.split(' '), focus: 12, weights: { 3: 62, 11: 16, 1: 9, 7: 7, 0: 3 }, en: 'You cancel an order, so "it" leans on "order".', vi: '' },
    shares: { words: 'An placed an order for 100 FPT shares . Later An sold them'.split(' '), focus: 12, weights: { 7: 60, 11: 16, 6: 9, 5: 6, 3: 6 }, en: 'You sell shares, so "them" leans on "shares".', vi: '' },
  },
  vi: {
    order: { words: 'An|đặt|lệnh|mua|100|cổ phiếu|FPT|.|Sau đó|An|hủy|nó'.split('|'), focus: 11, weights: { 2: 58, 10: 17, 3: 10, 5: 7, 1: 5 }, en: '', vi: 'Thứ hủy được là lệnh, nên "nó" dựa nhiều vào "lệnh".' },
    shares: { words: 'An|đặt|lệnh|mua|100|cổ phiếu|FPT|.|Sau đó|An|bán|nó'.split('|'), focus: 11, weights: { 5: 57, 10: 17, 6: 11, 4: 6, 2: 6 }, en: '', vi: 'Thứ bán được là cổ phiếu, nên "nó" dựa nhiều vào "cổ phiếu".' },
  },
};

export default function Ais01AttentionDemo({ lang }: { lang: 'en' | 'vi' }) {
  const [ending, setEnding] = useState<Ending>('order');
  const [open, setOpen] = useState(false);
  const line = LINES[lang][ending];
  const top = Math.max(...Object.values(line.weights));
  const verb = lang === 'en' ? { order: 'cancelled it', shares: 'sold them' } : { order: 'hủy nó', shares: 'bán nó' };
  return (
    <div className="fek">
      <Choice label="An" value={ending} onChange={(v) => { setEnding(v); setOpen(false); }} options={(['order', 'shares'] as const).map((v) => ({ value: v, en: verb[v], vi: verb[v] }))} />
      <div className="ais-words">
        {line.words.map((w, i) => {
          const weight = line.weights[i] ?? 0;
          return i === line.focus
            ? <button key={i} type="button" className="ais-word on" aria-expanded={open} onClick={() => setOpen(!open)}>{w}<small>?</small></button>
            : <span key={i} className="ais-word plain" style={open && weight ? { background: `color-mix(in srgb, var(--act-3) ${Math.round((weight / top) * 45)}%, transparent)` } : undefined}>{w}<small>{open && weight ? `${weight}%` : '\u00a0'}</small></span>;
        })}
      </div>
      <p className={open ? 'fek-note good' : 'fek-note'} aria-live="polite">
        {open
          ? <><T en={line.en} vi={line.vi} /> <T en="One verb changed, and the weights moved. The weights here are assumed; a real model computes its own in every layer." vi="Chỉ đổi một động từ mà trọng số đã chuyển sang từ khác. Trọng số ở đây là giả định; model thật tự tính ở từng lớp." /></>
          : <T en="What does the highlighted word refer to? Decide, then click it to see which earlier words it leans on." vi="Từ được tô đang chỉ cái gì? Hãy tự đoán, rồi bấm vào nó để xem nó dựa vào những từ nào phía trước." />}
      </p>
    </div>
  );
}
