import { createContext, use } from 'react';
import type { RuleSubject } from './ruleFields';
import type { RuleCondition, RuleGroup, RuleLogic, RulePosition } from './ruleTree';
import type { useRuleDrag } from './useRuleDrag';

export type RuleField = 'subject' | 'attribute' | 'operator' | 'value';

export interface RuleError {
  message: string;
  /** Ô gây lỗi. Bỏ trống khi lỗi thuộc về cả điều kiện */
  field?: RuleField;
}

export interface RuleBuilderContextValue {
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
