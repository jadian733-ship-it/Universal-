import React, { useEffect, useState } from 'react';
import type { InteractionSequenceId } from '../game/types';

interface SequenceConfig {
  title: string;
  accent: string;
  frames: [string, string, string, string, string];
  renderVisual: (step: number, accent: string) => React.ReactNode;
}

const SEQUENCES: Record<InteractionSequenceId, SequenceConfig> = {
  pass_watch: {
    title: 'Silver Wristwatch',
    accent: '#7dd3fc',
    frames: [
      'A silver strap slides across the tray.',
      'Your fingers reach slowly forward.',
      'Cool metal touches your palm.',
      'Cracked glass catches the morning light.',
      'Stopped dead at 11:42 PM.',
    ],
    renderVisual: (step, accent) => (
      <svg viewBox="0 0 360 220" className="w-full h-full">
        <defs>
          <radialGradient id="watchGlow" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor={accent} stopOpacity="0.28" />
            <stop offset="100%" stopColor="#090d19" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="360" height="220" fill="url(#watchGlow)" />
        {/* Watch moving across frames */}
        <g style={{ transform: `translateX(${step * 6 - 12}px)`, transition: 'transform 380ms ease-out' }}>
          <rect x="164" y="28" width="32" height="164" rx="8" fill="#64748b" />
          <circle cx="180" cy="110" r="46" fill="#0f172a" stroke="#cbd5e1" strokeWidth="6" />
          <circle cx="180" cy="110" r="38" fill="#1e293b" />
          {/* Clock hands stopped at 11:42 */}
          <line x1="180" y1="110" x2="167" y2="83" stroke="#f8fafc" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="180" y1="110" x2="148" y2="124" stroke="#7dd3fc" strokeWidth="2.4" strokeLinecap="round" />
          {step >= 2 && (
            <g stroke="#e0f2fe" strokeWidth="1.6" opacity={0.45 + step * 0.14}>
              <path d="M180 110 L198 92 L212 96" fill="none" />
              <path d="M180 110 L166 134 L152 138" fill="none" />
              <path d="M180 110 L196 128" fill="none" />
            </g>
          )}
        </g>
      </svg>
    ),
  },
  handhold: {
    title: 'Closer',
    accent: '#34d399',
    frames: [
      'A quiet breath between you.',
      'Fingers hesitate an inch apart.',
      'Her knuckles brush yours gently.',
      'Hands lock softly together.',
      'Neither of you lets go.',
    ],
    renderVisual: (step, accent) => {
      const gap = Math.max(0, 38 - step * 11);
      return (
        <svg viewBox="0 0 360 220" className="w-full h-full">
          <defs>
            <radialGradient id="handGlow" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor={accent} stopOpacity={0.14 + step * 0.08} />
              <stop offset="100%" stopColor="#090d19" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="360" height="220" fill="url(#handGlow)" />
          <g style={{ transform: `translateX(${-gap}px)`, transition: 'transform 380ms ease-out' }}>
            <path d="M32 136 Q96 124 156 106 Q178 99 186 112 Q188 124 168 132 L80 162 Z" fill="#f6dccd" />
          </g>
          <g style={{ transform: `translateX(${gap}px)`, transition: 'transform 380ms ease-out' }}>
            <path d="M328 136 Q264 124 204 106 Q182 99 174 112 Q172 124 192 132 L280 162 Z" fill="#fde9dc" />
          </g>
          {step >= 3 && (
            <circle cx="180" cy="116" r={16 + step * 4} fill={accent} opacity="0.24" />
          )}
        </svg>
      );
    },
  },
  hug: {
    title: 'Hold On',
    accent: '#fb8a73',
    frames: [
      'The noise in the room drops away.',
      'A step forward without thinking.',
      'Arms wrap warmly around shoulders.',
      'Steady heartbeat, slow exhale.',
      'A quiet smile against your collar.',
    ],
    renderVisual: (step, accent) => {
      const pull = Math.max(0, 34 - step * 10);
      return (
        <svg viewBox="0 0 360 220" className="w-full h-full">
          <defs>
            <radialGradient id="hugGlow" cx="50%" cy="50%" r="58%">
              <stop offset="0%" stopColor={accent} stopOpacity={0.18 + step * 0.08} />
              <stop offset="100%" stopColor="#090d19" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="360" height="220" fill="url(#hugGlow)" />
          <circle cx={158 - pull} cy="86" r="28" fill="#334155" style={{ transition: 'all 380ms ease-out' }} />
          <path d={`M${110 - pull} 200 C${110 - pull} 138, ${140 - pull} 118, ${168 - pull} 118 C${192 - pull} 118, ${204 - pull} 142, ${204 - pull} 200 Z`} fill="#1e293b" style={{ transition: 'all 380ms ease-out' }} />
          <circle cx={202 + pull} cy="92" r="25" fill="#5d3428" style={{ transition: 'all 380ms ease-out' }} />
          <path d={`M${156 + pull} 200 C${156 + pull} 144, ${182 + pull} 124, ${206 + pull} 124 C${230 + pull} 124, ${248 + pull} 146, ${248 + pull} 200 Z`} fill="#e7f0ea" style={{ transition: 'all 380ms ease-out' }} />
        </svg>
      );
    },
  },
  shoulder_touch: {
    title: 'Reassurance',
    accent: '#a78bfa',
    frames: [
      'She pauses before stepping back.',
      'A gentle glance over the shoulder.',
      'A warm hand rests lightly.',
      'Tension softens all at once.',
      'Quiet understanding passes between you.',
    ],
    renderVisual: (step, accent) => (
      <svg viewBox="0 0 360 220" className="w-full h-full">
        <circle cx="180" cy="110" r={45 + step * 10} fill={accent} opacity="0.16" />
        <path d="M110 205 C115 130, 148 106, 182 106 C216 106, 248 130, 254 205 Z" fill="#2c354c" />
        <path d={`M${70 + step * 18} 96 Q${122 + step * 12} 96 ${146 + step * 10} 118`} stroke="#f7dfd0" strokeWidth="22" strokeLinecap="round" fill="none" style={{ transition: 'all 380ms ease-out' }} />
      </svg>
    ),
  },
  open_door: {
    title: 'Threshold',
    accent: '#fbbf24',
    frames: [
      'Hand rests on the cold brass latch.',
      'The bolt clicks back softly.',
      'Hinges exhale as light spills inside.',
      'Shadows stretch across the floor.',
      'Someone is waiting on the other side.',
    ],
    renderVisual: (step, accent) => (
      <svg viewBox="0 0 360 220" className="w-full h-full">
        <rect x="120" y="24" width="120" height="172" rx="4" fill={accent} opacity={0.14 + step * 0.14} />
        <path
          d={`M120 24 L${240 - step * 18} ${24 + step * 4} L${240 - step * 18} ${196 - step * 4} L120 196 Z`}
          fill="#1e293b"
          stroke="#475569"
          strokeWidth="3"
          style={{ transition: 'all 380ms ease-out' }}
        />
        <circle cx={216 - step * 16} cy="114" r="5" fill="#fbbf24" />
      </svg>
    ),
  },
  photo_inspect: {
    title: 'Closer Look',
    accent: '#d8e0eb',
    frames: [
      'Pulled gently from the coat lining.',
      'Paper creases under bright light.',
      'Ink marks catch your eye at the edge.',
      'Row 14C sits beside a blank space.',
      'Someone scratched a warning in blue.',
    ],
    renderVisual: (step, accent) => (
      <svg viewBox="0 0 360 220" className="w-full h-full">
        <g style={{ transform: `scale(${0.92 + step * 0.045})`, transformOrigin: 'center', transition: 'transform 380ms ease-out' }}>
          <rect x="86" y="48" width="188" height="124" rx="8" fill="#f8fafc" stroke={accent} strokeWidth="3" />
          <line x1="108" y1="84" x2="210" y2="84" stroke="#334155" strokeWidth="4" />
          <text x="108" y="122" fill="#0f172a" fontSize="22" fontWeight="700" fontFamily="Outfit, sans-serif">
            SEAT 14C
          </text>
          <text x="108" y="148" fill="#2563eb" fontSize="13" fontStyle="italic" fontFamily="Lora, serif">
            14D — CHECK MERIDIAN LOG
          </text>
        </g>
      </svg>
    ),
  },
  forehead_kiss: {
    title: 'Quiet Promise',
    accent: '#34d399',
    frames: [
      'Both of you stop talking at once.',
      'Her shoulders drop, trusting the moment.',
      'You lean in slow enough for her to smile.',
      'A gentle kiss brushes her forehead.',
      'She blinks up, cheeks burning crimson.',
    ],
    renderVisual: (step, accent) => (
      <svg viewBox="0 0 360 220" className="w-full h-full">
        <circle cx="180" cy="108" r={42 + step * 14} fill={accent} opacity={0.14 + step * 0.06} />
        <circle cx={154 + step * 4} cy="100" r="26" fill="#2b2738" style={{ transition: 'all 380ms ease-out' }} />
        <circle cx={202 - step * 4} cy="112" r="25" fill="#5d3428" style={{ transition: 'all 380ms ease-out' }} />
        {step >= 3 && (
          <path d="M174 80 C174 72, 186 72, 186 80 C186 86, 180 91, 180 91 C180 91, 174 86, 174 80 Z" fill="#fb8a73" opacity="0.88" />
        )}
      </svg>
    ),
  },
  cheek_kiss: {
    title: 'A Little Too Close',
    accent: '#fbbf24',
    frames: [
      'She tilts her head, daring you.',
      'Heart beats way louder than the room.',
      'You lean in fast before losing nerve.',
      'Soft warmth lands right on her cheek.',
      'Instant silence. Bright blush. Tiny grin.',
    ],
    renderVisual: (step, accent) => (
      <svg viewBox="0 0 360 220" className="w-full h-full">
        <circle cx="180" cy="108" r={40 + step * 13} fill={accent} opacity={0.16 + step * 0.05} />
        <circle cx={156 + step * 5} cy="104" r="25" fill="#2c2438" style={{ transition: 'all 380ms ease-out' }} />
        <circle cx={204 - step * 5} cy="106" r="26" fill="#d49a4c" style={{ transition: 'all 380ms ease-out' }} />
        {step >= 3 && (
          <path d="M174 76 C174 68, 186 68, 186 76 C186 82, 180 87, 180 87 C180 87, 174 82, 174 76 Z" fill="#fb7185" opacity="0.92" />
        )}
      </svg>
    ),
  },
  reach_object: {
    title: 'Hidden Keyfob',
    accent: '#7dd3fc',
    frames: [
      'Something glints inside the coat lining.',
      'You reach into the zipped seam.',
      'Fingers close around cold steel.',
      'A micro-drive slides into view.',
      'Engraved cleanly: M.A.R.C.',
    ],
    renderVisual: (step, accent) => (
      <svg viewBox="0 0 360 220" className="w-full h-full">
        <circle cx="180" cy="110" r={30 + step * 12} fill={accent} opacity="0.2" />
        <rect
          x="130"
          y={114 - step * 6}
          width="100"
          height="36"
          rx="8"
          fill="#334155"
          stroke={accent}
          strokeWidth="2.5"
          style={{ transition: 'all 380ms ease-out' }}
        />
        <text x="150" y={138 - step * 6} fill="#e0f2fe" fontSize="16" fontWeight="700" fontFamily="Outfit, sans-serif">
          M.A.R.C.
        </text>
      </svg>
    ),
  },
  phone_check: {
    title: 'New Message',
    accent: '#7dd3fc',
    frames: [
      'Your pocket buzzes twice.',
      'The screen lights the dark room.',
      'Lock screen shows one unread thread.',
      'Thumb swipes upward.',
      'Unknown sender, local number.',
    ],
    renderVisual: (step, accent) => (
      <svg viewBox="0 0 360 220" className="w-full h-full">
        <rect x="136" y="34" width="88" height="152" rx="14" fill="#0f172a" stroke="#64748b" strokeWidth="3" />
        <rect x="148" y="64" width="64" height={20 + step * 8} rx="8" fill={accent} opacity="0.32" style={{ transition: 'all 350ms ease-out' }} />
      </svg>
    ),
  },
};

