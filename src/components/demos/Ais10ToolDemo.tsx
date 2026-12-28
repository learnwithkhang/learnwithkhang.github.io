import AisSteps, { type Step } from './AisSteps.tsx';

const STEPS: Step[] = [
  { title: ['Your service sends the question and the tool', 'Service của bạn gửi câu hỏi và tool'], out: 'tools: order_status(order_id)\nuser:  Was my order 7 matched?', note: ['The description of the tool tells the model when to use it.', 'Phần mô tả của tool cho model biết khi nào nên dùng.'] },
  { title: ['The model asks for the tool', 'Model yêu cầu dùng tool'], out: 'stop_reason: tool_use\norder_status {"order_id": "7"}', note: ['This is only text. Nothing has been looked up yet.', 'Đây mới chỉ là chữ. Chưa có gì được tra cả.'] },
  { title: ['Your code looks it up', 'Code của bạn tra dữ liệu'], tone: 'good', out: 'orders.Status(ctx, customerID, "7")\n-> matched, 100 FPT at 120,000', note: ['The customer ID comes from the login. The model only supplied the number 7.', 'Mã khách lấy từ phiên đăng nhập. Model chỉ đưa ra số 7.'] },
  { title: ['The result goes back', 'Kết quả được gửi lại'], out: 'tool_result: matched, 100 FPT at 120,000', note: ['Together with everything before, because the API does not remember.', 'Kèm theo mọi thứ trước đó, vì API không nhớ.'] },
  { title: ['The model answers', 'Model trả lời'], tone: 'good', out: ['Yes. Order 7 was matched: 100 FPT at 120,000 VND.', 'Rồi. Lệnh 7 đã khớp: 100 FPT giá 120.000 đồng.'], note: ['Two requests to the API for one question. That is the price in time and tokens.', 'Hai request tới API cho một câu hỏi. Đó là cái giá về thời gian và token.'] },
];

export default function Ais10ToolDemo() { return <AisSteps steps={STEPS} />; }
