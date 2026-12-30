import classes from './RuleBuilder.module.css';
import { useRuleBuilder, type RuleSelectRenderProps } from './ruleBuilderContext';

/** Ô chọn của dự án nếu có `renderSelect`, ngược lại là thẻ select */
export function RuleSelect(others: Omit<RuleSelectRenderProps, 'placeholder'>) {
  const { renderSelect } = useRuleBuilder();
  const { value, options } = others;
  // Giá trị đã lưu nhưng không còn trong danh sách vẫn phải hiện ra, nếu không người dùng tưởng là chưa chọn
  const isUnknown = value !== '' && !options.some((option) => option.value === value);
  const props = {
    ...others,
    placeholder: 'Chọn',
    options: isUnknown ? [{ value, label: value }, ...options] : options,
  };

  return renderSelect?.(props) ?? <DefaultSelect {...props} />;
}

function DefaultSelect(props: RuleSelectRenderProps) {
  const { id, value, options, placeholder, isDisabled, isInvalid, errorId, onChange } = props;

  return (
    <div className={classes.select}>
      <select
        id={id}
        className={classes.control}
        data-placeholder={value === '' || undefined}
        aria-invalid={isInvalid || undefined}
        aria-describedby={errorId}
        disabled={isDisabled}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="" disabled hidden>
          {placeholder}
        </option>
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
