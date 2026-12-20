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
  return (
    <div
      className="pointer-events-auto fixed inset-x-0 bottom-0 z-20 flex justify-center px-3 pt-2"
      style={{ paddingBottom: 'max(env(safe-area-inset-bottom), 0.65rem)' }}
    >
      <nav
        style={{ WebkitBackdropFilter: 'blur(8px)', backdropFilter: 'blur(8px)' }}
        className="flex w-full max-w-md items-center justify-around rounded-2xl border border-white/60 bg-transparent px-2 py-1.5 shadow-[0_8px_28px_rgba(15,23,42,0.1)] dark:border-white/15 dark:shadow-[0_8px_28px_rgba(0,0,0,0.45)]"
      >
        <Nav3DItem label="Заметки" active={activeTab === 'notes'} onClick={() => onSelectTab('notes')}>
          <FileText size={19} strokeWidth={2.2} />
        </Nav3DItem>
        <Nav3DItem label="Календарь" active={activeTab === 'calendar'} onClick={() => onSelectTab('calendar')}>
          <Calendar size={19} strokeWidth={2.2} />
        </Nav3DItem>
        <Nav3DItem
          label={inGroups ? 'Добавить группу' : isQuick ? 'Быстрый режим' : 'Стандартный режим'}
          center
          onClick={() => (inGroups ? onAddGroup?.() : onToggleMode())}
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
          onClick={() => onSelectTab('search')}
        >
          <Search size={19} strokeWidth={2.2} />
        </Nav3DItem>
        <Nav3DItem label="Меню" active={activeTab === 'menu'} onClick={() => onSelectTab('menu')}>
          <Menu size={19} strokeWidth={2.2} />
        </Nav3DItem>
      </nav>
    </div>
  );
}
