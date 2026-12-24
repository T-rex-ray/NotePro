import { useState } from 'react';
import { type NoteGroup } from '../lib/groups';
import { type Note, type NoteColor, type SortBy, type ViewMode } from '../lib/notes';
import { useHorizontalSwipe } from '../lib/useHorizontalSwipe';
import { runNoteMenuAction, useFilteredNotes } from '../lib/useNotesListActions';
import { useNotesListState } from '../lib/useNotesListState';
import { usePullRefresh } from '../lib/usePullRefresh';
import { type BottomTab } from './BottomNavBar';
import NotesFooter from './NotesFooter';
import NotesHeader from './NotesHeader';
import NotesListBody from './NotesListBody';
import NotesModals from './NotesModals';
import NotesWallpaper from './NotesWallpaper';
interface NotesListProps {
  notes: Note[];
  trashedNotes: Note[];
  dark: boolean;
  startupMode: 'quick' | 'list';
  sortBy: SortBy;
  viewMode: ViewMode;
  onOpen: (id: string) => void;
  onCreate: (group?: NoteGroup) => void;
  onToggleTheme: () => void;
  onChangeStartupMode: (mode: 'quick' | 'list') => void;
  onChangeSortBy: (s: SortBy) => void;
  onChangeViewMode: (v: ViewMode) => void;
  onSetNoteColor: (id: string, c: NoteColor) => void;
  onSetNoteGroup?: (id: string, g: NoteGroup) => void;
  onMoveToTrash: (id: string) => void;
  onRestoreNote: (id: string) => void;
  onDeleteForever: (id: string) => void;
  onEmptyTrash: () => void;
}
export default function NotesList(p: NotesListProps) {
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<BottomTab>('notes');
  const [groupsEditing, setGroupsEditing] = useState(false);
  const st = useNotesListState(p.notes, p.startupMode, p.onSetNoteGroup);
  const { grp } = st;
  const pull = usePullRefresh(() => { if (p.startupMode === 'quick' && st.barCollapsed) st.setBarCollapsed(false); }, !grp.inGroups);
  const isSelecting = st.selectedIds.length > 0;
  const swipe = useHorizontalSwipe({
    enabled: grp.prefs.enabled && !isSelecting && !groupsEditing,
    onSwipeRight: () => { if (!grp.inGroups) grp.openGroups(); else if (grp.activeGroup) grp.selectGroup(null); },
    onSwipeLeft: () => { if (grp.inGroups) grp.backToAll(); },
  });
  const allFiltered = useFilteredNotes(p.notes, query, st.colorFilter, p.sortBy);
  const groupFiltered = useFilteredNotes(p.notes, query, st.colorFilter, p.sortBy, grp.activeGroup);
  const visibleList = grp.inGroups ? groupFiltered : allFiltered;
  const closeSearch = () => { setQuery(''); setSearchOpen(false); setActiveTab('notes'); };
  const toggleMode = () => {
    const next = p.startupMode === 'quick' ? 'list' : 'quick';
    st.setBarCollapsed(next === 'list'); p.onChangeStartupMode(next);
    st.setToast(next === 'quick' ? 'Режим: Быстрая панель' : 'Режим: Стандартный');
  };
  const onTouchStart = (e: React.TouchEvent | React.MouseEvent) => {
    if ('touches' in e) { const t = e.touches.item(0); pull.onTouchStart(t?.clientY); swipe.onTouchStart(t?.clientX, t?.clientY); }
    if (isSelecting && e.target === e.currentTarget) { st.setSelectedIds([]); return; }
    if (!grp.inGroups && p.startupMode === 'quick' && !st.barCollapsed) st.setBarCollapsed(true);
  };
  const onTouchMove = (e: React.TouchEvent) => { const t = e.touches.item(0); swipe.onTouchMove(t?.clientX, t?.clientY); };
  const onTouchEnd = (e: React.TouchEvent) => { const t = e.changedTouches.item(0); pull.onTouchEnd(t?.clientY); swipe.onTouchEnd(t?.clientX, t?.clientY); };
  const handleTab = (tab: BottomTab) => {
    if (tab === 'notes') { setActiveTab('notes'); grp.backToAll(); setGroupsEditing(false); if (searchOpen) closeSearch(); }
    else if (tab === 'search') { if (searchOpen) closeSearch(); else { setActiveTab('search'); setSearchOpen(true); } }
    else if (tab === 'calendar') st.setToast('Календарь заметок — добавим следующим шагом');
    else if (tab === 'menu') st.openModal('settings');
  };
    const onGroupsRoot = grp.inGroups && !grp.activeGroup;
  if (!onGroupsRoot && groupsEditing) setGroupsEditing(false);
  const showQuickBar = !grp.inGroups && p.startupMode === 'quick' && !st.barCollapsed;
  const activeMenuNote = p.notes.find((n) => n.id === st.selectedIds.at(0)) ?? null;
  const firstColorNote = p.notes.find((n) => n.id === st.colorEditIds.at(0));
  return (
    <div className="relative flex h-full min-h-0 flex-col bg-slate-100/80 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <NotesWallpaper />
      <NotesHeader dark={p.dark} searchOpen={searchOpen} query={query} sortBy={p.sortBy} colorFilter={st.colorFilter} hideSortBar={onGroupsRoot} searchPlaceholder={onGroupsRoot ? 'Поиск групп…' : 'Поиск заметок…'} onOpenSettings={() => st.openModal('appearance')} onQueryChange={setQuery} onCloseSearch={closeSearch} onOpenSheet={() => st.setSheetOpen(true)} />
      <NotesListBody mainRef={pull.mainRef} notes={p.notes} groups={grp.allGroups} allFiltered={allFiltered} groupFiltered={groupFiltered} selectedIds={st.selectedIds} inGroups={grp.inGroups} groupsEnabled={grp.prefs.enabled} groupsEditMode={groupsEditing} activeGroup={grp.activeGroup} searchQuery={query} showQuickBar={showQuickBar} viewMode={p.viewMode} emptyAllFilter={Boolean(query || st.colorFilter !== 'all')} emptyGroupFilter={Boolean(query || st.colorFilter !== 'all' || grp.activeGroup)} dragX={swipe.dragX} dragging={swipe.dragging} onTouchStart={onTouchStart} onTouchMove={onTouchMove} onTouchEnd={onTouchEnd} onSelectGroup={grp.selectGroup} onEditGroup={st.openEditGroup} onDeleteGroup={st.deleteGroup} onReorderGroups={grp.reorderGroups} onGroupsEditModeChange={setGroupsEditing} onCardOpen={(id) => isSelecting ? st.setSelectedIds((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]) : p.onOpen(id)} onCardLongPress={(id) => st.setSelectedIds((prev) => (prev.includes(id) ? prev : [...prev, id]))} onPressGroup={st.setGroupEditNote} />
      <NotesFooter hidden={isSelecting} showQuickBar={showQuickBar} hideCreateButton={onGroupsRoot} inGroups={onGroupsRoot} activeTab={activeTab} isQuick={p.startupMode === 'quick'} onCreate={() => p.onCreate(grp.activeGroup ?? undefined)} onAddGroup={() => st.openCreateGroup(null)} onSelectTab={handleTab} onToggleMode={toggleMode} />
      <NotesModals dark={p.dark} activeMenuNote={activeMenuNote} selectedCount={st.selectedIds.length} allSelected={visibleList.length > 0 && st.selectedIds.length >= visibleList.length} colorEditActive={st.colorEditIds.length > 0} currentEditColor={firstColorNote?.color ?? 'default'} groupEditNote={st.groupEditNote} groups={grp.allGroups} groupFormOpen={st.groupFormOpen} editingGroup={st.editingGroup} sheetOpen={st.sheetOpen} appearanceOpen={st.appearanceOpen} settingsOpen={st.settingsOpen} trashedNotes={p.trashedNotes} startupMode={p.startupMode} groupsPrefs={grp.prefs} colorFilter={st.colorFilter} sortBy={p.sortBy} viewMode={p.viewMode} toast={st.toast} onToggleTheme={p.onToggleTheme} onCloseMenu={() => st.setSelectedIds([])} onMenuAction={(action, note) => runNoteMenuAction({ action, note, selectedIds: st.selectedIds, filtered: visibleList, setSelectedIds: st.setSelectedIds, setColorEditIds: st.setColorEditIds, onMoveToTrash: p.onMoveToTrash, setToast: st.setToast })} onCloseSheet={() => st.setSheetOpen(false)} onSelectColorFilter={st.setColorFilter} onChangeSortBy={p.onChangeSortBy} onChangeViewMode={p.onChangeViewMode} onCloseColorEdit={() => st.setColorEditIds([])} onApplyNoteColor={(c) => { st.colorEditIds.forEach((id) => p.onSetNoteColor(id, c)); st.setColorEditIds([]); st.setToast('Цвет обновлён'); }} onCloseGroupEdit={() => st.setGroupEditNote(null)} onSelectNoteGroup={(id, g) => { p.onSetNoteGroup?.(id, g); st.setToast('Группа обновлена'); }} onOpenCreateGroup={st.openCreateGroup} onCloseGroupForm={st.closeGroupForm} onSaveGroup={st.saveGroup} onDeleteGroup={st.deleteGroup} onCloseAppearance={st.closeModal} onCloseSettings={st.closeModal} onChangeStartupMode={p.onChangeStartupMode} onChangeGroupsPrefs={grp.setPrefs} onRestoreNote={p.onRestoreNote} onDeleteForever={p.onDeleteForever} onEmptyTrash={p.onEmptyTrash} />
    </div>
  );
}
