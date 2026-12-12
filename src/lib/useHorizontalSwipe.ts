import { useRef } from 'react';
interface SwipeOptions {
  enabled: boolean;
  onSwipeRight?: () => void;
  onSwipeLeft?: () => void;
}
const EDGE_GUARD = 28;
const MIN_DISTANCE = 60;
export function useHorizontalSwipe(opts: SwipeOptions) {
  const startRef = useRef<{ x: number; y: number } | null>(null);
  const onTouchStart = (x: number | undefined, y: number | undefined) => {
    if (!opts.enabled || typeof x !== 'number' || typeof y !== 'number') {
      startRef.current = null;
      return;
    }
    const maxEdge = window.innerWidth - EDGE_GUARD;
    if (x < EDGE_GUARD || x > maxEdge) {
      startRef.current = null;
      return;
    }
    startRef.current = { x, y };
  };
  const onTouchEnd = (x: number | undefined, y: number | undefined) => {
    const start = startRef.current;
    startRef.current = null;
    if (!start || typeof x !== 'number' || typeof y !== 'number') return;
    const dx = x - start.x;
    const dy = y - start.y;
    if (Math.abs(dx) < MIN_DISTANCE) return;
    if (Math.abs(dx) < Math.abs(dy) * 1.5) return;
    if (dx > 0) opts.onSwipeRight?.();
    else opts.onSwipeLeft?.();
  };
  return { onTouchStart, onTouchEnd };
}
