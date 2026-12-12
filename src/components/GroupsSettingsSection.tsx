import { Home, Layers, Zap } from 'lucide-react';
import { type GroupsPrefs } from '../lib/groupsPrefs';
interface GroupsSettingsSectionProps {
  prefs: GroupsPrefs;
  onChange: (next: GroupsPrefs) => void;
}
function SwitchPill({ checked }: { checked: boolean }) {
  return (
    <span
      className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors duration-200 ${
        checked ? 'bg-teal-500' : 'bg-slate-200 dark:bg-slate-700'
      }`}
    >
      <span
        className={`inline-block h-5 w-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
          checked ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </span>
  );
}
export default function GroupsSettingsSection({
  prefs,
  onChange,
}: GroupsSettingsSectionProps) {
  const toggleEnabled = () => {
    const enabled = !prefs.enabled;
    onChange({
      ...prefs,
      enabled,
      startOnGroups: enabled ? prefs.startOnGroups : false,
    });
  };
  return (
    <>
      <button
        type="button"
        onClick={toggleEnabled}
        className="flex w-full items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-teal-300 active:scale-[0.99] dark:border-slate-700 dark:bg-slate-800"
      >
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-600 dark:bg-teal-950/60 dark:text-teal-400">
            <Layers size={20} />
          </div>
          <div className="min-w-0">
            <div className="font-semibold">Экран групп</div>
            <div className="text-xs text-slate-400">
              Свайп вправо — Дом, Работа, Хобби, Разное
            </div>
          </div>
        </div>
        <SwitchPill checked={prefs.enabled} />
      </button>
      {prefs.enabled && (
        <>
          <button
            type="button"
            onClick={() =>
              onChange({ ...prefs, startOnGroups: !prefs.startOnGroups })
            }
            className="flex w-full items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-teal-300 active:scale-[0.99] dark:border-slate-700 dark:bg-slate-800"
          >
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-600 dark:bg-teal-950/60 dark:text-teal-400">
                <Home size={20} />
              </div>
              <div className="min-w-0">
                <div className="font-semibold">Старт с групп</div>
                <div className="text-xs text-slate-400">
                  Открывать ярлыки групп при запуске
                </div>
              </div>
            </div>
            <SwitchPill checked={prefs.startOnGroups} />
          </button>
          <button
            type="button"
            onClick={() =>
              onChange({
                ...prefs,
                quickBarInGroups: !prefs.quickBarInGroups,
              })
            }
            className="flex w-full items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-teal-300 active:scale-[0.99] dark:border-slate-700 dark:bg-slate-800"
          >
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-600 dark:bg-teal-950/60 dark:text-teal-400">
                <Zap size={20} />
              </div>
              <div className="min-w-0">
                <div className="font-semibold">Быстрая панель в группах</div>
                <div className="text-xs text-slate-400">
                  Поле ввода на экране групп
                </div>
              </div>
            </div>
            <SwitchPill checked={prefs.quickBarInGroups} />
          </button>
        </>
      )}
    </>
  );
}
