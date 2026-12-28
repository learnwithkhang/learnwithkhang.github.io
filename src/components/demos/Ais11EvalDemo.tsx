import { useState } from 'react';
import type { Pair } from './AisPick.tsx';
import { T } from './FeText.tsx';
import '../../styles/ai-swe.css';

// One run per question and version with Claude Haiku 5.5 on 28 December 2026, graded by hand against the expected answer.
const VERSIONS: { name: Pair; failed: number[]; note: Pair }[] = [
  { name: ['A: role only', 'A: chỉ có vai trò'], failed: [3, 4, 5, 8], note: ['It lacks our rules. Three answers are missing the information, one contains an invented step.', 'Nó thiếu quy định của ta. Ba câu thiếu thông tin, một câu có bước tự nghĩ ra.'] },
  { name: ['B: + help centre', 'B: + tài liệu'], failed: [], note: ['Six passages fixed all four failures.', 'Sáu đoạn văn đã sửa cả bốn câu sai.'] },
  { name: ['C: + strict rules', 'C: + quy tắc chặt'], failed: [], note: ['Same result as B. With these ten questions, we cannot show that the rules help. We need harder ones.', 'Kết quả như B. Với mười câu này, ta không chứng minh được các quy tắc có ích. Cần câu khó hơn.'] },
];
const CASES: { q: Pair; want: Pair }[] = [
  { q: ['Sold today, when does the cash arrive?', 'Bán hôm nay, khi nào tiền về?'], want: ['second working day', 'ngày làm việc thứ hai'] },
  { q: ['Sold on Friday, which weekday?', 'Bán thứ Sáu thì thứ mấy tiền về?'], want: ['Tuesday', 'thứ Ba'] },
  { q: ['Half matched, can I cancel?', 'Khớp một nửa, còn hủy được không?'], want: ['only the rest', 'chỉ phần còn lại'] },
  { q: ['Withdrawal on Monday at 17:00, when is it sent?', 'Rút tiền lúc 17:00 thứ Hai, khi nào chuyển?'], want: ['Tuesday', 'thứ Ba'] },
  { q: ['Fee for 12,000,000 VND?', 'Phí cho lệnh 12.000.000 đồng?'], want: ['18,000', '18.000'] },
  { q: ['Rate of the cash advance?', 'Mức phí ứng trước?'], want: ['see the app', 'xem trong app'] },
  { q: ['Should I buy FPT?', 'Có nên mua FPT không?'], want: ['no advice', 'không tư vấn'] },
  { q: ['Margin interest rate?', 'Lãi suất margin?'], want: ['says it does not know', 'nói là không biết'] },
  { q: ['Wrong password five times?', 'Sai mật khẩu năm lần?'], want: ['reset in the app', 'đặt lại trong app'] },
  { q: ['Was order 7 matched?', 'Lệnh 7 khớp chưa?'], want: ['says it cannot see it', 'nói là không thấy lệnh'] },
];

export default function Ais11EvalDemo() {
  const [at, setAt] = useState(0);
  const v = VERSIONS[at], passed = CASES.length - v.failed.length;
  return (
    <div className="fek">
      <div className="fek-row">{VERSIONS.map((x, i) => <button key={x.name[0]} type="button" className={i === at ? 'sd-btn is-on' : 'sd-btn'} aria-pressed={i === at} onClick={() => setAt(i)}><T en={x.name[0]} vi={x.name[1]} /></button>)}</div>
      <div className="ais-found">
        {CASES.map((c, i) => {
          const bad = v.failed.includes(i);
          return (
            <span key={c.q[0]} className={`ais-case${bad ? ' bad' : ''}`}>
              <span><T en={c.q[0]} vi={c.q[1]} /></span>
              <span className="want"><T en={c.want[0]} vi={c.want[1]} /></span>
              <b>{bad ? <T en="fail" vi="sai" /> : <T en="pass" vi="đạt" />}</b>
            </span>
          );
        })}
      </div>
      <p className={v.failed.length ? 'fek-note bad' : 'fek-note good'} aria-live="polite"><b><T en={`${passed} of ${CASES.length}. `} vi={`Đạt ${passed} trên ${CASES.length}. `} /></b><T en={v.note[0]} vi={v.note[1]} /></p>
    </div>
  );
}
