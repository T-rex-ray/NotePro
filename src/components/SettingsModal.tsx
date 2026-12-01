import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ChevronRight, RotateCcw, Trash2, X } from 'lucide-react';
import { formatDateTime, notePreview, noteTitle, type Note } from '../lib/notes';
interface SettingsModalProps {
  open: boolean;
  trashedNotes: Note[];
  startupMode: 'quick' | 'list';
  onClose: () => void;
  onChangeStartupMode: (mode: 'quick' | 'list') => void;
  onRestoreNote: (id: string) => void;
  onDeleteForever: (id: string) => void;
  onEmptyTrash: () => void;
}
export default function SettingsModal({
  open,
  trashedNotes,
  startupMode,
  onClose,
  onChangeStartupMode,
  onRestoreNote,
  onDeleteForever,
  onEmptyTrash,
}: SettingsModalProps) {
  const [trashView, setTrashView] = useState(false);
  const trashPushedRef = useRef(false);
  useEffect(() => {
    if (!open) {
      setTrashView(false);
      trashPushedRef.current = false;
    }
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const onPop = () => {
      if (trashPushedRef.current) {
        trashPushedRef.current = false;
        setTrashView(false);
      } else {
        onClose();
      }
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [open, onClose]);
  const openTrash = () => {
    trashPushedRef.current = true;
    history.pushState({ modal: 'trash' }, '');
    setTrashView(true);
  };
  const closeTrash = () => {
    if (trashPushedRef.current) {
      history.back();
    } else {
      setTrashView(false);
    }
  };
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-900 dark:text-slate-100">
      <header
        className="flex items-center justify-between border-b border-slate-200 bg-white/95 px-3 pb-3 backdrop-blur dark:border-slate-700 dark:bg-slate-900/95"
        style={{ paddingTop: 'max(env(safe-area-inset-top), 0.75rem)' }}
      >
        <div className="flex items-center gap-2">
          {trashView && (
            <button
              onClick={closeTrash}
              aria-label="Назад в настройки"
              className="rounded-full p-2 text-slate-600 transition hover:bg-slate-100 active:scale-95 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <ArrowLeft size={21} />
            </button>
          )}
          <h2 className="pl-1 text-xl font-bold">
            {trashView ? `Корзина (${trashedNotes.length})` : 'Настройки'}
          </h2>
        </div>
        <div className="flex items-center gap-1">
          {trashView && trashedNotes.length > 0 && (
            <button
              onClick={onEmptyTrash}
              className="rounded-full px-3 py-1.5 text-xs font-medium text-red-500 transition hover:bg-red-50 active:scale-95 dark:hover:bg-red-950/60"
            >
              Очистить всё
            </button>
          )}
          <button
            onClick={onClose}
            aria-label="Закрыть"
            className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 active:scale-95 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <X size={21} />
          </button>
        </div>
      </header>
      <main className="min-h-0 flex-1 overflow-y-auto px-4 pt-4 pb-8">
        {!trashView ? (
          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
              <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Режим запуска
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onChangeStartupMode('quick')}
                  className={`rounded-xl border px-3 py-2.5 text-sm font-medium transition ${
                    startupMode === 'quick'
                      ? 'border-teal-500 bg-teal-50 text-teal-700 dark:border-teal-400 dark:bg-teal-950/60 dark:text-teal-300'
                      : 'border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300'
                  }`}
                >
                  Быстрая панель
                </button>
                <button
                  type="button"
                  onClick={() => onChangeStartupMode('list')}
                  className={`rounded-xl border px-3 py-2.5 text-sm font-medium transition ${
                    startupMode === 'list'
                      ? 'border-teal-500 bg-teal-50 text-teal-700 dark:border-teal-400 dark:bg-teal-950/60 dark:text-teal-300'
                      : 'border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300'
                  }`}
                >
                  Стандартный
                </button>
              </div>
            </div>
            <button
              type="button"
              onClick={openTrash}
              className="flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-teal-300 active:scale-[0.99] dark:border-slate-700 dark:bg-slate-800"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-500 dark:bg-red-950/60">
                  <Trash2 size={20} />
                </div>
                <div>
                  <div className="font-semibold">Корзина</div>
                  <div className="text-xs text-slate-400">
                    {trashedNotes.length > 0 ? `Заметок: ${trashedNotes.length}` : 'Пусто'}
                  </div>
                </div>
              </div>
              <ChevronRight size={20} className="text-slate-400" />
            </button>
          </div>
        ) : trashedNotes.length === 0 ? (
          <div className="mt-20 flex flex-col items-center text-center text-slate-400">
            <Trash2 size={44} strokeWidth={1.5} />
            <p className="mt-3 text-sm">В корзине пока пусто</p>
          </div>
        ) : (
          <ul className="space-y-2.5">
            {trashedNotes.map((n) => (
              <li
                key={n.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-700 dark:bg-slate-800"
              >
                <div className="min-w-0 flex-1">
                  <div className="truncate font-semibold">{noteTitle(n)}</div>
                  {notePreview(n) && (
                    <div className="mt-0.5 truncate text-xs text-slate-400">{notePreview(n)}</div>
                  )}
                  <div className="mt-1 text-[11px] text-slate-400">
                    Удалено: {formatDateTime(n.deletedAt ?? n.updatedAt)}
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    onClick={() => onRestoreNote(n.id)}
                    aria-label="Восстановить"
                    className="rounded-full p-2 text-teal-600 transition hover:bg-teal-50 active:scale-90 dark:text-teal-400 dark:hover:bg-teal-950"
                  >
                    <RotateCcw size={18} />
                  </button>
                  <button
                    onClick={() => onDeleteForever(n.id)}
                    aria-label="Удалить навсегда"
                    className="rounded-full p-2 text-red-500 transition hover:bg-red-50 active:scale-90 dark:hover:bg-red-950"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
