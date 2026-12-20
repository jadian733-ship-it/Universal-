import React, { useState } from 'react';
import { Lock, Trash2 } from 'lucide-react';
import { BACKGROUNDS, CG_GALLERY } from '../game/assets';
import { CHARACTERS, getRelationshipStage, TRACKABLE_CHARACTERS } from '../game/characters';
import { CHAPTERS, CLUE_CATALOG } from '../game/story';
import type {
  ActiveOverlay,
  ChapterId,
  EndingResult,
  GameProgress,
  GameSettings,
  PersistentMeta,
  SaveSlot,
} from '../game/types';
import { GoldStarMark, MenuSacredBackdrop } from './CharacterEmblem';

interface OverlayProps {
  overlay: ActiveOverlay;
  inGame: boolean;
  progress: GameProgress;
  meta: PersistentMeta;
  settings: GameSettings;
  saveSlots: Array<SaveSlot | null>;
  ending: EndingResult | null;
  onClose: () => void;
  onSaveSlot: (slotId: number) => void;
  onQuickSave: () => void;
  onLoadSlot: (slot: SaveSlot) => void;
  onDeleteSlot: (slotId: number) => void;
  onUpdateSettings: (next: GameSettings) => void;
  onJumpChapter: (chapterId: ChapterId) => void;
  onOpenOverlay: (overlay: ActiveOverlay) => void;
  onReturnTitle: () => void;
  onRestart: () => void;
  onResetAllData: () => void;
}

const NAV_TABS: Array<{ id: ActiveOverlay; label: string; inGameOnly?: boolean }> = [
  { id: 'log', label: 'Record' },
  { id: 'save', label: 'Save', inGameOnly: true },
  { id: 'load', label: 'Load' },
  { id: 'chapters', label: 'Journey' },
  { id: 'journal', label: 'Characters' },
  { id: 'phone', label: 'Phone' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'settings', label: 'System' },
];

const OVERLAY_TITLES: Partial<Record<ActiveOverlay, string>> = {
  log: 'Record',
  save: 'Save',
  load: 'Load',
  chapters: 'Journey',
  journal: 'Characters',
  phone: 'Phone',
  gallery: 'Gallery',
  settings: 'System',
  credits: 'Credits',
  pause: 'Menu',
};

