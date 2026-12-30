import classes from './RuleBuilder.module.css';
import { useRuleBuilder, type RuleValueInputRenderProps } from './ruleBuilderContext';
import type { RuleAttribute } from './ruleFields';
import { RuleSelect } from './RuleSelect';
import type { RuleCondition } from './ruleTree';

interface RuleValueInputProps extends Pick<
  RuleValueInputRenderProps,
  'condition' | 'id' | 'label' | 'isDisabled' | 'isInvalid' | 'errorId'
> {
  attribute: RuleAttribute | undefined;
  isRange: boolean;
  onChange: (condition: RuleCondition) => void;
}

export function RuleValueInput({ attribute, isRange, onChange, ...control }: RuleValueInputProps) {
  const { renderValueInput } = useRuleBuilder();
  const { condition, id, label } = control;
  const onValueChange = (value: string) => onChange({ ...condition, value });

  if (attribute?.options && !isRange) {
    return (
      <RuleSelect
        {...control}
        field="value"
        value={condition.value}
        options={attribute.options}
        onChange={onValueChange}
      />
    );
  }

  const from: RuleValueInputRenderProps = {
    ...control,
    type: attribute?.type ?? 'text',
    unit: attribute?.unit,
    label: isRange ? `${label}, từ` : label,
    placeholder: isRange ? 'Từ' : 'Nhập giá trị',
    value: condition.value,
    onChange: onValueChange,
  };
  const to: RuleValueInputRenderProps = {
    ...from,
    id: `${id}-to`,
    label: `${label}, đến`,
    placeholder: 'Đến',
    value: condition.valueTo ?? '',
    onChange: (valueTo) => onChange({ ...condition, valueTo }),
  };

  const customFrom = renderValueInput?.(from);
  if (customFrom) {
    return (
      <div className={classes.customValue}>
        {customFrom}
        {isRange && <span aria-hidden="true">–</span>}
        {isRange && renderValueInput?.(to)}
      </div>
    );
  }

  return (
    <div className={classes.valueBox}>
      <DefaultInput {...from} />
      {isRange && <span aria-hidden="true">–</span>}
      {isRange && <DefaultInput {...to} />}
      {from.unit && <span className={classes.unit}>{from.unit}</span>}
    </div>
  );
}

function DefaultInput(props: RuleValueInputRenderProps) {
  const { id, type, label, placeholder, value, isDisabled, isInvalid, errorId, onChange } = props;

  return (
    <input
      id={id}
      type={type}
      step={type === 'number' ? 'any' : undefined}
      autoComplete="off"
      aria-label={label}
      aria-invalid={isInvalid || undefined}
      aria-describedby={errorId}
      placeholder={placeholder}
      disabled={isDisabled}
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}
