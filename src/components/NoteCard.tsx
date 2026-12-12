import { useRef } from 'react';
import {
  formatDateTime,
  NOTE_COLORS,
  notePreview,
  noteTitle,
  type Note,
  type ViewMode,
} from '../lib/notes';
import GroupIcon from './GroupIcon';
interface NoteCardProps {
  note: Note;
  selected: boolean;
  multiSelectMode: boolean;
  viewMode: ViewMode;
  onOpen: (id: string) => void;
  onLongPress: (id: string) => void;
  onPressGroup?: (note: Note) => void;
}
export default function NoteCard(p: NoteCardProps) {
  const timerRef = useRef<number | null>(null);
  const longFiredRef = useRef(false);
  const colorMeta =
    NOTE_COLORS.find((c) => c.id === (p.note.color ?? 'default')) ??
    NOTE_COLORS[0];
  const isCompact = p.viewMode === 'grid';
  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };
  const startPress = () => {
    longFiredRef.current = false;
    clearTimer();
    timerRef.current = window.setTimeout(() => {
      longFiredRef.current = true;
      p.onLongPress(p.note.id);
    }, 420);
  };
  const handleClick = () => {
    if (longFiredRef.current) {
      longFiredRef.current = false;
      return;
    }
    p.onOpen(p.note.id);
  };
  const handleGroupClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (p.multiSelectMode) {
      p.onOpen(p.note.id);
      return;
    }
    p.onPressGroup?.(p.note);
  };
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={handleClick}
      onTouchStart={startPress}
      onTouchEnd={clearTimer}
      onTouchMove={clearTimer}
      onTouchCancel={clearTimer}
      onMouseDown={startPress}
      onMouseUp={clearTimer}
      onMouseLeave={clearTimer}
      onContextMenu={(e) => e.preventDefault()}
      className={`relative overflow-hidden rounded-2xl border select-none transition active:scale-[0.99] ${
        isCompact ? 'p-2.5' : 'px-3.5 py-2.5'
      } ${
        p.selected
          ? 'border-teal-500 bg-teal-50/90 dark:border-teal-400 dark:bg-teal-950/70'
          : 'border-slate-200/80 bg-white/85 dark:border-slate-800 dark:bg-slate-900/80'
      }`}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-y-0 left-0 w-1 ${colorMeta.stripe}`}
      />
      <div className="pl-1.5">
        <div
          className={`truncate font-semibold text-slate-900 dark:text-slate-100 ${
            isCompact ? 'text-xs' : 'text-sm'
          }`}
        >
          {noteTitle(p.note)}
        </div>
        {p.viewMode !== 'list' && notePreview(p.note) && (
          <div
            className={`mt-0.5 text-slate-500 dark:text-slate-400 ${
              isCompact ? 'line-clamp-2 text-[11px]' : 'truncate text-xs'
            }`}
          >
            {notePreview(p.note)}
          </div>
        )}
        <div className="mt-1.5 flex items-center justify-between gap-2">
          <span className="truncate text-[10px] text-slate-400 dark:text-slate-500">
            {formatDateTime(p.note.updatedAt)}
          </span>
          <button
            type="button"
            onClick={handleGroupClick}
            onTouchStart={(e) => e.stopPropagation()}
            onMouseDown={(e) => e.stopPropagation()}
            aria-label="Группа заметки"
            className="shrink-0 rounded-md p-0.5 text-teal-700/65 transition hover:bg-teal-100/70 active:scale-90 dark:text-teal-300/65 dark:hover:bg-teal-950"
          >
            <GroupIcon group={p.note.group} size={12} />
          </button>
        </div>
      </div>
    </div>
  );
}
