import { useEffect, useState } from 'react';
import { type NoteGroup } from './groups';
import {
  loadGroupsPrefs,
  saveGroupsPrefs,
  type GroupsPrefs,
} from './groupsPrefs';
export function useGroupsNavigation() {
  const [prefs, setPrefs] = useState<GroupsPrefs>(() => loadGroupsPrefs());
  const [inGroups, setInGroups] = useState(
    () => prefs.enabled && prefs.startOnGroups
  );
  const [activeGroup, setActiveGroup] = useState<NoteGroup | null>(null);
  useEffect(() => {
    saveGroupsPrefs(prefs);
    if (!prefs.enabled) {
      setInGroups(false);
      setActiveGroup(null);
    }
  }, [prefs]);
  const openGroups = () => {
    if (!prefs.enabled) return;
    setInGroups(true);
    setActiveGroup(null);
  };
  const stepLeft = () => {
    if (!inGroups) return;
    if (activeGroup) {
      setActiveGroup(null);
      return;
    }
    setInGroups(false);
  };
  const resetToAll = () => {
    setInGroups(false);
    setActiveGroup(null);
  };
  return {
    prefs,
    setPrefs,
    inGroups,
    activeGroup,
    setActiveGroup,
    openGroups,
    stepLeft,
    resetToAll,
  };
}
