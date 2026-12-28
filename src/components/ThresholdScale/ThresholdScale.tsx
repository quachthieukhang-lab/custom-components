import type { ComponentPropsWithoutRef, CSSProperties } from 'react';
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

type DivProps = Omit<ComponentPropsWithoutRef<'div'>, 'children' | 'role'>;

export interface ThresholdScaleProps extends DivProps {
  /** Giá trị hiện tại; `null` (hoặc NaN) khi chưa có hoặc không được chấm điểm */
  value: number | null;
  /** Các mức, xếp tăng dần theo `from` */
  bands: readonly ThresholdBand[];
  /** Giá trị lớn nhất của thang đo */
  max?: number;
  /** Hiện số % phía trên vạch */
  showValue?: boolean;
  /** Tên thang đo cho trình đọc màn hình */
  'aria-label': string;
}

export function ThresholdScale({
  value,
  bands,
  max = 100,
  showValue = true,
  className,
  'aria-label': name,
  ...others
}: ThresholdScaleProps) {
  const rootClassName = className ? `${classes.root} ${className}` : classes.root;
  const ranges = toBandRanges(bands, max);

  if (value === null || Number.isNaN(value)) {
    return (
      <div
        {...others}
        className={rootClassName}
        data-show-value={showValue || undefined}
        role="img"
        aria-label={`${name}: chưa có giá trị`}
      >
        {ranges.map((range) => (
          <Band key={range.label} range={range} />
        ))}
      </div>
    );
  }

  const min = ranges[0]?.from ?? 0;
  const current = clamp(value, min, max);
  const activeRange = findActiveRange(ranges, current);

  return (
    <div
      {...others}
      className={rootClassName}
      data-show-value={showValue || undefined}
      role="meter"
      aria-label={name}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={current}
      aria-valuetext={`${formatPercent(current)}, mức ${activeRange?.label}`}
    >
      {ranges.map((range) => (
        <Band
          key={range.label}
          range={range}
          value={range === activeRange ? current : undefined}
          showValue={showValue}
        />
      ))}
    </div>
  );
}

interface BandProps {
  range: BandRange;
  /** Chỉ truyền cho mức đang được chọn */
  value?: number;
  showValue?: boolean;
}

function Band({ range, value, showValue }: BandProps) {
  const isActive = value !== undefined;

  return (
    <div
      className={classes.band}
      style={{ flexGrow: range.to - range.from }}
      data-active={isActive || undefined}
    >
      <div className={classes.track} style={{ backgroundColor: isActive ? range.color : undefined }}>
        {isActive && (
          <Marker
            position={getPositionInRange(range, value)}
            text={showValue ? formatPercent(value) : undefined}
          />
        )}
      </div>
      <div className={classes.label}>
        <div>{range.label}</div>
        <div>{range.thresholdText}</div>
      </div>
    </div>
  );
}

interface MarkerProps {
  /** Vị trí trong đoạn, tính theo % */
  position: number;
  /** Bỏ trống khi không hiện số */
  text?: string;
}

function Marker({ position, text }: MarkerProps) {
  const style = { '--position': `${position}%`, '--value-length': text?.length } as CSSProperties;

  return (
    <div style={style}>
      {text && <span className={classes.value}>{text}</span>}
      <span className={classes.marker} />
    </div>
  );
}
