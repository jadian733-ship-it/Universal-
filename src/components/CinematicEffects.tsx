import React from 'react';
import type { BackgroundId, SceneEffect } from '../game/types';

interface CinematicEffectsProps {
  fx: SceneEffect;
  bgId: BackgroundId;
  fxKey: string;
  reduceMotion?: boolean;
}

const SHARDS = [
  { x: '48%', y: '44%', dx: '-240px', dy: '-140px', rot: '220deg', w: 18, h: 9, d: 0.02 },
  { x: '52%', y: '46%', dx: '260px', dy: '-110px', rot: '-185deg', w: 14, h: 7, d: 0.04 },
  { x: '45%', y: '50%', dx: '-290px', dy: '120px', rot: '-260deg', w: 22, h: 10, d: 0.0 },
  { x: '56%', y: '48%', dx: '220px', dy: '165px', rot: '195deg', w: 16, h: 8, d: 0.05 },
  { x: '50%', y: '42%', dx: '-110px', dy: '-220px', rot: '140deg', w: 12, h: 6, d: 0.03 },
  { x: '49%', y: '52%', dx: '150px', dy: '210px', rot: '-120deg', w: 19, h: 7, d: 0.06 },
  { x: '54%', y: '40%', dx: '320px', dy: '-180px', rot: '280deg', w: 15, h: 5, d: 0.01 },
  { x: '44%', y: '47%', dx: '-340px', dy: '-40px', rot: '-210deg', w: 20, h: 8, d: 0.04 },
  { x: '51%', y: '49%', dx: '-60px', dy: '260px', rot: '170deg', w: 11, h: 11, d: 0.07 },
  { x: '57%', y: '43%', dx: '190px', dy: '-230px', rot: '-240deg', w: 13, h: 6, d: 0.02 },
];

/** Atmospheric lighting beams & depth-of-field edge vignette matched to every environment */
const SceneLightingRig: React.FC<{ bgId: BackgroundId; fx: SceneEffect; reduceMotion: boolean }> = ({
  bgId,
  fx,
  reduceMotion,
}) => {
  const isWarm =
    bgId === 'olivia_living' ||
    bgId === 'olivia_kitchen' ||
    bgId === 'harbor_diner' ||
    bgId === 'cg_rooftop_dawn' ||
    fx === 'warm_rays';
  const isHospital = bgId === 'hospital_room' || bgId === 'hospital_corridor';
  const isCoolNight =
    bgId === 'street_rain' ||
    bgId === 'street_twilight' ||
    bgId === 'olivia_bedroom' ||
    bgId === 'harbor_tower' ||
    bgId === 'cg_crash' ||
    bgId === 'family_home';
  const isSchool = bgId === 'school_corridor' || bgId === 'school_classroom' || bgId === 'school_rooftop';

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Diagonal volumetric window/sky light rays */}
      {(isWarm || isHospital || isSchool) && (
        <div
          className={`absolute -inset-y-16 left-[4%] right-[-12%] ${reduceMotion ? 'opacity-45' : 'anim-sunray'}`}
          style={{ transform: 'skewX(-18deg)' }}
        >
          <div
            className="absolute inset-y-0 left-[4%] w-[24%]"
            style={{
              background: isWarm
                ? 'linear-gradient(90deg, transparent 0%, rgba(255,214,132,0.22) 50%, transparent 100%)'
                : isHospital
                ? 'linear-gradient(90deg, transparent 0%, rgba(235,248,255,0.28) 50%, transparent 100%)'
                : 'linear-gradient(90deg, transparent 0%, rgba(255,244,214,0.22) 50%, transparent 100%)',
              maskImage: 'linear-gradient(180deg, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 68%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(180deg, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 68%, transparent 100%)',
            }}
          />
          <div
            className="absolute inset-y-0 left-[38%] w-[18%]"
            style={{
              background: isWarm
                ? 'linear-gradient(90deg, transparent 0%, rgba(255,204,116,0.16) 50%, transparent 100%)'
                : 'linear-gradient(90deg, transparent 0%, rgba(220,242,255,0.18) 50%, transparent 100%)',
              maskImage: 'linear-gradient(180deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.35) 64%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(180deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.35) 64%, transparent 100%)',
            }}
          />
        </div>
      )}

      {/* Atmospheric blue/indigo moonlight or rain sheen */}
      {isCoolNight && (
        <div
          className="absolute inset-0"
          style={{
            background:
              bgId === 'cg_crash'
                ? 'radial-gradient(ellipse at 52% 28%, rgba(130,175,255,0.18) 0%, rgba(24,28,62,0.28) 54%, rgba(4,6,14,0.72) 100%)'
                : 'radial-gradient(ellipse at 65% 22%, rgba(118,176,255,0.14) 0%, rgba(16,24,48,0.18) 55%, rgba(6,8,16,0.58) 100%)',
          }}
        />
      )}

      {/* Soft cinematic edge vignette grounding characters inside the scene */}
      <div
        className="absolute inset-0"
        style={{
          boxShadow: 'inset 0 0 160px rgba(6,7,12,0.62)',
        }}
      />

      {/* Subtle warm top rim light bloom on bright scenes */}
      {(isWarm || isHospital) && (
        <div
          className="absolute -top-24 left-1/4 w-1/2 h-64 rounded-full"
          style={{
            background: isWarm
              ? 'radial-gradient(circle, rgba(255,206,120,0.18) 0%, transparent 72%)'
              : 'radial-gradient(circle, rgba(225,244,255,0.2) 0%, transparent 72%)',
          }}
        />
      )}
    </div>
  );
};