const FullGoldShell: React.FC<{
  activeTab: ActiveOverlay;
  title: string;
  inGame: boolean;
  onClose: () => void;
  onOpenOverlay: (next: ActiveOverlay) => void;
  onReturnTitle: () => void;
  footerCenter?: React.ReactNode;
  footerRight?: React.ReactNode;
  children: React.ReactNode;
}> = ({
  activeTab,
  title,
  inGame,
  onClose,
  onOpenOverlay,
  onReturnTitle,
  footerCenter,
  footerRight,
  children,
}) => (
  <div
    className="fixed inset-0 z-50 flex flex-col bg-[#090807] text-[#f5f0e6] overflow-hidden select-none anim-fade-up"
    role="dialog"
    aria-modal="true"
    aria-label={title}
  >
    <MenuSacredBackdrop />

    <header className="relative z-10 shrink-0 h-[58px] sm:h-[68px] flex items-center gap-4 sm:gap-8 px-4 sm:px-8 border-b border-[#d49419]/65 bg-[#12100d]/92">
      <button
        type="button"
        onClick={onClose}
        aria-label="Return to game"
        className="shrink-0 p-1 hover:opacity-85 transition-opacity cursor-pointer"
      >
        <GoldStarMark className="w-7 h-7 sm:w-8 sm:h-8" color="#f0a81c" />
      </button>

      <nav
        aria-label="Menu sections"
        className="flex items-center gap-4 sm:gap-7 overflow-x-auto h-full flex-1 justify-start sm:justify-center pr-2"
      >
        {NAV_TABS.map((tab) => {
          const disabled = Boolean(tab.inGameOnly && !inGame);
          const isActive = activeTab === tab.id || (activeTab === 'pause' && tab.id === 'save');
          return (
            <button
              key={tab.id}
              type="button"
              disabled={disabled}
              onClick={() => !disabled && onOpenOverlay(tab.id)}
              className={`relative h-full flex items-center text-[15px] sm:text-[18px] tracking-[0.02em] font-medium whitespace-nowrap transition-colors shrink-0 ${
                disabled
                  ? 'text-[#6c675e] cursor-not-allowed'
                  : isActive
                  ? 'text-white cursor-pointer'
                  : 'text-[#c2bbb0] hover:text-[#f5c04e] cursor-pointer'
              }`}
            >
              {tab.label}
              {isActive && (
                <span className="absolute inset-x-0 bottom-0 h-[2.5px] bg-[#f0a81c]" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </nav>
    </header>

    <main className="relative z-10 flex-1 min-h-0 overflow-y-auto px-4 sm:px-10 py-5 sm:py-7 flex flex-col">
      <h2
        className="font-thought text-center text-[28px] sm:text-[38px] font-medium tracking-[0.03em] text-[#f7f2e8] mb-5 sm:mb-7 shrink-0"
        style={{ textShadow: '0 2px 10px rgba(0,0,0,0.85)' }}
      >
        {title}
      </h2>
      <div className="w-full max-w-[1060px] mx-auto flex-1 flex flex-col">{children}</div>
    </main>

    <footer className="relative z-10 shrink-0 h-[52px] sm:h-[58px] px-4 sm:px-10 flex items-center justify-between gap-3 border-t border-[#d49419]/35 bg-[#0b0a08]/92 text-[15px] sm:text-[18px] font-medium">
      <button
        type="button"
        onClick={onClose}
        className="text-[#c8c0b4] hover:text-[#f5b82e] transition-colors cursor-pointer whitespace-nowrap"
      >
        Return
      </button>

      <div className="flex items-center justify-center gap-2 sm:gap-4 min-w-0 overflow-x-auto">
        {footerCenter}
      </div>

      <div className="flex items-center gap-4 shrink-0 whitespace-nowrap">
        {footerRight ?? (
          inGame ? (
            <button
              type="button"
              onClick={onReturnTitle}
              className="text-[#c8c0b4] hover:text-[#f5b82e] transition-colors text-[14px] sm:text-[16px] cursor-pointer"
            >
              Title
            </button>
          ) : (
            <span className="text-[#9e968a] text-[13px] sm:text-[15px]">UNIVERSAL</span>
          )
        )}
      </div>
    </footer>
  </div>
);

export const Overlays: React.FC<OverlayProps> = ({
  overlay,
  inGame,
  progress,
  meta,
  settings,
  saveSlots,
  ending,
  onClose,
  onSaveSlot,
  onQuickSave,
  onLoadSlot,
  onDeleteSlot,
  onUpdateSettings,
  onJumpChapter,
  onOpenOverlay,
  onReturnTitle,
  onRestart,
  onResetAllData,
}) => {
  const [journalTab, setJournalTab] = useState<'characters' | 'clues' | 'recap'>('characters');
  const [selectedCgId, setSelectedCgId] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [slotPage, setSlotPage] = useState<'auto' | 1 | 2>(1);

  if (overlay === 'none') return null;

  if (overlay === 'ending' && ending) {
    const featured = CHARACTERS[ending.featuredCharacter];
    return (
      <FullGoldShell
        activeTab="chapters"
        title={ending.title}
        inGame={false}
        onClose={onReturnTitle}
        onOpenOverlay={onOpenOverlay}
        onReturnTitle={onReturnTitle}
      >
        <div className="max-w-xl mx-auto w-full space-y-5 my-auto">
          <div className="overflow-hidden border-2 border-[#eb9e0b]/80 shadow-2xl">
            <img
              src={BACKGROUNDS.cg_rooftop_dawn.src}
              alt="Dawn horizon epilogue"
              referrerPolicy="no-referrer"
              className="w-full h-52 object-cover"
              style={{ filter: BACKGROUNDS.cg_rooftop_dawn.filter }}
            />
          </div>
          <p className="text-center text-xs uppercase tracking-[0.22em] text-[#f0b438]">
            {ending.epilogueTag}
          </p>
          <p className="text-sm sm:text-base text-[#f0eae0] leading-relaxed text-center">
            {ending.summary}
          </p>
          <div className="grid grid-cols-3 gap-3 text-center pt-1">
            <div className="p-3 bg-[#14120e]/88 border border-[#d49419]/35">
              <p className="text-xs text-[#aba295]">Clues</p>
              <p className="font-mono-num text-lg font-semibold text-white mt-0.5">
                {progress.clues.length}/{Object.keys(CLUE_CATALOG).length}
              </p>
            </div>
            <div className="p-3 bg-[#14120e]/88 border border-[#d49419]/35">
              <p className="text-xs text-[#aba295]">Endings</p>
              <p className="font-mono-num text-lg font-semibold text-white mt-0.5">
                {meta.endingsUnlocked.length}/4
              </p>
            </div>
            <div className="p-3 bg-[#14120e]/88 border border-[#d49419]/35">
              <p className="text-xs text-[#aba295]">Closest Bond</p>
              <p className="text-sm font-semibold mt-1 truncate" style={{ color: featured.signatureColor }}>
                {featured.name.split(' ')[0]}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={onRestart}
              className="px-6 py-2.5 bg-[#eb9e0b] text-[#110e0a] font-semibold text-sm hover:bg-[#f7b92c] transition-colors cursor-pointer"
            >
              Play Again
            </button>
            <button
              type="button"
              onClick={() => onOpenOverlay('chapters')}
              className="px-6 py-2.5 bg-[#1b1712] border border-[#d49419]/55 text-[#f2ece2] text-sm hover:border-[#f5b82e] cursor-pointer"
            >
              Journey
            </button>
            <button
              type="button"
              onClick={onReturnTitle}
              className="px-6 py-2.5 bg-[#120f0c] border border-[#6e675c] text-[#d6cec2] text-sm hover:text-white cursor-pointer"
            >
              Title
            </button>
          </div>
        </div>
      </FullGoldShell>
    );
  }

  if (overlay === 'save' || overlay === 'load' || overlay === 'pause') {
    const isSave = overlay === 'save' || (overlay === 'pause' && inGame);
    const activeSlotIndices =
      slotPage === 'auto'
        ? [0]
        : slotPage === 1
        ? [1, 2, 3, 4, 5, 6]
        : [7, 8, 9, 10, 11, 12];

    const footerCenter = (
      <div className="flex items-center gap-2.5 sm:gap-4 text-[14px] sm:text-[17px]">
        <button
          type="button"
          onClick={() => setSlotPage('auto')}
          title="Auto-Save"
          className={`px-1 transition-colors cursor-pointer ${
            slotPage === 'auto' ? 'text-white font-bold' : 'text-[#a8a094] hover:text-[#f5b82e]'
          }`}
        >
          A
        </button>
        {isSave && inGame && (
          <button
            type="button"
            onClick={onQuickSave}
            title="Quick Save to Slot 1"
            className="px-1 text-[#a8a094] hover:text-[#f5b82e] transition-colors cursor-pointer"
          >
            Q
          </button>
        )}
        <button
          type="button"
          onClick={() => setSlotPage(slotPage === 2 ? 1 : 'auto')}
          aria-label="Previous page"
          className="px-1 text-[#a8a094] hover:text-[#f5b82e] transition-colors cursor-pointer"
        >
          &lt;
        </button>
        {([1, 2] as const).map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setSlotPage(p)}
            className={`px-1.5 transition-colors cursor-pointer ${
              slotPage === p ? 'text-white font-bold' : 'text-[#9e968a] hover:text-[#f5b82e]'
            }`}
          >
            {p}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setSlotPage(slotPage === 'auto' ? 1 : 2)}
          aria-label="Next page"
          className="px-1 text-[#a8a094] hover:text-[#f5b82e] transition-colors cursor-pointer"
        >
          &gt;
        </button>
        <button
          type="button"
          onClick={() => setSlotPage(2)}
          aria-label="Last page"
          className="px-1 text-[#a8a094] hover:text-[#f5b82e] transition-colors cursor-pointer"
        >
          &gt;&gt;
        </button>
      </div>
    );

    const pageLabel = slotPage === 'auto' ? 'Auto' : `Page ${slotPage}`;

    return (
      <FullGoldShell
        activeTab={isSave ? 'save' : 'load'}
        title={isSave ? 'Save' : 'Load'}
        inGame={inGame}
        onClose={onClose}
        onOpenOverlay={onOpenOverlay}
        onReturnTitle={onReturnTitle}
        footerCenter={footerCenter}
        footerRight={
          <span className="text-white font-semibold tracking-wide text-[14px] sm:text-[17px]">
            {pageLabel}
          </span>
        }
      >
        <div
          className={`grid ${
            slotPage === 'auto'
              ? 'grid-cols-1 max-w-md mx-auto w-full'
              : 'grid-cols-2 lg:grid-cols-3'
          } gap-x-4 sm:gap-x-8 gap-y-5 sm:gap-y-7 my-auto`}
        >
          {activeSlotIndices.map((idx) => {
            const slot = saveSlots[idx];
            const isAuto = idx === 0;
            const bg = slot ? BACKGROUNDS[slot.bgId] : null;
            const canClickCard = (isSave && !isAuto && inGame) || (!isSave && Boolean(slot));

            return (
              <div key={idx} className="group flex flex-col items-center">
                <div className="relative w-full aspect-video">
                  <button
                    type="button"
                    disabled={!canClickCard}
                    onClick={() => {
                      if (isSave && !isAuto && inGame) onSaveSlot(idx);
                      else if (!isSave && slot) onLoadSlot(slot);
                    }}
                    aria-label={
                      slot
                        ? `${isSave ? 'Overwrite' : 'Load'} ${isAuto ? 'Auto-Save' : `Slot ${idx}`}: ${slot.chapterTitle}`
                        : isSave && !isAuto
                        ? `Save to Slot ${idx}`
                        : `Empty Slot ${idx}`
                    }
                    className={`w-full h-full overflow-hidden flex items-center justify-center transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5b82e] ${
                      slot
                        ? 'bg-[#080706] border border-[#d49419]/35 group-hover:border-[#f5b82e]'
                        : 'bg-[#66635e]/45 border border-white/8 group-hover:border-[#d49419]/65'
                    } ${canClickCard ? 'cursor-pointer' : 'cursor-default'}`}
                  >
                    {slot && bg ? (
                      <img
                        src={bg.src}
                        alt={slot.locationLabel}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                        style={{ filter: bg.filter }}
                      />
                    ) : (
                      <GoldStarMark className="w-16 h-16 sm:w-20 sm:h-20" color="#d6d3cd" fillOpacity={0.38} />
                    )}
                    {slot && (
                      <div className="absolute inset-x-0 bottom-0 px-2.5 py-1.5 bg-gradient-to-t from-black/85 via-black/45 to-transparent text-left opacity-0 group-hover:opacity-100 transition-opacity">
                        <p className="text-[11px] font-medium text-[#f7b92c] truncate">{slot.chapterTitle}</p>
                      </div>
                    )}
                  </button>

                  {slot && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteSlot(idx);
                      }}
                      aria-label={`Delete ${isAuto ? 'Auto-Save' : `Slot ${idx}`}`}
                      className="absolute top-2 right-2 p-1.5 bg-black/75 border border-white/15 text-[#c8c0b4] hover:text-rose-300 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <span className="mt-2 text-[12px] sm:text-[13px] font-medium tracking-wide text-[#f0eae0] font-mono-num">
                  {slot ? `${isAuto ? 'Auto · ' : ''}${slot.timestamp}` : 'Empty Slot'}
                </span>
              </div>
            );
          })}
        </div>
      </FullGoldShell>
    );
  }

  if (overlay === 'log') {
    return (
      <FullGoldShell
        activeTab="log"
        title="Record"
        inGame={inGame}
        onClose={onClose}
        onOpenOverlay={onOpenOverlay}
        onReturnTitle={onReturnTitle}
      >
        <div className="max-w-3xl mx-auto w-full space-y-4">
          {progress.log.length === 0 ? (
            <p className="text-center text-sm text-[#a69f92] py-12">No dialogue recorded yet.</p>
          ) : (
            [...progress.log].reverse().map((entry, idx) => (
              <div key={`${entry.nodeId}-${idx}`} className="pb-3.5 border-b border-[#d49419]/22 last:border-0">
                {entry.speaker && (
                  <p className="font-display text-sm font-semibold tracking-[0.06em] mb-1" style={{ color: entry.speakerColor }}>
                    {entry.speaker}
                  </p>
                )}
                <p
                  className={`text-[15px] leading-relaxed ${
                    entry.delivery === 'thought'
                      ? 'italic text-[#d2cdc3]'
                      : entry.delivery === 'whisper'
                      ? 'italic text-[#c7c2b9]'
                      : entry.delivery === 'shout'
                      ? 'font-bold text-white'
                      : 'text-[#f4efe7]'
                  }`}
                >
                  {entry.text}
                </p>
              </div>
            ))
          )}
        </div>
      </FullGoldShell>
    );
  }

  if (overlay === 'chapters') {
    return (
      <FullGoldShell
        activeTab="chapters"
        title="Journey"
        inGame={inGame}
        onClose={onClose}
        onOpenOverlay={onOpenOverlay}
        onReturnTitle={onReturnTitle}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 my-auto">
          {CHAPTERS.map((chap) => {
            const bg = BACKGROUNDS[chap.defaultBg];
            const unlocked = meta.reachedChapters.includes(chap.id);
            const isCurrent = inGame && progress.currentChapterId === chap.id;
            return (
              <button
                key={chap.id}
                type="button"
                disabled={!unlocked}
                onClick={() => unlocked && onJumpChapter(chap.id)}
                className={`group text-left bg-[#120f0c]/88 border overflow-hidden flex flex-col transition-colors ${
                  unlocked
                    ? 'border-[#d49419]/45 hover:border-[#f5b82e] cursor-pointer'
                    : 'border-white/10 opacity-75 cursor-not-allowed'
                }`}
              >
                <div className="aspect-video w-full overflow-hidden relative bg-[#0b0a09]">
                  <img
                    src={bg.src}
                    alt={unlocked ? chap.title : `${chap.numberLabel} (Locked)`}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover transition-transform duration-300 ${
                      unlocked ? 'group-hover:scale-105' : 'grayscale brightness-[0.35] blur-[2px]'
                    }`}
                    style={{ filter: unlocked ? bg.filter : undefined }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#120f0c] via-transparent to-transparent" />
                  {!unlocked && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 text-[#c8bfb0]">
                      <Lock className="w-6 h-6 text-[#d49419]/80" />
                      <span className="text-[11px] uppercase tracking-[0.18em] font-medium">
                        Locked
                      </span>
                    </div>
                  )}
                </div>
                <div className="px-4 py-3 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#aba295]">
                      <span style={{ color: unlocked ? chap.accentColor : '#8a8275' }} className="font-semibold">
                        {chap.numberLabel}
                      </span>
                      {isCurrent ? (
                        <span className="text-[#f5c04e]">Current</span>
                      ) : unlocked ? (
                        <span className="text-[#e6b34c]">Unlocked</span>
                      ) : (
                        <span className="text-[#787066]">Play to unlock</span>
                      )}
                    </div>
                    <h3 className="font-display text-base font-semibold text-white mt-0.5">
                      {unlocked ? chap.title : 'Play Through Story to Unlock'}
                    </h3>
                    <p className="text-xs text-[#b8b0a3] mt-1">
                      {unlocked ? chap.subtitle : 'Reach this chapter naturally from earlier scenes.'}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </FullGoldShell>
    );
  }

  if (overlay === 'journal') {
    return (
      <FullGoldShell
        activeTab="journal"
        title="Characters"
        inGame={inGame}
        onClose={onClose}
        onOpenOverlay={onOpenOverlay}
        onReturnTitle={onReturnTitle}
      >
        <div className="flex items-center justify-center gap-6 border-b border-[#d49419]/30 mb-6 pb-2.5 text-sm">
          {(['characters', 'clues', 'recap'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setJournalTab(tab)}
              className={`pb-1 transition-colors cursor-pointer ${
                journalTab === tab
                  ? 'text-[#f5b82e] font-semibold border-b-2 border-[#f5b82e]'
                  : 'text-[#b5ada0] hover:text-white'
              }`}
            >
              {tab === 'characters' ? 'Profiles & Bonds' : tab === 'clues' ? `Evidence (${progress.clues.length})` : 'Story Recap'}
            </button>
          ))}
        </div>

        {journalTab === 'characters' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {TRACKABLE_CHARACTERS.map((charId) => {
              const p = CHARACTERS[charId];
              const score = progress.relationships[charId] ?? 0;
              const pct = Math.max(0, Math.min(100, ((score + 20) / 120) * 100));
              return (
                <article key={charId} className="p-4 bg-[#14110d]/88 border border-[#d49419]/28">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold" style={{ color: p.signatureColor }}>
                      {p.name}
                    </h3>
                    <span className="text-xs text-[#aba295]">{p.eyeColor} eyes</span>
                  </div>
                  <p className="text-xs text-[#b8b0a3] mt-0.5">{p.role}</p>
                  <p className="text-xs sm:text-[13px] text-[#ebe5db] mt-2.5 leading-relaxed">{p.summary}</p>
                  <p className="text-xs text-[#aba295] mt-2 leading-relaxed">
                    <strong className="text-[#e6dfd2] font-medium">Arc:</strong> {p.arc}
                  </p>
                  <div className="mt-3 pt-2.5 border-t border-[#d49419]/18 space-y-2">
                    <div>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-[#dcd4c6]">{getRelationshipStage(score)}</span>
                        <span className="font-mono-num text-[#f5f0e6]">{score}</span>
                      </div>
                      <div className="h-1.5 bg-[#2a241c] overflow-hidden">
                        <div className="h-full transition-all duration-300" style={{ width: `${pct}%`, backgroundColor: p.signatureColor }} />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-[11px] text-[#aba295]">
                      <div className="flex items-center justify-between">
                        <span>Trust</span>
                        <span className="font-mono-num text-[#ece5da]">{progress.trust?.[charId] ?? 0}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Chemistry</span>
                        <span className="font-mono-num text-[#ece5da]">{progress.chemistry?.[charId] ?? 0}</span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {journalTab === 'clues' && (
          <div className="space-y-3 max-w-3xl mx-auto w-full">
            {Object.values(CLUE_CATALOG).map((clue) => {
              const found = progress.clues.includes(clue.id);
              return (
                <div
                  key={clue.id}
                  className={`p-4 border ${found ? 'bg-[#15120e]/90 border-[#d49419]/45' : 'bg-[#110f0c]/55 border-white/10 opacity-60'}`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-[#aba295]">
                    <span>{clue.chapterFound} · {clue.tag}</span>
                    <span className={found ? 'text-[#f0b438]' : 'text-[#7a7368]'}>{found ? 'Discovered' : 'Undiscovered'}</span>
                  </div>
                  <h3 className="font-display text-base font-semibold text-white mt-1">{found ? clue.title : 'Locked Case Note'}</h3>
                  <p className="text-sm text-[#d8d0c4] mt-1">{found ? clue.detail : 'Continue investigating Flight Aether 409 to unlock this note.'}</p>
                </div>
              );
            })}
          </div>
        )}

        {journalTab === 'recap' && (
          <div className="space-y-3 max-w-3xl mx-auto w-full">
            {progress.recap.length === 0 ? (
              <p className="text-center text-sm text-[#a69f92] py-8">Your story recap will fill automatically as key scenes unfold.</p>
            ) : (
              progress.recap.map((line, i) => (
                <div key={i} className="flex gap-3 pb-3 border-b border-[#d49419]/20 last:border-0 text-sm">
                  <span className="font-mono-num text-xs text-[#e6b34c] pt-0.5">{String(i + 1).padStart(2, '0')}</span>
                  <p className="text-[#f0eae0] leading-relaxed">{line}</p>
                </div>
              ))
            )}
          </div>
        )}
      </FullGoldShell>
    );
  }

  if (overlay === 'phone') {
    const threads = [
      {
        id: 'olivia',
        sender: CHARACTERS.olivia,
        messages: [
          { fromMe: false, time: '09:12 AM', text: 'Did you eat anything yet or are you surviving purely off hospital air?' },
          { fromMe: true, time: '09:14 AM', text: 'Surviving off spite and questionable toast.' },
          { fromMe: false, time: '09:15 AM', text: 'Ugh. Meet me downstairs at 10. I brought the good hoodie.' },
        ],
      },
      {
        id: 'chloe',
        sender: CHARACTERS.chloe,
        messages: [
          { fromMe: false, time: 'Yesterday', text: 'WAIT is it true Olivia gave you the attic room?!' },
          { fromMe: false, time: 'Yesterday', text: 'Do NOT unpack until I inspect the vibe.' },
        ],
      },
      {
        id: 'ethan',
        sender: CHARACTERS.ethan,
        messages: [
          { fromMe: false, time: 'Last Sent · Wed', text: 'Hey, my head feels like static. Don’t trust anyone asking about 14D.' },
        ],
      },
      {
        id: 'daniel',
        sender: CHARACTERS.daniel,
        messages: [
          { fromMe: false, time: '11:02 AM', text: 'Keep your things packed. Don’t talk to anyone in a suit outside the house.' },
        ],
      },
    ];

    return (
      <FullGoldShell
        activeTab="phone"
        title="Phone"
        inGame={inGame}
        onClose={onClose}
        onOpenOverlay={onOpenOverlay}
        onReturnTitle={onReturnTitle}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto w-full">
          {threads.map((thread) => (
            <div key={thread.id} className="bg-[#14110d]/90 border border-[#d49419]/30 overflow-hidden">
              <div className="px-4 py-2.5 bg-[#0d0b08] border-b border-[#d49419]/25 flex items-center justify-between">
                <span className="font-display text-sm font-semibold tracking-[0.06em]" style={{ color: thread.sender.signatureColor }}>
                  {thread.sender.name}
                </span>
                <span className="text-[11px] text-[#aba295]">{thread.sender.role.split('·')[0].trim()}</span>
              </div>
              <div className="p-3.5 space-y-2.5">
                {thread.messages.map((m, i) => (
                  <div key={i} className={`flex flex-col ${m.fromMe ? 'items-end' : 'items-start'}`}>
                    <div
                      className={`max-w-[85%] px-3.5 py-2 text-xs sm:text-sm leading-snug ${
                        m.fromMe
                          ? 'bg-[#e59b0c]/18 border border-[#f0b438]/45 text-white'
                          : 'bg-[#211d18]/90 border border-white/10 text-[#f2ece2]'
                      }`}
                    >
                      {m.text}
                    </div>
                    <span className="text-[10px] text-[#8f877c] mt-0.5 mx-1">{m.time}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </FullGoldShell>
    );
  }

  if (overlay === 'gallery') {
    const activeCg = CG_GALLERY.find((c) => c.id === selectedCgId);
    return (
      <FullGoldShell
        activeTab="gallery"
        title="Gallery"
        inGame={inGame}
        onClose={() => {
          setSelectedCgId(null);
          onClose();
        }}
        onOpenOverlay={onOpenOverlay}
        onReturnTitle={onReturnTitle}
        footerRight={
          <span className="font-mono-num text-xs sm:text-sm text-[#cfc7ba]">
            {meta.unlockedCgs.length}/{CG_GALLERY.length}
          </span>
        }
      >
        {activeCg ? (
          <div className="max-w-4xl mx-auto w-full my-auto">
            <button
              type="button"
              onClick={() => setSelectedCgId(null)}
              className="text-sm text-[#f0b438] hover:underline mb-3 cursor-pointer"
            >
              ← Back to Gallery
            </button>
            <div className="overflow-hidden border-2 border-[#eb9e0b]/80">
              <img
                src={BACKGROUNDS[activeCg.bgId].src}
                alt={activeCg.title}
                referrerPolicy="no-referrer"
                className="w-full aspect-video object-cover"
                style={{ filter: BACKGROUNDS[activeCg.bgId].filter }}
              />
            </div>
            <h3 className="font-display text-xl font-semibold text-white mt-3">{activeCg.title}</h3>
            <p className="text-xs text-[#e6b34c] mt-0.5">{activeCg.chapter}</p>
            <p className="text-sm text-[#e6dfd2] mt-2">{activeCg.caption}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 my-auto">
            {CG_GALLERY.map((cg) => {
              const unlocked = meta.unlockedCgs.includes(cg.id);
              const bg = BACKGROUNDS[cg.bgId];
              return (
                <button
                  key={cg.id}
                  type="button"
                  disabled={!unlocked}
                  onClick={() => unlocked && setSelectedCgId(cg.id)}
                  className="group text-center flex flex-col items-center disabled:cursor-default cursor-pointer"
                >
                  <div
                    className={`w-full aspect-video overflow-hidden flex items-center justify-center border ${
                      unlocked ? 'border-[#d49419]/40 group-hover:border-[#f5b82e] bg-[#0a0907]' : 'border-white/8 bg-[#66635e]/40'
                    }`}
                  >
                    {unlocked ? (
                      <img
                        src={bg.src}
                        alt={cg.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                        style={{ filter: bg.filter }}
                      />
                    ) : (
                      <GoldStarMark className="w-16 h-16" color="#d6d3cd" fillOpacity={0.3} />
                    )}
                  </div>
                  <p className="mt-2 text-xs sm:text-[13px] font-medium text-[#e8e0d4]">
                    {unlocked ? cg.title : `Locked · ${cg.chapter}`}
                  </p>
                </button>
              );
            })}
          </div>
        )}
      </FullGoldShell>
    );
  }

  if (overlay === 'settings') {
    const SliderRow: React.FC<{
      label: string;
      value: number;
      min?: number;
      max?: number;
      step?: number;
      format: (v: number) => string;
      onChange: (v: number) => void;
    }> = ({ label, value, min = 0, max = 1, step = 0.05, format, onChange }) => (
      <div className="py-3.5 border-b border-[#d49419]/20">
        <div className="flex items-center justify-between text-sm sm:text-base mb-2">
          <span className="text-[#f5f0e6] font-medium">{label}</span>
          <span className="font-mono-num text-[#f0b438]">{format(value)}</span>
        </div>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="w-full accent-[#eba00b] cursor-pointer"
        />
      </div>
    );

    return (
      <FullGoldShell
        activeTab="settings"
        title="System"
        inGame={inGame}
        onClose={onClose}
        onOpenOverlay={onOpenOverlay}
        onReturnTitle={onReturnTitle}
      >
        <div className="max-w-xl mx-auto w-full space-y-1 my-auto">
          <SliderRow label="Music Volume" value={settings.musicVolume} format={(v) => `${Math.round(v * 100)}%`} onChange={(v) => onUpdateSettings({ ...settings, musicVolume: v })} />
          <SliderRow label="Sound Effects & Ambience" value={settings.sfxVolume} format={(v) => `${Math.round(v * 100)}%`} onChange={(v) => onUpdateSettings({ ...settings, sfxVolume: v })} />
          <SliderRow label="Voice Cadence Blips" value={settings.voiceVolume} format={(v) => `${Math.round(v * 100)}%`} onChange={(v) => onUpdateSettings({ ...settings, voiceVolume: v })} />
          <SliderRow label="Text Speed" min={20} max={95} step={5} value={settings.textSpeed} format={(v) => `${v} ch/s`} onChange={(v) => onUpdateSettings({ ...settings, textSpeed: v })} />
          <SliderRow label="Auto-Play Delay" min={1200} max={5000} step={200} value={settings.autoDelayMs} format={(v) => `${(v / 1000).toFixed(1)}s`} onChange={(v) => onUpdateSettings({ ...settings, autoDelayMs: v })} />

          <div className="flex items-center justify-between py-4 border-b border-[#d49419]/20">
            <div>
              <p className="text-sm sm:text-base font-medium text-[#f5f0e6]">Reduce Motion</p>
              <p className="text-xs text-[#aba295]">Calms camera pans, screen shakes, and particle drift.</p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={settings.reduceMotion}
              onClick={() => onUpdateSettings({ ...settings, reduceMotion: !settings.reduceMotion })}
              className={`px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                settings.reduceMotion ? 'bg-[#eb9e0b] text-[#110e0a]' : 'bg-[#1c1813] border border-[#6e675c] text-[#d6cec2]'
              }`}
            >
              {settings.reduceMotion ? 'On' : 'Off'}
            </button>
          </div>

          <div className="pt-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-4 text-xs sm:text-sm">
              <button type="button" onClick={onRestart} className="text-[#c8c0b4] hover:text-[#f5b82e] cursor-pointer">
                Restart Prologue
              </button>
              <button type="button" onClick={() => onOpenOverlay('credits')} className="text-[#c8c0b4] hover:text-[#f5b82e] cursor-pointer">
                Credits
              </button>
            </div>

            {!confirmReset ? (
              <button type="button" onClick={() => setConfirmReset(true)} className="text-xs text-rose-300 hover:text-rose-200 underline cursor-pointer">
                Reset all saved data
              </button>
            ) : (
              <div className="flex flex-wrap items-center gap-2.5 p-2.5 bg-rose-950/60 border border-rose-500/45">
                <span className="text-xs text-rose-100">Erase all saves?</span>
                <button
                  type="button"
                  onClick={() => {
                    onResetAllData();
                    setConfirmReset(false);
                  }}
                  className="px-3 py-1 bg-rose-500 text-white text-xs font-semibold cursor-pointer"
                >
                  Confirm
                </button>
                <button type="button" onClick={() => setConfirmReset(false)} className="px-3 py-1 bg-[#1f1c18] text-[#e6dfd2] text-xs cursor-pointer">
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      </FullGoldShell>
    );
  }

  if (overlay === 'credits') {
    return (
      <FullGoldShell
        activeTab="settings"
        title={OVERLAY_TITLES.credits ?? 'Credits'}
        inGame={inGame}
        onClose={onClose}
        onOpenOverlay={onOpenOverlay}
        onReturnTitle={onReturnTitle}
      >
        <div className="max-w-lg mx-auto w-full space-y-5 text-sm sm:text-base text-[#e6dfd2] leading-relaxed text-center my-auto">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#e6b34c]">Story, Direction &amp; Architecture</p>
            <p className="text-white font-medium mt-1">Project UNIVERSAL Development Studio</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#e6b34c]">Key Art &amp; Character Illustrations</p>
            <p className="text-white font-medium mt-1">Original painted anime environments &amp; hand-inked character cast</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#e6b34c]">Original Audio</p>
            <p className="text-white font-medium mt-1">Real-time synthesized soundtrack, ambience &amp; sound effects</p>
          </div>
          <p className="pt-4 border-t border-[#d49419]/25 text-xs text-[#aba295]">
            All saves, settings, relationships, and gallery unlocks are stored locally in your browser. Synced native Ren’Py project files live in the repository.
          </p>
        </div>
      </FullGoldShell>
    );
  }

  return null;
};
