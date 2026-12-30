import { useId } from 'react';
import classes from './RuleBuilder.module.css';
import type { RuleLogic } from './ruleTree';

interface LogicSwitchProps {
  value: RuleLogic;
  isDisabled: boolean;
  onChange: (value: RuleLogic) => void;
}

const OPTIONS = [
  { value: 'and', label: 'AND', description: 'thỏa tất cả' },
  { value: 'or', label: 'OR', description: 'thỏa ít nhất một' },
] as const;

/** Dùng radio thật nên phím mũi tên và trình đọc màn hình hoạt động sẵn */
export function LogicSwitch({ value, isDisabled, onChange }: LogicSwitchProps) {
  const name = useId();

  return (
    <div role="radiogroup" aria-label="Cách kết hợp điều kiện" className={classes.logic}>
      {OPTIONS.map((option) => (
        <label key={option.value} className={classes.logicOption}>
          <input
            type="radio"
            name={name}
            className={classes.visuallyHidden}
            aria-label={`${option.label}, ${option.description}`}
            checked={option.value === value}
            disabled={isDisabled}
            onChange={() => onChange(option.value)}
          />
          {option.label}
        </label>
      ))}
    </div>
  );
}
