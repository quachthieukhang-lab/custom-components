import type { ComponentPropsWithoutRef } from 'react';
import classes from './LightBulb.module.css';

type SpanProps = Omit<ComponentPropsWithoutRef<'span'>, 'children' | 'role' | 'aria-hidden'>;

export interface LightBulbProps extends SpanProps {
  /** Bỏ trống để sáng khi hover; truyền `true`/`false` để tự điều khiển, khi đó hover không còn tác dụng */
  isOn?: boolean;
  size?: 'sm' | 'md' | 'lg';
  /** Chỉ truyền khi bóng đèn mang ý nghĩa; bỏ trống thì trình đọc màn hình bỏ qua */
  'aria-label'?: string;
}

const RAY_ANGLES = [-90, -60, -30, 0, 30, 60, 90];

export function LightBulb({ isOn, size = 'md', className, 'aria-label': label, ...others }: LightBulbProps) {
  return (
    <span
      {...others}
      className={className ? `${classes.root} ${className}` : classes.root}
      data-size={size}
      data-on={isOn}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <svg className={classes.svg} viewBox="0 0 64 64" fill="none" focusable="false">
        <g className={classes.rays}>
          {RAY_ANGLES.map((angle) => (
            <path key={angle} d="M32 9V4" transform={`rotate(${angle} 32 28)`} />
          ))}
        </g>
        <path className={classes.glass} d={GLASS_PATH} />
        <path className={classes.glassOn} d={GLASS_PATH} />
        <path className={classes.filament} d={FILAMENT_PATH} />
        <path className={classes.filamentOn} d={FILAMENT_PATH} />
        <path className={classes.outline} d={GLASS_PATH} />
        <path className={classes.outline} d="M27 50H37M28 54H36M30.5 58H33.5" />
      </svg>
    </span>
  );
}

const GLASS_PATH = 'M26 46C26 40 18 37 18 28A14 14 0 1 1 46 28C46 37 38 40 38 46Z';
const FILAMENT_PATH = 'M29.5 46L27 31L30.5 34L32 30L33.5 34L37 31L34.5 46';
