import { useId } from 'react';
import { AddButtons } from './AddButtons';
import { LogicSwitch } from './LogicSwitch';
import classes from './RuleBuilder.module.css';
import { useRuleBuilder } from './ruleBuilderContext';
import { RuleConditionView } from './RuleConditionView';
import type { RuleGroup } from './ruleTree';

interface RuleGroupViewProps {
  group: RuleGroup;
  /** Nhóm gốc là 1 */
  depth: number;
}

export function RuleGroupView({ group, depth }: RuleGroupViewProps) {
  const { collapsedIds, dropPosition, isDisabled, onToggle, onLogicChange, onRemove } = useRuleBuilder();
  const listId = useId();
  const { id, logic, children } = group;
  const isRoot = depth === 1;
  const isCollapsed = collapsedIds.has(id);
  const dropIndex = dropPosition?.groupId === id ? dropPosition.index : null;
  const conditionCount = children.filter((node) => node.type === 'condition').length;

  return (
    <div
      role="group"
      aria-label={isRoot ? 'Nhóm gốc' : 'Nhóm con'}
      className={classes.group}
      data-logic={logic}
      data-root={isRoot || undefined}
      data-drop-inside={(dropIndex !== null && (isCollapsed || children.length === 0)) || undefined}
    >
      <div className={classes.groupHeader}>
        <button
          type="button"
          className={classes.toggle}
          aria-label={isCollapsed ? 'Mở rộng nhóm' : 'Thu gọn nhóm'}
          aria-expanded={!isCollapsed}
          aria-controls={listId}
          onClick={() => onToggle(id)}
        >
          <span className={classes.iconToggle} />
        </button>
        <span className={classes.badge}>{isRoot ? 'Gốc' : 'Nhóm'}</span>
        <LogicSwitch value={logic} isDisabled={isDisabled} onChange={(next) => onLogicChange(id, next)} />
        <span className={classes.logicText}>{logic === 'and' ? 'Tất cả điều kiện' : 'Bất kỳ điều kiện'}</span>
        <span className={classes.groupCount}>
          {conditionCount} điều kiện, {children.length - conditionCount} nhóm con
        </span>
        {!isDisabled && (
          <div className={classes.groupActions}>
            <AddButtons group={group} depth={depth} focusKey={`add-${id}`} />
            {!isRoot && (
              <button
                type="button"
                className={classes.textButton}
                data-danger
                aria-label="Xóa nhóm"
                onClick={() => onRemove(id)}
              >
                Xóa
              </button>
            )}
          </div>
        )}
      </div>

      <div id={listId} hidden={isCollapsed}>
        {!isCollapsed && children.length === 0 && <p className={classes.empty}>Chưa có điều kiện nào.</p>}
        {!isCollapsed && children.length > 0 && (
          <ul className={classes.list}>
            {children.map((node, index) => (
              <li
                key={node.id}
                className={classes.item}
                data-node-id={node.id}
                data-node-type={node.type}
                data-parent-id={id}
                data-node-index={index}
                data-child-count={node.type === 'group' ? node.children.length : undefined}
              >
                {dropIndex === index && <span className={classes.dropLine} />}
                {node.type === 'group' ? (
                  <RuleGroupView group={node} depth={depth + 1} />
                ) : (
                  <RuleConditionView condition={node} index={index} />
                )}
                {dropIndex === children.length && index === children.length - 1 && (
                  <span className={classes.dropLine} data-after />
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
