import { useState } from 'react';
import { Choice, T } from './FeText.tsx';
import '../../styles/ai-swe.css';

type Stage = 'base' | 'examples' | 'feedback';

export default function Ais01AssistantDemo() {
  const [stage, setStage] = useState<Stage>('base');
  return (
    <div className="fek">
      <Choice label="model" value={stage} onChange={setStage} options={[{ value: 'base', en: '1. Only continues text', vi: '1. Chỉ viết tiếp' }, { value: 'examples', en: '2. After example answers', vi: '2. Sau khi học câu mẫu' }, { value: 'feedback', en: '3. After human ranking', vi: '3. Sau khi người xếp hạng' }]} />
      <div className="fek-cols two">
        <div className="fek-card"><b><T en="You type" vi="Bạn gõ" /></b><p><T en="How do I check buying power?" vi="Kiểm tra sức mua thế nào?" /></p></div>
        <div className={stage === 'base' ? 'fek-card bad' : 'fek-card good'}>
          <b><T en="The model writes" vi="Model viết" /></b>
          {stage === 'base' && <p><T en="Where can I see my fees? Why was my order rejected? How do I open an account?" vi="Xem phí giao dịch ở đâu? Vì sao lệnh của tôi bị từ chối? Mở tài khoản thế nào?" /></p>}
          {stage === 'examples' && <p><T en="Compare the cash the customer can use with the order value plus fees." vi="So số tiền khách còn dùng được với giá trị lệnh cộng phí." /></p>}
          {stage === 'feedback' && <p><T en="Compare the cash the customer can use with the order value plus fees. Also subtract money held by orders still waiting. Shall I write the Go function?" vi="So số tiền khách còn dùng được với giá trị lệnh cộng phí. Nhớ trừ cả tiền đang giữ cho các lệnh chờ. Bạn có muốn tôi viết hàm Go không?" /></p>}
        </div>
      </div>
      <p className="fek-note" aria-live="polite">
        {stage === 'base' && <T en="A list of questions is a perfectly good continuation of a question. It is just not an answer." vi="Viết tiếp một câu hỏi bằng vài câu hỏi nữa là hoàn toàn hợp lý. Chỉ có điều đó không phải câu trả lời." />}
        {stage === 'examples' && <T en="It has seen many request and answer pairs, so an answer is now the likely continuation." vi="Nó đã thấy nhiều cặp yêu cầu và trả lời, nên giờ viết tiếp bằng một câu trả lời mới là điều dễ xảy ra." />}
        {stage === 'feedback' && <T en="People ranked fuller, more helpful answers higher, so it leans that way. It also sounds sure of itself, right or wrong. The three replies were written for this example." vi="Người ta xếp hạng cao những câu đầy đủ, có ích hơn, nên nó nghiêng về kiểu đó. Nó cũng tỏ ra chắc chắn, dù đúng hay sai. Ba câu trả lời này được viết riêng cho ví dụ." />}
      </p>
    </div>
  );
}
