import { FileText } from 'lucide-react';
import { type GroupMeta } from '../lib/groups';
import { type Note, type ViewMode } from '../lib/notes';
import NoteCard from './NoteCard';

interface NotesCardsGridProps {
  notes: Note[];
  groups?: GroupMeta[];
  selectedIds: string[];
  viewMode: ViewMode;
  emptyFilter: boolean;
  onCardOpen: (id: string) => void;
  onCardLongPress: (id: string) => void;
  onPressGroup: (note: Note) => void;
}

export default function NotesCardsGrid(p: NotesCardsGridProps) {
  const isSelecting = p.selectedIds.length > 0;
  const gridClass =
    p.viewMode === 'grid'
      ? 'grid grid-cols-3 gap-2'
      : p.viewMode === 'large-grid'
      ? 'grid grid-cols-2 gap-2.5'
      : 'space-y-1.5';

  if (p.notes.length === 0) {
    return (
      <div className="mt-16 flex flex-col items-center text-center text-slate-400 dark:text-slate-500">
        <FileText size={48} strokeWidth={1.5} />
        <p className="mt-4 text-sm">
          {p.emptyFilter
            ? 'Ничего не найдено'
            : 'Пока нет заметок.\nНажмите кнопку снизу, чтобы создать.'}
        </p>
      </div>
    );
  }

  return (
    <ul className={gridClass}>
      {p.notes.map((n) => (
        <li key={n.id}>
          <NoteCard
            note={n}
            groups={p.groups}
            selected={p.selectedIds.includes(n.id)}
            multiSelectMode={isSelecting}
            viewMode={p.viewMode}
            onOpen={p.onCardOpen}
            onLongPress={p.onCardLongPress}
            onPressGroup={p.onPressGroup}
          />
        </li>
      ))}
    </ul>
  );
}
