import { Check } from 'lucide-react';
import {
  getAllGroups,
  resolveGroup,
  type GroupMeta,
  type NoteGroup,
} from '../lib/groups';
import { type Note } from '../lib/notes';
import { useGroupGridDrag } from '../lib/useGroupGridDrag';
import GroupTileCard from './GroupTileCard';

interface GroupsGridProps {
  notes: Note[];
  groups?: GroupMeta[];
  searchQuery?: string;
  onSelectGroup: (group: NoteGroup) => void;
  onEditGroup?: (group: GroupMeta) => void;
  onDeleteGroup?: (id: string) => void;
  onReorderGroups?: (fromId: string, toId: string) => void;
  onEditModeChange?: (editing: boolean) => void;
}

function countLabel(count: number): string {
  const mod100 = count % 100;
  const mod10 = count % 10;
  if (mod100 >= 11 && mod100 <= 14) return `${count} заметок`;
  if (mod10 === 1) return `${count} заметка`;
  if (mod10 >= 2 && mod10 <= 4) return `${count} заметки`;
  return `${count} заметок`;
}

export default function GroupsGrid(p: GroupsGridProps) {
  const allGroups = p.groups ?? getAllGroups();
  const drag = useGroupGridDrag(p.onReorderGroups);

  const setEditing = (next: boolean) => {
    drag.setEditMode(next);
    p.onEditModeChange?.(next);
  };

  const counts: Record<string, number> = {};
  allGroups.forEach((g) => {
    counts[g.id] = 0;
  });
  p.notes.forEach((n) => {
    const id = resolveGroup(n.group, allGroups);
    counts[id] = (counts[id] ?? 0) + 1;
  });

  const q = (p.searchQuery ?? '').trim().toLowerCase();
  const visibleGroups = q
    ? allGroups.filter((g) => g.label.toLowerCase().includes(q))
    : allGroups;

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!drag.draggingId) return;
    const t = e.touches.item(0);
    if (t) drag.moveDrag(t.clientX, t.clientY);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!drag.draggingId) return;
    drag.moveDrag(e.clientX, e.clientY);
  };

  const handleTouchEnd = () => {
    drag.endDrag();
    if (drag.editMode) p.onEditModeChange?.(true);
  };

  return (
    <div
      onClick={() => { if (drag.editMode) setEditing(false); }}
      onTouchMove={handleTouchMove}
      onMouseMove={handleMouseMove}
      onTouchEnd={handleTouchEnd}
      onMouseUp={handleTouchEnd}
      className={`pt-2 ${drag.editMode ? 'touch-none' : ''}`}
    >
      <div className="mb-2.5 flex min-h-[28px] items-center justify-between px-1">
        <span className="text-xs font-semibold uppercase tracking-wider text-teal-900/60 dark:text-teal-300/60">
          {drag.editMode ? 'Перетащите для сортировки' : 'Группы'}
        </span>
        {drag.editMode ? (
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); setEditing(false); }}
            className="inline-flex items-center gap-1 rounded-xl bg-teal-600 px-3 py-1 text-xs font-semibold text-white shadow-xs transition active:scale-95"
          >
            <Check size={14} strokeWidth={2.5} />
            <span>Готово</span>
          </button>
        ) : (
          <span className="text-[11px] text-slate-400 dark:text-slate-500">
            Свайп влево — все заметки
          </span>
        )}
      </div>

      {visibleGroups.length === 0 ? (
        <div className="mt-14 text-center text-sm text-slate-400 dark:text-slate-500">
          Группы не найдены
        </div>
      ) : (
        <div
          onClick={(e) => e.stopPropagation()}
          className="grid grid-cols-2 gap-3"
        >
          {visibleGroups.map((g) => (
            <GroupTileCard
              key={g.id}
              group={g}
              allGroups={allGroups}
              countText={countLabel(counts[g.id] ?? 0)}
              editMode={drag.editMode}
              isDragging={drag.draggingId === g.id}
              onTap={() => {
                if (drag.consumeLongPress() || drag.editMode) return;
                p.onSelectGroup(g.id);
              }}
              onStartPress={() => drag.startPress(g.id)}
              onCancelPress={drag.clearTimer}
              onStartDrag={() => drag.startDrag(g.id)}
              onEdit={() => p.onEditGroup?.(g)}
              onDelete={() => p.onDeleteGroup?.(g.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
