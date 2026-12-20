import { Pencil } from 'lucide-react';
import {
  getAllGroups,
  resolveGroup,
  type GroupMeta,
  type NoteGroup,
} from '../lib/groups';
import { type Note } from '../lib/notes';
import GroupIcon from './GroupIcon';

interface GroupsGridProps {
  notes: Note[];
  groups?: GroupMeta[];
  searchQuery?: string;
  onSelectGroup: (group: NoteGroup) => void;
  onEditGroup?: (group: GroupMeta) => void;
}

function countLabel(count: number): string {
  const mod100 = count % 100;
  const mod10 = count % 10;
  if (mod100 >= 11 && mod100 <= 14) return `${count} заметок`;
  if (mod10 === 1) return `${count} заметка`;
  if (mod10 >= 2 && mod10 <= 4) return `${count} заметки`;
  return `${count} заметок`;
}

export default function GroupsGrid({
  notes,
  groups,
  searchQuery = '',
  onSelectGroup,
  onEditGroup,
}: GroupsGridProps) {
  const allGroups = groups ?? getAllGroups();
  const counts: Record<string, number> = {};
  allGroups.forEach((g) => {
    counts[g.id] = 0;
  });

  notes.forEach((n) => {
    const id = resolveGroup(n.group, allGroups);
    counts[id] = (counts[id] ?? 0) + 1;
  });

  const q = searchQuery.trim().toLowerCase();
  const visibleGroups = q
    ? allGroups.filter((g) => g.label.toLowerCase().includes(q))
    : allGroups;

  return (
    <div className="pt-2">
      <div className="mb-2.5 flex items-center justify-between px-1">
        <span className="text-xs font-semibold uppercase tracking-wider text-teal-900/60 dark:text-teal-300/60">
          Группы
        </span>
        <span className="text-[11px] text-slate-400 dark:text-slate-500">
          Свайп влево — все заметки
        </span>
      </div>

      {visibleGroups.length === 0 ? (
        <div className="mt-14 text-center text-sm text-slate-400 dark:text-slate-500">
          Группы не найдены
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {visibleGroups.map((g) => (
            <div
              key={g.id}
              role="button"
              tabIndex={0}
              onClick={() => onSelectGroup(g.id)}
              style={{ WebkitBackdropFilter: 'blur(8px)', backdropFilter: 'blur(8px)' }}
              className="relative flex min-h-[124px] cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-teal-300/55 bg-white/60 p-4 text-left shadow-[0_4px_16px_rgba(13,148,136,0.12),inset_0_1.5px_2px_rgba(255,255,255,0.85)] transition active:scale-[0.97] dark:border-teal-700/45 dark:bg-slate-900/60 dark:shadow-[0_6px_18px_rgba(0,0,0,0.45)]"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl border border-teal-300/50 bg-teal-100/70 text-teal-800 dark:border-teal-600/40 dark:bg-teal-950/80 dark:text-teal-300">
                  <GroupIcon group={g.id} groups={allGroups} size={22} />
                </div>
                {g.custom && onEditGroup && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onEditGroup(g);
                    }}
                    aria-label="Редактировать группу"
                    className="rounded-lg p-1.5 text-teal-800/60 transition hover:bg-teal-100/80 active:scale-90 dark:text-teal-300/60 dark:hover:bg-slate-800"
                  >
                    <Pencil size={14} />
                  </button>
                )}
              </div>
              <div className="mt-4">
                <div className="truncate text-base font-bold text-slate-900 dark:text-slate-100">
                  {g.label}
                </div>
                <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {countLabel(counts[g.id] ?? 0)}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