/** Full-frame curved dark eyelid shutters for waking up, blinking, and closing eyes */
const EyelidShutter: React.FC<{ mode: 'open_groggy' | 'close' | 'blink' }> = ({ mode }) => {
  const topClass =
    mode === 'open_groggy' ? 'anim-lid-top-open' :
    mode === 'close' ? 'anim-lid-top-close' :
    'anim-lid-top-blink';
  const botClass =
    mode === 'open_groggy' ? 'anim-lid-bot-open' :
    mode === 'close' ? 'anim-lid-bot-close' :
    'anim-lid-bot-blink';

  return (
    <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Subtle dark veil fading out during groggy awakening */}
      {mode === 'open_groggy' && (
        <div
          className="absolute inset-0 anim-lid-blur-open"
          style={{
            background:
              'radial-gradient(ellipse at 50% 48%, rgba(255,246,225,0.22) 0%, rgba(16,14,12,0.75) 75%, rgba(4,4,6,0.95) 100%)',
          }}
        />
      )}
      {/* Upper curved eyelid */}
      <div
        className={`absolute inset-x-[-14%] top-[-8%] h-[62%] ${topClass}`}
        style={{
          background:
            'linear-gradient(180deg, #020204 0%, #050508 82%, rgba(8,8,12,0.92) 94%, rgba(8,8,12,0) 100%)',
          borderBottomLeftRadius: '50% 24%',
          borderBottomRightRadius: '50% 24%',
          boxShadow: '0 24px 60px rgba(0,0,0,0.85)',
        }}
      />
      {/* Lower curved eyelid */}
      <div
        className={`absolute inset-x-[-14%] bottom-[-8%] h-[62%] ${botClass}`}
        style={{
          background:
            'linear-gradient(0deg, #020204 0%, #050508 82%, rgba(8,8,12,0.92) 94%, rgba(8,8,12,0) 100%)',
          borderTopLeftRadius: '50% 24%',
          borderTopRightRadius: '50% 24%',
          boxShadow: '0 -24px 60px rgba(0,0,0,0.85)',
        }}
      />
    </div>
  );
};

