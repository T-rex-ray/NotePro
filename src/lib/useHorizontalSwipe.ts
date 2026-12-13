import { useRef, useState } from 'react';
interface SwipeOptions {
  enabled: boolean;
  onSwipeRight?: () => void;
  onSwipeLeft?: () => void;
}
const EDGE_GUARD = 28;
const MIN_DISTANCE = 55;
export function useHorizontalSwipe(opts: SwipeOptions) {
  const startRef = useRef<{ x: number; y: number } | null>(null);
  const lockedAxisRef = useRef<'x' | 'y' | null>(null);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const onTouchStart = (x: number | undefined, y: number | undefined) => {
    lockedAxisRef.current = null;
    if (!opts.enabled || typeof x !== 'number' || typeof y !== 'number') {
      startRef.current = null;
      return;
    }
    if (x < EDGE_GUARD || x > window.innerWidth - EDGE_GUARD) {
      startRef.current = null;
      return;
    }
    startRef.current = { x, y };
  };
  const onTouchMove = (x: number | undefined, y: number | undefined) => {
    const start = startRef.current;
    if (!start || typeof x !== 'number' || typeof y !== 'number') return;
    const dx = x - start.x;
    const dy = y - start.y;
    if (!lockedAxisRef.current) {
      if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
      lockedAxisRef.current = Math.abs(dx) > Math.abs(dy) * 1.2 ? 'x' : 'y';
    }
    if (lockedAxisRef.current === 'x') {
      setDragging(true);
      setDragX(dx);
    }
  };
  const onTouchEnd = (x: number | undefined, y: number | undefined) => {
    const start = startRef.current;
    const axis = lockedAxisRef.current;
    startRef.current = null;
    lockedAxisRef.current = null;
    setDragging(false);
    setDragX(0);
    if (!start || axis !== 'x' || typeof x !== 'number' || typeof y !== 'number') return;
    const dx = x - start.x;
    if (Math.abs(dx) < MIN_DISTANCE) return;
    if (dx > 0) opts.onSwipeRight?.();
    else opts.onSwipeLeft?.();
  };
  return { dragX, dragging, onTouchStart, onTouchMove, onTouchEnd };
}
