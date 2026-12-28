import { useState } from 'react';
import { Btn } from './Ais01Bars.tsx';
import { T } from './FeText.tsx';
import '../../styles/ai-swe.css';

interface Step { phaseEn: string; phaseVi: string; ask: string; out: string; en: string; vi: string; k: number; bad?: boolean }
const GATHER = { phaseEn: 'Gather context', phaseVi: 'Gom thông tin' }, ACT = { phaseEn: 'Act', phaseVi: 'Làm' }, CHECK = { phaseEn: 'Check', phaseVi: 'Kiểm tra' };
// Written for the post; the go test outputs are copied from runs of demo/ai-swe/agent-loop.
const STEPS: Step[] = [
  { ...GATHER, ask: 'search "CanBuy"', out: 'orders/buying_power_test.go\norders/buying_power.go', en: 'It does not know where the code is, so it searches first.', vi: 'Nó chưa biết code nằm ở đâu nên tìm trước.', k: 23 },
  { ...GATHER, ask: 'read orders/buying_power_test.go', out: '{"plenty of cash", 20_000_000, true}\n{"covers value and fee exactly", 12_018_000, true}\n{"covers value but not fee", 12_000_000, false}', en: 'The tests describe the expected behaviour. They are now in the window.', vi: 'Các test cho biết code phải chạy thế nào. Giờ chúng đã nằm trong cửa sổ.', k: 24 },
  { ...ACT, ask: 'edit orders/buying_power.go', out: '+ value := qty * price\n+ return cash >= value', en: 'A plausible first version. The fee is missing.', vi: 'Bản đầu nghe hợp lý. Nhưng thiếu phần phí.', k: 25 },
  { ...CHECK, ask: 'run go vet ./...', out: '(no output)', en: 'The code compiles. That proves the types, not the rule.', vi: 'Code biên dịch được. Điều đó chỉ chứng minh kiểu dữ liệu, chưa chứng minh quy tắc.', k: 25 },
  { ...CHECK, ask: 'run go test ./...', out: '--- FAIL: TestCanBuy/covers_value_but_not_fee\n    CanBuy(12000000) = true, want false', en: 'Evidence from outside the model. Without this test, it would have stopped here and said "done".', vi: 'Bằng chứng từ bên ngoài model. Nếu không có test này, nó đã dừng ở đây và báo "xong".', k: 26, bad: true },
  { ...GATHER, ask: 'read orders/fee.go', out: 'func Fee(value int64) int64 {\n    return (value*feeRate + 9999) / 10000\n}', en: 'The failure changes the next step: it goes looking for the fee.', vi: 'Lỗi làm đổi bước tiếp theo: nó đi tìm phần tính phí.', k: 27 },
  { ...ACT, ask: 'edit orders/buying_power.go', out: '- return cash >= value\n+ return cash >= value+Fee(value)', en: 'It uses the existing function, because it has now seen it.', vi: 'Nó dùng lại hàm có sẵn, vì giờ đã nhìn thấy hàm đó.', k: 28 },
  { ...CHECK, ask: 'run go test ./...', out: 'ok  	example.com/orders	0.490s', en: 'All tests pass. It asks for no more tools and writes its answer. Now it is your turn to read the diff.', vi: 'Mọi test đều qua. Nó không yêu cầu tool nữa mà viết câu trả lời. Giờ tới lượt bạn đọc diff.', k: 28 },
];

export default function Ais02LoopDemo() {
  const [at, setAt] = useState(0);
  const s = STEPS[at];
  return (
    <div className="fek">
      <div className="ais-steps">
        {STEPS.map((x, i) => <button key={i} type="button" className={i === at ? 'ais-dot on' : i < at ? 'ais-dot done' : 'ais-dot'} aria-pressed={i === at} onClick={() => setAt(i)}>{i + 1}<span className="sr-only"><T en={`. ${x.phaseEn}`} vi={`. ${x.phaseVi}`} /></span></button>)}
      </div>
      <strong><T en={s.phaseEn} vi={s.phaseVi} /></strong>
      <div className="fek-cols two">
        <div className="fek-card"><b><T en="The model asks" vi="Model yêu cầu" /></b><pre>{s.ask}</pre></div>
        <div className={s.bad ? 'fek-card bad' : at === STEPS.length - 1 ? 'fek-card good' : 'fek-card'}><b><T en="The program returns" vi="Chương trình trả về" /></b><pre>{s.out}</pre></div>
      </div>
      <p className={s.bad ? 'fek-note bad' : 'fek-note'} aria-live="polite"><T en={s.en} vi={s.vi} /></p>
      <div className="ais-window"><span style={{ width: `${s.k}%` }} /></div>
      <small><T en={`Context window after this step: about ${s.k}k of 100k tokens (assumed). Every result stays in it.`} vi={`Context window sau bước này: khoảng ${s.k}k trên 100k token (giả định). Kết quả nào cũng nằm lại trong đó.`} /></small>
      <div className="fek-row">
        <Btn en="Back" vi="Lùi" disabled={at === 0} onClick={() => setAt(at - 1)} />
        <Btn en="Next step" vi="Bước tiếp" disabled={at === STEPS.length - 1} onClick={() => setAt(at + 1)} />
      </div>
    </div>
  );
}
