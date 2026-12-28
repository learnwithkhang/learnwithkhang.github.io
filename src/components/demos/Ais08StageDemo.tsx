import type { Pair } from './AisPick.tsx';
import AisSwitch, { type Panel } from './AisSwitch.tsx';

const stage = (tab: Pair, use: Pair, check: Pair, say: Pair): Panel => ({
  tab, cards: [{ title: ['What AI does', 'AI làm gì'], body: use }, { title: ['What stays with you', 'Phần của bạn'], tone: 'good', body: check }], note: say,
});
const PANELS: Panel[] = [
  stage(['Read code', 'Đọc code'], ['Explains the path of an order through unknown code, with file and line.', 'Giải thích đường đi của một lệnh trong code lạ, có file và dòng.'], ['Open the places it names and confirm them.', 'Mở những chỗ nó nêu ra và xác nhận.'], ['"It gave me a map in minutes. I checked three of the places before I trusted it."', '"Vài phút là mình có bản đồ. Mình kiểm tra ba chỗ rồi mới tin."']),
  stage(['Design', 'Thiết kế'], ['Lists options and what each one costs. Looks for gaps in your plan.', 'Liệt kê các phương án kèm cái giá. Tìm chỗ hở trong kế hoạch của bạn.'], ['The decision, because you know the team, the load and the deadlines.', 'Quyết định, vì bạn mới biết nhóm, tải và thời hạn.'], ['"It suggested taking the cash first and checking later. I decided against it."', '"Nó gợi ý trừ tiền trước rồi kiểm tra sau. Mình quyết định không làm vậy."']),
  stage(['Write code', 'Viết code'], ['Carries out an agreed plan in small steps.', 'Làm theo kế hoạch đã thống nhất, từng bước nhỏ.'], ['The plan, the limits, reading each diff.', 'Kế hoạch, giới hạn, đọc từng diff.'], ['"We agreed on the plan first. Then I reviewed each part before the next."', '"Tụi mình thống nhất kế hoạch trước. Sau đó xong phần nào mình review phần đó."']),
  stage(['Test', 'Test'], ['Writes many similar cases quickly and finds forgotten ones.', 'Viết nhanh nhiều trường hợp tương tự và tìm ra cái bị quên.'], ['Your own list of edge cases, and that expectations follow the rule.', 'Danh sách trường hợp biên của riêng bạn, và kết quả mong đợi phải theo đúng quy tắc.'], ['"I listed the cases, it wrote them, and I saw them fail first."', '"Mình liệt kê trường hợp, nó viết, và mình thấy chúng lỗi trước đã."']),
  stage(['Find a bug', 'Tìm bug'], ['Suggests causes and writes a test that reproduces the bug.', 'Đưa ra các nguyên nhân có thể và viết test tái hiện bug.'], ['Proof of the cause before anything is changed.', 'Bằng chứng về nguyên nhân trước khi sửa.'], ['"Its first guess was wrong. The failing test showed the real cause."', '"Phỏng đoán đầu của nó sai. Test bị lỗi mới chỉ ra nguyên nhân thật."']),
  stage(['Review', 'Review'], ['A first pass by a session that has not seen the work.', 'Lượt đọc đầu bởi một phiên chưa thấy quá trình làm.'], ['Checking each finding. A teammate still reviews.', 'Kiểm chứng từng phát hiện. Đồng nghiệp vẫn review.'], ['"It asked who may cancel an order. None of my tests had asked that."', '"Nó hỏi ai được hủy lệnh. Không test nào của mình hỏi câu đó."']),
  stage(['Documentation', 'Tài liệu'], ['Drafts from the diff.', 'Viết nháp dựa trên diff.'], ['The reason for the change, which is not in the diff.', 'Lý do của thay đổi, vì diff không nói điều đó.'], ['"The draft was its work. The why was mine."', '"Bản nháp là của nó. Phần vì sao là của mình."']),
];

export default function Ais08StageDemo() { return <AisSwitch panels={PANELS} />; }
