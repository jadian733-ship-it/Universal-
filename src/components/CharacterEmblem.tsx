import React from 'react';
import type { CharacterId } from '../game/types';

/** Reusable sharp 4-point celestial star emblem */
export const GoldStarMark: React.FC<{
  className?: string;
  color?: string;
  fillOpacity?: number;
}> = ({ className = 'w-6 h-6', color = '#f0a619', fillOpacity = 1 }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path
      d="M32 2 C34.5 22 42 29.5 62 32 C42 34.5 34.5 42 32 62 C29.5 42 22 34.5 2 32 C22 29.5 29.5 22 32 2 Z"
      fill={color}
      fillOpacity={fillOpacity}
    />
  </svg>
);

/** Crisp vector emblem inside each character's circular gold-ringed medallion */
const EmblemGlyph: React.FC<{ id: CharacterId; color: string }> = ({ id, color }) => {
  switch (id) {
    case 'olivia':
      return (
        <g stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill={color} fillOpacity="0.16">
          <path d="M32 14 C24 20 20 28 24 38 C28 45 36 45 40 38 C44 28 40 20 32 14 Z" />
          <path d="M32 14 C32 26 32 38 32 50" fill="none" />
          <path d="M32 26 C26 24 22 27 21 31" fill="none" />
          <path d="M32 26 C38 24 42 27 43 31" fill="none" />
          <path d="M32 34 C26 33 23 36 22 40" fill="none" />
          <path d="M32 34 C38 33 41 36 42 40" fill="none" />
          <circle cx="32" cy="19" r="2.2" fill={color} stroke="none" />
        </g>
      );
    case 'ethan':
      return (
        <g stroke={color} strokeWidth="1.8" strokeLinejoin="round" fill="none">
          <circle cx="32" cy="32" r="16" strokeOpacity="0.55" />
          <path
            d="M32 10 L36.5 27.5 L54 32 L36.5 36.5 L32 54 L27.5 36.5 L10 32 L27.5 27.5 Z"
            fill={color}
            fillOpacity="0.22"
          />
          <circle cx="32" cy="32" r="3" fill={color} stroke="none" />
        </g>
      );
    case 'chloe':
      return (
        <g stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" fill={color} fillOpacity="0.18">
          <path d="M32 30 C26 16 14 14 13 24 C12 31 20 34 26 33 C20 36 16 42 20 46 C24 50 30 43 32 36" />
          <path d="M32 30 C38 16 50 14 51 24 C52 31 44 34 38 33 C44 36 48 42 44 46 C40 50 34 43 32 36" />
          <line x1="32" y1="20" x2="32" y2="44" fill="none" />
        </g>
      );
    case 'madison':
      return (
        <g stroke={color} strokeWidth="1.9" strokeLinejoin="round" fill={color} fillOpacity="0.22">
          <path d="M38 12 L20 33 L31 33 L26 52 L45 29 L33 29 Z" />
          <path d="M18 18 L24 22 M46 46 L40 42" fill="none" strokeOpacity="0.6" strokeLinecap="round" />
        </g>
      );
    case 'sophie':
      return (
        <g stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M39 14 A19 19 0 1 0 49 41 A15 15 0 1 1 39 14 Z"
            fill={color}
            fillOpacity="0.22"
          />
          <path
            d="M42 22 L43.5 26.5 L48 28 L43.5 29.5 L42 34 L40.5 29.5 L36 28 L40.5 26.5 Z"
            fill={color}
            stroke="none"
          />
        </g>
      );
    case 'amelia':
      return (
        <g stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" fill={color} fillOpacity="0.18">
          <circle cx="32" cy="32" r="5" fill={color} fillOpacity="0.45" />
          <path d="M32 13 C36 20 36 24 32 27 C28 24 28 20 32 13 Z" />
          <path d="M32 51 C36 44 36 40 32 37 C28 40 28 44 32 51 Z" />
          <path d="M13 32 C20 28 24 28 27 32 C24 36 20 36 13 32 Z" />
          <path d="M51 32 C44 28 40 28 37 32 C40 36 44 36 51 32 Z" />
          <path d="M19 19 C25 21 27 24 28 28 C24 27 21 25 19 19 Z" />
          <path d="M45 45 C39 43 37 40 36 36 C40 37 43 39 45 45 Z" />
          <path d="M45 19 C43 25 40 27 36 28 C37 24 39 21 45 19 Z" />
          <path d="M19 45 C21 39 24 37 28 36 C27 40 25 43 19 45 Z" />
        </g>
      );
    case 'daniel':
      return (
        <g stroke={color} strokeWidth="2" strokeLinejoin="round" fill={color} fillOpacity="0.2">
          <path d="M32 13 L48 19 L46 35 C45 44 38 49 32 52 C26 49 19 44 18 35 L16 19 Z" />
          <circle cx="32" cy="29" r="3.6" fill="none" />
          <line x1="32" y1="33" x2="32" y2="42" strokeLinecap="round" fill="none" />
        </g>
      );
    case 'elena':
      return (
        <g stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d="M12 36 L27 25 L32 32 L37 25 L52 36" />
          <path d="M22 39 L32 17 L42 39 Z" fill={color} fillOpacity="0.18" />
          <circle cx="32" cy="39" r="2.2" fill={color} stroke="none" />
        </g>
      );
    case 'doctor':
      return (
        <g stroke={color} strokeWidth="2" strokeLinejoin="round" fill={color} fillOpacity="0.2">
          <circle cx="32" cy="32" r="18" fill="none" strokeOpacity="0.5" />
          <path d="M28 19 H36 V28 H45 V36 H36 V45 H28 V36 H19 V28 H28 Z" />
        </g>
      );
    case 'protagonist':
    default:
      return (
        <g>
          <path
            d="M31 11 C33.5 23.5 38.5 28.5 51 31 C38.5 33.5 33.5 38.5 31 51 C28.5 38.5 23.5 33.5 11 31 C23.5 28.5 28.5 23.5 31 11 Z"
            fill="#1f1a12"
            stroke={color}
            strokeWidth="2.2"
          />
          <path
            d="M46 16 L47.2 19.8 L51 21 L47.2 22.2 L46 26 L44.8 22.2 L41 21 L44.8 19.8 Z"
            fill={color}
          />
          <circle cx="48" cy="40" r="1.8" fill={color} fillOpacity="0.85" />
          <circle cx="17" cy="46" r="1.4" fill={color} fillOpacity="0.6" />
        </g>
      );
  }
};

