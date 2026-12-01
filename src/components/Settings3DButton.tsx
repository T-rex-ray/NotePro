interface Settings3DButtonProps {
  onClick: () => void;
}
export default function Settings3DButton({ onClick }: Settings3DButtonProps) {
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
        className="h-full w-full drop-shadow-[0_4px_7px_rgba(13,148,136,0.38)]"
        xmlns="http://w3.org"
      >
        <defs>
          <linearGradient id="sq-body" x1="0.15" y1="0" x2="0.85" y2="1">
            <stop offset="0%" stopColor="#67e8f9" />
            <stop offset="45%" stopColor="#14b8a6" />
            <stop offset="100%" stopColor="#0f766e" />
          </linearGradient>
          <linearGradient id="sq-rim" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#99f6e4" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="sq-gloss" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.05" />
          </linearGradient>
          <linearGradient id="gear-face" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="55%" stopColor="#f0fdfa" />
            <stop offset="100%" stopColor="#99f6e4" />
          </linearGradient>
          <linearGradient id="gear-depth" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0f766e" />
            <stop offset="100%" stopColor="#115e59" />
          </linearGradient>
        </defs>
        {/* Внешний стеклянный ободок */}
        <rect x="2" y="2" width="68" height="92" rx="20" fill="url(#sq-rim)" />
        {/* Основная бирюзовая 3D-линза */}
        <rect x="4.5" y="4.5" width="63" height="87" rx="18" fill="url(#sq-body)" />
        {/* Внутренняя глубина снизу */}
        <path
          d="M8 72 C18 85, 54 85, 64 72 C62 84, 54 89, 36 89 C18 89, 10 84, 8 72 Z"
          fill="#042f2e"
          opacity="0.28"
        />
        {/* Верхний глянцевый купол-блик */}
        <path
          d="M11 22 C11 11, 20 7, 36 7 C52 7, 61 11, 61 22 C61 32, 49 36, 36 36 C23 36, 11 32, 11 22 Z"
          fill="url(#sq-gloss)"
        />
        {/* Боковые стеклянные рефлексы как на первом референсе */}
        <path
          d="M7 28 C6 42, 6 56, 8 68"
          stroke="#ffffff"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.55"
          fill="none"
        />
        <path
          d="M65 28 C66 42, 66 56, 64 68"
          stroke="#ccfbf1"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.5"
          fill="none"
        />
        {/* 3D-шестерёнка со смещённой объёмной гранью */}
        <g transform="translate(36, 49)">
          <g transform="translate(1.5, 2.2)" fill="url(#gear-depth)" opacity="0.65">
            <path d="M-3.5,-21 L3.5,-21 L4.5,-16.2 A16.5,16.5 0 0,1 9,-14.3 L13.2,-17 L18.1,-12.1 L15.4,-7.9 A16.5,16.5 0 0,1 17.3,-3.4 L22,-2.4 L22,4.4 L17.3,5.4 A16.5,16.5 0 0,1 15.4,9.9 L18.1,14.1 L13.2,19 L9,16.3 A16.5,16.5 0 0,1 4.5,18.2 L3.5,23 L-3.5,23 L-4.5,18.2 A16.5,16.5 0 0,1 -9,16.3 L-13.2,19 L-18.1,14.1 L-15.4,9.9 A16.5,16.5 0 0,1 -17.3,5.4 L-22,4.4 L-22,-2.4 L-17.3,-3.4 A16.5,16.5 0 0,1 -15.4,-7.9 L-18.1,-12.1 L-13.2,-17 L-9,-14.3 A16.5,16.5 0 0,1 -4.5,-16.2 Z" />
          </g>
          {/* Лицевая грань шестерёнки */}
          <path
            fill="url(#gear-face)"
            stroke="#0f766e"
            strokeWidth="0.8"
            strokeOpacity="0.35"
            d="M-3.5,-22 L3.5,-22 L4.5,-17.2 A16.5,16.5 0 0,1 9,-15.3 L13.2,-18 L18.1,-13.1 L15.4,-8.9 A16.5,16.5 0 0,1 17.3,-4.4 L22,-3.4 L22,3.4 L17.3,4.4 A16.5,16.5 0 0,1 15.4,8.9 L18.1,13.1 L13.2,18 L9,15.3 A16.5,16.5 0 0,1 4.5,17.2 L3.5,22 L-3.5,22 L-4.5,17.2 A16.5,16.5 0 0,1 -9,15.3 L-13.2,18 L-18.1,13.1 L-15.4,8.9 A16.5,16.5 0 0,1 -17.3,4.4 L-22,3.4 L-22,-3.4 L-17.3,-4.4 A16.5,16.5 0 0,1 -15.4,-8.9 L-18.1,-13.1 L-13.2,-18 L-9,-15.3 A16.5,16.5 0 0,1 -4.5,-17.2 Z"
          />
          {/* Внутренний рельефный ободок и перемычки как на втором референсе */}
          <circle cx="0" cy="0" r="11.5" fill="none" stroke="#14b8a6" strokeWidth="1.4" strokeOpacity="0.45" />
          <line x1="-11.5" y1="0" x2="-6.5" y2="0" stroke="#14b8a6" strokeWidth="1.6" strokeOpacity="0.5" />
          <line x1="6.5" y1="0" x2="11.5" y2="0" stroke="#14b8a6" strokeWidth="1.6" strokeOpacity="0.5" />
          {/* Центральное отверстие */}
          <circle cx="0" cy="0" r="6.2" fill="#0d9488" stroke="#ffffff" strokeWidth="1.2" />
        </g>
      </svg>
    </button>
  );
}
