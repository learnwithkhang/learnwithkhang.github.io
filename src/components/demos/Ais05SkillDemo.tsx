import AisSwitch, { type Panel } from './AisSwitch.tsx';

// Shortened from a session run on 28 December 2026. The bug was planted on purpose.
const PANELS: Panel[] = [
  { tab: ['The planted bug', 'Lỗi được cài vào'], cards: [
    { title: ['store.go, Cancel', 'store.go, Cancel'], code: true, tone: 'bad', body: '- s.cash[o.AccountID] += o.reserved\n+ if o.Side == "buy" {\n+   s.cash[o.AccountID] += o.Qty * o.Price\n+ }' },
  ], note: ['Placing takes the value plus the fee. Cancelling now returns only the value.', 'Đặt lệnh thì trừ giá trị cộng phí. Hủy lệnh giờ chỉ trả lại giá trị.'] },
  { tab: ['What the skill reported', 'Skill báo cáo gì'], cards: [
    { title: ['One line per rule', 'Mỗi quy tắc một dòng'], code: true, body: ['PASS  cash changes only under the lock\nPASS  placing has a test for the cash\nPASS  cancelling has a test (it fails now)\nFAIL  rejecting has no test for the cash\nFAIL  go test: 19,982,000 instead of 20,000,000', 'ĐẠT   tiền chỉ thay đổi khi đang giữ lock\nĐẠT   đặt lệnh có test cho số tiền\nĐẠT   hủy lệnh có test (đang bị lỗi)\nHỎNG  từ chối lệnh chưa có test cho số tiền\nHỎNG  go test: 19.982.000 thay vì 20.000.000'] },
  ], note: ['It named the cause as well: each cancelled order would cost the customer the fee of 18,000 VND.', 'Nó nêu luôn nguyên nhân: mỗi lệnh bị hủy làm khách mất 18.000 đồng tiền phí.'] },
];

export default function Ais05SkillDemo() { return <AisSwitch panels={PANELS} />; }
