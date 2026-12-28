import { useState } from 'react';
import type { Pair } from './AisPick.tsx';
import { T } from './FeText.tsx';
import { failing, type CaseId, type Version } from '../../utils/ai-swe-almost.ts';
import '../../styles/ai-swe.css';

const CODE: { id: Version; code: string }[] = [
  { id: 'noFee', code: 'return cash >= qty*price' },
  { id: 'strict', code: 'value := qty * price\nreturn cash > value+Fee(value)' },
  { id: 'floor', code: 'value := qty * price\nreturn cash >= value+value*15/10000' },
  { id: 'plain', code: 'value := qty * price\nreturn cash >= value+Fee(value)' },
  { id: 'good', code: 'if price > cash/qty { return false }\nvalue := qty * price\nreturn cash >= value+Fee(value)' },
];
const NAMES: { id: CaseId; name: Pair }[] = [
  { id: 'plenty', name: ['Plenty of cash', 'Dư tiền'] },
  { id: 'little', name: ['Far too little cash', 'Thiếu rất nhiều'] },
  { id: 'exact', name: ['Exact amount', 'Vừa đủ tiền'] },
  { id: 'noFee', name: ['Covers the value, not the fee', 'Đủ giá trị lệnh, thiếu phí'] },
  { id: 'rounds', name: ['The fee has to be rounded up', 'Phí phải làm tròn lên'] },
  { id: 'huge', name: ['A price so large that it overflows', 'Giá lớn tới mức tràn số'] },
];

export default function Ais06AlmostDemo() {
  const [at, setAt] = useState(0);
  const [on, setOn] = useState<CaseId[]>(['plenty', 'little']);
  const bad = failing(CODE[at].id), caught = bad.filter((c) => on.includes(c));
  return (
    <div className="fek">
      <div className="fek-row">
        {CODE.map((c, i) => <button key={c.id} type="button" className={i === at ? 'sd-btn is-on' : 'sd-btn'} aria-pressed={i === at} onClick={() => setAt(i)}><T en={`Version ${i + 1}`} vi={`Bản ${i + 1}`} /></button>)}
      </div>
      <pre className="ais-pre">{CODE[at].code}</pre>
      <div className="ais-checks">
        {NAMES.map((n) => {
          const used = on.includes(n.id), failed = bad.includes(n.id);
          return (
            <label key={n.id} className="ais-check">
              <input type="checkbox" checked={used} onChange={() => setOn(used ? on.filter((x) => x !== n.id) : [...on, n.id])} />
              <T en={n.name[0]} vi={n.name[1]} />
              <small>{!used ? '' : failed ? 'FAIL' : 'ok'}</small>
            </label>
          );
        })}
      </div>
      <p className={!on.length ? 'fek-note' : bad.length ? 'fek-note bad' : 'fek-note good'} aria-live="polite">
        {!on.length
          ? <T en="No test is switched on, so nothing was checked." vi="Chưa bật test nào, nên chưa có gì được kiểm tra." />
          : caught.length
          ? <T en={`Found: ${caught.length} of the tests you switched on fail.`} vi={`Phát hiện: ${caught.length} test bạn bật đang bị lỗi.`} />
          : bad.length
            ? <T en="All your tests are green, and this version still has a bug. Switch on more cases." vi="Mọi test bạn bật đều xanh, mà bản này vẫn có bug. Hãy bật thêm trường hợp." />
            : <T en="This version passes all six cases." vi="Bản này qua được cả sáu trường hợp." />}
      </p>
    </div>
  );
}
