import React from 'react';
import { BACKGROUNDS } from '../game/assets';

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
  const bg = BACKGROUNDS.title_rooftop;

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#070b18] select-none">
      {/* Full-bleed illustrated key-art backdrop */}
      <img
        src={bg.src}
        alt="Harbor twilight rooftop overlooking coastal town"
        referrerPolicy="no-referrer"
        className={`absolute inset-0 w-full h-full object-cover object-right ${
          reduceMotion ? '' : 'anim-ken-burns'
        }`}
        style={{ filter: bg.filter }}
      />

      {/* Calm left negative space scrim for crisp typography */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: bg.overlayGradient }}
      />

      {/* Delicate floating light motes */}
      {!reduceMotion && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {Array.from({ length: 18 }).map((_, i) => (
            <span
              key={i}
              className="particle-item absolute bottom-[-10px] rounded-full bg-amber-100/45"
              style={{
                left: `${(i * 19) % 100}%`,
                width: `${2 + (i % 3) * 1.5}px`,
                height: `${2 + (i % 3) * 1.5}px`,
                animation: `particleDrift ${12 + (i % 5) * 2.5}s ease-in-out ${(i * 0.6) % 8}s infinite`,
                ['--drift-x' as string]: `${(i % 2 === 0 ? 1 : -1) * 32}px`,
                ['--drift-y' as string]: '-105vh',
                ['--drift-rot' as string]: '90deg',
              }}
            />
          ))}
        </div>
      )}

      {/* Left-third Title Lockup & Menu */}
      <main className="relative z-10 h-full w-full flex flex-col justify-between px-6 sm:px-12 lg:px-16 py-10 sm:py-14">
        <div className="max-w-lg my-auto anim-title-reveal">
          {/* Custom inline SVG orbital arc emblem + display lockup */}
          <div className="mb-3">
            <svg
              viewBox="0 0 370 96"
              className="w-[270px] sm:w-[340px] lg:w-[390px] h-auto overflow-visible"
              role="img"
              aria-label="UNIVERSAL"
            >
              <defs>
                <linearGradient id="universalArc" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.2" />
                  <stop offset="50%" stopColor="#e0f2fe" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.9" />
                </linearGradient>
              </defs>
              <text
                x="4"
                y="54"
                fill="#f8fafc"
                style={{
                  fontFamily: 'Outfit, system-ui, sans-serif',
                  fontSize: '50px',
                  fontWeight: 700,
                  letterSpacing: '0.2em',
                }}
              >
                UNIVERSAL
              </text>
              <path
                d="M4 70 Q180 86 360 66"
                fill="none"
                stroke="url(#universalArc)"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="356" cy="66.5" r="3" fill="#fde68a" />
            </svg>
            <p className="text-sm sm:text-[15px] text-slate-300/90 tracking-wide pl-1">
              Prologue &amp; Chapters 1–5 · Flight Aether 409
            </p>
          </div>

          {/* Primary & secondary menu actions */}
          <nav
            aria-label="Main Menu"
            className="mt-8 sm:mt-10 flex flex-col items-start gap-2 max-w-xs"
          >
            <button
              type="button"
              data-start="true"
              onClick={onNewGame}
              className="w-full text-left px-6 py-3.5 rounded-lg bg-[#f8fafc] text-[#090d19] font-semibold text-base tracking-wide hover:bg-sky-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 transition-all duration-150 cursor-pointer shadow-lg shadow-slate-950/50"
            >
              New Game
            </button>

            {hasContinue && (
              <button
                type="button"
                onClick={onContinue}
                className="w-full text-left px-6 py-2.5 rounded-lg bg-slate-900/75 border border-slate-300/20 text-slate-50 font-medium text-sm tracking-wide hover:bg-slate-800/90 hover:border-sky-300/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 transition-colors duration-150 cursor-pointer"
              >
                Continue
              </button>
            )}

            <div className="mt-3 grid grid-cols-2 gap-x-8 gap-y-1.5 pl-1 w-full text-[15px]">
              <button
                type="button"
                onClick={onOpenLoad}
                className="text-left py-1.5 text-slate-200/90 hover:text-sky-300 focus-visible:outline-none focus-visible:underline transition-colors whitespace-nowrap cursor-pointer"
              >
                Load Game
              </button>
              <button
                type="button"
                onClick={onOpenChapters}
                className="text-left py-1.5 text-slate-200/90 hover:text-sky-300 focus-visible:outline-none focus-visible:underline transition-colors whitespace-nowrap cursor-pointer"
              >
                Chapters
              </button>
              <button
                type="button"
                onClick={onOpenGallery}
                className="text-left py-1.5 text-slate-200/90 hover:text-sky-300 focus-visible:outline-none focus-visible:underline transition-colors whitespace-nowrap cursor-pointer"
              >
                Gallery <span className="text-xs text-slate-400 font-mono-num ml-1">{unlockedCgsCount}/{totalCgsCount}</span>
              </button>
              <button
                type="button"
                onClick={onOpenJournal}
                className="text-left py-1.5 text-slate-200/90 hover:text-sky-300 focus-visible:outline-none focus-visible:underline transition-colors whitespace-nowrap cursor-pointer"
              >
                Journal
              </button>
              <button
                type="button"
                onClick={onOpenSettings}
                className="text-left py-1.5 text-slate-200/90 hover:text-sky-300 focus-visible:outline-none focus-visible:underline transition-colors whitespace-nowrap cursor-pointer"
              >
                Settings
              </button>
              <button
                type="button"
                onClick={onOpenCredits}
                className="text-left py-1.5 text-slate-200/90 hover:text-sky-300 focus-visible:outline-none focus-visible:underline transition-colors whitespace-nowrap cursor-pointer"
              >
                Credits
              </button>
            </div>
          </nav>
        </div>

        {/* Quiet bottom hint line */}
        <footer className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300/75">
          <span>Enter or Click to Advance · Space Skip Line · Esc Menu</span>
          <span>Original Web Edition · Progress Saved Locally</span>
        </footer>
      </main>
    </div>
  );
};
