import type {
  ChapterDefinition,
  ChapterId,
  ChoiceOption,
  Condition,
  DialogueDelivery,
  EndingResult,
  GameProgress,
  GameSettings,
  MainCharacterId,
  PersistentMeta,
  SaveSlot,
  StoryNode,
} from './types';
import { BACKGROUNDS } from './assets';
import { CHARACTERS, TRACKABLE_CHARACTERS } from './characters';

export const DEFAULT_PLAYER_NAME = 'Noah';

export const DEFAULT_SETTINGS: GameSettings = {
  musicVolume: 0.45,
  sfxVolume: 0.65,
  voiceVolume: 0.35,
  textSpeed: 46,
  autoDelayMs: 2600,
  reduceMotion: false,
};

export const INITIAL_RELATIONSHIPS: Record<MainCharacterId, number> = {
  olivia: 48,
  ethan: 66,
  chloe: 26,
  madison: 16,
  sophie: 28,
  amelia: 30,
  daniel: -12,
};

export const INITIAL_TRUST: Record<MainCharacterId, number> = {
  olivia: 55,
  ethan: 70,
  chloe: 32,
  madison: 22,
  sophie: 36,
  amelia: 35,
  daniel: 5,
};

export const INITIAL_CHEMISTRY: Record<MainCharacterId, number> = {
  olivia: 30,
  ethan: 10,
  chloe: 22,
  madison: 18,
  sophie: 16,
  amelia: 20,
  daniel: 0,
};

export function createInitialProgress(
  startChapterId: ChapterId = 'prologue',
  startNodeId = 'p_001',
  existingName = DEFAULT_PLAYER_NAME,
  meta?: PersistentMeta
): GameProgress {
  const safeName = sanitizePlayerName(existingName);
  return {
    playerName: safeName,
    currentChapterId: startChapterId,
    currentNodeId: startNodeId,
    relationships: { ...INITIAL_RELATIONSHIPS },
    trust: { ...INITIAL_TRUST },
    chemistry: { ...INITIAL_CHEMISTRY },
    flags: [],
    clues: [],
    inspectedHotspots: [],
    recap: [],
    choicesMade: [],
    visitedNodes: [startNodeId],
    log: [],
    unlockedCgs: meta ? [...meta.unlockedCgs] : [],
    reachedChapters: meta
      ? Array.from(new Set([...meta.reachedChapters, startChapterId]))
      : [startChapterId],
    totalPlaySeconds: 0,
  };
}

export function sanitizePlayerName(raw: string): string {
  const trimmed = raw.trim().replace(/\s+/g, ' ');
  if (!trimmed) return DEFAULT_PLAYER_NAME;
  return trimmed.slice(0, 22);
}

export function interpolateText(template: string, playerName: string): string {
  const safeName = sanitizePlayerName(playerName);
  return template.replaceAll('{player}', safeName);
}

/**
 * Strips any accidental leading speaker prefix ("Olivia:") or wrapping quotes
 * and formats internal thoughts cleanly inside parentheses with no quotes.
 */
export function resolveDelivery(node: StoryNode): DialogueDelivery {
  if (node.delivery) return node.delivery;
  if (node.phoneThread && node.phoneThread.length > 0) return 'phone';
  if (node.speaker === 'narrator') return 'narration';
  return 'speech';
}

