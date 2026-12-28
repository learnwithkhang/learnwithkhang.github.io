import AisPick, { type PickRow } from './AisPick.tsx';

const ROWS: PickRow[] = [
  { text: ['The expected status in "1 VND short" changes from 422 to 201', 'Mã mong đợi của "thiếu 1 đồng" đổi từ 422 thành 201'], answer: 1, why: ['The test now confirms the bug. The rule did not change, so neither should the expectation.', 'Test giờ lại xác nhận cho bug. Quy tắc không đổi thì kết quả mong đợi cũng không được đổi.'] },
  { text: ['A new case for a rejected order that checks the cash afterwards', 'Thêm trường hợp lệnh bị từ chối, có kiểm tra số tiền sau đó'], answer: 0, why: ['More is checked than before.', 'Kiểm tra được nhiều hơn trước.'] },
  { text: ['t.Skip("flaky") at the start of the test with 50 orders', 't.Skip("flaky") ở đầu test 50 lệnh cùng lúc'], answer: 1, why: ['This test guards against two orders at the same moment. If it fails now and then, that may be the bug.', 'Test này canh chuyện hai lệnh tới cùng lúc. Nếu lâu lâu nó lỗi thì rất có thể đó chính là bug.'] },
  { text: ['The error text in a test changes because the team chose a new wording', 'Dòng báo lỗi trong test đổi vì nhóm đã chọn câu chữ mới'], answer: 0, why: ['The requirement changed, and the test follows it.', 'Yêu cầu đã đổi, và test đổi theo.'] },
  { text: ['The code returns 422 only when the cash is exactly 12,017,999', 'Code chỉ trả 422 khi số tiền đúng bằng 12.017.999'], answer: 1, why: ['Written for the test, not for the rule. Every other amount is still wrong.', 'Viết để qua test chứ không theo quy tắc. Mọi số tiền khác vẫn sai.'] },
];

export default function Ais06CheatDemo() {
  return <AisPick rows={ROWS} choices={[['Fine', 'Ổn'], ['Stop and ask', 'Dừng lại, hỏi']]} start={['You see these changes in a diff. How do you react?', 'Bạn thấy các thay đổi này trong diff. Bạn phản ứng thế nào?']} />;
}
