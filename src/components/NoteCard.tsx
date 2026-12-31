import { useRef } from 'react';
import { type GroupMeta } from '../lib/groups';
import { formatDateTime, notePreview, noteTitle, type Note, type NoteColor, type ViewMode } from '../lib/notes';
import GroupIcon from './GroupIcon';
interface NoteCardProps {
  note: Note; groups?: GroupMeta[]; selected: boolean; multiSelectMode: boolean;
  viewMode: ViewMode; onOpen: (id: string) => void;
  onLongPress: (id: string) => void; onPressGroup?: (note: Note) => void;
}
const GLASS_TINT: Record<NoteColor, string> = {
  default: 'border-teal-300/60 from-white/55 via-teal-100/40 to-teal-200/45 shadow-[0_2px_6px_rgba(13,148,136,0.16),inset_0_1.5px_2px_rgba(255,255,255,0.85),inset_0_-2px_3px_rgba(13,148,136,0.14)] dark:border-teal-500/45 dark:from-teal-500/30 dark:via-teal-600/25 dark:to-slate-950/60',
  red: 'border-rose-400/65 from-white/55 via-rose-300/50 to-rose-400/55 shadow-[0_2px_6px_rgba(244,63,94,0.22),inset_0_1.5px_2px_rgba(255,255,255,0.85),inset_0_-2px_3px_rgba(244,63,94,0.2)] dark:border-rose-400/50 dark:from-rose-400/35 dark:via-rose-500/30 dark:to-slate-950/60',
  orange: 'border-orange-400/65 from-white/55 via-orange-300/50 to-orange-400/55 shadow-[0_2px_6px_rgba(249,115,22,0.22),inset_0_1.5px_2px_rgba(255,255,255,0.85),inset_0_-2px_3px_rgba(249,115,22,0.2)] dark:border-orange-400/50 dark:from-orange-400/35 dark:via-orange-500/30 dark:to-slate-950/60',
  yellow: 'border-amber-400/65 from-white/55 via-amber-200/55 to-amber-400/50 shadow-[0_2px_6px_rgba(245,158,11,0.22),inset_0_1.5px_2px_rgba(255,255,255,0.85),inset_0_-2px_3px_rgba(245,158,11,0.2)] dark:border-amber-400/50 dark:from-amber-400/35 dark:via-amber-500/30 dark:to-slate-950/60',
  green: 'border-emerald-400/65 from-white/55 via-emerald-300/50 to-emerald-400/55 shadow-[0_2px_6px_rgba(16,185,129,0.22),inset_0_1.5px_2px_rgba(255,255,255,0.85),inset_0_-2px_3px_rgba(16,185,129,0.2)] dark:border-emerald-400/50 dark:from-emerald-400/35 dark:via-emerald-500/30 dark:to-slate-950/60',
  blue: 'border-blue-400/65 from-white/55 via-blue-300/50 to-blue-400/55 shadow-[0_2px_6px_rgba(59,130,246,0.22),inset_0_1.5px_2px_rgba(255,255,255,0.85),inset_0_-2px_3px_rgba(59,130,246,0.2)] dark:border-blue-400/50 dark:from-blue-400/35 dark:via-blue-500/30 dark:to-slate-950/60',
  purple: 'border-purple-400/65 from-white/55 via-purple-300/50 to-purple-400/55 shadow-[0_2px_6px_rgba(168,85,247,0.22),inset_0_1.5px_2px_rgba(255,255,255,0.85),inset_0_-2px_3px_rgba(168,85,247,0.2)] dark:border-purple-400/50 dark:from-purple-400/35 dark:via-purple-500/30 dark:to-slate-950/60',
  charcoal: 'border-slate-500/65 from-white/45 via-slate-400/45 to-slate-600/50 shadow-[0_2px_6px_rgba(51,65,85,0.24),inset_0_1.5px_2px_rgba(255,255,255,0.75),inset_0_-2px_3px_rgba(15,23,42,0.25)] dark:border-slate-500/55 dark:from-slate-600/45 dark:via-slate-700/45 dark:to-slate-950/70',
  gray: 'border-slate-400/60 from-white/55 via-slate-200/50 to-slate-300/55 shadow-[0_2px_6px_rgba(100,116,139,0.2),inset_0_1.5px_2px_rgba(255,255,255,0.85),inset_0_-2px_3px_rgba(100,116,139,0.18)] dark:border-slate-500/45 dark:from-slate-500/35 dark:via-slate-600/30 dark:to-slate-950/60',
  white: 'border-slate-300/75 from-white/80 via-slate-50/65 to-slate-100/70 shadow-[0_2px_6px_rgba(148,163,184,0.2),inset_0_1.5px_2px_rgba(255,255,255,0.95),inset_0_-2px_3px_rgba(148,163,184,0.16)] dark:border-slate-400/45 dark:from-slate-200/30 dark:via-slate-300/20 dark:to-slate-900/55',
};
const TILE_3D = 'border-teal-300/55 bg-gradient-to-b from-white/60 via-teal-50/30 to-teal-100/40 shadow-[0_3px_8px_rgba(13,148,136,0.16),inset_0_2px_3px_rgba(255,255,255,0.9),inset_0_-2.5px_4px_rgba(13,148,136,0.15)] dark:border-teal-600/40 dark:from-teal-950/50 dark:to-slate-950/65 dark:shadow-[0_3px_8px_rgba(0,0,0,0.55)]';
const CORNER_3D = 'border-teal-300/55 bg-gradient-to-b from-white/45 via-teal-50/25 to-teal-100/30 text-teal-950 shadow-[0_2px_5px_rgba(13,148,136,0.14),inset_0_1.5px_2px_rgba(255,255,255,0.75),inset_0_-2px_3px_rgba(13,148,136,0.1)] dark:border-teal-500/40 dark:from-slate-900/45 dark:via-teal-950/35 dark:to-slate-950/50 dark:text-teal-100';
export default function NoteCard(p: NoteCardProps) {
  const timerRef = useRef<number | null>(null);
  const longFiredRef = useRef(false);
  const tint = GLASS_TINT[p.note.color ?? 'default'] ?? GLASS_TINT.default;
  const isCompact = p.viewMode === 'grid';
  const clearTimer = () => { if (timerRef.current !== null) { window.clearTimeout(timerRef.current); timerRef.current = null; } };
  const startPress = () => {
    longFiredRef.current = false; clearTimer();
    timerRef.current = window.setTimeout(() => { longFiredRef.current = true; p.onLongPress(p.note.id); }, 420);
  };
  const handleClick = () => { if (longFiredRef.current) { longFiredRef.current = false; return; } p.onOpen(p.note.id); };
  const handleGroupClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (p.multiSelectMode) { p.onOpen(p.note.id); return; }
    p.onPressGroup?.(p.note);
  };
  return (
    <div role="button" tabIndex={0} onClick={handleClick} onTouchStart={startPress} onTouchEnd={clearTimer} onTouchMove={clearTimer} onTouchCancel={clearTimer} onMouseDown={startPress} onMouseUp={clearTimer} onMouseLeave={clearTimer} onContextMenu={(e) => e.preventDefault()} className={`relative flex items-start gap-2.5 overflow-hidden rounded-2xl border select-none transition active:scale-[0.98] pb-0.5 ${isCompact ? 'pr-2' : 'pr-2.5'} ${p.selected ? 'border-teal-500 bg-teal-50/90 dark:border-teal-400 dark:bg-teal-950/70' : 'border-slate-200/80 bg-white/85 dark:border-slate-800 dark:bg-slate-900/80'}`}>
      <span aria-hidden="true" className={`pointer-events-none absolute top-0 right-0 z-10 overflow-hidden rounded-bl-xl border-b border-l bg-gradient-to-b dark:shadow-[0_2px_6px_rgba(0,0,0,0.5)] ${tint} ${isCompact ? 'h-4 w-4' : 'h-5 w-5'}`}>
        <span className="pointer-events-none absolute inset-x-0.5 top-0.5 h-1/2 rounded-full bg-gradient-to-b from-white/75 to-transparent dark:from-white/15" />
      </span>
      <div className="flex shrink-0 flex-col items-center">
        <button type="button" onClick={handleGroupClick} onTouchStart={(e) => e.stopPropagation()} onMouseDown={(e) => e.stopPropagation()} aria-label="Группа заметки" className={`relative flex items-center justify-center overflow-hidden rounded-2xl border transition active:scale-95 ${TILE_3D} ${isCompact ? 'h-11 w-11' : 'h-14 w-14'}`}>
          <GroupIcon group={p.note.group} groups={p.groups} size={isCompact ? 44 : 56} />
          <span aria-hidden="true" className="pointer-events-none absolute inset-x-1.5 top-0.5 z-10 h-2/5 rounded-2xl bg-gradient-to-b from-white/60 to-transparent dark:from-white/15" />
          <span aria-hidden="true" className={`pointer-events-none absolute bottom-0 left-0 z-20 flex items-center justify-center rounded-tr-lg rounded-bl-2xl border-t border-r ${CORNER_3D} ${isCompact ? 'h-4 w-4' : 'h-4.5 w-4.5'}`}>
            <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className={isCompact ? 'h-2.5 w-2.5' : 'h-3 w-3'}>
              <line x1="2.2" y1="2.2" x2="6.2" y2="9.8" />
              <line x1="5.6" y1="2.2" x2="8.2" y2="7.2" />
              <line x1="8.8" y1="2.2" x2="10.1" y2="4.6" />
            </svg>
          </span>
        </button>
        <span className="mt-0.5 pl-1 whitespace-nowrap text-[8.5px] leading-tight text-slate-400 dark:text-slate-500">{formatDateTime(p.note.updatedAt)}</span>
      </div>
      <div className={`min-w-0 flex-1 pt-1.5 ${isCompact ? 'pr-3.5' : 'pr-4'}`}>
        <div className={`truncate font-semibold text-slate-900 dark:text-slate-100 ${isCompact ? 'text-xs' : 'text-sm'}`}>{noteTitle(p.note)}</div>
        {p.viewMode !== 'list' && notePreview(p.note) && (<div className={`mt-0.5 text-slate-600 dark:text-slate-300 ${isCompact ? 'line-clamp-2 text-[11px]' : 'truncate text-xs'}`}>{notePreview(p.note)}</div>)}
      </div>
    </div>
  );
}
