import { useId, type KeyboardEvent, type ReactNode } from 'react';
import classes from './RuleBuilder.module.css';
import { useRuleBuilder, type RuleField } from './ruleBuilderContext';
import { changeAttribute, changeOperator, changeSubject, getOperators } from './ruleFields';
import { RuleSelect } from './RuleSelect';
import type { RuleCondition } from './ruleTree';
import { RuleValueInput } from './RuleValueInput';

interface RuleConditionViewProps {
  condition: RuleCondition;
  /** Vị trí trong nhóm, bắt đầu từ 0 */
  index: number;
}

export function RuleConditionView({ condition, index }: RuleConditionViewProps) {
  const {
    subjects,
    fieldLabels,
    errors,
    isDisabled,
    draggingId,
    getHandleProps,
    onConditionChange,
    onRemove,
    onMoveStep,
    onCancelDrag,
  } = useRuleBuilder();
  const baseId = useId();
  const error = errors[condition.id];
  const attributes = subjects.find((item) => item.value === condition.subject)?.attributes ?? [];
  const attribute = attributes.find((item) => item.value === condition.attribute);
  const operators = getOperators(attribute);
  const operator = operators.find((item) => item.value === condition.operator);
  const valueCount = operator?.valueCount ?? 1;

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key === 'Escape') onCancelDrag();
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
    event.preventDefault();
    onMoveStep(condition.id, event.key === 'ArrowUp' ? -1 : 1);
  }

  function getControlProps(field: RuleField) {
    const isInvalid = error !== undefined && (error.field === field || error.field === undefined);
    return {
      condition,
      id: `${baseId}-${field}`,
      label: fieldLabels[field],
      isInvalid,
      errorId: isInvalid ? `${baseId}-error` : undefined,
    };
  }

  return (
    <div
      role="group"
      aria-label={`Điều kiện ${index + 1}`}
      className={classes.condition}
      data-error={error ? true : undefined}
      data-dragging={draggingId === condition.id || undefined}
    >
      <div className={classes.conditionRow}>
        {!isDisabled && (
          <button
            type="button"
            className={classes.handle}
            aria-label={`Di chuyển điều kiện ${index + 1}, kéo hoặc dùng phím mũi tên lên xuống`}
            data-focus={`handle-${condition.id}`}
            onKeyDown={handleKeyDown}
            {...getHandleProps(condition.id)}
          >
            <span className={classes.iconDrag} />
          </button>
        )}

        <div className={classes.fields}>
          <Field
            label={fieldLabels.subject}
            controlId={`${baseId}-subject`}
            focusKey={`field-${condition.id}`}
          >
            <RuleSelect
              {...getControlProps('subject')}
              field="subject"
              value={condition.subject}
              options={subjects}
              isDisabled={isDisabled}
              onChange={(value) => onConditionChange(changeSubject(condition, value))}
            />
          </Field>
          <Field label={fieldLabels.attribute} controlId={`${baseId}-attribute`}>
            <RuleSelect
              {...getControlProps('attribute')}
              field="attribute"
              value={condition.attribute}
              options={attributes}
              isDisabled={isDisabled || attributes.length === 0}
              onChange={(value) => {
                const next = attributes.find((item) => item.value === value);
                if (next) onConditionChange(changeAttribute(condition, next));
              }}
            />
          </Field>
          <Field label={fieldLabels.operator} controlId={`${baseId}-operator`}>
            <RuleSelect
              {...getControlProps('operator')}
              field="operator"
              value={condition.operator}
              options={operators}
              isDisabled={isDisabled || operators.length === 0}
              onChange={(value) => {
                const next = operators.find((item) => item.value === value);
                if (next) onConditionChange(changeOperator(condition, next));
              }}
            />
          </Field>
          {valueCount > 0 && (
            <Field label={fieldLabels.value} controlId={`${baseId}-value`}>
              <RuleValueInput
                {...getControlProps('value')}
                attribute={attribute}
                isRange={valueCount === 2}
                isDisabled={isDisabled || !attribute}
                onChange={onConditionChange}
              />
            </Field>
          )}
        </div>

        {!isDisabled && (
          <button
            type="button"
            className={classes.remove}
            aria-label={`Xóa điều kiện ${index + 1}`}
            onClick={() => onRemove(condition.id)}
          >
            <span className={classes.iconTrash} />
          </button>
        )}
      </div>

      {error && (
        <p id={`${baseId}-error`} className={classes.error}>
          {error.message}
        </p>
      )}
    </div>
  );
}

interface FieldProps {
  label: string;
  controlId: string;
  /** Ô nhận focus khi vừa thêm điều kiện */
  focusKey?: string;
  children: ReactNode;
}

function Field({ label, controlId, focusKey, children }: FieldProps) {
  return (
    <div className={classes.field} data-focus={focusKey}>
      <label htmlFor={controlId}>{label}</label>
      {children}
    </div>
  );
}