interface InteractionOverlayProps {
  sequenceId: InteractionSequenceId;
  onComplete: () => void;
  reduceMotion?: boolean;
}

export const InteractionOverlay: React.FC<InteractionOverlayProps> = ({
  sequenceId,
  onComplete,
  reduceMotion = false,
}) => {
  const [step, setStep] = useState(0);
  const config = SEQUENCES[sequenceId];

  useEffect(() => {
    if (!config) return;
    if (reduceMotion) {
      setStep(4);
      const t = window.setTimeout(onComplete, 700);
      return () => window.clearTimeout(t);
    }
    const timers = [
      window.setTimeout(() => setStep(1), 420),
      window.setTimeout(() => setStep(2), 860),
      window.setTimeout(() => setStep(3), 1320),
      window.setTimeout(() => setStep(4), 1780),
      window.setTimeout(() => onComplete(), 2550),
    ];
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [sequenceId, config, onComplete, reduceMotion]);

  if (!config) return null;

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#050914]/72 p-4"
      onClick={onComplete}
      role="status"
      aria-live="polite"
    >
      <div className="w-full max-w-md rounded-2xl bg-[#0d1426]/95 border border-slate-200/18 shadow-2xl overflow-hidden anim-fade-up">
        <div className="h-52 w-full bg-[#070c18] relative">
          {config.renderVisual(step, config.accent)}
        </div>
        <div className="px-6 py-4 text-center">
          <p className="font-display text-xs tracking-[0.2em] uppercase" style={{ color: config.accent }}>
            {config.title}
          </p>
          <p className="font-thought italic text-sm sm:text-base text-slate-100 mt-1.5 min-h-[1.5rem]">
            {config.frames[step]}
          </p>
          <div className="flex items-center justify-center gap-1.5 mt-3">
            {[0, 1, 2, 3, 4].map((idx) => (
              <span
                key={idx}
                className="h-1 rounded-full transition-all duration-300"
                style={{
                  width: idx === step ? '22px' : '8px',
                  backgroundColor: idx <= step ? config.accent : 'rgba(148,163,184,0.28)',
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
