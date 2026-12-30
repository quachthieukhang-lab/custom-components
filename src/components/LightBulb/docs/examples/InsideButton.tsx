import { LightBulb } from '@/components/LightBulb';

export default function InsideButton() {
  return (
    <button
      type="button"
      style={{
        padding: '8px 24px 8px 16px',
        font: 'inherit',
        cursor: 'pointer',
      }}
    >
      <LightBulb size="sm" /> Xem gợi ý
    </button>
  );
}
