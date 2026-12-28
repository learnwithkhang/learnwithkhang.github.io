import { useState } from 'react';
import { Btn } from './Ais01Bars.tsx';
import { Choice, T } from './FeText.tsx';
import '../../styles/ai-swe.css';

const CASH = 20_000_000, COST = 12_018_000;
const Vnd = ({ n }: { n: number }) => <T en={`${n.toLocaleString('en-US')} VND`} vi={`${n.toLocaleString('vi-VN')} VND`} />;

export default function Ais03CashDemo() {
  const [code, setCode] = useState<'before' | 'after'>('before');
  const [open, setOpen] = useState(0);
  const [last, setLast] = useState<'none' | 'ok' | 'no' | 'cancel'>('none');
  const held = open * COST;
  const visible = code === 'after' ? CASH - held : CASH;
  const buy = () => { if (visible >= COST) { setOpen(open + 1); setLast('ok'); } else setLast('no'); };
  const over = held > CASH;
  return (
    <div className="fek">
      <Choice label="code" value={code} onChange={(v) => { setCode(v); setOpen(0); setLast('none'); }} options={[{ value: 'before', en: 'Before the fix', vi: 'Trước khi sửa' }, { value: 'after', en: 'After the fix', vi: 'Sau khi sửa' }]} />
      <div className="fek-cols two">
        <div className="fek-card"><b><T en="Cash the check sees" vi="Số tiền mà bước kiểm tra thấy" /></b><strong><Vnd n={visible} /></strong></div>
        <div className={over ? 'fek-card bad' : 'fek-card'}><b><T en="Needed by open orders" vi="Các lệnh đang mở cần" /></b><strong>{open} × <Vnd n={COST} /> = <Vnd n={held} /></strong></div>
      </div>
      <div className="fek-row">
        <Btn en="Place a buy order" vi="Đặt lệnh mua" disabled={open >= 4} onClick={buy} />
        <Btn en="Cancel one order" vi="Hủy một lệnh" disabled={open === 0} onClick={() => { setOpen(open - 1); setLast('cancel'); }} />
      </div>
      <p className={over ? 'fek-note bad' : last === 'none' ? 'fek-note' : 'fek-note good'} aria-live="polite">
        {over && last === 'cancel'
          ? <T en="Cancelled. The remaining orders still cost more than the customer has." vi="Đã hủy. Các lệnh còn lại vẫn vượt quá số tiền khách có." />
          : over
          ? <T en="Accepted: 201. The orders now cost more than the customer has, because each one was compared with the full amount." vi="Được nhận: 201. Tổng các lệnh giờ lớn hơn số tiền khách có, vì lệnh nào cũng được so với toàn bộ số tiền." />
          : last === 'no'
            ? <T en="Rejected: 422. The first order already holds its money." vi="Bị từ chối: 422. Lệnh đầu đã giữ phần tiền của nó." />
            : last === 'cancel'
              ? code === 'after'
                ? <T en="Cancelled. The held money is available again." vi="Đã hủy. Phần tiền đang giữ dùng lại được." />
                : <T en="Cancelled. The check sees no difference: it never knew about the open orders." vi="Đã hủy. Bước kiểm tra không thấy gì khác: nó vốn không biết có lệnh đang mở." />
              : last === 'ok'
                ? <T en="Accepted: 201. Now place a second one." vi="Được nhận: 201. Giờ đặt thêm lệnh thứ hai." />
                : <T en="Place two buy orders in a row, before and after the fix." vi="Đặt liên tiếp hai lệnh mua, ở bản trước và bản sau khi sửa." />}
      </p>
    </div>
  );
}
