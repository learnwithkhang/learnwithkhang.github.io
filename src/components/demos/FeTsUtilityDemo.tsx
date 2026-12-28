import { useState } from 'react';
import { KEYS, utility, type Op } from '../../utils/fe-typescript-demos.ts';
import { Choice, T } from './FeText.tsx';
import '../../styles/fets.css';

const OPS = (['Pick', 'Omit', 'Partial', 'Record'] as const).map((o) => ({ value: o, en: o, vi: o }));

export default function FeTsUtilityDemo() {
  const [op, setOp] = useState<Op>('Pick');
  const [keys, setKeys] = useState<string[]>(['name', 'price']);
  const out = utility(op, keys);
  const typo = keys.includes('titel');
  return (
    <div className="fek">
      <Choice label="type" value={op} onChange={setOp} options={OPS} />
      <div className="fek-choice" role="group" aria-label="keys">
        <code>keys</code>
        {KEYS.map((k) => (
          <button key={k} type="button" disabled={op === 'Partial'} className={keys.includes(k) && op !== 'Partial' ? 'sd-btn is-on' : 'sd-btn'} aria-pressed={keys.includes(k)} onClick={() => setKeys(keys.includes(k) ? keys.filter((x) => x !== k) : [...keys, k])}>
            <code>{k}</code>
          </button>
        ))}
      </div>
      <div className={out.error ? 'fek-card bad' : 'fek-card'} aria-live="polite">
        <pre>{`type Product = { id: number; name: string; price: number };\ntype Result = ${out.source};`}</pre>
        <p className="fekts-mono">{out.error ?? `// Result: ${out.result}`}</p>
      </div>
      <p className="fek-note">
        {op === 'Partial' && <T en="Partial takes no keys: it makes every property optional." vi="Partial không nhận key: property nào cũng thành tùy chọn." />}
        {op !== 'Partial' && !typo && <T en="Now add titel, a misspelled key, and compare Pick with Omit." vi="Giờ thêm titel, một key gõ sai, rồi so Pick với Omit." />}
        {op === 'Omit' && typo && <T en="No error: Omit accepts any key, so the typo removes nothing and nobody is told." vi="Không lỗi gì: Omit nhận key nào cũng được, nên gõ sai thì chẳng bỏ được gì mà cũng không ai báo." />}
        {op === 'Pick' && typo && <T en="Pick only takes keys that exist on Product, so the typo is caught." vi="Pick chỉ nhận key có thật trên Product, nên gõ sai là bị bắt." />}
        {op === 'Record' && typo && <T en="Record builds new keys from your list, so it cannot know that titel is a typo." vi="Record dựng key mới theo danh sách của bạn, nên không thể biết titel là gõ nhầm." />}
      </p>
    </div>
  );
}
