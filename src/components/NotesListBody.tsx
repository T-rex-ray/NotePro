import { type RefObject } from 'react';
import { type GroupMeta, type NoteGroup } from '../lib/groups';
import { type Note, type ViewMode } from '../lib/notes';
import ActiveGroupBanner from './ActiveGroupBanner';
import GroupsGrid from './GroupsGrid';
import NotesCardsGrid from './NotesCardsGrid';

interface NotesListBodyProps {
  mainRef: RefObject<HTMLElement | null>;
  notes: Note[];
  groups?: GroupMeta[];
  allFiltered: Note[];
  groupFiltered: Note[];
  selectedIds: string[];
  inGroups: boolean;
  groupsEnabled: boolean;
  groupsEditMode?: boolean;
  activeGroup: NoteGroup | null;
  searchQuery: string;
  showQuickBar: boolean;
  viewMode: ViewMode;
  emptyAllFilter: boolean;
  emptyGroupFilter: boolean;
  dragX: number;
  dragging: boolean;
  onTouchStart: (e: React.TouchEvent | React.MouseEvent) => void;
  onTouchMove: (e: React.TouchEvent) => void;
  onTouchEnd: (e: React.TouchEvent) => void;
  onSelectGroup: (g: NoteGroup | null) => void;
  onEditGroup?: (g: GroupMeta) => void;
  onDeleteGroup?: (id: string) => void;
  onReorderGroups?: (fromId: string, toId: string) => void;
  onGroupsEditModeChange?: (editing: boolean) => void;
  onCardOpen: (id: string) => void;
  onCardLongPress: (id: string) => void;
  onPressGroup: (note: Note) => void;
}

export default function NotesListBody(p: NotesListBodyProps) {
  const isSelecting = p.selectedIds.length > 0;
  const pad = isSelecting ? 'pb-56' : p.showQuickBar ? 'pb-48' : 'pb-40';
  const showGroupNotes = Boolean(p.activeGroup);
  const basePercent = p.groupsEnabled ? (p.inGroups ? 0 : -50) : 0;
  const clampedDrag = !p.groupsEnabled
    ? 0
    : p.inGroups
    ? p.activeGroup
      ? p.dragX
      : Math.min(24, p.dragX)
    : Math.max(-24, p.dragX);

  return (
    <main
      ref={p.mainRef}
      onTouchStart={p.onTouchStart}
      onTouchMove={p.onTouchMove}
      onTouchEnd={p.onTouchEnd}
      onMouseDown={p.onTouchStart}
      className="relative z-10 min-h-0 flex-1 overscroll-none overflow-x-hidden overflow-y-auto pt-1"
    >
      <div
        style={{
          width: p.groupsEnabled ? '200%' : '100%',
          transform: `translate3d(calc(${basePercent}% + ${clampedDrag}px), 0, 0)`,
        }}
        className={`flex min-h-full ${
          p.dragging ? '' : 'transition-transform duration-300 ease-out'
        }`}
      >
        {p.groupsEnabled && (
          <section className={`w-1/2 shrink-0 px-3 ${pad}`}>
            {p.activeGroup && (
              <ActiveGroupBanner
                group={p.activeGroup}
                groups={p.groups}
                onBackToGroups={() => p.onSelectGroup(null)}
              />
            )}
            {showGroupNotes ? (
              <NotesCardsGrid
                notes={p.groupFiltered}
                groups={p.groups}
                selectedIds={p.selectedIds}
                viewMode={p.viewMode}
                emptyFilter={p.emptyGroupFilter}
                onCardOpen={p.onCardOpen}
                onCardLongPress={p.onCardLongPress}
                onPressGroup={p.onPressGroup}
              />
            ) : (
              <GroupsGrid
                notes={p.notes}
                groups={p.groups}
                searchQuery={p.searchQuery}
                editMode={p.groupsEditMode}
                onSelectGroup={(g) => p.onSelectGroup(g)}
                onEditGroup={p.onEditGroup}
                onDeleteGroup={p.onDeleteGroup}
                onReorderGroups={p.onReorderGroups}
                onEditModeChange={p.onGroupsEditModeChange}
              />
            )}
          </section>
        )}
        <section
          className={`${
            p.groupsEnabled ? 'w-1/2' : 'w-full'
          } shrink-0 px-3 ${pad}`}
        >
          <NotesCardsGrid
            notes={p.allFiltered}
            groups={p.groups}
            selectedIds={p.selectedIds}
            viewMode={p.viewMode}
            emptyFilter={p.emptyAllFilter}
            onCardOpen={p.onCardOpen}
            onCardLongPress={p.onCardLongPress}
            onPressGroup={p.onPressGroup}
          />
        </section>
      </div>
    </main>
  );
}


