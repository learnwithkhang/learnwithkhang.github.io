import { useState } from 'react';
import { T } from './FeText.tsx';
import { prefixCostUsd } from '../../utils/ai-swe-cost.ts';
import '../../styles/ai-swe.css';

const MODEL = 'opus';

export default function Ais11CacheDemo() {
  const [size, setSize] = useState(8000);
  const [n, setN] = useState(20);
  const plain = prefixCostUsd(MODEL, size, n, false), cached = prefixCostUsd(MODEL, size, n, true), max = Math.max(plain, cached);
  const usd = (x: number, l: string) => x.toLocaleString(l, { style: 'currency', currency: 'USD', minimumFractionDigits: 3, maximumFractionDigits: 3 });
  const pct = Math.round(Math.abs(1 - cached / plain) * 100);
  return (
    <div className="fek">
      <label className="ais-slider"><span><T en={`Repeated beginning: ${size.toLocaleString('en-US')} tokens`} vi={`Phần đầu lặp lại: ${size.toLocaleString('vi-VN')} token`} /></span><input className="ais-range" type="range" min={1000} max={50000} step={1000} value={size} onChange={(e) => setSize(+e.target.value)} /></label>
      <label className="ais-slider"><span><T en={`Requests within five minutes: ${n}`} vi={`Số request trong vòng năm phút: ${n}`} /></span><input className="ais-range" type="range" min={1} max={50} value={n} onChange={(e) => setN(+e.target.value)} /></label>
      {([[plain, 'Without cache', 'Không cache'], [cached, 'With cache', 'Có cache']] as const).map(([v, en, vi]) => (
        <div key={en} className="ais-bar wide"><span className="name"><T en={en} vi={vi} /></span><span className="track"><span className="fill" style={{ width: `${(v / max) * 100}%` }} /></span><span className="num"><T en={usd(v, 'en-US')} vi={usd(v, 'vi-VN')} /></span></div>
      ))}
      <p className={cached < plain ? 'fek-note good' : 'fek-note bad'} aria-live="polite">
        {cached < plain
          ? <T en={`${pct}% less for this part, at the prices of Claude Opus 5.6. The question and the answer cost the same as before.`} vi={`Phần này rẻ hơn ${pct}%, theo giá Claude Opus 5.6. Câu hỏi và câu trả lời vẫn tốn như cũ.`} />
          : <T en="With a single request, the cache costs more: writing is dearer than normal input, and nobody reads it." vi="Chỉ có một request thì dùng cache lại tốn hơn: ghi vào cache đắt hơn đầu vào thường, mà chẳng ai đọc lại." />}
      </p>
    </div>
  );
}
