import { NOTE_GROUPS, resolveGroup, type NoteGroup } from '../lib/groups';
import { type Note } from '../lib/notes';
import GroupIcon from './GroupIcon';
interface GroupsGridProps {
  notes: Note[];
  onSelectGroup: (group: NoteGroup) => void;
}
function countLabel(count: number): string {
  const mod100 = count % 100;
  const mod10 = count % 10;
  if (mod100 >= 11 && mod100 <= 14) return `${count} заметок`;
  if (mod10 === 1) return `${count} заметка`;
  if (mod10 >= 2 && mod10 <= 4) return `${count} заметки`;
  return `${count} заметок`;
}
export default function GroupsGrid({ notes, onSelectGroup }: GroupsGridProps) {
  const counts: Record<NoteGroup, number> = {
    home: 0,
    work: 0,
    hobby: 0,
    other: 0,
  };
  notes.forEach((n) => {
    const id = resolveGroup((n as Note & { group?: NoteGroup }).group);
    counts[id] += 1;
  });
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
      <div className="grid grid-cols-2 gap-3">
        {NOTE_GROUPS.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => onSelectGroup(g.id)}
            style={{ WebkitBackdropFilter: 'blur(8px)', backdropFilter: 'blur(8px)' }}
            className="relative flex min-h-[124px] flex-col justify-between overflow-hidden rounded-2xl border border-teal-300/55 bg-white/60 p-4 text-left shadow-[0_4px_16px_rgba(13,148,136,0.12),inset_0_1.5px_2px_rgba(255,255,255,0.85)] transition active:scale-[0.97] dark:border-teal-700/45 dark:bg-slate-900/60 dark:shadow-[0_6px_18px_rgba(0,0,0,0.45)]"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-teal-300/50 bg-teal-100/70 text-teal-800 dark:border-teal-600/40 dark:bg-teal-950/80 dark:text-teal-300">
              <GroupIcon group={g.id} size={22} />
            </div>
            <div className="mt-4">
              <div className="text-base font-bold text-slate-900 dark:text-slate-100">
                {g.label}
              </div>
              <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {countLabel(counts[g.id])}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
