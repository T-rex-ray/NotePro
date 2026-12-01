import { FileText, Plus } from 'lucide-react';
import BottomNavBar, { type BottomTab } from './BottomNavBar';
import QuickComposeBar from './QuickComposeBar';
interface NotesFooterProps {
  hidden: boolean;
  showQuickBar: boolean;
  activeTab: BottomTab;
  isQuick: boolean;
  onCreate: () => void;
  onSelectTab: (tab: BottomTab) => void;
  onToggleMode: () => void;
}
export default function NotesFooter(p: NotesFooterProps) {
  if (p.hidden) return null;
  if (p.showQuickBar) {
    return <QuickComposeBar onTapExpand={p.onCreate} />;
  }
  return (
    <>
      <button
        onClick={p.onCreate}
        aria-label="Новая заметка"
        style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
        className="fixed bottom-24 right-4 z-20 flex h-16 items-center gap-2.5 overflow-hidden rounded-full border border-teal-300/90 bg-teal-200/95 px-6 text-teal-950 shadow-lg shadow-teal-900/15 backdrop-blur-xs transition hover:bg-teal-200 active:scale-95 dark:border-teal-700/70 dark:bg-teal-950/95 dark:text-teal-100 dark:shadow-black/50"
      >
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full text-teal-900 opacity-[0.15] dark:text-teal-300 dark:opacity-[0.16]"
          xmlns="http://w3.org"
        >
          <defs>
            <pattern id="fab-micro-pattern" width="36" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(-16)">
              <text x="1" y="7" fill="currentColor" fontSize="5.5" fontWeight="700" fontFamily="'Caveat', cursive" letterSpacing="0.3">
                MyNotePro
              </text>
              <text x="19" y="16" fill="currentColor" fontSize="5.5" fontWeight="700" fontFamily="'Caveat', cursive" letterSpacing="0.3">
                MyNotePro
              </text>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#fab-micro-pattern)" />
        </svg>
        <Plus size={25} strokeWidth={2.6} className="relative z-10" />
        <FileText size={23} strokeWidth={2.1} className="relative z-10" />
      </button>
      <BottomNavBar
        activeTab={p.activeTab}
        isQuick={p.isQuick}
        onSelectTab={p.onSelectTab}
        onToggleMode={p.onToggleMode}
      />
    </>
  );
}
