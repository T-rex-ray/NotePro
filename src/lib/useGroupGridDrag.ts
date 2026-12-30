import { useEffect, useRef, useState } from 'react';
export type SlotBox = { x: number; y: number; w: number; h: number };
type Fn = (fromId: string, toId: string) => void;
const q = (id: string) => document.querySelector<HTMLElement>(`[data-slot-id="${id}"]`);
export function calcSlots(count: number, width: number, cols: number): { slots: SlotBox[]; height: number } {
  const gap = cols === 2 ? 16 : cols === 3 ? 12 : 10;
  const pad = cols === 2 ? 8 : cols === 3 ? 4 : 2;
  const w = Math.max(40, (width - pad * 2 - gap * (cols - 1)) / cols);
  const h = w + (cols === 4 ? 20 : 22);
  const slots: SlotBox[] = [];
  for (let i = 0; i < count; i++) {
    slots.push({ x: pad + (i % cols) * (w + gap), y: Math.floor(i / cols) * (h + gap), w, h });
  }
  const rows = Math.max(1, Math.ceil(count / cols));
  return { slots, height: rows * h + (rows - 1) * gap };
}
export function useGroupGridDrag(onReorder?: Fn) {
  const [editMode, setEditMode] = useState(false);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const tm = useRef<number | null>(null);
  const lp = useRef(false);
  const dragId = useRef<string | null>(null);
  const pt = useRef<{ x: number; y: number } | null>(null);
  const startPt = useRef<{ x: number; y: number } | null>(null);
  const scroll0 = useRef(0);
  const initIds = useRef<string[]>([]);
  const orderRef = useRef<string[]>([]);
  const slotsRef = useRef<SlotBox[]>([]);
  const fromIdx = useRef(-1);
  const curIdx = useRef(-1);
  const unwatch = useRef<(() => void) | null>(null);
  const endRef = useRef<() => void>(() => {});
  const clearTimer = () => {
    if (tm.current) clearTimeout(tm.current);
    tm.current = null;
    if (unwatch.current) { unwatch.current(); unwatch.current = null; }
  };
  const getScroll = () => document.querySelector<HTMLElement>('main')?.scrollTop ?? 0;
  const paintDrag = () => {
    const id = dragId.current; const p = pt.current; const s = startPt.current;
    const home = slotsRef.current[fromIdx.current]; const el = id ? q(id) : null;
    if (!el || !p || !s || !home) return;
    el.style.transform = `translate3d(${home.x + (p.x - s.x)}px,${home.y + (p.y - s.y) + (getScroll() - scroll0.current)}px,0) scale(1.05)`;
  };
  const layoutOthers = (id: string) => {
    orderRef.current.forEach((cid, i) => {
      if (cid === id) return;
      const el = q(cid); const sl = slotsRef.current[i];
      if (el && sl) el.style.transform = `translate3d(${sl.x}px,${sl.y}px,0)`;
    });
  };
  const startPress = (x?: number, y?: number) => {
    clearTimer(); lp.current = false;
    if (x != null && y != null) pt.current = { x, y };
    tm.current = window.setTimeout(() => { lp.current = true; setEditMode(true); }, 420);
  };
  const startDrag = (id: string, x: number | undefined, y: number | undefined, ids: string[], slots: SlotBox[]) => {
    clearTimer();
    if (x == null || y == null) return;
    pt.current = { x, y };
    const x0 = x; const y0 = y; const sc0 = getScroll();
    const watch = (e: TouchEvent) => {
      const t = e.touches.item(0);
      if (!t) return;
      pt.current = { x: t.clientX, y: t.clientY };
      if (Math.hypot(t.clientX - x0, t.clientY - y0) > 7 || Math.abs(getScroll() - sc0) > 1) clearTimer();
    };
    window.addEventListener('touchmove', watch, { passive: true, capture: true });
    unwatch.current = () => window.removeEventListener('touchmove', watch, { capture: true });
    tm.current = window.setTimeout(() => {
      if (unwatch.current) { unwatch.current(); unwatch.current = null; }
      const p = pt.current;
      if (!p || Math.abs(getScroll() - sc0) > 1) return;
      initIds.current = ids; orderRef.current = [...ids]; slotsRef.current = slots;
      const start = ids.indexOf(id);
      fromIdx.current = start; curIdx.current = start;
      startPt.current = { x: p.x, y: p.y }; scroll0.current = getScroll(); dragId.current = id;
      ids.forEach((cid) => {
        const el = q(cid);
        if (!el) return;
        el.style.willChange = 'transform';
        el.style.transition = cid === id ? 'none' : 'transform 220ms cubic-bezier(.22,1,.36,1)';
        if (cid === id) el.style.zIndex = '30';
      });
      paintDrag(); setDraggingId(id);
    }, 180);
  };
  const moveDrag = (x: number, y: number) => {
    pt.current = { x, y };
    const id = dragId.current; const s = startPt.current; const home = slotsRef.current[fromIdx.current];
    if (!id || !s || !home) return;
    paintDrag();
    const ax = home.x + (x - s.x);
    const ay = home.y + (y - s.y) + (getScroll() - scroll0.current);
    const cur = curIdx.current; let hit = -1; let best = 0.5;
    slotsRef.current.forEach((b, i) => {
      if (i === cur) return;
      const ox = Math.max(0, Math.min(ax + home.w, b.x + b.w) - Math.max(ax, b.x));
      const oy = Math.max(0, Math.min(ay + home.h, b.y + b.h) - Math.max(ay, b.y));
      const r = (ox * oy) / Math.max(1, b.w * b.h);
      if (r > best) { best = r; hit = i; }
    });
    if (hit < 0 || hit === cur) return;
    orderRef.current.splice(cur, 1); orderRef.current.splice(hit, 0, id);
    curIdx.current = hit; layoutOthers(id);
  };
  const endDrag = () => {
    clearTimer();
    const id = dragId.current;
    if (!id) return;
    const from = fromIdx.current; const to = curIdx.current;
    const finalOrder = [...orderRef.current]; const finalSlots = [...slotsRef.current];
    const dest = finalSlots[to >= 0 ? to : from]; const active = q(id);
    dragId.current = null; pt.current = null; startPt.current = null; fromIdx.current = -1; curIdx.current = -1;
    if (active && dest) {
      active.style.transition = 'transform 180ms cubic-bezier(.22,1,.36,1)';
      active.style.transform = `translate3d(${dest.x}px,${dest.y}px,0) scale(1)`;
    }
    window.setTimeout(() => {
      finalOrder.forEach((cid, i) => {
        const el = q(cid); const sl = finalSlots[i];
        if (el && sl) { el.style.transition = ''; el.style.willChange = ''; el.style.zIndex = ''; el.style.transform = `translate3d(${sl.x}px,${sl.y}px,0)`; }
      });
      setDraggingId(null);
      if (onReorder && to >= 0 && to !== from) {
        const step = to > from ? 1 : -1;
        for (let i = from; i !== to; i += step) onReorder(initIds.current[i + step], id);
      }
    }, 185);
  };
  endRef.current = endDrag;
  useEffect(() => {
    if (!draggingId) return;
    const sc = document.querySelector<HTMLElement>('main');
    if (sc) { sc.style.touchAction = 'none'; sc.style.overflowY = 'hidden'; }
    const block = (e: TouchEvent) => e.preventDefault();
    const onUp = () => endRef.current();
    window.addEventListener('touchmove', block, { passive: false, capture: true });
    window.addEventListener('touchend', onUp, { capture: true });
    window.addEventListener('touchcancel', onUp, { capture: true });
    let raf = 0;
    const tick = () => {
      const p = pt.current;
      if (p && sc) {
        const r = sc.getBoundingClientRect();
        const d = p.y < r.top + 96 ? -(r.top + 96 - p.y) : p.y > r.bottom - 150 ? p.y - (r.bottom - 150) : 0;
        if (d) { const t = Math.min(1.8, Math.abs(d) / 75); sc.scrollTop += Math.sign(d) * Math.max(2, Math.round(t * t * 11)); paintDrag(); }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      if (sc) { sc.style.touchAction = ''; sc.style.overflowY = ''; }
      window.removeEventListener('touchmove', block, { capture: true });
      window.removeEventListener('touchend', onUp, { capture: true });
      window.removeEventListener('touchcancel', onUp, { capture: true });
      cancelAnimationFrame(raf);
    };
  }, [draggingId]);
  const consumeLongPress = () => { if (!lp.current) return false; lp.current = false; return true; };
  return { editMode, setEditMode, draggingId, startPress, clearTimer, startDrag, moveDrag, endDrag, consumeLongPress };
}
