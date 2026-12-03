interface Palette3DIconProps {
  dark: boolean;
}
export default function Palette3DIcon({ dark }: Palette3DIconProps) {
  const palettePath =
    'M 0,-21 C 12,-21 21,-11 21,2 C 21,13 13,22 4,22 C -1,22 -1,15 -4,12 C -7,10 -11,14 -15,13 C -20,12 -22,4 -21,-5 C -19,-15 -10,-21 0,-21 Z';
  const extrudeSteps = [3.6, 2.8, 2.0, 1.2, 0.5];
  const strokeColor = dark ? '#451a03' : '#92400e';
  const woodBrush = dark ? '#d4a373' : '#e6ccb2';
  return (
    <g transform="translate(36, 49) rotate(14) scale(0.95, 1.08) skewY(-12)">
      <defs>
        <linearGradient id="wood-pal-face" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor={dark ? '#f3d5b5' : '#fefae0'} />
          <stop offset="55%" stopColor={dark ? '#e7bc91' : '#f3e5cc'} />
          <stop offset="100%" stopColor={dark ? '#d4a373' : '#e6ccb2'} />
        </linearGradient>
        <linearGradient id="wood-pal-side" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={dark ? '#9c6644' : '#c69f7b'} />
          <stop offset="100%" stopColor={dark ? '#582f0e' : '#9c6644'} />
        </linearGradient>
        <mask id="thumb-hole-mask">
          <rect x="-35" y="-35" width="70" height="70" fill="white" />
          <ellipse cx="-11" cy="3" rx="4.2" ry="5.4" transform="rotate(-12 -11 3)" fill="black" />
        </mask>
      </defs>
      {/* Объёмная 3D-толщина деревянной палитры */}
      {extrudeSteps.map((s) => (
        <path
          key={s}
          transform={`translate(${s * 0.85}, ${s * 0.75})`}
          mask="url(#thumb-hole-mask)"
          d={palettePath}
          fill="url(#wood-pal-side)"
          opacity={dark ? 0.88 : 0.72}
        />
      ))}
      {/* Нижний острый кончик кисточки, выходящий из отверстия */}
      <path
        d="M -10,8 L -7.5,21 L -6.5,8 Z"
        fill={woodBrush}
        stroke={strokeColor}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Основное тело палитры в светлом дереве */}
      <path
        mask="url(#thumb-hole-mask)"
        d={palettePath}
        fill="url(#wood-pal-face)"
        stroke={strokeColor}
        strokeWidth="1.3"
      />
      {/* Ободок отверстия для пальца */}
      <ellipse
        cx="-11"
        cy="3"
        rx="4.2"
        ry="5.4"
        transform="rotate(-12 -11 3)"
        fill="none"
        stroke={strokeColor}
        strokeWidth="1.2"
      />
      {/* Три цветных кружочка красок: красный, синий, жёлтый */}
      <circle cx="2" cy="-12" r="3.6" fill="#ef4444" stroke={strokeColor} strokeWidth="1.15" />
      <circle cx="10" cy="-4" r="3.6" fill="#3b82f6" stroke={strokeColor} strokeWidth="1.15" />
      <circle cx="11" cy="7" r="3.6" fill="#facc15" stroke={strokeColor} strokeWidth="1.15" />
      {/* Светлые блики внутри капель краски и контурный блик внизу */}
      <g stroke="#ffffff" strokeWidth="1.05" fill="none" strokeLinecap="round" opacity="0.85">
        <path d="M 3.5,-11.5 A 1.9,1.9 0 0 1 1.7,-10.2" />
        <path d="M 11.5,-3.5 A 1.9,1.9 0 0 1 9.7,-2.2" />
        <path d="M 12.5,7.5 A 1.9,1.9 0 0 1 10.7,8.8" />
      </g>
      <path
        d="M 13,13 C 11,16 8,18 5,18.5"
        stroke={strokeColor}
        strokeWidth="0.95"
        fill="none"
        strokeLinecap="round"
        opacity="0.65"
      />
      {/* Верхняя часть кисточки, продетой через отверстие */}
      <g transform="translate(-11, 2) rotate(-14)">
        <path
          d="M -2.2,3 L -2.6,-11 C -2.6,-13.5 2.6,-13.5 2.6,-11 L 2.2,3 Z"
          fill={woodBrush}
          stroke={strokeColor}
          strokeWidth="1.2"
        />
        <line x1="0" y1="-8" x2="0" y2="-1" stroke={strokeColor} strokeWidth="0.9" strokeLinecap="round" />
        <rect
          x="-2.4"
          y="-15.5"
          width="4.8"
          height="4"
          rx="0.6"
          fill="#cbd5e1"
          stroke={strokeColor}
          strokeWidth="1.1"
        />
        <path
          d="M -2,-15.5 C -3.4,-18.5 -1.5,-22 0,-24.5 C 1.5,-22 3.4,-18.5 2,-15.5 Z"
          fill="#ef4444"
          stroke={strokeColor}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </g>
    </g>
  );
}
