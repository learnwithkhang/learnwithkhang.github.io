import { useState } from 'react';
import { T } from './FeText.tsx';
import { conversationTokens, costUsd, PRICES, type ModelId } from '../../utils/ai-swe-cost.ts';
import '../../styles/ai-swe.css';

const SHAPE = { system: 800, question: 50, answer: 150 };
const IDS = Object.keys(PRICES) as ModelId[];

export default function Ais09CostDemo() {
  const [chats, setChats] = useState(1000);
  const [turns, setTurns] = useState(4);
  const { input, output } = conversationTokens(SHAPE, turns);
  const month = (m: ModelId) => costUsd(m, input, output) * chats * 30;
  const max = month('opus');
  const usd = (x: number, l: string) => x.toLocaleString(l, { style: 'currency', currency: 'USD', maximumFractionDigits: x < 100 ? 2 : 0 });
  return (
    <div className="fek">
      <label className="ais-slider"><span><T en={`Conversations per day: ${chats.toLocaleString('en-US')}`} vi={`Số cuộc trò chuyện mỗi ngày: ${chats.toLocaleString('vi-VN')}`} /></span><input className="ais-range" type="range" min={100} max={5000} step={100} value={chats} onChange={(e) => setChats(+e.target.value)} /></label>
      <label className="ais-slider"><span><T en={`Questions per conversation: ${turns}`} vi={`Số câu hỏi mỗi cuộc: ${turns}`} /></span><input className="ais-range" type="range" min={1} max={12} value={turns} onChange={(e) => setTurns(+e.target.value)} /></label>
      {IDS.map((m) => (
        <div key={m} className="ais-bar wide"><span className="name">{PRICES[m].name}</span><span className="track"><span className="fill" style={{ width: `${(month(m) / max) * 100}%` }} /></span><span className="num"><T en={usd(month(m), 'en-US')} vi={usd(month(m), 'vi-VN')} /></span></div>
      ))}
      <p className="fek-note" aria-live="polite"><T en={`Per month of 30 days. One conversation: ${input.toLocaleString('en-US')} tokens in, ${output.toLocaleString('en-US')} out. Thinking tokens are not included.`} vi={`Tính cho một tháng 30 ngày. Một cuộc trò chuyện: ${input.toLocaleString('vi-VN')} token vào, ${output.toLocaleString('vi-VN')} token ra. Chưa tính token suy nghĩ của model.`} /></p>
    </div>
  );
}
