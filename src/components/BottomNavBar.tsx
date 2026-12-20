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
  const btnClass = (active: boolean) =>
    `relative flex h-12 w-12 items-center justify-center rounded-2xl border transition-all duration-150 active:scale-90 ${
      active
        ? 'border-teal-400/75 bg-white/90 text-teal-800 shadow-[0_6px_18px_rgba(13,148,136,0.20),inset_0_1.5px_2px_rgba(255,255,255,1),inset_0_-2px_4px_rgba(13,148,136,0.12)] dark:border-teal-400/45 dark:bg-slate-800/90 dark:text-teal-200 dark:shadow-[0_6px_18px_rgba(0,0,0,0.55),inset_0_1px_1.5px_rgba(255,255,255,0.18)]'
        : 'border-teal-300/60 bg-white/70 text-teal-900/75 shadow-[0_4px_14px_rgba(13,148,136,0.12),inset_0_1.5px_2px_rgba(255,255,255,0.95),inset_0_-1.5px_3px_rgba(13,148,136,0.08)] hover:bg-white/85 hover:text-teal-950 dark:border-teal-700/45 dark:bg-slate-900/70 dark:text-teal-300/80 dark:shadow-[0_4px_14px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.1)]'
    }`;

  const glassStyle = {
    WebkitBackdropFilter: 'blur(10px)',
    backdropFilter: 'blur(10px)',
  };

  return (
    <nav
      aria-label="Навигация"
      style={{ paddingBottom: 'max(env(safe-area-inset-bottom), 0.55rem)' }}
      className="pointer-events-auto relative px-3 pt-1.5"
    >
      <div className="mx-auto flex max-w-md items-center justify-around">
        <button
          type="button"
          onClick={() => onSelectTab('notes')}
          aria-label="Заметки"
          style={glassStyle}
          className={btnClass(activeTab === 'notes')}
        >
          <FileText size={21} strokeWidth={2} />
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('calendar')}
          aria-label="Календарь"
          style={glassStyle}
          className={btnClass(activeTab === 'calendar')}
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
          style={glassStyle}
          className={btnClass(false)}
        >
          {inGroups ? (
            <Plus size={22} strokeWidth={2.4} />
          ) : (
            <RefreshCw size={20} strokeWidth={2.1} />
          )}
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('search')}
          aria-label={inGroups ? 'Поиск групп' : 'Поиск'}
          style={glassStyle}
          className={btnClass(activeTab === 'search')}
        >
          <Search size={21} strokeWidth={2} />
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('menu')}
          aria-label="Меню"
          style={glassStyle}
          className={btnClass(activeTab === 'menu')}
        >
          <Menu size={21} strokeWidth={2} />
        </button>
      </div>
    </nav>
  );
}
