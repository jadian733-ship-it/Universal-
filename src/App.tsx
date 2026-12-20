import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Eye } from 'lucide-react';
import { DialogueBox } from './components/DialogueBox';
import { InteractionOverlay } from './components/InteractionOverlay';
import { Overlays } from './components/Overlays';
import { SceneStage } from './components/SceneStage';
import { TitleScreen } from './components/TitleScreen';
import { CG_GALLERY } from './game/assets';
import { audioEngine } from './game/audio';
import {
  appendLogEntry,
  applyChoice,
  applyNodeSideEffects,
  computeEnding,
  createInitialProgress,
  DEFAULT_PLAYER_NAME,
  DEFAULT_SETTINGS,
  deserializeSave,
  formatDialogueText,
  getAvailableChoices,
  resolveNextNodeId,
  sanitizePlayerName,
  serializeSave,
} from './game/engine';
import { ALL_NODES, CHAPTERS, CLUE_CATALOG, NODE_MAP } from './game/story';
import type {
  ActiveOverlay,
  AmbienceId,
  BackgroundId,
  ChapterId,
  CharacterOnStage,
  ChoiceOption,
  EndingResult,
  GameProgress,
  GameSettings,
  HotspotItem,
  InteractionSequenceId,
  MusicTrackId,
  ParticleMode,
  PersistentMeta,
  SaveSlot,
} from './game/types';

const STORAGE_SETTINGS_KEY = 'universal_vn_settings_v1';
const STORAGE_META_KEY = 'universal_vn_meta_v1';
const STORAGE_SLOT_PREFIX = 'universal_vn_slot_v1_';
const TOTAL_SLOTS = 13; // 0 = auto, 1..6 = Page 1, 7..12 = Page 2

