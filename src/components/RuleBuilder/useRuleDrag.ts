import { useState, type PointerEvent, type RefObject } from 'react';
import type { RulePosition } from './ruleTree';

/** Khoảng sát mép trên/dưới của nhóm con: thả vào đây là đặt trước/sau nhóm thay vì vào trong */
const GROUP_EDGE = 16;

interface DragState {
  id: string;
  position: RulePosition | null;
}

/**
 * Kéo thả bằng Pointer Events (một bộ sự kiện chung cho chuột, bút và cảm ứng).
 * Không dùng thuộc tính `draggable` vì không hoạt động trên màn hình cảm ứng.
 */
export function useRuleDrag(
  rootRef: RefObject<HTMLElement | null>,
  onDrop: (id: string, position: RulePosition) => void,
) {
  const [drag, setDrag] = useState<DragState | null>(null);

  function getHandleProps(id: string) {
    return {
      onPointerDown(event: PointerEvent<HTMLElement>) {
        if (event.button !== 0) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        setDrag({ id, position: null });
      },
      onPointerMove(event: PointerEvent<HTMLElement>) {
        if (!drag || !rootRef.current) return;
        setDrag({ id, position: findPosition(rootRef.current, event.clientX, event.clientY) });
      },
      onPointerUp() {
        if (drag?.position) onDrop(id, drag.position);
        setDrag(null);
      },
      onPointerCancel: () => setDrag(null),
      onLostPointerCapture: () => setDrag(null),
    };
  }

  return { drag, getHandleProps, cancelDrag: () => setDrag(null) };
}

/** Đọc vị trí từ các thuộc tính data-node-* mà RuleGroupView gắn lên từng phần tử */
function findPosition(root: HTMLElement, x: number, y: number): RulePosition | null {
  const target = document.elementFromPoint(x, y)?.closest<HTMLElement>('[data-node-id]');
  if (!target || !root.contains(target)) return null;

  const { nodeId, nodeType, parentId, nodeIndex, childCount } = target.dataset;
  if (nodeType === 'condition') return findPositionInGroup(root, parentId!, y);

  if (parentId) {
    const { top, bottom } = target.getBoundingClientRect();
    if (y < top + GROUP_EDGE) return { groupId: parentId, index: Number(nodeIndex) };
    if (y > bottom - GROUP_EDGE) return { groupId: parentId, index: Number(nodeIndex) + 1 };
  }
  return findPositionInGroup(root, nodeId!, y) ?? { groupId: nodeId!, index: Number(childCount) };
}

/** `null` khi nhóm rỗng hoặc đang thu gọn */
function findPositionInGroup(root: HTMLElement, groupId: string, y: number): RulePosition | null {
  const items = [...root.querySelectorAll<HTMLElement>(`[data-parent-id="${CSS.escape(groupId)}"]`)];
  if (items.length === 0) return null;

  const index = items.findIndex((item) => {
    const { top, height } = item.getBoundingClientRect();
    return y < top + height / 2;
  });
  return { groupId, index: index === -1 ? items.length : index };
}
