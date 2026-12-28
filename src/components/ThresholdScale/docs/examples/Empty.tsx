import { CONFIDENCE_BANDS, ThresholdScale } from '@/components/ThresholdScale';

export default function Empty() {
  return (
    <ThresholdScale
      aria-label="Độ tin cậy tổng thể"
      value={null}
      bands={CONFIDENCE_BANDS}
      style={{ maxWidth: 320 }}
    />
  );
}
