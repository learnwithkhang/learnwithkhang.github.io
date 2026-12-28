import { useState } from 'react';
import { T } from './FeText.tsx';
import { conversationTokens, inputOfTurn } from '../../utils/ai-swe-cost.ts';
import '../../styles/ai-swe.css';

const SHAPE = { system: 800, question: 50, answer: 150 };
const MAX = 12;

export default function Ais09HistoryDemo() {
  const [send, setSend] = useState(true);
  const [turns, setTurns] = useState(4);
  const size = (t: number) => (send ? inputOfTurn(SHAPE, t) : SHAPE.system + SHAPE.question);
  const total = send ? conversationTokens(SHAPE, turns).input : turns * (SHAPE.system + SHAPE.question);
  const n = (x: number, l: 'en' | 'vi') => x.toLocaleString(l === 'en' ? 'en-US' : 'vi-VN');
  return (
    <div className="fek">
      <div className="fek-row">
        <button type="button" className={send ? 'sd-btn is-on' : 'sd-btn'} aria-pressed={send} onClick={() => setSend(true)}><T en="Send the history" vi="Gửi cả lịch sử" /></button>
        <button type="button" className={send ? 'sd-btn' : 'sd-btn is-on'} aria-pressed={!send} onClick={() => setSend(false)}><T en="Send only the question" vi="Chỉ gửi câu hỏi" /></button>
      </div>
      <div className="ais-msg"><T en="Customer: I sold FPT on Monday." vi="Khách: Tôi bán FPT hôm thứ Hai." /></div>
      <div className="ais-msg"><T en="Customer: And when does the cash arrive?" vi="Khách: Vậy khi nào tiền về?" /></div>
      <div className={send ? 'fek-card good' : 'fek-card bad'}><p className="ais-body">{send ? <T en="On Wednesday, the second working day after the sale." vi="Thứ Tư, ngày làm việc thứ hai sau khi bán." /> : <T en="Which day did you sell? I do not have that information." vi="Bạn bán hôm nào? Tôi không có thông tin đó." />}</p></div>
      <label className="ais-slider"><span><T en={`Questions in this conversation: ${turns}`} vi={`Số câu hỏi trong cuộc trò chuyện: ${turns}`} /></span>
        <input className="ais-range" type="range" min={1} max={MAX} value={turns} onChange={(e) => setTurns(+e.target.value)} /></label>
      {Array.from({ length: turns }, (_, i) => i + 1).map((t) => (
        <div key={t} className="ais-bar"><span className="name"><T en={`Request ${t}`} vi={`Request ${t}`} /></span><span className="track"><span className="fill" style={{ width: `${(size(t) / inputOfTurn(SHAPE, MAX)) * 100}%` }} /></span><span className="num"><T en={n(size(t), 'en')} vi={n(size(t), 'vi')} /></span></div>
      ))}
      <p className="fek-note" aria-live="polite"><T en={`${n(total, 'en')} input tokens in total, with 800 for the instructions, 50 per question and 150 per answer.`} vi={`Tổng cộng ${n(total, 'vi')} token đầu vào, tính 800 cho chỉ dẫn, 50 cho mỗi câu hỏi và 150 cho mỗi câu trả lời.`} /></p>
    </div>
  );
}
