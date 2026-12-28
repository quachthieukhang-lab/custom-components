import { useState } from 'react';
import { CONFIDENCE_BANDS, ThresholdScale } from '@/components/ThresholdScale';

export default function Basic() {
  const [value, setValue] = useState(86.7);

  return (
    <div style={{ display: 'grid', gap: 24, maxWidth: 320 }}>
      <ThresholdScale
        aria-label="Độ tin cậy tổng thể"
        value={value}
        bands={CONFIDENCE_BANDS}
      />
      <input
        type="range"
        aria-label="Giá trị"
        min={0}
        max={100}
        step={0.1}
        value={value}
        onChange={(event) => setValue(event.target.valueAsNumber)}
        style={{ width: '100%', margin: 0, accentColor: '#00844a' }}
      />
    </div>
  );
}
