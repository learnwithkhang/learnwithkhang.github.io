import { useState } from 'react';
import { Choice, T } from './FeText.tsx';
import '../../styles/ai-swe.css';

type Key = 'plain' | 'code' | 'viet';
// Cut and numbered by hand; the note under the demo says so.
const SAMPLES: Record<Key, [string, number][]> = {
  plain: [['Buy', 812], [' 100', 1407], [' shares', 5120], [' now', 640]],
  code: [['check', 2041], ['Buy', 812], ['ing', 278], ['Power', 9133], ['(', 7], ['account', 3310], ['ID', 455], [')', 8]],
  viet: [['Ki', 6021], ['ểm', 17404], [' tra', 2290], [' s', 82], ['ức', 15873], [' mua', 11950]],
};

export default function Ais01TokenDemo() {
  const [key, setKey] = useState<Key>('code');
  const tokens = SAMPLES[key];
  const text = tokens.map(([t]) => t).join('');
  return (
    <div className="fek">
      <Choice label="text" value={key} onChange={setKey} options={[{ value: 'plain', en: 'Plain English', vi: 'Câu tiếng Anh' }, { value: 'code', en: 'Code', vi: 'Code' }, { value: 'viet', en: 'Vietnamese', vi: 'Câu tiếng Việt' }]} />
      <div className="ais-text">{text}</div>
      <div className="ais-tokens">
        {tokens.map(([t, id], i) => <span key={i} className="ais-tok">{t.replace(/^ /, '␣')}<small>{id}</small></span>)}
      </div>
      <p className="fek-note" aria-live="polite">
        <T en={`${text.length} characters become ${tokens.length} tokens. The model receives only the row of numbers. ␣ is a space: it belongs to the token after it. The cuts and numbers here are assumed; every model has its own.`}
          vi={`${text.length} ký tự thành ${tokens.length} token. Model chỉ nhận được dãy số bên dưới. ␣ là dấu cách, đi liền với token đứng sau. Cách cắt và các số ở đây là giả định; mỗi model có bộ riêng.`} />
      </p>
    </div>
  );
}
