import { Pencil, X } from 'lucide-react';
import { type GroupMeta } from '../lib/groups';
import GroupIcon from './GroupIcon';
interface GroupTileCardProps {
  group: GroupMeta;
  allGroups: GroupMeta[];
  countText: string;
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
  const dragStyle = p.isDragging
    ? {
        WebkitBackdropFilter: 'blur(8px)',
        backdropFilter: 'blur(8px)',
        transform: `translate3d(${p.dragOffset.x}px, ${p.dragOffset.y}px, 0) scale(1.05)`,
      }
    : { WebkitBackdropFilter: 'blur(8px)', backdropFilter: 'blur(8px)' };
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
      onTouchMove={() => { if (!p.editMode) p.onCancelPress(); }}
      onTouchEnd={() => { if (!p.editMode) p.onCancelPress(); }}
      onTouchCancel={() => { if (!p.editMode) p.onCancelPress(); }}
      onMouseDown={(e) => {
        if (p.editMode) { e.stopPropagation(); p.onStartDrag(e.clientX, e.clientY); }
        else p.onStartPress(e.clientX, e.clientY);
      }}
      onMouseUp={() => { if (!p.editMode) p.onCancelPress(); }}
      onMouseLeave={() => { if (!p.editMode) p.onCancelPress(); }}
      onContextMenu={(e) => e.preventDefault()}
      style={dragStyle}
      className={`relative flex min-h-[120px] cursor-pointer select-none flex-col justify-between rounded-2xl border px-2.5 pt-3 pb-4 text-left ${
        p.isDragging
          ? 'pointer-events-none z-30 border-teal-400/75 bg-gradient-to-b from-white/85 via-teal-50/50 to-teal-100/55 shadow-[0_14px_28px_rgba(13,148,136,0.28),inset_0_2px_3px_rgba(255,255,255,0.95),inset_0_-2.5px_4px_rgba(13,148,136,0.18)] dark:border-teal-400/55 dark:from-teal-900/65 dark:to-slate-950/80 dark:shadow-[0_14px_30px_rgba(0,0,0,0.65)]'
          : p.editMode
          ? 'border-dashed border-teal-400/75 bg-gradient-to-b from-white/65 via-teal-50/35 to-teal-100/45 shadow-[0_3px_8px_rgba(13,148,136,0.16),inset_0_2px_3px_rgba(255,255,255,0.9),inset_0_-2.5px_4px_rgba(13,148,136,0.14)] dark:border-teal-500/55 dark:from-teal-950/55 dark:to-slate-950/70'
          : 'border-teal-300/55 bg-gradient-to-b from-white/60 via-teal-50/30 to-teal-100/40 shadow-[0_3px_8px_rgba(13,148,136,0.16),inset_0_2px_3px_rgba(255,255,255,0.9),inset_0_-2.5px_4px_rgba(13,148,136,0.15)] transition-transform duration-150 active:scale-[0.97] dark:border-teal-600/40 dark:from-teal-950/50 dark:to-slate-950/65 dark:shadow-[0_3px_8px_rgba(0,0,0,0.55)]'
      }`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-2.5 top-1 h-2/5 rounded-2xl bg-gradient-to-b from-white/75 to-transparent dark:from-white/15"
      />
      {p.editMode && canDelete && (
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); p.onDelete(); }}
          onTouchStart={(e) => e.stopPropagation()}
          onMouseDown={(e) => e.stopPropagation()}
          aria-label="Удалить группу"
          className="absolute -top-2 -right-2 z-20 flex h-6 w-6 items-center justify-center rounded-full border border-white/85 bg-gradient-to-b from-red-400 to-red-600 text-white shadow-[0_3px_8px_rgba(220,38,38,0.45),inset_0_1px_1.5px_rgba(255,255,255,0.65)] transition active:scale-90 dark:border-red-300/50"
        >
          <X size={13} strokeWidth={2.8} />
        </button>
      )}
      <div className="relative z-10 flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl border border-teal-300/55 bg-gradient-to-b from-white/70 to-teal-100/50 text-teal-800 shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.9),inset_0_-1.5px_2px_rgba(13,148,136,0.12)] dark:border-teal-600/40 dark:from-teal-900/50 dark:to-teal-950/80 dark:text-teal-300">
        <GroupIcon group={p.group.id} groups={p.allGroups} size={19} />
      </div>
      <div className="relative z-10 mt-3 flex items-end justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-bold text-slate-900 drop-shadow-[0_1px_1px_rgba(255,255,255,0.75)] dark:text-slate-100 dark:drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
            {p.group.label}
          </div>
          <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            {p.countText}
          </div>
        </div>
        {p.editMode && (
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); p.onEdit(); }}
            onTouchStart={(e) => e.stopPropagation()}
            onMouseDown={(e) => e.stopPropagation()}
            aria-label="Редактировать группу"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl border border-teal-300/60 bg-gradient-to-b from-white/75 via-teal-50/40 to-teal-100/50 text-teal-800 shadow-[0_2px_5px_rgba(13,148,136,0.18),inset_0_1px_1.5px_rgba(255,255,255,0.9)] transition active:scale-90 dark:border-teal-600/45 dark:from-teal-900/55 dark:to-slate-950/75 dark:text-teal-200"
          >
            <Pencil size={13} strokeWidth={2.2} />
          </button>
        )}
      </div>
    </div>
  );
}
