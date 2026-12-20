import { useEffect, useRef } from 'react';
import { ChevronDown, Search, X } from 'lucide-react';
import { NOTE_COLORS, type NoteColor, type SortBy } from '../lib/notes';
import Settings3DButton from './Settings3DButton';
interface NotesHeaderProps {
  dark: boolean;
  searchOpen: boolean;
  query: string;
  sortBy: SortBy;
  colorFilter: NoteColor | 'all';
  hideSortBar?: boolean;
  searchPlaceholder?: string;
  onOpenSettings: () => void;
  onQueryChange: (val: string) => void;
  onCloseSearch: () => void;
  onOpenSheet: () => void;
}
const SORT_LABELS: Record<SortBy, string> = {
  updated: 'Сортировать по дате изменения',
  created: 'Сортировать по дате создания',
  alpha: 'Сортировать по алфавиту',
  color: 'Сортировать по цвету',
  remind: 'Сортировать по дате напоминания',
};
export default function NotesHeader(p: NotesHeaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => { if (p.searchOpen) inputRef.current?.focus(); }, [p.searchOpen]);
  const stripe = NOTE_COLORS.find((c) => c.id === p.colorFilter)?.stripe ?? '';
  return (
    <header className="sticky top-0 z-10 bg-transparent">
      <div
        className="relative overflow-hidden rounded-b-xl border-b border-teal-300/80 bg-teal-200/80 pl-3.5 pr-12 pb-2.5 shadow-xs backdrop-blur dark:border-teal-800/50 dark:bg-teal-950/85"
        style={{ paddingTop: 'max(env(safe-area-inset-top), 0.55rem)' }}
      >
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full text-teal-900 opacity-[0.14] dark:text-teal-300 dark:opacity-[0.15]" xmlns="http://w3.org">
          <defs>
            <pattern id="header-micro-pattern" width="36" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(-16)">
              <text x="1" y="7" fill="currentColor" fontSize="5.5" fontWeight="700" fontFamily="'Caveat', cursive" letterSpacing="0.3">MyNotePro</text>
              <text x="19" y="16" fill="currentColor" fontSize="5.5" fontWeight="700" fontFamily="'Caveat', cursive" letterSpacing="0.3">MyNotePro</text>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#header-micro-pattern)" />
        </svg>
        <div className="relative z-10 flex items-center">
          <h1 className="select-none text-[28px] leading-none font-bold tracking-wide text-slate-900 dark:text-white" style={{ fontFamily: "'Caveat', cursive" }}>
            MyNote<span className="text-teal-700 dark:text-teal-400">Pro</span>
          </h1>
        </div>
        <Settings3DButton dark={p.dark} onClick={p.onOpenSettings} />
        {p.searchOpen && (
          <div className="relative z-10 mt-2">
            <Search size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-teal-700/60 dark:text-teal-300/60" />
            <input ref={inputRef} type="text" value={p.query} onChange={(e) => p.onQueryChange(e.target.value)} placeholder={p.searchPlaceholder ?? 'Поиск заметок…'} className="w-full rounded-xl border border-teal-300/70 bg-white/90 py-1.5 pl-10 pr-9 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-teal-500 focus:bg-white dark:border-teal-700/60 dark:bg-slate-900/80 dark:text-white dark:focus:bg-slate-900" />
            <button onClick={p.onCloseSearch} aria-label="Закрыть" className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-500 hover:bg-teal-200/40">
              <X size={16} />
            </button>
          </div>
        )}
      </div>
      {!p.hideSortBar && (
        <div className="px-3 pt-1">
          <button type="button" onClick={p.onOpenSheet} className="flex w-full items-center justify-center gap-1 rounded-xl bg-white/80 py-0.5 text-[11px] font-medium text-slate-500 backdrop-blur-xs transition hover:bg-white active:scale-[0.99] dark:bg-slate-800/70 dark:text-slate-400 dark:hover:bg-slate-800">
            <span>{SORT_LABELS[p.sortBy]}</span>
            {p.colorFilter !== 'all' && <span className={`h-2 w-2 rounded-full ${stripe}`} />}
            <ChevronDown size={12} />
          </button>
        </div>
      )}
    </header>
  );
}
