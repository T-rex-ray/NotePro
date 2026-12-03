import { useEffect, useState } from 'react';
import { ArrowLeft, ChevronRight, Moon, Palette, Sun, X, Zap } from 'lucide-react';
import { type Note } from '../lib/notes';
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
function SwitchPill({ checked }: { checked: boolean }) {
  return (
    <span
      className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors duration-200 ${
        checked ? 'bg-teal-500 dark:bg-teal-500' : 'bg-slate-200 dark:bg-slate-700'
      }`}
    >
      <span
        className={`inline-block h-5 w-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
          checked ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </span>
  );
}
export default function SettingsModal(p: SettingsModalProps) {
  const [styleToast, setStyleToast] = useState(false);
  useEffect(() => {
    if (!styleToast) return;
    const t = window.setTimeout(() => setStyleToast(false), 2000);
    return () => window.clearTimeout(t);
  }, [styleToast]);
  useEffect(() => {
    if (!p.open) return;
    const onPop = (e: PopStateEvent) => {
      if (e.state?.modal !== 'settings') p.onClose();
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [p.open, p.onClose]);
  if (!p.open) return null;
  const isQuick = p.startupMode === 'quick';
  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-900 dark:text-slate-100">
      <header
        className="flex items-center justify-between border-b border-slate-200 bg-white/95 px-3 pb-3 backdrop-blur dark:border-slate-700 dark:bg-slate-900/95"
        style={{ paddingTop: 'max(env(safe-area-inset-top), 0.75rem)' }}
      >
        <div className="flex items-center gap-2">
          <button
            onClick={p.onClose}
            aria-label="Назад"
            className="rounded-full p-2 text-slate-600 transition hover:bg-slate-100 active:scale-95 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <ArrowLeft size={21} />
          </button>
          <h2 className="text-xl font-bold">Оформление</h2>
        </div>
        <button
          onClick={p.onClose}
          aria-label="Закрыть"
          className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 active:scale-95 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          <X size={21} />
        </button>
      </header>
      <main className="min-h-0 flex-1 overflow-y-auto px-4 pt-4 pb-8">
        <div className="space-y-3">
          <button
            type="button"
            onClick={() => p.onChangeStartupMode(isQuick ? 'list' : 'quick')}
            className="flex w-full items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-teal-300 active:scale-[0.99] dark:border-slate-700 dark:bg-slate-800"
          >
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-600 dark:bg-teal-950/60 dark:text-teal-400">
                <Zap size={20} />
              </div>
              <div className="min-w-0">
                <div className="font-semibold">Быстрая панель</div>
                <div className="text-xs text-slate-400">Поле быстрого ввода при запуске</div>
              </div>
            </div>
            <SwitchPill checked={isQuick} />
          </button>
          <button
            type="button"
            onClick={p.onToggleTheme}
            className="flex w-full items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-teal-300 active:scale-[0.99] dark:border-slate-700 dark:bg-slate-800"
          >
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-600 dark:bg-teal-950/60 dark:text-teal-400">
                {p.dark ? <Moon size={20} /> : <Sun size={20} />}
              </div>
              <div className="min-w-0">
                <div className="font-semibold">Ночной режим</div>
                <div className="text-xs text-slate-400">Тёмная тема экрана и листов</div>
              </div>
            </div>
            <SwitchPill checked={p.dark} />
          </button>
          <button
            type="button"
            onClick={() => setStyleToast(true)}
            className="flex w-full items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-teal-300 active:scale-[0.99] dark:border-slate-700 dark:bg-slate-800"
          >
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-600 dark:bg-teal-950/60 dark:text-teal-400">
                <Palette size={20} />
              </div>
              <div className="min-w-0">
                <div className="font-semibold">Цвета и стили</div>
                <div className="text-xs text-slate-400">Палитра, фон и разлиновка листов</div>
              </div>
            </div>
            <ChevronRight size={20} className="shrink-0 text-slate-400" />
          </button>
        </div>
      </main>
      {styleToast && (
        <div className="pointer-events-none fixed inset-x-0 bottom-12 z-50 flex justify-center px-6">
          <span className="rounded-full bg-slate-800 px-4 py-2 text-sm text-white shadow-lg">
            Цвета и стили добавим после завершённого шаблона
          </span>
        </div>
      )}
    </div>
  );
}
