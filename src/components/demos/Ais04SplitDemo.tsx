import AisSteps, { type Step } from './AisSteps.tsx';

const STEPS: Step[] = [
  { title: ['Reject orders that cannot be paid', 'Từ chối lệnh không đủ tiền trả'], out: ['Check: a buy order that is 1 VND short gets 422', 'Kiểm tra: lệnh mua thiếu 1 đồng nhận mã 422'], note: ['Useful alone. Two open orders can still share the same money, and that is written in the ticket.', 'Tự nó đã có ích. Hai lệnh đang mở vẫn có thể dùng chung một khoản tiền, và ticket có ghi rõ điều đó.'] },
  { title: ['Hold money for open orders', 'Giữ tiền cho lệnh đang mở'], out: ['Check: of 50 buys sent at once, exactly one is accepted', 'Kiểm tra: gửi 50 lệnh mua cùng lúc, chỉ đúng một lệnh được nhận'], note: ['The riskiest part, because of simultaneous requests. It comes early.', 'Phần rủi ro nhất, vì có nhiều request cùng lúc. Nên làm sớm.'] },
  { title: ['Give it back on cancel', 'Trả lại tiền khi hủy'], out: ['Check: buy, cancel, and the cash is back to the start. Cancel twice changes nothing.', 'Kiểm tra: mua rồi hủy, tiền về như ban đầu. Hủy hai lần không thay đổi gì thêm.'], note: ['In our session, parts 2 and 3 were done together: without part 3, cancelled orders would lock money forever.', 'Trong phiên của ta, phần 2 và 3 được làm chung: thiếu phần 3 thì lệnh đã hủy sẽ giữ tiền mãi mãi.'] },
  { title: ['Partial fills', 'Khớp một phần'], out: ['Check: 60 of 100 shares filled, then cancel. Only the money for 40 comes back.', 'Kiểm tra: khớp 60 trên 100 cổ phiếu rồi hủy. Chỉ trả lại tiền của 40.'], note: ['A new rule that needs a decision: how is the fee divided?', 'Có quy tắc mới cần quyết: phí được chia ra sao?'] },
  { title: ['Expiry at the end of the day', 'Hết hạn vào cuối ngày'], out: ['Check: an open order is closed and its money is available again', 'Kiểm tra: lệnh đang mở bị đóng, tiền dùng lại được'], note: ['It reuses the cancel from part 3, which already has its tests.', 'Phần này dùng lại việc hủy ở phần 3, vốn đã có test.'] },
];

export default function Ais04SplitDemo() { return <AisSteps steps={STEPS} />; }
