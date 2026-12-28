import { CONFIDENCE_BANDS, ThresholdScale } from '@/components/ThresholdScale';

export default function HiddenValue() {
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 320 }}>
      <strong>86,7%</strong>
      <ThresholdScale
        aria-label="Độ tin cậy tổng thể"
        value={86.7}
        bands={CONFIDENCE_BANDS}
        showValue={false}
      />
    </div>
  );
}
