import { useState } from 'react';
import type { Pair } from './AisPick.tsx';
import { T } from './FeText.tsx';
import '../../styles/ai-swe.css';

const PARTS: { name: Pair; example: Pair; without: Pair }[] = [
  { name: ['Private data', 'Dữ liệu riêng'], example: ['.env, customer data', '.env, dữ liệu khách'], without: ['There is nothing worth stealing in reach.', 'Trong tầm với không có gì đáng lấy.'] },
  { name: ['Foreign content', 'Nội dung lạ'], example: ['bug reports, web pages', 'báo cáo lỗi, trang web'], without: ['An attacker has no way to put instructions in front of the agent.', 'Kẻ tấn công không có đường đưa chỉ dẫn tới trước mặt agent.'] },
  { name: ['A way out', 'Đường gửi ra ngoài'], example: ['web requests, email, push', 'gọi web, gửi email, push'], without: ['Even if the agent is tricked, the data stays on this machine.', 'Dù agent bị lừa thì dữ liệu vẫn ở lại máy này.'] },
];

export default function Ais07TrifectaDemo() {
  const [on, setOn] = useState([true, true, true]);
  const missing = PARTS.filter((_, i) => !on[i]);
  return (
    <div className="fek">
      <div className="ais-checks">
        {PARTS.map((p, i) => (
          <label key={p.name[0]} className="ais-check">
            <input type="checkbox" checked={on[i]} onChange={() => setOn(on.map((x, k) => (k === i ? !x : x)))} />
            <T en={p.name[0]} vi={p.name[1]} /><small><T en={p.example[0]} vi={p.example[1]} /></small>
          </label>
        ))}
      </div>
      <div className={missing.length ? 'fek-card good' : 'fek-card bad'} aria-live="polite">
        <b>{missing.length ? <T en="The chain is broken" vi="Chuỗi đã bị cắt" /> : <T en="A hidden instruction can steal data" vi="Một chỉ dẫn ẩn có thể lấy cắp dữ liệu" />}</b>
        {missing.length
          ? missing.map((p) => <p key={p.name[0]} className="ais-body"><T en={p.without[0]} vi={p.without[1]} /></p>)
          : <p className="ais-body"><T en="It reads the instruction, reads the secret and sends it away. Each single step is a normal, permitted action." vi="Nó đọc chỉ dẫn, đọc secret rồi gửi đi. Từng bước riêng lẻ đều là thao tác bình thường, được phép." /></p>}
      </div>
    </div>
  );
}
