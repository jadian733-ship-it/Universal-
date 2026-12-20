export type CharacterId =
  | 'protagonist'
  | 'ethan'
  | 'olivia'
  | 'chloe'
  | 'madison'
  | 'sophie'
  | 'amelia'
  | 'daniel'
  | 'narrator'
  | 'doctor'
  | 'elena';

export type MainCharacterId =
  | 'ethan'
  | 'olivia'
  | 'chloe'
  | 'madison'
  | 'sophie'
  | 'amelia'
  | 'daniel';

export type Expression =
  | 'neutral'
  | 'happy'
  | 'smiling'
  | 'laughing'
  | 'sad'
  | 'crying'
  | 'angry'
  | 'annoyed'
  | 'embarrassed'
  | 'blushing'
  | 'shy'
  | 'nervous'
  | 'surprised'
  | 'confused'
  | 'serious'
  | 'worried'
  | 'jealous'
  | 'flustered';

export type Outfit = 'casual' | 'school' | 'hospital' | 'coat';

export type StageSlot = 'left' | 'center' | 'right';

export type PoseAction =
  | 'idle'
  | 'lean_in'
  | 'step_back'
  | 'tilt'
  | 'shake_nervous'
  | 'nod';

export type DialogueDelivery =
  | 'speech'
  | 'thought'
  | 'whisper'
  | 'shout'
  | 'distant'
  | 'flashback'
  | 'phone'
  | 'narration';

export type InteractionSequenceId =
  | 'pass_watch'
  | 'handhold'
  | 'hug'
  | 'shoulder_touch'
  | 'open_door'
  | 'photo_inspect'
  | 'forehead_kiss'
  | 'cheek_kiss'
  | 'reach_object'
  | 'phone_check';

export interface PhoneBubble {
  sender: Exclude<CharacterId, 'narrator'>;
  text: string;
  time: string;
  isPlayer?: boolean;
}

export interface HotspotItem {
  id: string;
  label: string;
  xPercent: number;
  yPercent: number;
  description: string;
  comment: string;
  speaker?: CharacterId;
  clueId?: string;
  flagId?: string;
  sfx?: SfxId;
}

export type BackgroundId =
  | 'title_rooftop'
  | 'hospital_room'
  | 'hospital_corridor'
  | 'hospital_exterior'
  | 'family_home'
  | 'olivia_living'
  | 'olivia_kitchen'
  | 'olivia_bedroom'
  | 'school_corridor'
  | 'school_classroom'
  | 'school_rooftop'
  | 'street_twilight'
  | 'street_rain'
  | 'harbor_diner'
  | 'flight_archive'
  | 'harbor_tower'
  | 'cg_crash'
  | 'cg_rooftop_dawn'
  | 'cg_title_ensemble'
  | 'cg_prologue_crash'
  | 'cg_hospital_wake'
  | 'cg_parlor_night'
  | 'cg_ethan_rain'
  | 'cg_tower_climax';

export type MusicTrackId =
  | 'menu'
  | 'hospital'
  | 'house'
  | 'school'
  | 'mystery'
  | 'suspense'
  | 'comedy'
  | 'emotional'
  | 'romantic'
  | 'climax'
  | 'silence';

export type AmbienceId =
  | 'none'
  | 'hospital'
  | 'indoor'
  | 'outdoor'
  | 'school'
  | 'rain';

export type SfxId =
  | 'click'
  | 'advance'
  | 'choice'
  | 'door'
  | 'footsteps'
  | 'notification'
  | 'phone_vibe'
  | 'glass_crack'
  | 'thunder'
  | 'lightning_crack'
  | 'crash'
  | 'cabin_groan'
  | 'blink_wake'
  | 'alert_strobe'
  | 'slam'
  | 'heartbeat'
  | 'page_flip'
  | 'power_out'
  | 'warm_swell'
  | 'clue'
  | 'save'
  | 'ending'
  | 'ui_hover';

export type SceneEffect =
  | 'none'
  | 'shake'
  | 'crash_impact'
  | 'flash_white'
  | 'flash_red'
  | 'flashback'
  | 'blur_pulse'
  | 'heartbeat_pulse'
  | 'eyes_close'
  | 'eyes_open_groggy'
  | 'blink_slow'
  | 'lightning'
  | 'speedlines'
  | 'warm_rays'
  | 'zoom_in'
  | 'pan_right'
  | 'blackout';

export type ParticleMode = 'none' | 'dust' | 'petals' | 'rain' | 'embers' | 'stars' | 'hearts';

export interface CharacterOnStage {
  id: Exclude<CharacterId, 'narrator' | 'doctor'>;
  expression: Expression;
  slot: StageSlot;
  outfit?: Outfit;
  pose?: PoseAction;
  bounce?: boolean;
}

