import { type ReactNode } from 'react';
interface Nav3DItemProps {
  active?: boolean;
  center?: boolean;
  label: string;
  onClick: () => void;
  children: ReactNode;
}
export default function Nav3DItem({ active = false, center = false, label, onClick, children }: Nav3DItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`relative flex items-center justify-center overflow-hidden border transition-all active:scale-90 ${
        center
          ? 'h-11 w-11 rounded-2xl border-teal-400/80 bg-gradient-to-b from-teal-100/75 via-teal-200/65 to-teal-300/75 text-teal-900 shadow-[0_3px_8px_rgba(13,148,136,0.28),inset_0_1.5px_2px_rgba(255,255,255,0.9),inset_0_-2px_4px_rgba(13,148,136,0.25)] dark:border-teal-400/50 dark:from-teal-700/70 dark:to-teal-950/80 dark:text-teal-200 dark:shadow-[0_3px_8px_rgba(0,0,0,0.65),inset_0_1px_1.5px_rgba(255,255,255,0.2)]'
          : active
          ? 'h-10 w-10 rounded-xl border-teal-400/75 bg-gradient-to-b from-white/75 via-teal-100/65 to-teal-200/75 text-teal-900 shadow-[0_3px_7px_rgba(13,148,136,0.24),inset_0_1.5px_2px_rgba(255,255,255,0.95),inset_0_-2px_3px_rgba(13,148,136,0.22)] dark:border-teal-500/45 dark:from-teal-800/70 dark:to-teal-950/75 dark:text-teal-200 dark:shadow-[0_3px_7px_rgba(0,0,0,0.6)]'
          : 'h-10 w-10 rounded-xl border-white/75 bg-gradient-to-b from-white/55 via-teal-50/40 to-teal-200/50 text-teal-800/85 shadow-[0_2px_5px_rgba(13,148,136,0.16),inset_0_1.5px_2px_rgba(255,255,255,0.85),inset_0_-2px_3px_rgba(13,148,136,0.15)] dark:border-teal-600/35 dark:from-teal-900/55 dark:to-slate-950/65 dark:text-teal-300/85 dark:shadow-[0_2px_6px_rgba(0,0,0,0.55)]'
      }`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-1 top-0.5 h-1/2 rounded-full bg-gradient-to-b from-white/70 to-transparent dark:from-white/20"
      />
      <span className="relative z-10 drop-shadow-[0_1px_1px_rgba(255,255,255,0.75)] dark:drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
        {children}
      </span>
    </button>
  );
}
