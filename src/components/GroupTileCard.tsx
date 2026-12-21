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
        if (p.editMode) {
          e.stopPropagation();
          p.onStartDrag(t?.clientX, t?.clientY);
        } else {
          p.onStartPress(t?.clientX, t?.clientY);
        }
      }}
      onTouchMove={() => { if (!p.editMode) p.onCancelPress(); }}
      onTouchEnd={() => { if (!p.editMode) p.onCancelPress(); }}
      onTouchCancel={() => { if (!p.editMode) p.onCancelPress(); }}
      onMouseDown={(e) => {
        if (p.editMode) {
          e.stopPropagation();
          p.onStartDrag(e.clientX, e.clientY);
        } else {
          p.onStartPress(e.clientX, e.clientY);
        }
      }}
      onMouseUp={() => { if (!p.editMode) p.onCancelPress(); }}
      onMouseLeave={() => { if (!p.editMode) p.onCancelPress(); }}
      onContextMenu={(e) => e.preventDefault()}
      style={dragStyle}
      className={`relative flex min-h-[124px] cursor-pointer select-none flex-col justify-between overflow-hidden rounded-2xl border p-4 text-left ${
        p.isDragging
          ? 'pointer-events-none z-30 border-teal-500 bg-white/95 shadow-2xl dark:border-teal-400 dark:bg-slate-800/95'
          : p.editMode
          ? 'border-dashed border-teal-400/80 bg-white/75 shadow-md transition-colors duration-150 dark:border-teal-500/60 dark:bg-slate-900/75'
          : 'border-teal-300/55 bg-white/60 shadow-[0_4px_16px_rgba(13,148,136,0.12),inset_0_1.5px_2px_rgba(255,255,255,0.85)] transition-transform duration-150 active:scale-[0.97] dark:border-teal-700/45 dark:bg-slate-900/60 dark:shadow-[0_6px_18px_rgba(0,0,0,0.45)]'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl border border-teal-300/50 bg-teal-100/70 text-teal-800 dark:border-teal-600/40 dark:bg-teal-950/80 dark:text-teal-300">
          <GroupIcon group={p.group.id} groups={p.allGroups} size={22} />
        </div>
        {p.editMode && canDelete && (
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); p.onDelete(); }}
            onTouchStart={(e) => e.stopPropagation()}
            onMouseDown={(e) => e.stopPropagation()}
            aria-label="Удалить группу"
            className="flex h-7 w-7 items-center justify-center rounded-full bg-red-500/90 text-white shadow-sm transition active:scale-90"
          >
            <X size={15} strokeWidth={2.5} />
          </button>
        )}
      </div>
      <div className="mt-4 flex items-end justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="truncate text-base font-bold text-slate-900 dark:text-slate-100">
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
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl border border-teal-300/70 bg-teal-100/90 text-teal-800 shadow-xs transition active:scale-90 dark:border-teal-700/60 dark:bg-teal-950 dark:text-teal-200"
          >
            <Pencil size={13} strokeWidth={2.2} />
          </button>
        )}
      </div>
    </div>
  );
}

