import AisSwitch, { type Panel } from './AisSwitch.tsx';

const PANELS: Panel[] = [
  { tab: ['Service down', 'Dịch vụ sập'], cards: [
    { title: ['The customer sees', 'Khách thấy'], body: ['"I cannot answer at the moment. Your orders are under Orders." With a button.', '"Hiện tôi chưa trả lời được. Bạn xem lệnh ở mục Lệnh." Kèm một nút bấm.'] },
    { title: ['You see', 'Bạn thấy'], body: ['An alert, once the share of errors passes a limit.', 'Một cảnh báo, khi tỉ lệ lỗi vượt ngưỡng.'] },
  ], note: ['Orders and cash keep working, because nothing there depends on the assistant.', 'Lệnh và tiền vẫn chạy bình thường, vì không gì ở đó phụ thuộc vào trợ lý.'] },
  { tab: ['Nothing found', 'Không tìm được gì'], cards: [
    { title: ['The customer sees', 'Khách thấy'], body: ['"I found nothing about this. Shall I pass it to support?"', '"Tôi không tìm thấy thông tin về việc này. Chuyển cho bộ phận hỗ trợ nhé?"'] },
    { title: ['You see', 'Bạn thấy'], body: ['A list of questions without a passage. This is what is missing in the help centre.', 'Danh sách câu hỏi không có đoạn nào phù hợp. Đó chính là phần tài liệu còn thiếu.'] },
  ], note: ['Often the best improvement is a new document, not a new prompt.', 'Nhiều khi cách cải thiện tốt nhất là viết thêm tài liệu, không phải sửa prompt.'] },
  { tab: ['A wrong answer', 'Trả lời sai'], cards: [
    { title: ['The customer sees', 'Khách thấy'], body: ['A link to the source and a button "This is wrong".', 'Đường dẫn tới nguồn và nút "Câu này sai".'] },
    { title: ['You see', 'Bạn thấy'], body: ['The question, the passages, the tool calls and the answer, together under one ID.', 'Câu hỏi, các đoạn văn, các lần gọi tool và câu trả lời, gom chung dưới một ID.'] },
  ], note: ['The dangerous case: there is no error message. Each confirmed one becomes a new test question.', 'Đây là trường hợp nguy hiểm: không có thông báo lỗi nào. Mỗi câu sai được xác nhận sẽ thành một câu kiểm tra mới.'] },
];

export default function Ais11FallbackDemo() { return <AisSwitch panels={PANELS} />; }
