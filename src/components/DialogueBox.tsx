import React, { useState } from 'react';
import type { ChoiceOption, StoryNode } from '../game/types';
import { CHARACTERS } from '../game/characters';
import { DEFAULT_PLAYER_NAME, interpolateText, resolveDelivery, sanitizePlayerName } from '../game/engine';
import {
  CharacterMedallion,
  RightEdgeSpike,
  TextboxDecorSvg,
  ThoughtCloudBubble,
} from './CharacterEmblem';

interface DialogueBoxProps {
  node: StoryNode;
  playerName: string;
  displayedText: string;
  isTyping: boolean;
  choices: ChoiceOption[];
  autoPlay: boolean;
  skipMode: boolean;
  canRollback: boolean;
  hasHotspots: boolean;
  onAdvance: () => void;
  onChoose: (choice: ChoiceOption) => void;
  onSubmitName: (name: string) => void;
  onToggleAuto: () => void;
  onToggleSkip: () => void;
  onRollback: () => void;
  onHideUi: () => void;
  onOpenMenu: () => void;
}

const QuickBtn: React.FC<{
  label: string;
  active?: boolean;
  disabled?: boolean;
  onClick: () => void;
  ariaLabel?: string;
}> = ({ label, active = false, disabled = false, onClick, ariaLabel }) => (
  <button
    type="button"
    disabled={disabled}
    onClick={onClick}
    aria-label={ariaLabel ?? label}
    aria-pressed={active ? true : undefined}
    className={`text-left text-[15px] sm:text-[18px] leading-[1.35] font-medium tracking-[0.015em] transition-colors duration-150 focus-visible:outline-none focus-visible:text-[#f5b82e] whitespace-nowrap ${
      disabled
        ? 'text-white/25 cursor-not-allowed'
        : active
        ? 'text-[#f5b82e] cursor-pointer'
        : 'text-[#e8e4dc]/72 hover:text-[#f5b82e] cursor-pointer'
    }`}
    style={{
      textShadow: '0 1px 4px rgba(0,0,0,0.95), 0 0 8px rgba(0,0,0,0.75)',
    }}
  >
    {label}
  </button>
);

