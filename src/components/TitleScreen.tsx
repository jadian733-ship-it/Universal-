import React, { useCallback, useState } from 'react';
import { BACKGROUNDS } from '../game/assets';
import { audioEngine } from '../game/audio';
import { TitleEdgeArcs } from './CharacterEmblem';

interface TitleScreenProps {
  hasContinue: boolean;
  unlockedCgsCount: number;
  totalCgsCount: number;
  onNewGame: () => void;
  onContinue: () => void;
  onOpenLoad: () => void;
  onOpenChapters: () => void;
  onOpenGallery: () => void;
  onOpenJournal: () => void;
  onOpenSettings: () => void;
  onOpenCredits: () => void;
  reduceMotion?: boolean;
}

const TitleLink: React.FC<{
  label: string;
  onClick: () => void;
  featured?: boolean;
  dataStart?: boolean;
}> = ({ label, onClick, featured = false, dataStart = false }) => (
  <button
    type="button"
    data-start={dataStart ? 'true' : undefined}
    onClick={onClick}
    onMouseEnter={() => audioEngine.playSfx('ui_hover')}
    className={`group text-left transition-all duration-150 focus-visible:outline-none cursor-pointer ${
      featured
        ? 'text-[27px] sm:text-[34px] font-semibold tracking-[0.025em] text-[#fff8ea] hover:text-[#ffd26e]'
        : 'text-[20px] sm:text-[24px] font-medium tracking-[0.02em] text-[#ede7da] hover:text-[#f5c04e]'
    }`}
    style={{
      textShadow: featured
        ? '0 0 22px rgba(240,168,28,0.48), -1px -1px 0 rgba(0,0,0,0.92), 1px -1px 0 rgba(0,0,0,0.92), -1px 1px 0 rgba(0,0,0,0.92), 1px 2px 8px rgba(0,0,0,0.96)'
        : '-1px -1px 0 rgba(0,0,0,0.9), 1px -1px 0 rgba(0,0,0,0.9), -1px 1px 0 rgba(0,0,0,0.9), 1px 2px 6px rgba(0,0,0,0.95)',
    }}
  >
    <span className="inline-flex items-center gap-2.5 group-hover:translate-x-1.5 transition-transform duration-150">
      {featured && <span className="text-[12px] text-[#f5b82e]" aria-hidden="true">✦</span>}
      <span>{label}</span>
    </span>
  </button>
);

