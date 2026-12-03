import Palette3DIcon from './Palette3DIcon';
interface Settings3DButtonProps {
  dark: boolean;
  onClick: () => void;
}
export default function Settings3DButton({ dark, onClick }: Settings3DButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Настройки"
      style={{ top: 'max(env(safe-area-inset-top), 0.25rem)' }}
      className="!absolute bottom-1 right-1 z-20 flex w-9 items-center justify-center rounded-xl transition-transform active:scale-95"
    >
      <svg
        viewBox="0 0 72 96"
        className={`h-full w-full ${
          dark
            ? 'drop-shadow-[0_4px_8px_rgba(0,0,0,0.85)]'
            : 'drop-shadow-[0_3px_6px_rgba(13,148,136,0.28)]'
        }`}
        xmlns="http://w3.org"
      >
        <defs>
          <linearGradient id="sq-body" x1="0.15" y1="0" x2="0.85" y2="1">
            <stop offset="0%" stopColor={dark ? '#115e59' : '#ccfbf1'} />
            <stop offset="50%" stopColor={dark ? '#0f4c49' : '#5eead4'} />
            <stop offset="100%" stopColor={dark ? '#042f2e' : '#2dd4bf'} />
          </linearGradient>
          <linearGradient id="sq-rim" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={dark ? '#5eead4' : '#ffffff'} stopOpacity={dark ? 0.6 : 0.98} />
            <stop offset="50%" stopColor={dark ? '#14b8a6' : '#99f6e4'} stopOpacity={dark ? 0.5 : 0.75} />
            <stop offset="100%" stopColor={dark ? '#2dd4bf' : '#ffffff'} stopOpacity={dark ? 0.45 : 0.95} />
          </linearGradient>
          <linearGradient id="sq-gloss" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity={dark ? 0.22 : 0.75} />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <rect x="1.5" y="1.5" width="69" height="93" rx="20" fill="url(#sq-rim)" fillOpacity="0.85" />
        <rect x="4" y="4" width="64" height="88" rx="18" fill="url(#sq-body)" fillOpacity={dark ? '0.68' : '0.58'} />
        <path
          d="M8 72 C18 85, 54 85, 64 72 C62 84, 54 89, 36 89 C18 89, 10 84, 8 72 Z"
          fill={dark ? '#021c1b' : '#0f766e'}
          opacity={dark ? 0.35 : 0.08}
        />
        <path
          d="M11 22 C11 11, 20 7, 36 7 C52 7, 61 11, 61 22 C61 32, 49 36, 36 36 C23 36, 11 32, 11 22 Z"
          fill="url(#sq-gloss)"
        />
        <path
          d="M7 28 C6 42, 6 56, 8 68"
          stroke={dark ? '#5eead4' : '#ffffff'}
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity={dark ? 0.35 : 0.8}
          fill="none"
        />
        <path
          d="M65 28 C66 42, 66 56, 64 68"
          stroke={dark ? '#2dd4bf' : '#ccfbf1'}
          strokeWidth="2"
          strokeLinecap="round"
          opacity={dark ? 0.3 : 0.7}
          fill="none"
        />
        <Palette3DIcon dark={dark} />
      </svg>
    </button>
  );
}
