import { CalendarDays, FileText, Menu, Plus, RefreshCw, Search } from 'lucide-react';

export type BottomTab = 'notes' | 'calendar' | 'search' | 'menu';

interface BottomNavBarProps {
  activeTab: BottomTab;
  isQuick: boolean;
  inGroups?: boolean;
  onSelectTab: (tab: BottomTab) => void;
  onToggleMode: () => void;
  onAddGroup?: () => void;
}

export default function BottomNavBar({
  activeTab,
  isQuick,
  inGroups = false,
  onSelectTab,
  onToggleMode,
  onAddGroup,
}: BottomNavBarProps) {
  const itemClass = (tab: BottomTab) =>
    `relative flex h-11 w-11 items-center justify-center rounded-2xl transition-all duration-200 active:scale-90 ${
      activeTab === tab
        ? 'border border-teal-400/50 bg-white/75 text-teal-800 shadow-[0_4px_12px_rgba(13,148,136,0.18),inset_0_1.5px_2px_rgba(255,255,255,0.95)] dark:border-teal-400/35 dark:bg-teal-400/20 dark:text-teal-200 dark:shadow-[0_4px_14px_rgba(0,0,0,0.45),inset_0_1px_1.5px_rgba(255,255,255,0.2)]'
        : 'text-teal-900/70 hover:bg-white/40 hover:text-teal-950 dark:text-teal-300/75 dark:hover:bg-slate-800/60 dark:hover:text-teal-100'
    }`;

  return (
    <nav
      aria-label="Навигация"
      style={{
        paddingBottom: 'max(env(safe-area-inset-bottom), 0.45rem)',
        WebkitBackdropFilter: 'blur(14px)',
        backdropFilter: 'blur(14px)',
      }}
      className="pointer-events-auto relative overflow-hidden border-t border-white/75 bg-gradient-to-b from-teal-100/80 via-teal-200/65 to-teal-300/75 px-3 pt-2 shadow-[0_-8px_28px_rgba(15,118,110,0.18),inset_0_2px_3px_rgba(255,255,255,0.92)] dark:border-teal-500/25 dark:from-slate-800/85 dark:via-slate-900/85 dark:to-slate-950/90 dark:shadow-[0_-10px_30px_rgba(0,0,0,0.65),inset_0_1.5px_2px_rgba(255,255,255,0.12)]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent opacity-90 dark:via-teal-300/40"
      />
      <div className="mx-auto flex max-w-md items-center justify-around">
        <button
          type="button"
          onClick={() => onSelectTab('notes')}
          aria-label="Заметки"
          className={itemClass('notes')}
        >
          <FileText size={21} strokeWidth={2} />
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('calendar')}
          aria-label="Календарь"
          className={itemClass('calendar')}
        >
          <CalendarDays size={21} strokeWidth={2} />
        </button>

        <button
          type="button"
          onClick={inGroups ? onAddGroup : onToggleMode}
          aria-label={
            inGroups
              ? 'Добавить группу'
              : isQuick
              ? 'Стандартный режим'
              : 'Режим быстрой заметки'
          }
          style={{ WebkitBackdropFilter: 'blur(12px)', backdropFilter: 'blur(12px)' }}
          className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-white/85 bg-gradient-to-b from-white/75 via-teal-200/60 to-teal-400/55 text-teal-900 shadow-[0_8px_20px_rgba(13,148,136,0.28),inset_0_2px_3px_rgba(255,255,255,0.95),inset_0_-3px_6px_rgba(13,148,136,0.28)] transition-all duration-200 hover:brightness-105 active:scale-90 dark:border-teal-300/35 dark:from-teal-400/30 dark:via-teal-500/20 dark:to-teal-700/30 dark:text-teal-100 dark:shadow-[0_8px_22px_rgba(0,0,0,0.6),inset_0_1.5px_2px_rgba(255,255,255,0.25),inset_0_-3px_6px_rgba(0,0,0,0.5)]"
        >
          {inGroups ? (
            <Plus size={22} strokeWidth={2.5} />
          ) : (
            <RefreshCw size={20} strokeWidth={2.2} />
          )}
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('search')}
          aria-label={inGroups ? 'Поиск групп' : 'Поиск'}
          className={itemClass('search')}
        >
          <Search size={21} strokeWidth={2} />
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('menu')}
          aria-label="Меню"
          className={itemClass('menu')}
        >
          <Menu size={21} strokeWidth={2} />
        </button>
      </div>
    </nav>
  );
}
