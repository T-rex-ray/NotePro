import { useRef, useState } from 'react';
export function useGroupGridDrag(
  onReorder?: (fromId: string, toId: string) => void
) {
  const [editMode, setEditMode] = useState(false);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const originRectRef = useRef<{ left: number; top: number } | null>(null);
  const swapLockRef = useRef(0);
  const timerRef = useRef<number | null>(null);
  const longFiredRef = useRef(false);
  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };
  const captureOrigin = (id: string) => {
    const el = document.querySelector<HTMLElement>(`[data-group-id="${id}"]`);
    if (el) {
      const r = el.getBoundingClientRect();
      originRectRef.current = { left: r.left, top: r.top };
    }
  };
  const beginDrag = (id: string, x?: number, y?: number) => {
    setDraggingId(id);
    setOffset({ x: 0, y: 0 });
    touchStartRef.current = typeof x === 'number' && typeof y === 'number' ? { x, y } : null;
    captureOrigin(id);
  };
  const startPress = (id: string, x?: number, y?: number) => {
    longFiredRef.current = false;
    clearTimer();
    timerRef.current = window.setTimeout(() => {
      longFiredRef.current = true;
      setEditMode(true);
      beginDrag(id, x, y);
      if (navigator.vibrate) navigator.vibrate(25);
    }, 420);
  };
  const startDrag = (id: string, x?: number, y?: number) => {
    if (!editMode) return;
    beginDrag(id, x, y);
    if (navigator.vibrate) navigator.vibrate(15);
  };
  const moveDrag = (x: number, y: number) => {
    if (!draggingId) return;
    if (!touchStartRef.current) touchStartRef.current = { x, y };
    const draggedEl = document.querySelector<HTMLElement>(`[data-group-id="${draggingId}"]`);
    let shiftX = 0;
    let shiftY = 0;
    if (draggedEl && originRectRef.current) {
      const parent = draggedEl.offsetParent as HTMLElement | null;
      const pRect = parent ? parent.getBoundingClientRect() : { left: 0, top: 0 };
      const baseLeft = pRect.left + draggedEl.offsetLeft;
      const baseTop = pRect.top + draggedEl.offsetTop;
      shiftX = originRectRef.current.left - baseLeft;
      shiftY = originRectRef.current.top - baseTop;
    }
    setOffset({
      x: x - touchStartRef.current.x + shiftX,
      y: y - touchStartRef.current.y + shiftY,
    });
    if (!onReorder || Date.now() - swapLockRef.current < 220) return;
    const el = document.elementFromPoint(x, y);
    const target = el?.closest('[data-group-id]') as HTMLElement | null;
    const targetId = target?.dataset.groupId;
    if (targetId && targetId !== draggingId) {
      swapLockRef.current = Date.now();
      onReorder(draggingId, targetId);
    }
  };
  const endDrag = () => {
    clearTimer();
    setDraggingId(null);
    setOffset({ x: 0, y: 0 });
    touchStartRef.current = null;
    originRectRef.current = null;
  };
  const consumeLongPress = () => {
    if (longFiredRef.current) { longFiredRef.current = false; return true; }
    return false;
  };
  return {
    editMode, setEditMode, draggingId, offset,
    startPress, clearTimer, startDrag, moveDrag, endDrag, consumeLongPress,
  };
}
