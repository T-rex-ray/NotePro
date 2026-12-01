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
        className="fixed bottom-24 right-4 z-20 flex h-16 items-center gap-2.5 rounded-full border border-teal-300/90 bg-teal-200/95 px-6 text-teal-950 shadow-lg shadow-teal-900/15 backdrop-blur-xs transition hover:bg-teal-200 active:scale-95 dark:border-teal-700/70 dark:bg-teal-950/95 dark:text-teal-100 dark:shadow-black/50"
      >
        <Plus size={25} strokeWidth={2.6} />
        <FileText size={23} strokeWidth={2.1} />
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
