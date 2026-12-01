interface Settings3DButtonProps {
  dark: boolean;
  onClick: () => void;
}
export default function Settings3DButton({ dark, onClick }: Settings3DButtonProps) {
  const gearPath =
    'M-3.4,-21.5 L3.4,-21.5 L4.4,-16.8 A16,16 0 0,1 8.8,-14.9 L12.9,-17.5 L17.6,-12.8 L15,-8.7 A16,16 0 0,1 16.9,-4.3 L21.6,-3.3 L21.6,3.3 L16.9,4.3 A16,16 0 0,1 15,8.7 L17.6,12.8 L12.9,17.5 L8.8,14.9 A16,16 0 0,1 4.4,16.8 L3.4,21.5 L-3.4,21.5 L-4.4,16.8 A16,16 0 0,1 -8.8,14.9 L-12.9,17.5 L-17.6,12.8 L-15,8.7 A16,16 0 0,1 -16.9,4.3 L-21.6,3.3 L-21.6,-3.3 L-16.9,-4.3 A16,16 0 0,1 -15,-8.7 L-17.6,-12.8 L-12.9,-17.5 L-8.8,-14.9 A16,16 0 0,1 -4.4,-16.8 Z';
  const extrudeSteps = [4.4, 3.6, 2.8, 2.0, 1.2, 0.5];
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
            ? 'drop-shadow-[0_3px_7px_rgba(0,0,0,0.65)]'
            : 'drop-shadow-[0_3px_6px_rgba(13,148,136,0.22)]'
        }`}
        xmlns="http://w3.org"
      >
        <defs>
          <linearGradient id="sq-body" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor={dark ? '#115e59' : '#e6fcf9'} />
            <stop offset="55%" stopColor={dark ? '#0f4c49' : '#ccfbf1'} />
            <stop offset="100%" stopColor={dark ? '#042f2e' : '#99f6e4'} />
          </linearGradient>
          <linearGradient id="sq-rim" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={dark ? '#2dd4bf' : '#ffffff'} stopOpacity={dark ? 0.5 : 0.9} />
            <stop offset="50%" stopColor={dark ? '#14b8a6' : '#5eead4'} stopOpacity="0.65" />
            <stop offset="100%" stopColor={dark ? '#042f2e' : '#2dd4bf'} stopOpacity="0.7" />
          </linearGradient>
          <linearGradient id="sq-gloss" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity={dark ? 0.22 : 0.45} />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="gear3d-face" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="55%" stopColor={dark ? '#ccfbf1' : '#f0fdfa'} />
            <stop offset="100%" stopColor={dark ? '#5eead4' : '#99f6e4'} />
          </linearGradient>
          <linearGradient id="gear3d-side" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={dark ? '#14b8a6' : '#0d9488'} />
            <stop offset="100%" stopColor={dark ? '#042f2e' : '#115e59'} />
          </linearGradient>
        </defs>
        <rect x="1.5" y="1.5" width="69" height="93" rx="20" fill="url(#sq-rim)" />
        <rect x="4" y="4" width="64" height="88" rx="18" fill="url(#sq-body)" />
        <path
          d="M11 21 C11 11, 20 7, 36 7 C52 7, 61 11, 61 21 C61 30, 49 34, 36 34 C23 34, 11 30, 11 21 Z"
          fill="url(#sq-gloss)"
        />
        <g transform="translate(35, 49) rotate(14) scale(0.98, 1.12) skewY(-12)">
          {extrudeSteps.map((s) => (
            <path
              key={s}
              transform={`translate(${s * 0.85}, ${s * 0.75})`}
              d={gearPath}
              fill="url(#gear3d-side)"
              opacity={dark ? 0.85 : 0.7}
            />
          ))}
          <path
            d={gearPath}
            fill="url(#gear3d-face)"
            stroke="#0f766e"
            strokeWidth="0.9"
            strokeOpacity="0.45"
          />
          <circle cx="0" cy="0" r="11" fill="none" stroke="#0d9488" strokeWidth="1.4" strokeOpacity="0.5" />
          <line x1="-11" y1="0" x2="-6.5" y2="0" stroke="#0d9488" strokeWidth="1.6" strokeOpacity="0.55" />
          <line x1="6.5" y1="0" x2="11" y2="0" stroke="#0d9488" strokeWidth="1.6" strokeOpacity="0.55" />
          <circle cx="1.5" cy="1.2" r="6" fill="#0f766e" />
          <circle cx="0" cy="0" r="5.6" fill={dark ? '#2dd4bf' : '#5eead4'} stroke="#ffffff" strokeWidth="1.2" />
        </g>
      </svg>
    </button>
  );
}
