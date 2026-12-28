import { useState } from 'react';
import { T } from './FeText.tsx';
import '../../styles/ai-swe.css';

// The answers of versions A and B, graded by Claude Haiku 5.5 on 28 December 2026.
const RUNS = {
  open: { a: 9, b: 6 },
  expected: { a: 6, b: 10 },
};

export default function Ais11JudgeDemo() {
  const [mode, setMode] = useState<keyof typeof RUNS>('open');
  const r = RUNS[mode], open = mode === 'open';
  return (
    <div className="fek">
      <div className="fek-row">
        <button type="button" className={open ? 'sd-btn is-on' : 'sd-btn'} aria-pressed={open} onClick={() => setMode('open')}><T en="“Is this a good answer?”" vi="“Câu trả lời này có tốt không?”" /></button>
        <button type="button" className={open ? 'sd-btn' : 'sd-btn is-on'} aria-pressed={!open} onClick={() => setMode('expected')}><T en="With the expected answer" vi="Có kèm đáp án mẫu" /></button>
      </div>
      {([['a', 'A: role only', 'A: chỉ có vai trò'], ['b', 'B: + help centre', 'B: + tài liệu']] as const).map(([k, en, vi]) => (
        <div key={k} className="ais-bar"><span className="name"><T en={en} vi={vi} /></span><span className="track"><span className="fill" style={{ width: `${r[k] * 10}%` }} /></span><span className="num">{r[k]}/10</span></div>
      ))}
      <p className={open ? 'fek-note bad' : 'fek-note good'} aria-live="polite">
        {open
          ? <T en="The judge prefers the worse version. It called the exact answers of B “stated without a source”, and it liked the polite “please ask support” of A." vi="Model chấm lại thích bản tệ hơn. Nó chê các câu trả lời chính xác của B là “nêu ra mà không có nguồn”, và thích câu “vui lòng hỏi bộ phận hỗ trợ” lịch sự của A." />
          : <T en="The same as our grading by hand, for all 20 answers. The judge now only has to compare." vi="Khớp với kết quả chấm tay ở cả 20 câu. Giờ model chấm chỉ còn việc so sánh." />}
      </p>
    </div>
  );
}
