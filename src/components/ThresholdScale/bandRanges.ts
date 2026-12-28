import type { MantineColor } from '@mantine/core';

export interface ThresholdBand {
  /** Tên mức, ví dụ "Cao" */
  label: string;
  /** Ngưỡng bắt đầu, tính cả giá trị này */
  from: number;
  /** Màu khi mức đang được chọn: key trong theme hoặc giá trị CSS */
  color: MantineColor;
}

/** Mức đã biết điểm kết thúc và chữ mô tả ngưỡng, sẵn sàng để hiển thị */
export interface BandRange extends ThresholdBand {
  to: number;
  thresholdText: string;
}

const percentFormat = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 1 });

export function formatPercent(value: number): string {
  return `${percentFormat.format(value)}%`;
}

/** Mỗi mức kết thúc tại nơi mức kế tiếp bắt đầu; mức cuối kết thúc ở `max`. */
export function toBandRanges(bands: readonly ThresholdBand[], max: number): BandRange[] {
  return bands.map((band, index) => {
    const to = bands[index + 1]?.from ?? max;
    const isFirst = index === 0;

    return {
      ...band,
      to,
      thresholdText: isFirst ? `Dưới ${formatPercent(to)}` : `Từ ${formatPercent(band.from)}`,
    };
  });
}

/** Mức cao nhất mà `value` đã đạt ngưỡng. */
export function findActiveRange(ranges: readonly BandRange[], value: number): BandRange | undefined {
  return ranges.filter((range) => value >= range.from).pop();
}

/** Vị trí của `value` bên trong một mức, tính theo % độ rộng của mức đó. */
export function getPositionInRange(range: BandRange, value: number): number {
  return ((value - range.from) / (range.to - range.from)) * 100;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}
