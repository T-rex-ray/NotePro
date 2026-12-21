import { useCallback, useEffect, useState } from 'react';
import {
  loadAllGroups,
  saveAllGroups,
  type GroupMeta,
  type NoteGroup,
} from './groups';
import {
  loadGroupsPrefs,
  saveGroupsPrefs,
  type GroupsPrefs,
} from './groupsPrefs';

const NAV_KEY = 'mynotepro_groups_nav_v1';

interface NavState {
  inGroups: boolean;
  activeGroup: NoteGroup | null;
}

function loadNav(prefs: GroupsPrefs): NavState {
  if (!prefs.enabled) return { inGroups: false, activeGroup: null };
  try {
    const raw = sessionStorage.getItem(NAV_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<NavState>;
      return {
        inGroups: Boolean(parsed.inGroups),
        activeGroup: parsed.activeGroup ?? null,
      };
    }
  } catch {}
  return { inGroups: prefs.startOnGroups, activeGroup: null };
}

export function useGroupsNavigation() {
  const [prefs, setPrefs] = useState<GroupsPrefs>(() => loadGroupsPrefs());
  const [allGroups, setAllGroups] = useState<GroupMeta[]>(() =>
    loadAllGroups()
  );
  const [nav, setNav] = useState<NavState>(() => loadNav(loadGroupsPrefs()));

  useEffect(() => {
    saveGroupsPrefs(prefs);
    if (!prefs.enabled) {
      setNav({ inGroups: false, activeGroup: null });
    }
  }, [prefs]);

  useEffect(() => {
    saveAllGroups(allGroups);
  }, [allGroups]);

  useEffect(() => {
    try {
      sessionStorage.setItem(NAV_KEY, JSON.stringify(nav));
    } catch {}
  }, [nav]);

  useEffect(() => {
    const onPop = (e: PopStateEvent) => {
      const st = e.state;
      if (st?.view === 'editor' || st?.modal) return;
      if (st?.groupView === 'list' && st.group) {
        setNav({ inGroups: true, activeGroup: st.group });
      } else if (st?.groupView === 'grid') {
        setNav({ inGroups: true, activeGroup: null });
      } else if (!st?.groupView && nav.inGroups) {
        setNav({ inGroups: false, activeGroup: null });
      }
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [nav.inGroups]);

  const openGroups = useCallback(() => {
    if (!prefs.enabled) return;
    history.pushState({ groupView: 'grid' }, '');
    setNav({ inGroups: true, activeGroup: null });
  }, [prefs.enabled]);

  const selectGroup = useCallback((group: NoteGroup | null) => {
    if (group) {
      history.pushState({ groupView: 'list', group }, '');
      setNav({ inGroups: true, activeGroup: group });
    } else {
      if (history.state?.groupView === 'list') history.back();
      else setNav({ inGroups: true, activeGroup: null });
    }
  }, []);

  const backToAll = useCallback(() => {
    if (history.state?.groupView === 'list') history.go(-2);
    else if (history.state?.groupView === 'grid') history.back();
    setNav({ inGroups: false, activeGroup: null });
  }, []);

  const saveGroup = useCallback(
    (data: { id?: string; label: string; image?: string }): NoteGroup => {
      if (data.id) {
        setAllGroups((prev) =>
          prev.map((g) =>
            g.id === data.id
              ? { ...g, label: data.label, image: data.image }
              : g
          )
        );
        return data.id;
      }
      const newId = `custom_${Date.now().toString(36)}`;
      setAllGroups((prev) => [
        ...prev,
        { id: newId, label: data.label, image: data.image, custom: true },
      ]);
      return newId;
    },
    []
  );

  const reorderGroups = useCallback((fromId: string, toId: string) => {
    if (fromId === toId) return;
    setAllGroups((prev) => {
      const fromIdx = prev.findIndex((g) => g.id === fromId);
      const toIdx = prev.findIndex((g) => g.id === toId);
      if (fromIdx === -1 || toIdx === -1) return prev;
      const next = [...prev];
      const temp = next[fromIdx];
      next[fromIdx] = next[toIdx];
      next[toIdx] = temp;
      return next;
    });
  }, []);

      const fromIdx = prev.findIndex((g) => g.id === fromId);
      const toIdx = prev.findIndex((g) => g.id === toId);
      if (fromIdx === -1 || toIdx === -1) return prev;
      const next = [...prev];
      const [moved] = next.splice(fromIdx, 1);
      next.splice(toIdx, 0, moved);
      return next;
    });
  }, []);

  return {
    prefs,
    setPrefs,
    allGroups,
    inGroups: nav.inGroups,
    activeGroup: nav.activeGroup,
    openGroups,
    selectGroup,
    backToAll,
    saveGroup,
    deleteGroup,
    reorderGroups,
  };
}
