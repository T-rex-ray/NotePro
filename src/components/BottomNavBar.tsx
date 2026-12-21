import { Calendar, FileText, Menu, Plus, RefreshCw, Search } from 'lucide-react';
import Nav3DItem from './Nav3DItem';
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
  const blurActive = () => {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  };
  const select = (tab: BottomTab) => {
    blurActive();
    onSelectTab(tab);
  };
  return (
    <div
      className="pointer-events-auto fixed inset-x-0 bottom-0 z-20 flex justify-center px-3 pt-2"
      style={{ paddingBottom: 'max(env(safe-area-inset-bottom), 0.65rem)' }}
    >
      <nav
        style={{ WebkitBackdropFilter: 'blur(10px)', backdropFilter: 'blur(10px)' }}
        className="flex w-full max-w-md items-center justify-around rounded-2xl border border-white/80 bg-white/85 px-2 py-1.5 shadow-[0_8px_28px_rgba(15,23,42,0.1)] dark:border-white/15 dark:bg-slate-900/85 dark:shadow-[0_8px_28px_rgba(0,0,0,0.45)]"
      >
        <Nav3DItem label="Заметки" active={!inGroups && activeTab === 'notes'} onClick={() => select('notes')}>
          <FileText size={19} strokeWidth={2.2} />
        </Nav3DItem>
        <Nav3DItem label="Календарь" active={activeTab === 'calendar'} onClick={() => select('calendar')}>
          <Calendar size={19} strokeWidth={2.2} />
        </Nav3DItem>
        <Nav3DItem
          label={inGroups ? 'Добавить группу' : isQuick ? 'Быстрый режим' : 'Стандартный режим'}
          center
          onClick={() => {
            blurActive();
            if (inGroups) onAddGroup?.();
            else onToggleMode();
          }}
        >
          {inGroups ? (
            <Plus size={21} strokeWidth={2.4} />
          ) : (
            <RefreshCw
              size={20}
              strokeWidth={2.3}
              className={`transition-transform duration-300 ${isQuick ? 'rotate-0' : 'rotate-180'}`}
            />
          )}
        </Nav3DItem>
        <Nav3DItem
          label={inGroups ? 'Поиск групп' : 'Поиск'}
          active={activeTab === 'search'}
          onClick={() => select('search')}
        >
          <Search size={19} strokeWidth={2.2} />
        </Nav3DItem>
        <Nav3DItem label="Меню" active={activeTab === 'menu'} onClick={() => select('menu')}>
          <Menu size={19} strokeWidth={2.2} />
        </Nav3DItem>
      </nav>
    </div>
  );
}
