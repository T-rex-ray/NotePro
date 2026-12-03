import { Check, ClipboardCheck, Copy, Redo2, Undo2 } from 'lucide-react';
interface EditorFooterProps {
  charCount: number;
  viewing: boolean;
  canUndo: boolean;
  canRedo: boolean;
  copied: boolean;
  savedJustNow: boolean;
  onUndo: () => void;
  onRedo: () => void;
  onCopyAll: () => void;
  onPaste: () => void;
}
export default function EditorFooter(p: EditorFooterProps) {
  return (
    <footer className="sticky bottom-0 z-20 flex items-center justify-between border-t border-teal-200/60 bg-teal-50/95 px-3.5 pb-[max(env(safe-area-inset-bottom),0.4rem)] pt-1.5 text-xs text-teal-800/70 backdrop-blur dark:border-slate-800 dark:bg-slate-900/95 dark:text-slate-400">
      <span className="shrink-0">{p.charCount} симв.</span>
      {p.viewing ? (
        <div className="flex items-center gap-2">
          <span className="mr-1 text-[11px] opacity-80">Двойной тап для правки</span>
          <button
            type="button"
            onClick={p.onCopyAll}
            aria-label="Копировать всё"
            className="rounded-full p-1.5 text-teal-800 transition hover:bg-teal-200/50 active:scale-90 dark:text-teal-300 dark:hover:bg-slate-800"
          >
            {p.copied ? <Check size={18} className="text-teal-600 dark:text-teal-400" /> : <Copy size={18} strokeWidth={2.1} />}
          </button>
          <button
            type="button"
            onClick={p.onPaste}
            aria-label="Вставить"
            className="rounded-full p-1.5 text-teal-800 transition hover:bg-teal-200/50 active:scale-90 dark:text-teal-300 dark:hover:bg-slate-800"
          >
            <ClipboardCheck size={18} strokeWidth={2.1} />
          </button>
        </div>
      ) : (
        <>
          <div className="flex flex-1 items-center justify-center gap-3 pl-2">
            <div className="flex items-center gap-5">
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={p.onUndo}
                disabled={!p.canUndo}
                aria-label="Отменить"
                className={`rounded-full p-1.5 transition ${
                  p.canUndo
                    ? 'text-teal-800 hover:bg-teal-200/50 active:scale-90 dark:text-teal-300 dark:hover:bg-slate-800'
                    : 'opacity-30 text-teal-800/50 dark:text-slate-600'
                }`}
              >
                <Undo2 size={20} strokeWidth={2.2} />
              </button>
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={p.onRedo}
                disabled={!p.canRedo}
                aria-label="Повторить"
                className={`rounded-full p-1.5 transition ${
                  p.canRedo
                    ? 'text-teal-800 hover:bg-teal-200/50 active:scale-90 dark:text-teal-300 dark:hover:bg-slate-800'
                    : 'opacity-30 text-teal-800/50 dark:text-slate-600'
                }`}
              >
                <Redo2 size={20} strokeWidth={2.2} />
              </button>
            </div>
            <div className="h-4 w-px bg-teal-300/60 dark:bg-slate-700" />
            <div className="flex items-center gap-3.5">
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={p.onCopyAll}
                aria-label="Копировать всё"
                className="rounded-full p-1.5 text-teal-800 transition hover:bg-teal-200/50 active:scale-90 dark:text-teal-300 dark:hover:bg-slate-800"
              >
                {p.copied ? <Check size={19} className="text-teal-600 dark:text-teal-400" /> : <Copy size={19} strokeWidth={2.1} />}
              </button>
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={p.onPaste}
                aria-label="Вставить"
                className="rounded-full p-1.5 text-teal-800 transition hover:bg-teal-200/50 active:scale-90 dark:text-teal-300 dark:hover:bg-slate-800"
              >
                <ClipboardCheck size={19} strokeWidth={2.1} />
              </button>
            </div>
          </div>
          <span className={`flex shrink-0 items-center gap-1 transition-opacity duration-500 ${p.savedJustNow ? 'opacity-100' : 'opacity-0'}`}>
            <Check size={13} className="text-teal-600 dark:text-teal-400" />
          </span>
        </>
      )}
    </footer>
  );
}
