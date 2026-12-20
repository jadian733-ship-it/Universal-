import React, { useMemo } from 'react';
import { BACKGROUNDS } from '../game/assets';
import type {
  BackgroundId,
  CharacterId,
  CharacterOnStage,
  HotspotItem,
  ParticleMode,
  SceneEffect,
} from '../game/types';
import { CharacterPortrait } from './CharacterPortrait';

interface SceneStageProps {
  bgId: BackgroundId;
  characters: CharacterOnStage[];
  activeSpeaker: CharacterId;
  hotspots?: HotspotItem[];
  inspectedHotspots?: string[];
  onInspectHotspot?: (hotspot: HotspotItem) => void;
  fx?: SceneEffect;
  particles?: ParticleMode;
  reduceMotion?: boolean;
  onAdvance?: () => void;
  fxKey: string;
}

const SLOT_POSITION: Record<'left' | 'center' | 'right', string> = {
  left: 'left-[4%] sm:left-[10%] lg:left-[14%]',
  center: 'left-1/2 -translate-x-1/2',
  right: 'right-[4%] sm:right-[10%] lg:right-[14%]',
};

export const SceneStage: React.FC<SceneStageProps> = ({
  bgId,
  characters,
  activeSpeaker,
  hotspots,
  inspectedHotspots = [],
  onInspectHotspot,
  fx = 'none',
  particles = 'none',
  reduceMotion = false,
  onAdvance,
  fxKey,
}) => {
  const bg = BACKGROUNDS[bgId] ?? BACKGROUNDS.hospital_room;

  const particleNodes = useMemo(() => {
    if (particles === 'none') return [];
    const count = particles === 'rain' ? 32 : particles === 'stars' ? 20 : 14;
    return Array.from({ length: count }).map((_, i) => {
      const seed = (i * 37) % 100;
      const delay = (i * 0.43) % 7;
      const dur = particles === 'rain' ? 0.95 + (i % 4) * 0.2 : 9.5 + (i % 6) * 2.1;
      const size = particles === 'rain' ? 1.5 : particles === 'hearts' ? 10 : 3 + (i % 4) * 2;
      return { i, left: `${seed}%`, delay: `${delay}s`, dur: `${dur}s`, size };
    });
  }, [particles]);

  const bgMotionClass =
    reduceMotion ? '' :
    fx === 'zoom_in' ? 'anim-zoom-in' :
    fx === 'pan_right' ? 'anim-pan-right' :
    'anim-ken-burns';

  const stageShakeClass = !reduceMotion && fx === 'shake' ? 'anim-shake' : '';

  return (
    <div
      key={fxKey}
      className={`fixed inset-0 overflow-hidden bg-[#090d19] ${stageShakeClass}`}
      onClick={onAdvance}
      data-testid="scene-stage"
    >
      {/* Background image with fallback gradient */}
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          background: `radial-gradient(circle at 50% 35%, ${bg.ambientTint}, #090d19 78%)`,
        }}
      >
        <img
          key={bg.id}
          src={bg.src}
          alt={bg.displayName}
          referrerPolicy="no-referrer"
          className={`w-full h-full object-cover transition-all duration-700 ${bgMotionClass}`}
          style={{
            objectPosition: bg.objectPosition ?? 'center center',
            filter: `${bg.filter}${fx === 'flashback' ? ' sepia(0.28) contrast(1.08) saturate(0.72)' : ''}${fx === 'blur_pulse' ? ' blur(2.5px)' : ''}`,
            transform: bg.scale ? `scale(${bg.scale})` : undefined,
          }}
        />
      </div>

      {/* Color-grading & contrast scrim */}
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-700"
        style={{ background: bg.overlayGradient }}
      />

      {/* Ambient particles */}
      {!reduceMotion && particles !== 'none' && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {particleNodes.map((p) =>
            particles === 'rain' ? (
              <span
                key={p.i}
                className="particle-item absolute top-[-96px] w-[1.5px] h-16 bg-gradient-to-b from-transparent via-sky-200/45 to-sky-100/20 opacity-0"
                style={{
                  left: p.left,
                  animation: `rainFall ${p.dur} linear ${p.delay} infinite`,
                }}
              />
            ) : particles === 'hearts' ? (
              <span
                key={p.i}
                className="particle-item absolute bottom-[-20px] text-rose-300/75 opacity-0 text-sm"
                style={{
                  left: p.left,
                  animation: `particleDrift ${p.dur} ease-in-out ${p.delay} infinite`,
                  ['--drift-x' as string]: `${(p.i % 2 === 0 ? 1 : -1) * 28}px`,
                  ['--drift-y' as string]: '-90vh',
                  ['--drift-rot' as string]: '24deg',
                }}
              >
                ♥
              </span>
            ) : (
              <span
                key={p.i}
                className="particle-item absolute bottom-[-16px] rounded-full opacity-0"
                style={{
                  left: p.left,
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  background:
                    particles === 'petals' ? 'rgba(255,214,228,0.75)' :
                    particles === 'embers' ? 'rgba(251,146,60,0.75)' :
                    particles === 'stars' ? 'rgba(224,242,254,0.8)' :
                    'rgba(255,248,225,0.45)',
                  borderRadius: particles === 'petals' ? '60% 40% 70% 30%' : '9999px',
                  animation: `particleDrift ${p.dur} ease-in-out ${p.delay} infinite`,
                  ['--drift-x' as string]: `${(p.i % 2 === 0 ? 1 : -1) * (24 + (p.i % 30))}px`,
                  ['--drift-y' as string]: '-110vh',
                  ['--drift-rot' as string]: `${p.i % 2 === 0 ? 180 : -160}deg`,
                }}
              />
            )
          )}
        </div>
      )}

      {/* Character stage layer */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {characters.map((char) => {
          const isSpeaking = activeSpeaker === char.id;
          return (
            <div
              key={`${char.id}-${char.slot}`}
              className={`absolute bottom-[172px] sm:bottom-[148px] lg:bottom-[128px] w-[205px] sm:w-[320px] lg:w-[410px] h-[355px] sm:h-[520px] lg:h-[630px] transition-all duration-300 ${SLOT_POSITION[char.slot]}`}
              style={{ zIndex: isSpeaking ? 20 : 12 }}
            >
              <CharacterPortrait
                id={char.id}
                expression={char.expression}
                outfit={char.outfit}
                pose={char.pose}
                isActive={activeSpeaker === 'narrator' || activeSpeaker === 'protagonist' || isSpeaking}
                bounce={char.bounce && !reduceMotion}
                className="w-full h-full"
              />
            </div>
          );
        })}
      </div>

      {/* Interactive Environment Hotspots */}
      {hotspots && hotspots.length > 0 && onInspectHotspot && (
        <div className="absolute inset-0 z-25 pointer-events-none">
          {hotspots.map((hs) => {
            const seen = inspectedHotspots.includes(hs.id);
            return (
              <button
                key={hs.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onInspectHotspot(hs);
                }}
                style={{ left: `${hs.xPercent}%`, top: `${hs.yPercent}%` }}
                className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 cursor-pointer shadow-lg ${
                  seen
                    ? 'bg-[#0b1224]/78 border border-slate-300/25 text-slate-300 hover:text-white'
                    : 'bg-[#0b1224]/92 border border-amber-300/70 text-amber-100 hover:bg-[#182342]'
                }`}
              >
                {hs.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Blackout / Flash / Flashback FX overlays */}
      {fx === 'blackout' && (
        <div className="absolute inset-0 pointer-events-none bg-[#03050c]/75 transition-opacity duration-500" />
      )}
      {fx === 'flashback' && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            boxShadow: 'inset 0 0 180px rgba(8,10,24,0.88)',
            background: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.025) 0px, rgba(255,255,255,0.025) 1px, transparent 2px, transparent 4px)',
          }}
        />
      )}
      {fx === 'flash_white' && !reduceMotion && (
        <div className="absolute inset-0 pointer-events-none bg-white anim-flash" />
      )}
      {fx === 'flash_red' && !reduceMotion && (
        <div className="absolute inset-0 pointer-events-none bg-rose-600/55 anim-flash" />
      )}

      {/* Bottom readability scrim */}
      <div
        className="absolute inset-x-0 bottom-0 h-[44%] pointer-events-none"
        style={{
          background: 'linear-gradient(180deg, rgba(7,10,20,0) 0%, rgba(7,10,20,0.68) 65%, rgba(7,10,20,0.92) 100%)',
        }}
      />
    </div>
  );
};
