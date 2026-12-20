import React, { useState } from 'react';
import {
  BookOpen,
  EyeOff,
  FastForward,
  History,
  Menu,
  Play,
  Save,
  Smartphone,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { ChoiceOption, StoryNode } from '../game/types';
import { CHARACTERS } from '../game/characters';
import { DEFAULT_PLAYER_NAME, interpolateText, resolveDelivery, sanitizePlayerName } from '../game/engine';

interface DialogueBoxProps {
  node: StoryNode;
  playerName: string;
  displayedText: string;
  isTyping: boolean;
  choices: ChoiceOption[];
  autoPlay: boolean;
  skipMode: boolean;
  isMuted: boolean;
  unreadCount: number;
  hasHotspots: boolean;
  onAdvance: () => void;
  onChoose: (choice: ChoiceOption) => void;
  onSubmitName: (name: string) => void;
  onToggleAuto: () => void;
  onToggleSkip: () => void;
  onToggleMute: () => void;
  onOpenLog: () => void;
  onOpenPhone: () => void;
  onOpenSave: () => void;
  onOpenJournal: () => void;
  onHideUi: () => void;
  onOpenMenu: () => void;
}

/** Delicate SVG ornamental corner flourish for the classic upgraded Ren'Py textbox */
const CornerFiligree: React.FC<{ className?: string; color?: string }> = ({
  className = '',
  color = 'rgba(232,216,184,0.68)',
}) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    className={`w-6 h-6 sm:w-7 sm:h-7 pointer-events-none ${className}`}
    aria-hidden="true"
  >
    <path d="M2 34 L2 10 Q2 2 10 2 L34 2" stroke={color} strokeWidth="1.25" />
    <path d="M6 28 L6 12 Q6 6 12 6 L28 6" stroke={color} strokeWidth="0.8" strokeOpacity="0.6" />
    <path d="M9 9 L12 6 L15 9 L12 12 Z" fill={color} fillOpacity="0.85" />
  </svg>
);

