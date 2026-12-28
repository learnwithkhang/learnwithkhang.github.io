import AisPick, { type PickRow } from './AisPick.tsx';

const ROWS: PickRow[] = [
  { text: ['Bought 100 at 120,000, cancelled, got back 12,000,000 instead of 12,018,000', 'Mua 100 giá 120.000, hủy, nhận lại 12.000.000 thay vì 12.018.000'], answer: 0, why: ['Input, actual and expected result. The difference of 18,000 already points to the fee.', 'Có đầu vào, kết quả thực tế và kết quả mong đợi. Khoản lệch 18.000 đã chỉ ngay tới phần phí.'] },
  { text: ['A description of what Go is and how tests work', 'Mô tả Go là gì và test chạy ra sao'], answer: 1, why: ['It knows this well from training.', 'Nó đã biết rõ điều này từ lúc huấn luyện.'] },
  { text: ['"The rate may change between placing and cancelling"', '"Mức phí có thể đổi trong khoảng từ lúc đặt tới lúc hủy"'], answer: 0, why: ['A business fact that is not in the code. It rules out one tempting fix.', 'Một sự thật nghiệp vụ không có trong code. Nó loại bỏ ngay một cách sửa tưởng như đúng.'] },
  { text: ['The complete log of the last week', 'Toàn bộ log của tuần trước'], answer: 1, why: ['Mostly unrelated. Give the lines around one failing request.', 'Phần lớn không liên quan. Chỉ cần đưa các dòng quanh một request bị lỗi.'] },
  { text: ['"See Place and Cancel in store.go"', '"Xem Place và Cancel trong store.go"'], answer: 0, why: ['It would find them, but naming them saves time and avoids a wrong start.', 'Nó tự tìm được, nhưng chỉ sẵn thì đỡ mất thời gian và tránh bắt đầu sai chỗ.'] },
];

export default function Ais04ContextDemo() {
  return <AisPick rows={ROWS} choices={[['Include', 'Đưa vào'], ['Leave out', 'Bỏ qua']]} start={['For each item: would it help to fix this bug?', 'Với mỗi mục: nó có giúp sửa bug này không?']} />;
}
