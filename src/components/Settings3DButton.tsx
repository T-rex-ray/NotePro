interface Settings3DButtonProps {
  onClick: () => void;
}
export default function Settings3DButton({ onClick }: Settings3DButtonProps) {
  const gearPath =
    'M-3.4,-21.5 L3.4,-21.5 L4.4,-16.8 A16,16 0 0,1 8.8,-14.9 L12.9,-17.5 L17.6,-12.8 L15,-8.7 A16,16 0 0,1 16.9,-4.3 L21.6,-3.3 L21.6,3.3 L16.9,4.3 A16,16 0 0,1 15,8.7 L17.6,12.8 L12.9,17.5 L8.8,14.9 A16,16 0 0,1 4.4,16.8 L3.4,21.5 L-3.4,21.5 L-4.4,16.8 A16,16 0 0,1 -8.8,14.9 L-12.9,17.5 L-17.6,12.8 L-15,8.7 A16,16 0 0,1 -16.9,4.3 L-21.6,3.3 L-21.6,-3.3 L-16.9,-4.3 A16,16 0 0,1 -15,-8.7 L-17.6,-12.8 L-12.9,-17.5 L-8.8,-14.9 A16,16 0 0,1 -4.4,-16.8 Z';
  const extrudeSteps = [4.2, 3.5, 2.8, 2.1, 1.4, 0.7];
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
        className="h-full w-full drop-shadow-[0_3px_6px_rgba(13,148,136,0.28)]"
        xmlns="http://w3.org"
      >
        <defs>
          <linearGradient id="sq-light-body" x1="0.15" y1="0" x2="0.85" y2="1">
            <stop offset="0%" stopColor="#f0fdfa" />
            <stop offset="50%" stopColor="#99f6e4" />
            <stop offset="100%" stopColor="#2dd4bf" />
          </linearGradient>
          <linearGradient id="sq-light-rim" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="50%" stopColor="#5eead4" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#0d9488" stopOpacity="0.65" />
          </linearGradient>
          <linearGradient id="sq-light-gloss" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.12" />
          </linearGradient>
          <linearGradient id="gear3d-face" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="55%" stopColor="#f0fdfa" />
            <stop offset="100%" stopColor="#99f6e4" />
          </linearGradient>
          <linearGradient id="gear3d-side" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0d9488" />
            <stop offset="100%" stopColor="#115e59" />
          </linearGradient>
        </defs>
        <rect x="1.5" y="1.5" width="69" height="93" rx="20" fill="url(#sq-light-rim)" />
        <rect x="4" y="4" width="64" height="88" rx="18" fill="url(#sq-light-body)" />
        <path d="M8 73 C18 85, 54 85, 64 73 C62 84, 54 89, 36 89 C18 89, 10 84, 8 73 Z" fill="#0f766e" opacity="0.22" />
        <path d="M11 21 C11 10, 20 6, 36 6 C52 6, 61 10, 61 21 C61 31, 49 35, 36 35 C23 35, 11 31, 11 21 Z" fill="url(#sq-light-gloss)" />
        <path d="M7 27 C6 42, 6 56, 8 69" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" opacity="0.8" fill="none" />
        <g transform="translate(37, 49) rotate(-14) scale(0.86, 1) skewY(12)">
          {extrudeSteps.map((s) => (
            <path key={s} transform={`translate(${-s * 0.85}, ${s * 0.75})`} d={gearPath} fill="url(#gear3d-side)" opacity={0.75} />
          ))}
          <path d={gearPath} fill="url(#gear3d-face)" stroke="#0f766e" strokeWidth="0.9" strokeOpacity="0.45" />
          <circle cx="0" cy="0" r="11" fill="none" stroke="#0d9488" strokeWidth="1.4" strokeOpacity="0.5" />
          <line x1="-11" y1="0" x2="-6.5" y2="0" stroke="#0d9488" strokeWidth="1.6" strokeOpacity="0.55" />
          <line x1="6.5" y1="0" x2="11" y2="0" stroke="#0d9488" strokeWidth="1.6" strokeOpacity="0.55" />
          <circle cx="-1.5" cy="1.2" r="6" fill="#0f766e" />
          <circle cx="0" cy="0" r="5.6" fill="#5eead4" stroke="#ffffff" strokeWidth="1.2" />
        </g>
      </svg>
    </button>
  );
}
