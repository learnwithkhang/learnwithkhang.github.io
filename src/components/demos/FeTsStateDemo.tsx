import { useState } from 'react';
import { statusFor, type Flags } from '../../utils/fe-typescript-demos.ts';
import { Choice, T } from './FeText.tsx';
import '../../styles/fets.css';

const YES_NO = [{ value: 'no' as const, en: 'No', vi: 'Không' }, { value: 'yes' as const, en: 'Yes', vi: 'Có' }];
const MEMBER = {
  idle: "{ status: 'idle' }",
  loading: "{ status: 'loading' }",
  success: "{ status: 'success', data }",
  error: "{ status: 'error', message }",
};

export default function FeTsStateDemo() {
  const [flags, setFlags] = useState<Flags>({ loading: true, data: false, error: false });
  const status = statusFor(flags);
  const fields = [`loading: ${flags.loading}`, flags.data ? 'data: [mug]' : '', flags.error ? "error: 'Offline'" : ''].filter(Boolean);
  return (
    <div className="fek">
      {(['loading', 'data', 'error'] as const).map((key) => (
        <Choice key={key} label={key} value={flags[key] ? 'yes' : 'no'} onChange={(v) => setFlags({ ...flags, [key]: v === 'yes' })} options={YES_NO} />
      ))}
      <div className="fek-cols two">
        <div className="fek-card">
          <b><T en="Separate fields" vi="Các field rời" /></b>
          <p className="fekts-mono">{`{ ${fields.join(', ')} }`}</p>
          <p><T en="Accepted" vi="Chấp nhận" /></p>
        </div>
        <div className={status ? 'fek-card good' : 'fek-card bad'} aria-live="polite">
          <b><T en="One union" vi="Một union" /></b>
          {status
            ? <p className="fekts-mono">{MEMBER[status]}</p>
            : <p><T en="No member holds these together, so it cannot be written." vi="Không thành viên nào chứa được mấy thứ này cùng lúc, nên không viết ra được." /></p>}
        </div>
      </div>
      <p className="fek-note">
        {status
          ? <T en="This is one of the four real situations. Turn a second fact on." vi="Đây là một trong bốn tình huống có thật. Thử bật thêm một thứ nữa." />
          : <T en="With separate fields the compiler lets this through, and the screen has to guess which one to believe." vi="Để field rời thì compiler cho qua, còn màn hình phải tự đoán nên tin cái nào." />}
      </p>
    </div>
  );
}
