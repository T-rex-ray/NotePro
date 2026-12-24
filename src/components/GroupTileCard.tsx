import { Pencil, X } from 'lucide-react';
import { type GroupColumns, type GroupMeta } from '../lib/groups';
import GroupIcon from './GroupIcon';
interface GroupTileCardProps {
  group: GroupMeta;
  allGroups: GroupMeta[];
  count?: number;
  countText?: string;
  columns?: GroupColumns;
  editMode: boolean;
  isDragging: boolean;
  dragOffset: { x: number; y: number };
  onTap: () => void;
  onStartPress: (x?: number, y?: number) => void;
  onCancelPress: () => void;
  onStartDrag: (x?: number, y?: number) => void;
  onEdit: () => void;
  onDelete: () => void;
}
export default function GroupTileCard(p: GroupTileCardProps) {
  const canDelete = p.group.id !== 'other';
  const cols = p.columns ?? 2;
  const num = p.count ?? parseInt(p.countText ?? '0', 10) ?? 0;
  const iconBox = cols === 2 ? 'h-14 w-14' : cols === 3 ? 'h-10 w-10' : 'h-8 w-8';
  const iconSize = cols === 2 ? 28 : cols === 3 ? 20 : 16;
  const cornerSize = cols === 2 ? 'h-7 w-7' : cols === 3 ? 'h-6 w-6' : 'h-5 w-5';
  const cornerIcon = cols === 2 ? 13 : cols === 3 ? 11 : 9;
  const dragStyle = p.isDragging
    ? { transform: `translate3d(${p.dragOffset.x}px, ${p.dragOffset.y}px, 0) scale(1.05)` }
    : undefined;
  return (
    <div
      data-group-id={p.group.id}
      role="button"
      tabIndex={0}
      onClick={(e) => { e.stopPropagation(); p.onTap(); }}
      onTouchStart={(e) => {
        const t = e.touches.item(0);
        if (p.editMode) { e.stopPropagation(); p.onStartDrag(t?.clientX, t?.clientY); }
        else p.onStartPress(t?.clientX, t?.clientY);
      }}
            onTouchMove={() => { if (!p.isDragging) p.onCancelPress(); }}
      onTouchEnd={() => { if (!p.isDragging) p.onCancelPress(); }}
      onTouchCancel={() => { if (!p.isDragging) p.onCancelPress(); }}
      onMouseDown={(e) => {
        if (p.editMode) { e.stopPropagation(); p.onStartDrag(e.clientX, e.clientY); }
        else p.onStartPress(e.clientX, e.clientY);
      }}
      onMouseUp={() => { if (!p.editMode) p.onCancelPress(); }}
      onMouseLeave={() => { if (!p.editMode) p.onCancelPress(); }}
      onContextMenu={(e) => e.preventDefault()}
      style={dragStyle}
      className={`relative flex cursor-pointer select-none flex-col items-center ${
        p.isDragging ? 'pointer-events-none z-30' : 'transition-transform duration-150 active:scale-[0.97]'
      }`}
    >
      <div
        style={{ WebkitBackdropFilter: 'blur(8px)', backdropFilter: 'blur(8px)' }}
        className={`relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl border ${
          p.isDragging
            ? 'border-teal-400/75 bg-gradient-to-b from-white/85 via-teal-50/50 to-teal-100/55 shadow-[0_14px_28px_rgba(13,148,136,0.28),inset_0_2px_3px_rgba(255,255,255,0.95),inset_0_-2.5px_4px_rgba(13,148,136,0.18)] dark:border-teal-400/55 dark:from-teal-900/65 dark:to-slate-950/80'
            : p.editMode
            ? 'border-dashed border-teal-400/75 bg-gradient-to-b from-white/65 via-teal-50/35 to-teal-100/45 shadow-[0_3px_8px_rgba(13,148,136,0.16),inset_0_2px_3px_rgba(255,255,255,0.9),inset_0_-2.5px_4px_rgba(13,148,136,0.14)] dark:border-teal-500/55 dark:from-teal-950/55 dark:to-slate-950/70'
            : 'border-teal-300/55 bg-gradient-to-b from-white/60 via-teal-50/30 to-teal-100/40 shadow-[0_3px_8px_rgba(13,148,136,0.16),inset_0_2px_3px_rgba(255,255,255,0.9),inset_0_-2.5px_4px_rgba(13,148,136,0.15)] dark:border-teal-600/40 dark:from-teal-950/50 dark:to-slate-950/65 dark:shadow-[0_3px_8px_rgba(0,0,0,0.55)]'
        }`}
      >
        {p.group.image ? (
          <img
            src={p.group.image}
            alt={p.group.label}
            draggable={false}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <div className={`relative z-10 flex items-center justify-center overflow-hidden rounded-xl border border-teal-300/55 bg-gradient-to-b from-white/70 to-teal-100/50 text-teal-800 shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.9),inset_0_-1.5px_2px_rgba(13,148,136,0.12)] dark:border-teal-600/40 dark:from-teal-900/50 dark:to-teal-950/80 dark:text-teal-300 ${iconBox}`}>
            <GroupIcon group={p.group.id} groups={p.allGroups} size={iconSize} />
          </div>
        )}
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-2.5 top-1 z-10 h-2/5 rounded-2xl bg-gradient-to-b from-white/60 to-transparent dark:from-white/15" />
        <span
          aria-label={`Заметок: ${num}`}
          style={{ WebkitBackdropFilter: 'blur(6px)', backdropFilter: 'blur(6px)' }}
          className={`absolute bottom-0 left-0 z-20 flex items-center justify-center overflow-hidden rounded-tr-xl rounded-bl-2xl border-t border-r border-teal-300/55 bg-gradient-to-b from-white/45 via-teal-50/25 to-teal-100/30 font-bold text-teal-950 shadow-[0_2px_5px_rgba(13,148,136,0.14),inset_0_1.5px_2px_rgba(255,255,255,0.75),inset_0_-2px_3px_rgba(13,148,136,0.1)] dark:border-teal-500/40 dark:from-slate-900/45 dark:via-teal-950/35 dark:to-slate-950/50 dark:text-teal-100 ${
            cols === 4 ? 'h-5 min-w-[18px] px-1 text-[9px]' : cols === 3 ? 'h-5.5 min-w-[20px] px-1 text-[10px]' : 'h-6 min-w-[24px] px-1.5 text-[11px]'
          }`}
        >
          {num}
        </span>
        {p.editMode && canDelete && (
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); p.onDelete(); }}
            onTouchStart={(e) => e.stopPropagation()}
            onMouseDown={(e) => e.stopPropagation()}
            aria-label="Удалить группу"
            style={{ WebkitBackdropFilter: 'blur(6px)', backdropFilter: 'blur(6px)' }}
            className={`absolute top-0 right-0 z-20 flex items-center justify-center overflow-hidden rounded-tr-2xl rounded-bl-xl border-b border-l border-rose-400/65 bg-gradient-to-b from-white/55 via-rose-300/50 to-rose-400/55 text-rose-700 shadow-[0_2px_6px_rgba(244,63,94,0.22),inset_0_1.5px_2px_rgba(255,255,255,0.85),inset_0_-2px_3px_rgba(244,63,94,0.2)] transition active:scale-90 dark:border-rose-400/50 dark:from-rose-400/35 dark:via-rose-500/30 dark:to-slate-950/60 dark:text-rose-200 dark:shadow-[0_2px_6px_rgba(0,0,0,0.5)] ${cornerSize}`}
          >
            <span aria-hidden="true" className="pointer-events-none absolute inset-x-0.5 top-0.5 h-1/2 rounded-full bg-gradient-to-b from-white/75 to-transparent dark:from-white/15" />
            <X size={cornerIcon} strokeWidth={2.5} className="relative z-10" />
          </button>
        )}
        {p.editMode && (
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); p.onEdit(); }}
            onTouchStart={(e) => e.stopPropagation()}
            onMouseDown={(e) => e.stopPropagation()}
            aria-label="Редактировать группу"
            style={{ WebkitBackdropFilter: 'blur(6px)', backdropFilter: 'blur(6px)' }}
            className={`absolute right-0 bottom-0 z-20 flex items-center justify-center overflow-hidden rounded-tl-xl rounded-br-2xl border-t border-l border-teal-300/55 bg-gradient-to-b from-white/60 via-teal-50/35 to-teal-100/40 text-teal-800 shadow-[0_2px_5px_rgba(13,148,136,0.14),inset_0_1.5px_2px_rgba(255,255,255,0.9),inset_0_-2px_3px_rgba(13,148,136,0.12)] transition active:scale-90 dark:border-teal-600/40 dark:from-teal-900/45 dark:to-slate-950/55 dark:text-teal-200 dark:shadow-[0_2px_6px_rgba(0,0,0,0.5)] ${cornerSize}`}
          >
            <span aria-hidden="true" className="pointer-events-none absolute inset-x-0.5 top-0.5 h-1/2 rounded-full bg-gradient-to-b from-white/75 to-transparent dark:from-white/15" />
            <Pencil size={cornerIcon} strokeWidth={2.3} className="relative z-10" />
          </button>
        )}
      </div>
      <div className={`mt-1.5 w-full truncate px-0.5 text-center font-semibold text-slate-800 dark:text-slate-100 ${cols === 4 ? 'text-[10px]' : 'text-xs'}`}>
        {p.group.label}
      </div>
    </div>
  );
}
