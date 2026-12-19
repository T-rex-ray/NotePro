import { useEffect, useRef, useState } from 'react';
import { Folder, ImagePlus, Trash2, X } from 'lucide-react';
import { compressGroupImage, type GroupMeta } from '../lib/groups';

interface CreateGroupModalProps {
  open: boolean;
  editingGroup?: GroupMeta | null;
  onClose: () => void;
  onSave: (data: { id?: string; label: string; image?: string }) => void;
  onDelete?: (id: string) => void;
}

export default function CreateGroupModal({
  open,
  editingGroup,
  onClose,
  onSave,
  onDelete,
}: CreateGroupModalProps) {
  const [label, setLabel] = useState('');
  const imgState = useState<string | undefined>(undefined);
  const image = imgState[0];
  const setImage = imgState[1];
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setLabel(editingGroup?.label ?? '');
    setImage(editingGroup?.image);
    setError('');
    setBusy(false);
  }, [open, editingGroup]);

  if (!open) return null;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setBusy(true);
    setError('');
    try {
      const compressed = await compressGroupImage(file);
      setImage(compressed);
    } catch {
      setError('Не удалось обработать картинку');
    } finally {
      setBusy(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = label.trim();
    if (!clean) {
      setError('Введите название группы');
      return;
    }
    onSave({ id: editingGroup?.id, label: clean, image });
    onClose();
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 px-5 backdrop-blur-xs"
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        style={{ WebkitBackdropFilter: 'blur(14px)', backdropFilter: 'blur(14px)' }}
        className="w-full max-w-sm rounded-3xl border border-teal-300/60 bg-white/90 p-5 shadow-2xl dark:border-teal-700/50 dark:bg-slate-900/95"
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            {editingGroup ? 'Редактировать группу' : 'Новая группа'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть"
            className="rounded-full p-1 text-slate-400 transition hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mb-4 flex items-center gap-3.5">
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            disabled={busy}
            className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-teal-400/70 bg-teal-50/70 text-teal-700 transition hover:bg-teal-100/70 active:scale-95 dark:border-teal-600/60 dark:bg-teal-950/60 dark:text-teal-300"
          >
            {image ? (
              <img src={image} alt="Превью" className="h-full w-full object-cover" />
            ) : (
              <Folder size={26} strokeWidth={1.9} />
            )}
          </button>
          <div className="min-w-0 flex-1 space-y-1.5">
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              disabled={busy}
              className="inline-flex items-center gap-1.5 rounded-xl border border-teal-300/70 bg-teal-50/80 px-3 py-1.5 text-xs font-medium text-teal-900 transition hover:bg-teal-100 active:scale-95 dark:border-teal-700/60 dark:bg-teal-950/70 dark:text-teal-200"
            >
              <ImagePlus size={14} />
              <span>{busy ? 'Сжатие…' : image ? 'Заменить фото' : 'Выбрать фото'}</span>
            </button>
            {image && (
              <div>
                <button
                  type="button"
                  onClick={() => setImage(undefined)}
                  className="text-[11px] text-slate-400 underline hover:text-slate-600 dark:hover:text-slate-300"
                >
                  Убрать картинку
                </button>
              </div>
            )}
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>

        <div className="mb-3">
          <label className="mb-1 block text-xs font-medium text-slate-500 dark:text-slate-400">
            Название группы
          </label>
          <input
            type="text"
            maxLength={20}
            value={label}
            onChange={(e) => {
              setLabel(e.target.value);
              setError('');
            }}
            placeholder="Например: Учёба, Авто, Идеи…"
            autoFocus
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />
          {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
        </div>

        <div className="mt-5 flex items-center justify-between gap-2">
          {editingGroup && onDelete ? (
            <button
              type="button"
              onClick={() => {
                onDelete(editingGroup.id);
                onClose();
              }}
              className="inline-flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-medium text-red-500 transition hover:bg-red-50 dark:hover:bg-red-950/50"
            >
              <Trash2 size={14} />
              <span>Удалить</span>
            </button>
          ) : (
            <span />
          )}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl px-3.5 py-2 text-xs font-medium text-slate-500 transition hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
            >
              Отмена
            </button>
            <button
              type="submit"
              disabled={busy}
              className="rounded-xl bg-teal-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-teal-500 active:scale-95 disabled:opacity-50"
            >
              Сохранить
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
