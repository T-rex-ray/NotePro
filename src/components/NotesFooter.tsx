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
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-20 flex flex-col">
      {!p.hideCreateButton &&
        (p.showQuickBar ? (
          <div className="px-3 pb-3">
            <button
              type="button"
              onClick={p.onCreate}
              style={{
                WebkitBackdropFilter: 'blur(8px)',
                backdropFilter: 'blur(8px)',
              }}
              className="pointer-events-auto w-full rounded-3xl border border-teal-200/70 bg-white/80 p-3.5 text-left shadow-[0_8px_24px_rgba(13,148,136,0.14)] transition active:scale-[0.99] dark:border-teal-800/50 dark:bg-slate-900/80 dark:shadow-[0_10px_28px_rgba(0,0,0,0.65)]"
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
                <div className="border-b border-slate-200/70 pb-1 dark:border-slate-800">
                  Начните вводить текст...
                </div>
                <div className="h-5 border-b border-slate-200/70 dark:border-slate-800" />
                <div className="h-5" />
              </div>
            </button>
          </div>
        ) : (
          <div className="flex justify-end px-4 pb-3">
            <button
              type="button"
              onClick={p.onCreate}
              aria-label="Создать заметку"
              style={{
                WebkitBackdropFilter: 'blur(10px)',
                backdropFilter: 'blur(10px)',
              }}
              className="pointer-events-auto relative flex h-14 items-center gap-1 rounded-full border border-teal-300/75 bg-teal-300/35 px-5 text-teal-900 shadow-[0_8px_24px_rgba(13,148,136,0.22),inset_0_1.5px_2px_rgba(255,255,255,0.9),inset_0_-2px_5px_rgba(13,148,136,0.18)] transition hover:bg-teal-300/50 active:scale-95 dark:border-teal-400/35 dark:bg-teal-400/15 dark:text-teal-200 dark:shadow-[0_10px_28px_rgba(0,0,0,0.55),inset_0_1px_1.5px_rgba(255,255,255,0.2),inset_0_-2px_5px_rgba(0,0,0,0.4)]"
            >
              <Plus size={22} strokeWidth={2.5} />
              <FilePlus2 size={21} strokeWidth={2.1} />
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
    </div>
  );
}
