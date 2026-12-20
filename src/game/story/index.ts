import type { ChapterDefinition, ClueEntry, StoryNode } from '../types';
import { PROLOGUE_NODES } from './prologue';
import { CHAPTER1_NODES } from './chapter1';
import { CHAPTER2_NODES } from './chapter2';
import { CHAPTER3_NODES } from './chapter3';
import { CHAPTER4_NODES } from './chapter4';
import { CHAPTER5_NODES } from './chapter5';

export const CHAPTERS: ChapterDefinition[] = [
  {
    id: 'prologue',
    numberLabel: 'Prologue',
    title: 'The Missing Twenty-Five Minutes',
    subtitle: 'Flight Aether 409 · Saint Claire Hospital',
    entryNodeId: 'p_001',
    defaultBg: 'cg_prologue_crash',
    accentColor: '#60a5fa',
  },
  {
    id: 'chapter1',
    numberLabel: 'Chapter 1',
    title: 'The Beginning',
    subtitle: '214 Harbor Terrace · Bayview Academy',
    entryNodeId: 'c1_001',
    defaultBg: 'cg_parlor_night',
    accentColor: '#34d399',
  },
  {
    id: 'chapter2',
    numberLabel: 'Chapter 2',
    title: 'The Seat Next to Nowhere',
    subtitle: 'Anchorage Diner · Aviation Archive',
    entryNodeId: 'c2_001',
    defaultBg: 'cg_ethan_rain',
    accentColor: '#fbbf24',
  },
  {
    id: 'chapter3',
    numberLabel: 'Chapter 3',
    title: 'Cracks in the Glass',
    subtitle: 'Rooftop Bonds · Daniel’s Confession',
    entryNodeId: 'c3_001',
    defaultBg: 'cg_hospital_wake',
    accentColor: '#a78bfa',
  },
  {
    id: 'chapter4',
    numberLabel: 'Chapter 4',
    title: 'Revised Manifest',
    subtitle: 'Harbor Terrace Blackout · Second Backup',
    entryNodeId: 'c4_001',
    defaultBg: 'cg_parlor_night',
    accentColor: '#f97316',
  },
  {
    id: 'chapter5',
    numberLabel: 'Chapter 5',
    title: 'Universal Signal',
    subtitle: 'Old Coastal Tower · Shared Horizon',
    entryNodeId: 'c5_001',
    defaultBg: 'cg_tower_climax',
    accentColor: '#fb7185',
  },
];

export const ALL_NODES: StoryNode[] = [
  ...PROLOGUE_NODES,
  ...CHAPTER1_NODES,
  ...CHAPTER2_NODES,
  ...CHAPTER3_NODES,
  ...CHAPTER4_NODES,
  ...CHAPTER5_NODES,
];

export const NODE_MAP: Record<string, StoryNode> = Object.fromEntries(
  ALL_NODES.map((node) => [node.id, node])
);

export const CLUE_CATALOG: Record<string, ClueEntry> = {
  stopped_watch: {
    id: 'stopped_watch',
    title: 'Ethan’s Stopped Watch (11:42 PM)',
    chapterFound: 'Prologue',
    tag: 'Timeline',
    summary: 'Cracked wristwatch left behind at Saint Claire Hospital.',
    detail: 'Stopped 25 minutes before the official 12:07 AM crash impact timestamp listed in press briefings.',
  },
  boarding_stub_14cd: {
    id: 'boarding_stub_14cd',
    title: 'Torn Boarding Stub · 14C / 14D',
    chapterFound: 'Chapter 1',
    tag: 'Physical',
    summary: 'Pulled from your coat pocket before wash day.',
    detail: 'Ink note underneath reads “14D — CHECK MERIDIAN LOG.” Seat 14D appears blank on public records.',
  },
  marc_keyfob: {
    id: 'marc_keyfob',
    title: 'M.A.R.C. Micro-Drive Keyfob',
    chapterFound: 'Chapter 2',
    tag: 'Physical',
    summary: 'Recovered inside Ethan’s borrowed motel jacket.',
    detail: 'Stamped “Meridian Aviation Research.” Unlocks encrypted freight logs inside the Regional Aviation Archive.',
  },
  sealed_crate_log: {
    id: 'sealed_crate_log',
    title: 'Unscheduled Freight Addendum',
    chapterFound: 'Chapter 2',
    tag: 'Timeline',
    summary: '184 kg “Test Avionics” crate boarded 12 hours pre-flight.',
    detail: 'Signed digitally with Daniel Hayes’s clearance key, while CVR minutes 11:42–12:07 were flagged for legal redaction.',
  },
  daniel_audit_warning: {
    id: 'daniel_audit_warning',
    title: 'Daniel’s Flagged Audit Report',
    chapterFound: 'Chapter 3',
    tag: 'Testimony',
    summary: 'Proof Daniel tried to flag Meridian’s avionics three weeks prior.',
    detail: 'Meridian cloned Daniel’s revoked credentials after he flagged the autopilot firmware as unsafe.',
  },
  revised_manifest: {
    id: 'revised_manifest',
    title: 'Revised Public Manifest',
    chapterFound: 'Chapter 4',
    tag: 'Physical',
    summary: 'Delivered anonymously under Harbor Terrace’s front door.',
    detail: 'Now erases both Elena Vance and Ethan Cole from Row 14, proving someone active is monitoring the house.',
  },
  tower_backup_location: {
    id: 'tower_backup_location',
    title: 'Signal Tower Relay Backup',
    chapterFound: 'Chapter 4',
    tag: 'Signal',
    summary: 'Ethan’s hidden second half of the black-box drive.',
    detail: 'Stashed behind the fuse panel at the Old Coastal Signal Tower—linked directly to county emergency FM lines.',
  },
  elena_beacon: {
    id: 'elena_beacon',
    title: 'Elena’s Encrypted Beacon',
    chapterFound: 'Chapter 5',
    tag: 'Signal',
    summary: 'Live transmission received after broadcasting Flight 409’s audio.',
    detail: 'Confirms Elena Vance survived under witness protection and timed the keyfob release for your recovery.',
  },
};
