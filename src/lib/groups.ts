export type NoteGroup = string;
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
const CUSTOM_GROUPS_KEY = 'mynotepro_custom_groups_v1';
export function loadCustomGroups(): GroupMeta[] {
  try {
    const raw = localStorage.getItem(CUSTOM_GROUPS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((g) => g && typeof g.id === 'string' && typeof g.label === 'string')
      .map((g) => ({
        id: g.id,
        label: g.label.trim() || 'Без названия',
        image: typeof g.image === 'string' ? g.image : undefined,
        custom: true,
      }));
  } catch {
    return [];
  }
}
export function saveCustomGroups(groups: GroupMeta[]): void {
  try {
    localStorage.setItem(CUSTOM_GROUPS_KEY, JSON.stringify(groups));
  } catch {}
}
export function getAllGroups(customGroups: GroupMeta[] = loadCustomGroups()): GroupMeta[] {
  return [...DEFAULT_GROUPS, ...customGroups];
}
export function resolveGroup(
  group?: NoteGroup,
  allGroups: GroupMeta[] = getAllGroups()
): NoteGroup {
  if (group && allGroups.some((g) => g.id === group)) {
    return group;
  }
  return 'other';
}
export function findGroupMeta(
  group?: NoteGroup,
  allGroups: GroupMeta[] = getAllGroups()
): GroupMeta {
  const id = resolveGroup(group, allGroups);
  return allGroups.find((g) => g.id === id) ?? DEFAULT_GROUPS[3];
}
export function groupLabel(
  group?: NoteGroup,
  allGroups: GroupMeta[] = getAllGroups()
): string {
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
        if (!ctx) {
          reject(new Error('Canvas недоступен'));
          return;
        }
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        resolve(canvas.toDataURL('image/webp', 0.82));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
