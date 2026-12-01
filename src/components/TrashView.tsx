import { RotateCcw, Trash2 } from 'lucide-react';
import { formatDateTime, notePreview, noteTitle, type Note } from '../lib/notes';
interface TrashViewProps {
  notes: Note[];
  onRestore: (id: string) => void;
  onDeleteForever: (id: string) => void;
}
export default function TrashView({ notes, onRestore, onDeleteForever }: TrashViewProps) {
  if (notes.length === 0) {
    return (
      <div className="mt-20 flex flex-col items-center text-center text-slate-400">
        <Trash2 size={44} strokeWidth={1.5} />
        <p className="mt-3 text-sm">В корзине пока пусто</p>
      </div>
    );
  }
  return (
    <ul className="space-y-2.5">
      {notes.map((n) => (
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
              onClick={() => onRestore(n.id)}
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
  );
}