export const CharacterMedallion: React.FC<{
  characterId: CharacterId;
  accentColor: string;
  sizeClass?: string;
}> = ({ characterId, accentColor, sizeClass = 'w-[68px] h-[68px] sm:w-[92px] sm:h-[92px]' }) => {
  const glyphColor = characterId === 'protagonist' ? '#f5b027' : accentColor;
  return (
    <div
      className={`relative shrink-0 rounded-full flex items-center justify-center shadow-[0_6px_22px_rgba(0,0,0,0.72)] ${sizeClass}`}
      style={{
        background: 'radial-gradient(circle at 38% 32%, #242833 0%, #14161c 72%, #0e0f13 100%)',
        border: '2.5px solid #eba00b',
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" className="absolute inset-0 w-full h-full rounded-full" fill="none">
        <circle cx="32" cy="32" r="27" stroke="#f0b440" strokeOpacity="0.16" strokeWidth="0.7" />
        <path
          d="M4 36 C16 20, 32 48, 60 28 M6 46 C22 30, 42 54, 62 38 M2 24 C18 12, 34 32, 58 16 M8 14 C22 24, 44 8, 56 22"
          stroke="#ffffff"
          strokeOpacity="0.08"
          strokeWidth="0.8"
        />
        <EmblemGlyph id={characterId} color={glyphColor} />
      </svg>
    </div>
  );
};

export const ThoughtCloudBubble: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 66 52"
    className={`w-[44px] h-[34px] sm:w-[56px] sm:h-[44px] pointer-events-none select-none ${className}`}
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M17 29 C11 29 7 24.5 8.5 19.5 C7.5 14 12.5 9.5 18 10.5 C21 5 29.5 4.5 33.5 9 C38 5 46.5 6.5 48 12 C54 11.5 58 16.5 56 22 C58.5 26 55.5 31.5 50 31.5 C46.5 35 39.5 35 36 32.5 C31.5 36 23.5 35.5 20.5 31.5 C19 31 18 30 17 29 Z"
      fill="#d7dbe0"
      fillOpacity="0.9"
      stroke="#1e222a"
      strokeWidth="1.2"
    />
    <path
      d="M16 26 C21 31 45 31 51 27"
      stroke="#9aa3b0"
      strokeOpacity="0.45"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <circle cx="24" cy="22" r="1.45" fill="#1b1e24" />
    <circle cx="30" cy="22" r="1.45" fill="#1b1e24" />
    <circle cx="36" cy="22" r="1.45" fill="#1b1e24" />
    <text x="43" y="26.5" fill="#1b1e24" fontSize="14" fontWeight="700" fontFamily="Outfit, system-ui, sans-serif">
      ?
    </text>
    <circle cx="48" cy="39" r="3.1" fill="#d7dbe0" fillOpacity="0.88" stroke="#1e222a" strokeWidth="1" />
    <circle cx="53.5" cy="45.5" r="1.9" fill="#d7dbe0" fillOpacity="0.85" stroke="#1e222a" strokeWidth="0.9" />
  </svg>
);

export const TextboxDecorSvg: React.FC = () => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
    {/* Left geometric translucent gold shards & diagonal lines */}
    <svg
      viewBox="0 0 600 156"
      preserveAspectRatio="none"
      className="absolute inset-y-0 left-0 w-[60%] h-full"
      fill="none"
    >
      <defs>
        <linearGradient id="vnBoxChevron" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#d99a1e" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#d99a1e" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points="0,156 170,66 170,156" fill="url(#vnBoxChevron)" />
      <polygon points="120,156 260,82 320,156" fill="url(#vnBoxChevron)" opacity="0.65" />
      <polygon points="240,156 440,56 440,156" fill="url(#vnBoxChevron)" opacity="0.35" />
      <path
        d="M-10 148 L220 32 L380 156 M80 156 L290 48 M210 156 L460 22 M395 156 L395 10 M430 156 L430 35"
        stroke="#e6a72c"
        strokeOpacity="0.16"
        strokeWidth="1"
      />
    </svg>

    {/* Right-side non-distorted 4-point celestial star watermark */}
    <svg
      viewBox="-120 -80 240 160"
      preserveAspectRatio="xMaxYMid meet"
      className="absolute inset-y-0 right-0 h-full w-[160px] sm:w-[240px]"
      fill="none"
    >
      <defs>
        <radialGradient id="vnRightStarGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff4dc" stopOpacity="0.24" />
          <stop offset="65%" stopColor="#e8c37c" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#e8c37c" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g transform="translate(22, 0)">
        <circle r="76" stroke="#f0d9b2" strokeOpacity="0.14" strokeWidth="1" />
        <circle r="94" stroke="#f0d9b2" strokeOpacity="0.1" strokeWidth="0.9" strokeDasharray="60 18 140 24" />
        <circle r="112" stroke="#e6a72c" strokeOpacity="0.1" strokeWidth="0.8" strokeDasharray="16 26" />
        <circle r="56" fill="url(#vnRightStarGlow)" />
        <path d="M0 -62 L62 0 L0 62 L-62 0 Z" stroke="#f4e6ca" strokeOpacity="0.2" strokeWidth="1" />
        <path d="M-72 -58 V-72 H-58 M58 -72 H72 V-58 M72 58 V72 H58 M-58 72 H-72 V58" stroke="#f4e6ca" strokeOpacity="0.22" strokeWidth="1.2" />
        <path
          d="M0 -48 C4 -14 14 -4 48 0 C14 4 4 14 0 48 C-4 14 -14 4 -48 0 C-14 -4 -4 -14 0 -48 Z"
          fill="#efe5d5"
          fillOpacity="0.14"
          stroke="#fff3dc"
          strokeOpacity="0.34"
          strokeWidth="1.4"
        />
        <path
          d="M0 -28 C2.5 -8 8 -2.5 28 0 C8 2.5 2.5 8 0 28 C-2.5 8 -8 2.5 -28 0 C-8 -2.5 -2.5 -8 0 -28 Z"
          fill="#ffffff"
          fillOpacity="0.09"
        />
        <circle cx="-88" cy="-32" r="2.2" fill="#f0d9b2" fillOpacity="0.35" />
        <circle cx="-74" cy="48" r="1.6" fill="#f0d9b2" fillOpacity="0.28" />
      </g>
    </svg>
  </div>
);