export interface Condition {
  flag?: string;
  notFlag?: string;
  clue?: string;
  minAffinity?: { character: MainCharacterId; value: number };
  minTrust?: { character: MainCharacterId; value: number };
  minChemistry?: { character: MainCharacterId; value: number };
}

export interface ChoiceEffect {
  relationships?: Partial<Record<MainCharacterId, number>>;
  trust?: Partial<Record<MainCharacterId, number>>;
  chemistry?: Partial<Record<MainCharacterId, number>>;
  setFlags?: string[];
  addClues?: string[];
  addRecap?: string;
}

export interface ChoiceOption {
  id: string;
  label: string;
  next: string;
  effect?: ChoiceEffect;
  condition?: Condition;
  tone?: 'warm' | 'witty' | 'flirt' | 'affection' | 'investigative' | 'guarded';
}

export interface StoryNode {
  id: string;
  chapterId: ChapterId;
  speaker: CharacterId;
  speakerLabel?: string;
  delivery?: DialogueDelivery;
  text: string;
  bg?: BackgroundId;
  locationLabel?: string;
  timeLabel?: string;
  characters?: CharacterOnStage[];
  music?: MusicTrackId;
  ambience?: AmbienceId;
  sfx?: SfxId;
  fx?: SceneEffect;
  particles?: ParticleMode;
  interaction?: InteractionSequenceId;
  phoneThread?: PhoneBubble[];
  hotspots?: HotspotItem[];
  explorePrompt?: string;
  unlockCg?: string;
  addClue?: string;
  setFlag?: string;
  addRecap?: string;
  condition?: Condition;
  fallbackNext?: string;
  promptName?: boolean;
  choices?: ChoiceOption[];
  next?: string;
  isChapterEnd?: boolean;
  isEnding?: boolean;
}

export type ChapterId =
  | 'prologue'
  | 'chapter1'
  | 'chapter2'
  | 'chapter3'
  | 'chapter4'
  | 'chapter5';

export interface ChapterDefinition {
  id: ChapterId;
  numberLabel: string;
  title: string;
  subtitle: string;
  entryNodeId: string;
  defaultBg: BackgroundId;
  accentColor: string;
}

export interface ClueEntry {
  id: string;
  title: string;
  chapterFound: string;
  summary: string;
  detail: string;
  tag: 'Timeline' | 'Physical' | 'Testimony' | 'Signal';
}

export interface CharacterProfile {
  id: CharacterId;
  name: string;
  displayName: string;
  role: string;
  age?: string;
  eyeColor: string;
  eyeHex: string;
  signatureColor: string;
  accentSoft: string;
  summary: string;
  personality: string;
  motivation: string;
  arc: string;
  isTrackable: boolean;
}

export interface CgEntry {
  id: string;
  title: string;
  chapter: string;
  caption: string;
  bgId: BackgroundId;
}

export interface LogEntry {
  nodeId: string;
  speaker: string;
  speakerColor: string;
  delivery: DialogueDelivery;
  text: string;
}

export interface EndingResult {
  id: 'true_horizon' | 'olivia_promise' | 'harbor_bonds' | 'unfinished_sky';
  title: string;
  subtitle: string;
  epilogueTag: string;
  summary: string;
  featuredCharacter: MainCharacterId;
}

export interface GameSettings {
  musicVolume: number;
  sfxVolume: number;
  voiceVolume: number;
  textSpeed: number;
  autoDelayMs: number;
  reduceMotion: boolean;
}

export interface GameProgress {
  playerName: string;
  currentChapterId: ChapterId;
  currentNodeId: string;
  relationships: Record<MainCharacterId, number>;
  trust: Record<MainCharacterId, number>;
  chemistry: Record<MainCharacterId, number>;
  flags: string[];
  clues: string[];
  inspectedHotspots: string[];
  recap: string[];
  choicesMade: Array<{ nodeId: string; choiceId: string; label: string }>;
  visitedNodes: string[];
  log: LogEntry[];
  unlockedCgs: string[];
  reachedChapters: ChapterId[];
  totalPlaySeconds: number;
  endingReached?: EndingResult['id'];
}

export interface SaveSlot {
  slotId: number;
  label: string;
  timestamp: string;
  chapterTitle: string;
  locationLabel: string;
  previewText: string;
  bgId: BackgroundId;
  progress: GameProgress;
}

export interface PersistentMeta {
  unlockedCgs: string[];
  reachedChapters: ChapterId[];
  endingsUnlocked: EndingResult['id'][];
  lastSlotId: number | null;
}

export type ActiveOverlay =
  | 'none'
  | 'pause'
  | 'save'
  | 'load'
  | 'settings'
  | 'log'
  | 'phone'
  | 'journal'
  | 'gallery'
  | 'chapters'
  | 'credits'
  | 'ending';
