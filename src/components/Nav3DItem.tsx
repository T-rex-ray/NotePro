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
        center ? 'h-11 w-11 rounded-2xl' : 'h-10 w-10 rounded-xl'
      } ${
        active
          ? 'border-teal-400/60 bg-gradient-to-b from-white/70 via-white/35 to-teal-100/40 text-teal-800 shadow-[0_2px_6px_rgba(13,148,136,0.18),inset_0_1.5px_2px_rgba(255,255,255,0.9),inset_0_-2px_3px_rgba(13,148,136,0.15)] dark:border-teal-500/45 dark:from-teal-900/45 dark:to-slate-950/60 dark:text-teal-200 dark:shadow-[0_2px_6px_rgba(0,0,0,0.55)]'
          : 'border-teal-300/45 bg-gradient-to-b from-white/55 via-teal-50/30 to-teal-100/35 text-teal-800/80 shadow-[0_2px_5px_rgba(13,148,136,0.14),inset_0_1.5px_2px_rgba(255,255,255,0.85),inset_0_-2px_3px_rgba(13,148,136,0.12)] dark:border-teal-600/35 dark:from-teal-950/45 dark:to-slate-950/60 dark:text-teal-300/80 dark:shadow-[0_2px_6px_rgba(0,0,0,0.5)]'
      }`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-1 top-0.5 h-1/2 rounded-full bg-gradient-to-b from-white/75 to-transparent dark:from-white/15"
      />
      <span className="relative z-10 drop-shadow-[0_1px_1px_rgba(255,255,255,0.75)] dark:drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
        {children}
      </span>
    </button>
  );
}
