import { type RefObject } from 'react';
import { FileText } from 'lucide-react';
import { type NoteGroup } from '../lib/groups';
import { type Note, type ViewMode } from '../lib/notes';
import ActiveGroupBanner from './ActiveGroupBanner';
import GroupsGrid from './GroupsGrid';
import NoteCard from './NoteCard';
interface NotesListBodyProps {
  mainRef: RefObject<HTMLElement | null>;
  notes: Note[];
  filtered: Note[];
  selectedIds: string[];
  activeGroup: NoteGroup | null;
  showGroupsGrid: boolean;
  showQuickBar: boolean;
  viewMode: ViewMode;
  emptyFilter: boolean;
  onTouchStart: (e: React.TouchEvent | React.MouseEvent) => void;
  onTouchEnd: (e: React.TouchEvent) => void;
  onSelectGroup: (g: NoteGroup | null) => void;
  onCardOpen: (id: string) => void;
  onCardLongPress: (id: string) => void;
  onPressGroup: (note: Note) => void;
}
export default function NotesListBody(p: NotesListBodyProps) {
  const isSelecting = p.selectedIds.length > 0;
  const gridClass =
    p.viewMode === 'grid'
      ? 'grid grid-cols-3 gap-2'
      : p.viewMode === 'large-grid'
      ? 'grid grid-cols-2 gap-2.5'
      : 'space-y-1.5';
  const pad = isSelecting ? 'pb-56' : p.showQuickBar ? 'pb-48' : 'pb-40';
  return (
    <main
      ref={p.mainRef}
      onTouchStartCapture={p.onTouchStart}
      onTouchEnd={p.onTouchEnd}
      onMouseDownCapture={p.onTouchStart}
      className={`relative z-10 min-h-0 flex-1 overflow-y-auto px-3 pt-1 ${pad}`}
    >
      {p.activeGroup && (
        <ActiveGroupBanner
          group={p.activeGroup}
          onBackToGroups={() => p.onSelectGroup(null)}
        />
      )}
      {p.showGroupsGrid ? (
        <GroupsGrid notes={p.notes} onSelectGroup={p.onSelectGroup} />
      ) : p.filtered.length === 0 ? (
        <div className="mt-16 flex flex-col items-center text-center text-slate-400 dark:text-slate-500">
          <FileText size={48} strokeWidth={1.5} />
          <p className="mt-4 text-sm">
            {p.emptyFilter
              ? 'Ничего не найдено'
              : 'Пока нет заметок.\nНажмите кнопку снизу, чтобы создать.'}
          </p>
        </div>
      ) : (
        <ul className={gridClass}>
          {p.filtered.map((n) => (
            <li key={n.id}>
              <NoteCard
                note={n}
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
      )}
    </main>
  );
}
