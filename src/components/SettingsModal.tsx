import { useEffect, useState } from 'react';
import { ArrowLeft, ChevronRight, Moon, Palette, Sun, Trash2, X } from 'lucide-react';
import { type Note } from '../lib/notes';
import TrashView from './TrashView';
interface SettingsModalProps {
  open: boolean;
  dark: boolean;
  trashedNotes: Note[];
  startupMode: 'quick' | 'list';
  onClose: () => void;
  onToggleTheme: () => void;
  onChangeStartupMode: (mode: 'quick' | 'list') => void;
  onRestoreNote: (id: string) => void;
  onDeleteForever: (id: string) => void;
  onEmptyTrash: () => void;
}
export default function SettingsModal(p: SettingsModalProps) {
  const [trashView, setTrashView] = useState(false);
  const [styleToast, setStyleToast] = useState(false);
  useEffect(() => { if (!p.open) setTrashView(false); }, [p.open]);
  useEffect(() => {
    if (!styleToast) return;
    const t = window.setTimeout(() => setStyleToast(false), 2000);
    return () => window.clearTimeout(t);
  }, [styleToast]);
  useEffect(() => {
    if (!p.open) return;
    const onPop = (e: PopStateEvent) => {
      if (e.state?.modal === 'settings') setTrashView(false);
      else if (e.state?.modal !== 'trash') { setTrashView(false); p.onClose(); }
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [p.open, p.onClose]);
  const openTrash = () => { history.pushState({ modal: 'trash' }, ''); setTrashView(true); };
  const closeTrash = () => {
    if (history.state?.modal === 'trash') history.back();
    else setTrashView(false);
  };
  if (!p.open) return null;
  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-900 dark:text-slate-100">
      <header
        className="flex items-center justify-between border-b border-slate-200 bg-white/95 px-3 pb-3 backdrop-blur dark:border-slate-700 dark:bg-slate-900/95"
        style={{ paddingTop: 'max(env(safe-area-inset-top), 0.75rem)' }}
      >
        <div className="flex items-center gap-2">
          <button
            onClick={trashView ? closeTrash : p.onClose}
            aria-label="Назад"
            className="rounded-full p-2 text-slate-600 transition hover:bg-slate-100 active:scale-95 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <ArrowLeft size={21} />
          </button>
          <h2 className="text-xl font-bold">
            {trashView ? `Корзина (${p.trashedNotes.length})` : 'Настройки'}
          </h2>
        </div>
        <div className="flex items-center gap-1">
          {trashView && p.trashedNotes.length > 0 && (
            <button onClick={p.onEmptyTrash} className="rounded-full px-3 py-1.5 text-xs font-medium text-red-500 transition hover:bg-red-50 active:scale-95 dark:hover:bg-red-950/60">
              Очистить всё
            </button>
          )}
          <button onClick={p.onClose} aria-label="Закрыть" className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 active:scale-95 dark:text-slate-300 dark:hover:bg-slate-800">
            <X size={21} />
          </button>
        </div>
      </header>
      <main className="min-h-0 flex-1 overflow-y-auto px-4 pt-4 pb-8">
        {trashView ? (
          <TrashView notes={p.trashedNotes} onRestore={p.onRestoreNote} onDeleteForever={p.onDeleteForever} />
        ) : (
          <div className="space-y-3.5">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
              <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Режим запуска</div>
              <div className="grid grid-cols-2 gap-2">
                <button type="button" onClick={() => p.onChangeStartupMode('quick')} className={`rounded-xl border px-3 py-2.5 text-sm font-medium transition ${p.startupMode === 'quick' ? 'border-teal-500 bg-teal-50 text-teal-700 dark:border-teal-400 dark:bg-teal-950/60 dark:text-teal-300' : 'border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300'}`}>
                  Быстрая панель
                </button>
                <button type="button" onClick={() => p.onChangeStartupMode('list')} className={`rounded-xl border px-3 py-2.5 text-sm font-medium transition ${p.startupMode === 'list' ? 'border-teal-500 bg-teal-50 text-teal-700 dark:border-teal-400 dark:bg-teal-950/60 dark:text-teal-300' : 'border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300'}`}>
                  Стандартный
                </button>
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
              <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Тема (День / Ночь)</div>
              <div className="grid grid-cols-2 gap-2">
                <button type="button" onClick={() => { if (p.dark) p.onToggleTheme(); }} className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-medium transition ${!p.dark ? 'border-teal-500 bg-teal-50 text-teal-700' : 'border-slate-700 text-slate-300'}`}>
                  <Sun size={17} /><span>День</span>
                </button>
                <button type="button" onClick={() => { if (!p.dark) p.onToggleTheme(); }} className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-medium transition ${p.dark ? 'border-teal-400 bg-teal-950/60 text-teal-300' : 'border-slate-200 text-slate-600'}`}>
                  <Moon size={17} /><span>Ночь</span>
                </button>
              </div>
            </div>
            <button type="button" onClick={() => setStyleToast(true)} className="flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-teal-300 active:scale-[0.99] dark:border-slate-700 dark:bg-slate-800">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-600 dark:bg-teal-950/60 dark:text-teal-400"><Palette size={20} /></div>
                <div><div className="font-semibold">Оформление</div><div className="text-xs text-slate-400">Цвета, фон и стили листов</div></div>
              </div>
              <ChevronRight size={20} className="text-slate-400" />
            </button>
            <button type="button" onClick={openTrash} className="flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-teal-300 active:scale-[0.99] dark:border-slate-700 dark:bg-slate-800">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-500 dark:bg-red-950/60"><Trash2 size={20} /></div>
                <div><div className="font-semibold">Корзина</div><div className="text-xs text-slate-400">{p.trashedNotes.length > 0 ? `Заметок: ${p.trashedNotes.length}` : 'Пусто'}</div></div>
              </div>
              <ChevronRight size={20} className="text-slate-400" />
            </button>
          </div>
        )}
      </main>
      {styleToast && (
        <div className="pointer-events-none fixed inset-x-0 bottom-12 z-50 flex justify-center px-6">
          <span className="rounded-full bg-slate-800 px-4 py-2 text-sm text-white shadow-lg">Настройка оформления — добавим следующим шагом</span>
        </div>
      )}
    </div>
  );
}
