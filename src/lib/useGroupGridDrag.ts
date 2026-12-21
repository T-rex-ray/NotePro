import { useRef, useState } from 'react';
export function useGroupGridDrag(
  onReorder?: (fromId: string, toId: string) => void
) {
  const [editMode, setEditMode] = useState(false);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);
  const longFiredRef = useRef(false);
  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };
  const startPress = (id: string) => {
    longFiredRef.current = false;
    clearTimer();
    timerRef.current = window.setTimeout(() => {
      longFiredRef.current = true;
      setEditMode(true);
      setDraggingId(id);
      if (navigator.vibrate) navigator.vibrate(25);
    }, 420);
  };
  const startDrag = (id: string) => {
    if (!editMode) return;
    setDraggingId(id);
    if (navigator.vibrate) navigator.vibrate(15);
  };
  const moveDrag = (x: number, y: number) => {
    if (!draggingId || !onReorder) return;
    const el = document.elementFromPoint(x, y);
    const target = el?.closest('[data-group-id]') as HTMLElement | null;
    const targetId = target?.dataset.groupId;
    if (targetId && targetId !== draggingId) {
      onReorder(draggingId, targetId);
    }
  };
  const endDrag = () => {
    clearTimer();
    setDraggingId(null);
  };
  const consumeLongPress = () => {
    if (longFiredRef.current) {
      longFiredRef.current = false;
      return true;
    }
    return false;
  };
  return {
    editMode,
    setEditMode,
    draggingId,
    startPress,
    clearTimer,
    startDrag,
    moveDrag,
    endDrag,
    consumeLongPress,
  };
}
