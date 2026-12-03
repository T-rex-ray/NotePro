import { Bell, FileDown, Lock, ScanText, Search, Send } from 'lucide-react';
import Nav3DItem from './Nav3DItem';
export type EditorOptionAction = 'lock' | 'remind' | 'share' | 'ocr' | 'search' | 'pdf';
interface EditorOptionsBarProps {
  open: boolean;
  onAction: (action: EditorOptionAction) => void;
}
const OPTIONS: { id: EditorOptionAction; label: string; icon: typeof Lock }[] = [
  { id: 'lock', label: 'Блок', icon: Lock },
  { id: 'remind', label: 'Напомнить', icon: Bell },
  { id: 'share', label: 'Отправить', icon: Send },
  { id: 'ocr', label: 'С фото', icon: ScanText },
  { id: 'search', label: 'Поиск', icon: Search },
  { id: 'pdf', label: 'PDF', icon: FileDown },
];
export default function EditorOptionsBar({ open, onAction }: EditorOptionsBarProps) {
  return (
    <div
      className={`grid shrink-0 overflow-hidden transition-all duration-200 ease-out ${
        open
          ? 'grid-rows-[1fr] border-b border-teal-200/70 bg-teal-100/45 opacity-100 dark:border-slate-800 dark:bg-slate-900/70'
          : 'grid-rows-[0fr] border-b border-transparent opacity-0 pointer-events-none'
      }`}
    >
      <div className="min-h-0">
        <div className="grid grid-cols-6 gap-1 px-2 py-2.5">
          {OPTIONS.map(({ id, label, icon: Icon }) => (
            <div key={id} className="flex flex-col items-center gap-1">
              <Nav3DItem label={label} onClick={() => onAction(id)}>
                <Icon size={18} strokeWidth={2.1} />
              </Nav3DItem>
              <span className="w-full truncate text-center text-[10px] font-medium leading-none text-teal-900/80 dark:text-teal-200/80">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
