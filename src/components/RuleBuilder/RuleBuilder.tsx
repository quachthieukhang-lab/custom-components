import { useEffect, useRef, useState, type ComponentPropsWithoutRef } from 'react';
import { AddButtons } from './AddButtons';
import classes from './RuleBuilder.module.css';
import {
  RuleBuilderContext,
  type RenderRuleSelect,
  type RenderRuleValueInput,
  type RuleBuilderContextValue,
  type RuleError,
  type RuleField,
} from './ruleBuilderContext';
import type { RuleSubject } from './ruleFields';
import { RuleGroupView } from './RuleGroupView';
import {
  countNodes,
  createRuleCondition,
  createRuleGroup,
  findParent,
  getNextPosition,
  insertNode,
  moveCondition,
  removeNode,
  replaceCondition,
  updateGroup,
  type RuleGroup,
  type RulePosition,
} from './ruleTree';
import { useRuleDrag } from './useRuleDrag';

export interface RuleBuilderProps extends Omit<
  ComponentPropsWithoutRef<'div'>,
  'children' | 'onChange' | 'defaultValue'
> {
  /** Nhóm gốc, tạo giá trị ban đầu bằng `createRuleGroup()` */
  value: RuleGroup;
  onChange: (value: RuleGroup) => void;
  /** Danh sách đối tượng, thuộc tính và kiểu giá trị được phép chọn */
  subjects: RuleSubject[];
  /** Lỗi theo id của điều kiện */
  errors?: Record<string, RuleError>;
  /** Số cấp nhóm tối đa, tính cả nhóm gốc */
  maxDepth?: number;
  isDisabled?: boolean;
  /** Đổi tên các cột */
  fieldLabels?: Partial<Record<RuleField, string>>;
  /** Thay ô chọn bằng component của dự án, trả về `undefined` để dùng ô mặc định */
  renderSelect?: RenderRuleSelect;
  /** Thay ô nhập chữ, số, ngày. Toán tử hai giá trị gọi hàm này hai lần */
  renderValueInput?: RenderRuleValueInput;
}

const FIELD_LABELS: Record<RuleField, string> = {
  subject: 'Đối tượng',
  attribute: 'Thuộc tính',
  operator: 'Toán tử',
  value: 'Giá trị',
};

const NO_ERRORS: Record<string, RuleError> = {};

export function RuleBuilder({
  value,
  onChange,
  subjects,
  errors = NO_ERRORS,
  maxDepth = Infinity,
  isDisabled = false,
  fieldLabels,
  renderSelect,
  renderValueInput,
  className,
  ...others
}: RuleBuilderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const focusAfterChange = useRef<string>(null);
  const [collapsedIds, setCollapsedIds] = useState<ReadonlySet<string>>(new Set());
  const [announcement, setAnnouncement] = useState('');
  const { drag, getHandleProps, cancelDrag } = useRuleDrag(rootRef, moveTo);
  const total = countNodes(value);

  // Phần tử đang focus có thể vừa bị xóa hoặc chuyển nhóm, nên đặt lại focus sau khi cây đã cập nhật
  useEffect(() => {
    if (!focusAfterChange.current) return;
    rootRef.current?.querySelector<HTMLElement>(focusAfterChange.current)?.focus();
    focusAfterChange.current = null;
  });

  function focusLater(id: string, part: 'handle' | 'field' | 'logic' | 'add') {
    const target = `[data-focus="${part}-${CSS.escape(id)}"]`;
    // Ô chọn có thể do dự án tự vẽ, nên tìm phần tử focus được bên trong thay vì đòi gắn thuộc tính riêng
    focusAfterChange.current = part === 'field' ? `${target} :is(select, input, button, [tabindex])` : target;
  }

  function expand(groupId: string) {
    setCollapsedIds((ids) => new Set([...ids].filter((id) => id !== groupId)));
  }

  function moveTo(id: string, position: RulePosition) {
    const next = moveCondition(value, id, position);
    if (next === value) return;

    const parent = findParent(next, id)!;
    expand(position.groupId);
    focusLater(id, 'handle');
    setAnnouncement(
      `Đã chuyển tới vị trí ${parent.index + 1} trên ${parent.group.children.length} của ${
        parent.group.id === value.id ? 'nhóm gốc' : 'nhóm con'
      }`,
    );
    onChange(next);
  }

  const context: RuleBuilderContextValue = {
    subjects,
    fieldLabels: { ...FIELD_LABELS, ...fieldLabels },
    renderSelect,
    renderValueInput,
    errors,
    isDisabled,
    maxDepth,
    collapsedIds,
    draggingId: drag?.id,
    dropPosition: drag?.position ?? null,
    getHandleProps,
    onCancelDrag: cancelDrag,
    onToggle(groupId) {
      if (collapsedIds.has(groupId)) expand(groupId);
      else setCollapsedIds(new Set([...collapsedIds, groupId]));
    },
    onLogicChange: (groupId, logic) =>
      onChange(updateGroup(value, groupId, (group) => ({ ...group, logic }))),
    onAddCondition(group) {
      // Chỉ có một đối tượng thì không bắt người dùng chọn
      const condition = createRuleCondition({ subject: subjects.length === 1 ? subjects[0]!.value : '' });
      expand(group.id);
      focusLater(condition.id, 'field');
      onChange(insertNode(value, condition, { groupId: group.id, index: group.children.length }));
    },
    onAddGroup(group) {
      const nested = createRuleGroup();
      expand(group.id);
      focusLater(nested.id, 'add');
      onChange(insertNode(value, nested, { groupId: group.id, index: group.children.length }));
    },
    onConditionChange: (condition) => onChange(replaceCondition(value, condition)),
    onRemove(id) {
      focusLater(findParent(value, id)?.group.id ?? value.id, 'add');
      onChange(removeNode(value, id));
    },
    onMoveStep(id, step) {
      const position = getNextPosition(value, id, step);
      if (position) moveTo(id, position);
    },
  };

  return (
    <RuleBuilderContext value={context}>
      <div {...others} ref={rootRef} className={className ? `${classes.root} ${className}` : classes.root}>
        <div className={classes.summary}>
          <span className={classes.count}>{total.groups} nhóm</span>
          <span className={classes.count}>{total.conditions} điều kiện</span>
          {!isDisabled && (
            <button
              type="button"
              className={classes.clearAll}
              disabled={value.children.length === 0}
              onClick={() => {
                focusLater(value.id, 'add');
                onChange({ ...value, children: [] });
              }}
            >
              <span className={classes.iconTrash} />
              Xóa toàn bộ
            </button>
          )}
        </div>

        <div className={classes.body}>
          <div data-node-id={value.id} data-node-type="group" data-child-count={value.children.length}>
            <RuleGroupView group={value} depth={1} />
          </div>
          {!isDisabled && (
            <div className={classes.footer} data-logic={value.logic}>
              <AddButtons group={value} depth={1} />
            </div>
          )}
        </div>

        <div role="status" className={classes.visuallyHidden}>
          {announcement}
        </div>
      </div>
    </RuleBuilderContext>
  );
}
