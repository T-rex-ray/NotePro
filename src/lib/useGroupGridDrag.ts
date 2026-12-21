import { useRef, useState } from 'react';
export function useGroupGridDrag(
  onReorder?: (fromId: string, toId: string) => void
) {
  const [editMode, setEditMode] = useState(false);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const startPosRef = useRef<{ x: number; y: number } | null>(null);
  const timerRef = useRef<number | null>(null);
  const longFiredRef = useRef(false);
  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };
  const beginDrag = (id: string, x?: number, y?: number) => {
    setDraggingId(id);
    setOffset({ x: 0, y: 0 });
    startPosRef.current = typeof x === 'number' && typeof y === 'number' ? { x, y } : null;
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
    if (!startPosRef.current) startPosRef.current = { x, y };
    setOffset({ x: x - startPosRef.current.x, y: y - startPosRef.current.y });
    if (!onReorder) return;
    const el = document.elementFromPoint(x, y);
    const target = el?.closest('[data-group-id]') as HTMLElement | null;
    const targetId = target?.dataset.groupId;
    if (targetId && targetId !== draggingId) {
      const prevRect = target.getBoundingClientRect();
      onReorder(draggingId, targetId);
      requestAnimationFrame(() => {
        const nextRect = target.getBoundingClientRect();
        if (startPosRef.current) {
          startPosRef.current.x += nextRect.left - prevRect.left;
          startPosRef.current.y += nextRect.top - prevRect.top;
          setOffset({ x: x - startPosRef.current.x, y: y - startPosRef.current.y });
        }
      });
    }
  };
  const endDrag = () => {
    clearTimer();
    setDraggingId(null);
    setOffset({ x: 0, y: 0 });
    startPosRef.current = null;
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
