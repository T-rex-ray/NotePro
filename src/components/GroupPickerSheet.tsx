import { Check, X } from 'lucide-react';
import { NOTE_GROUPS, resolveGroup, type NoteGroup } from '../lib/groups';
import GroupIcon from './GroupIcon';
interface GroupPickerSheetProps {
  open: boolean;
  current?: NoteGroup;
  onClose: () => void;
  onSelect: (group: NoteGroup) => void;
}
export default function GroupPickerSheet({
  open,
  current,
  onClose,
  onSelect,
}: GroupPickerSheetProps) {
  if (!open) return null;
  const active = resolveGroup(current);
  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end bg-slate-950/35 backdrop-blur-[2px]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          paddingBottom: 'max(env(safe-area-inset-bottom), 0.9rem)',
          WebkitBackdropFilter: 'blur(12px)',
          backdropFilter: 'blur(12px)',
        }}
        className="w-full rounded-t-3xl border-t border-teal-300/60 bg-white/85 px-4 pt-3 shadow-[0_-8px_28px_rgba(15,118,110,0.16)] dark:border-teal-700/50 dark:bg-slate-900/90 dark:shadow-[0_-10px_32px_rgba(0,0,0,0.65)]"
      >
        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm font-semibold text-teal-950 dark:text-teal-100">
            Группа заметки
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть"
            className="rounded-full p-1 text-teal-800/70 transition hover:bg-teal-200/40 dark:text-teal-300/70 dark:hover:bg-slate-800"
          >
            <X size={18} />
          </button>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {NOTE_GROUPS.map((g) => {
            const selected = g.id === active;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => {
                  onSelect(g.id);
                  onClose();
                }}
                className={`flex items-center justify-between rounded-2xl border px-3.5 py-3 text-left transition active:scale-[0.98] ${
                  selected
                    ? 'border-teal-500 bg-teal-50/90 text-teal-900 dark:border-teal-400 dark:bg-teal-950/70 dark:text-teal-200'
                    : 'border-slate-200 bg-white/80 text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200'
                }`}
              >
                <span className="flex items-center gap-2.5 text-sm font-medium">
                  <GroupIcon group={g.id} size={17} />
                  <span>{g.label}</span>
                </span>
                {selected && <Check size={16} className="text-teal-600 dark:text-teal-400" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