/** Spiderweb windshield crack overlay + flying glass shards + red cockpit warning strobe */
const CrashImpactLayer: React.FC = () => (
  <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden" aria-hidden="true">
    {/* Cockpit amber/red alarm strobe */}
    <div
      className="absolute inset-0 anim-crash-strobe"
      style={{
        background:
          'radial-gradient(circle at 50% 50%, rgba(255,68,48,0.18) 0%, rgba(220,28,38,0.58) 100%)',
      }}
    />

    {/* White-blue impact lightning flash */}
    <div className="absolute inset-0 bg-[#eef4ff] anim-lightning" />

    {/* Radial impact speedlines */}
    <svg
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full anim-speedlines"
      fill="none"
    >
      <g stroke="#ffffff" strokeOpacity="0.45" strokeWidth="2.2">
        <line x1="720" y1="450" x2="0" y2="80" />
        <line x1="720" y1="450" x2="180" y2="0" />
        <line x1="720" y1="450" x2="520" y2="0" />
        <line x1="720" y1="450" x2="1040" y2="0" />
        <line x1="720" y1="450" x2="1440" y2="110" />
        <line x1="720" y1="450" x2="1440" y2="480" />
        <line x1="720" y1="450" x2="1440" y2="840" />
        <line x1="720" y1="450" x2="960" y2="900" />
        <line x1="720" y1="450" x2="360" y2="900" />
        <line x1="720" y1="450" x2="0" y2="760" />
        <line x1="720" y1="450" x2="0" y2="420" />
      </g>
    </svg>

    {/* Spiderweb cabin windshield shatter fracture */}
    <svg
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full anim-crash-glass"
      fill="none"
    >
      <g stroke="#e8f3ff" strokeLinecap="round" strokeLinejoin="round">
        {/* Core jagged fractures radiating from impact center */}
        <path d="M740 410 L650 320 L540 280 L380 180 L210 140" strokeWidth="2.6" strokeOpacity="0.92" />
        <path d="M740 410 L820 290 L940 210 L1140 90 L1320 35" strokeWidth="2.4" strokeOpacity="0.9" />
        <path d="M740 410 L620 440 L460 490 L260 560 L80 650" strokeWidth="2.2" strokeOpacity="0.88" />
        <path d="M740 410 L860 470 L1020 530 L1210 640 L1410 710" strokeWidth="2.6" strokeOpacity="0.9" />
        <path d="M740 410 L710 560 L660 720 L620 890" strokeWidth="2.1" strokeOpacity="0.84" />
        <path d="M740 410 L770 240 L795 110 L835 0" strokeWidth="1.9" strokeOpacity="0.8" />
        <path d="M740 410 L910 380 L1120 360 L1380 390" strokeWidth="1.8" strokeOpacity="0.78" />
        <path d="M740 410 L560 350 L320 310 L60 280" strokeWidth="1.8" strokeOpacity="0.78" />
        {/* Concentric spiderweb rings */}
        <polygon points="650,320 770,240 820,290 910,380 860,470 710,560 620,440 560,350" strokeWidth="1.6" strokeOpacity="0.72" />
        <polygon points="540,280 795,110 940,210 1120,360 1020,530 660,720 460,490 320,310" strokeWidth="1.2" strokeOpacity="0.52" />
        <circle cx="740" cy="410" r="18" fill="#ffffff" fillOpacity="0.22" stroke="#ffffff" strokeWidth="2.5" />
      </g>
    </svg>

    {/* Flying glass shards streaking outward */}
    {SHARDS.map((s, idx) => (
      <span
        key={idx}
        className="absolute bg-gradient-to-br from-white via-sky-100/90 to-transparent"
        style={{
          left: s.x,
          top: s.y,
          width: `${s.w}px`,
          height: `${s.h}px`,
          clipPath: 'polygon(12% 0%, 100% 24%, 76% 100%, 0% 72%)',
          ['--shard-x' as string]: s.dx,
          ['--shard-y' as string]: s.dy,
          ['--shard-rot' as string]: s.rot,
          animation: `shardFly 0.95s cubic-bezier(0.16, 1, 0.3, 1) ${s.d}s forwards`,
        }}
      />
    ))}
  </div>
);

