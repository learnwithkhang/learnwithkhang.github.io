import AisSwitch, { type Panel } from './AisSwitch.tsx';

// From a review on 28 December 2026 by a new session that had not written the code; shortened.
const PANELS: Panel[] = [
  { tab: ['The tests said', 'Test nói'], cards: [
    { title: ['go test -race ./...', 'go test -race ./...'], code: true, tone: 'good', body: 'ok  	example.com/orders	1.636s' },
  ], note: ['Everything is green: exact amounts, two orders at once, cancelling twice.', 'Xanh hết: vừa đủ tiền, hai lệnh cùng lúc, hủy hai lần.'] },
  { tab: ['A fresh reviewer said', 'Người review mới nói'], cards: [
    { title: ['Access', 'Quyền truy cập'], tone: 'bad', body: ['Anyone can cancel anyone\'s order. IDs run 1, 2, 3, so they are easy to guess.', 'Ai cũng hủy được lệnh của người khác. ID chạy 1, 2, 3 nên rất dễ đoán.'] },
    { title: ['Money', 'Tiền'], tone: 'bad', body: ['An app that times out and sends the same order again places it twice.', 'App bị timeout rồi gửi lại cùng một lệnh thì lệnh được đặt hai lần.'] },
  ], note: ['No test covered this, because nobody had thought of it. The reviewer asked a different question.', 'Không test nào bao phủ chuyện này, vì chưa ai nghĩ tới. Người review đã đặt một câu hỏi khác.'] },
  { tab: ['What it could not know', 'Điều nó không thể biết'], cards: [
    { title: ['Its own remark', 'Chính nó ghi'], body: ['"Authentication might be added around it elsewhere." It cannot see that from this repository.', '"Phần đăng nhập có thể được thêm ở nơi khác." Từ repo này nó không thấy được điều đó.'] },
  ], note: ['A person who knows the system decides which findings are real and which come first.', 'Người hiểu hệ thống mới quyết được phát hiện nào là thật và cái nào làm trước.'] },
];

export default function Ais06ReviewDemo() { return <AisSwitch panels={PANELS} />; }
