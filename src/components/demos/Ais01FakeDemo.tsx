import { useState } from 'react';
import { Btn } from './Ais01Bars.tsx';
import { T } from './FeText.tsx';

// Compiled with go1.27.1: only ContainsAll is undefined.
const CALLS = ['strings.EqualFold("FPT", "fpt")', 'strings.CutPrefix("HOSE:FPT", "HOSE:")', 'strings.ContainsAll("FPT", "FP")', 'strings.ContainsAny("FPT", "XP")'];
const FAKE = 2;

export default function Ais01FakeDemo() {
  const [pick, setPick] = useState<number | null>(null);
  const shown = pick !== null;
  return (
    <div className="fek">
      <div className="ais-bars">
        {CALLS.map((c, i) => (
          <button key={c} type="button" disabled={shown} className={shown ? (i === FAKE ? 'ais-pick fake' : 'ais-pick real') : 'ais-pick'} onClick={() => setPick(i)}>
            {c} {shown && (i === FAKE ? '✕' : '✓')}
          </button>
        ))}
      </div>
      {shown && <div className="fek-card bad"><b>go build</b><pre>./main.go:11:22: undefined: strings.ContainsAll</pre></div>}
      <p className={shown ? 'fek-note bad' : 'fek-note'} aria-live="polite">
        {!shown && <T en="Three of these exist in Go's standard library. Click the one that does not." vi="Ba hàm có thật trong thư viện chuẩn của Go. Hãy bấm vào hàm không có thật." />}
        {shown && pick === FAKE && <T en="Right. Its name fits beside ContainsAny, which is exactly why a model could write it. The compiler needs no opinion about names." vi="Đúng rồi. Cái tên này đứng cạnh ContainsAny rất hợp, nên model hoàn toàn có thể viết ra. Trình biên dịch thì không cần xét tên có hợp hay không." />}
        {shown && pick !== FAKE && <T en="That one is real. The missing one is ContainsAll: its name is just as plausible, so reading alone does not reveal it. The compiler does." vi="Hàm đó có thật. Hàm không tồn tại là ContainsAll: tên nghe cũng hợp lý như vậy nên chỉ đọc thì khó thấy. Trình biên dịch thì thấy ngay." />}
      </p>
      {shown && <div className="fek-row"><Btn en="Try again" vi="Thử lại" onClick={() => setPick(null)} /></div>}
    </div>
  );
}
