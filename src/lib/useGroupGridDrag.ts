import { useEffect, useRef, useState } from 'react';
type Slot = { l: number; t: number; w: number; h: number };
type Fn = (fromId: string, toId: string) => void;
const q = (id: string) => document.querySelector<HTMLElement>(`[data-group-id="${id}"]`);
export function useGroupGridDrag(onReorder?: Fn) {
  const [editMode, setEditMode] = useState(false);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const tm = useRef<number | null>(null);
  const lp = useRef(false);
  const dragId = useRef<string | null>(null);
  const pt = useRef<{ x: number; y: number } | null>(null);
  const startPt = useRef<{ x: number; y: number } | null>(null);
  const scroll0 = useRef(0);
  const initOrder = useRef<string[]>([]);
  const slots = useRef<Slot[]>([]);
  const fromIdx = useRef(-1);
  const targetIdx = useRef(-1);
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
    const el = id ? q(id) : null;
    if (!el || !p || !s) return;
    el.style.transform = `translate3d(${p.x - s.x}px,${p.y - s.y + (getScroll() - scroll0.current)}px,0) scale(1.05)`;
  };
  const showSwap = (prev: number, hit: number) => {
    const home = slots.current[fromIdx.current];
    if (!home) return;
    if (prev >= 0 && prev !== hit) { const oldEl = q(initOrder.current[prev]); if (oldEl) oldEl.style.transform = 'translate3d(0,0,0)'; }
    if (hit >= 0) { const el = q(initOrder.current[hit]); const sl = slots.current[hit]; if (el && sl) el.style.transform = `translate3d(${home.l - sl.l}px,${home.t - sl.t}px,0)`; }
  };
  const startPress = (x?: number, y?: number) => {
    clearTimer(); lp.current = false;
    if (x != null && y != null) pt.current = { x, y };
    tm.current = window.setTimeout(() => { lp.current = true; setEditMode(true); }, 420);
  };
  const startDrag = (id: string, x?: number, y?: number) => {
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
      const els = [...document.querySelectorAll<HTMLElement>('[data-group-id]')];
      initOrder.current = els.map((e) => e.dataset.groupId || '');
      slots.current = els.map((e) => ({ l: e.offsetLeft, t: e.offsetTop, w: e.offsetWidth, h: e.offsetHeight }));
      els.forEach((e) => {
        const isMe = e.dataset.groupId === id;
        e.style.willChange = 'transform';
        e.style.transition = isMe ? 'none' : 'transform 200ms cubic-bezier(.2,0,0,1)';
        if (!isMe) e.style.transform = 'translate3d(0,0,0)';
        else e.style.zIndex = '30';
      });
      fromIdx.current = initOrder.current.indexOf(id);
      targetIdx.current = -1; startPt.current = { x: p.x, y: p.y };
      scroll0.current = getScroll(); dragId.current = id;
      paintDrag(); setDraggingId(id);
    }, 180);
  };
  const moveDrag = (x: number, y: number) => {
    pt.current = { x, y };
    const id = dragId.current; const s = startPt.current; const home = slots.current[fromIdx.current];
    if (!id || !s || !home) return;
    paintDrag();
    const ax = home.l + (x - s.x);
    const ay = home.t + (y - s.y) + (getScroll() - scroll0.current);
    const prev = targetIdx.current; let hit = -1; let best = 0.52;
    const ratioOf = (b: Slot) => {
      const ox = Math.max(0, Math.min(ax + home.w, b.l + b.w) - Math.max(ax, b.l));
      const oy = Math.max(0, Math.min(ay + home.h, b.t + b.h) - Math.max(ay, b.t));
      return (ox * oy) / Math.max(1, b.w * b.h);
    };
    slots.current.forEach((b, i) => { if (i !== fromIdx.current) { const r = ratioOf(b); if (r > best) { best = r; hit = i; } } });
    if (hit < 0 && prev >= 0 && slots.current[prev] && ratioOf(slots.current[prev]) > 0.45) hit = prev;
    if (hit === prev) return;
    targetIdx.current = hit; showSwap(prev, hit);
  };
  const endDrag = () => {
    clearTimer();
    const id = dragId.current;
    if (!id) return;
    const hit = targetIdx.current; const home = slots.current[fromIdx.current];
    const dest = hit >= 0 ? slots.current[hit] : home;
    const targetId = hit >= 0 ? initOrder.current[hit] : '';
    const p = pt.current; const s = startPt.current; const ds = getScroll() - scroll0.current;
    dragId.current = null; pt.current = null; startPt.current = null; fromIdx.current = -1; targetIdx.current = -1;
    initOrder.current.forEach((cid) => {
      const el = q(cid);
      if (el) { el.style.transition = 'none'; el.style.transform = ''; el.style.willChange = ''; el.style.zIndex = ''; }
    });
    const active = q(id);
    if (active && home && dest && p && s) {
      const fx = p.x - s.x - (dest.l - home.l);
      const fy = p.y - s.y + ds - (dest.t - home.t);
      active.style.zIndex = '30';
      const a = active.animate([{ transform: `translate3d(${fx}px,${fy}px,0) scale(1.05)` }, { transform: 'translate3d(0,0,0) scale(1)' }], { duration: 130, easing: 'cubic-bezier(.2,0,0,1)' });
      a.onfinish = () => { active.style.zIndex = ''; };
    }
    setDraggingId(null);
    if (onReorder && targetId && targetId !== id) onReorder(id, targetId);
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
  return { editMode, setEditMode, draggingId, offset: { x: 0, y: 0 }, startPress, clearTimer, startDrag, moveDrag, endDrag, consumeLongPress };
}
