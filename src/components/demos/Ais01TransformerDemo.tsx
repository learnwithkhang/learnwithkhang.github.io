import { useState } from 'react';
import { Btn } from './Ais01Bars.tsx';
import { T } from './FeText.tsx';
import '../../styles/ai-swe.css';

interface Stage { en: string; vi: string; stateEn: string; stateVi: string; whyEn: string; whyVi: string }
const STAGES: Stage[] = [
  { en: '1. Token to numbers', vi: '1. Token thành số', stateEn: '“it” = some pronoun', stateVi: '“nó” = một đại từ nào đó', whyEn: 'The starting list is the same in every sentence. It knows the word, not this sentence.', whyVi: 'Danh sách số ban đầu giống nhau ở mọi câu. Nó cho biết đây là từ gì, chưa biết gì về câu này.' },
  { en: '2. Add the position', vi: '2. Thêm vị trí', stateEn: '“it” = a pronoun, at the end of the text', stateVi: '“nó” = một đại từ, nằm cuối văn bản', whyEn: 'Without positions, “An pays Bình” and “Bình pays An” would hold the same set of words.', whyVi: 'Không có vị trí thì “An trả Bình” và “Bình trả An” chỉ là cùng một nhóm từ.' },
  { en: '3. Attention', vi: '3. Attention', stateEn: '“it” = the order', stateVi: '“nó” = cái lệnh', whyEn: 'It collects information from earlier tokens. This is the only step where tokens exchange anything.', whyVi: 'Lấy thông tin từ các token phía trước. Chỉ ở bước này các token mới trao đổi với nhau.' },
  { en: '4. Feed-forward', vi: '4. Feed-forward', stateEn: '“it” = an order, something with a status', stateVi: '“nó” = một lệnh, thứ có trạng thái', whyEn: 'Each token is processed alone, using what it has just collected.', whyVi: 'Mỗi token được xử lý riêng, dựa trên những gì vừa lấy về.' },
  { en: '5. Repeat in the next blocks', vi: '5. Lặp lại ở các khối sau', stateEn: '“it” = An’s order for 100 FPT, now cancelled', stateVi: '“nó” = lệnh mua 100 FPT của An, đã bị hủy', whyEn: 'Later blocks start from richer meanings, so they can combine more.', whyVi: 'Khối sau bắt đầu từ nghĩa đã đầy đủ hơn, nên ghép được nhiều thứ hơn.' },
  { en: '6. Score the next token', vi: '6. Chấm điểm token tiếp theo', stateEn: 'next: “.” high, “because” medium, “banana” near zero', stateVi: 'tiếp theo: “.” cao, “vì” vừa, “quả chuối” gần bằng 0', whyEn: 'The list of the last token is turned into one score per token in the vocabulary, then into probabilities.', whyVi: 'Danh sách số của token cuối được đổi thành điểm cho từng token trong bộ từ vựng, rồi thành xác suất.' },
];

export default function Ais01TransformerDemo() {
  const [at, setAt] = useState(0);
  const s = STAGES[at];
  return (
    <div className="fek">
      <div className="ais-text"><T en="An placed an order for 100 FPT shares. Later An cancelled" vi="An đặt lệnh mua 100 cổ phiếu FPT. Sau đó An hủy" /> <span className="new"><T en="it" vi="nó" /></span></div>
      <div className="fek-cols two">
        <div className="ais-stages">
          {STAGES.map((x, i) => <button key={x.en} type="button" className={i === at ? 'ais-stage on' : 'ais-stage'} aria-pressed={i === at} onClick={() => setAt(i)}><T en={x.en} vi={x.vi} /></button>)}
        </div>
        <div className="fek-card good" aria-live="polite">
          <b><T en="What the numbers hold now" vi="Lúc này các con số mang nghĩa gì" /></b>
          <p><strong><T en={s.stateEn} vi={s.stateVi} /></strong></p>
          <p><T en={s.whyEn} vi={s.whyVi} /></p>
        </div>
      </div>
      <div className="fek-row">
        <Btn en="Back" vi="Lùi" disabled={at === 0} onClick={() => setAt(at - 1)} />
        <Btn en="Next step" vi="Bước tiếp" disabled={at === STAGES.length - 1} onClick={() => setAt(at + 1)} />
      </div>
      <p className="fek-note"><T en="The meanings are put into words to make them readable. Inside the model they are only lists of numbers, and the split between steps is not this clean." vi="Nghĩa được viết thành lời cho dễ đọc. Bên trong model chỉ có các danh sách số, và ranh giới giữa các bước không rõ ràng như vậy." /></p>
    </div>
  );
}
