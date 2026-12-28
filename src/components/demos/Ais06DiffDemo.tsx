import AisSteps, { type Step } from './AisSteps.tsx';

const STEPS: Step[] = [
  { title: ['The list of files', 'Danh sách file'], out: 'handler.go       | 19 ++++++----\nhandler_test.go  | 53 ++++++++++++++++\nstore.go         | 30 ++++++++--', note: ['Does each file belong to the task? A surprise here is the cheapest one to find.', 'File nào cũng thuộc về việc này chứ? Điều bất ngờ ở đây là thứ dễ phát hiện nhất.'] },
  { title: ['The tests', 'Các test'], out: 'TestSecondBuyCannotReuseCash\nTestCancelReturnsCash\nTestConcurrentBuysCannotOverspend', note: ['They tell you what the author believed the change should do. Compare that with the task, and look for removed or weakened tests.', 'Test cho biết người viết nghĩ thay đổi này phải làm gì. So với yêu cầu, và tìm xem có test nào bị xóa hay nới lỏng.'] },
  { title: ['The risky core', 'Phần lõi rủi ro'], out: 's.mu.Lock()\n...\ns.cash[o.AccountID] = cash - o.reserved', note: ['Money, access, stored data, simultaneous requests. Read these lines slowly and follow each path.', 'Tiền, quyền truy cập, dữ liệu lưu lại, request cùng lúc. Đọc chậm những dòng này và lần theo từng nhánh.'] },
  { title: ['The error paths', 'Các nhánh lỗi'], out: 'case errors.Is(err, ErrInsufficientCash):\n    writeError(w, 422, err.Error())\ncase err != nil:\n    writeError(w, 500, "internal error")', note: ['What happens when something fails? Are errors hidden, or does the caller learn enough?', 'Khi có lỗi thì sao? Lỗi có bị giấu đi không, bên gọi có biết đủ không?'] },
  { title: ['The rest', 'Phần còn lại'], out: 'errors, sync, sync/atomic', note: ['Names, imports, new dependencies. Tools check most of this for you.', 'Tên gọi, import, thư viện mới. Phần lớn đã có công cụ kiểm tra giúp.'] },
];

export default function Ais06DiffDemo() { return <AisSteps steps={STEPS} />; }
