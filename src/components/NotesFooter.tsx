import { FilePlus2, Plus } from 'lucide-react';
import BottomNavBar, { type BottomTab } from './BottomNavBar';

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

  return (
    <>
      {!p.hideCreateButton &&
        (p.showQuickBar ? (
          <div
            className="pointer-events-none fixed inset-x-0 bottom-0 z-20 px-3"
            style={{ paddingBottom: 'calc(max(env(safe-area-inset-bottom), 0.65rem) + 4.35rem)' }}
          >
            <button
              type="button"
              onClick={p.onCreate}
              style={{
                WebkitBackdropFilter: 'blur(12px)',
                backdropFilter: 'blur(12px)',
              }}
              className="pointer-events-auto w-full rounded-3xl border border-white/80 bg-white/88 p-3.5 text-left shadow-[0_8px_28px_rgba(15,23,42,0.12)] transition active:scale-[0.99] dark:border-slate-700/70 dark:bg-slate-900/88 dark:shadow-[0_10px_28px_rgba(0,0,0,0.65)]"
            >
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="font-semibold text-teal-700 dark:text-teal-300">
                  ✎ Быстрая заметка
                </span>
                <span className="text-slate-400 dark:text-slate-500">
                  Нажмите, чтобы писать
                </span>
              </div>
              <div className="space-y-1.5 text-sm text-slate-400 dark:text-slate-500">
                <div className="border-b border-slate-200/80 pb-1 dark:border-slate-800">
                  Начните вводить текст...
                </div>
                <div className="h-4 border-b border-slate-200/80 dark:border-slate-800" />
                <div className="h-4" />
              </div>
            </button>
          </div>
        ) : (
          <div
            className="pointer-events-none fixed right-4 bottom-0 z-20"
            style={{ paddingBottom: 'calc(max(env(safe-area-inset-bottom), 0.65rem) + 4.5rem)' }}
          >
            <button
              type="button"
              onClick={p.onCreate}
              aria-label="Создать заметку"
              style={{
                WebkitBackdropFilter: 'blur(10px)',
                backdropFilter: 'blur(10px)',
              }}
              className="pointer-events-auto flex h-14 items-center gap-1.5 rounded-full border border-white/90 bg-white/90 px-5 text-slate-800 shadow-[0_8px_24px_rgba(15,23,42,0.14)] transition hover:bg-white active:scale-95 dark:border-slate-700/80 dark:bg-slate-800/90 dark:text-slate-100 dark:shadow-[0_10px_28px_rgba(0,0,0,0.55)]"
            >
              <Plus size={22} strokeWidth={2.3} />
              <FilePlus2 size={21} strokeWidth={1.9} />
            </button>
          </div>
        ))}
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
