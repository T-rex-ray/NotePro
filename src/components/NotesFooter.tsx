import { FileText, Plus } from 'lucide-react';
import BottomNavBar, { type BottomTab } from './BottomNavBar';
import QuickComposeBar from './QuickComposeBar';
interface NotesFooterProps {
  hidden: boolean;
  showQuickBar: boolean;
  hideCreateButton?: boolean;
  inGroups?: boolean;
  activeTab: BottomTab;
  isQuick: boolean;
  onCreate: () => void;
  onAddGroup?: () => void;
  onSelectTab: (tab: BottomTab) => void;
  onToggleMode: () => void;
}
export default function NotesFooter(p: NotesFooterProps) {
  if (p.hidden) return null;
  if (p.showQuickBar && !p.hideCreateButton) {
    return <QuickComposeBar onTapExpand={p.onCreate} />;
  }
  return (
    <>
      {!p.hideCreateButton && (
        <button
          onClick={p.onCreate}
          aria-label="Новая заметка"
          style={{
            marginBottom: 'env(safe-area-inset-bottom)',
            WebkitBackdropFilter: 'blur(8px)',
            backdropFilter: 'blur(8px)',
          }}
          className="fixed bottom-24 right-4 z-20 flex h-16 items-center gap-2.5 rounded-full border border-white/70 bg-transparent px-6 text-teal-800 shadow-[0_8px_24px_rgba(15,23,42,0.12),inset_0_1px_1px_rgba(255,255,255,0.85)] transition active:scale-95 dark:border-white/20 dark:text-teal-300 dark:shadow-[0_8px_24px_rgba(0,0,0,0.5)]"
        >
          <Plus size={25} strokeWidth={2.6} />
          <FileText size={23} strokeWidth={2.1} />
        </button>
      )}
      <BottomNavBar
        activeTab={p.activeTab}
        isQuick={p.isQuick}
        inGroups={p.inGroups}
        onSelectTab={p.onSelectTab}
        onToggleMode={p.onToggleMode}
        onAddGroup={p.onAddGroup}
      />
    </>
  );
}
