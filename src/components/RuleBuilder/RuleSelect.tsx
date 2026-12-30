import type { ComponentPropsWithoutRef } from 'react';
import classes from './RuleBuilder.module.css';
import type { RuleOption } from './ruleFields';

interface RuleSelectProps extends Omit<ComponentPropsWithoutRef<'select'>, 'onChange' | 'value'> {
  value: string;
  options: RuleOption[];
  onChange: (value: string) => void;
}

export function RuleSelect({ value, options, onChange, ...others }: RuleSelectProps) {
  // Giá trị đã lưu nhưng không còn trong danh sách vẫn phải hiện ra, nếu không người dùng tưởng là chưa chọn
  const isUnknown = value !== '' && !options.some((option) => option.value === value);

  return (
    <div className={classes.select}>
      <select
        {...others}
        className={classes.control}
        data-placeholder={value === '' || undefined}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="" disabled hidden>
          Chọn
        </option>
        {isUnknown && <option value={value}>{value}</option>}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <span className={classes.iconSelect} />
    </div>
  );
}
