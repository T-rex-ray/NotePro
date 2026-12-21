import { useRef, useState } from 'react';
function overlapRatio(a: DOMRect, b: DOMRect): number {
  const xOverlap = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left));
  const yOverlap = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
  const area = b.width * b.height;
  return area > 0 ? (xOverlap * yOverlap) / area : 0;
}
export function useGroupGridDrag(
  onReorder?: (fromId: string, toId: string) => void
) {
  const [editMode, setEditMode] = useState(false);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const originRectRef = useRef<{ left: number; top: number } | null>(null);
  const lastSwappedIdRef = useRef<string | null>(null);
  const swapLockRef = useRef(0);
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
    lastSwappedIdRef.current = null;
    touchStartRef.current = typeof x === 'number' && typeof y === 'number' ? { x, y } : null;
    const el = document.querySelector<HTMLElement>(`[data-group-id="${id}"]`);
    if (el) {
      const r = el.getBoundingClientRect();
      originRectRef.current = { left: r.left, top: r.top };
    }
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
      shiftX = originRectRef.current.left - (pRect.left + draggedEl.offsetLeft);
      shiftY = originRectRef.current.top - (pRect.top + draggedEl.offsetTop);
    }
    setOffset({
      x: x - touchStartRef.current.x + shiftX,
      y: y - touchStartRef.current.y + shiftY,
    });
    if (!onReorder || !draggedEl || Date.now() - swapLockRef.current < 450) return;
    const draggedRect = draggedEl.getBoundingClientRect();
    const cards = document.querySelectorAll<HTMLElement>('[data-group-id]');
    let bestId: string | null = null;
    let bestRatio = 0.5;
    cards.forEach((card) => {
      const id = card.dataset.groupId;
      if (!id || id === draggingId) return;
      const ratio = overlapRatio(draggedRect, card.getBoundingClientRect());
      if (ratio > bestRatio) {
        bestRatio = ratio;
        bestId = id;
      }
    });
    if (!bestId) {
      lastSwappedIdRef.current = null;
      return;
    }
    if (bestId !== lastSwappedIdRef.current) {
      lastSwappedIdRef.current = bestId;
      swapLockRef.current = Date.now();
      if (navigator.vibrate) navigator.vibrate(12);
      onReorder(draggingId, bestId);
    }
  };
  const endDrag = () => {
    clearTimer();
    setDraggingId(null);
    setOffset({ x: 0, y: 0 });
    touchStartRef.current = null;
    originRectRef.current = null;
    lastSwappedIdRef.current = null;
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