export const RightEdgeSpike: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 18 156"
    fill="none"
    className={`w-[12px] sm:w-[15px] h-[90%] pointer-events-none shrink-0 ${className}`}
    aria-hidden="true"
  >
    <path d="M9 0 L10.6 74 L9 156 L7.4 74 Z" fill="#f0a818" />
    <path d="M9 69 L14 78 L9 87 L4 78 Z" fill="#f8c24e" />
    <circle cx="9" cy="78" r="1.4" fill="#17140f" />
  </svg>
);

export const MenuSacredBackdrop: React.FC = () => (
  <svg
    viewBox="0 0 1440 900"
    preserveAspectRatio="xMidYMid slice"
    className="pointer-events-none absolute inset-0 w-full h-full"
    fill="none"
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="menuBgVignette" cx="50%" cy="46%" r="65%">
        <stop offset="0%" stopColor="#1e1912" stopOpacity="0.95" />
        <stop offset="62%" stopColor="#0f0d0a" stopOpacity="0.98" />
        <stop offset="100%" stopColor="#070605" stopOpacity="1" />
      </radialGradient>
      <linearGradient id="goldShard" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#c98b1a" stopOpacity="0.34" />
        <stop offset="100%" stopColor="#8a5d0c" stopOpacity="0.06" />
      </linearGradient>
    </defs>
    <rect width="1440" height="900" fill="url(#menuBgVignette)" />
    <polygon points="0,715 190,900 0,900" fill="url(#goldShard)" />
    <polygon points="1440,0 1120,0 1440,220" fill="url(#goldShard)" />
    <polygon points="1040,0 1150,0 1090,115" fill="url(#goldShard)" opacity="0.7" />
    <polygon points="290,900 540,900 420,760" fill="url(#goldShard)" opacity="0.4" />
    <path
      d="M0 160 L540 0 M960 900 L1440 620 M160 0 L680 900 M620 0 L620 900 M0 520 L480 300 L720 620 L1440 280"
      stroke="#d49824"
      strokeOpacity="0.14"
      strokeWidth="1.2"
    />
    <circle cx="720" cy="465" r="215" stroke="#d49824" strokeOpacity="0.45" strokeWidth="1.6" />
    <circle cx="720" cy="465" r="265" stroke="#d49824" strokeOpacity="0.28" strokeWidth="1.2" />
    <circle cx="720" cy="465" r="340" stroke="#d49824" strokeOpacity="0.12" strokeWidth="1" />
    <g transform="translate(720, 455) rotate(-14)">
      <path
        d="M0 -240 C16 -68 58 -24 220 0 C58 24 16 68 0 240 C-16 68 -58 24 -220 0 C-58 -24 -16 -68 0 -240 Z"
        fill="#cc8f1d"
        fillOpacity="0.34"
        stroke="#f0b034"
        strokeOpacity="0.65"
        strokeWidth="1.5"
      />
      <path
        d="M0 -185 C12 -52 44 -18 168 0 C44 18 12 52 0 185 C-12 52 -44 18 -168 0 C-44 -18 -12 -52 0 -185 Z"
        fill="#14110c"
        fillOpacity="0.72"
      />
      <path d="M-155 40 L-145 70 L-115 80 L-145 90 L-155 120 L-165 90 L-195 80 L-165 70 Z" fill="#e5a224" fillOpacity="0.6" />
      <path d="M125 -150 L132 -128 L154 -121 L132 -114 L125 -92 L118 -114 L96 -121 L118 -128 Z" fill="#e5a224" fillOpacity="0.52" />
    </g>
    <g stroke="#e0a024" strokeWidth="1.8" strokeOpacity="0.8">
      <path d="M-40 500 A540 540 0 0 1 560 12" />
      <path d="M-20 420 A460 460 0 0 1 480 2" strokeOpacity="0.5" strokeWidth="1.2" />
      <path d="M90 128 L156 175 L108 92" fill="none" strokeWidth="2.2" />
      <path d="M112 204 L120 220 L136 228 L120 236 L112 252 L104 236 L88 228 L104 220 Z" fill="#e0a024" stroke="none" />
    </g>
    <g stroke="#e0a024" strokeWidth="1.8" strokeOpacity="0.8">
      <path d="M880 892 A540 540 0 0 0 1480 400" />
      <path d="M970 898 A460 460 0 0 0 1465 495" strokeOpacity="0.5" strokeWidth="1.2" />
      <path d="M1355 775 L1288 725 L1336 810" fill="none" strokeWidth="2.2" />
      <path d="M1325 696 L1317 680 L1301 672 L1317 664 L1325 648 L1333 664 L1349 672 L1333 680 Z" fill="#e0a024" stroke="none" />
    </g>
    <path d="M210 420 L270 490 L210 560 L150 490 Z" stroke="#d49824" strokeOpacity="0.16" strokeWidth="1.2" />
    <path d="M1230 350 L1300 430 L1230 510 L1160 430 Z" stroke="#d49824" strokeOpacity="0.16" strokeWidth="1.2" />
  </svg>
);

