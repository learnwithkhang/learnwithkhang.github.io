import { useState } from 'react';
import { softmax, trainStep } from '../../utils/ai-swe-llm-demos.ts';
import { Bars, Btn } from './Ais01Bars.tsx';
import { T } from './FeText.tsx';

const WORDS = { en: ['Paris', 'banana', 'Hanoi', 'Tokyo'], vi: ['Paris', 'quả chuối', 'Hà Nội', 'Tokyo'] };
const START = [0.4, 0.1, -0.3, 0.2];
const RIGHT = 2;

export default function Ais01TrainDemo({ lang }: { lang: 'en' | 'vi' }) {
  const [scores, setScores] = useState(START);
  const [steps, setSteps] = useState(0);
  const p = softmax(scores);
  const train = (n: number) => {
    let s = scores;
    for (let i = 0; i < n; i++) s = trainStep(s, RIGHT);
    setScores(s);
    setSteps(steps + n);
  };
  const reset = () => { setScores(START); setSteps(0); };
  const top = p.indexOf(Math.max(...p));
  return (
    <div className="fek">
      <div className="ais-text"><T en="The capital of Vietnam is" vi="Thủ đô của Việt Nam là" /> <span className="gap" /></div>
      <Bars bars={WORDS[lang].map((name, i) => ({ name, p: p[i], right: i === RIGHT }))} />
      <div className="fek-row">
        <Btn en="Train once" vi="Huấn luyện 1 lần" onClick={() => train(1)} disabled={steps >= 60} />
        <Btn en="Train 10 times" vi="Huấn luyện 10 lần" onClick={() => train(10)} disabled={steps >= 60} />
        <Btn en="Start again" vi="Làm lại" onClick={reset} />
      </div>
      <div className="fek-card">
        <b><T en={`Parameters after ${steps} steps`} vi={`Tham số sau ${steps} lần`} /></b>
        <pre>{scores.map((s) => s.toFixed(2)).join('   ')}</pre>
      </div>
      <p className={top === RIGHT ? 'fek-note good' : 'fek-note'} aria-live="polite">
        {top === RIGHT
          ? <T en="The right answer is now on top. Nobody typed the fact in; four numbers were nudged until the prediction fitted the text." vi="Đáp án đúng đã lên đầu. Không ai gõ sẵn kiến thức này vào; chỉ có bốn con số được chỉnh dần cho tới khi dự đoán khớp với văn bản." />
          : <T en="The starting numbers are arbitrary, so the first guess is wrong. Train and watch both the bars and the parameters." vi="Các số ban đầu là tùy ý nên lần đoán đầu bị sai. Hãy huấn luyện và để ý cả các thanh lẫn các tham số." />}
      </p>
    </div>
  );
}
