export type NoteGroup = string;
export type GroupColumns = 2 | 3 | 4;
export interface GroupMeta {
  id: NoteGroup;
  label: string;
  image?: string;
  custom?: boolean;
}
export const DEFAULT_GROUPS: GroupMeta[] = [
  { id: 'home', label: 'Дом' },
  { id: 'work', label: 'Работа' },
  { id: 'hobby', label: 'Хобби' },
  { id: 'other', label: 'Разное' },
];
export const NOTE_GROUPS = DEFAULT_GROUPS;
const GROUPS_LIST_KEY = 'mynotepro_groups_list_v2';
const GROUPS_COLS_KEY = 'mynotepro_groups_cols_v1';
export function loadGroupColumns(): GroupColumns {
  try {
    const v = Number(localStorage.getItem(GROUPS_COLS_KEY));
    if (v === 2 || v === 3 || v === 4) return v;
  } catch {}
  return 2;
}
export function saveGroupColumns(cols: GroupColumns): void {
  try {
    localStorage.setItem(GROUPS_COLS_KEY, String(cols));
  } catch {}
}
export function loadAllGroups(): GroupMeta[] {
  try {
    const raw = localStorage.getItem(GROUPS_LIST_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const clean = parsed
          .filter((g) => g && typeof g.id === 'string' && typeof g.label === 'string')
          .map((g) => ({
            id: g.id,
            label: g.label.trim() || 'Без названия',
            image: typeof g.image === 'string' ? g.image : undefined,
            custom: g.id !== 'other',
          }));
        if (clean.length > 0) return clean;
      }
    }
  } catch {}
  return [...DEFAULT_GROUPS];
}
export function saveAllGroups(groups: GroupMeta[]): void {
  try {
    localStorage.setItem(GROUPS_LIST_KEY, JSON.stringify(groups));
  } catch {}
}
export const loadCustomGroups = loadAllGroups;
export const saveCustomGroups = saveAllGroups;
export function getAllGroups(groups?: GroupMeta[]): GroupMeta[] {
  return Array.isArray(groups) && groups.length > 0 ? groups : loadAllGroups();
}
export function resolveGroup(group?: NoteGroup, allGroups?: GroupMeta[]): NoteGroup {
  const list = getAllGroups(allGroups);
  if (group && list.some((g) => g.id === group)) return group;
  return list.some((g) => g.id === 'other') ? 'other' : list[0]?.id ?? 'other';
}
export function findGroupMeta(group?: NoteGroup, allGroups?: GroupMeta[]): GroupMeta {
  const list = getAllGroups(allGroups);
  const id = resolveGroup(group, list);
  return list.find((g) => g.id === id) ?? DEFAULT_GROUPS[3];
}
export function groupLabel(group?: NoteGroup, allGroups?: GroupMeta[]): string {
  return findGroupMeta(group, allGroups).label;
}
export function compressGroupImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Ошибка чтения файла'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Некорректное изображение'));
      img.onload = () => {
        const size = 128;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) { reject(new Error('Canvas недоступен')); return; }
        const minSide = Math.min(img.width, img.height);
        ctx.drawImage(img, (img.width - minSide) / 2, (img.height - minSide) / 2, minSide, minSide, 0, 0, size, size);
        resolve(canvas.toDataURL('image/webp', 0.82));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
