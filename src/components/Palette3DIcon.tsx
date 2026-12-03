interface Palette3DIconProps {
  dark: boolean;
}
export default function Palette3DIcon({ dark }: Palette3DIconProps) {
  return (
    <g transform="translate(36, 49) rotate(10) scale(0.95, 1.05) skewY(-8)">
      <defs>
        <linearGradient id="mono-pal-face" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor={dark ? '#99f6e4' : '#ffffff'} />
          <stop offset="60%" stopColor={dark ? '#5eead4' : '#f0fdfa'} />
          <stop offset="100%" stopColor={dark ? '#2dd4bf' : '#ccfbf1'} />
        </linearGradient>
        <linearGradient id="mono-pal-side" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={dark ? '#14b8a6' : '#2dd4bf'} />
          <stop offset="100%" stopColor={dark ? '#0f766e' : '#0d9488'} />
        </linearGradient>
        <mask id="palette-cutouts">
          <rect x="-35" y="-35" width="70" height="70" fill="white" />
          {/* Три круглые лунки для красок как на референсе */}
          <circle cx="-11" cy="-6" r="2.6" fill="black" />
          <circle cx="-2" cy="-10" r="3.2" fill="black" />
          <circle cx="8" cy="-6" r="3.7" fill="black" />
          {/* Отверстие для большого пальца */}
          <circle cx="7" cy="6" r="4.6" fill="black" />
        </mask>
      </defs>
      {/* Объёмная 3D-фаска снизу */}
      <g transform="translate(2, 2.6)" fill="url(#mono-pal-side)" opacity={dark ? 0.85 : 0.7}>
        {/* Ручка кисти снизу */}
        <path d="M -17,19 L -7,9 L -4.5,11.5 L -14.5,21.5 A 1.8,1.8 0 0 1 -17,19 Z" />
        {/* Корпус палитры с вырезами */}
        <path
          mask="url(#palette-cutouts)"
          d="M -2,-19 C 11,-19 21,-11 21,-1 C 21,6 15,15 6,16 C 1,16 -1,12 -4,11 C -7,10 -10,13 -14,11 C -19,8 -22,2 -21,-5 C -19,-13 -12,-19 -2,-19 Z"
        />
        {/* Ободок и целый заострённый кончик кисти сверху */}
        <path d="M 10,-14 L 13,-17 L 16,-14 L 13,-11 Z" />
        <path d="M 14,-18 C 17,-21 21,-22 23,-22 C 23,-20 22,-16 19,-13 Z" />
      </g>
      {/* Лицевая грань в цветах темы */}
      <g
        fill="url(#mono-pal-face)"
        stroke={dark ? '#0f766e' : '#0d9488'}
        strokeWidth="0.7"
        strokeOpacity="0.45"
      >
        {/* Ручка кисти снизу */}
        <path d="M -17,19 L -7,9 L -4.5,11.5 L -14.5,21.5 A 1.8,1.8 0 0 1 -17,19 Z" />
        {/* Корпус палитры с вырезами */}
        <path
          mask="url(#palette-cutouts)"
          d="M -2,-19 C 11,-19 21,-11 21,-1 C 21,6 15,15 6,16 C 1,16 -1,12 -4,11 C -7,10 -10,13 -14,11 C -19,8 -22,2 -21,-5 C -19,-13 -12,-19 -2,-19 Z"
        />
        {/* Металлический ободок кисти */}
        <path d="M 10,-14 L 13,-17 L 16,-14 L 13,-11 Z" />
        {/* Целый аккуратный кончик кисти */}
        <path d="M 14,-18 C 17,-21 21,-22 23,-22 C 23,-20 22,-16 19,-13 Z" />
      </g>
    </g>
  );
}
