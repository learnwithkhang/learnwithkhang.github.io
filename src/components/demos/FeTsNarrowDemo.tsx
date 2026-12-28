import { useState } from 'react';
import { CHECK_CODE, narrow, reaches, typeText, type Check } from '../../utils/fe-typescript-demos.ts';
import { Choice, T } from './FeText.tsx';
import '../../styles/fets.css';

const CHECKS = (Object.keys(CHECK_CODE) as Check[]).map((c) => ({ value: c, en: CHECK_CODE[c], vi: CHECK_CODE[c] }));
const VALUES = { mug: 'mug', empty: '', zero: 0, five: 5, nothing: null } as const;
type ValueId = keyof typeof VALUES;
const VALUE_OPTIONS = [['mug', "'mug'"], ['empty', "''"], ['zero', '0'], ['five', '5'], ['nothing', 'null']].map(([value, text]) => ({ value: value as ValueId, en: text, vi: text }));

export default function FeTsNarrowDemo() {
  const [first, setFirst] = useState<Check>('null');
  const [second, setSecond] = useState<Check>('string');
  const [value, setValue] = useState<ValueId>('mug');
  const t = narrow(first, second);
  const at = reaches(VALUES[value], first, second);
  const rows = [
    { code: 'function show(v: string | number | null) {' },
    { code: `  if (${CHECK_CODE[first]}) {` },
    { code: '    return v;', type: typeText(t.inside1), on: at === 1 },
    { code: '  }' },
    { code: '  v;', type: typeText(t.after1) },
    { code: `  if (${CHECK_CODE[second]}) {` },
    { code: '    return v;', type: typeText(t.inside2), on: at === 2 },
    { code: '  }' },
    { code: '  return v;', type: typeText(t.after2), on: at === 3 },
    { code: '}' },
  ];
  const falsy = first === 'falsy' || second === 'falsy';
  const dead = !t.inside1.length || !t.inside2.length;
  return (
    <div className="fek">
      <Choice label="if (1)" value={first} onChange={setFirst} options={CHECKS} />
      <Choice label="if (2)" value={second} onChange={setSecond} options={CHECKS} />
      <Choice label="v =" value={value} onChange={setValue} options={VALUE_OPTIONS} />
      <div className="fek-card">
        <b><T en="On the right: the type the compiler has for v on that line" vi="Bên phải: kiểu mà compiler biết về v ở dòng đó" /></b>
        <ul className="fekts-lines">
          {rows.map((r, i) => (
            <li key={i} className={r.on ? 'on' : undefined}>
              <code>{r.code}</code>
              <span className={r.type === 'never' ? 'fekts-type never' : 'fekts-type'}>{r.type}</span>
            </li>
          ))}
        </ul>
      </div>
      <p className="fek-note" aria-live="polite">
        {dead ? <T en="never: no value can get there, so the compiler knows the line cannot run." vi="never: không giá trị nào tới được đó, nên compiler biết dòng này không bao giờ chạy." />
          : falsy ? <T en="!v is true for '', 0 and null, so it cannot remove string or number from inside its branch. Set v to 0 or '' and see where it goes." vi="!v đúng với '', 0 và null, nên bên trong nhánh đó không bỏ được string hay number. Thử đặt v là 0 hoặc '' xem nó đi đâu." />
          : <T en="The highlighted return is the one this value reaches. Change the checks and watch the types on the right." vi="Dòng return được tô là chỗ giá trị này chạy tới. Đổi phép kiểm tra rồi nhìn kiểu bên phải thay đổi." />}
      </p>
    </div>
  );
}
