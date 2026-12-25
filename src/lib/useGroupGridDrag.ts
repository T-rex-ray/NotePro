import { useEffect, useLayoutEffect, useRef, useState } from 'react';
export function useGroupGridDrag(
  onReorder?: (from: string, to: string) => void
) {
  const [editMode, setEditMode] = useState(false);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);
  const longFiredRef = useRef(false);
  const dragRef = useRef<string | null>(null);
  const ptRef = useRef<{ x: number; y: number } | null>(null);
  const grabRef = useRef<{ dx: number; dy: number } | null>(null);
  const baseRef = useRef<{ left: number; top: number } | null>(null);
  const lastIdRef = useRef<string | null>(null);
  const lockRef = useRef(0);
  const clearTimer = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = null;
  };
  const place = (id: string, measure = false) => {
    const el = document.querySelector<HTMLElement>(`[data-group-id="${id}"]`);
    const pt = ptRef.current;
    const gr = grabRef.current;
    if (!el || !pt || !gr) return;
    if (measure || !baseRef.current) {
      el.style.transform = '';
      const r = el.getBoundingClientRect();
      baseRef.current = { left: r.left, top: r.top };
    }
    const tx = pt.x - gr.dx - baseRef.current.left;
    const ty = pt.y - gr.dy - baseRef.current.top;
    el.style.transform = `translate3d(${tx}px,${ty}px,0) scale(1.05)`;
  };
  const startPress = (x?: number, y?: number) => {
    clearTimer();
    longFiredRef.current = false;
    if (x != null && y != null) ptRef.current = { x, y };
    timerRef.current = window.setTimeout(() => {
      longFiredRef.current = true;
      setEditMode(true);
    }, 420);
  };
  const startDrag = (id: string, x?: number, y?: number) => {
    clearTimer();
    if (x == null || y == null) return;
    ptRef.current = { x, y };
    timerRef.current = window.setTimeout(() => {
      const el = document.querySelector<HTMLElement>(`[data-group-id="${id}"]`);
      if (!el) return;
      const r = el.getBoundingClientRect();
      grabRef.current = { dx: x - r.left, dy: y - r.top };
      baseRef.current = { left: r.left, top: r.top };
      dragRef.current = id;
      lastIdRef.current = null;
      setDraggingId(id);
      place(id);
    }, 180);
  };
  const moveDrag = (x: number, y: number) => {
    ptRef.current = { x, y };
    const id = dragRef.current;
    if (!id) return;
    place(id);
    if (!onReorder || Date.now() - lockRef.current < 160) return;
    const el = document.querySelector<HTMLElement>(`[data-group-id="${id}"]`);
    if (!el) return;
    const a = el.getBoundingClientRect();
    let best: string | null = null;
    let maxRatio = 0.5;
    document.querySelectorAll<HTMLElement>('[data-group-id]').forEach((c) => {
      const cid = c.dataset.groupId;
      if (!cid || cid === id) return;
      const b = c.getBoundingClientRect();
      const ox = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left));
      const oy = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
      const ratio = (ox * oy) / Math.max(1, b.width * b.height);
      if (ratio > maxRatio) { maxRatio = ratio; best = cid; }
    });
    if (!best) { lastIdRef.current = null; return; }
    if (best !== lastIdRef.current) {
      lastIdRef.current = best;
      lockRef.current = Date.now();
      onReorder(id, best);
    }
  };
  useLayoutEffect(() => {
    if (draggingId) place(draggingId, true);
  });
  useEffect(() => {
    if (!draggingId) return;
    const sc = document.querySelector<HTMLElement>('main');
    const block = (e: TouchEvent) => e.preventDefault();
    window.addEventListener('touchmove', block, { passive: false, capture: true });
    let raf = 0;
    const tick = () => {
      const pt = ptRef.current;
      if (pt && sc) {
        const r = sc.getBoundingClientRect();
        const d = pt.y < r.top + 96 ? -(r.top + 96 - pt.y) : pt.y > r.bottom - 150 ? pt.y - (r.bottom - 150) : 0;
        if (d) {
          const t = Math.min(1.8, Math.abs(d) / 75);
          sc.scrollTop += Math.sign(d) * Math.max(2, Math.round(t * t * 11));
          place(draggingId, true);
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { window.removeEventListener('touchmove', block, { capture: true }); cancelAnimationFrame(raf); };
  }, [draggingId]);
  const endDrag = () => {
    clearTimer();
    dragRef.current = null;
    ptRef.current = null;
    grabRef.current = null;
    baseRef.current = null;
    lastIdRef.current = null;
    setDraggingId(null);
  };
  const consumeLongPress = () => {
    if (!longFiredRef.current) return false;
    longFiredRef.current = false;
    return true;
  };
  return { editMode, setEditMode, draggingId, offset: { x: 0, y: 0 }, startPress, clearTimer, startDrag, moveDrag, endDrag, consumeLongPress };
}
