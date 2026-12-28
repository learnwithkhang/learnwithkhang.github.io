import { useState } from 'react';
import { T } from './FeText.tsx';
import '../../styles/ai-swe.css';

const LIMIT = 200;
// Sizes in thousands of tokens, assumed for this example.
const ITEMS = [
  { id: 'base', k: 20, en: 'App instructions and tool list', vi: 'Chỉ dẫn ứng dụng, danh sách tool' },
  { id: 'rules', k: 2, en: 'Project instructions', vi: 'Chỉ dẫn của dự án' },
  { id: 'code', k: 15, en: 'Five files of the order service', vi: 'Năm file của hệ thống đặt lệnh' },
  { id: 'err', k: 1, en: '20 log lines with the error', vi: '20 dòng log có lỗi' },
  { id: 'log', k: 125, en: 'The whole 5,000-line log', vi: 'Cả file log 5.000 dòng' },
  { id: 'talk', k: 60, en: 'A long conversation about other work', vi: 'Đoạn chat dài về việc khác' },
];

export default function Ais02WindowDemo() {
  const [on, setOn] = useState<string[]>(['base', 'rules', 'code']);
  const picked = ITEMS.filter((i) => on.includes(i.id));
  const sum = picked.reduce((n, i) => n + i.k, 0);
  const over = sum > LIMIT;
  const toggle = (id: string) => setOn(on.includes(id) ? on.filter((x) => x !== id) : [...on, id]);
  return (
    <div className="fek">
      <div className={over ? 'ais-window over' : 'ais-window'}>
        {picked.map((i) => <span key={i.id} style={{ width: `${((i.k / Math.max(sum, LIMIT)) * 100).toFixed(1)}%` }} />)}
      </div>
      <strong>{sum}k / {LIMIT}k token</strong>
      <div className="ais-checks">
        {ITEMS.map((i) => (
          <label key={i.id} className="ais-check"><input type="checkbox" checked={on.includes(i.id)} onChange={() => toggle(i.id)} /><T en={i.en} vi={i.vi} /><small>{i.k}k</small></label>
        ))}
      </div>
      <p className={over ? 'fek-note bad' : !on.includes('code') ? 'fek-note bad' : 'fek-note good'} aria-live="polite">
        {over
          ? <T en="Too much. Something has to be summarised or left out before the model can answer." vi="Quá nhiều. Phải tóm tắt hoặc bỏ bớt thì model mới trả lời được." />
          : !on.includes('code')
            ? <T en="There is room, but the code is missing, so the model would have to guess what your service looks like." vi="Còn chỗ, nhưng thiếu code, nên model phải đoán hệ thống của bạn trông ra sao." />
            : on.includes('log') || on.includes('talk')
              ? <T en="It fits, but much of it has nothing to do with the task. You pay for it, and it competes for attention." vi="Vẫn vừa, nhưng phần lớn không liên quan tới việc cần làm. Bạn trả tiền cho nó, và nó làm loãng phần quan trọng." />
              : <T en="Small and relevant. Now add the whole log, then swap it for the 20 lines that matter." vi="Gọn và đúng trọng tâm. Thử thêm cả file log, rồi đổi sang 20 dòng có lỗi." />}
        {' '}
        <T en="The sizes are assumed, with a window of 200,000 tokens." vi="Các con số là giả định, với cửa sổ 200.000 token." />
      </p>
    </div>
  );
}
