import { useState } from 'react';
import { trace, type Skip } from '../../utils/dsa-backtracking-demos.ts';
import { Stepper } from './Dsp16Stepper.tsx';
import { Choice } from './FeText.tsx';

export default function Dsp16SkipDemo() {
  const [skip, setSkip] = useState<Skip>('start');
  return (
    <div className="fek">
      <p className="dsp16-input"><code>prices = [20, 20, 30, 50], target = 70</code></p>
      <Choice label="skip" value={skip} onChange={setSkip} options={[
        { value: 'none', en: 'no rule', vi: 'không luật' },
        { value: 'start', en: 'i > start', vi: 'i > start' },
        { value: 'zero', en: 'i > 0', vi: 'i > 0' },
      ]} />
      <Stepper key={skip} sum trace={trace({ items: [20, 20, 30, 50], mode: 'sum', target: 70, prune: true, skip })} />
    </div>
  );
}
