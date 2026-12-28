import { useState } from 'react';
import { Slider, Stack } from '@mantine/core';
import { CONFIDENCE_BANDS, ThresholdScale } from '@/components/ThresholdScale';

export default function Basic() {
  const [value, setValue] = useState(86.7);

  return (
    <Stack gap={24} maw={320}>
      <ThresholdScale
        aria-label="Độ tin cậy tổng thể"
        value={value}
        bands={CONFIDENCE_BANDS}
      />
      <Slider
        value={value}
        onChange={setValue}
        step={0.1}
        thumbLabel="Giá trị"
      />
    </Stack>
  );
}
