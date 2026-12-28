import type { Pair } from './AisPick.tsx';
import AisSwitch, { type Panel } from './AisSwitch.tsx';

const q = (tab: Pair, worry: Pair, answer: Pair, avoid: Pair): Panel => ({
  tab, cards: [{ title: ['What they want to find out', 'Họ muốn biết điều gì'], body: worry }, { title: ['A possible answer', 'Có thể trả lời'], tone: 'good', body: answer }], note: avoid,
});
const PANELS: Panel[] = [
  q(['Is the code still yours?', 'Code còn là của bạn không?'], ['Do you understand what you submit?', 'Bạn có hiểu thứ mình nộp không?'], ['"Yes. I decide the plan, I read each line and I can explain it. Pick any part of it."', '"Có. Mình quyết kế hoạch, đọc từng dòng và giải thích được. Anh chị cứ chọn đoạn bất kỳ."'], ['Only offer this if it is true. They may really pick a part.', 'Chỉ nói vậy khi đúng là như vậy. Họ có thể chọn thật.']),
  q(['We do not allow AI here', 'Bên này cấm dùng AI'], ['Can you work without it, and do you respect rules?', 'Không có nó bạn có làm được không, và có tôn trọng quy định không?'], ['"Then I work without it. The planning, testing and reading I do anyway. I would be interested in the reasons."', '"Vậy mình làm không cần nó. Lên kế hoạch, test, đọc code thì đằng nào mình cũng làm. Mình muốn hiểu thêm lý do."'], ['Do not argue about the rule in the interview.', 'Đừng tranh cãi về quy định đó ngay trong buổi phỏng vấn.']),
  q(['And without AI?', 'Nếu không có AI thì sao?'], ['Do your basics hold?', 'Nền tảng của bạn có vững không?'], ['"I would be slower at routine work and with unknown code. For the check and the locking, I would write the same design."', '"Việc lặp lại và đọc code lạ thì mình sẽ chậm hơn. Còn phần kiểm tra tiền và khóa thì thiết kế vẫn như vậy."'], ['Admit what gets slower. "No difference at all" sounds untrue.', 'Hãy thừa nhận chỗ nào sẽ chậm đi. "Không khác gì" nghe không thật.']),
  q(['Will AI replace you?', 'AI có thay bạn không?'], ['How do you see your own work?', 'Bạn nhìn công việc của mình thế nào?'], ['"Typing code becomes less important. Understanding the problem, deciding and taking responsibility become more important. That is where I put my time."', '"Phần gõ code sẽ bớt quan trọng. Hiểu vấn đề, quyết định và chịu trách nhiệm sẽ quan trọng hơn. Mình dành thời gian cho những phần đó."'], ['Nobody knows the future. Speak about your work, not about the whole profession.', 'Không ai biết trước tương lai. Hãy nói về công việc của bạn, đừng nói thay cả ngành.']),
];

export default function Ais08TrickDemo() { return <AisSwitch panels={PANELS} />; }
