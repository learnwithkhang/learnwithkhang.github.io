import { useState } from 'react';
import { draw, nextOptions } from '../../utils/ai-swe-llm-demos.ts';
import { Bars, Btn } from './Ais01Bars.tsx';
import { T } from './FeText.tsx';

const CORPUS = {
  en: ['customers place buy orders .', 'customers place sell orders .', 'customers cancel buy orders .', 'the system checks the balance .', 'the system checks buy orders .', 'the system rejects buy orders .', 'buy orders are filled .', 'sell orders are cancelled .'],
  vi: ['khách đặt lệnh_mua .', 'khách đặt lệnh_bán .', 'khách hủy lệnh_mua .', 'hệ_thống kiểm_tra số_dư .', 'hệ_thống kiểm_tra lệnh_mua .', 'hệ_thống từ_chối lệnh_mua .', 'lệnh_mua đã khớp .', 'lệnh_bán đã hủy .'],
};
const parse = (lines: string[]) => lines.map((l) => l.split(' ').map((w) => w.replaceAll('_', ' ')));
const TOKENS = { en: parse(CORPUS.en), vi: parse(CORPUS.vi) };

export default function Ais01NextDemo({ lang }: { lang: 'en' | 'vi' }) {
  const [text, setText] = useState<string[]>([]);
  const corpus = TOKENS[lang];
  const options = nextOptions(corpus, text);
  const done = options.length === 0;
  const add = (token: string) => setText([...text, token]);
  return (
    <div className="fek">
      <div className="ais-text" aria-live="polite">
        {text.map((t, i) => <span key={i}>{i > 0 && t !== '.' ? ' ' : ''}<span className={i === text.length - 1 ? 'new' : undefined}>{t}</span></span>)}
        {!done && <> <span className="gap" /></>}
      </div>
      {!done && <Bars bars={options.map((o) => ({ name: o.token, p: o.p }))} onPick={add} />}
      <div className="fek-row">
        <Btn en="Take the most likely" vi="Lấy token dễ xảy ra nhất" disabled={done} onClick={() => add(options[0].token)} />
        <Btn en="Draw by probability" vi="Bốc theo xác suất" disabled={done} onClick={() => add(draw(options, Math.random()))} />
        <Btn en="Start again" vi="Làm lại" onClick={() => setText([])} />
      </div>
      <p className={done ? 'fek-note good' : 'fek-note'}>
        {done
          ? <T en={`Finished after ${text.length} rounds. Each round added one token. Start again and pick a different one early on.`} vi={`Xong sau ${text.length} vòng, mỗi vòng thêm một token. Hãy làm lại và thử chọn khác đi ngay từ đầu.`} />
          : <T en="Click a bar to choose the next token yourself, then watch the list change." vi="Bấm vào một thanh để tự chọn token tiếp theo, rồi xem danh sách thay đổi." />}
      </p>
      <details className="ais-more">
        <summary><T en="Where do these numbers come from?" vi="Các con số này ở đâu ra?" /></summary>
        <p><T en="This toy counts what follows what in the eight sentences below, looking back two tokens at most. A real LLM looks back much further and computes the numbers with its parameters, but the writing loop is the same." vi="Bản đồ chơi này đếm xem từ nào đi sau từ nào trong tám câu dưới đây, và chỉ nhìn lại tối đa hai token. LLM thật nhìn lại xa hơn nhiều và tính bằng các tham số, nhưng vòng lặp viết thì giống nhau." /></p>
        <ul>{corpus.map((l) => <li key={l.join()}>{l.join(' ').replace(' .', '.')}</li>)}</ul>
      </details>
    </div>
  );
}
