import type { ComponentPropsWithoutRef } from 'react';
import { Box, type BoxProps } from '@mantine/core';
import {
  clamp,
  findActiveRange,
  formatPercent,
  getPositionInRange,
  toBandRanges,
  type BandRange,
  type ThresholdBand,
} from './bandRanges';
import classes from './ThresholdScale.module.css';

type DivProps = Omit<ComponentPropsWithoutRef<'div'>, keyof BoxProps | 'children' | 'role' | 'color'>;

export interface ThresholdScaleProps extends BoxProps, DivProps {
  /** Giá trị hiện tại; `null` (hoặc NaN) khi chưa có hoặc không được chấm điểm */
  value: number | null;
  /** Các mức, xếp tăng dần theo `from` */
  bands: readonly ThresholdBand[];
  /** Giá trị lớn nhất của thang đo */
  max?: number;
  /** Tên thang đo cho trình đọc màn hình */
  'aria-label': string;
}

export function ThresholdScale({
  value,
  bands,
  max = 100,
  className,
  'aria-label': name,
  ...others
}: ThresholdScaleProps) {
  const rootClassName = className ? `${classes.root} ${className}` : classes.root;
  const ranges = toBandRanges(bands, max);

  if (value === null || Number.isNaN(value)) {
    return (
      <Box {...others} className={rootClassName} role="img" aria-label={`${name}: chưa có giá trị`}>
        {ranges.map((range) => (
          <Band key={range.label} range={range} />
        ))}
      </Box>
    );
  }

  const min = ranges[0]?.from ?? 0;
  const current = clamp(value, min, max);
  const activeRange = findActiveRange(ranges, current);

  return (
    <Box
      {...others}
      className={rootClassName}
      role="meter"
      aria-label={name}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={current}
      aria-valuetext={`${formatPercent(current)}, mức ${activeRange?.label}`}
    >
      {ranges.map((range) => (
        <Band key={range.label} range={range} value={range === activeRange ? current : undefined} />
      ))}
    </Box>
  );
}

interface BandProps {
  range: BandRange;
  /** Chỉ truyền cho mức đang được chọn */
  value?: number;
}

function Band({ range, value }: BandProps) {
  const isActive = value !== undefined;

  return (
    <div
      className={classes.band}
      style={{ flexGrow: range.to - range.from }}
      data-active={isActive || undefined}
    >
      <Box className={classes.track} bg={isActive ? range.color : undefined}>
        {isActive && (
          <span className={classes.marker} style={{ left: `${getPositionInRange(range, value)}%` }} />
        )}
      </Box>
      <div className={classes.label}>
        <div>{range.label}</div>
        <div>{range.thresholdText}</div>
      </div>
    </div>
  );
}
