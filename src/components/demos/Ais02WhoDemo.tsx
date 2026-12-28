import { useState } from 'react';
import { T } from './FeText.tsx';
import '../../styles/ai-swe.css';

type Side = 'model' | 'harness';
const ROWS: { en: string; vi: string; side: Side }[] = [
  { en: 'Chooses to read fee.go next', vi: 'Chọn đọc fee.go ở bước tiếp theo', side: 'model' },
  { en: 'Opens fee.go on the disk', vi: 'Mở fee.go trên ổ đĩa', side: 'harness' },
  { en: 'Asks "Allow this command?"', vi: 'Hỏi "Cho phép chạy lệnh này không?"', side: 'harness' },
  { en: 'Concludes that the fee was forgotten', vi: 'Kết luận rằng phần phí bị quên', side: 'model' },
  { en: 'Sends the earlier conversation again', vi: 'Gửi lại cuộc trò chuyện trước đó', side: 'harness' },
  { en: 'Writes "All tests pass"', vi: 'Viết câu "Mọi test đều qua"', side: 'model' },
];

export default function Ais02WhoDemo() {
  const [picks, setPicks] = useState<(Side | null)[]>(ROWS.map(() => null));
  const done = picks.every(Boolean);
  const right = picks.filter((p, i) => p === ROWS[i].side).length;
  const pick = (i: number, side: Side) => setPicks(picks.map((p, k) => (k === i ? side : p)));
  return (
    <div className="fek">
      {ROWS.map((r, i) => (
        <div key={r.en} className={!picks[i] ? 'ais-who' : picks[i] === r.side ? 'ais-who right' : 'ais-who wrong'}>
          <span><T en={r.en} vi={r.vi} />{picks[i] && <strong role="status">{picks[i] === r.side ? <T en=" Right." vi=" Đúng." /> : <T en=" Not quite." vi=" Chưa đúng." />}</strong>}</span>
          {(['model', 'harness'] as const).map((side) => <button key={side} type="button" className={picks[i] === side ? 'sd-btn is-on' : 'sd-btn'} aria-pressed={picks[i] === side} onClick={() => pick(i, side)}>{side === 'model' ? 'Model' : 'Harness'}</button>)}
        </div>
      ))}
      <p className={done && right === ROWS.length ? 'fek-note good' : 'fek-note'} aria-live="polite">
        {!done
          ? <T en="For each action, choose who does it." vi="Với mỗi việc, hãy chọn bên thực hiện." />
          : right === ROWS.length
            ? <T en="All right. Note the last one: the sentence comes from the model, but the proof is the test output the harness returned." vi="Đúng hết. Để ý dòng cuối: câu đó do model viết, còn bằng chứng là kết quả test do harness trả về." />
            : <T en={`${right} of ${ROWS.length}. Hint: whatever touches your computer is the harness; whatever is a judgement or a sentence is the model.`} vi={`Đúng ${right}/${ROWS.length}. Gợi ý: cái gì đụng tới máy của bạn là harness; cái gì là nhận định hay câu chữ là model.`} />}
      </p>
    </div>
  );
}
