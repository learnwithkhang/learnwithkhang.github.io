import { useState } from 'react';
import type { Pair } from './AisPick.tsx';
import { T } from './FeText.tsx';
import '../../styles/ai-swe.css';

const WEAK: Pair = ['"Yes, I use AI every day. It makes me about three times faster. I use it for code, tests, everything. You just have to write good prompts."', '"Có, ngày nào mình cũng dùng AI. Nó giúp mình nhanh gấp ba. Mình dùng để viết code, viết test, đủ thứ. Chỉ cần biết viết prompt là được."'];
const PARTS: { name: Pair; text: Pair; why: Pair }[] = [
  { name: ['Situation', 'Bối cảnh'], text: ['Our order service accepted orders that the customer could not pay for.', 'Hệ thống đặt lệnh bên mình nhận cả những lệnh mà khách không đủ tiền trả.'], why: ['A real task. The listener can picture it.', 'Một việc cụ thể. Người nghe hình dung được.'] },
  { name: ['How', 'Cách làm'], text: ['I let Claude Code read the code and propose a plan. I changed one point, rounding the fee up, and then it worked in small steps.', 'Mình cho Claude Code đọc code và đề xuất kế hoạch. Mình sửa một điểm là phí phải làm tròn lên, rồi để nó làm từng bước nhỏ.'], why: ['Shows that you lead: you understood the plan and corrected it.', 'Cho thấy bạn là người dẫn dắt: bạn hiểu kế hoạch và đã sửa nó.'] },
  { name: ['Check', 'Kiểm tra'], text: ['I had my own list of edge cases. One of them, two orders at the same moment, showed that the first version could spend the money twice.', 'Mình có danh sách trường hợp biên của riêng mình. Trong đó, trường hợp hai lệnh cùng lúc cho thấy bản đầu có thể tiêu cùng một khoản tiền hai lần.'], why: ['The strongest part. AI made a mistake, and you have a method that finds it.', 'Phần mạnh nhất. AI có sai, và bạn có cách làm để phát hiện.'] },
  { name: ['Result', 'Kết quả'], text: ['It took an afternoon. The code came quickly; most of the time went into the plan and the review.', 'Việc này mất một buổi chiều. Code thì ra nhanh, phần lớn thời gian là cho kế hoạch và review.'], why: ['Honest and specific, without an invented percentage.', 'Trung thực, cụ thể, không bịa ra phần trăm.'] },
  { name: ['Limit', 'Giới hạn'], text: ['I would not let it decide the fee rules. I take those from the specification.', 'Mình không để nó quyết quy tắc tính phí. Cái đó mình lấy từ tài liệu yêu cầu.'], why: ['You know where the tool ends. Few candidates say this.', 'Bạn biết công cụ dừng ở đâu. Ít ứng viên nói được điều này.'] },
];

export default function Ais08AnswerDemo() {
  const [strong, setStrong] = useState(false);
  const [at, setAt] = useState(0);
  return (
    <div className="fek">
      <div className="fek-row">
        <button type="button" className={strong ? 'sd-btn' : 'sd-btn is-on'} aria-pressed={!strong} onClick={() => setStrong(false)}><T en="Weak answer" vi="Câu trả lời yếu" /></button>
        <button type="button" className={strong ? 'sd-btn is-on' : 'sd-btn'} aria-pressed={strong} onClick={() => setStrong(true)}><T en="Strong answer" vi="Câu trả lời mạnh" /></button>
      </div>
      {strong ? (
        <>
          <div className="ais-stages">
            {PARTS.map((p, i) => <button key={p.name[0]} type="button" className={i === at ? 'ais-stage on' : 'ais-stage'} aria-pressed={i === at} onClick={() => setAt(i)}><T en={p.text[0]} vi={p.text[1]} /></button>)}
          </div>
          <p className="fek-note good" aria-live="polite"><b><T en={PARTS[at].name[0]} vi={PARTS[at].name[1]} />: </b><T en={PARTS[at].why[0]} vi={PARTS[at].why[1]} /></p>
        </>
      ) : (
        <>
          <div className="fek-card bad"><p className="ais-body"><T en={WEAK[0]} vi={WEAK[1]} /></p></div>
          <p className="fek-note bad" aria-live="polite"><T en="No task, no check, a number without a source. Anyone could say this without ever having used AI. Now open the strong answer and select each sentence." vi="Không có việc cụ thể, không nói kiểm tra ra sao, con số không có nguồn. Chưa dùng AI bao giờ cũng nói được vậy. Giờ hãy mở câu trả lời mạnh và bấm vào từng câu." /></p>
        </>
      )}
    </div>
  );
}
