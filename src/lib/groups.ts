export type NoteGroup = 'home' | 'work' | 'hobby' | 'other';
export interface GroupMeta {
  id: NoteGroup;
  label: string;
}
export const NOTE_GROUPS: GroupMeta[] = [
  { id: 'home', label: 'Дом' },
  { id: 'work', label: 'Работа' },
  { id: 'hobby', label: 'Хобби' },
  { id: 'other', label: 'Разное' },
];
export function resolveGroup(group?: NoteGroup): NoteGroup {
  if (group === 'home' || group === 'work' || group === 'hobby') {
    return group;
  }
  return 'other';
}
export function groupLabel(group?: NoteGroup): string {
  const id = resolveGroup(group);
  return NOTE_GROUPS.find((g) => g.id === id)?.label ?? 'Разное';
}
