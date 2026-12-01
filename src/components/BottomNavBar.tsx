import { Calendar, FileText, Menu, RefreshCw, Search } from 'lucide-react';
import Nav3DItem from './Nav3DItem';
export type BottomTab = 'notes' | 'calendar' | 'search' | 'menu';
interface BottomNavBarProps {
  activeTab: BottomTab;
  isQuick: boolean;
  onSelectTab: (tab: BottomTab) => void;
  onToggleMode: () => void;
}
export default function BottomNavBar({
  activeTab,
  isQuick,
  onSelectTab,
  onToggleMode,
}: BottomNavBarProps) {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-20 flex justify-center px-3 pt-2"
      style={{ paddingBottom: 'max(env(safe-area-inset-bottom), 0.65rem)' }}
    >
      <nav
        style={{ WebkitBackdropFilter: 'blur(8px)', backdropFilter: 'blur(8px)' }}
        className="relative flex w-full max-w-md items-center justify-around overflow-hidden rounded-2xl border border-teal-300/80 bg-teal-200/80 px-2 py-1.5 shadow-[0_6px_22px_rgba(15,118,110,0.18)] dark:border-teal-800/60 dark:bg-teal-950/85 dark:shadow-[0_8px_28px_rgba(0,0,0,0.55)]"
      >
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full text-teal-900 opacity-[0.14] dark:text-teal-300 dark:opacity-[0.15]"
          xmlns="http://w3.org"
        >
          <defs>
            <pattern id="nav-micro-pattern" width="36" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(-16)">
              <text x="1" y="7" fill="currentColor" fontSize="5.5" fontWeight="700" fontFamily="'Caveat', cursive" letterSpacing="0.3">
                MyNotePro
              </text>
              <text x="19" y="16" fill="currentColor" fontSize="5.5" fontWeight="700" fontFamily="'Caveat', cursive" letterSpacing="0.3">
                MyNotePro
              </text>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#nav-micro-pattern)" />
        </svg>
        <Nav3DItem label="Заметки" active={activeTab === 'notes'} onClick={() => onSelectTab('notes')}>
          <FileText size={19} strokeWidth={2.2} />
        </Nav3DItem>
        <Nav3DItem label="Календарь" active={activeTab === 'calendar'} onClick={() => onSelectTab('calendar')}>
          <Calendar size={19} strokeWidth={2.2} />
        </Nav3DItem>
        <Nav3DItem label={isQuick ? 'Быстрый режим' : 'Стандартный режим'} center onClick={onToggleMode}>
          <RefreshCw
            size={20}
            strokeWidth={2.3}
            className={`transition-transform duration-300 ${isQuick ? 'rotate-0' : 'rotate-180'}`}
          />
        </Nav3DItem>
        <Nav3DItem label="Поиск" active={activeTab === 'search'} onClick={() => onSelectTab('search')}>
          <Search size={19} strokeWidth={2.2} />
        </Nav3DItem>
        <Nav3DItem label="Меню" active={activeTab === 'menu'} onClick={() => onSelectTab('menu')}>
          <Menu size={19} strokeWidth={2.2} />
        </Nav3DItem>
      </nav>
    </div>
  );
}
