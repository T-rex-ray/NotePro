import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  getAllGroups,
  loadCustomGroups,
  saveCustomGroups,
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
  const [customGroups, setCustomGroups] = useState<GroupMeta[]>(() =>
    loadCustomGroups()
  );
  const [nav, setNav] = useState<NavState>(() => loadNav(loadGroupsPrefs()));

  const allGroups = useMemo(
    () => getAllGroups(customGroups),
    [customGroups]
  );

  useEffect(() => {
    saveGroupsPrefs(prefs);
    if (!prefs.enabled) {
      setNav({ inGroups: false, activeGroup: null });
    }
  }, [prefs]);

  useEffect(() => {
    saveCustomGroups(customGroups);
  }, [customGroups]);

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
        setCustomGroups((prev) =>
          prev.map((g) =>
            g.id === data.id
              ? { ...g, label: data.label, image: data.image }
              : g
          )
        );
        return data.id;
      }
      const newId = `custom_${Date.now().toString(36)}`;
      setCustomGroups((prev) => [
        ...prev,
        { id: newId, label: data.label, image: data.image, custom: true },
      ]);
      return newId;
    },
    []
  );

  const deleteGroup = useCallback((id: string) => {
    setCustomGroups((prev) => prev.filter((g) => g.id !== id));
    setNav((prev) =>
      prev.activeGroup === id ? { ...prev, activeGroup: null } : prev
    );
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
  };
}
