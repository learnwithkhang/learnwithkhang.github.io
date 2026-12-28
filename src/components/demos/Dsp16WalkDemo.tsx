import { useState } from 'react';
import { trace, type Mode } from '../../utils/dsa-backtracking-demos.ts';
import { Stepper } from './Dsp16Stepper.tsx';
import { Choice } from './FeText.tsx';

export default function Dsp16WalkDemo() {
  const [mode, setMode] = useState<Mode>('subsets');
  return (
    <div className="fek">
      <Choice label="A B C" value={mode} onChange={setMode} options={[
        { value: 'subsets', en: 'All subsets', vi: 'Mọi subset' },
        { value: 'orders', en: 'All orders', vi: 'Mọi thứ tự' },
        { value: 'pairs', en: 'Pairs only', vi: 'Chỉ cặp đôi' },
      ]} />
      <Stepper key={mode} trace={trace({ items: ['A', 'B', 'C'], mode })} />
    </div>
  );
}
