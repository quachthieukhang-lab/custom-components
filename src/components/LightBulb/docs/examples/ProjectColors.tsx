import type { CSSProperties } from 'react';
import { LightBulb } from '@/components/LightBulb';

const PROJECT_COLORS = {
  '--light-bulb-outline': 'var(--mantine-color-gray-7)',
  '--light-bulb-glass': 'var(--mantine-color-body)',
  '--light-bulb-glass-on': 'var(--mantine-color-blue-1)',
  '--light-bulb-glow': 'var(--mantine-color-blue-3)',
  '--light-bulb-filament-on': 'var(--mantine-color-blue-6)',
} as CSSProperties;

export default function ProjectColors() {
  return (
    <div style={PROJECT_COLORS}>
      <LightBulb />
    </div>
  );
}