/** Jagged storm lightning bolt + high-exposure sky flash */
const LightningLayer: React.FC = () => (
  <div className="absolute inset-0 z-25 pointer-events-none overflow-hidden" aria-hidden="true">
    <div className="absolute inset-0 bg-[#dceaff] anim-lightning" />
    <svg viewBox="0 0 1440 900" className="absolute inset-0 w-full h-full anim-lightning" fill="none">
      <path
        d="M960 0 L910 145 L970 165 L885 340 L940 355 L840 540"
        stroke="#f4f8ff"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M910 145 L830 220 L845 265 M940 355 L1015 410"
        stroke="#c9e0ff"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  </div>
);

export const CinematicEffects: React.FC<CinematicEffectsProps> = ({
  fx,
  bgId,
  fxKey,
  reduceMotion = false,
}) => (
  <>
    <SceneLightingRig bgId={bgId} fx={fx} reduceMotion={reduceMotion} />

    {fx === 'blackout' && (
      <div className="absolute inset-0 z-25 pointer-events-none bg-[#03050c]/82 transition-opacity duration-500" />
    )}

    {fx === 'flashback' && (
      <div
        className="absolute inset-0 z-20 pointer-events-none"
        style={{
          boxShadow: 'inset 0 0 210px rgba(6,8,18,0.92)',
          background:
            'repeating-linear-gradient(0deg, rgba(255,255,255,0.028) 0px, rgba(255,255,255,0.028) 1px, transparent 2px, transparent 4px)',
        }}
      />
    )}

    {fx === 'heartbeat_pulse' && !reduceMotion && (
      <div
        className="absolute inset-0 z-25 pointer-events-none anim-heartbeat-tunnel"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(92,14,22,0.58) 78%, rgba(16,4,8,0.92) 100%)',
        }}
      />
    )}

    {fx === 'speedlines' && !reduceMotion && (
      <svg
        key={fxKey}
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 z-25 w-full h-full pointer-events-none anim-speedlines"
        fill="none"
      >
        <g stroke="#fff8ea" strokeOpacity="0.48" strokeWidth="2.4">
          <line x1="720" y1="450" x2="0" y2="120" />
          <line x1="720" y1="450" x2="260" y2="0" />
          <line x1="720" y1="450" x2="1140" y2="0" />
          <line x1="720" y1="450" x2="1440" y2="210" />
          <line x1="720" y1="450" x2="1440" y2="760" />
          <line x1="720" y1="450" x2="880" y2="900" />
          <line x1="720" y1="450" x2="120" y2="900" />
          <line x1="720" y1="450" x2="0" y2="520" />
        </g>
      </svg>
    )}

    {fx === 'flash_white' && !reduceMotion && (
      <div key={fxKey} className="absolute inset-0 z-30 pointer-events-none bg-white anim-flash" />
    )}

    {fx === 'flash_red' && !reduceMotion && (
      <div key={fxKey} className="absolute inset-0 z-30 pointer-events-none bg-rose-600/60 anim-flash" />
    )}

    {fx === 'lightning' && !reduceMotion && <LightningLayer key={fxKey} />}

    {fx === 'crash_impact' && !reduceMotion && <CrashImpactLayer key={fxKey} />}

    {fx === 'eyes_open_groggy' && !reduceMotion && <EyelidShutter key={fxKey} mode="open_groggy" />}

    {fx === 'eyes_close' && !reduceMotion && <EyelidShutter key={fxKey} mode="close" />}

    {fx === 'blink_slow' && !reduceMotion && <EyelidShutter key={fxKey} mode="blink" />}
  </>
);
