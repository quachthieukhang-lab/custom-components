import { LightBulb } from '@/components/LightBulb';

export default function Sizes() {
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: 24,
      }}
    >
      <LightBulb size="sm" />
      <LightBulb size="md" />
      <LightBulb size="lg" />
    </div>
  );
}
