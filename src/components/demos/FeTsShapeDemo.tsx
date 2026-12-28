import { useState } from 'react';
import { checkShape, shapeSource, type How, type Price } from '../../utils/fe-typescript-demos.ts';
import { Choice, T } from './FeText.tsx';
import '../../styles/fets.css';

export default function FeTsShapeDemo() {
  const [price, setPrice] = useState<Price>('number');
  const [extra, setExtra] = useState<'yes' | 'no'>('yes');
  const [how, setHow] = useState<How>('variable');
  const object = shapeSource(price, extra === 'yes');
  const verdict = checkShape(price, extra === 'yes', how);
  const code = how === 'literal' ? `const item: Product = ${object};` : `const mug = ${object};\nconst item: Product = mug;`;
  return (
    <div className="fek">
      <Choice label="price" value={price} onChange={setPrice} options={[{ value: 'number', en: '90', vi: '90' }, { value: 'string', en: "'90'", vi: "'90'" }, { value: 'missing', en: 'Left out', vi: 'Bỏ đi' }]} />
      <Choice label="stock: 3" value={extra} onChange={setExtra} options={[{ value: 'yes', en: 'Added', vi: 'Có thêm' }, { value: 'no', en: 'Not there', vi: 'Không có' }]} />
      <Choice label="object" value={how} onChange={setHow} options={[{ value: 'literal', en: 'Written in place', vi: 'Viết thẳng tại chỗ' }, { value: 'variable', en: 'From a variable', vi: 'Qua một biến' }]} />
      <div className="fek-cols two">
        <div className="fek-card">
          <b><T en="The code" vi="Đoạn code" /></b>
          <pre>{`type Product = { name: string; price: number };\n\n${code}`}</pre>
        </div>
        <div className={verdict ? 'fek-card bad' : 'fek-card good'} aria-live="polite">
          <b><T en="What the compiler says" vi="Compiler nói gì" /></b>
          {verdict ? <p className="fekts-mono">{verdict.code}: {verdict.message}</p> : <p><T en="Accepted" vi="Chấp nhận" /></p>}
        </div>
      </div>
      <p className="fek-note">
        {!verdict && extra === 'yes' && <T en="stock is extra, yet the object has all that Product asks for. Switch to Written in place." vi="stock là phần thừa, nhưng object vẫn có đủ những gì Product đòi. Thử chuyển sang Viết thẳng tại chỗ." />}
        {!verdict && extra === 'no' && <T en="The object has exactly the two properties. No name Product appears on it, and none is needed." vi="Object có đúng hai property. Trên nó không hề ghi tên Product, mà cũng không cần." />}
        {verdict?.code === 'TS2353' && <T en="A literal written right here can only be meant as a Product, so an unknown name is treated as a typo." vi="Literal viết ngay tại đây thì chỉ có thể là để làm Product, nên tên lạ bị coi là gõ nhầm." />}
        {verdict && verdict.code !== 'TS2353' && <T en="A missing or wrong property is an error however the object arrives." vi="Thiếu property hoặc sai kiểu thì object đến bằng đường nào cũng là lỗi." />}
      </p>
    </div>
  );
}
