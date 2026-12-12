export interface GroupsPrefs {
  enabled: boolean;
  startOnGroups: boolean;
  quickBarInGroups: boolean;
}
const STORAGE_KEY = 'mynotepro_groups_prefs_v1';
export const DEFAULT_GROUPS_PREFS: GroupsPrefs = {
  enabled: true,
  startOnGroups: false,
  quickBarInGroups: true,
};
export function loadGroupsPrefs(): GroupsPrefs {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_GROUPS_PREFS;
    const parsed = JSON.parse(raw) as Partial<GroupsPrefs>;
    return {
      enabled:
        typeof parsed.enabled === 'boolean'
          ? parsed.enabled
          : DEFAULT_GROUPS_PREFS.enabled,
      startOnGroups:
        typeof parsed.startOnGroups === 'boolean'
          ? parsed.startOnGroups
          : DEFAULT_GROUPS_PREFS.startOnGroups,
      quickBarInGroups:
        typeof parsed.quickBarInGroups === 'boolean'
          ? parsed.quickBarInGroups
          : DEFAULT_GROUPS_PREFS.quickBarInGroups,
    };
  } catch {
    return DEFAULT_GROUPS_PREFS;
  }
}
export function saveGroupsPrefs(prefs: GroupsPrefs): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  } catch {}
}
