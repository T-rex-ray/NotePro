import { useEffect, useState } from 'react';
import { ArrowLeft, ChevronRight, Trash2, X } from 'lucide-react';
import {
  DEFAULT_GROUPS_PREFS,
  type GroupsPrefs,
} from '../lib/groupsPrefs';
import { type Note } from '../lib/notes';
import GroupsSettingsSection from './GroupsSettingsSection';
import TrashView from './TrashView';
interface SettingsModalProps {
  open: boolean;
  trashedNotes: Note[];
  groupsPrefs?: GroupsPrefs;
  onChangeGroupsPrefs?: (next: GroupsPrefs) => void;
  onClose: () => void;
  onRestoreNote: (id: string) => void;
  onDeleteForever: (id: string) => void;
  onEmptyTrash: () => void;
}
export default function SettingsModal(p: SettingsModalProps) {
  const [trashView, setTrashView] = useState(false);
  useEffect(() => {
    if (!p.open) setTrashView(false);
  }, [p.open]);
  useEffect(() => {
    if (!p.open) return;
    const onPop = (e: PopStateEvent) => {
      if (e.state?.modal === 'settings') setTrashView(false);
      else if (e.state?.modal !== 'trash') {
        setTrashView(false);
        p.onClose();
      }
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [p.open, p.onClose]);
  const openTrash = () => {
    history.pushState({ modal: 'trash' }, '');
    setTrashView(true);
  };
  const closeTrash = () => {
    if (history.state?.modal === 'trash') history.back();
    else setTrashView(false);
  };
  if (!p.open) return null;
  const prefs = p.groupsPrefs ?? DEFAULT_GROUPS_PREFS;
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
            <button
              onClick={p.onEmptyTrash}
              className="rounded-full px-3 py-1.5 text-xs font-medium text-red-500 transition hover:bg-red-50 active:scale-95 dark:hover:bg-red-950/60"
            >
              Очистить всё
            </button>
          )}
          <button
            onClick={p.onClose}
            aria-label="Закрыть"
            className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 active:scale-95 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <X size={21} />
          </button>
        </div>
      </header>
      <main className="min-h-0 flex-1 overflow-y-auto px-4 pt-4 pb-8">
        {trashView ? (
          <TrashView
            notes={p.trashedNotes}
            onRestore={p.onRestoreNote}
            onDeleteForever={p.onDeleteForever}
          />
        ) : (
          <div className="space-y-3">
            <GroupsSettingsSection
              prefs={prefs}
              onChange={(next) => p.onChangeGroupsPrefs?.(next)}
            />
            <button
              type="button"
              onClick={openTrash}
              className="flex w-full items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-teal-300 active:scale-[0.99] dark:border-slate-700 dark:bg-slate-800"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-500 dark:bg-red-950/60">
                  <Trash2 size={20} />
                </div>
                <div className="min-w-0">
                  <div className="font-semibold">Корзина</div>
                  <div className="text-xs text-slate-400">
                    {p.trashedNotes.length > 0
                      ? `Заметок: ${p.trashedNotes.length}`
                      : 'Удалённых заметок нет'}
                  </div>
                </div>
              </div>
              <ChevronRight size={20} className="shrink-0 text-slate-400" />
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