export const DialogueBox: React.FC<DialogueBoxProps> = ({
  node,
  playerName,
  displayedText,
  isTyping,
  choices,
  autoPlay,
  skipMode,
  isMuted,
  unreadCount,
  hasHotspots,
  onAdvance,
  onChoose,
  onSubmitName,
  onToggleAuto,
  onToggleSkip,
  onToggleMute,
  onOpenLog,
  onOpenPhone,
  onOpenSave,
  onOpenJournal,
  onHideUi,
  onOpenMenu,
}) => {
  const [nameInput, setNameInput] = useState(playerName === DEFAULT_PLAYER_NAME ? '' : playerName);
  const profile = CHARACTERS[node.speaker] ?? CHARACTERS.narrator;
  const delivery = resolveDelivery(node);

  // Classic Ren'Py Namebox sits cleanly on the upper-left seam, hidden for thoughts/narration
  const showSpeakerPlate =
    delivery !== 'thought' &&
    delivery !== 'narration' &&
    delivery !== 'phone' &&
    node.speaker !== 'narrator';

  const speakerDisplay =
    node.speaker === 'protagonist'
      ? sanitizePlayerName(playerName)
      : (node.speakerLabel
          ? node.speakerLabel
              .toLowerCase()
              .replace(/\b\w/g, (c) => c.toUpperCase())
          : profile.name.split(' ')[0]);

  const showChoices = !isTyping && choices.length > 0 && !node.promptName;
  const showNamePrompt = !isTyping && Boolean(node.promptName);
  const showPhoneCard = Boolean(node.phoneThread && node.phoneThread.length > 0);

  const textStyleClass =
    delivery === 'thought'
      ? 'font-thought italic text-[#c9d6e8] text-[15.5px] sm:text-[18px] leading-[1.65]'
      : delivery === 'whisper'
      ? 'italic font-light text-slate-200/90 text-[14.5px] sm:text-[16.5px] tracking-[0.02em] leading-[1.6]'
      : delivery === 'shout'
      ? 'font-bold text-white text-[17.5px] sm:text-[21px] tracking-[0.015em] leading-[1.45]'
      : delivery === 'distant'
      ? 'italic text-slate-300/74 text-[14.5px] sm:text-[16.5px] leading-[1.6]'
      : delivery === 'flashback'
      ? 'font-thought italic text-[#f2e2c4] text-[15.5px] sm:text-[18px] leading-[1.65]'
      : delivery === 'narration'
      ? 'text-[#edf1f7] text-[15.5px] sm:text-[17.5px] leading-[1.62]'
      : 'text-[#fafbfd] text-[15.5px] sm:text-[18px] leading-[1.62]';

  const accentBorder =
    delivery === 'thought'
      ? 'rgba(186,204,228,0.45)'
      : delivery === 'flashback'
      ? 'rgba(232,208,162,0.58)'
      : showSpeakerPlate
      ? profile.signatureColor
      : 'rgba(232,216,184,0.52)';

  const handleNameForm = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitName(sanitizePlayerName(nameInput));
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 pointer-events-none flex flex-col items-center px-2.5 sm:px-6 pb-2 sm:pb-3.5">
      {/* Inline Phone Message Thread */}
      {showPhoneCard && node.phoneThread && (
        <div
          className="pointer-events-auto w-full max-w-md mb-3 rounded-xl bg-[#0e1526]/95 border border-[#e8d8b8]/35 shadow-2xl overflow-hidden anim-fade-up"
          aria-label="Phone messages"
        >
          <div className="px-4 py-2 bg-[#090e1c] border-b border-[#e8d8b8]/20 flex items-center justify-between text-xs text-slate-300">
            <span className="font-semibold text-[#f3ead8]">Messages</span>
            <span>Just now</span>
          </div>
          <div className="p-3.5 space-y-2.5 max-h-56 overflow-y-auto">
            {node.phoneThread.map((msg, i) => {
              const sender = CHARACTERS[msg.sender] ?? CHARACTERS.ethan;
              return (
                <div key={i} className={`flex flex-col ${msg.isPlayer ? 'items-end' : 'items-start'}`}>
                  {!msg.isPlayer && (
                    <span className="text-[11px] font-semibold mb-0.5 ml-1" style={{ color: sender.signatureColor }}>
                      {sender.name}
                    </span>
                  )}
                  <div
                    className={`max-w-[84%] px-3.5 py-2 rounded-2xl text-xs sm:text-sm leading-snug ${
                      msg.isPlayer
                        ? 'bg-sky-500/20 border border-sky-200/35 text-white rounded-br-sm'
                        : 'bg-slate-800/88 border border-slate-200/12 text-slate-100 rounded-bl-sm'
                    }`}
                  >
                    {interpolateText(msg.text, playerName)}
                  </div>
                  <span className="text-[10px] text-slate-500 mt-0.5 mx-1">{msg.time}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Classic Ren'Py Choice Bars (decorated horizontal bands; 2-column grid for 3+ options so faces stay clear) */}
      {showChoices && (
        <div
          className={`pointer-events-auto w-full ${
            choices.length >= 3 ? 'max-w-[840px] grid grid-cols-1 sm:grid-cols-2' : 'max-w-[660px] flex flex-col'
          } gap-2.5 mb-2.5 anim-fade-up`}
          role="group"
          aria-label="Story Choices"
        >
          {choices.map((choice) => (
            <button
              key={choice.id}
              type="button"
              onClick={() => onChoose(choice)}
              className="group relative w-full text-center px-7 py-2.5 transition-all duration-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#f0dec0] cursor-pointer"
              style={{
                background:
                  'linear-gradient(90deg, rgba(13,18,32,0.78) 0%, rgba(19,27,46,0.93) 14%, rgba(19,27,46,0.93) 86%, rgba(13,18,32,0.78) 100%)',
                borderTop: '1px solid rgba(232,216,184,0.48)',
                borderBottom: '1px solid rgba(232,216,184,0.48)',
                boxShadow: '0 8px 24px rgba(0,0,0,0.48)',
              }}
            >
              {/* Subtle hover wash */}
              <span
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 0%, rgba(232,216,184,0.12) 50%, transparent 100%)',
                }}
              />
              {/* Left & right classic VN diamonds */}
              <span
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[9px] text-[#e8d8b8]/70 group-hover:text-white transition-colors"
                aria-hidden="true"
              >
                ◆
              </span>
              <span className="relative text-[13.5px] sm:text-[15px] font-medium text-[#f7f4ec] group-hover:text-white leading-snug">
                {choice.label}
              </span>
              <span
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[9px] text-[#e8d8b8]/70 group-hover:text-white transition-colors"
                aria-hidden="true"
              >
                ◆
              </span>
            </button>
          ))}
        </div>
      )}

      {/* Natural In-Story Name Entry Prompt */}
      {showNamePrompt && (
        <form
          onSubmit={handleNameForm}
          className="pointer-events-auto w-full max-w-md mb-3 p-5 bg-[#0e1526]/95 border border-[#e8d8b8]/45 shadow-2xl anim-fade-up"
        >
          <label htmlFor="player-name-input" className="block font-thought text-base font-semibold text-[#f5efe2] mb-1">
            Enter your name
          </label>
          <p className="text-xs text-slate-300/80 mb-3">
            Used naturally throughout dialogue. Leave blank to stay {DEFAULT_PLAYER_NAME}.
          </p>
          <div className="flex items-center gap-2.5">
            <input
              id="player-name-input"
              type="text"
              autoFocus
              maxLength={22}
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder={DEFAULT_PLAYER_NAME}
              className="flex-1 min-w-0 px-3.5 py-2 bg-slate-950/85 border border-[#e8d8b8]/35 text-slate-100 placeholder:text-slate-500 text-sm focus:outline-none focus:border-[#f0dec0]"
            />
            <button
              type="submit"
              className="px-5 py-2 bg-[#f3ead8] text-[#111827] font-semibold text-sm hover:bg-white transition-colors shrink-0 cursor-pointer"
            >
              Confirm
            </button>
          </div>
        </form>
      )}

      {/* Classic Upgraded Ren'Py Dialogue Window with Ornamental Filigree Decor */}
      <div className="pointer-events-auto w-full max-w-[1120px] relative">
        {/* Classic Integrated Namebox perched on top-left seam */}
        <div className="h-[34px] sm:h-[38px] flex items-end pl-3 sm:pl-8 relative z-10">
          {showSpeakerPlate && (
            <div
              key={`${node.speaker}-${speakerDisplay}`}
              className="anim-speaker-in relative px-5 sm:px-7 py-1.5 flex items-center gap-2.5"
              style={{
                background:
                  'linear-gradient(180deg, rgba(20,28,46,0.96) 0%, rgba(14,20,34,0.96) 100%)',
                borderTop: `2px solid ${profile.signatureColor}`,
                borderLeft: '1px solid rgba(232,216,184,0.42)',
                borderRight: '1px solid rgba(232,216,184,0.42)',
                clipPath: 'polygon(0 0, calc(100% - 14px) 0, 100% 100%, 0 100%)',
                paddingRight: '2rem',
                boxShadow: '0 -4px 16px rgba(0,0,0,0.28)',
              }}
            >
              <span
                className="text-[9px] leading-none opacity-85"
                style={{ color: profile.signatureColor }}
                aria-hidden="true"
              >
                ◆
              </span>
              <span
                className="font-thought font-semibold text-[15px] sm:text-[17.5px] tracking-[0.06em]"
                style={{
                  color: profile.signatureColor,
                  textShadow: '0 1px 4px rgba(0,0,0,0.75)',
                }}
              >
                {speakerDisplay}
              </span>
            </div>
          )}
        </div>

        {/* Main Decorated Translucent Ren'Py Textbox */}
        <div
          className="relative w-full overflow-hidden shadow-[0_14px_48px_rgba(0,0,0,0.68)]"
          style={{
            background:
              'linear-gradient(180deg, rgba(16,22,36,0.85) 0%, rgba(11,15,26,0.93) 100%)',
            borderTop: `1px solid ${accentBorder}`,
            borderBottom: '1px solid rgba(232,216,184,0.36)',
            borderLeft: '1px solid rgba(232,216,184,0.24)',
            borderRight: '1px solid rgba(232,216,184,0.24)',
          }}
        >
          {/* Subtle inner hairline frame */}
          <div
            className="pointer-events-none absolute inset-[5px] border border-[#e8d8b8]/22"
            aria-hidden="true"
          />

          {/* Subtle paper/linen micro-dot texture */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage: 'radial-gradient(#f8f3e8 0.75px, transparent 0.75px)',
              backgroundSize: '12px 12px',
            }}
            aria-hidden="true"
          />

          {/* Ornamental Corner Filigree */}
          <CornerFiligree className="absolute top-1 left-1" />
          <CornerFiligree className="absolute top-1 right-1 -scale-x-100" />
          <CornerFiligree className="absolute bottom-1 left-1 -scale-y-100 opacity-55" />
          <CornerFiligree className="absolute bottom-1 right-1 -scale-x-100 -scale-y-100 opacity-55" />

          {/* Subtle top-center floral/diamond crest ornament */}
          <div
            className="pointer-events-none absolute top-[1px] left-1/2 -translate-x-1/2 flex items-center gap-1.5 text-[8px] text-[#e8d8b8]/60"
            aria-hidden="true"
          >
            <span className="w-8 sm:w-16 h-[1px] bg-gradient-to-r from-transparent to-[#e8d8b8]/60" />
            <span>✦</span>
            <span className="w-8 sm:w-16 h-[1px] bg-gradient-to-l from-transparent to-[#e8d8b8]/60" />
          </div>

          {/* Clickable Dialogue Area */}
          <button
            type="button"
            onClick={showChoices || showNamePrompt ? undefined : onAdvance}
            className={`relative w-full text-left px-6 sm:px-11 pt-5 sm:pt-6 pb-2.5 sm:pb-3 min-h-[112px] sm:min-h-[126px] flex flex-col justify-between focus-visible:outline-none ${
              showChoices || showNamePrompt ? 'cursor-default' : 'cursor-pointer'
            }`}
            aria-label="Advance dialogue"
          >
            <p className={textStyleClass} style={{ textShadow: '0 1px 3px rgba(0,0,0,0.65)' }}>
              {displayedText}
            </p>

            <div className="flex items-center justify-between mt-1.5 h-4">
              <span className="text-[11px] italic font-thought text-[#e8d8b8]/65">
                {hasHotspots && !showChoices ? 'Inspect highlighted objects in the room, or continue' : ''}
              </span>
              {!isTyping && !showChoices && !showNamePrompt && (
                <span
                  className="inline-flex items-center gap-1 text-xs text-[#f0dec0] anim-caret"
                  aria-hidden="true"
                >
                  ◆
                </span>
              )}
            </div>
          </button>

          {/* Classic Ren'Py Quick Menu (centered understated text links on desktop, compact icons on 390px) */}
          <div className="relative flex flex-nowrap items-center justify-center sm:justify-between gap-1 sm:gap-2 px-3 sm:px-10 py-1.5 border-t border-[#e8d8b8]/14 text-[11px] sm:text-[12px] tracking-[0.06em] text-[#d8d3c8]/85">
            <div className="flex items-center gap-1 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={onOpenLog}
                aria-label="Dialogue history"
                className="inline-flex items-center gap-1 px-1.5 sm:px-2 py-1 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                <History className="w-3.5 h-3.5 sm:hidden" />
                <span className="hidden sm:inline">History</span>
              </button>
              <span className="hidden sm:inline text-[#e8d8b8]/30" aria-hidden="true">·</span>
              <button
                type="button"
                onClick={onToggleAuto}
                aria-pressed={autoPlay}
                aria-label="Toggle auto-play"
                className={`inline-flex items-center gap-1 px-1.5 sm:px-2 py-1 transition-colors whitespace-nowrap cursor-pointer ${
                  autoPlay ? 'text-[#7dd3fc] font-semibold' : 'hover:text-white'
                }`}
              >
                <Play className="w-3.5 h-3.5 sm:hidden" />
                <span className="hidden sm:inline">Auto</span>
              </button>
              <span className="hidden sm:inline text-[#e8d8b8]/30" aria-hidden="true">·</span>
              <button
                type="button"
                onClick={onToggleSkip}
                aria-pressed={skipMode}
                aria-label="Toggle skip dialogue"
                className={`inline-flex items-center gap-1 px-1.5 sm:px-2 py-1 transition-colors whitespace-nowrap cursor-pointer ${
                  skipMode ? 'text-[#fbbf24] font-semibold' : 'hover:text-white'
                }`}
              >
                <FastForward className="w-3.5 h-3.5 sm:hidden" />
                <span className="hidden sm:inline">Skip</span>
              </button>
            </div>

            <div className="flex items-center gap-1 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={onOpenPhone}
                aria-label="Phone messages"
                className="inline-flex items-center gap-1 px-1.5 sm:px-2 py-1 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                <Smartphone className="w-3.5 h-3.5 sm:hidden" />
                <span className="hidden sm:inline">Phone</span>
                {unreadCount > 0 && (
                  <span className="font-mono-num text-[10px] font-semibold text-[#fbbf24]">
                    {unreadCount}
                  </span>
                )}
              </button>
              <span className="hidden sm:inline text-[#e8d8b8]/30" aria-hidden="true">·</span>
              <button
                type="button"
                onClick={onOpenJournal}
                aria-label="Journal"
                className="inline-flex items-center gap-1 px-1.5 sm:px-2 py-1 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5 sm:hidden" />
                <span className="hidden sm:inline">Journal</span>
              </button>
              <span className="hidden sm:inline text-[#e8d8b8]/30" aria-hidden="true">·</span>
              <button
                type="button"
                onClick={onOpenSave}
                aria-label="Save game"
                className="inline-flex items-center gap-1 px-1.5 sm:px-2 py-1 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                <Save className="w-3.5 h-3.5 sm:hidden" />
                <span className="hidden sm:inline">Save</span>
              </button>
              <span className="hidden sm:inline text-[#e8d8b8]/30" aria-hidden="true">·</span>
              <button
                type="button"
                onClick={onToggleMute}
                aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                className="inline-flex items-center px-1.5 py-1 hover:text-white transition-colors cursor-pointer"
                title={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5 text-rose-300" /> : <Volume2 className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={onHideUi}
                aria-label="Hide dialogue box"
                className="inline-flex items-center px-1.5 py-1 hover:text-white transition-colors cursor-pointer"
                title="Hide UI"
              >
                <EyeOff className="w-3.5 h-3.5" />
              </button>
              <span className="hidden sm:inline text-[#e8d8b8]/30" aria-hidden="true">·</span>
              <button
                type="button"
                onClick={onOpenMenu}
                aria-label="Menu"
                className="inline-flex items-center gap-1 px-1.5 sm:px-2 py-1 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                <Menu className="w-3.5 h-3.5 sm:hidden" />
                <span className="hidden sm:inline">Menu</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