export function formatDialogueText(node: StoryNode, playerName: string): string {
  const delivery = resolveDelivery(node);
  let text = interpolateText(node.text, playerName).trim();

  // Never display inline speaker prefixes like "Olivia: ..."
  text = text.replace(/^[A-Z][a-zA-Z\s.]{1,18}:\s+/, '');

  // Remove wrapping straight or curly quotation marks on speech/thought/whisper/shout
  if (
    delivery === 'speech' ||
    delivery === 'thought' ||
    delivery === 'whisper' ||
    delivery === 'shout' ||
    delivery === 'distant' ||
    delivery === 'flashback'
  ) {
    if (
      (text.startsWith('“') && text.endsWith('”')) ||
      (text.startsWith('"') && text.endsWith('"'))
    ) {
      text = text.slice(1, -1).trim();
    }
  }

  // Internal thoughts must always be wrapped in parentheses with no quotation marks
  if (delivery === 'thought') {
    text = text.replace(/[“”"]/g, '');
    if (!(text.startsWith('(') && text.endsWith(')'))) {
      text = `(${text.replace(/^\(|\)$/g, '').trim()})`;
    }
  }

  return text;
}

export function clampAffinity(value: number): number {
  return Math.max(-50, Math.min(100, Math.round(value)));
}

export function clampStat(value: number): number {
  return Math.max(0, Math.min(100, Math.round(value)));
}

export function evaluateCondition(
  condition: Condition | undefined,
  progress: GameProgress
): boolean {
  if (!condition) return true;
  if (condition.flag && !progress.flags.includes(condition.flag)) return false;
  if (condition.notFlag && progress.flags.includes(condition.notFlag)) return false;
  if (condition.clue && !progress.clues.includes(condition.clue)) return false;
  if (condition.minAffinity) {
    if ((progress.relationships[condition.minAffinity.character] ?? 0) < condition.minAffinity.value) {
      return false;
    }
  }
  if (condition.minTrust) {
    if ((progress.trust[condition.minTrust.character] ?? 0) < condition.minTrust.value) {
      return false;
    }
  }
  if (condition.minChemistry) {
    if ((progress.chemistry[condition.minChemistry.character] ?? 0) < condition.minChemistry.value) {
      return false;
    }
  }
  return true;
}

export function getAvailableChoices(
  choices: ChoiceOption[] | undefined,
  progress: GameProgress
): ChoiceOption[] {
  if (!choices) return [];
  return choices.filter((c) => evaluateCondition(c.condition, progress));
}

export function applyNodeSideEffects(
  progress: GameProgress,
  node: StoryNode
): GameProgress {
  let changed = false;
  let nextFlags = progress.flags;
  let nextClues = progress.clues;
  let nextRecap = progress.recap;
  let nextCgs = progress.unlockedCgs;
  let nextChapters = progress.reachedChapters;

  if (node.setFlag && !nextFlags.includes(node.setFlag)) {
    nextFlags = [...nextFlags, node.setFlag];
    changed = true;
  }
  if (node.addClue && !nextClues.includes(node.addClue)) {
    nextClues = [...nextClues, node.addClue];
    changed = true;
  }
  if (node.addRecap && !nextRecap.includes(node.addRecap)) {
    nextRecap = [...nextRecap, node.addRecap];
    changed = true;
  }
  if (node.unlockCg && !nextCgs.includes(node.unlockCg)) {
    nextCgs = [...nextCgs, node.unlockCg];
    changed = true;
  }
  if (!nextChapters.includes(node.chapterId)) {
    nextChapters = [...nextChapters, node.chapterId];
    changed = true;
  }

  const visited = progress.visitedNodes.includes(node.id)
    ? progress.visitedNodes
    : [...progress.visitedNodes, node.id];

  if (!changed && visited === progress.visitedNodes && progress.currentNodeId === node.id) {
    return progress;
  }

  return {
    ...progress,
    currentChapterId: node.chapterId,
    currentNodeId: node.id,
    flags: nextFlags,
    clues: nextClues,
    recap: nextRecap,
    unlockedCgs: nextCgs,
    reachedChapters: nextChapters,
    visitedNodes: visited,
  };
}

export function applyChoice(
  progress: GameProgress,
  nodeId: string,
  choice: ChoiceOption
): GameProgress {
  const nextRelationships = { ...progress.relationships };
  const nextTrust = { ...progress.trust };
  const nextChemistry = { ...progress.chemistry };

  if (choice.effect?.relationships) {
    for (const [key, delta] of Object.entries(choice.effect.relationships)) {
      const charId = key as MainCharacterId;
      if (typeof delta === 'number') {
        nextRelationships[charId] = clampAffinity((nextRelationships[charId] ?? 0) + delta);
      }
    }
  }
  if (choice.effect?.trust) {
    for (const [key, delta] of Object.entries(choice.effect.trust)) {
      const charId = key as MainCharacterId;
      if (typeof delta === 'number') {
        nextTrust[charId] = clampStat((nextTrust[charId] ?? 0) + delta);
      }
    }
  }
  if (choice.effect?.chemistry) {
    for (const [key, delta] of Object.entries(choice.effect.chemistry)) {
      const charId = key as MainCharacterId;
      if (typeof delta === 'number') {
        nextChemistry[charId] = clampStat((nextChemistry[charId] ?? 0) + delta);
      }
    }
  }

  const nextFlags = choice.effect?.setFlags
    ? Array.from(new Set([...progress.flags, ...choice.effect.setFlags]))
    : progress.flags;

  const nextClues = choice.effect?.addClues
    ? Array.from(new Set([...progress.clues, ...choice.effect.addClues]))
    : progress.clues;

  const nextRecap =
    choice.effect?.addRecap && !progress.recap.includes(choice.effect.addRecap)
      ? [...progress.recap, choice.effect.addRecap]
      : progress.recap;

  return {
    ...progress,
    relationships: nextRelationships,
    trust: nextTrust,
    chemistry: nextChemistry,
    flags: nextFlags,
    clues: nextClues,
    recap: nextRecap,
    choicesMade: [
      ...progress.choicesMade,
      { nodeId, choiceId: choice.id, label: choice.label },
    ],
  };
}

export function getTopBondedCharacter(progress: GameProgress): MainCharacterId {
  let best: MainCharacterId = 'olivia';
  let bestScore = -999;
  for (const id of TRACKABLE_CHARACTERS) {
    if (id === 'daniel') continue;
    const score = (progress.relationships[id] ?? 0) + (progress.chemistry[id] ?? 0) * 0.4;
    if (score > bestScore) {
      bestScore = score;
      best = id;
    }
  }
  return best;
}

export function computeEnding(progress: GameProgress): EndingResult {
  const clueCount = progress.clues.length;
  const danielScore = progress.relationships.daniel ?? 0;
  const oliviaScore = progress.relationships.olivia ?? 0;
  const hasFullTape = progress.flags.includes('broadcast_complete');
  const topChar = getTopBondedCharacter(progress);

  if (clueCount >= 5 && hasFullTape && danielScore >= 12) {
    return {
      id: 'true_horizon',
      title: 'True Broadcast · Shared Horizon',
      subtitle: 'All critical evidence reached open air',
      epilogueTag: 'Ending 1 of 4 — True Ending',
      summary:
        'Flight Aether 409’s missing twenty-five minutes aired across every coastal frequency before Meridian could seal the archive. Daniel signed his sworn audit, Ethan kept the keyfob as a lucky charm, and Elena’s encrypted beacon answered with a promise: the story isn’t over.',
      featuredCharacter: topChar,
    };
  }

  if (oliviaScore >= 70 && hasFullTape) {
    return {
      id: 'olivia_promise',
      title: 'Olivia’s Promise',
      subtitle: 'Two keys left on the kitchen counter',
      epilogueTag: 'Ending 2 of 4 — Olivia Route Ending',
      summary:
        'The storm passed over Harbor Terrace with the whole town buzzing about the broadcast. On the rooftop at dawn, Olivia finally stopped pretending she had to carry everyone alone—and asked you to stay past the investigation.',
      featuredCharacter: 'olivia',
    };
  }

  if (hasFullTape && clueCount >= 3) {
    return {
      id: 'harbor_bonds',
      title: 'Bonds of Harbor Terrace',
      subtitle: 'Six housemates, one unbreakable broadcast',
      epilogueTag: 'Ending 3 of 4 — Ensemble Ending',
      summary:
        'You didn’t catch every line in Meridian’s ledger, but you caught the one that mattered: nobody under 214 Harbor Terrace gets erased. Chloe turned the signal into the biggest story on campus while Ethan quietly wondered where the northern beacon came from.',
      featuredCharacter: topChar,
    };
  }

  return {
    id: 'unfinished_sky',
    title: 'Unfinished Sky',
    subtitle: 'The truth escaped into static',
    epilogueTag: 'Ending 4 of 4 — Cliffhanger Ending',
    summary:
      'Half the transmission reached town before the breaker tripped. Enough to crack Meridian’s alibi, not enough to close the file. Across the bay, Elena’s second beacon just started blinking—waiting for you to remember the rest.',
    featuredCharacter: 'ethan',
  };
}

export function resolveNextNodeId(
  node: StoryNode,
  nodeMap: Record<string, StoryNode>,
  progress: GameProgress
): string | null {
  let targetId = node.next ?? null;
  let hops = 0;
  while (targetId && hops < 12) {
    const candidate = nodeMap[targetId];
    if (!candidate) return null;
    if (evaluateCondition(candidate.condition, progress)) return candidate.id;
    targetId = candidate.fallbackNext ?? candidate.next ?? null;
    hops++;
  }
  return targetId;
}

export function appendLogEntry(
  log: GameProgress['log'],
  node: StoryNode,
  playerName: string
): GameProgress['log'] {
  const delivery = resolveDelivery(node);
  const speakerName =
    delivery === 'thought' || delivery === 'narration' || node.speaker === 'narrator'
      ? ''
      : node.speaker === 'protagonist'
      ? sanitizePlayerName(playerName).toUpperCase()
      : node.speakerLabel ?? CHARACTERS[node.speaker]?.displayName ?? node.speaker.toUpperCase();

  const speakerColor = CHARACTERS[node.speaker]?.signatureColor ?? '#e2e8f0';
  const entry = {
    nodeId: node.id,
    speaker: speakerName,
    speakerColor,
    delivery,
    text: formatDialogueText(node, playerName),
  };
  const next = [...log, entry];
  return next.length > 160 ? next.slice(next.length - 160) : next;
}

export function serializeSave(slot: SaveSlot): string {
  return JSON.stringify(slot);
}

export function deserializeSave(raw: string): SaveSlot | null {
  try {
    const parsed = JSON.parse(raw) as Partial<SaveSlot>;
    if (
      typeof parsed !== 'object' ||
      parsed === null ||
      typeof parsed.slotId !== 'number' ||
      !parsed.progress ||
      typeof parsed.progress.currentNodeId !== 'string' ||
      typeof parsed.progress.currentChapterId !== 'string'
    ) {
      return null;
    }
    // Migrate older saves seamlessly
    parsed.progress.trust = { ...INITIAL_TRUST, ...(parsed.progress.trust ?? {}) };
    parsed.progress.chemistry = { ...INITIAL_CHEMISTRY, ...(parsed.progress.chemistry ?? {}) };
    parsed.progress.inspectedHotspots = Array.isArray(parsed.progress.inspectedHotspots)
      ? parsed.progress.inspectedHotspots
      : [];
    return parsed as SaveSlot;
  } catch {
    return null;
  }
}

export interface ValidationReport {
  valid: boolean;
  errors: string[];
  nodeCount: number;
  choiceCount: number;
  wordCount: number;
}

const VALID_EXPRESSIONS = new Set([
  'neutral',
  'happy',
  'smiling',
  'laughing',
  'sad',
  'crying',
  'angry',
  'annoyed',
  'embarrassed',
  'blushing',
  'shy',
  'nervous',
  'surprised',
  'confused',
  'serious',
  'worried',
  'jealous',
  'flustered',
]);

export function validateStoryGraph(
  chapters: ChapterDefinition[],
  nodes: StoryNode[]
): ValidationReport {
  const errors: string[] = [];
  const map = new Map<string, StoryNode>();

  for (const node of nodes) {
    if (map.has(node.id)) {
      errors.push(`Duplicate node ID: ${node.id}`);
    }
    map.set(node.id, node);
  }

  for (const chapter of chapters) {
    if (!map.has(chapter.entryNodeId)) {
      errors.push(`Chapter ${chapter.id} entryNodeId missing: ${chapter.entryNodeId}`);
    }
  }

  let choiceCount = 0;
  let wordCount = 0;

  for (const node of nodes) {
    wordCount += node.text.trim().split(/\s+/).filter(Boolean).length;

    if (node.bg && !BACKGROUNDS[node.bg]) {
      errors.push(`Node ${node.id} references unknown bg: ${node.bg}`);
    }
    if (!CHARACTERS[node.speaker]) {
      errors.push(`Node ${node.id} references unknown speaker: ${node.speaker}`);
    }
    if (node.characters) {
      for (const c of node.characters) {
        if (!CHARACTERS[c.id]) {
          errors.push(`Node ${node.id} references unknown stage character: ${c.id}`);
        }
        if (!VALID_EXPRESSIONS.has(c.expression)) {
          errors.push(`Node ${node.id} references unknown expression: ${c.expression}`);
        }
      }
    }
    if (node.next && !map.has(node.next)) {
      errors.push(`Node ${node.id} next target missing: ${node.next}`);
    }
    if (node.fallbackNext && !map.has(node.fallbackNext)) {
      errors.push(`Node ${node.id} fallbackNext target missing: ${node.fallbackNext}`);
    }
    if (node.choices) {
      for (const choice of node.choices) {
        choiceCount++;
        wordCount += choice.label.trim().split(/\s+/).filter(Boolean).length;
        if (!map.has(choice.next)) {
          errors.push(`Node ${node.id} choice ${choice.id} target missing: ${choice.next}`);
        }
      }
    }
    if (!node.next && (!node.choices || node.choices.length === 0) && !node.isEnding) {
      errors.push(`Dead-end node ${node.id}: no next, choices, or isEnding`);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    nodeCount: nodes.length,
    choiceCount,
    wordCount,
  };
}
