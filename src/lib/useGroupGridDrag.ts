import { useEffect, useRef, useState } from 'react';
type Slot = { l: number; t: number; w: number; h: number };
type Fn = (fromId: string, toId: string) => void;
const q = (id: string) =>
  document.querySelector<HTMLElement>(`[data-group-id="${id}"]`);
export function useGroupGridDrag(onReorder?: Fn) {
  const [editMode, setEditMode] = useState(false);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const tm = useRef<number | null>(null);
  const lp = useRef(false);
  const dragId = useRef<string | null>(null);
  const pt = useRef<{ x: number; y: number } | null>(null);
  const startPt = useRef<{ x: number; y: number } | null>(null);
  const scroll0 = useRef(0);
  const order = useRef<string[]>([]);
  const initOrder = useRef<string[]>([]);
  const slots = useRef<Slot[]>([]);
  const lastSlot = useRef(-1);
  const clearTimer = () => {
    if (tm.current) clearTimeout(tm.current);
    tm.current = null;
  };
  const getScroll = () =>
    document.querySelector<HTMLElement>('main')?.scrollTop ?? 0;
  const paintDrag = () => {
    const id = dragId.current;
    const p = pt.current;
    const s = startPt.current;
    const el = id ? q(id) : null;
    if (!el || !p || !s) return;
    const dx = p.x - s.x;
    const dy = p.y - s.y + (getScroll() - scroll0.current);
    el.style.transform = `translate3d(${dx}px,${dy}px,0) scale(1.05)`;
  };
  const layoutOthers = (id: string) => {
    order.current.forEach((cid, i) => {
      if (cid === id) return;
      const el = q(cid);
      const from = slots.current[initOrder.current.indexOf(cid)];
      const to = slots.current[i];
      if (!el || !from || !to) return;
      el.style.transition = 'transform 420ms cubic-bezier(.45,0,.55,1)';
      el.style.transform = `translate3d(${to.l - from.l}px,${to.t - from.t}px,0)`;
    });
  };
  const startPress = (x?: number, y?: number) => {
    clearTimer();
    lp.current = false;
    if (x != null && y != null) pt.current = { x, y };
    tm.current = window.setTimeout(() => {
      lp.current = true;
      setEditMode(true);
    }, 420);
  };
  const startDrag = (id: string, x?: number, y?: number) => {
    clearTimer();
    if (x == null || y == null) return;
    pt.current = { x, y };
    tm.current = window.setTimeout(() => {
      const els = [...document.querySelectorAll<HTMLElement>('[data-group-id]')];
      initOrder.current = els.map((e) => e.dataset.groupId || '');
      order.current = [...initOrder.current];
      slots.current = els.map((e) => ({
        l: e.offsetLeft, t: e.offsetTop, w: e.offsetWidth, h: e.offsetHeight,
      }));
      startPt.current = { x, y };
      scroll0.current = getScroll();
      dragId.current = id;
      lastSlot.current = -1;
      setDraggingId(id);
      paintDrag();
    }, 180);
  };
  const moveDrag = (x: number, y: number) => {
    pt.current = { x, y };
    const id = dragId.current;
    const s = startPt.current;
    if (!id || !s) return;
    paintDrag();
    const cur = order.current.indexOf(id);
    const home = slots.current[initOrder.current.indexOf(id)];
    if (cur < 0 || !home) return;
    const ax = home.l + (x - s.x);
    const ay = home.t + (y - s.y) + (getScroll() - scroll0.current);
    let hit = -1;
    let best = 0.5;
    slots.current.forEach((b, i) => {
      if (i === cur) return;
      const ox = Math.max(0, Math.min(ax + home.w, b.l + b.w) - Math.max(ax, b.l));
      const oy = Math.max(0, Math.min(ay + home.h, b.t + b.h) - Math.max(ay, b.t));
      const r = (ox * oy) / Math.max(1, b.w * b.h);
      if (r > best) { best = r; hit = i; }
    });
    if (hit < 0) { lastSlot.current = -1; return; }
    if (hit === lastSlot.current) return;
    lastSlot.current = hit;
    order.current.splice(cur, 1);
    order.current.splice(hit, 0, id);
    layoutOthers(id);
  };
  useEffect(() => {
    if (!draggingId) return;
    const sc = document.querySelector<HTMLElement>('main');
    const block = (e: TouchEvent) => e.preventDefault();
    window.addEventListener('touchmove', block, { passive: false, capture: true });
    let raf = 0;
    const tick = () => {
      const p = pt.current;
      if (p && sc) {
        const r = sc.getBoundingClientRect();
        const d = p.y < r.top + 96 ? -(r.top + 96 - p.y) : p.y > r.bottom - 150 ? p.y - (r.bottom - 150) : 0;
        if (d) {
          const t = Math.min(1.8, Math.abs(d) / 75);
          sc.scrollTop += Math.sign(d) * Math.max(2, Math.round(t * t * 11));
          paintDrag();
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { window.removeEventListener('touchmove', block, { capture: true }); cancelAnimationFrame(raf); };
  }, [draggingId]);
  const endDrag = () => {
    clearTimer();
    const id = dragId.current;
    const toIdx = id ? order.current.indexOf(id) : -1;
    const fromIdx = id ? initOrder.current.indexOf(id) : -1;
    initOrder.current.forEach((cid) => {
      const el = q(cid);
      if (el) { el.style.transition = ''; el.style.transform = ''; }
    });
    dragId.current = null;
    pt.current = null;
    startPt.current = null;
    lastSlot.current = -1;
    setDraggingId(null);
    if (id && onReorder && toIdx >= 0 && toIdx !== fromIdx) {
      const targetId = initOrder.current[toIdx];
      if (targetId && targetId !== id) onReorder(id, targetId);
    }
  };
  const consumeLongPress = () => {
    if (!lp.current) return false;
    lp.current = false;
    return true;
  };
  return { editMode, setEditMode, draggingId, offset: { x: 0, y: 0 }, startPress, clearTimer, startDrag, moveDrag, endDrag, consumeLongPress };
}
