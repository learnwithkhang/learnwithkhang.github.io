import { useState } from 'react';
import type { Pair } from './AisPick.tsx';
import { T } from './FeText.tsx';
import { speakingSeconds } from '../../utils/ai-swe-speech.ts';
import '../../styles/ai-swe.css';

// Calm speaking pace in words per minute, used only for a rough estimate.
const PACE = { en: 130, vi: 180 };
const FIELDS: { name: Pair; hint: Pair }[] = [
  { name: ['Situation', 'Bối cảnh'], hint: ['Which task, and why did it matter?', 'Việc gì, và vì sao nó quan trọng?'] },
  { name: ['How', 'Cách làm'], hint: ['What did you give to AI, what did you decide?', 'Bạn giao gì cho AI, bạn quyết định gì?'] },
  { name: ['Check', 'Kiểm tra'], hint: ['What was wrong, and how did you notice?', 'Có gì sai, và bạn phát hiện bằng cách nào?'] },
  { name: ['Result', 'Kết quả'], hint: ['What was finished? Only numbers you measured.', 'Đã xong được gì? Chỉ nêu con số bạn đã đo.'] },
  { name: ['Limit', 'Giới hạn'], hint: ['What did you not hand over?', 'Bạn không giao cho nó việc gì?'] },
];

export default function Ais08BuildDemo() {
  const [texts, setTexts] = useState<string[]>(FIELDS.map(() => ''));
  const all = texts.join(' ');
  const empty = FIELDS.filter((_, i) => !texts[i].trim());
  const verdict = (s: number): Pair => s === 0 ? ['Start with the check. It is the hardest part.', 'Hãy bắt đầu từ phần kiểm tra. Đó là phần khó nhất.']
    : empty.length ? [`Still empty: ${empty.map((f) => f.name[0]).join(', ')}.`, `Còn trống: ${empty.map((f) => f.name[1]).join(', ')}.`]
    : s > 120 ? ['Longer than two minutes. Shorten the situation first.', 'Dài hơn hai phút. Hãy cắt phần bối cảnh trước.']
    : s < 45 ? ['Short. Add a detail to the check.', 'Hơi ngắn. Thêm một chi tiết vào phần kiểm tra.']
    : ['A good length. Now say it aloud, without reading.', 'Độ dài tốt. Giờ hãy nói thành tiếng, đừng nhìn vào bài.'];
  const en = speakingSeconds(all, PACE.en), vi = speakingSeconds(all, PACE.vi);
  return (
    <div className="fek">
      {FIELDS.map((f, i) => (
        <label key={f.name[0]} className="ais-field">
          <b><T en={f.name[0]} vi={f.name[1]} /></b> <span><T en={f.hint[0]} vi={f.hint[1]} /></span>
          <textarea rows={2} value={texts[i]} onChange={(e) => setTexts(texts.map((x, k) => (k === i ? e.target.value : x)))} />
        </label>
      ))}
      <p className="fek-note" aria-live="polite">
        <T en={`About ${en} seconds when spoken. ${verdict(en)[0]}`} vi={`Nói ra mất khoảng ${vi} giây. ${verdict(vi)[1]}`} />
      </p>
    </div>
  );
}
