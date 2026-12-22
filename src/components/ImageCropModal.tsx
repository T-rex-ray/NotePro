import { useEffect, useRef, useState } from 'react';
import { Check, X } from 'lucide-react';
interface ImageCropModalProps {
  src: string | null;
  onCancel: () => void;
  onApply: (dataUrl: string) => void;
}
const BOX = 240;
export default function ImageCropModal({ src, onCancel, onApply }: ImageCropModalProps) {
  const [nat, setNat] = useState({ w: 1, h: 1 });
  const [zoom, setZoom] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{ x: number; y: number; px: number; py: number } | null>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  useEffect(() => {
    setZoom(1);
    setPos({ x: 0, y: 0 });
  }, [src]);
  if (!src) return null;
  const baseScale = Math.max(BOX / nat.w, BOX / nat.h);
  const scale = baseScale * zoom;
  const clamp = (x: number, y: number, z: number) => {
    const s = baseScale * z;
    const maxX = Math.max(0, (nat.w * s - BOX) / 2);
    const maxY = Math.max(0, (nat.h * s - BOX) / 2);
    return {
      x: Math.max(-maxX, Math.min(maxX, x)),
      y: Math.max(-maxY, Math.min(maxY, y)),
    };
  };
  const applyCrop = () => {
    const img = imgRef.current;
    if (!img) return;
    const out = 256;
    const canvas = document.createElement('canvas');
    canvas.width = out;
    canvas.height = out;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const drawW = nat.w * scale;
    const drawH = nat.h * scale;
    const dx = (BOX - drawW) / 2 + pos.x;
    const dy = (BOX - drawH) / 2 + pos.y;
    const k = out / BOX;
    ctx.drawImage(img, dx * k, dy * k, drawW * k, drawH * k);
    onApply(canvas.toDataURL('image/webp', 0.85));
  };
  return (
    <div
      onClick={onCancel}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/65 px-5 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xs rounded-3xl border border-teal-300/60 bg-white/95 p-4 shadow-2xl dark:border-teal-700/50 dark:bg-slate-900/95"
      >
        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm font-bold text-slate-900 dark:text-slate-100">Область фото</span>
          <button type="button" onClick={onCancel} aria-label="Отмена" className="rounded-full p-1 text-slate-400">
            <X size={18} />
          </button>
        </div>
        <div
          style={{ width: BOX, height: BOX }}
          onTouchStart={(e) => {
            const t = e.touches.item(0);
            if (t) dragRef.current = { x: t.clientX, y: t.clientY, px: pos.x, py: pos.y };
          }}
          onTouchMove={(e) => {
            const t = e.touches.item(0);
            if (!t || !dragRef.current) return;
            setPos(clamp(dragRef.current.px + t.clientX - dragRef.current.x, dragRef.current.py + t.clientY - dragRef.current.y, zoom));
          }}
          onTouchEnd={() => { dragRef.current = null; }}
          onMouseDown={(e) => { dragRef.current = { x: e.clientX, y: e.clientY, px: pos.x, py: pos.y }; }}
          onMouseMove={(e) => {
            if (!dragRef.current) return;
            setPos(clamp(dragRef.current.px + e.clientX - dragRef.current.x, dragRef.current.py + e.clientY - dragRef.current.y, zoom));
          }}
          onMouseUp={() => { dragRef.current = null; }}
          onMouseLeave={() => { dragRef.current = null; }}
          className="relative mx-auto touch-none overflow-hidden rounded-2xl border-2 border-teal-400/80 bg-slate-900 select-none"
        >
          <img
            ref={imgRef}
            src={src}
            alt=""
            draggable={false}
            onLoad={(e) => setNat({ w: e.currentTarget.naturalWidth || 1, h: e.currentTarget.naturalHeight || 1 })}
            style={{
              width: nat.w * scale,
              height: nat.h * scale,
              maxWidth: 'none',
              transform: `translate(calc(-50% + ${pos.x}px), calc(-50% + ${pos.y}px))`,
            }}
            className="pointer-events-none absolute top-1/2 left-1/2"
          />
        </div>
        <input
          type="range"
          min={1}
          max={3}
          step={0.02}
          value={zoom}
          onChange={(e) => {
            const z = Number(e.target.value);
            setZoom(z);
            setPos((prev) => clamp(prev.x, prev.y, z));
          }}
          className="mt-4 w-full accent-teal-600"
        />
        <div className="mt-3 flex justify-end gap-2">
          <button type="button" onClick={onCancel} className="rounded-xl px-3 py-1.5 text-xs font-medium text-slate-500">
            Отмена
          </button>
          <button type="button" onClick={applyCrop} className="inline-flex items-center gap-1 rounded-xl bg-teal-600 px-3.5 py-1.5 text-xs font-semibold text-white active:scale-95">
            <Check size={14} />
            <span>Готово</span>
          </button>
        </div>
      </div>
    </div>
  );
}
