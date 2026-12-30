import type { AriaAttributes } from 'react';
import classes from './RuleBuilder.module.css';
import type { RuleAttribute } from './ruleFields';
import { RuleSelect } from './RuleSelect';
import type { RuleCondition } from './ruleTree';

interface RuleValueInputProps extends Pick<AriaAttributes, 'aria-invalid' | 'aria-describedby'> {
  id: string;
  label: string;
  condition: RuleCondition;
  attribute: RuleAttribute | undefined;
  isRange: boolean;
  disabled: boolean;
  onChange: (condition: RuleCondition) => void;
}

export function RuleValueInput({
  id,
  label,
  condition,
  attribute,
  isRange,
  disabled,
  onChange,
  ...aria
}: RuleValueInputProps) {
  if (attribute?.options && !isRange) {
    return (
      <RuleSelect
        {...aria}
        id={id}
        value={condition.value}
        options={attribute.options}
        disabled={disabled}
        onChange={(value) => onChange({ ...condition, value })}
      />
    );
  }

  const inputProps = {
    ...aria,
    type: attribute?.type ?? 'text',
    step: attribute?.type === 'number' ? 'any' : undefined,
    autoComplete: 'off',
    disabled,
  };

  return (
    <div className={classes.valueBox}>
      <input
        {...inputProps}
        id={id}
        aria-label={isRange ? `${label}, từ` : undefined}
        placeholder={isRange ? 'Từ' : 'Nhập giá trị'}
        value={condition.value}
        onChange={(event) => onChange({ ...condition, value: event.target.value })}
      />
      {isRange && (
        <>
          <span aria-hidden="true">–</span>
          <input
            {...inputProps}
            aria-label={`${label}, đến`}
            placeholder="Đến"
            value={condition.valueTo ?? ''}
            onChange={(event) => onChange({ ...condition, valueTo: event.target.value })}
          />
        </>
      )}
      {attribute?.unit && <span className={classes.unit}>{attribute.unit}</span>}
    </div>
  );
}
