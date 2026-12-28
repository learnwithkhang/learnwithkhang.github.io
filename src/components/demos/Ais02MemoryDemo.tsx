import { useState } from 'react';
import { Choice, T } from './FeText.tsx';
import '../../styles/ai-swe.css';

export default function Ais02MemoryDemo() {
  const [history, setHistory] = useState<'yes' | 'no'>('yes');
  const yes = history === 'yes';
  return (
    <div className="fek">
      <Choice label="history" value={history} onChange={setHistory} options={[{ value: 'yes', en: 'Sent again', vi: 'Có gửi lại' }, { value: 'no', en: 'Not sent', vi: 'Không gửi lại' }]} />
      <div className="fek-cols two">
        <div className="fek-card">
          <b><T en="What call 2 contains" vi="Lần gọi 2 chứa gì" /></b>
          {yes && <>
            <div className="ais-msg"><T en="You: Our fee is 0.15%." vi="Bạn: Phí của bên mình là 0,15%." /></div>
            <div className="ais-msg"><T en="Model: Understood." vi="Model: Đã rõ." /></div>
          </>}
          <div className="ais-msg"><strong><T en="You: Write the fee function." vi="Bạn: Viết hàm tính phí đi." /></strong></div>
        </div>
        <div className={yes ? 'fek-card good' : 'fek-card bad'}>
          <b><T en="What the model writes" vi="Model viết gì" /></b>
          <pre>{yes ? 'const feeRate = 15 // 0.15%' : 'const feeRate = 25 // 0.25%'}</pre>
        </div>
      </div>
      <p className={yes ? 'fek-note good' : 'fek-note bad'} aria-live="polite">
        {yes
          ? <T en="The fee is in the text of this call, so attention can reach it. Nothing was remembered." vi="Mức phí nằm ngay trong văn bản của lần gọi này nên attention tìm thấy. Model không hề nhớ gì cả." />
          : <T en="The same model, one second later, knows nothing about 0.15%. It writes a rate that sounds usual." vi="Vẫn model đó, chỉ một giây sau, không biết gì về 0,15%. Nó viết đại một mức nghe quen quen." />}
      </p>
    </div>
  );
}
