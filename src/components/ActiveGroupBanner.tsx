import { X } from 'lucide-react';
import { groupLabel, type NoteGroup } from '../lib/groups';
import GroupIcon from './GroupIcon';
interface ActiveGroupBannerProps {
  group: NoteGroup;
  onBackToGroups: () => void;
}
export default function ActiveGroupBanner({
  group,
  onBackToGroups,
}: ActiveGroupBannerProps) {
  return (
    <div className="mb-2 flex items-center justify-between rounded-xl border border-teal-300/60 bg-teal-100/70 px-3 py-1.5 text-teal-950 backdrop-blur-xs dark:border-teal-700/50 dark:bg-teal-950/75 dark:text-teal-100">
      <div className="flex items-center gap-2 text-xs font-semibold">
        <GroupIcon group={group} size={15} />
        <span>{groupLabel(group)}</span>
      </div>
      <button
        type="button"
        onClick={onBackToGroups}
        aria-label="К списку групп"
        className="flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium text-teal-800 transition hover:bg-teal-200/60 active:scale-95 dark:text-teal-300 dark:hover:bg-teal-900/70"
      >
        <span>Группы</span>
        <X size={13} />
      </button>
    </div>
  );
}
