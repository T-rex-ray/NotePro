import {
  Archive,
  Bell,
  CheckSquare,
  CopyPlus,
  FileDown,
  Lock,
  Palette,
  Pin,
  Send,
  Trash2,
  X,
} from 'lucide-react';
import { noteTitle, type Note } from '../lib/notes';
import Nav3DItem from './Nav3DItem';
export type ContextAction =
  | 'select'
  | 'duplicate'
  | 'pin'
  | 'share'
  | 'lock'
  | 'archive'
  | 'delete'
  | 'color'
  | 'remind'
  | 'pdf';
interface NoteContextMenuProps {
  note: Note | null;
  selectedCount: number;
  allSelected: boolean;
  onClose: () => void;
  onAction: (action: ContextAction, note: Note) => void;
}
export default function NoteContextMenu({
  note,
  selectedCount,
  allSelected,
  onClose,
  onAction,
}: NoteContextMenuProps) {
  if (!note || selectedCount === 0) return null;
  const isMulti = selectedCount > 1;
  const items: { id: ContextAction; label: string; icon: typeof Pin; danger?: boolean }[] = [
    { id: 'select', label: allSelected ? 'Снять все' : 'Выбрать все', icon: CheckSquare },
    { id: 'duplicate', label: 'Дублировать', icon: CopyPlus },
    { id: 'pin', label: 'Закрепить', icon: Pin },
    { id: 'share', label: 'Отправить', icon: Send },
    { id: 'lock', label: 'Блок', icon: Lock },
    { id: 'archive', label: 'Архив', icon: Archive },
    { id: 'delete', label: 'Удалить', icon: Trash2, danger: true },
    { id: 'color', label: 'Цвет', icon: Palette },
    { id: 'remind', label: 'Напомнить', icon: Bell },
    { id: 'pdf', label: 'PDF', icon: FileDown },
  ];
  return (
    <div
      style={{
        paddingBottom: 'max(env(safe-area-inset-bottom), 0.75rem)',
        WebkitBackdropFilter: 'blur(12px)',
        backdropFilter: 'blur(12px)',
      }}
      className="fixed inset-x-0 bottom-0 z-40 rounded-t-3xl border-t border-teal-300/60 bg-white/75 px-2.5 pt-2.5 shadow-[0_-8px_28px_rgba(15,118,110,0.14)] dark:border-teal-700/50 dark:bg-slate-900/80 dark:shadow-[0_-10px_32px_rgba(0,0,0,0.65)]"
    >
      <div className="mb-2.5 flex items-center justify-between px-2">
        <span className="truncate pr-2 text-sm font-semibold text-teal-950 dark:text-teal-100">
          {isMulti ? `Выбрано: ${selectedCount}` : noteTitle(note)}
        </span>
        <button
          onClick={onClose}
          aria-label="Закрыть"
          className="rounded-full p-1 text-teal-800/70 transition hover:bg-teal-200/40 dark:text-teal-300/70 dark:hover:bg-slate-800"
        >
          <X size={18} />
        </button>
      </div>
      <div className="grid grid-cols-5 gap-y-2.5 gap-x-1">
        {items.map(({ id, label, icon: Icon, danger }) => {
          const disabled = isMulti && (id === 'share' || id === 'pdf');
          return (
            <div
              key={id}
              className={`flex flex-col items-center gap-1 transition-opacity ${
                disabled ? 'pointer-events-none opacity-35' : ''
              }`}
            >
              <Nav3DItem label={label} onClick={() => onAction(id, note)}>
                <Icon
                  size={18}
                  strokeWidth={2.1}
                  className={danger ? 'text-red-500 dark:text-red-400' : undefined}
                />
              </Nav3DItem>
              <span
                className={`w-full truncate text-center text-[10px] font-medium leading-none ${
                  danger
                    ? 'text-red-600 dark:text-red-400'
                    : 'text-teal-950/80 dark:text-teal-200/80'
                }`}
              >
                {label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
