import { type GroupMeta, type NoteGroup } from '../lib/groups';
import { type GroupsPrefs } from '../lib/groupsPrefs';
import {
  type Note,
  type NoteColor,
  type SortBy,
  type ViewMode,
} from '../lib/notes';
import AppearanceModal from './AppearanceModal';
import CreateGroupModal from './CreateGroupModal';
import GroupPickerSheet from './GroupPickerSheet';
import NoteContextMenu, { type ContextAction } from './NoteContextMenu';
import SettingsModal from './SettingsModal';
import ViewSortSheet from './ViewSortSheet';

interface NotesModalsProps {
  dark: boolean;
  activeMenuNote: Note | null;
  selectedCount: number;
  allSelected: boolean;
  colorEditActive: boolean;
  currentEditColor: NoteColor;
  groupEditNote?: Note | null;
  groups?: GroupMeta[];
  groupFormOpen?: boolean;
  editingGroup?: GroupMeta | null;
  sheetOpen: boolean;
  appearanceOpen: boolean;
  settingsOpen: boolean;
  trashedNotes: Note[];
  startupMode: 'quick' | 'list';
  groupsPrefs?: GroupsPrefs;
  colorFilter: NoteColor | 'all';
  sortBy: SortBy;
  viewMode: ViewMode;
  toast: string;
  onToggleTheme: () => void;
  onCloseMenu: () => void;
  onMenuAction: (a: ContextAction, n: Note) => void;
  onCloseSheet: () => void;
  onSelectColorFilter: (c: NoteColor | 'all') => void;
  onChangeSortBy: (s: SortBy) => void;
  onChangeViewMode: (v: ViewMode) => void;
  onCloseColorEdit: () => void;
  onApplyNoteColor: (c: NoteColor) => void;
  onCloseGroupEdit?: () => void;
  onSelectNoteGroup?: (id: string, g: NoteGroup) => void;
  onOpenCreateGroup?: (forNote?: Note | null) => void;
  onCloseGroupForm?: () => void;
  onSaveGroup?: (data: { id?: string; label: string; image?: string }) => void;
  onDeleteGroup?: (id: string) => void;
  onCloseAppearance: () => void;
  onCloseSettings: () => void;
  onChangeStartupMode: (m: 'quick' | 'list') => void;
  onChangeGroupsPrefs?: (next: GroupsPrefs) => void;
  onRestoreNote: (id: string) => void;
  onDeleteForever: (id: string) => void;
  onEmptyTrash: () => void;
}

export default function NotesModals(p: NotesModalsProps) {
  return (
    <>
      <NoteContextMenu
        note={p.activeMenuNote}
        selectedCount={p.selectedCount}
        allSelected={p.allSelected}
        onClose={p.onCloseMenu}
        onAction={p.onMenuAction}
      />
      <ViewSortSheet
        open={p.sheetOpen}
        selectedColor={p.colorFilter}
        sortBy={p.sortBy}
        viewMode={p.viewMode}
        onClose={p.onCloseSheet}
        onSelectColor={p.onSelectColorFilter}
        onSelectSort={p.onChangeSortBy}
        onSelectView={p.onChangeViewMode}
      />
      <ViewSortSheet
        open={p.colorEditActive}
        colorPickerOnly
        selectedColor={p.currentEditColor}
        sortBy={p.sortBy}
        viewMode={p.viewMode}
        onClose={p.onCloseColorEdit}
        onSelectColor={(c) => {
          if (c !== 'all') p.onApplyNoteColor(c);
        }}
        onSelectSort={p.onChangeSortBy}
        onSelectView={p.onChangeViewMode}
      />
      <GroupPickerSheet
        open={Boolean(p.groupEditNote)}
        current={p.groupEditNote?.group}
        groups={p.groups}
        onClose={() => p.onCloseGroupEdit?.()}
        onSelect={(g) => {
          if (p.groupEditNote) p.onSelectNoteGroup?.(p.groupEditNote.id, g);
        }}
        onCreateGroup={() => p.onOpenCreateGroup?.(p.groupEditNote)}
      />
      <CreateGroupModal
        open={Boolean(p.groupFormOpen)}
        editingGroup={p.editingGroup}
        onClose={() => p.onCloseGroupForm?.()}
        onSave={(data) => p.onSaveGroup?.(data)}
        onDelete={(id) => p.onDeleteGroup?.(id)}
      />
      <AppearanceModal
        open={p.appearanceOpen}
        dark={p.dark}
        startupMode={p.startupMode}
        onClose={p.onCloseAppearance}
        onToggleTheme={p.onToggleTheme}
        onChangeStartupMode={p.onChangeStartupMode}
      />
      <SettingsModal
        open={p.settingsOpen}
        trashedNotes={p.trashedNotes}
        groupsPrefs={p.groupsPrefs}
        onChangeGroupsPrefs={p.onChangeGroupsPrefs}
        onClose={p.onCloseSettings}
        onRestoreNote={p.onRestoreNote}
        onDeleteForever={p.onDeleteForever}
        onEmptyTrash={p.onEmptyTrash}
      />
      <div
        className={`pointer-events-none fixed inset-x-0 bottom-56 z-50 flex justify-center px-6 transition-opacity ${
          p.toast ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <span className="rounded-full bg-slate-800 px-4 py-2 text-sm text-white shadow-lg">
          {p.toast}
        </span>
      </div>
    </>
  );
}
