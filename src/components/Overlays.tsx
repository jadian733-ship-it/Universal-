import React, { useState } from 'react';
import { Trash2, X } from 'lucide-react';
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
  onLoadSlot: (slot: SaveSlot) => void;
  onDeleteSlot: (slotId: number) => void;
  onUpdateSettings: (next: GameSettings) => void;
  onJumpChapter: (chapterId: ChapterId) => void;
  onOpenOverlay: (overlay: ActiveOverlay) => void;
  onReturnTitle: () => void;
  onRestart: () => void;
  onResetAllData: () => void;
}

const ModalFrame: React.FC<{
  title: string;
  subtitle?: string;
  onClose: () => void;
  maxWidth?: string;
  children: React.ReactNode;
}> = ({ title, subtitle, onClose, maxWidth = 'max-w-4xl', children }) => (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-[#040711]/82 p-3 sm:p-6"
    role="dialog"
    aria-modal="true"
    aria-label={title}
    onClick={onClose}
  >
    <div
      className={`w-full ${maxWidth} max-h-[88vh] flex flex-col rounded-xl bg-[#0d1426] border border-slate-200/15 shadow-2xl overflow-hidden anim-fade-up`}
      onClick={(e) => e.stopPropagation()}
    >
      <header className="flex items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-slate-200/10 bg-[#090f1d]">
        <div className="min-w-0">
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-white truncate">
            {title}
          </h2>
          {subtitle && (
            <p className="text-xs sm:text-sm text-slate-400 mt-0.5 truncate">{subtitle}</p>
          )}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close panel"
          className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
        >
          <X className="w-5 h-5" />
        </button>
      </header>
      <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-5">{children}</div>
    </div>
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

  if (overlay === 'none') return null;

  if (overlay === 'pause') {
    return (
      <ModalFrame title="Paused" subtitle={`${CHAPTERS.find((c) => c.id === progress.currentChapterId)?.title ?? ''} · ${progress.playerName}`} onClose={onClose} maxWidth="max-w-md">
        <div className="flex flex-col gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="w-full px-5 py-3 rounded-lg bg-[#f8fafc] text-[#090d19] font-semibold text-sm hover:bg-sky-100 transition-colors cursor-pointer"
          >
            Resume Story
          </button>
          <div className="grid grid-cols-2 gap-2.5 mt-1">
            <button type="button" onClick={() => onOpenOverlay('save')} className="px-4 py-2.5 rounded-lg bg-slate-800/80 border border-slate-600/40 text-slate-100 text-sm hover:bg-slate-700 cursor-pointer">
              Save Game
            </button>
            <button type="button" onClick={() => onOpenOverlay('load')} className="px-4 py-2.5 rounded-lg bg-slate-800/80 border border-slate-600/40 text-slate-100 text-sm hover:bg-slate-700 cursor-pointer">
              Load Game
            </button>
            <button type="button" onClick={() => onOpenOverlay('journal')} className="px-4 py-2.5 rounded-lg bg-slate-800/80 border border-slate-600/40 text-slate-100 text-sm hover:bg-slate-700 cursor-pointer">
              Journal
            </button>
            <button type="button" onClick={() => onOpenOverlay('gallery')} className="px-4 py-2.5 rounded-lg bg-slate-800/80 border border-slate-600/40 text-slate-100 text-sm hover:bg-slate-700 cursor-pointer">
              CG Gallery
            </button>
            <button type="button" onClick={() => onOpenOverlay('chapters')} className="px-4 py-2.5 rounded-lg bg-slate-800/80 border border-slate-600/40 text-slate-100 text-sm hover:bg-slate-700 cursor-pointer">
              Chapters
            </button>
            <button type="button" onClick={() => onOpenOverlay('settings')} className="px-4 py-2.5 rounded-lg bg-slate-800/80 border border-slate-600/40 text-slate-100 text-sm hover:bg-slate-700 cursor-pointer">
              Settings
            </button>
          </div>
          <div className="border-t border-slate-700/60 mt-3 pt-3 flex items-center justify-between gap-2 text-sm">
            <button type="button" onClick={onRestart} className="px-3 py-2 text-slate-300 hover:text-amber-300 cursor-pointer">
              Restart Prologue
            </button>
            <button type="button" onClick={onReturnTitle} className="px-3 py-2 text-slate-300 hover:text-rose-300 cursor-pointer">
              Title Screen
            </button>
          </div>
        </div>
      </ModalFrame>
    );
  }

  if (overlay === 'save' || overlay === 'load') {
    const isSave = overlay === 'save';
    return (
      <ModalFrame
        title={isSave ? 'Save Game' : 'Load Game'}
        subtitle={isSave ? 'Choose a local slot to save your progress.' : 'Resume from an auto-save or manual slot.'}
        onClose={onClose}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {saveSlots.map((slot, idx) => {
            const isAuto = idx === 0;
            const bg = slot ? BACKGROUNDS[slot.bgId] : null;
            return (
              <div
                key={idx}
                className="flex gap-3 p-3.5 rounded-lg bg-[#121b33] border border-slate-200/10 hover:border-sky-300/40 transition-colors"
              >
                <div className="w-24 sm:w-28 h-16 sm:h-20 rounded-md overflow-hidden bg-slate-900 shrink-0 relative">
                  {bg ? (
                    <img
                      src={bg.src}
                      alt={slot?.locationLabel ?? ''}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                      style={{ filter: bg.filter }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs text-slate-500">
                      Empty
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                      <span className="font-medium text-slate-200">
                        {isAuto ? 'Auto-Save' : `Slot ${idx}`}
                      </span>
                      <span className="font-mono-num truncate">
                        {slot ? slot.timestamp : 'Available'}
                      </span>
                    </div>
                    {slot ? (
                      <>
                        <p className="text-sm font-medium text-white truncate mt-0.5">
                          {slot.chapterTitle}
                        </p>
                        <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">
                          {slot.previewText}
                        </p>
                      </>
                    ) : (
                      <p className="text-xs text-slate-500 mt-1">
                        No save recorded in this slot yet.
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    {isSave && !isAuto && inGame && (
                      <button
                        type="button"
                        onClick={() => onSaveSlot(idx)}
                        className="px-3 py-1 rounded bg-sky-400/20 text-sky-200 hover:bg-sky-400/30 text-xs font-medium cursor-pointer"
                      >
                        {slot ? 'Overwrite' : 'Save Here'}
                      </button>
                    )}
                    {!isSave && slot && (
                      <button
                        type="button"
                        onClick={() => onLoadSlot(slot)}
                        className="px-3 py-1 rounded bg-[#f8fafc] text-[#090d19] hover:bg-sky-100 text-xs font-semibold cursor-pointer"
                      >
                        Load
                      </button>
                    )}
                    {slot && (
                      <button
                        type="button"
                        onClick={() => onDeleteSlot(idx)}
                        aria-label={`Delete slot ${idx}`}
                        className="ml-auto p-1 rounded text-slate-500 hover:text-rose-300 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </ModalFrame>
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
      <div className="py-3 border-b border-slate-200/10">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="text-slate-100 font-medium">{label}</span>
          <span className="font-mono-num text-slate-300">{format(value)}</span>
        </div>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="w-full accent-sky-300 cursor-pointer"
        />
      </div>
    );

    return (
      <ModalFrame title="Settings" subtitle="Audio channels, dialogue pace, and motion preferences." onClose={onClose} maxWidth="max-w-xl">
        <div className="space-y-1">
          <SliderRow
            label="Music Volume"
            value={settings.musicVolume}
            format={(v) => `${Math.round(v * 100)}%`}
            onChange={(v) => onUpdateSettings({ ...settings, musicVolume: v })}
          />
          <SliderRow
            label="Sound Effects & Ambience"
            value={settings.sfxVolume}
            format={(v) => `${Math.round(v * 100)}%`}
            onChange={(v) => onUpdateSettings({ ...settings, sfxVolume: v })}
          />
          <SliderRow
            label="Voice Cadence Blips"
            value={settings.voiceVolume}
            format={(v) => `${Math.round(v * 100)}%`}
            onChange={(v) => onUpdateSettings({ ...settings, voiceVolume: v })}
          />
          <SliderRow
            label="Text Speed"
            min={20}
            max={95}
            step={5}
            value={settings.textSpeed}
            format={(v) => `${v} ch/s`}
            onChange={(v) => onUpdateSettings({ ...settings, textSpeed: v })}
          />
          <SliderRow
            label="Auto-Play Delay"
            min={1200}
            max={5000}
            step={200}
            value={settings.autoDelayMs}
            format={(v) => `${(v / 1000).toFixed(1)}s`}
            onChange={(v) => onUpdateSettings({ ...settings, autoDelayMs: v })}
          />

          <div className="flex items-center justify-between py-4 border-b border-slate-200/10">
            <div>
              <p className="text-sm font-medium text-slate-100">Reduce Motion</p>
              <p className="text-xs text-slate-400">Calms camera pans, screen shakes, and particle drift.</p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={settings.reduceMotion}
              onClick={() => onUpdateSettings({ ...settings, reduceMotion: !settings.reduceMotion })}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                settings.reduceMotion ? 'bg-sky-400 text-slate-950' : 'bg-slate-800 text-slate-300'
              }`}
            >
              {settings.reduceMotion ? 'On' : 'Off'}
            </button>
          </div>

          <div className="pt-4">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="text-xs text-rose-300 hover:text-rose-200 underline cursor-pointer"
              >
                Reset all saved games and unlocked gallery items
              </button>
            ) : (
              <div className="flex flex-wrap items-center gap-3 p-3 rounded-lg bg-rose-950/50 border border-rose-500/40">
                <span className="text-xs text-rose-100">Erase all local saves and CG unlocks?</span>
                <button
                  type="button"
                  onClick={() => {
                    onResetAllData();
                    setConfirmReset(false);
                  }}
                  className="px-3 py-1 rounded bg-rose-500 text-white text-xs font-semibold cursor-pointer"
                >
                  Confirm Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-3 py-1 rounded bg-slate-800 text-slate-200 text-xs cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      </ModalFrame>
    );
  }

  if (overlay === 'log') {
    return (
      <ModalFrame title="Dialogue History" subtitle="Recent lines from your current playthrough." onClose={onClose} maxWidth="max-w-2xl">
        {progress.log.length === 0 ? (
          <p className="text-sm text-slate-400">No dialogue recorded yet.</p>
        ) : (
          <div className="space-y-4">
            {[...progress.log].reverse().map((entry, idx) => (
              <div key={`${entry.nodeId}-${idx}`} className="pb-3 border-b border-slate-200/10 last:border-0">
                {entry.speaker && (
                  <p className="text-xs font-bold tracking-[0.14em] mb-1" style={{ color: entry.speakerColor }}>
                    {entry.speaker}
                  </p>
                )}
                <p
                  className={`text-sm leading-relaxed ${
                    entry.delivery === 'thought'
                      ? 'font-thought italic text-[#c4d2e8]'
                      : entry.delivery === 'whisper'
                      ? 'italic text-slate-300'
                      : entry.delivery === 'shout'
                      ? 'font-bold text-white'
                      : 'text-slate-100'
                  }`}
                >
                  {entry.text}
                </p>
              </div>
            ))}
          </div>
        )}
      </ModalFrame>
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
      <ModalFrame title="Phone" subtitle={`Messages · ${progress.playerName}`} onClose={onClose} maxWidth="max-w-lg">
        <div className="space-y-4">
          {threads.map((thread) => (
            <div key={thread.id} className="rounded-xl bg-[#111a30] border border-slate-200/10 overflow-hidden">
              <div className="px-4 py-2.5 bg-[#090f1d] border-b border-slate-200/10 flex items-center justify-between">
                <span className="font-display text-xs font-bold tracking-[0.14em]" style={{ color: thread.sender.signatureColor }}>
                  {thread.sender.displayName}
                </span>
                <span className="text-[11px] text-slate-400">{thread.sender.role.split('·')[0].trim()}</span>
              </div>
              <div className="p-3.5 space-y-2">
                {thread.messages.map((m, i) => (
                  <div key={i} className={`flex flex-col ${m.fromMe ? 'items-end' : 'items-start'}`}>
                    <div
                      className={`max-w-[85%] px-3.5 py-2 rounded-2xl text-xs sm:text-sm leading-snug ${
                        m.fromMe
                          ? 'bg-sky-500/20 border border-sky-300/35 text-white rounded-br-sm'
                          : 'bg-slate-800/85 border border-slate-200/10 text-slate-100 rounded-bl-sm'
                      }`}
                    >
                      {m.text}
                    </div>
                    <span className="text-[10px] text-slate-500 mt-0.5 mx-1">{m.time}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </ModalFrame>
    );
  }

  if (overlay === 'journal') {
    return (
      <ModalFrame
        title="Journal & Profiles"
        subtitle={`Player: ${progress.playerName} · ${progress.clues.length} clues discovered`}
        onClose={onClose}
      >
        <div className="flex items-center gap-1 p-1 bg-slate-900/90 rounded-lg mb-5 w-fit">
          {(['characters', 'clues', 'recap'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setJournalTab(tab)}
              className={`px-4 py-1.5 rounded-md text-xs font-semibold capitalize transition-colors cursor-pointer ${
                journalTab === tab
                  ? 'bg-[#f8fafc] text-[#090d19]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {tab === 'characters' ? 'Characters & Bonds' : tab === 'clues' ? 'Evidence' : 'Story Recap'}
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
                <article key={charId} className="p-4 rounded-lg bg-[#121b33] border border-slate-200/10">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-base font-semibold" style={{ color: p.signatureColor }}>
                      {p.name}
                    </h3>
                    <span className="text-xs text-slate-400">{p.eyeColor} eyes</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">{p.role}</p>
                  <p className="text-xs text-slate-200/90 mt-2.5 leading-relaxed">{p.summary}</p>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                    <strong className="text-slate-200 font-medium">Arc:</strong> {p.arc}
                  </p>
                  <div className="mt-3 pt-2.5 border-t border-slate-200/10 space-y-2">
                    <div>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-slate-300">{getRelationshipStage(score)}</span>
                        <span className="font-mono-num text-slate-200">{score}</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{ width: `${pct}%`, backgroundColor: p.signatureColor }}
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-[11px] text-slate-400">
                      <div className="flex items-center justify-between">
                        <span>Trust</span>
                        <span className="font-mono-num text-slate-200">{progress.trust?.[charId] ?? 0}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Chemistry</span>
                        <span className="font-mono-num text-slate-200">{progress.chemistry?.[charId] ?? 0}</span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {journalTab === 'clues' && (
          <div className="space-y-3">
            {Object.values(CLUE_CATALOG).map((clue) => {
              const found = progress.clues.includes(clue.id);
              return (
                <div
                  key={clue.id}
                  className={`p-4 rounded-lg border ${
                    found
                      ? 'bg-[#121b33] border-sky-300/25'
                      : 'bg-slate-900/40 border-slate-700/30 opacity-60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                    <span>{clue.chapterFound} · {clue.tag}</span>
                    <span className={found ? 'text-emerald-300' : 'text-slate-500'}>
                      {found ? 'Discovered' : 'Undiscovered'}
                    </span>
                  </div>
                  <h3 className="font-display text-base font-semibold text-white mt-1">
                    {found ? clue.title : 'Locked Case Note'}
                  </h3>
                  <p className="text-sm text-slate-300 mt-1">
                    {found ? clue.detail : 'Continue investigating Flight Aether 409 to unlock this note.'}
                  </p>
                </div>
              );
            })}
          </div>
        )}

        {journalTab === 'recap' && (
          <div className="space-y-3">
            {progress.recap.length === 0 ? (
              <p className="text-sm text-slate-400">Your story recap will fill automatically as key scenes unfold.</p>
            ) : (
              progress.recap.map((line, i) => (
                <div key={i} className="flex gap-3 pb-3 border-b border-slate-200/10 last:border-0 text-sm">
                  <span className="font-mono-num text-xs text-slate-400 pt-0.5">{String(i + 1).padStart(2, '0')}</span>
                  <p className="text-slate-100 leading-relaxed">{line}</p>
                </div>
              ))
            )}
          </div>
        )}
      </ModalFrame>
    );
  }

  if (overlay === 'gallery') {
    const activeCg = CG_GALLERY.find((c) => c.id === selectedCgId);
    return (
      <ModalFrame
        title="CG Gallery"
        subtitle={`${meta.unlockedCgs.length} of ${CG_GALLERY.length} scenes unlocked`}
        onClose={() => {
          setSelectedCgId(null);
          onClose();
        }}
      >
        {activeCg ? (
          <div>
            <button
              type="button"
              onClick={() => setSelectedCgId(null)}
              className="text-xs text-sky-300 hover:underline mb-3 cursor-pointer"
            >
              ← Back to Gallery
            </button>
            <div className="rounded-lg overflow-hidden border border-slate-200/15">
              <img
                src={BACKGROUNDS[activeCg.bgId].src}
                alt={activeCg.title}
                referrerPolicy="no-referrer"
                className="w-full aspect-video object-cover"
                style={{ filter: BACKGROUNDS[activeCg.bgId].filter }}
              />
            </div>
            <h3 className="font-display text-lg font-semibold text-white mt-3">{activeCg.title}</h3>
            <p className="text-xs text-slate-400 mt-0.5">{activeCg.chapter}</p>
            <p className="text-sm text-slate-200 mt-2">{activeCg.caption}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CG_GALLERY.map((cg) => {
              const unlocked = meta.unlockedCgs.includes(cg.id);
              const bg = BACKGROUNDS[cg.bgId];
              return (
                <button
                  key={cg.id}
                  type="button"
                  disabled={!unlocked}
                  onClick={() => unlocked && setSelectedCgId(cg.id)}
                  className={`text-left rounded-lg overflow-hidden border transition-all ${
                    unlocked
                      ? 'bg-[#121b33] border-slate-200/15 hover:border-sky-300/60 cursor-pointer'
                      : 'bg-slate-900/60 border-slate-800 opacity-60 cursor-not-allowed'
                  }`}
                >
                  <div className="aspect-video w-full bg-slate-950 overflow-hidden relative">
                    {unlocked ? (
                      <img
                        src={bg.src}
                        alt={cg.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                        style={{ filter: bg.filter }}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-xs text-slate-500">
                        Locked · {cg.chapter}
                      </div>
                    )}
                  </div>
                  <div className="p-3">
                    <p className="text-xs text-slate-400">{cg.chapter}</p>
                    <p className="text-sm font-medium text-white truncate mt-0.5">
                      {unlocked ? cg.title : 'Scene Not Yet Reached'}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </ModalFrame>
    );
  }

  if (overlay === 'chapters') {
    return (
      <ModalFrame title="Chapter Selection" subtitle="Jump directly into any section of UNIVERSAL." onClose={onClose}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {CHAPTERS.map((chap) => {
            const bg = BACKGROUNDS[chap.defaultBg];
            const visited = meta.reachedChapters.includes(chap.id);
            return (
              <button
                key={chap.id}
                type="button"
                onClick={() => onJumpChapter(chap.id)}
                className="group text-left rounded-lg overflow-hidden bg-[#121b33] border border-slate-200/10 hover:border-sky-300/50 transition-all cursor-pointer flex flex-col"
              >
                <div className="h-28 w-full overflow-hidden relative">
                  <img
                    src={bg.src}
                    alt={chap.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    style={{ filter: bg.filter }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121b33] via-transparent to-transparent" />
                </div>
                <div className="px-4 py-3 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span style={{ color: chap.accentColor }} className="font-semibold">
                        {chap.numberLabel}
                      </span>
                      {visited && <span>Visited</span>}
                    </div>
                    <h3 className="font-display text-base font-semibold text-white mt-0.5">
                      {chap.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">{chap.subtitle}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </ModalFrame>
    );
  }

  if (overlay === 'credits') {
    return (
      <ModalFrame title="Credits" subtitle="UNIVERSAL — Interactive Anime Visual Novel" onClose={onClose} maxWidth="max-w-lg">
        <div className="space-y-4 text-sm text-slate-200 leading-relaxed">
          <div>
            <p className="text-xs text-slate-400">Story, Direction &amp; Architecture</p>
            <p className="text-white font-medium mt-0.5">Project UNIVERSAL Development Studio</p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Key Art &amp; Environments</p>
            <p className="text-white font-medium mt-0.5">Bespoke anime background paintings &amp; SVG character rigs</p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Original Audio</p>
            <p className="text-white font-medium mt-0.5">Real-time Web Audio synthesized soundtrack, ambience &amp; effects</p>
          </div>
          <div className="pt-3 border-t border-slate-200/10 text-xs text-slate-400">
            All saves, settings, relationship scores, and unlocked CGs are stored locally in your browser. Documentation and external Ren’Py packaging notes are provided inside the project docs folder.
          </div>
        </div>
      </ModalFrame>
    );
  }

  if (overlay === 'ending' && ending) {
    const featured = CHARACTERS[ending.featuredCharacter];
    return (
      <ModalFrame title={ending.title} subtitle={ending.epilogueTag} onClose={onReturnTitle} maxWidth="max-w-xl">
        <div className="space-y-5">
          <div className="rounded-lg overflow-hidden border border-slate-200/15">
            <img
              src={BACKGROUNDS.cg_rooftop_dawn.src}
              alt="Dawn horizon epilogue"
              referrerPolicy="no-referrer"
              className="w-full h-48 object-cover"
              style={{ filter: BACKGROUNDS.cg_rooftop_dawn.filter }}
            />
          </div>
          <p className="text-sm text-slate-100 leading-relaxed">{ending.summary}</p>
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="p-3 rounded-lg bg-[#121b33] border border-slate-200/10">
              <p className="text-xs text-slate-400">Clues</p>
              <p className="font-mono-num text-lg font-semibold text-white mt-0.5">
                {progress.clues.length}/{Object.keys(CLUE_CATALOG).length}
              </p>
            </div>
            <div className="p-3 rounded-lg bg-[#121b33] border border-slate-200/10">
              <p className="text-xs text-slate-400">Endings</p>
              <p className="font-mono-num text-lg font-semibold text-white mt-0.5">
                {meta.endingsUnlocked.length}/4
              </p>
            </div>
            <div className="p-3 rounded-lg bg-[#121b33] border border-slate-200/10">
              <p className="text-xs text-slate-400">Closest Bond</p>
              <p className="text-sm font-semibold mt-1 truncate" style={{ color: featured.signatureColor }}>
                {featured.name.split(' ')[0]}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={onRestart}
              className="flex-1 px-5 py-3 rounded-lg bg-[#f8fafc] text-[#090d19] font-semibold text-sm hover:bg-sky-100 cursor-pointer"
            >
              Play Again
            </button>
            <button
              type="button"
              onClick={() => onOpenOverlay('chapters')}
              className="px-5 py-3 rounded-lg bg-slate-800 text-slate-100 text-sm hover:bg-slate-700 cursor-pointer"
            >
              Chapter Select
            </button>
            <button
              type="button"
              onClick={onReturnTitle}
              className="px-5 py-3 rounded-lg bg-slate-900 border border-slate-700 text-slate-200 text-sm hover:bg-slate-800 cursor-pointer"
            >
              Title
            </button>
          </div>
        </div>
      </ModalFrame>
    );
  }

  return null;
};
