import { useCallback, useEffect, useRef, useState } from 'react';
import { type GroupMeta, type NoteGroup } from './groups';
import { type Note, type NoteColor } from './notes';
import { useGroupsNavigation } from './useGroupsNavigation';
export function useNotesListState(
  notes: Note[],
  startupMode: 'quick' | 'list',
  onSetNoteGroup?: (id: string, g: NoteGroup) => void
) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [colorEditIds, setColorEditIds] = useState<string[]>([]);
  const [groupEditNote, setGroupEditNote] = useState<Note | null>(null);
  const [groupFormOpen, setGroupFormOpen] = useState(false);
  const [editingGroup, setEditingGroup] = useState<GroupMeta | null>(null);
  const [pendingNote, setPendingNote] = useState<Note | null>(null);
  const [colorFilter, setColorFilter] = useState<NoteColor | 'all'>('all');
  const [sheetOpen, setSheetOpen] = useState(false);
  const [appearanceOpen, setAppearanceOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [barCollapsed, setBarCollapsed] = useState(false);
  const [toast, setToast] = useState('');
  const modalRef = useRef<'appearance' | 'settings' | null>(null);
  const grp = useGroupsNavigation();
  useEffect(() => { setBarCollapsed(startupMode === 'list'); }, [startupMode]);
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
    const m = history.state?.modal;
    if (m === 'trash') history.go(-2);
    else if (m === 'settings' || m === 'appearance') history.back();
  }, []);
  useEffect(() => {
    if (!settingsOpen && !appearanceOpen) return;
    const onPop = (e: PopStateEvent) => {
      const m = e.state?.modal;
      if (m === 'settings' || m === 'trash' || m === 'appearance') return;
      modalRef.current = null; setAppearanceOpen(false); setSettingsOpen(false);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [settingsOpen, appearanceOpen]);
  const openCreateGroup = (forNote?: Note | null) => {
    setEditingGroup(null); setPendingNote(forNote ?? null); setGroupFormOpen(true);
  };
  const openEditGroup = (g: GroupMeta) => {
    setEditingGroup(g); setPendingNote(null); setGroupFormOpen(true);
  };
  const closeGroupForm = () => {
    setGroupFormOpen(false); setEditingGroup(null); setPendingNote(null);
  };
  const saveGroup = (data: { id?: string; label: string; image?: string }) => {
    const savedId = grp.saveGroup(data);
    if (pendingNote && !data.id) {
      onSetNoteGroup?.(pendingNote.id, savedId); setPendingNote(null);
      setToast('Группа создана и назначена');
    } else setToast(data.id ? 'Группа обновлена' : 'Группа создана');
  };
  const deleteGroup = (id: string) => {
    notes.forEach((n) => { if (n.group === id) onSetNoteGroup?.(n.id, 'other'); });
    grp.deleteGroup(id); setToast('Группа удалена, заметки в «Разное»');
  };
  return {
    grp, selectedIds, setSelectedIds, colorEditIds, setColorEditIds,
    groupEditNote, setGroupEditNote, groupFormOpen, editingGroup,
    openCreateGroup, openEditGroup, closeGroupForm, saveGroup, deleteGroup,
    colorFilter, setColorFilter, sheetOpen, setSheetOpen,
    appearanceOpen, settingsOpen, openModal, closeModal,
    barCollapsed, setBarCollapsed, toast, setToast,
  };
}
