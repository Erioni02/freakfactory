// Weekly Mystery Specimen (Phase 5). Every week a different freak is "on the
// slab": a silhouette with three progressive clues, each derived from the real
// recipe of a valid secret family (never invented). Fuse that family during the
// week to solve the specimen and earn its unique badge. Specimens rotate, so a
// missed one always comes back around — nothing is permanently missable.
//
// Phaser-free like daily.ts / weekly.ts.

import { FAMILIES, FAMILY_BY_ID, FamilyInfo } from './collection';
import { PART_BY_ID, RARITIES } from './data';
import { hashStr, rngFrom } from './daily';

export interface SpecimenSave {
  week: string;
  maxWeek: string;
  seen: string;
  /** the week the counters below belong to */
  wWeek: string;
  /** fuses performed this week — drives how many clues have been unlocked */
  fuses: number;
  /** the featured family was fused this week */
  solved: boolean;
  /** this week's reward was collected */
  claimed: boolean;
  /** family ids whose specimen badge has been earned (cosmetic) */
  badges: string[];
}

export function defaultSpecimen(): SpecimenSave {
  return { week: '', maxWeek: '', seen: '', wWeek: '', fuses: 0, solved: false, claimed: false, badges: [] };
}

export function normalizeSpecimen(raw: unknown): SpecimenSave {
  const d = defaultSpecimen();
  if (!raw || typeof raw !== 'object') return d;
  const r = raw as Partial<SpecimenSave>;
  const str = (v: unknown) => (typeof v === 'string' ? v : '');
  const num = (v: unknown) => (typeof v === 'number' && isFinite(v) ? v : 0);
  d.week = str(r.week);
  d.maxWeek = str(r.maxWeek);
  d.seen = str(r.seen);
  d.wWeek = str(r.wWeek);
  d.fuses = num(r.fuses);
  d.solved = r.solved === true;
  d.claimed = r.claimed === true;
  d.badges = Array.isArray(r.badges) ? r.badges.filter((m) => typeof m === 'string') : [];
  return d;
}

/** Advance the stored state to `week`; reset the weekly counters on a new week. */
export function syncSpecimen(s: SpecimenSave, week: string): { newWeek: boolean } {
  if (!s.seen) s.seen = week;
  let newWeek = false;
  if (week > s.maxWeek) {
    s.maxWeek = week;
    s.week = week;
    newWeek = true;
  }
  if (s.week !== s.maxWeek) s.week = s.maxWeek;
  if (s.wWeek !== s.week) {
    s.wWeek = s.week;
    s.fuses = 0;
    s.solved = false;
    s.claimed = false;
  }
  return { newWeek: newWeek && s.seen !== s.week };
}

/** The featured family for a week — deterministic, and always a real, fusable recipe. */
export function specimenFor(week: string): FamilyInfo {
  const rng = rngFrom(hashStr('specimen:' + week));
  return FAMILIES[Math.floor(rng() * FAMILIES.length)];
}

/** How many fuses unlock clue 1 / 2 / 3 (clue 1 is always visible). */
export const SPECIMEN_CLUE_AT = [0, 5, 12];

export function specimenClues(f: FamilyInfo): string[] {
  const head = PART_BY_ID[f.head];
  const body = PART_BY_ID[f.body];
  const legs = PART_BY_ID[f.legs];
  return [
    `Tracked to the ${RARITIES[f.rarity].name} pens. ${f.secret.hint}`,
    `Specimen readout: its head looks like a ${head?.name ?? f.head}.`,
    `Full scan: ${body?.name ?? f.body} torso, ${legs?.name ?? f.legs} legs.`,
  ];
}

export function cluesUnlocked(fuses: number): number {
  let n = 0;
  for (const at of SPECIMEN_CLUE_AT) if (fuses >= at) n++;
  return n;
}

export function specimenBadge(family: string): string {
  return `specimen_${family}`;
}

export function specimenBadgeName(family: string): string {
  return FAMILY_BY_ID[family]?.secret.name ?? family;
}

/** Coin payout for solving the specimen (income-scaled). */
export function specimenReward(incomePerSec: number): number {
  return Math.max(40_000, Math.round(incomePerSec * 800));
}

export function specimenResearch(): number {
  return 40;
}
