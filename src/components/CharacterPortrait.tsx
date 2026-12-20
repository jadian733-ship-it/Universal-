import React from 'react';
import type { CharacterId, Expression, Outfit, PoseAction } from '../game/types';

import oliviaSprite from '../assets/images/sprites/olivia.png';
import chloeSprite from '../assets/images/sprites/chloe.png';
import madisonSprite from '../assets/images/sprites/madison.png';
import sophieSprite from '../assets/images/sprites/sophie.png';
import ameliaSprite from '../assets/images/sprites/amelia.png';
import ethanSprite from '../assets/images/sprites/ethan.png';
import danielSprite from '../assets/images/sprites/daniel.png';
import elenaSprite from '../assets/images/sprites/elena.png';

interface PortraitProps {
  id: Exclude<CharacterId, 'narrator' | 'doctor'>;
  expression: Expression;
  outfit?: Outfit;
  pose?: PoseAction;
  isActive?: boolean;
  bounce?: boolean;
  className?: string;
}

const SPRITE_MAP: Record<Exclude<CharacterId, 'narrator' | 'doctor'>, string> = {
  protagonist: ethanSprite,
  olivia: oliviaSprite,
  chloe: chloeSprite,
  madison: madisonSprite,
  sophie: sophieSprite,
  amelia: ameliaSprite,
  ethan: ethanSprite,
  daniel: danielSprite,
  elena: elenaSprite,
};

/**
 * Renders crisp transparent hand-inked anime character sprites with subtle,
 * cohesive emotion accents (blush, sweat drop, anger mark, mood grading) and
 * smooth pose transitions. Always rendered at opacity: 1 so characters stay solid.
 */
export const CharacterPortrait: React.FC<PortraitProps> = ({
  id,
  expression,
  pose = 'idle',
  isActive = true,
  bounce = false,
  className = '',
}) => {
  const src = SPRITE_MAP[id] ?? oliviaSprite;

  const isBlushing =
    expression === 'blushing' ||
    expression === 'flustered' ||
    expression === 'shy' ||
    expression === 'embarrassed';

  const hasSweatDrop =
    expression === 'nervous' ||
    expression === 'worried' ||
    expression === 'flustered' ||
    expression === 'confused';

  const hasAngerMark = expression === 'angry' || expression === 'jealous';
  const isSad = expression === 'sad' || expression === 'crying';
  const isCrying = expression === 'crying';
  const isWarm = expression === 'happy' || expression === 'smiling' || expression === 'laughing';

  const moodFilter = !isActive
    ? 'brightness(0.76) saturate(0.84)'
    : isSad
    ? 'brightness(0.92) saturate(0.84) contrast(1.03)'
    : expression === 'serious'
    ? 'brightness(0.96) contrast(1.05)'
    : 'brightness(1) saturate(1.03)';

  const poseTransform =
    pose === 'lean_in'
      ? 'scale(1.08) translateY(-10px)'
      : pose === 'step_back'
      ? 'scale(0.95) translateY(8px)'
      : pose === 'tilt'
      ? 'rotate(1.8deg)'
      : pose === 'nod'
      ? 'translateY(6px)'
      : isActive
      ? 'scale(1.02)'
      : 'scale(0.97)';

  const animClass =
    pose === 'shake_nervous' ? 'anim-char-nervous' : bounce ? 'anim-char-bounce' : '';

  return (
    <div
      className={`relative w-full h-full flex items-end justify-center select-none pointer-events-none ${animClass} ${className}`}
      style={{
        opacity: 1,
        transform: poseTransform,
        transformOrigin: 'bottom center',
        transition: 'transform 340ms cubic-bezier(0.22, 1, 0.36, 1), filter 280ms ease-out',
        filter: moodFilter,
      }}
      role="img"
      aria-label={`${id} character (${expression})`}
    >
      <div
        className={`relative h-full max-w-full flex items-end justify-center ${
          isActive && pose !== 'shake_nervous' ? 'anim-char-breath' : ''
        }`}
        style={{ transformOrigin: 'bottom center' }}
      >
        <img
          src={src}
          alt={`${id}`}
          draggable={false}
          className="h-full w-auto max-w-none object-contain object-bottom"
        />

        {/* Subtle cohesive anime emotion overlays positioned cleanly over the portrait face region */}
        {isBlushing && (
          <div
            className="absolute inset-x-0 pointer-events-none"
            style={{ top: '26.5%', height: '6.5%' }}
            aria-hidden="true"
          >
            <div
              className="w-[42%] h-full mx-auto"
              style={{
                background:
                  'radial-gradient(ellipse at 18% 55%, rgba(255,105,135,0.42) 0%, transparent 46%), radial-gradient(ellipse at 82% 55%, rgba(255,105,135,0.42) 0%, transparent 46%)',
              }}
            />
          </div>
        )}

        {hasSweatDrop && (
          <svg
            viewBox="0 0 24 32"
            className="absolute w-5 h-6 sm:w-6 sm:h-7 pointer-events-none"
            style={{ top: '12%', right: '26%' }}
            aria-hidden="true"
          >
            <path
              d="M12 2 C12 2 4 14 4 20 C4 25 7.6 29 12 29 C16.4 29 20 25 20 20 C20 14 12 2 12 2 Z"
              fill="#93c5fd"
              fillOpacity="0.9"
              stroke="#1e3a5f"
              strokeWidth="1.6"
            />
            <ellipse cx="9.5" cy="18" rx="1.8" ry="3.2" fill="#e0f2fe" fillOpacity="0.9" />
          </svg>
        )}

        {hasAngerMark && (
          <svg
            viewBox="0 0 28 28"
            className="absolute w-5 h-5 sm:w-6 sm:h-6 pointer-events-none"
            style={{ top: '11%', right: '28%' }}
            aria-hidden="true"
          >
            <g stroke={expression === 'jealous' ? '#c084fc' : '#f43f5e'} strokeWidth="2.8" fill="none" strokeLinecap="round">
              <path d="M4 10 Q11 11 10 4" />
              <path d="M24 10 Q17 11 18 4" />
              <path d="M4 18 Q11 17 10 24" />
              <path d="M24 18 Q17 17 18 24" />
            </g>
          </svg>
        )}

        {isCrying && (
          <svg
            viewBox="0 0 80 40"
            className="absolute w-[38%] pointer-events-none"
            style={{ top: '23%', left: '31%' }}
            aria-hidden="true"
          >
            <path d="M18 4 Q14 18 16 34" stroke="#bae6fd" strokeWidth="3.2" fill="none" strokeLinecap="round" opacity="0.88" />
            <path d="M62 4 Q66 18 64 34" stroke="#bae6fd" strokeWidth="3.2" fill="none" strokeLinecap="round" opacity="0.88" />
          </svg>
        )}

        {isWarm && isActive && (
          <svg
            viewBox="0 0 40 40"
            className="absolute w-6 h-6 sm:w-7 sm:h-7 pointer-events-none opacity-80"
            style={{ top: '7%', left: '19%' }}
            aria-hidden="true"
          >
            <path
              d="M20 4 L22.5 16.5 L35 19 L22.5 21.5 L20 34 L17.5 21.5 L5 19 L17.5 16.5 Z"
              fill="#fef08a"
            />
          </svg>
        )}
      </div>
    </div>
  );
};
