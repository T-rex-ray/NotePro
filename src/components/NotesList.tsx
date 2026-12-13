import { useCallback, useEffect, useRef, useState } from 'react';
import { type NoteGroup } from '../lib/groups';
import { type Note, type NoteColor, type SortBy, type ViewMode } from '../lib/notes';
import { useGroupsNavigation } from '../lib/useGroupsNavigation';
import { useHorizontalSwipe } from '../lib/useHorizontalSwipe';
import { runNoteMenuAction, useFilteredNotes } from '../lib/useNotesListActions';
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
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [colorEditIds, setColorEditIds] = useState<string[]>([]);
  const [groupEditNote, setGroupEditNote] = useState<Note | null>(null);
  const [colorFilter, setColorFilter] = useState<NoteColor | 'all'>('all');
  const [sheetOpen, setSheetOpen] = useState(false);
  const [appearanceOpen, setAppearanceOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [barCollapsed, setBarCollapsed] = useState(false);
  const [toast, setToast] = useState('');
  const modalRef = useRef<'appearance' | 'settings' | null>(null);
  const grp = useGroupsNavigation();
  const pull = usePullRefresh(() => {
    if (p.startupMode === 'quick' && barCollapsed) setBarCollapsed(false);
  }, !grp.inGroups);
  const isSelecting = selectedIds.length > 0;
  const swipe = useHorizontalSwipe({
    enabled: grp.prefs.enabled && !isSelecting,
    onSwipeRight: () => {
      if (!grp.inGroups) grp.openGroups();
      else if (grp.activeGroup) grp.selectGroup(null);
    },
    onSwipeLeft: () => {
      if (grp.inGroups) grp.backToAll();
    },
  });
  const allFiltered = useFilteredNotes(p.notes, query, colorFilter, p.sortBy);
  const groupFiltered = useFilteredNotes(p.notes, query, colorFilter, p.sortBy, grp.activeGroup);
  const visibleList = grp.inGroups ? groupFiltered : allFiltered;
  useEffect(() => { setBarCollapsed(p.startupMode === 'list'); }, [p.startupMode]);
  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(''), 2000);
    return () => window.clearTimeout(t);
  }, [toast]);
  const openModal = useCallback((type: 'appearance' | 'settings') => {
    if (!modalRef.current) { modalRef.current = type; history.pushState({ modal: type }, ''); }
    if (type === 'appearance') setAppearanceOpen(true); else setSettingsOpen(true);
  }, []);
  const closeModal = useCallback(() => {
    modalRef.current = null;
    setAppearanceOpen(false);
    setSettingsOpen(false);
    if (history.state?.modal === 'trash') history.go(-2);
    else if (history.state?.modal === 'settings' || history.state?.modal === 'appearance') history.back();
  }, []);
  useEffect(() => {
    if (!settingsOpen && !appearanceOpen) return;
    const onPop = (e: PopStateEvent) => {
      if (e.state?.modal === 'settings' || e.state?.modal === 'trash' || e.state?.modal === 'appearance') return;
      modalRef.current = null; setAppearanceOpen(false); setSettingsOpen(false);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [settingsOpen, appearanceOpen]);
  const closeSearch = () => { setQuery(''); setSearchOpen(false); setActiveTab('notes'); };
  const toggleMode = () => {
    const next = p.startupMode === 'quick' ? 'list' : 'quick';
    setBarCollapsed(next === 'list'); p.onChangeStartupMode(next);
    setToast(next === 'quick' ? 'Режим: Быстрая панель' : 'Режим: Стандартный');
  };
  const onTouchStart = (e: React.TouchEvent | React.MouseEvent) => {
    if ('touches' in e) {
      const t = e.touches.item(0);
      pull.onTouchStart(t?.clientY);
      swipe.onTouchStart(t?.clientX, t?.clientY);
    }
    if (isSelecting && e.target === e.currentTarget) { setSelectedIds([]); return; }
    if (!grp.inGroups && p.startupMode === 'quick' && !barCollapsed) setBarCollapsed(true);
  };
  const onTouchMove = (e: React.TouchEvent) => {
    const t = e.touches.item(0);
    swipe.onTouchMove(t?.clientX, t?.clientY);
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const t = e.changedTouches.item(0);
    pull.onTouchEnd(t?.clientY);
    swipe.onTouchEnd(t?.clientX, t?.clientY);
  };
  const handleTab = (tab: BottomTab) => {
    if (tab === 'notes') { setActiveTab('notes'); grp.backToAll(); if (searchOpen) closeSearch(); }
    else if (tab === 'search') { if (searchOpen) closeSearch(); else { setActiveTab('search'); setSearchOpen(true); } }
    else if (tab === 'calendar') setToast('Календарь заметок — добавим следующим шагом');
    else if (tab === 'menu') openModal('settings');
  };
  const showQuickBar = grp.inGroups ? grp.prefs.quickBarInGroups : p.startupMode === 'quick' && !barCollapsed;
  const activeMenuNote = p.notes.find((n) => n.id === selectedIds.at(0)) ?? null;
  const firstColorNote = p.notes.find((n) => n.id === colorEditIds.at(0));
  return (
    <div className="relative flex h-full min-h-0 flex-col bg-slate-100/80 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <NotesWallpaper />
      <NotesHeader dark={p.dark} searchOpen={searchOpen} query={query} sortBy={p.sortBy} colorFilter={colorFilter} onOpenSettings={() => openModal('appearance')} onQueryChange={setQuery} onCloseSearch={closeSearch} onOpenSheet={() => setSheetOpen(true)} />
      <NotesListBody mainRef={pull.mainRef} notes={p.notes} allFiltered={allFiltered} groupFiltered={groupFiltered} selectedIds={selectedIds} inGroups={grp.inGroups} groupsEnabled={grp.prefs.enabled} activeGroup={grp.activeGroup} searchQuery={query} showQuickBar={showQuickBar} viewMode={p.viewMode} emptyAllFilter={Boolean(query || colorFilter !== 'all')} emptyGroupFilter={Boolean(query || colorFilter !== 'all' || grp.activeGroup)} dragX={swipe.dragX} dragging={swipe.dragging} onTouchStart={onTouchStart} onTouchMove={onTouchMove} onTouchEnd={onTouchEnd} onSelectGroup={grp.selectGroup} onCardOpen={(id) => isSelecting ? setSelectedIds((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]) : p.onOpen(id)} onCardLongPress={(id) => setSelectedIds((prev) => (prev.includes(id) ? prev : [...prev, id]))} onPressGroup={setGroupEditNote} />
      <NotesFooter hidden={isSelecting} showQuickBar={showQuickBar} activeTab={activeTab} isQuick={p.startupMode === 'quick'} onCreate={() => p.onCreate(grp.activeGroup ?? undefined)} onSelectTab={handleTab} onToggleMode={toggleMode} />
      <NotesModals dark={p.dark} activeMenuNote={activeMenuNote} selectedCount={selectedIds.length} allSelected={visibleList.length > 0 && selectedIds.length >= visibleList.length} colorEditActive={colorEditIds.length > 0} currentEditColor={firstColorNote?.color ?? 'default'} groupEditNote={groupEditNote} sheetOpen={sheetOpen} appearanceOpen={appearanceOpen} settingsOpen={settingsOpen} trashedNotes={p.trashedNotes} startupMode={p.startupMode} groupsPrefs={grp.prefs} colorFilter={colorFilter} sortBy={p.sortBy} viewMode={p.viewMode} toast={toast} onToggleTheme={p.onToggleTheme} onCloseMenu={() => setSelectedIds([])} onMenuAction={(action, note) => runNoteMenuAction({ action, note, selectedIds, filtered: visibleList, setSelectedIds, setColorEditIds, onMoveToTrash: p.onMoveToTrash, setToast })} onCloseSheet={() => setSheetOpen(false)} onSelectColorFilter={setColorFilter} onChangeSortBy={p.onChangeSortBy} onChangeViewMode={p.onChangeViewMode} onCloseColorEdit={() => setColorEditIds([])} onApplyNoteColor={(c) => { colorEditIds.forEach((id) => p.onSetNoteColor(id, c)); setColorEditIds([]); setToast('Цвет обновлён'); }} onCloseGroupEdit={() => setGroupEditNote(null)} onSelectNoteGroup={(id, g) => { p.onSetNoteGroup?.(id, g); setToast('Группа обновлена'); }} onCloseAppearance={closeModal} onCloseSettings={closeModal} onChangeStartupMode={p.onChangeStartupMode} onChangeGroupsPrefs={grp.setPrefs} onRestoreNote={p.onRestoreNote} onDeleteForever={p.onDeleteForever} onEmptyTrash={p.onEmptyTrash} />
    </div>
  );
}
