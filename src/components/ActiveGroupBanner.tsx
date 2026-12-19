import { groupLabel, type GroupMeta, type NoteGroup } from '../lib/groups';
import GroupIcon from './GroupIcon';
interface ActiveGroupBannerProps {
  group: NoteGroup;
  groups?: GroupMeta[];
  onBackToGroups: () => void;
}
export default function ActiveGroupBanner({
  group,
  groups,
  onBackToGroups,
}: ActiveGroupBannerProps) {
  return (
    <div className="mb-2 flex items-center">
      <button
        type="button"
        onClick={onBackToGroups}
        aria-label="Вернуться к группам"
        style={{ WebkitBackdropFilter: 'blur(6px)', backdropFilter: 'blur(6px)' }}
        className="inline-flex items-center gap-1.5 rounded-xl border border-teal-300/70 bg-teal-100/80 px-2.5 py-1 text-xs font-semibold text-teal-950 shadow-2xs transition hover:bg-teal-200/70 active:scale-95 dark:border-teal-700/60 dark:bg-teal-950/80 dark:text-teal-100 dark:hover:bg-teal-900/75"
      >
        <GroupIcon group={group} groups={groups} size={14} />
        <span>{groupLabel(group, groups)}</span>
      </button>
    </div>
  );
}
