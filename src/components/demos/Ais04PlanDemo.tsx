import AisPick, { type PickRow } from './AisPick.tsx';

const ROWS: PickRow[] = [
  { text: ['Correct a typing error in an error message', 'Sửa lỗi chính tả trong một thông báo lỗi'], answer: 0, why: ['One line, easy to undo.', 'Chỉ một dòng, dễ hoàn tác.'] },
  { text: ['Change how order prices are stored in the database', 'Đổi cách lưu giá lệnh trong database'], answer: 1, why: ['Stored data is hard to undo, and old rows need a decision.', 'Dữ liệu đã lưu thì khó hoàn tác, và phải quyết định xử lý các dòng cũ ra sao.'] },
  { text: ['Add a missing test for the exact amount', 'Thêm test còn thiếu cho trường hợp vừa đủ tiền'], answer: 0, why: ['One file, and the result is clear at once.', 'Một file, và có kết quả ngay.'] },
  { text: ['Orders should expire, but nobody has said when or how', 'Lệnh phải hết hạn, nhưng chưa ai nói khi nào và ra sao'], answer: 2, why: ['The requirement itself is missing. A plan would be built on guesses.', 'Thiếu ngay từ yêu cầu. Lập kế hoạch lúc này là dựa trên phỏng đoán.'] },
  { text: ['Move the cash check from the handler into the store', 'Chuyển bước kiểm tra tiền từ handler sang store'], answer: 1, why: ['Several files, and there is more than one way to divide the work.', 'Đụng nhiều file, và có hơn một cách phân chia.'] },
];

export default function Ais04PlanDemo() {
  return <AisPick rows={ROWS} choices={[['Just do it', 'Làm luôn'], ['Plan first', 'Lập kế hoạch'], ['Clarify first', 'Làm rõ yêu cầu']]} start={['How would you start each of these?', 'Bạn sẽ bắt đầu từng việc này thế nào?']} />;
}
