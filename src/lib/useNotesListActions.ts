import { useMemo } from 'react';
import { type ContextAction } from '../components/NoteContextMenu';
import { resolveGroup, type NoteGroup } from './groups';
import {
  NOTE_COLORS,
  noteTitle,
  type Note,
  type NoteColor,
  type SortBy,
} from './notes';
export function useFilteredNotes(
  notes: Note[],
  query: string,
  colorFilter: NoteColor | 'all',
  sortBy: SortBy,
  activeGroup?: NoteGroup | null
) {
  return useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = [...notes];
    if (activeGroup) {
      list = list.filter((n) => resolveGroup(n.group) === activeGroup);
    }
    if (colorFilter !== 'all') {
      list = list.filter((n) => (n.color ?? 'default') === colorFilter);
    }
    if (q) {
      list = list.filter(
        (n) =>
          n.title.toLowerCase().includes(q) ||
          n.content.toLowerCase().includes(q)
      );
    }
    list.sort((a, b) => {
      if (sortBy === 'created') return b.createdAt - a.createdAt;
      if (sortBy === 'alpha') {
        return noteTitle(a).localeCompare(noteTitle(b), 'ru');
      }
      if (sortBy === 'color') {
        const oa =
          NOTE_COLORS.find((c) => c.id === (a.color ?? 'default'))?.order ?? 0;
        const ob =
          NOTE_COLORS.find((c) => c.id === (b.color ?? 'default'))?.order ?? 0;
        return oa - ob || b.updatedAt - a.updatedAt;
      }
      if (sortBy === 'remind') return (b.remindAt ?? 0) - (a.remindAt ?? 0);
      return b.updatedAt - a.updatedAt;
    });
    return list;
  }, [notes, query, colorFilter, sortBy, activeGroup]);
}
export async function runNoteMenuAction(params: {
  action: ContextAction;
  note: Note;
  selectedIds: string[];
  filtered: Note[];
  setSelectedIds: (ids: string[]) => void;
  setColorEditIds: (ids: string[]) => void;
  onMoveToTrash: (id: string) => void;
  setToast: (msg: string) => void;
}) {
  const { selectedIds, note, filtered } = params;
  const targets = selectedIds.length > 0 ? selectedIds : [note.id];
  if (params.action === 'select') {
    if (filtered.length > 0 && selectedIds.length >= filtered.length) {
      params.setSelectedIds([]);
    } else {
      params.setSelectedIds(filtered.map((n) => n.id));
    }
    return;
  }
  if (params.action === 'share' && targets.length === 1) {
    params.setSelectedIds([]);
    const text = note.title.trim()
      ? `${note.title.trim()}\n\n${note.content}`
      : note.content;
    try {
      if (navigator.share) {
        await navigator.share({ title: noteTitle(note), text });
      } else {
        await navigator.clipboard.writeText(text);
        params.setToast('Скопировано в буфер обмена');
      }
    } catch {}
    return;
  }
  if (params.action === 'delete') {
    targets.forEach((id) => params.onMoveToTrash(id));
    params.setSelectedIds([]);
    params.setToast(
      targets.length > 1
        ? `В корзину: ${targets.length}`
        : 'Заметка перемещена в корзину'
    );
    return;
  }
  if (params.action === 'color') {
    params.setColorEditIds(targets);
    params.setSelectedIds([]);
    return;
  }
  params.setSelectedIds([]);
  params.setToast('Функция будет добавлена следующим шагом');
}
