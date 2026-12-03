interface Palette3DIconProps {
  dark: boolean;
}
export default function Palette3DIcon({ dark }: Palette3DIconProps) {
  const palettePath =
    'M 0,-21 C 12,-21 21,-11 21,2 C 21,13 13,22 4,22 C -1,22 -1,15 -4,12 C -7,10 -11,14 -15,13 C -20,12 -22,4 -21,-5 C -19,-15 -10,-21 0,-21 Z';
  const extrudeSteps = [3.6, 2.8, 2.0, 1.2, 0.5];
  const strokeColor = dark ? '#334155' : '#475569';
  return (
    <g transform="translate(36, 49) rotate(14) scale(0.95, 1.08) skewY(-12)">
      <defs>
        <linearGradient id="gray-pal-face" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor={dark ? '#e2e8f0' : '#ffffff'} />
          <stop offset="55%" stopColor={dark ? '#cbd5e1' : '#f1f5f9'} />
          <stop offset="100%" stopColor={dark ? '#94a3b8' : '#e2e8f0'} />
        </linearGradient>
        <linearGradient id="gray-pal-side" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={dark ? '#64748b' : '#94a3b8'} />
          <stop offset="100%" stopColor={dark ? '#334155' : '#64748b'} />
        </linearGradient>
        <mask id="thumb-hole-mask">
          <rect x="-35" y="-35" width="70" height="70" fill="white" />
          <ellipse cx="-11" cy="3" rx="4.2" ry="5.4" transform="rotate(-12 -11 3)" fill="black" />
        </mask>
      </defs>
      {/* 3D-толщина палитры снизу */}
      {extrudeSteps.map((s) => (
        <path
          key={s}
          transform={`translate(${s * 0.85}, ${s * 0.75})`}
          mask="url(#thumb-hole-mask)"
          d={palettePath}
          fill="url(#gray-pal-side)"
          opacity={dark ? 0.8 : 0.65}
        />
      ))}
      {/* Нижний острый кончик кисточки, выходящий из отверстия */}
      <path
        d="M -10,8 L -7.5,21 L -6.5,8 Z"
        fill="url(#gray-pal-face)"
        stroke={strokeColor}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Основное тело палитры в лёгком сером цвете */}
      <path
        mask="url(#thumb-hole-mask)"
        d={palettePath}
        fill="url(#gray-pal-face)"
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
      {/* Три кружочка красок с внутренними бликами как на референсе */}
      <g stroke={strokeColor} strokeWidth="1.2" fill={dark ? '#cbd5e1' : '#ffffff'}>
        <circle cx="2" cy="-12" r="3.6" />
        <circle cx="10" cy="-4" r="3.6" />
        <circle cx="11" cy="7" r="3.6" />
      </g>
      <g stroke={strokeColor} strokeWidth="0.9" fill="none" strokeLinecap="round">
        <path d="M 3.6,-11.5 A 2,2 0 0 1 1.8,-10.2" />
        <path d="M 11.6,-3.5 A 2,2 0 0 1 9.8,-2.2" />
        <path d="M 12.6,7.5 A 2,2 0 0 1 10.8,8.8" />
        {/* Дуга-блик внизу справа */}
        <path d="M 13,13 C 11,16 8,18 5,18.5" />
      </g>
      {/* Верхняя часть кисточки, продетой через отверстие */}
      <g transform="translate(-11, 2) rotate(-14)">
        {/* Древко кисти */}
        <path
          d="M -2.2,3 L -2.6,-11 C -2.6,-13.5 2.6,-13.5 2.6,-11 L 2.2,3 Z"
          fill="url(#gray-pal-face)"
          stroke={strokeColor}
          strokeWidth="1.2"
        />
        {/* Линия фактуры на ручке */}
        <line x1="0" y1="-8" x2="0" y2="-1" stroke={strokeColor} strokeWidth="0.9" strokeLinecap="round" />
        {/* Металлическая обойма */}
        <rect
          x="-2.4"
          y="-15.5"
          width="4.8"
          height="4"
          rx="0.6"
          fill={dark ? '#94a3b8' : '#cbd5e1'}
          stroke={strokeColor}
          strokeWidth="1.1"
        />
        {/* Кончик кисти */}
        <path
          d="M -2,-15.5 C -3.4,-18.5 -1.5,-22 0,-24.5 C 1.5,-22 3.4,-18.5 2,-15.5 Z"
          fill={dark ? '#e2e8f0' : '#ffffff'}
          stroke={strokeColor}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </g>
    </g>
  );
}