function loadInitialSettings(): GameSettings {
  try {
    const raw = localStorage.getItem(STORAGE_SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...(JSON.parse(raw) as Partial<GameSettings>) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

function loadInitialMeta(): PersistentMeta {
  try {
    const raw = localStorage.getItem(STORAGE_META_KEY);
    if (!raw) {
      return { unlockedCgs: [], reachedChapters: ['prologue'], endingsUnlocked: [], lastSlotId: null };
    }
    const parsed = JSON.parse(raw) as Partial<PersistentMeta>;
    return {
      unlockedCgs: Array.isArray(parsed.unlockedCgs) ? parsed.unlockedCgs : [],
      reachedChapters: Array.isArray(parsed.reachedChapters) ? parsed.reachedChapters : ['prologue'],
      endingsUnlocked: Array.isArray(parsed.endingsUnlocked) ? parsed.endingsUnlocked : [],
      lastSlotId: typeof parsed.lastSlotId === 'number' ? parsed.lastSlotId : null,
    };
  } catch {
    return { unlockedCgs: [], reachedChapters: ['prologue'], endingsUnlocked: [], lastSlotId: null };
  }
}

function loadAllSlots(): Array<SaveSlot | null> {
  const slots: Array<SaveSlot | null> = [];
  for (let i = 0; i < TOTAL_SLOTS; i++) {
    try {
      const raw = localStorage.getItem(`${STORAGE_SLOT_PREFIX}${i}`);
      slots.push(raw ? deserializeSave(raw) : null);
    } catch {
      slots.push(null);
    }
  }
  return slots;
}

function deriveVisualState(nodeId: string): {
  bg: BackgroundId;
  locationLabel: string;
  timeLabel: string;
  characters: CharacterOnStage[];
  music: MusicTrackId;
  ambience: AmbienceId;
  particles: ParticleMode;
} {
  let bg: BackgroundId = 'hospital_room';
  let locationLabel = '';
  let timeLabel = '';
  let characters: CharacterOnStage[] = [];
  let music: MusicTrackId = 'hospital';
  let ambience: AmbienceId = 'none';
  let particles: ParticleMode = 'none';

  const targetNode = NODE_MAP[nodeId];
  if (!targetNode) {
    return { bg, locationLabel, timeLabel, characters, music, ambience, particles };
  }

  for (const node of ALL_NODES) {
    if (node.chapterId !== targetNode.chapterId) continue;
    if (node.bg) bg = node.bg;
    if (node.locationLabel !== undefined) locationLabel = node.locationLabel;
    if (node.timeLabel !== undefined) timeLabel = node.timeLabel;
    if (node.characters !== undefined) characters = node.characters;
    if (node.music) music = node.music;
    if (node.ambience) ambience = node.ambience;
    if (node.particles !== undefined) particles = node.particles;
    if (node.id === nodeId) break;
  }

  return { bg, locationLabel, timeLabel, characters, music, ambience, particles };
}

export default function App() {
  const [settings, setSettings] = useState<GameSettings>(() => loadInitialSettings());
  const [meta, setMeta] = useState<PersistentMeta>(() => loadInitialMeta());
  const [saveSlots, setSaveSlots] = useState<Array<SaveSlot | null>>(() => loadAllSlots());
  const [screen, setScreen] = useState<'title' | 'playing'>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') return 'playing';
    }
    return 'title';
  });
  const [overlay, setOverlay] = useState<ActiveOverlay>('none');
  const [progress, setProgress] = useState<GameProgress>(() =>
    createInitialProgress('prologue', 'p_001', DEFAULT_PLAYER_NAME, loadInitialMeta())
  );
  const [typedCount, setTypedCount] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const [skipMode, setSkipMode] = useState(false);
  const [hideUi, setHideUi] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [chapterBanner, setChapterBanner] = useState<{ label: string; title: string } | null>(null);
  const [toastText, setToastText] = useState<string | null>(null);
  const [endingResult, setEndingResult] = useState<EndingResult | null>(null);
  const [activeInteraction, setActiveInteraction] = useState<InteractionSequenceId | null>(null);
  const [fxKey, setFxKey] = useState('init');
  const [historyStack, setHistoryStack] = useState<GameProgress[]>([]);

  const lastBlipRef = useRef(0);
  const prevChapterRef = useRef<ChapterId | null>(null);
  const prevCluesRef = useRef<Set<string>>(new Set());
  const prevSavedNodeRef = useRef<string | null>(null);
  const playedInteractionsRef = useRef<Set<string>>(new Set());

  const currentNode = NODE_MAP[progress.currentNodeId] ?? ALL_NODES[0];
  const fullText = useMemo(
    () => formatDialogueText(currentNode, progress.playerName),
    [currentNode, progress.playerName]
  );
  const isTyping = typedCount < fullText.length;
  const displayedText = fullText.slice(0, typedCount);
  const availableChoices = useMemo(
    () => getAvailableChoices(currentNode.choices, progress),
    [currentNode.choices, progress]
  );

  const stageState = useMemo(() => deriveVisualState(currentNode.id), [currentNode.id]);

  // Sync body state attribute for accessibility & verification
  useEffect(() => {
    document.body.dataset.state =
      screen === 'title' ? 'title' :
      overlay === 'ending' ? 'gameover' :
      overlay !== 'none' ? 'paused' :
      'playing';
  }, [screen, overlay]);

  // Sync audio volume settings
  useEffect(() => {
    audioEngine.updateSettings({
      musicVolume: isMuted ? 0 : settings.musicVolume,
      sfxVolume: isMuted ? 0 : settings.sfxVolume,
      voiceVolume: isMuted ? 0 : settings.voiceVolume,
    });
    try {
      localStorage.setItem(STORAGE_SETTINGS_KEY, JSON.stringify(settings));
    } catch {
      // ignore storage quota errors
    }
  }, [settings, isMuted]);

  // Persist meta unlocks
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_META_KEY, JSON.stringify(meta));
    } catch {
      // ignore
    }
  }, [meta]);

  // Drive music and ambience cleanly
  useEffect(() => {
    if (screen === 'title') {
      audioEngine.playMusic('menu');
      audioEngine.playAmbience('outdoor');
      return;
    }
    audioEngine.playMusic(stageState.music);
    audioEngine.playAmbience(stageState.ambience);
  }, [screen, stageState.music, stageState.ambience]);

  // Unlock main menu soundtrack smoothly on first user interaction
  useEffect(() => {
    const unlockOnce = () => {
      audioEngine.unlock();
      window.removeEventListener('pointerdown', unlockOnce);
      window.removeEventListener('keydown', unlockOnce);
    };
    window.addEventListener('pointerdown', unlockOnce, { passive: true });
    window.addEventListener('keydown', unlockOnce, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlockOnce);
      window.removeEventListener('keydown', unlockOnce);
    };
  }, []);

  // Show toast helper
  const showToast = useCallback((message: string) => {
    setToastText(message);
    window.setTimeout(() => {
      setToastText((prev) => (prev === message ? null : prev));
    }, 2600);
  }, []);

  // Save helper
  const writeSaveSlot = useCallback(
    (slotId: number, targetProgress: GameProgress, quiet = false) => {
      const chap = CHAPTERS.find((c) => c.id === targetProgress.currentChapterId);
      const node = NODE_MAP[targetProgress.currentNodeId];
      const visual = deriveVisualState(targetProgress.currentNodeId);
      const slot: SaveSlot = {
        slotId,
        label: slotId === 0 ? 'Auto-Save' : `Slot ${slotId}`,
        timestamp: new Date().toLocaleString([], {
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
        chapterTitle: chap ? `${chap.numberLabel}: ${chap.title}` : 'UNIVERSAL',
        locationLabel: visual.locationLabel || 'Harbor Bay',
        previewText: node ? formatDialogueText(node, targetProgress.playerName).slice(0, 72) : '',
        bgId: visual.bg,
        progress: targetProgress,
      };
      try {
        localStorage.setItem(`${STORAGE_SLOT_PREFIX}${slotId}`, serializeSave(slot));
      } catch {
        // ignore quota error
      }
      setSaveSlots((prev) => {
        const next = [...prev];
        next[slotId] = slot;
        return next;
      });
      setMeta((prev) => ({ ...prev, lastSlotId: slotId }));
      if (!quiet) {
        audioEngine.playSfx('save');
        showToast(`Saved to ${slot.label}`);
      }
    },
    [showToast]
  );

  // Trigger chapter banner, node SFX, clue alerts, CG unlocks & autosave on node enter
  useEffect(() => {
    if (screen !== 'playing') return;

    setTypedCount(0);
    setFxKey(`${currentNode.id}-${currentNode.fx ?? 'none'}`);

    const updated = applyNodeSideEffects(progress, currentNode);
    const hasChanges = updated !== progress;
    if (hasChanges) {
      setProgress(updated);
    }

    // Track meta unlocks
    if (currentNode.unlockCg && !meta.unlockedCgs.includes(currentNode.unlockCg)) {
      setMeta((prev) => ({
        ...prev,
        unlockedCgs: Array.from(new Set([...prev.unlockedCgs, currentNode.unlockCg!])),
      }));
    }
    if (!meta.reachedChapters.includes(currentNode.chapterId)) {
      setMeta((prev) => ({
        ...prev,
        reachedChapters: Array.from(new Set([...prev.reachedChapters, currentNode.chapterId])),
      }));
    }

    // Chapter banner
    if (prevChapterRef.current !== currentNode.chapterId) {
      prevChapterRef.current = currentNode.chapterId;
      const chap = CHAPTERS.find((c) => c.id === currentNode.chapterId);
      if (chap) {
        setChapterBanner({ label: chap.numberLabel, title: chap.title });
        window.setTimeout(() => {
          setChapterBanner((curr) => (curr?.title === chap.title ? null : curr));
        }, 3200);
      }
    }

    // Clue alert
    if (currentNode.addClue && !prevCluesRef.current.has(currentNode.addClue)) {
      prevCluesRef.current.add(currentNode.addClue);
      const clue = CLUE_CATALOG[currentNode.addClue];
      if (clue) {
        showToast(`Clue added: ${clue.title}`);
      }
    }

    // Play SFX
    if (currentNode.sfx) {
      audioEngine.playSfx(currentNode.sfx);
    }

    // Play 5-stage physical interaction sequence once per node visit
    if (currentNode.interaction && !playedInteractionsRef.current.has(currentNode.id)) {
      playedInteractionsRef.current.add(currentNode.id);
      setActiveInteraction(currentNode.interaction);
    } else {
      setActiveInteraction(null);
    }

    // Log entry
    setProgress((prev) => {
      const last = prev.log[prev.log.length - 1];
      if (last && last.nodeId === currentNode.id) return prev;
      return {
        ...prev,
        log: appendLogEntry(prev.log, currentNode, prev.playerName),
      };
    });

    // Silent auto-save on scene transitions or choices
    if (prevSavedNodeRef.current !== currentNode.id && (currentNode.bg || currentNode.choices || currentNode.isChapterEnd)) {
      prevSavedNodeRef.current = currentNode.id;
      writeSaveSlot(0, updated, true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentNode.id, screen]);

  // Smooth typewriter ticker
  useEffect(() => {
    if (screen !== 'playing' || overlay !== 'none' || hideUi) return;
    if (!isTyping) return;

    const charDelay = skipMode ? 6 : Math.max(10, Math.round(1000 / settings.textSpeed));
    const timer = window.setTimeout(() => {
      const step = skipMode ? 5 : 1;
      const nextCount = Math.min(fullText.length, typedCount + step);
      setTypedCount(nextCount);

      const now = Date.now();
      if (!skipMode && currentNode.speaker !== 'narrator' && now - lastBlipRef.current > 85) {
        lastBlipRef.current = now;
        audioEngine.playVoiceBlip(currentNode.speaker);
      }
    }, charDelay);

    return () => window.clearTimeout(timer);
  }, [screen, overlay, hideUi, isTyping, typedCount, fullText.length, settings.textSpeed, skipMode, currentNode.speaker]);

  const advanceStory = useCallback(() => {
    audioEngine.unlock();
    if (hideUi) {
      setHideUi(false);
      return;
    }
    if (overlay !== 'none' || activeInteraction) return;

    if (isTyping) {
      setTypedCount(fullText.length);
      return;
    }
    if (currentNode.promptName || availableChoices.length > 0) {
      return;
    }
    if (currentNode.isEnding) {
      const result = computeEnding(progress);
      setEndingResult(result);
      setAutoPlay(false);
      setSkipMode(false);
      setMeta((prev) => ({
        ...prev,
        endingsUnlocked: Array.from(new Set([...prev.endingsUnlocked, result.id])),
      }));
      setProgress((prev) => ({ ...prev, endingReached: result.id }));
      setOverlay('ending');
      return;
    }

    const nextId = resolveNextNodeId(currentNode, NODE_MAP, progress);
    if (nextId && NODE_MAP[nextId]) {
      audioEngine.playSfx('advance');
      setHistoryStack((prev) => [...prev.slice(-39), progress]);
      setProgress((prev) => ({
        ...prev,
        currentChapterId: NODE_MAP[nextId].chapterId,
        currentNodeId: nextId,
      }));
    }
  }, [hideUi, overlay, activeInteraction, isTyping, fullText.length, currentNode, availableChoices.length, progress]);

  const handleRollback = useCallback(() => {
    audioEngine.unlock();
    setHistoryStack((prev) => {
      if (prev.length === 0) return prev;
      const previous = prev[prev.length - 1];
      setAutoPlay(false);
      setSkipMode(false);
      setActiveInteraction(null);
      setProgress(previous);
      audioEngine.playSfx('click');
      return prev.slice(0, -1);
    });
  }, []);

  const handleInspectHotspot = useCallback(
    (hotspot: HotspotItem) => {
      audioEngine.unlock();
      audioEngine.playSfx(hotspot.sfx ?? 'clue');
      setProgress((prev) => {
        const nextHotspots = prev.inspectedHotspots.includes(hotspot.id)
          ? prev.inspectedHotspots
          : [...prev.inspectedHotspots, hotspot.id];
        const nextClues =
          hotspot.clueId && !prev.clues.includes(hotspot.clueId)
            ? [...prev.clues, hotspot.clueId]
            : prev.clues;
        const nextFlags =
          hotspot.flagId && !prev.flags.includes(hotspot.flagId)
            ? [...prev.flags, hotspot.flagId]
            : prev.flags;
        return {
          ...prev,
          inspectedHotspots: nextHotspots,
          clues: nextClues,
          flags: nextFlags,
        };
      });
      showToast(hotspot.comment);
    },
    [showToast]
  );

  // Auto-play & Skip loops
  useEffect(() => {
    if (screen !== 'playing' || overlay !== 'none' || hideUi) return;
    if (currentNode.promptName || availableChoices.length > 0 || currentNode.isEnding) {
      if (autoPlay) setAutoPlay(false);
      if (skipMode) setSkipMode(false);
      return;
    }
    if (isTyping) return;

    if (skipMode) {
      const t = window.setTimeout(advanceStory, 90);
      return () => window.clearTimeout(t);
    }
    if (autoPlay) {
      const t = window.setTimeout(advanceStory, settings.autoDelayMs);
      return () => window.clearTimeout(t);
    }
  }, [screen, overlay, hideUi, isTyping, autoPlay, skipMode, currentNode, availableChoices.length, settings.autoDelayMs, advanceStory]);

  const handleChoice = useCallback(
    (choice: ChoiceOption) => {
      audioEngine.unlock();
      audioEngine.playSfx('choice');
      const nextProgress = applyChoice(progress, currentNode.id, choice);
      const nextNode = NODE_MAP[choice.next];
      if (!nextNode) return;

      const updated: GameProgress = {
        ...nextProgress,
        currentChapterId: nextNode.chapterId,
        currentNodeId: nextNode.id,
      };
      setHistoryStack((prev) => [...prev.slice(-39), progress]);
      setProgress(updated);
      setAutoPlay(false);
      setSkipMode(false);
    },
    [progress, currentNode.id]
  );

  const handleSubmitName = useCallback(
    (rawName: string) => {
      audioEngine.unlock();
      audioEngine.playSfx('choice');
      const cleanName = sanitizePlayerName(rawName);
      const nextId = resolveNextNodeId(currentNode, NODE_MAP, progress);
      setHistoryStack((prev) => [...prev.slice(-39), progress]);
      setProgress((prev) => ({
        ...prev,
        playerName: cleanName,
        currentNodeId: nextId ?? prev.currentNodeId,
      }));
      showToast(`Chart updated: ${cleanName}`);
    },
    [currentNode, progress, showToast]
  );

  const startNewGame = useCallback(() => {
    audioEngine.unlock();
    audioEngine.playSfx('choice');
    prevChapterRef.current = null;
    prevCluesRef.current = new Set();
    prevSavedNodeRef.current = null;
    playedInteractionsRef.current = new Set();
    setActiveInteraction(null);
    setHistoryStack([]);
    setProgress(createInitialProgress('prologue', 'p_001', DEFAULT_PLAYER_NAME, meta));
    setEndingResult(null);
    setOverlay('none');
    setAutoPlay(false);
    setSkipMode(false);
    setHideUi(false);
    setScreen('playing');
  }, [meta]);

  const handleContinue = useCallback(() => {
    audioEngine.unlock();
    const preferred =
      (meta.lastSlotId !== null ? saveSlots[meta.lastSlotId] : null) ??
      saveSlots[0] ??
      saveSlots.find((s) => s !== null);
    if (!preferred) {
      startNewGame();
      return;
    }
    audioEngine.playSfx('click');
    prevCluesRef.current = new Set(preferred.progress.clues);
    prevChapterRef.current = preferred.progress.currentChapterId;
    setProgress(preferred.progress);
    setOverlay('none');
    setHideUi(false);
    setScreen('playing');
  }, [meta.lastSlotId, saveSlots, startNewGame]);

  const handleLoadSlot = useCallback((slot: SaveSlot) => {
    audioEngine.unlock();
    audioEngine.playSfx('click');
    prevCluesRef.current = new Set(slot.progress.clues);
    prevChapterRef.current = slot.progress.currentChapterId;
    setProgress(slot.progress);
    setHistoryStack([]);
    setOverlay('none');
    setHideUi(false);
    setScreen('playing');
  }, []);

  const handleDeleteSlot = useCallback((slotId: number) => {
    try {
      localStorage.removeItem(`${STORAGE_SLOT_PREFIX}${slotId}`);
    } catch {
      // ignore
    }
    setSaveSlots((prev) => {
      const next = [...prev];
      next[slotId] = null;
      return next;
    });
    showToast('Save slot cleared');
  }, [showToast]);

  const handleJumpChapter = useCallback(
    (chapterId: ChapterId) => {
      if (!meta.reachedChapters.includes(chapterId)) {
        showToast('Reach this chapter through the story first');
        return;
      }
      const chap = CHAPTERS.find((c) => c.id === chapterId);
      if (!chap) return;
      audioEngine.unlock();
      audioEngine.playSfx('choice');
      prevChapterRef.current = null;
      setHistoryStack([]);
      setProgress((prev) => ({
        ...createInitialProgress(chapterId, chap.entryNodeId, prev.playerName, meta),
        unlockedCgs: Array.from(new Set([...prev.unlockedCgs, ...meta.unlockedCgs])),
        reachedChapters: Array.from(new Set([...meta.reachedChapters])),
      }));
      setOverlay('none');
      setHideUi(false);
      setScreen('playing');
    },
    [meta, showToast]
  );

  const handleResetAllData = useCallback(() => {
    for (let i = 0; i < TOTAL_SLOTS; i++) {
      try {
        localStorage.removeItem(`${STORAGE_SLOT_PREFIX}${i}`);
      } catch {
        // ignore
      }
    }
    const cleanMeta: PersistentMeta = {
      unlockedCgs: [],
      reachedChapters: ['prologue'],
      endingsUnlocked: [],
      lastSlotId: null,
    };
    setMeta(cleanMeta);
    setSaveSlots(Array(TOTAL_SLOTS).fill(null));
    setSettings(DEFAULT_SETTINGS);
    setProgress(createInitialProgress('prologue', 'p_001', DEFAULT_PLAYER_NAME, cleanMeta));
    showToast('All local progress cleared');
  }, [showToast]);

  // Global keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea') return;

      if (e.key === 'Escape') {
        if (overlay !== 'none') {
          if (overlay !== 'ending') setOverlay('none');
        } else if (screen === 'playing') {
          setOverlay('save');
        }
        return;
      }

      if (screen === 'title' && overlay === 'none') {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          startNewGame();
        }
        return;
      }

      if (screen === 'playing' && overlay === 'none') {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          advanceStory();
        } else if (e.key === 'Backspace' || e.key === 'ArrowLeft') {
          e.preventDefault();
          handleRollback();
        } else if (e.key.toLowerCase() === 'm') {
          setIsMuted((prev) => !prev);
        } else if (e.key.toLowerCase() === 'l') {
          setOverlay('log');
        } else if (e.key.toLowerCase() === 'j') {
          setOverlay('journal');
        } else if (e.key.toLowerCase() === 'h') {
          setHideUi((prev) => !prev);
        } else if (e.key.toLowerCase() === 'p') {
          setOverlay('save');
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [screen, overlay, startNewGame, advanceStory, handleRollback]);

  const hasAnySave = saveSlots.some((slot) => slot !== null);

  return (
    <div className={`relative w-screen h-screen overflow-hidden bg-[#090d19] text-[#f4f6fb] ${settings.reduceMotion ? 'reduce-motion' : ''}`}>
      {screen === 'title' ? (
        <TitleScreen
          hasContinue={hasAnySave}
          unlockedCgsCount={meta.unlockedCgs.length}
          totalCgsCount={CG_GALLERY.length}
          onNewGame={startNewGame}
          onContinue={handleContinue}
          onOpenLoad={() => setOverlay('load')}
          onOpenChapters={() => setOverlay('chapters')}
          onOpenGallery={() => setOverlay('gallery')}
          onOpenJournal={() => setOverlay('journal')}
          onOpenSettings={() => setOverlay('settings')}
          onOpenCredits={() => setOverlay('credits')}
          reduceMotion={settings.reduceMotion}
        />
      ) : (
        <>
          <SceneStage
            bgId={stageState.bg}
            characters={stageState.characters}
            activeSpeaker={currentNode.speaker}
            hotspots={currentNode.hotspots}
            inspectedHotspots={progress.inspectedHotspots}
            onInspectHotspot={handleInspectHotspot}
            fx={currentNode.fx}
            particles={stageState.particles}
            reduceMotion={settings.reduceMotion}
            onAdvance={overlay === 'none' && !activeInteraction ? advanceStory : undefined}
            fxKey={fxKey}
          />

          {/* 5-stage physical interaction overlay */}
          {activeInteraction && (
            <InteractionOverlay
              sequenceId={activeInteraction}
              onComplete={() => setActiveInteraction(null)}
              reduceMotion={settings.reduceMotion}
            />
          )}

          {!hideUi && (
            <>
              <div
                className="fixed inset-x-0 top-0 h-16 z-10 pointer-events-none"
                style={{
                  background: 'linear-gradient(180deg, rgba(10,8,6,0.52) 0%, rgba(10,8,6,0) 100%)',
                }}
                aria-hidden="true"
              />
              {stageState.locationLabel && (
                <div className="fixed top-3.5 left-3.5 sm:left-6 z-20 pointer-events-none max-w-[52vw] sm:max-w-none">
                  <p className="text-xs sm:text-[13px] font-medium text-white/95 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)] truncate">
                    {stageState.locationLabel}
                  </p>
                  {stageState.timeLabel && (
                    <p className="text-[11px] text-[#e8dfd0]/85 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)] mt-0.5 truncate">
                      {stageState.timeLabel}
                    </p>
                  )}
                </div>
              )}
              <div className="fixed top-3.5 right-3.5 sm:right-6 z-20 flex items-center gap-3.5 sm:gap-4 text-[12.5px] sm:text-[14px] font-medium">
                <button
                  type="button"
                  onClick={() => setOverlay('phone')}
                  className="text-[#f0ece4]/82 hover:text-[#f5b82e] transition-colors cursor-pointer"
                  style={{ textShadow: '0 1px 5px rgba(0,0,0,0.95)' }}
                >
                  Phone
                </button>
                <button
                  type="button"
                  onClick={() => setOverlay('journal')}
                  className="text-[#f0ece4]/82 hover:text-[#f5b82e] transition-colors cursor-pointer"
                  style={{ textShadow: '0 1px 5px rgba(0,0,0,0.95)' }}
                >
                  Journal
                </button>
                <button
                  type="button"
                  onClick={() => setIsMuted((p) => !p)}
                  aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                  className={`transition-colors cursor-pointer ${
                    isMuted ? 'text-rose-300/95 hover:text-rose-200' : 'text-[#f0ece4]/82 hover:text-[#f5b82e]'
                  }`}
                  style={{ textShadow: '0 1px 5px rgba(0,0,0,0.95)' }}
                >
                  {isMuted ? 'Muted' : 'Audio'}
                </button>
              </div>
            </>
          )}

          {chapterBanner && (
            <button
              type="button"
              onClick={() => setChapterBanner(null)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-[#060504]/82 px-6 anim-chapter-banner cursor-pointer"
              aria-live="polite"
            >
              <div className="w-full max-w-2xl flex flex-col items-center text-center py-9 px-8 bg-[#0b0907]/82 shadow-[0_24px_80px_rgba(0,0,0,0.85)]">
                <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#f0b438]/90 to-transparent mb-5" />
                <p className="text-xs sm:text-sm font-semibold tracking-[0.28em] text-[#f5c04e] uppercase">
                  {chapterBanner.label}
                </p>
                <h2
                  className="font-thought text-3xl sm:text-5xl font-semibold text-[#faf6ef] tracking-[0.02em] mt-2"
                  style={{ textShadow: '0 4px 20px rgba(0,0,0,0.95)' }}
                >
                  {chapterBanner.title}
                </h2>
                <div className="mt-5 flex items-center gap-3 w-full">
                  <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#f0b438]/80" />
                  <span className="text-[#f5c04e] text-xs" aria-hidden="true">✦</span>
                  <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#f0b438]/80" />
                </div>
              </div>
            </button>
          )}

          {toastText && (
            <div
              className="fixed top-12 right-4 sm:right-6 z-40 max-w-xs sm:max-w-sm px-4 py-2 bg-[#120f0b]/94 border border-[#eb9e0b]/65 text-xs font-medium text-[#f5e7c8] shadow-lg anim-fade-up"
              role="status"
            >
              {toastText}
            </div>
          )}

          {hideUi ? (
            <button
              type="button"
              onClick={() => setHideUi(false)}
              className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-1.5 px-4 py-2 bg-[#120f0b]/90 border border-[#eb9e0b]/65 text-xs text-[#f2ece2] hover:text-[#f5b82e] cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" /> Show Dialogue
            </button>
          ) : (
            <DialogueBox
              node={currentNode}
              playerName={progress.playerName}
              displayedText={displayedText}
              isTyping={isTyping}
              choices={availableChoices}
              autoPlay={autoPlay}
              skipMode={skipMode}
              canRollback={historyStack.length > 0}
              hasHotspots={Boolean(currentNode.hotspots && currentNode.hotspots.length > 0)}
              onAdvance={advanceStory}
              onChoose={handleChoice}
              onSubmitName={handleSubmitName}
              onToggleAuto={() => {
                setAutoPlay((p) => !p);
                setSkipMode(false);
              }}
              onToggleSkip={() => {
                setSkipMode((p) => !p);
                setAutoPlay(false);
              }}
              onRollback={handleRollback}
              onHideUi={() => setHideUi(true)}
              onOpenMenu={() => setOverlay('save')}
            />
          )}
        </>
      )}

      <Overlays
        overlay={overlay}
        inGame={screen === 'playing'}
        progress={progress}
        meta={meta}
        settings={settings}
        saveSlots={saveSlots}
        ending={endingResult}
        onClose={() => setOverlay('none')}
        onSaveSlot={(slotId) => writeSaveSlot(slotId, progress)}
        onQuickSave={() => writeSaveSlot(1, progress)}
        onLoadSlot={handleLoadSlot}
        onDeleteSlot={handleDeleteSlot}
        onUpdateSettings={setSettings}
        onJumpChapter={handleJumpChapter}
        onOpenOverlay={(next) => setOverlay(next)}
        onReturnTitle={() => {
          setOverlay('none');
          setAutoPlay(false);
          setSkipMode(false);
          setScreen('title');
        }}
        onRestart={startNewGame}
        onResetAllData={handleResetAllData}
      />
    </div>
  );
}
