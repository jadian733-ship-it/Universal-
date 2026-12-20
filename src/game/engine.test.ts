import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyChoice,
  computeEnding,
  createInitialProgress,
  DEFAULT_PLAYER_NAME,
  deserializeSave,
  evaluateCondition,
  formatDialogueText,
  interpolateText,
  sanitizePlayerName,
  serializeSave,
  validateStoryGraph,
} from './engine';
import { ALL_NODES, CHAPTERS } from './story';

test('sanitizePlayerName falls back to default when empty and trims whitespace', () => {
  assert.equal(sanitizePlayerName('   '), DEFAULT_PLAYER_NAME);
  assert.equal(sanitizePlayerName('  Alex  Mercer '), 'Alex Mercer');
  assert.equal(sanitizePlayerName('A'.repeat(40)).length, 22);
});

test('interpolateText replaces every {player} token cleanly', () => {
  assert.equal(interpolateText('Wake up, {player}. Hey {player}!', 'Sam'), 'Wake up, Sam. Hey Sam!');
  assert.equal(interpolateText('Hello {player}', ''), `Hello ${DEFAULT_PLAYER_NAME}`);
});

test('formatDialogueText strips inline speaker names, removes outer quotes, and wraps internal thoughts in parentheses', () => {
  assert.equal(
    formatDialogueText(
      {
        id: 't1',
        chapterId: 'prologue',
        speaker: 'olivia',
        text: 'Olivia: "Hey, you\'re finally awake."',
      },
      'Noah'
    ),
    "Hey, you're finally awake."
  );

  assert.equal(
    formatDialogueText(
      {
        id: 't2',
        chapterId: 'prologue',
        speaker: 'protagonist',
        delivery: 'thought',
        text: '"Is this girl seriously talking to me right now...?"',
      },
      'Noah'
    ),
    '(Is this girl seriously talking to me right now...?)'
  );

  assert.equal(
    formatDialogueText(
      {
        id: 't3',
        chapterId: 'chapter1',
        speaker: 'protagonist',
        delivery: 'thought',
        text: '(Already wrapped cleanly.)',
      },
      'Noah'
    ),
    '(Already wrapped cleanly.)'
  );
});

test('applyChoice updates relationships, trust, chemistry, flags, clues, and history safely', () => {
  const initial = createInitialProgress('prologue', 'p_001', 'Maya');
  const next = applyChoice(initial, 'p_021', {
    id: 'test_choice',
    label: 'Share the watch',
    next: 'p_022_a',
    effect: {
      relationships: { olivia: 10, daniel: -100 },
      trust: { olivia: 12 },
      chemistry: { olivia: 15, chloe: 999 },
      setFlags: ['shared_watch'],
      addClues: ['stopped_watch'],
      addRecap: 'Shared the clue.',
    },
  });

  assert.equal(next.relationships.olivia, initial.relationships.olivia + 10);
  assert.equal(next.relationships.daniel, -50); // clamped floor
  assert.equal(next.trust.olivia, initial.trust.olivia + 12);
  assert.equal(next.chemistry.olivia, initial.chemistry.olivia + 15);
  assert.equal(next.chemistry.chloe, 100); // clamped ceiling
  assert.ok(next.flags.includes('shared_watch'));
  assert.ok(next.clues.includes('stopped_watch'));
  assert.equal(next.choicesMade.length, 1);
  assert.equal(
    evaluateCondition(
      { flag: 'shared_watch', clue: 'stopped_watch', minTrust: { character: 'olivia', value: 60 } },
      next
    ),
    true
  );
  assert.equal(evaluateCondition({ flag: 'missing_flag' }, next), false);
});

test('computeEnding awards True Broadcast when clues, broadcast flag, and Daniel bond meet threshold', () => {
  const progress = createInitialProgress('chapter5', 'c5_015', 'Alex');
  progress.clues = ['stopped_watch', 'boarding_stub_14cd', 'marc_keyfob', 'sealed_crate_log', 'daniel_audit_warning'];
  progress.flags = ['broadcast_complete'];
  progress.relationships.daniel = 24;
  progress.relationships.olivia = 80;

  const ending = computeEnding(progress);
  assert.equal(ending.id, 'true_horizon');
});

test('computeEnding awards Unfinished Sky when broadcast was partial', () => {
  const progress = createInitialProgress('chapter5', 'c5_015', 'Alex');
  progress.clues = ['stopped_watch'];
  progress.flags = ['broadcast_partial'];
  const ending = computeEnding(progress);
  assert.equal(ending.id, 'unfinished_sky');
});

test('save serialization round-trips safely, migrates older saves without trust/chemistry, and rejects malformed JSON', () => {
  const progress = createInitialProgress('chapter2', 'c2_007', 'Jordan');
  const raw = serializeSave({
    slotId: 1,
    label: 'Slot 1',
    timestamp: 'Dec 20, 08:00',
    chapterTitle: 'Chapter 2',
    locationLabel: 'Anchorage Diner',
    previewText: 'Testing save',
    bgId: 'harbor_diner',
    progress,
  });
  const parsed = deserializeSave(raw);
  assert.ok(parsed);
  assert.equal(parsed?.progress.playerName, 'Jordan');

  // Legacy save missing trust, chemistry, inspectedHotspots
  const legacyObj = JSON.parse(raw);
  delete legacyObj.progress.trust;
  delete legacyObj.progress.chemistry;
  delete legacyObj.progress.inspectedHotspots;
  const migrated = deserializeSave(JSON.stringify(legacyObj));
  assert.ok(migrated);
  assert.equal(typeof migrated?.progress.trust.olivia, 'number');
  assert.equal(typeof migrated?.progress.chemistry.chloe, 'number');
  assert.deepEqual(migrated?.progress.inspectedHotspots, []);

  assert.equal(deserializeSave('{broken'), null);
});

test('entire upgraded story graph passes structural integrity check with all 18 expressions valid', () => {
  const report = validateStoryGraph(CHAPTERS, ALL_NODES);
  assert.equal(report.valid, true, `Graph errors: ${report.errors.join('; ')}`);
  assert.ok(report.nodeCount >= 100, `Expected rich story graph, got ${report.nodeCount} nodes`);
  assert.ok(report.choiceCount >= 22, `Expected meaningful choices, got ${report.choiceCount}`);
});
