import AisPick, { type PickRow } from './AisPick.tsx';

const ROWS: PickRow[] = [
  { text: ['Change handler.go and its test. fee.go and store.go stay as they are.', 'Sửa handler.go và file test của nó. Giữ nguyên fee.go và store.go.'], answer: 0, why: ['Small scope, and it reuses the existing Fee function. Nothing to decide.', 'Phạm vi nhỏ, lại dùng hàm Fee có sẵn. Không có gì phải quyết.'] },
  { text: ['Cash exactly equal to value plus fee is accepted.', 'Tiền vừa đúng bằng giá trị lệnh cộng phí thì vẫn nhận.'], answer: 1, why: ['This is a business rule. Claude chose the usual reading, but you confirm it.', 'Đây là quy tắc nghiệp vụ. Claude chọn cách hiểu thông thường, còn bạn phải xác nhận.'] },
  { text: ['Reject a price so large that the multiplication would overflow.', 'Từ chối mức giá lớn tới mức phép nhân bị tràn số.'], answer: 0, why: ['A technical safeguard with its own test. It changes no rule.', 'Một lớp bảo vệ kỹ thuật, có test riêng. Không làm đổi quy tắc nào.'] },
  { text: ['Each order is checked against the full balance, so two open orders could spend the same money.', 'Mỗi lệnh được so với toàn bộ số dư, nên hai lệnh đang mở có thể tiêu cùng một khoản tiền.'], answer: 1, why: ['The biggest decision: include it now, or as a second change? Either can be right, but it must be chosen.', 'Quyết định lớn nhất: làm luôn, hay tách thành thay đổi thứ hai? Cách nào cũng có thể đúng, nhưng phải có người chọn.'] },
];

export default function Ais03PlanDemo() {
  return <AisPick rows={ROWS} choices={[['Fine as it is', 'Ổn, cứ làm'], ['I must decide', 'Mình phải quyết']]} start={['Four points from the real plan, shortened. For each one, decide how you would react.', 'Bốn điểm lấy từ kế hoạch thật, đã rút gọn. Với mỗi điểm, bạn chọn cách phản ứng.']} />;
}
