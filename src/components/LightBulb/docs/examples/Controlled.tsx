import { useState } from 'react';
import { LightBulb } from '@/components/LightBulb';

export default function Controlled() {
  const [isOn, setIsOn] = useState(true);

  return (
    <label style={{ display: 'inline-flex', alignItems: 'center', gap: 16 }}>
      <LightBulb isOn={isOn} />
      <span>
        <input
          type="checkbox"
          checked={isOn}
          onChange={(event) => setIsOn(event.target.checked)}
        />{' '}
        Bật đèn
      </span>
    </label>
  );
}
