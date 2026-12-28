import { useState } from 'react';
import { Choice, T } from './FeText.tsx';
import '../../styles/ai-swe.css';

type Mode = 'manual' | 'accept' | 'plan' | 'auto';
type Result = 'run' | 'ask' | 'check' | 'hold' | 'deny';
const TEXT: Record<Result, [string, string]> = {
  run: ['Runs', 'Chạy luôn'], ask: ['Asks you', 'Hỏi bạn'], check: ['A second model checks', 'Model thứ hai kiểm tra'], hold: ['Held until you approve', 'Chờ bạn duyệt'], deny: ['Blocked', 'Bị chặn'],
};
const ACTIONS: { cmd: string; by: Record<Mode, Result> }[] = [
  { cmd: 'read handler.go', by: { manual: 'run', accept: 'run', plan: 'run', auto: 'run' } },
  { cmd: 'edit handler.go', by: { manual: 'ask', accept: 'run', plan: 'hold', auto: 'run' } },
  { cmd: 'go test ./...', by: { manual: 'ask', accept: 'ask', plan: 'check', auto: 'check' } },
  { cmd: 'git push', by: { manual: 'ask', accept: 'ask', plan: 'check', auto: 'check' } },
];

export default function Ais03PermDemo() {
  const [mode, setMode] = useState<Mode>('manual');
  const [rule, setRule] = useState<'off' | 'on'>('off');
  return (
    <div className="fek">
      <Choice label="mode" value={mode} onChange={setMode} options={[{ value: 'manual', en: 'Manual', vi: 'Manual' }, { value: 'accept', en: 'Accept edits', vi: 'Accept edits' }, { value: 'plan', en: 'Plan', vi: 'Plan' }, { value: 'auto', en: 'Auto', vi: 'Auto' }]} />
      <Choice label="deny git push" value={rule} onChange={setRule} options={[{ value: 'off', en: 'No rule', vi: 'Không có luật' }, { value: 'on', en: 'Deny rule', vi: 'Có luật deny' }]} />
      {ACTIONS.map((a) => {
        const r: Result = rule === 'on' && a.cmd === 'git push' ? 'deny' : a.by[mode];
        return <div key={a.cmd} className={r === 'deny' ? 'ais-who wrong' : r === 'run' ? 'ais-who right' : 'ais-who'}><code>{a.cmd}</code><strong><T en={TEXT[r][0]} vi={TEXT[r][1]} /></strong></div>;
      })}
      <p className="fek-note" aria-live="polite">
        {rule === 'on'
          ? <T en="Change the mode: the rule still blocks the push. It does not depend on the mode or on what the model wants." vi="Thử đổi chế độ: lệnh push vẫn bị chặn. Luật không phụ thuộc vào chế độ hay vào ý của model." />
          : <T en="Switch the mode and watch what still needs you. Then turn on the deny rule." vi="Đổi chế độ và xem việc nào còn cần tới bạn. Sau đó bật luật deny." />}
        {' '}
        <T en="Checked with the documentation on 28 December 2026. In plan mode, a command can also ask you, depending on your settings." vi="Đối chiếu với tài liệu ngày 28/12/2026. Ở plan mode, lệnh cũng có thể hỏi bạn, tùy cài đặt." />
      </p>
    </div>
  );
}
