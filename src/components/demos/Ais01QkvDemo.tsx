import { useState } from 'react';
import { attend } from '../../utils/ai-swe-llm-demos.ts';
import { Choice, T } from './FeText.tsx';
import '../../styles/ai-swe.css';

type Verb = 'cancel' | 'sell' | 'none';
// Two hand-named features per key: [can be cancelled, can be sold].
const WORDS = { en: ['An', 'order', 'shares', 'price'], vi: ['An', 'lệnh', 'cổ phiếu', 'giá'] };
const KEYS = [[0, 0], [3, 0], [0, 3], [0, 0]];
const QUERY: Record<Verb, number[]> = { cancel: [1, 0], sell: [0, 1], none: [0, 0] };

export default function Ais01QkvDemo({ lang }: { lang: 'en' | 'vi' }) {
  const [verb, setVerb] = useState<Verb>('cancel');
  const q = QUERY[verb];
  const { scores, weights } = attend(q, KEYS);
  const top = weights.indexOf(Math.max(...weights));
  return (
    <div className="fek">
      <Choice label="query" value={verb} onChange={setVerb} options={[{ value: 'cancel', en: 'something you can cancel', vi: 'thứ hủy được' }, { value: 'sell', en: 'something you can sell', vi: 'thứ bán được' }, { value: 'none', en: 'nothing in particular', vi: 'không tìm gì cả' }]} />
      <div className="ais-qkv">
        <div className="ais-qrow head"><span><T en="Word" vi="Từ" /></span><span>key</span><span><T en="score" vi="điểm" /></span><span><T en="weight" vi="trọng số" /></span><span /></div>
        {WORDS[lang].map((w, i) => (
          <div key={w} className="ais-qrow">
            <strong>{w}</strong>
            <code>[{KEYS[i].join(', ')}]</code>
            <code>{q[0]}×{KEYS[i][0]} + {q[1]}×{KEYS[i][1]} = {scores[i]}</code>
            <span className="track"><span className="fill" style={{ width: `${(weights[i] * 100).toFixed(1)}%` }} /></span>
            <span>{Math.round(weights[i] * 100)}%</span>
          </div>
        ))}
      </div>
      <p className={verb === 'none' ? 'fek-note' : 'fek-note good'} aria-live="polite">
        {verb === 'none'
          ? <T en="Every score is 0, so every word gets the same weight and nothing stands out." vi="Điểm nào cũng bằng 0 nên các từ có trọng số bằng nhau, không từ nào nổi bật." />
          : <T en={`The query of “it” is [${q.join(', ')}]. “${WORDS.en[top]}” has the matching key, so “it” takes ${Math.round(weights[top] * 100)}% of its new meaning from there.`} vi={`Query của “nó” là [${q.join(', ')}]. “${WORDS.vi[top]}” có key khớp nhất, nên “nó” lấy ${Math.round(weights[top] * 100)}% nghĩa mới từ đó.`} />}
        {' '}
        <T en="The two numbers mean “can be cancelled” and “can be sold”. A real model uses many more numbers, and training sets them; nobody names them." vi="Hai con số lần lượt là “hủy được” và “bán được”. Model thật dùng nhiều số hơn hẳn, do huấn luyện tạo ra chứ không ai đặt tên." />
      </p>
    </div>
  );
}
