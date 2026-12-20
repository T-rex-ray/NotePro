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
    `flex h-11 w-11 items-center justify-center rounded-xl transition active:scale-90 ${
      activeTab === tab
        ? 'text-teal-800 dark:text-teal-200'
        : 'text-teal-900/50 hover:text-teal-950 dark:text-teal-300/60 dark:hover:text-teal-100'
    }`;

  return (
    <nav
      aria-label="Навигация"
      style={{
        paddingBottom: 'max(env(safe-area-inset-bottom), 0.35rem)',
        WebkitBackdropFilter: 'blur(8px)',
        backdropFilter: 'blur(8px)',
      }}
      className="pointer-events-auto relative border-t border-teal-300/50 bg-teal-200/45 px-3 pt-1.5 shadow-[0_-4px_18px_rgba(15,118,110,0.10),inset_0_1px_1.5px_rgba(255,255,255,0.75)] dark:border-teal-800/50 dark:bg-slate-900/75 dark:shadow-[0_-6px_22px_rgba(0,0,0,0.55),inset_0_1px_1px_rgba(255,255,255,0.08)]"
    >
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
          style={{ WebkitBackdropFilter: 'blur(10px)', backdropFilter: 'blur(10px)' }}
          className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-teal-300/70 bg-teal-300/30 text-teal-900 shadow-[0_6px_16px_rgba(13,148,136,0.20),inset_0_1.5px_2px_rgba(255,255,255,0.85),inset_0_-2px_4px_rgba(13,148,136,0.16)] transition hover:bg-teal-300/45 active:scale-90 dark:border-teal-400/30 dark:bg-teal-400/15 dark:text-teal-200 dark:shadow-[0_6px_18px_rgba(0,0,0,0.5),inset_0_1px_1.5px_rgba(255,255,255,0.18),inset_0_-2px_5px_rgba(0,0,0,0.4)]"
        >
          {inGroups ? (
            <Plus size={22} strokeWidth={2.4} />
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
