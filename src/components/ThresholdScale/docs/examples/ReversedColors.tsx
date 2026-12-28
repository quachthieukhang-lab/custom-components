import {
  ThresholdScale,
  type ThresholdBand,
} from '@/components/ThresholdScale';

const STORAGE_BANDS: ThresholdBand[] = [
  {
    label: 'Còn nhiều',
    from: 0,
    color: 'var(--threshold-scale-success, #00a63e)',
  },
  {
    label: 'Sắp đầy',
    from: 60,
    color: 'var(--threshold-scale-warning, #d08700)',
  },
  {
    label: 'Gần hết',
    from: 85,
    color: 'var(--threshold-scale-danger, #e7000b)',
  },
];

export default function ReversedColors() {
  return (
    <ThresholdScale
      aria-label="Dung lượng đã dùng"
      value={91}
      bands={STORAGE_BANDS}
      style={{ maxWidth: 320 }}
    />
  );
}
