interface Settings3DButtonProps {
  dark: boolean;
  onClick: () => void;
}
export default function Settings3DButton({ dark, onClick }: Settings3DButtonProps) {
  const gearPath =
    'M-3.4,-21.5 L3.4,-21.5 L4.4,-16.8 A16,16 0 0,1 8.8,-14.9 L12.9,-17.5 L17.6,-12.8 L15,-8.7 A16,16 0 0,1 16.9,-4.3 L21.6,-3.3 L21.6,3.3 L16.9,4.3 A16,16 0 0,1 15,8.7 L17.6,12.8 L12.9,17.5 L8.8,14.9 A16,16 0 0,1 4.4,16.8 L3.4,21.5 L-3.4,21.5 L-4.4,16.8 A16,16 0 0,1 -8.8,14.9 L-12.9,17.5 L-17.6,12.8 L-15,8.7 A16,16 0 0,1 -16.9,4.3 L-21.6,3.3 L-21.6,-3.3 L-16.9,-4.3 A16,16 0 0,1 -15,-8.7 L-17.6,-12.8 L-12.9,-17.5 L-8.8,-14.9 A16,16 0 0,1 -4.4,-16.8 Z';
  const extrudeSteps = [4.6, 3.8, 3.0, 2.2, 1.4, 0.6];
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
          <linearGradient id="gear3d-face" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stopColor={dark ? '#2dd4bf' : '#f0fdfa'} />
            <stop offset="55%" stopColor={dark ? '#14b8a6' : '#ccfbf1'} />
            <stop offset="100%" stopColor={dark ? '#0d9488' : '#99f6e4'} />
          </linearGradient>
          <linearGradient id="gear3d-side" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={dark ? '#0f766e' : '#5eead4'} />
            <stop offset="100%" stopColor={dark ? '#021c1b' : '#14b8a6'} />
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
        <g transform="translate(35, 49) rotate(14) scale(0.98, 1.12) skewY(-12)">
          {extrudeSteps.map((s) => (
            <path
              key={s}
              transform={`translate(${s * 0.85}, ${s * 0.75})`}
              d={gearPath}
              fill="url(#gear3d-side)"
              opacity="0.72"
            />
          ))}
          <path
            d={gearPath}
            fill="url(#gear3d-face)"
            stroke={dark ? '#042f2e' : '#14b8a6'}
            strokeWidth="0.85"
            strokeOpacity="0.45"
          />
          <circle cx="0" cy="0" r="11" fill="none" stroke={dark ? '#042f2e' : '#14b8a6'} strokeWidth="1.4" strokeOpacity="0.45" />
          <line x1="-11" y1="0" x2="-6.5" y2="0" stroke={dark ? '#042f2e' : '#14b8a6'} strokeWidth="1.6" strokeOpacity="0.5" />
          <line x1="6.5" y1="0" x2="11" y2="0" stroke={dark ? '#042f2e' : '#14b8a6'} strokeWidth="1.6" strokeOpacity="0.5" />
          <circle cx="1.5" cy="1.2" r="6" fill={dark ? '#021c1b' : '#0d9488'} opacity="0.65" />
          <circle cx="0" cy="0" r="5.6" fill={dark ? '#0f766e' : '#f0fdfa'} stroke={dark ? '#2dd4bf' : '#14b8a6'} strokeWidth="1.3" />
        </g>
      </svg>
    </button>
  );
}
