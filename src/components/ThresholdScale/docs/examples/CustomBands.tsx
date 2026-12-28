import {
  ThresholdScale,
  type ThresholdBand,
} from '@/components/ThresholdScale';

const PASS_BANDS: ThresholdBand[] = [
  {
    label: 'Chưa đạt',
    from: 0,
    color: 'var(--threshold-scale-danger, #e7000b)',
  },
  { label: 'Đạt', from: 70, color: 'var(--threshold-scale-success, #00a63e)' },
];

export default function CustomBands() {
  return (
    <ThresholdScale
      aria-label="Kết quả"
      value={75}
      bands={PASS_BANDS}
      style={{ maxWidth: 320 }}
    />
  );
}
