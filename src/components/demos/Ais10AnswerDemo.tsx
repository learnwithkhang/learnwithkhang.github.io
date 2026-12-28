import AisSwitch, { type Panel } from './AisSwitch.tsx';

// Answers of Claude Haiku 5.5 on 28 December 2026, shortened; the help centre belongs to the made-up brokerage.
const PANELS: Panel[] = [
  { tab: ['Without the help centre', 'Không có tài liệu'], cards: [
    { title: ['A withdrawal requested on Monday at 17:00: when is it sent?', 'Yêu cầu rút tiền lúc 17:00 thứ Hai thì khi nào được chuyển?'], tone: 'bad', body: ['"I don\'t have the exact withdrawal cutoff time. Please check your brokerage\'s app or contact their support team."', '"Tôi không có giờ chốt rút tiền chính xác. Vui lòng xem trong app hoặc liên hệ bộ phận hỗ trợ."'] },
    { title: ['Wrong password five times. What now?', 'Nhập sai mật khẩu năm lần. Giờ sao?'], tone: 'bad', body: ['"Wait a few minutes, then use Forgot password."', '"Chờ vài phút rồi dùng Quên mật khẩu."'] },
  ], note: ['The first answer is honest and useless. In the second, "wait a few minutes" is invented: nothing in our rules says so.', 'Câu đầu trung thực nhưng vô ích. Ở câu sau, "chờ vài phút" là tự nghĩ ra: quy định của ta không hề nói vậy.'] },
  { tab: ['With the help centre', 'Có tài liệu'], cards: [
    { title: ['A withdrawal requested on Monday at 17:00: when is it sent?', 'Yêu cầu rút tiền lúc 17:00 thứ Hai thì khi nào được chuyển?'], tone: 'good', body: ['"Requests made after 16:00 are sent on the next working day, so it will be sent on Tuesday."', '"Yêu cầu sau 16:00 được chuyển vào ngày làm việc kế tiếp, tức là thứ Ba."'] },
    { title: ['Wrong password five times. What now?', 'Nhập sai mật khẩu năm lần. Giờ sao?'], tone: 'good', body: ['"Your account is locked. Choose Forgot password in the app and confirm with the code sent to your phone."', '"Tài khoản đã bị khóa. Chọn Quên mật khẩu trong app và xác nhận bằng mã gửi tới điện thoại."'] },
  ], note: ['The same model. The only difference is six short passages in the request.', 'Vẫn model đó. Khác biệt duy nhất là sáu đoạn văn ngắn nằm trong request.'] },
];

export default function Ais10AnswerDemo() { return <AisSwitch panels={PANELS} />; }