export const TitleEdgeArcs: React.FC = () => (
  <svg
    viewBox="0 0 1440 900"
    preserveAspectRatio="xMidYMid slice"
    className="pointer-events-none absolute inset-0 w-full h-full z-[4]"
    fill="none"
    aria-hidden="true"
  >
    <g stroke="#e0a024" strokeOpacity="0.48" strokeWidth="1.4">
      <path d="M-30 510 A560 560 0 0 1 540 -30" />
      <path d="M-15 445 A475 475 0 0 1 460 -20" strokeOpacity="0.32" strokeWidth="1" />
      <path d="M115 80 L172 128 L128 52" strokeOpacity="0.58" strokeWidth="1.7" />
      <path d="M148 164 L154 176 L166 182 L154 188 L148 200 L142 188 L130 182 L142 176 Z" fill="#f0b63e" fillOpacity="0.72" stroke="none" />
    </g>
    <g stroke="#e0a024" strokeOpacity="0.48" strokeWidth="1.4">
      <path d="M890 930 A560 560 0 0 0 1470 390" />
      <path d="M975 925 A475 475 0 0 0 1465 470" strokeOpacity="0.32" strokeWidth="1" />
      <path d="M1325 815 L1268 768 L1312 842" strokeOpacity="0.58" strokeWidth="1.7" />
      <path d="M1292 732 L1286 720 L1274 714 L1286 708 L1292 696 L1298 708 L1310 714 L1298 720 Z" fill="#f0b63e" fillOpacity="0.72" stroke="none" />
    </g>
  </svg>
);
