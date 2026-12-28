import { useState } from 'react';
import { draw, withTemperature } from '../../utils/ai-swe-llm-demos.ts';
import { Bars, Btn } from './Ais01Bars.tsx';
import { T } from './FeText.tsx';

const NAMES = ['checkBuyingPower', 'hasEnoughCash', 'validateBalance'];
const BASE = [0.5, 0.3, 0.2];
const RUNS = 20;

export default function Ais01TempDemo() {
  const [temp, setTemp] = useState(1);
  const [counts, setCounts] = useState<number[] | null>(null);
  const p = withTemperature(BASE, temp);
  const run = () => {
    const options = NAMES.map((token, i) => ({ token, p: p[i] }));
    const got = Array.from({ length: RUNS }, () => draw(options, Math.random()));
    setCounts(NAMES.map((n) => got.filter((g) => g === n).length));
  };
  return (
    <div className="fek">
      <label className="ais-slider">
        <span>Temperature: <strong>{temp.toFixed(1)}</strong></span>
        <input className="ais-range" type="range" min="0" max="2" step="0.1" value={temp} onChange={(e) => { setTemp(Number(e.target.value)); setCounts(null); }} />
      </label>
      <Bars bars={NAMES.map((name, i) => ({ name, p: p[i] }))} />
      <div className="fek-row"><Btn en={`Ask the same question ${RUNS} times`} vi={`Hỏi cùng một câu ${RUNS} lần`} onClick={run} /></div>
      {counts && (
        <div className="fek-card">
          <b><T en={`${RUNS} answers`} vi={`${RUNS} câu trả lời`} /></b>
          <Bars bars={NAMES.map((name, i) => ({ name, p: counts[i] / RUNS, note: `${counts[i]}×` }))} />
        </div>
      )}
      <p className="fek-note" aria-live="polite">
        {temp === 0
          ? <T en="In this calculation 0 always gives the top name. In a real service, small differences can still appear." vi="Trong phép tính này, 0 luôn ra tên đứng đầu. Ở dịch vụ thật vẫn có thể có khác biệt nhỏ." />
          : temp < 1
            ? <T en="Below 1: the top name gains probability and the others lose it." vi="Dưới 1: tên đứng đầu được thêm xác suất, hai tên kia bị bớt đi." />
            : temp === 1
              ? <T en="At 1 the probabilities stay as the model gave them. Drag the slider, then ask 20 times." vi="Bằng 1 thì giữ nguyên xác suất model đưa ra. Kéo thanh trượt rồi hỏi thử 20 lần." />
              : <T en="Above 1: the three names move closer together, so the answers vary more." vi="Trên 1: ba tên tiến lại gần nhau, nên câu trả lời đa dạng hơn." />}
      </p>
    </div>
  );
}