export const DialogueBox: React.FC<DialogueBoxProps> = ({
  node,
  playerName,
  displayedText,
  isTyping,
  choices,
  autoPlay,
  skipMode,
  canRollback,
  hasHotspots,
  onAdvance,
  onChoose,
  onSubmitName,
  onToggleAuto,
  onToggleSkip,
  onRollback,
  onHideUi,
  onOpenMenu,
}) => {
  const [nameInput, setNameInput] = useState(playerName === DEFAULT_PLAYER_NAME ? '' : playerName);
  const profile = CHARACTERS[node.speaker] ?? CHARACTERS.narrator;
  const delivery = resolveDelivery(node);

  const isThought = delivery === 'thought';
  const isPureNarration =
    delivery === 'narration' || (node.speaker === 'narrator' && !isThought);
  const showMedallion = !isPureNarration && delivery !== 'phone';
  const showSpeakerName =
    showMedallion && !isThought && node.speaker !== 'narrator';

  const speakerDisplay =
    node.speaker === 'protagonist'
      ? sanitizePlayerName(playerName)
      : node.speakerLabel
      ? node.speakerLabel
          .toLowerCase()
          .replace(/\b\w/g, (c) => c.toUpperCase())
      : profile.name.split(' ')[0];

  const showChoices = !isTyping && choices.length > 0 && !node.promptName;
  const showNamePrompt = !isTyping && Boolean(node.promptName);
  const showPhoneCard = Boolean(node.phoneThread && node.phoneThread.length > 0);

  const textStyleClass =
    isThought
      ? 'text-[#f2f0ec] text-[15px] sm:text-[18px] leading-[1.52] font-normal'
      : delivery === 'whisper'
      ? 'italic font-light text-slate-200/90 text-[14.5px] sm:text-[17px] tracking-[0.015em] leading-[1.55]'
      : delivery === 'shout'
      ? 'font-bold text-white text-[17px] sm:text-[21px] tracking-[0.01em] leading-[1.4]'
      : delivery === 'distant'
      ? 'italic text-slate-200/75 text-[14.5px] sm:text-[17px] leading-[1.55]'
      : delivery === 'flashback'
      ? 'italic font-thought text-[#f5e3c2] text-[15px] sm:text-[18px] leading-[1.56]'
      : 'text-[#f8f6f2] text-[15px] sm:text-[18.5px] leading-[1.52] font-normal';

  const handleNameForm = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitName(sanitizePlayerName(nameInput));
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 pointer-events-none flex flex-col items-center px-2.5 sm:px-6 lg:px-9 pb-2 sm:pb-4">
      {showPhoneCard && node.phoneThread && (
        <div
          className="pointer-events-auto w-full max-w-md mb-3 bg-[#100e0c]/94 border-2 border-[#e59b0c]/85 shadow-2xl overflow-hidden anim-fade-up"
          aria-label="Phone messages"
        >
          <div className="px-4 py-2 bg-[#0a0807] border-b border-[#e59b0c]/40 flex items-center justify-between text-xs text-[#e6dfd2]">
            <span className="font-semibold tracking-wide">Messages</span>
            <span className="text-[#b8b0a3]">Just now</span>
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
                    className={`max-w-[84%] px-3.5 py-2 text-xs sm:text-sm leading-snug ${
                      msg.isPlayer
                        ? 'bg-[#e59b0c]/20 border border-[#f0b438]/55 text-white'
                        : 'bg-[#1f1c18]/92 border border-[#d8d0c0]/20 text-[#f5f2ec]'
                    }`}
                  >
                    {interpolateText(msg.text, playerName)}
                  </div>
                  <span className="text-[10px] text-[#9c9488] mt-0.5 mx-1">{msg.time}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {showChoices && (
        <div
          className={`pointer-events-auto w-full ${
            choices.length >= 3 ? 'max-w-[880px] grid grid-cols-1 sm:grid-cols-2' : 'max-w-[680px] flex flex-col'
          } gap-2.5 mb-3 anim-fade-up`}
          role="group"
          aria-label="Story Choices"
        >
          {choices.map((choice) => (
            <button
              key={choice.id}
              type="button"
              onClick={() => onChoose(choice)}
              className="group relative w-full text-center px-8 py-2.5 transition-all duration-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#f5b82e] cursor-pointer"
              style={{
                background:
                  'linear-gradient(90deg, rgba(12,10,8,0.82) 0%, rgba(24,19,13,0.92) 15%, rgba(24,19,13,0.92) 85%, rgba(12,10,8,0.82) 100%)',
                border: '1.5px solid rgba(235,158,11,0.78)',
                boxShadow: '0 8px 24px rgba(0,0,0,0.6)',
              }}
            >
              <span
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 0%, rgba(245,184,46,0.16) 50%, transparent 100%)',
                }}
              />
              <span
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[9px] text-[#f0a818]/80 group-hover:text-[#ffd26a] transition-colors"
                aria-hidden="true"
              >
                ✦
              </span>
              <span className="relative text-[13.5px] sm:text-[15.5px] font-medium text-[#f8f5ef] group-hover:text-white leading-snug">
                {choice.label}
              </span>
              <span
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[9px] text-[#f0a818]/80 group-hover:text-[#ffd26a] transition-colors"
                aria-hidden="true"
              >
                ✦
              </span>
            </button>
          ))}
        </div>
      )}

      {showNamePrompt && (
        <form
          onSubmit={handleNameForm}
          className="pointer-events-auto w-full max-w-md mb-3 p-5 bg-[#120f0c]/95 border-2 border-[#eb9e0b]/85 shadow-2xl anim-fade-up"
        >
          <label htmlFor="player-name-input" className="block font-display text-base font-semibold text-[#f8f4ec] mb-1">
            Enter your name
          </label>
          <p className="text-xs text-[#c7bfb2] mb-3">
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
              className="flex-1 min-w-0 px-3.5 py-2 bg-[#0a0806]/90 border border-[#eb9e0b]/55 text-[#f8f5ef] placeholder:text-[#787064] text-sm focus:outline-none focus:border-[#f5b82e]"
            />
            <button
              type="submit"
              className="px-5 py-2 bg-[#eb9e0b] text-[#110e0a] font-semibold text-sm hover:bg-[#f7b92c] transition-colors shrink-0 cursor-pointer"
            >
              Confirm
            </button>
          </div>
        </form>
      )}

      <div className="w-full max-w-[1380px] flex flex-col sm:flex-row sm:items-end gap-2 sm:gap-5 lg:gap-7">
        <nav
          aria-label="Quick menu"
          className="hidden sm:flex pointer-events-auto flex-col items-start gap-[7px] pb-1.5 w-[74px] shrink-0"
        >
          <QuickBtn label="Hide" onClick={onHideUi} ariaLabel="Hide dialogue box" />
          <QuickBtn label="Menu" onClick={onOpenMenu} ariaLabel="Open menu" />
          <QuickBtn label="Back" onClick={onRollback} disabled={!canRollback} ariaLabel="Go back one line" />
          <QuickBtn label="Skip" active={skipMode} onClick={onToggleSkip} ariaLabel="Toggle skip dialogue" />
          <QuickBtn label="Auto" active={autoPlay} onClick={onToggleAuto} ariaLabel="Toggle auto-play" />
        </nav>

        <div className="pointer-events-auto relative flex-1 min-w-0 flex items-center">
          {showMedallion && (
            <div className="relative z-20 -mr-[34px] sm:-mr-[48px] flex items-center self-center shrink-0">
              {isThought && (
                <div className="absolute -top-[34px] sm:-top-[44px] left-[28px] sm:left-[40px] z-30">
                  <ThoughtCloudBubble />
                </div>
              )}
              <CharacterMedallion
                characterId={node.speaker}
                accentColor={profile.signatureColor}
                sizeClass="w-[62px] h-[62px] sm:w-[92px] sm:h-[92px]"
              />
            </div>
          )}

          <div
            className="relative flex-1 min-w-0 overflow-hidden"
            style={{
              background:
                'linear-gradient(122deg, rgba(16,15,14,0.86) 0%, rgba(30,24,18,0.78) 54%, rgba(18,15,12,0.86) 100%)',
              border: '2px solid #eba00b',
              boxShadow: '0 0 0 1px rgba(0,0,0,0.8), 0 12px 36px rgba(0,0,0,0.68)',
            }}
          >
            <TextboxDecorSvg />

            {isPureNarration && (
              <span
                className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full border border-[#e8dfd0]/65 bg-[#15120e]"
                aria-hidden="true"
              />
            )}

            <button
              type="button"
              onClick={showChoices || showNamePrompt ? undefined : onAdvance}
              className={`relative z-10 w-full text-left ${
                showMedallion
                  ? 'pl-[48px] sm:pl-[68px] pr-5 sm:pr-12'
                  : 'pl-6 sm:pl-11 pr-5 sm:pr-12'
              } pt-3 sm:pt-3.5 pb-3.5 sm:pb-4 min-h-[112px] sm:min-h-[144px] flex flex-col ${
                isPureNarration ? 'justify-center' : 'justify-start'
              } focus-visible:outline-none ${
                showChoices || showNamePrompt ? 'cursor-default' : 'cursor-pointer'
              }`}
              aria-label="Advance dialogue"
            >
              {showMedallion && (
                <div className="mb-1.5 sm:mb-2 relative">
                  {showSpeakerName ? (
                    <div key={`${node.speaker}-${speakerDisplay}`} className="anim-speaker-in">
                      <span
                        className="block font-display font-semibold text-[19px] sm:text-[26px] leading-none tracking-[0.015em]"
                        style={{
                          color: profile.signatureColor,
                          textShadow:
                            '-1px -1px 0 rgba(0,0,0,0.85), 1px -1px 0 rgba(0,0,0,0.85), -1px 1px 0 rgba(0,0,0,0.85), 1px 2px 5px rgba(0,0,0,0.95)',
                        }}
                      >
                        {speakerDisplay}
                      </span>
                      <div className="mt-1 flex items-center" aria-hidden="true">
                        <span className="h-[1px] w-28 sm:w-44 bg-gradient-to-r from-[#f0e5cf]/65 via-[#f0e5cf]/30 to-transparent" />
                      </div>
                    </div>
                  ) : isThought ? (
                    <div className="pt-0.5">
                      <span
                        className="block font-display font-bold text-[19px] sm:text-[24px] leading-none tracking-[0.38em] text-[#f0a818]"
                        style={{ textShadow: '0 1px 4px rgba(0,0,0,0.9)' }}
                        aria-label="Internal thought"
                      >
                        ...
                      </span>
                    </div>
                  ) : null}
                </div>
              )}

              <p
                className={`${textStyleClass} max-w-[92%]`}
                style={{ textShadow: '0 1px 3px rgba(0,0,0,0.85)' }}
              >
                {displayedText}
              </p>

              {(hasHotspots && !showChoices) || (!isTyping && !showChoices && !showNamePrompt) ? (
                <div className="mt-auto pt-1.5 flex items-center justify-between min-h-[16px]">
                  <span className="text-[11px] italic text-[#f0d8a8]/75">
                    {hasHotspots && !showChoices ? 'Inspect highlighted clues, or click to continue' : ''}
                  </span>
                  {!isTyping && !showChoices && !showNamePrompt && (
                    <span className="text-[11px] text-[#f5b82e] anim-caret" aria-hidden="true">
                      ✦
                    </span>
                  )}
                </div>
              ) : null}
            </button>
          </div>

          <div className="hidden sm:flex items-center self-stretch pl-1.5">
            <RightEdgeSpike />
          </div>
        </div>

        <nav
          aria-label="Quick menu"
          className="flex sm:hidden pointer-events-auto items-center justify-around px-2 pt-0.5"
        >
          <QuickBtn label="Hide" onClick={onHideUi} ariaLabel="Hide dialogue box" />
          <QuickBtn label="Menu" onClick={onOpenMenu} ariaLabel="Open menu" />
          <QuickBtn label="Back" onClick={onRollback} disabled={!canRollback} ariaLabel="Go back one line" />
          <QuickBtn label="Skip" active={skipMode} onClick={onToggleSkip} ariaLabel="Toggle skip dialogue" />
          <QuickBtn label="Auto" active={autoPlay} onClick={onToggleAuto} ariaLabel="Toggle auto-play" />
        </nav>
      </div>
    </div>
  );
};
