import { FilePlus2, Pencil, Plus } from 'lucide-react';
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
            className="pointer-events-none fixed inset-x-0 bottom-0 z-20 flex justify-center px-3"
            style={{
              paddingBottom: 'calc(max(env(safe-area-inset-bottom), 0.65rem) + 4.35rem)',
            }}
          >
            <button
              type="button"
              onClick={p.onCreate}
              style={{
                WebkitBackdropFilter: 'blur(12px)',
                backdropFilter: 'blur(12px)',
              }}
              className="pointer-events-auto relative w-full max-w-md overflow-hidden rounded-3xl border border-white/85 bg-gradient-to-b from-white/88 via-teal-50/75 to-teal-100/75 px-4 pt-3 pb-3.5 text-left shadow-[0_10px_28px_rgba(13,148,136,0.16),inset_0_2px_3px_rgba(255,255,255,0.95),inset_0_-2px_5px_rgba(13,148,136,0.1)] transition active:scale-[0.99] dark:border-teal-700/45 dark:from-slate-800/88 dark:via-slate-900/88 dark:to-teal-950/75 dark:shadow-[0_10px_28px_rgba(0,0,0,0.65),inset_0_1px_1.5px_rgba(255,255,255,0.12)]"
            >
              <div className="mb-1.5 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-teal-800 dark:text-teal-300">
                  <Pencil size={14} strokeWidth={2.3} />
                  <span
                    className="text-xl leading-none font-bold tracking-wide"
                    style={{ fontFamily: "'Caveat', cursive" }}
                  >
                    Быстрая заметка
                  </span>
                </span>
                <span className="text-[11px] text-slate-400 dark:text-slate-500">
                  Нажмите, чтобы писать
                </span>
              </div>
              <div className="space-y-1.5 text-sm text-slate-400 dark:text-slate-500">
                <div className="border-b border-teal-900/10 pb-1 dark:border-slate-700/70">
                  Начните вводить текст...
                </div>
                <div className="h-4 border-b border-teal-900/10 dark:border-slate-700/70" />
                <div className="h-3.5" />
              </div>
            </button>
          </div>
        ) : (
          <div
            className="pointer-events-none fixed right-4 bottom-0 z-20"
            style={{
              paddingBottom: 'calc(max(env(safe-area-inset-bottom), 0.65rem) + 4.5rem)',
            }}
          >
            <button
              type="button"
              onClick={p.onCreate}
              aria-label="Создать заметку"
              style={{
                WebkitBackdropFilter: 'blur(12px)',
                backdropFilter: 'blur(12px)',
              }}
              className="pointer-events-auto relative flex h-14 items-center gap-1.5 overflow-hidden rounded-full border border-white/90 bg-gradient-to-b from-white/95 via-white/80 to-teal-100/75 px-5 text-slate-800 shadow-[0_8px_24px_rgba(13,148,136,0.22),inset_0_2px_3px_rgba(255,255,255,1),inset_0_-2px_5px_rgba(13,148,136,0.14)] transition hover:brightness-105 active:scale-95 dark:border-teal-500/35 dark:from-slate-800/90 dark:via-slate-800/85 dark:to-teal-950/80 dark:text-slate-100 dark:shadow-[0_10px_28px_rgba(0,0,0,0.6),inset_0_1px_1.5px_rgba(255,255,255,0.18)]"
            >
              <Plus size={21} strokeWidth={2.4} />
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