export const TitleScreen: React.FC<TitleScreenProps> = ({
  hasContinue,
  unlockedCgsCount,
  totalCgsCount,
  onNewGame,
  onContinue,
  onOpenLoad,
  onOpenChapters,
  onOpenGallery,
  onOpenJournal,
  onOpenSettings,
  onOpenCredits,
  reduceMotion = false,
}) => {
  const bg = BACKGROUNDS.cg_title_ensemble;
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (reduceMotion) return;
      const nx = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      const ny = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
      setParallax({ x: nx, y: ny });
    },
    [reduceMotion]
  );

  const bgParallaxStyle =
    reduceMotion || (parallax.x === 0 && parallax.y === 0)
      ? undefined
      : {
          transform: `translate3d(${(-parallax.x * 12).toFixed(1)}px, ${(-parallax.y * 6).toFixed(1)}px, 0) scale(1.03)`,
        };

  return (
    <div
      className="relative w-full h-full overflow-hidden bg-[#080a14] select-none"
      onMouseMove={handleMouseMove}
    >
      {/* Full-frame integrated 16:9 anime ensemble key visual */}
      <div
        className="absolute inset-[-14px] transition-transform duration-300 ease-out"
        style={bgParallaxStyle}
      >
        <img
          src={bg.src}
          alt="UNIVERSAL cast gathered on the harbor twilight rooftop"
          referrerPolicy="no-referrer"
          className={`w-full h-full object-cover object-[65%_center] ${reduceMotion ? '' : 'anim-ken-burns'}`}
        />
      </div>

      {/* Moody left-third twilight menu scrim + subtle base grounding fade */}
      <div
        className="absolute inset-0 pointer-events-none z-[4]"
        style={{
          background:
            'linear-gradient(95deg, rgba(8,10,18,0.86) 0%, rgba(10,12,22,0.56) 24%, rgba(10,12,22,0.12) 46%, rgba(10,12,22,0.02) 100%), linear-gradient(180deg, rgba(8,10,18,0.22) 0%, transparent 28%, transparent 66%, rgba(7,8,14,0.86) 100%)',
        }}
      />

      <TitleEdgeArcs />

      {/* Gentle twilight embers & glowing dust motes */}
      {!reduceMotion && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-[5]">
          {Array.from({ length: 16 }).map((_, i) => (
            <span
              key={i}
              className="particle-item absolute bottom-[-10px] rounded-full bg-[#ffd985]/55"
              style={{
                left: `${(i * 19) % 100}%`,
                width: `${2 + (i % 3) * 1.4}px`,
                height: `${2 + (i % 3) * 1.4}px`,
                animation: `particleDrift ${12 + (i % 5) * 2.4}s ease-in-out ${(i * 0.55) % 8}s infinite`,
                ['--drift-x' as string]: `${(i % 2 === 0 ? 1 : -1) * 30}px`,
                ['--drift-y' as string]: '-105vh',
                ['--drift-rot' as string]: '90deg',
              }}
            />
          ))}
        </div>
      )}

      <main className="relative z-10 h-full w-full flex flex-col justify-between px-6 sm:px-12 lg:px-16 py-8 sm:py-11">
        <div className="my-auto flex flex-col items-start gap-2.5 sm:gap-3 anim-title-reveal max-w-[300px]">
          <nav aria-label="Main Menu" className="flex flex-col items-start gap-2 sm:gap-3">
            <TitleLink label="New Game" onClick={onNewGame} featured dataStart />
            {hasContinue && <TitleLink label="Continue" onClick={onContinue} />}
            <TitleLink label="Load" onClick={onOpenLoad} />
            <TitleLink label="Configuration" onClick={onOpenSettings} />
            <TitleLink label="Credits" onClick={onOpenCredits} />
          </nav>
        </div>

        <footer className="flex flex-col sm:flex-row items-center sm:items-end justify-between gap-4">
          <div
            className="flex items-center gap-5 text-[15px] sm:text-[17px] font-medium text-[#ede6d8]/92"
            style={{ textShadow: '0 1px 8px rgba(0,0,0,0.96)' }}
          >
            <button
              type="button"
              onClick={onOpenChapters}
              onMouseEnter={() => audioEngine.playSfx('ui_hover')}
              className="hover:text-[#f5c04e] transition-colors cursor-pointer"
            >
              Chapters
            </button>
            <button
              type="button"
              onClick={onOpenJournal}
              onMouseEnter={() => audioEngine.playSfx('ui_hover')}
              className="hover:text-[#f5c04e] transition-colors cursor-pointer"
            >
              Characters
            </button>
          </div>

          <div className="flex flex-col items-center text-center order-first sm:order-none">
            <svg viewBox="0 0 420 82" className="w-[260px] sm:w-[345px] lg:w-[400px] h-auto overflow-visible" role="img" aria-label="UNIVERSAL">
              <defs>
                <linearGradient id="universalGoldText" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#fff7df" />
                  <stop offset="50%" stopColor="#f2b238" />
                  <stop offset="100%" stopColor="#9d6309" />
                </linearGradient>
                <linearGradient id="universalGoldArc" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#c48616" stopOpacity="0" />
                  <stop offset="50%" stopColor="#ffe4aa" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#c48616" stopOpacity="0" />
                </linearGradient>
              </defs>
              <text
                x="210"
                y="50"
                textAnchor="middle"
                fill="url(#universalGoldText)"
                stroke="#140d06"
                strokeWidth="3"
                paintOrder="stroke fill"
                style={{ fontFamily: 'Lora, Georgia, serif', fontSize: '49px', fontWeight: 700, letterSpacing: '0.18em' }}
              >
                UNIVERSAL
              </text>
              <path d="M26 66 Q210 78 394 66" fill="none" stroke="url(#universalGoldArc)" strokeWidth="1.8" />
              <path d="M210 59 L212.5 65.5 L219 68 L212.5 70.5 L210 77 L207.5 70.5 L201 68 L207.5 65.5 Z" fill="#ffdf8a" />
            </svg>
            <p className="font-thought italic text-xs sm:text-sm text-[#f4e8ce]/92 tracking-[0.06em] mt-0.5" style={{ textShadow: '0 1px 8px rgba(0,0,0,0.96)' }}>
              Prologue &amp; Chapters 1–5 · Flight Aether 409
            </p>
          </div>

          <div
            className="flex items-center gap-4 text-[15px] sm:text-[17px] font-medium text-[#ede6d8]/92"
            style={{ textShadow: '0 1px 8px rgba(0,0,0,0.96)' }}
          >
            <button
              type="button"
              onClick={onOpenGallery}
              onMouseEnter={() => audioEngine.playSfx('ui_hover')}
              className="hover:text-[#f5c04e] transition-colors cursor-pointer"
            >
              Gallery <span className="font-mono-num text-xs text-[#f0b438] ml-0.5">{unlockedCgsCount}/{totalCgsCount}</span>
            </button>
          </div>
        </footer>
      </main>
    </div>
  );
};
