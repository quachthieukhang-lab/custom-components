import { createContext, use, type ReactNode } from 'react';
import type { RuleOption, RuleSubject, RuleValueType } from './ruleFields';
import type { RuleCondition, RuleGroup, RuleLogic, RulePosition } from './ruleTree';
import type { useRuleDrag } from './useRuleDrag';

export type RuleField = 'subject' | 'attribute' | 'operator' | 'value';

export interface RuleError {
  message: string;
  /** Ô gây lỗi. Bỏ trống khi lỗi thuộc về cả điều kiện */
  field?: RuleField;
}

/** Phần chung của mọi ô do dự án tự vẽ */
interface RuleControlProps {
  /** Điều kiện chứa ô này, dùng khi cần vẽ khác nhau theo từng thuộc tính */
  condition: RuleCondition;
  /** Gắn vào ô nhập để nhãn phía trên trỏ đúng ô */
  id: string;
  /** Tên ô cho trình đọc màn hình */
  label: string;
  placeholder: string;
  /** Chuỗi rỗng khi chưa có giá trị */
  value: string;
  onChange: (value: string) => void;
  isDisabled: boolean;
  isInvalid: boolean;
  /** Id của dòng báo lỗi, gắn vào `aria-describedby` */
  errorId?: string;
}

export interface RuleSelectRenderProps extends RuleControlProps {
  field: RuleField;
  options: RuleOption[];
}

export interface RuleValueInputRenderProps extends RuleControlProps {
  type: RuleValueType;
  unit?: string;
}

/** Trả về `undefined` để dùng ô mặc định */
export type RenderRuleSelect = (props: RuleSelectRenderProps) => ReactNode;
export type RenderRuleValueInput = (props: RuleValueInputRenderProps) => ReactNode;

export interface RuleBuilderContextValue {
  renderSelect: RenderRuleSelect | undefined;
  renderValueInput: RenderRuleValueInput | undefined;
  subjects: RuleSubject[];
  fieldLabels: Record<RuleField, string>;
  errors: Record<string, RuleError>;
  isDisabled: boolean;
  maxDepth: number;
  collapsedIds: ReadonlySet<string>;
  draggingId: string | undefined;
  dropPosition: RulePosition | null;
  getHandleProps: ReturnType<typeof useRuleDrag>['getHandleProps'];
  onToggle: (groupId: string) => void;
  onLogicChange: (groupId: string, logic: RuleLogic) => void;
  onAddCondition: (group: RuleGroup) => void;
  onAddGroup: (group: RuleGroup) => void;
  onConditionChange: (condition: RuleCondition) => void;
  onRemove: (id: string) => void;
  onMoveStep: (id: string, step: -1 | 1) => void;
  onCancelDrag: () => void;
}

export const RuleBuilderContext = createContext<RuleBuilderContextValue | null>(null);

export function useRuleBuilder(): RuleBuilderContextValue {
  const context = use(RuleBuilderContext);
  if (!context) throw new Error('Chỉ dùng được bên trong RuleBuilder');
  return context;
}
