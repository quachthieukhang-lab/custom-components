export type RuleLogic = 'and' | 'or';

export interface RuleCondition {
  type: 'condition';
  id: string;
  /** Chuỗi rỗng khi chưa chọn, áp dụng cho cả `attribute`, `operator` và `value` */
  subject: string;
  attribute: string;
  operator: string;
  value: string;
  /** Chỉ có khi toán tử cần hai giá trị, ví dụ "Trong khoảng" */
  valueTo?: string;
}

export interface RuleGroup {
  type: 'group';
  id: string;
  logic: RuleLogic;
  children: RuleNode[];
}

export type RuleNode = RuleCondition | RuleGroup;

/** Chèn vào trước phần tử thứ `index` của nhóm; bằng số phần tử nghĩa là chèn cuối */
export interface RulePosition {
  groupId: string;
  index: number;
}

export function createRuleGroup(logic: RuleLogic = 'and', children: RuleNode[] = []): RuleGroup {
  return { type: 'group', id: createId(), logic, children };
}

export function createRuleCondition(values: Partial<Omit<RuleCondition, 'type' | 'id'>> = {}): RuleCondition {
  return {
    type: 'condition',
    id: createId(),
    subject: '',
    attribute: '',
    operator: '',
    value: '',
    ...values,
  };
}

/** Đếm mọi cấp, tính cả chính nhóm được truyền vào */
export function countNodes(group: RuleGroup): { groups: number; conditions: number } {
  return group.children.reduce(
    (total, node) => {
      if (node.type === 'condition') return { ...total, conditions: total.conditions + 1 };
      const nested = countNodes(node);
      return { groups: total.groups + nested.groups, conditions: total.conditions + nested.conditions };
    },
    { groups: 1, conditions: 0 },
  );
}

export function findParent(root: RuleGroup, id: string): { group: RuleGroup; index: number } | null {
  const index = root.children.findIndex((node) => node.id === id);
  if (index >= 0) return { group: root, index };

  for (const node of root.children) {
    const found = node.type === 'group' ? findParent(node, id) : null;
    if (found) return found;
  }
  return null;
}

export function updateGroup(root: RuleGroup, id: string, update: (group: RuleGroup) => RuleGroup): RuleGroup {
  if (root.id === id) return update(root);
  return {
    ...root,
    children: root.children.map((node) => (node.type === 'group' ? updateGroup(node, id, update) : node)),
  };
}

export function replaceCondition(root: RuleGroup, condition: RuleCondition): RuleGroup {
  return {
    ...root,
    children: root.children.map((node) => {
      if (node.type === 'group') return replaceCondition(node, condition);
      return node.id === condition.id ? condition : node;
    }),
  };
}

export function insertNode(root: RuleGroup, node: RuleNode, { groupId, index }: RulePosition): RuleGroup {
  return updateGroup(root, groupId, (group) => ({
    ...group,
    children: [...group.children.slice(0, index), node, ...group.children.slice(index)],
  }));
}

export function removeNode(root: RuleGroup, id: string): RuleGroup {
  const parent = findParent(root, id);
  if (!parent) return root;
  return updateGroup(root, parent.group.id, (group) => ({
    ...group,
    children: group.children.filter((node) => node.id !== id),
  }));
}

/** Trả về đúng `root` ban đầu khi vị trí không đổi */
export function moveCondition(root: RuleGroup, id: string, position: RulePosition): RuleGroup {
  const from = findParent(root, id);
  const node = from?.group.children[from.index];
  if (!from || node?.type !== 'condition') return root;

  const isSameGroup = from.group.id === position.groupId;
  if (isSameGroup && (position.index === from.index || position.index === from.index + 1)) return root;

  // Gỡ ra trước nên các phần tử phía sau trong cùng nhóm lùi lại một bậc
  const index = isSameGroup && position.index > from.index ? position.index - 1 : position.index;
  return insertNode(removeNode(root, id), node, { groupId: position.groupId, index });
}

/**
 * Vị trí kế tiếp khi di chuyển bằng phím mũi tên: đi qua từng điều kiện, vào trong nhóm gặp trên đường
 * và ra khỏi nhóm khi đã ở đầu hoặc cuối. `null` khi không đi tiếp được.
 */
export function getNextPosition(root: RuleGroup, id: string, step: -1 | 1): RulePosition | null {
  const from = findParent(root, id);
  if (!from) return null;

  const sibling = from.group.children[from.index + step];
  if (sibling?.type === 'group') {
    return { groupId: sibling.id, index: step === -1 ? sibling.children.length : 0 };
  }
  if (sibling) {
    return { groupId: from.group.id, index: step === -1 ? from.index - 1 : from.index + 2 };
  }

  const outer = findParent(root, from.group.id);
  if (!outer) return null;
  return { groupId: outer.group.id, index: step === -1 ? outer.index : outer.index + 1 };
}

/** Không dùng crypto.randomUUID vì hàm này không có trên trang chạy http */
function createId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
