import { useState } from 'react';
import { trace } from '../../utils/dsa-backtracking-demos.ts';
import { Stepper } from './Dsp16Stepper.tsx';
import { Choice } from './FeText.tsx';

export default function Dsp16PruneDemo() {
  const [target, setTarget] = useState<'70' | '30'>('70');
  const [rule, setRule] = useState<'off' | 'on'>('on');
  return (
    <div className="fek">
      <p className="dsp16-input"><code>prices = [10, 20, 50, 60]</code></p>
      <Choice label="target" value={target} onChange={setTarget} options={[
        { value: '70', en: '70', vi: '70' },
        { value: '30', en: '30', vi: '30' },
      ]} />
      <Choice label="pruning" value={rule} onChange={setRule} options={[
        { value: 'on', en: 'On', vi: 'Bật' },
        { value: 'off', en: 'Off', vi: 'Tắt' },
      ]} />
      <Stepper key={target + rule} sum trace={trace({ items: [10, 20, 50, 60], mode: 'sum', target: Number(target), prune: rule === 'on' })} />
    </div>
  );
}
