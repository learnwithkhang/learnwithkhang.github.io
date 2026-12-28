import { useState } from 'react';
import { runWithAs, runWithGuard } from '../../utils/fe-typescript-demos.ts';
import { T } from './FeText.tsx';
import '../../styles/fets.css';

const BODIES = [
  { id: 'ok', json: '{"name":"Mug","price":90000}', en: 'Correct', vi: 'Đúng' },
  { id: 'text', json: '{"name":"Mug","price":"90000"}', en: 'Price as text', vi: 'Giá là chuỗi' },
  { id: 'renamed', json: '{"name":"Mug","cost":90000}', en: 'Field renamed', vi: 'Đổi tên field' },
  { id: 'null', json: 'null', en: 'null', vi: 'null' },
];

export default function FeTsGuardDemo() {
  const [json, setJson] = useState(BODIES[1].json);
  const cast = runWithAs(json);
  const guard = runWithGuard(json);
  const wrong = !cast.threw && guard.rejected;
  return (
    <div className="fek">
      <div className="fek-row" role="group" aria-label="body">
        {BODIES.map((b) => (
          <button key={b.id} type="button" className={b.json === json ? 'sd-btn is-on' : 'sd-btn'} aria-pressed={b.json === json} onClick={() => setJson(b.json)}><T en={b.en} vi={b.vi} /></button>
        ))}
      </div>
      <div className="fek-card">
        <b><T en="What the server sends" vi="Server gửi về" /></b>
        <pre>{json}</pre>
      </div>
      <div className="fek-cols two" aria-live="polite">
        <div className={cast.threw || wrong ? 'fek-card bad' : 'fek-card good'}>
          <b><code>body as Product</code></b>
          <pre>{cast.out.join('\n')}</pre>
        </div>
        <div className={guard.rejected ? 'fek-card' : 'fek-card good'}>
          <b><code>if (isProduct(body))</code></b>
          <pre>{guard.out.join('\n')}</pre>
        </div>
      </div>
      <p className="fek-note">
        {cast.threw && <T en="as raised no objection, and the program crashed on a later line." vi="as không phản đối gì, rồi chương trình crash ở một dòng phía sau." />}
        {wrong && <T en="No crash and no warning, only a wrong total. This is the worst case." vi="Không crash, không cảnh báo, chỉ có tổng tiền sai. Đây là trường hợp tệ nhất." />}
        {!guard.rejected && <T en="Good data gives the same result both ways. Pick a broken body." vi="Dữ liệu đúng thì hai bên ra như nhau. Thử chọn dữ liệu hỏng." />}
      </p>
    </div>
  );
}
