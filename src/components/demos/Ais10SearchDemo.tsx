import { useState } from 'react';
import { T } from './FeText.tsx';
import { best, PASSAGES, QUESTIONS, sharedWords, type Lang } from '../../utils/ai-swe-search.ts';
import '../../styles/ai-swe.css';

// The meaning scores of these texts all lie in this narrow range, so the bars show the range, not zero to one.
const LOW = 0.74, HIGH = 0.91;

export default function Ais10SearchDemo() {
  const [at, setAt] = useState(1);
  const [meaning, setMeaning] = useState(false);
  const [count, setCount] = useState(1);
  const q = QUESTIONS[at];
  const scoresIn = (l: Lang) => (meaning ? q.meaning[l] : PASSAGES.map((p) => sharedWords(q[l], p[l], l)));
  const view = (l: Lang) => {
    const scores = scoresIn(l), picked = best(scores, count);
    const width = (s: number) => (meaning ? ((s - LOW) / (HIGH - LOW)) * 100 : (s / Math.max(1, ...scores)) * 100);
    const say = (en: string, vi: string) => (l === 'en' ? en : vi);
    return (
      <span className="ais-found">
        {PASSAGES.map((p, i) => (
          <span key={p.id} className={`ais-hit${picked.includes(p.id) ? ' on' : ''}`}>
            <span>{p[l]}</span>
            <span className="track"><span className="fill" style={{ width: `${width(scores[i])}%` }} /></span>
            <span className="num">{meaning ? scores[i].toLocaleString(l === 'en' ? 'en-US' : 'vi-VN', { minimumFractionDigits: 3 }) : scores[i]}</span>
          </span>
        ))}
        <span className={picked.includes(q.want) ? 'fek-note good' : 'fek-note bad'} aria-live="polite">
          {picked.includes(q.want)
            ? say('The right passage is among those that were found.', 'Đoạn đúng nằm trong số các đoạn tìm được.')
            : picked.length ? say('The right passage is missing. The model would answer from the wrong text.', 'Thiếu đoạn đúng. Model sẽ trả lời dựa trên đoạn sai.')
            : say('Nothing was found. No passage shares a word with the question.', 'Không tìm được gì. Không đoạn nào có chung từ với câu hỏi.')}
        </span>
      </span>
    );
  };
  return (
    <div className="fek">
      <div className="ais-stages">
        {QUESTIONS.map((x, i) => <button key={x.want} type="button" className={i === at ? 'ais-stage on' : 'ais-stage'} aria-pressed={i === at} onClick={() => setAt(i)}><T en={x.en} vi={x.vi} /></button>)}
      </div>
      <div className="fek-row">
        <button type="button" className={meaning ? 'sd-btn' : 'sd-btn is-on'} aria-pressed={!meaning} onClick={() => setMeaning(false)}><T en="Shared words" vi="Từ trùng nhau" /></button>
        <button type="button" className={meaning ? 'sd-btn is-on' : 'sd-btn'} aria-pressed={meaning} onClick={() => setMeaning(true)}><T en="Meaning" vi="Theo nghĩa" /></button>
        <button type="button" className={count === 2 ? 'sd-btn is-on' : 'sd-btn'} aria-pressed={count === 2} onClick={() => setCount(count === 1 ? 2 : 1)}><T en="Take the best two" vi="Lấy hai đoạn đầu" /></button>
      </div>
      <div><span data-lang-en>{view('en')}</span><span data-lang-vi>{view('vi')}</span></div>
    </div>
  );
}
