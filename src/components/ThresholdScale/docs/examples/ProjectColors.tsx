import type { CSSProperties } from 'react';
import { CONFIDENCE_BANDS, ThresholdScale } from '@/components/ThresholdScale';

const PROJECT_COLORS = {
  '--threshold-scale-danger': 'var(--mantine-color-red-6)',
  '--threshold-scale-warning': 'var(--mantine-color-yellow-6)',
  '--threshold-scale-success': 'var(--mantine-color-green-6)',
  '--threshold-scale-track': 'var(--mantine-color-gray-2)',
  '--threshold-scale-marker': 'var(--mantine-color-text)',
  '--threshold-scale-surface': 'var(--mantine-color-body)',
  '--threshold-scale-text': 'var(--mantine-color-gray-7)',
  '--threshold-scale-text-active': 'var(--mantine-color-text)',
} as CSSProperties;

export default function ProjectColors() {
  return (
    <div style={{ ...PROJECT_COLORS, maxWidth: 320 }}>
      <ThresholdScale
        aria-label="Độ tin cậy tổng thể"
        value={65}
        bands={CONFIDENCE_BANDS}
      />
    </div>
  );
}
