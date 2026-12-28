import AisSteps, { type Step } from './AisSteps.tsx';

// Shortened from a real session; the code is in demo/ai-swe/orders.
const STEPS: Step[] = [
  { title: ['Write the tests', 'Viết test'], out: '{"exact cover", 12_018_000, buy, 201}\n{"1 VND short", 12_017_999, buy, 422}\n{"covers value, not fee", 12_000_000, buy, 422}\n{"sell without cash", 0, sell, 201}', note: ['Do these cases match the plan? This is where you catch a misunderstood rule.', 'Các trường hợp này có khớp kế hoạch không? Hiểu sai quy tắc thì phát hiện ở bước này.'] },
  { title: ['Run them before the change', 'Chạy trước khi sửa code'], tone: 'bad', out: '--- FAIL: TestPlaceOrderCash/1_VND_short\n    status = 201, want 422\n--- FAIL: TestPlaceOrderCash/covers_value,_not_fee\n    status = 201, want 422', note: ['They fail for the right reason: the order was accepted although the cash is too low.', 'Test lỗi đúng lý do: thiếu tiền mà lệnh vẫn được nhận.'] },
  { title: ['Change the handler', 'Sửa handler'], out: '+ if o.Side == "buy" && (o.Price > cash/o.Qty ||\n+     o.Qty*o.Price+Fee(o.Qty*o.Price) > cash) {\n+   writeError(w, 422, "insufficient cash")\n+   return\n+ }', note: ['Buy orders only, fee included, no other file touched.', 'Chỉ áp dụng cho lệnh mua, có tính phí, không đụng file khác.'] },
  { title: ['Run them again', 'Chạy lại'], tone: 'good', out: '--- PASS: TestPlaceOrderCash/1_VND_short\n--- PASS: TestPlaceOrderCash/covers_value,_not_fee\n--- PASS: TestPlaceOrder/valid_buy', note: ['The new tests pass and the old ones still do. Look at the output, not only at the word "done".', 'Test mới đã qua và test cũ vẫn qua. Hãy nhìn vào kết quả, đừng chỉ đọc chữ "xong".'] },
  { title: ['Report', 'Báo cáo'], out: 'As agreed, there\'s no reservation, so each\norder is checked against the full balance.\nNothing is committed.', note: ['It repeats the known gap and leaves the commit to you. Now read the diff.', 'Nó nhắc lại lỗ hổng đã biết và để bạn quyết việc commit. Giờ tới lúc đọc diff.'] },
];

export default function Ais03SessionDemo() {
  return <AisSteps steps={STEPS} label={['You check:', 'Bạn kiểm tra:']} />;
}
