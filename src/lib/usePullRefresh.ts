import { useRef } from 'react';
export function usePullRefresh(onPullShort: () => void) {
  const mainRef = useRef<HTMLElement>(null);
  const startYRef = useRef<number | null>(null);
  const onTouchStart = (y: number | undefined) => {
    if ((mainRef.current?.scrollTop ?? 0) <= 2 && typeof y === 'number') {
      startYRef.current = y;
    } else {
      startYRef.current = null;
    }
  };
  const onTouchEnd = (y: number | undefined) => {
    if (startYRef.current === null) return;
    const deltaY = (y ?? startYRef.current) - startYRef.current;
    startYRef.current = null;
    if (deltaY > 115) {
      if (navigator.vibrate) navigator.vibrate(25);
      window.location.reload();
    } else if (deltaY > 45) {
      onPullShort();
    }
  };
  return { mainRef, onTouchStart, onTouchEnd };
}
