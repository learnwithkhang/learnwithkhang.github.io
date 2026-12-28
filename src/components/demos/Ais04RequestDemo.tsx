import { useState } from 'react';
import type { Pair } from './AisPick.tsx';
import { T } from './FeText.tsx';
import '../../styles/ai-swe.css';

const PARTS: { id: string; name: Pair; text: Pair; gap: Pair }[] = [
  { id: 'goal', name: ['Goal', 'Mục tiêu'], text: ['Reject a buy order when the cash does not cover it.', 'Từ chối lệnh mua khi tiền không đủ trả.'], gap: ['What should change at all', 'Rốt cuộc cần thay đổi điều gì'] },
  { id: 'scope', name: ['Scope', 'Phạm vi'], text: ['Change only handler.go and its test. No reservation yet.', 'Chỉ sửa handler.go và file test. Chưa làm phần giữ tiền.'], gap: ['Whether to hold money for open orders, and which files to rebuild', 'Có giữ tiền cho lệnh đang mở không, và sửa lại những file nào'] },
  { id: 'rules', name: ['Constraints', 'Ràng buộc'], text: ['Include the fee. The exact amount is enough. Sell orders are not affected.', 'Tính cả phí. Vừa đủ tiền là được. Lệnh bán không bị ảnh hưởng.'], gap: ['Whether the fee counts, and what happens at the exact amount', 'Có tính phí không, và vừa đủ tiền thì sao'] },
  { id: 'done', name: ['Done', 'Thế nào là xong'], text: ['go test ./... passes, with a case for 1 VND too little.', 'go test ./... chạy qua, có trường hợp thiếu 1 đồng.'], gap: ['When to stop, and what counts as proof', 'Lúc nào thì dừng, và lấy gì làm bằng chứng'] },
];

export default function Ais04RequestDemo() {
  const [on, setOn] = useState<string[]>(['goal']);
  const has = PARTS.filter((p) => on.includes(p.id)), open = PARTS.filter((p) => !on.includes(p.id));
  return (
    <div className="fek">
      <div className="fek-row">
        {PARTS.map((p) => <button key={p.id} type="button" className={on.includes(p.id) ? 'sd-btn is-on' : 'sd-btn'} aria-pressed={on.includes(p.id)} onClick={() => setOn(on.includes(p.id) ? on.filter((x) => x !== p.id) : [...on, p.id])}><T en={p.name[0]} vi={p.name[1]} /></button>)}
      </div>
      <div className="fek-cols two">
        <div className="fek-card"><b><T en="Your request" vi="Yêu cầu của bạn" /></b>{has.map((p) => <p key={p.id} className="ais-body"><T en={p.text[0]} vi={p.text[1]} /></p>)}</div>
        <div className={open.length ? 'fek-card bad' : 'fek-card good'}><b><T en="Left for the AI to decide" vi="Để AI tự quyết" /></b>{open.length ? open.map((p) => <p key={p.id} className="ais-body"><T en={p.gap[0]} vi={p.gap[1]} /></p>) : <p className="ais-body"><T en="Only how to write it" vi="Chỉ còn cách viết code" /></p>}</div>
      </div>
      <p className="fek-note" aria-live="polite">{open.length ? <T en="Each open point will still be decided. The question is by whom." vi="Điểm nào bỏ ngỏ thì cuối cùng vẫn có người quyết. Vấn đề là ai quyết." /> : <T en="Four sentences. The result is easy to check, because you know what to expect." vi="Chỉ bốn câu. Kết quả dễ kiểm tra, vì bạn biết mình đang chờ điều gì." />}</p>
    </div>
  );
}
