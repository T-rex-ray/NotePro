interface Palette3DIconProps {
  dark: boolean;
}
export default function Palette3DIcon({ dark }: Palette3DIconProps) {
  const boardPath =
    'M -2,-23 C 12,-23 23,-14 23,-4 C 23,1 18,3 14,3 C 10,3 9,7 13,10 C 17,13 16,21 5,23 C -10,25 -23,15 -23,0 C -23,-14 -14,-23 -2,-23 Z';
  return (
    <g transform="translate(35, 49) rotate(14) scale(0.95, 1.08) skewY(-12)">
      <defs>
        <linearGradient id="pal-wood" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={dark ? '#92400e' : '#b45309'} />
          <stop offset="100%" stopColor={dark ? '#451a03' : '#78350f'} />
        </linearGradient>
        <linearGradient id="pal-cream" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor={dark ? '#f8fafc' : '#fffbeb'} />
          <stop offset="60%" stopColor={dark ? '#e2e8f0' : '#fef3c7'} />
          <stop offset="100%" stopColor={dark ? '#cbd5e1' : '#fde68a'} />
        </linearGradient>
        <radialGradient id="blob-red" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#fca5a5" />
          <stop offset="40%" stopColor="#ef4444" />
          <stop offset="100%" stopColor="#991b1b" />
        </radialGradient>
        <radialGradient id="blob-yellow" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="40%" stopColor="#facc15" />
          <stop offset="100%" stopColor="#a16207" />
        </radialGradient>
        <radialGradient id="blob-green" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#6ee7b7" />
          <stop offset="40%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#065f46" />
        </radialGradient>
        <radialGradient id="blob-blue" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#93c5fd" />
          <stop offset="40%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </radialGradient>
        <linearGradient id="brush-handle" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>
      </defs>
      {/* Деревянная толщина палитры снизу */}
      <path transform="translate(2.5, 3.2)" d={boardPath} fill="url(#pal-wood)" />
      {/* Лицевая кремовая основа */}
      <path d={boardPath} fill="url(#pal-cream)" stroke="#d97706" strokeWidth="0.7" strokeOpacity="0.4" />
      {/* Рельефный внутренний ободок */}
      <path
        transform="scale(0.91)"
        d={boardPath}
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.2"
        strokeOpacity="0.85"
      />
      {/* Отверстие для пальца */}
      <ellipse cx="9" cy="14" rx="5.2" ry="3.4" transform="rotate(24 9 14)" fill="#78350f" />
      <ellipse cx="9.4" cy="14.5" rx="4.6" ry="2.8" transform="rotate(24 9.4 14.5)" fill="#14b8a6" fillOpacity="0.75" />
      {/* Красная глянцевая капля */}
      <ellipse cx="-10" cy="-9" rx="5.5" ry="4.5" transform="rotate(-25 -10 -9)" fill="url(#blob-red)" />
      <ellipse cx="-11.5" cy="-10.5" rx="2.1" ry="1" transform="rotate(-25 -11.5 -10.5)" fill="#ffffff" opacity="0.85" />
      {/* Жёлтая глянцевая капля */}
      <ellipse cx="4" cy="-13" rx="5" ry="4.4" fill="url(#blob-yellow)" />
      <ellipse cx="2.5" cy="-14.3" rx="2" ry="0.9" transform="rotate(-20 2.5 -14.3)" fill="#ffffff" opacity="0.85" />
      {/* Зелёная глянцевая капля (вместо второго жёлтого) */}
      <ellipse cx="-13" cy="4" rx="4.8" ry="5.4" transform="rotate(15 -13 4)" fill="url(#blob-green)" />
      <ellipse cx="-14.5" cy="2.2" rx="1.8" ry="1" transform="rotate(-30 -14.5 2.2)" fill="#ffffff" opacity="0.85" />
      {/* Синяя глянцевая капля */}
      <ellipse cx="-3" cy="14" rx="5.4" ry="4.5" transform="rotate(-15 -3 14)" fill="url(#blob-blue)" />
      <ellipse cx="-4.6" cy="12.6" rx="2" ry="0.95" transform="rotate(-20 -4.6 12.6)" fill="#ffffff" opacity="0.85" />
      {/* Кисточка по диагонали как на эскизе */}
      <g transform="translate(2, 2) rotate(32)">
        {/* Деревянная ручка */}
        <path d="M 3,-1.4 L 22,-2.2 L 22,2.2 L 3,1.4 Z" fill="url(#brush-handle)" />
        {/* Металлический ободок */}
        <rect x="-2" y="-1.8" width="5.2" height="3.6" rx="0.6" fill="#cbd5e1" stroke="#64748b" strokeWidth="0.4" />
        {/* Ворс кисти с бирюзовым кончиком */}
        <path d="M -2,-1.8 C -6,-2.4 -9,-1.2 -12,0 C -9,1.5 -6,2.4 -2,1.8 Z" fill="#0d9488" />
        <path d="M -6,-1.4 C -8,-1 -10,-0.4 -12,0 C -10,0.4 -8,0.8 -6,0.5 Z" fill="#5eead4" />
      </g>
    </g>
  );
}
