import classes from './RuleBuilder.module.css';
import { useRuleBuilder } from './ruleBuilderContext';
import type { RuleGroup } from './ruleTree';

interface AddButtonsProps {
  group: RuleGroup;
  depth: number;
  /** Nút nhận focus sau khi thêm hoặc xóa trong nhóm */
  focusKey?: string;
}

export function AddButtons({ group, depth, focusKey }: AddButtonsProps) {
  const { maxDepth, onAddCondition, onAddGroup } = useRuleBuilder();

  return (
    <>
      <button
        type="button"
        className={classes.textButton}
        aria-label="Thêm điều kiện"
        data-focus={focusKey}
        onClick={() => onAddCondition(group)}
      >
        <span className={classes.iconPlus} />
        Điều kiện
      </button>
      {depth < maxDepth && (
        <button
          type="button"
          className={classes.textButton}
          aria-label="Thêm nhóm"
          onClick={() => onAddGroup(group)}
        >
          <span className={classes.iconPlus} />
          Nhóm
        </button>
      )}
    </>
  );
}
