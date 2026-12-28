import { useEffect, useState } from 'react';
import { T } from './FeText.tsx';
import '../../styles/ai-swe.css';

const EN = 'The cash from your sale arrives on Wednesday, the second working day after the trading day. Weekends and public holidays do not count.'.split(' ');
const VI = 'Tiền bán sẽ về vào thứ Tư, ngày làm việc thứ hai sau ngày giao dịch. Cuối tuần và ngày lễ không được tính.'.split(' ');
const STEPS = 30; // both sides finish after the same number of ticks
const TICK_MS = 120;
const upTo = (words: string[], tick: number) => words.slice(0, Math.ceil((words.length * tick) / STEPS)).join(' ');

export default function Ais09StreamDemo() {
  const [tick, setTick] = useState(0);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setTick((t) => Math.min(t + 1, STEPS)), TICK_MS);
    return () => clearInterval(id);
  }, [running]);
  useEffect(() => { if (tick === STEPS) setRunning(false); }, [tick]);
  const done = tick === STEPS;
  return (
    <div className="fek">
      <div className="fek-row"><button type="button" className="sd-btn" disabled={running} onClick={() => { setTick(0); setRunning(true); }}><T en="Send the question" vi="Gửi câu hỏi" /></button></div>
      <div className="fek-cols two">
        <div className="fek-card ais-tall"><b><T en="All at once" vi="Trả một lần" /></b><p className="ais-body">{done ? <T en={EN.join(' ')} vi={VI.join(' ')} /> : running ? <T en="Please wait…" vi="Đang chờ…" /> : null}</p></div>
        <div className="fek-card ais-tall"><b><T en="Streaming" vi="Streaming" /></b><p className="ais-body"><T en={upTo(EN, tick)} vi={upTo(VI, tick)} /></p></div>
      </div>
      <p className="fek-note"><T en="Both finish at the same moment. Only one of them feels slow." vi="Cả hai xong cùng một lúc. Chỉ có một bên khiến bạn thấy chậm." /></p>
    </div>
  );
}
