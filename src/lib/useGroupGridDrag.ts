import { useEffect, useRef, useState } from 'react';
function overlapRatio(a: DOMRect, b: DOMRect): number {
  const x = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left));
  const y = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
  const area = b.width * b.height;
  return area > 0 ? (x * y) / area : 0;
}
export function useGroupGridDrag(
  onReorder?: (fromId: string, toId: string) => void
) {
  const [editMode, setEditMode] = useState(false);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const pointerRef = useRef<{ x: number; y: number } | null>(null);
  const baseShiftRef = useRef({ x: 0, y: 0 });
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
    baseShiftRef.current = { x: 0, y: 0 };
    lastSwappedIdRef.current = null;
    const pt = typeof x === 'number' && typeof y === 'number' ? { x, y } : null;
    touchStartRef.current = pt;
    pointerRef.current = pt;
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
    clearTimer();
    timerRef.current = window.setTimeout(() => {
      beginDrag(id, x, y);
      if (navigator.vibrate) navigator.vibrate(15);
    }, 180);
  };
  const moveDrag = (x: number, y: number) => {
    if (!draggingId) return;
    pointerRef.current = { x, y };
    if (!touchStartRef.current) touchStartRef.current = { x, y };
    const draggedEl = document.querySelector<HTMLElement>(`[data-group-id="${draggingId}"]`);
    setOffset({
      x: x - touchStartRef.current.x + baseShiftRef.current.x,
      y: y - touchStartRef.current.y + baseShiftRef.current.y,
    });
    if (!onReorder || !draggedEl || Date.now() - swapLockRef.current < 450) return;
    const draggedRect = draggedEl.getBoundingClientRect();
    let bestCard: HTMLElement | null = null;
    let bestId: string | null = null;
    let bestRatio = 0.5;
    document.querySelectorAll<HTMLElement>('[data-group-id]').forEach((card) => {
      const id = card.dataset.groupId;
      if (!id || id === draggingId) return;
      const ratio = overlapRatio(draggedRect, card.getBoundingClientRect());
      if (ratio > bestRatio) { bestRatio = ratio; bestId = id; bestCard = card; }
    });
        if (!bestId || !bestCard) {
      lastSwappedIdRef.current = null;
      return;
    }
            if (bestId !== lastSwappedIdRef.current) {
      const prevLeft = draggedEl.offsetLeft;
      const prevTop = draggedEl.offsetTop;
      const dx = prevLeft - bestCard.offsetLeft;
      const dy = prevTop - bestCard.offsetTop;
      baseShiftRef.current = {
        x: baseShiftRef.current.x + dx,
        y: baseShiftRef.current.y + dy,
      };
      const nextX =
        x -
        touchStartRef.current.x +
        baseShiftRef.current.x;
      const nextY =
        y -
        touchStartRef.current.y +
        baseShiftRef.current.y;
      setOffset({ x: nextX, y: nextY });
      lastSwappedIdRef.current = bestId;
      swapLockRef.current = Date.now();
      if (navigator.vibrate) {
        navigator.vibrate(12);
      }
      onReorder(draggingId, bestId);
      requestAnimationFrame(() => {
        const realDx =
          prevLeft - draggedEl.offsetLeft;
        const realDy =
          prevTop - draggedEl.offsetTop;
        const fixX = realDx - dx;
        const fixY = realDy - dy;
        if (
          Math.abs(fixX) > 0.5 ||
          Math.abs(fixY) > 0.5
        ) {
          baseShiftRef.current = {
            x: baseShiftRef.current.x + fixX,
            y: baseShiftRef.current.y + fixY,
          };
          const pt = pointerRef.current;
          const st = touchStartRef.current;
          if (pt && st) {
            setOffset({
              x:
                pt.x -
                st.x +
                baseShiftRef.current.x,
              y:
                pt.y -
                st.y +
                baseShiftRef.current.y,
            });
          }
        }
      });
            }
  };
       useEffect(() => {
    if (!draggingId) return;
    const scroller =
      document.querySelector<HTMLElement>(
        'main'
      );
    const blockScroll = (e: TouchEvent) => {
      e.preventDefault();
    };
    window.addEventListener(
      'touchmove',
      blockScroll,
      { passive: false, capture: true }
    );
    let raf = 0;
    const topEdge = 96;
    const bottomEdge = 150;
    const tick = () => {
      const pt = pointerRef.current;
      if (pt && scroller) {
        const r =
          scroller.getBoundingClientRect();
        let depth = 0;
        let dir = 0;
        if (pt.y < r.top + topEdge) {
          depth = r.top + topEdge - pt.y;
          dir = -1;
        } else if (
          pt.y >
          r.bottom - bottomEdge
        ) {
          depth =
            pt.y - (r.bottom - bottomEdge);
          dir = 1;
        }
        if (depth > 0 && dir !== 0) {
          const t = Math.min(1.8, depth / 75);
          const step = Math.max(
            2,
            Math.round(t * t * 11)
          );
          const prev = scroller.scrollTop;
          scroller.scrollTop += dir * step;
          const moved =
            scroller.scrollTop - prev;
          if (
            moved !== 0 &&
            touchStartRef.current
          ) {
            baseShiftRef.current.y += moved;
            setOffset({
              x:
                pt.x -
                touchStartRef.current.x +
                baseShiftRef.current.x,
              y:
                pt.y -
                touchStartRef.current.y +
                baseShiftRef.current.y,
            });
          }
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener(
        'touchmove',
        blockScroll,
        { capture: true }
      );
      cancelAnimationFrame(raf);
    };
  }, [draggingId]);
  const endDrag = () => {
    clearTimer();
    setDraggingId(null);
    setOffset({ x: 0, y: 0 });
    touchStartRef.current = null;
    pointerRef.current = null;
    baseShiftRef.current = { x: 0, y: 0 };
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
