// Daily return-loop logic: the 7-day reward cycle, daily challenges, the
// rotating mutation spotlight and the featured secret recipe.
//
// Kept free of Phaser imports (like data.ts / economy.ts) so the calendar rules
// can be reasoned about and unit-tested on their own. The "day" is the player's
// local calendar day, but the state only ever moves *forward* (see maxDay), so
// winding the clock back cannot re-open a day or re-claim a reward.

import { MUTATIONS, MutationDef, MutationId, PACKS, PARTS, SECRETS, SecretDef } from './data';

export interface DailySave {
  /** the day currently open, e.g. "2026-12-24" */
  day: string;
  /** highest day key ever observed — monotonic guard against clock tampering */
  maxDay: string;
  /** first day this save ever saw (used to avoid popping the modal on day one) */
  seen: string;
  /** day the reward was last claimed */
  lastClaim: string;
  streak: number;
  best: number;
  /** 1..7 position in the reward cycle */
  cycle: number;
  /** daily challenges: progress + per-challenge claim flag + all-done bonus */
  cDay: string;
  cProg: number[];
  cClaimed: boolean[];
  cBonus: boolean;
  /** mutation spotlight */
  eDay: string;
  eDone: boolean;
  eClaimed: boolean;
  /** featured secret recipe */
  rDay: string;
  rDone: boolean;
  rClaimed: boolean;
  /** collection milestone ids already banked */
  milestones: string[];
}

export const CHALLENGE_COUNT = 3;

export function defaultDaily(): DailySave {
  return {
    day: '',
    maxDay: '',
    seen: '',
    lastClaim: '',
    streak: 0,
    best: 0,
    cycle: 1,
    cDay: '',
    cProg: new Array(CHALLENGE_COUNT).fill(0),
    cClaimed: new Array(CHALLENGE_COUNT).fill(false),
    cBonus: false,
    eDay: '',
    eDone: false,
    eClaimed: false,
    rDay: '',
    rDone: false,
    rClaimed: false,
    milestones: [],
  };
}

/** Merge a stored blob over the defaults so older saves gain the new fields. */
export function normalizeDaily(raw: unknown): DailySave {
  const d = defaultDaily();
  if (!raw || typeof raw !== 'object') return d;
  const r = raw as Partial<DailySave>;
  const str = (v: unknown) => (typeof v === 'string' ? v : '');
  const num = (v: unknown) => (typeof v === 'number' && isFinite(v) ? v : 0);
  d.day = str(r.day);
  d.maxDay = str(r.maxDay);
  d.seen = str(r.seen);
  d.lastClaim = str(r.lastClaim);
  d.streak = num(r.streak);
  d.best = num(r.best);
  d.cycle = Math.min(7, Math.max(1, num(r.cycle) || 1));
  d.cDay = str(r.cDay);
  d.cProg = pad(r.cProg, 0).map(num);
  d.cClaimed = pad(r.cClaimed, false).map((v) => v === true);
  d.cBonus = r.cBonus === true;
  d.eDay = str(r.eDay);
  d.eDone = r.eDone === true;
  d.eClaimed = r.eClaimed === true;
  d.rDay = str(r.rDay);
  d.rDone = r.rDone === true;
  d.rClaimed = r.rClaimed === true;
  d.milestones = Array.isArray(r.milestones) ? r.milestones.filter((m) => typeof m === 'string') : [];
  return d;
}

function pad<T>(arr: T[] | undefined, fill: T): T[] {
  const out = Array.isArray(arr) ? arr.slice(0, CHALLENGE_COUNT) : [];
  while (out.length < CHALLENGE_COUNT) out.push(fill);
  return out;
}

// ---------------------------------------------------------------- day maths

export function dayKey(ms: number): string {
  const d = new Date(ms);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function dayUtc(s: string): number {
  const [y, m, d] = s.split('-').map(Number);
  return Date.UTC(y, (m || 1) - 1, d || 1);
}

export function daysBetween(a: string, b: string): number {
  if (!a || !b) return 0;
  return Math.round((dayUtc(b) - dayUtc(a)) / 86_400_000);
}

// ---------------------------------------------------------------- rng

export function hashStr(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function rngFrom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------------------------------------------------------------- roll-over

/** Advance the stored state to `today`. Returns whether a genuinely new day opened. */
export function syncDaily(d: DailySave, today: string): { newDay: boolean } {
  if (!d.seen) d.seen = today;
  let newDay = false;
  if (today > d.maxDay) {
    d.maxDay = today;
    d.day = today;
    newDay = true;
  }
  if (d.cDay !== d.day) {
    d.cDay = d.day;
    d.cProg = new Array(CHALLENGE_COUNT).fill(0);
    d.cClaimed = new Array(CHALLENGE_COUNT).fill(false);
    d.cBonus = false;
  }
  if (d.eDay !== d.day) {
    d.eDay = d.day;
    d.eDone = false;
  }
  if (d.rDay !== d.day) {
    d.rDay = d.day;
    d.rDone = false;
  }
  // only auto-pop the modal from the player's second day onwards
  return { newDay: newDay && d.seen !== d.day };
}

// ---------------------------------------------------------------- rewards

export type RewardKind = 'coins' | 'boost' | 'parts' | 'grand';

export interface DayReward {
  day: number;
  kind: RewardKind;
  icon: string;
  title: string;
  blurb: string;
}

export const REWARD_DAYS = 7;

export const REWARDS: DayReward[] = [
  { day: 1, kind: 'coins', icon: 'icon:income', title: 'Daily Coins', blurb: 'A quick cash top-up' },
  { day: 2, kind: 'coins', icon: 'icon:income', title: 'Coin Cache', blurb: 'More coins for the factory' },
  { day: 3, kind: 'boost', icon: 'icon:tv', title: '2x Cash Boost', blurb: '5 minutes of double income' },
  { day: 4, kind: 'coins', icon: 'icon:income', title: 'Big Cache', blurb: 'A generous pile of coins' },
  { day: 5, kind: 'parts', icon: 'icon:flask', title: 'Supply Drop', blurb: 'Rare parts sent to your belt' },
  { day: 6, kind: 'coins', icon: 'icon:income', title: 'Coin Bonanza', blurb: 'A huge pile of coins' },
  { day: 7, kind: 'grand', icon: 'icon:trophy', title: 'MEGA REWARD', blurb: 'Coins, a long boost and rare parts' },
];

export function rewardFor(day: number): DayReward {
  return REWARDS[Math.min(REWARD_DAYS, Math.max(1, day)) - 1];
}

/** Which cycle day the player *would* receive if they claim right now. */
export function nextRewardDay(d: DailySave, today: string): number {
  if (d.lastClaim === today) return (d.cycle % REWARD_DAYS) + 1; // shown as "tomorrow"
  if (!d.lastClaim) return 1;
  const gap = daysBetween(d.lastClaim, today);
  return gap <= 2 ? (d.cycle % REWARD_DAYS) + 1 : 1;
}

export function canClaim(d: DailySave, today: string): boolean {
  return d.lastClaim !== today;
}

/** Claim today's reward; returns the cycle day granted (0 if already claimed). */
export function claimReward(d: DailySave, today: string): number {
  if (d.lastClaim === today) return 0;
  const gap = d.lastClaim ? daysBetween(d.lastClaim, today) : 999;
  if (!d.lastClaim) {
    d.cycle = 1;
    d.streak = 1;
  } else if (gap <= 2) {
    // forgiving: one missed day keeps the cycle and the streak alive
    d.cycle = (d.cycle % REWARD_DAYS) + 1;
    d.streak += 1;
  } else {
    d.cycle = 1;
    d.streak = 1;
  }
  d.best = Math.max(d.best, d.streak);
  d.lastClaim = today;
  return d.cycle;
}

/** Coin value of a reward, scaled to the player's income so it stays relevant. */
export function rewardCoins(day: number, incomePerSec: number): number {
  const seconds = [90, 150, 0, 260, 0, 420, 900][day - 1] ?? 90;
  const floor = [150, 400, 0, 1200, 0, 4000, 12000][day - 1] ?? 150;
  return Math.max(floor, Math.round(incomePerSec * seconds));
}

// ---------------------------------------------------------------- challenges

export type ChallengeKind = 'fuse' | 'place' | 'sell' | 'parts' | 'mutation' | 'combo' | 'secret' | 'upgrade';

export interface ChallengeDef {
  id: string;
  kind: ChallengeKind;
  target: number;
  label: string;
  /** 0 easy, 1 medium, 2 hard */
  tier: number;
}

export const CHALLENGES: ChallengeDef[] = [
  // easy
  { id: 'fuse5', kind: 'fuse', target: 5, tier: 0, label: 'Fuse 5 freaks' },
  { id: 'place3', kind: 'place', target: 3, tier: 0, label: 'Place 3 freaks in pods' },
  { id: 'parts12', kind: 'parts', target: 12, tier: 0, label: 'Collect 12 parts' },
  { id: 'sell3', kind: 'sell', target: 3, tier: 0, label: 'Sell 3 freaks' },
  { id: 'upg1', kind: 'upgrade', target: 1, tier: 0, label: 'Buy an upgrade' },
  // medium
  { id: 'fuse12', kind: 'fuse', target: 12, tier: 1, label: 'Fuse 12 freaks' },
  { id: 'place6', kind: 'place', target: 6, tier: 1, label: 'Place 6 freaks in pods' },
  { id: 'parts25', kind: 'parts', target: 25, tier: 1, label: 'Collect 25 parts' },
  { id: 'mut1', kind: 'mutation', target: 1, tier: 1, label: 'Create a mutant' },
  { id: 'combo2', kind: 'combo', target: 2, tier: 1, label: 'Discover 2 new freaks' },
  // hard
  { id: 'fuse20', kind: 'fuse', target: 20, tier: 2, label: 'Fuse 20 freaks' },
  { id: 'mut3', kind: 'mutation', target: 3, tier: 2, label: 'Create 3 mutants' },
  { id: 'combo4', kind: 'combo', target: 4, tier: 2, label: 'Discover 4 new freaks' },
  { id: 'secret1', kind: 'secret', target: 1, tier: 2, label: 'Complete a secret recipe' },
  { id: 'upg4', kind: 'upgrade', target: 4, tier: 2, label: 'Buy 4 upgrades' },
];

export function challengeById(id: string): ChallengeDef | undefined {
  return CHALLENGES.find((c) => c.id === id);
}

/** One easy, one medium and one hard challenge, deterministic for the day. */
export function challengesForDay(day: string): ChallengeDef[] {
  const rng = rngFrom(hashStr('chal:' + day));
  const out: ChallengeDef[] = [];
  for (const tier of [0, 1, 2]) {
    const pool = CHALLENGES.filter((c) => c.tier === tier);
    out.push(pool[Math.floor(rng() * pool.length)]);
  }
  return out;
}

export function challengeCoinReward(_day: string, index: number, incomePerSec: number): number {
  const base = [120, 400, 1200][index] ?? 120;
  return Math.max(base, Math.round(incomePerSec * [45, 120, 300][index]));
}

/** Payout for clearing all three daily challenges. */
export function challengeBonus(incomePerSec: number): number {
  return Math.max(2500, Math.round(incomePerSec * 600));
}

/** Payout for the daily mutation spotlight objective. */
export function eventReward(incomePerSec: number): number {
  return Math.max(1200, Math.round(incomePerSec * 240));
}

/** Payout for the daily featured secret recipe. */
export function recipeReward(incomePerSec: number): number {
  return Math.max(4000, Math.round(incomePerSec * 420));
}

// ---------------------------------------------------------------- event spotlights

export function eventForDay(day: string): MutationDef {
  const rng = rngFrom(hashStr('event:' + day));
  return MUTATIONS[Math.floor(rng() * MUTATIONS.length)];
}

/** Weight multiplier the featured mutation gets when a mutation rolls. */
export function featuredMutWeightBoost(featured: MutationId, mut: MutationId): number {
  return featured === mut ? 4 : 1;
}

export function recipeForDay(day: string): SecretDef {
  const rng = rngFrom(hashStr('recipe:' + day));
  return SECRETS[Math.floor(rng() * SECRETS.length)];
}

// ---------------------------------------------------------------- milestones

export interface CollectionSummary {
  discovered: number;
  secrets: number;
  parts: number;
  mutations: number;
  packs: number;
}

export interface Milestone {
  id: string;
  label: string;
  /** guaranteed minimum coin payout */
  min: number;
  /** seconds of current income added on top */
  sec: number;
}

export const MILESTONES: Milestone[] = [
  { id: 'd5', label: 'Discover 5 freaks', min: 300, sec: 30 },
  { id: 'd10', label: 'Discover 10 freaks', min: 1200, sec: 45 },
  { id: 'd25', label: 'Discover 25 freaks', min: 9000, sec: 90 },
  { id: 'd50', label: 'Discover 50 freaks', min: 60000, sec: 150 },
  { id: 'm1', label: 'See your first mutation', min: 800, sec: 40 },
  { id: 'mAll', label: 'See every mutation type', min: 150000, sec: 240 },
  { id: 's1', label: 'Complete a secret recipe', min: 3000, sec: 60 },
  { id: 's6', label: 'Complete 6 secret recipes', min: 60000, sec: 150 },
  { id: 'sAll', label: 'Complete all 12 secret freaks', min: 600000, sec: 300 },
  { id: 'pAll', label: 'Discover every part', min: 120000, sec: 200 },
  { id: 'kAll', label: 'Unlock every part pack', min: 40000, sec: 120 },
];

export function milestoneGoalReached(m: Milestone, s: CollectionSummary): boolean {
  switch (m.id) {
    case 'd5':
      return s.discovered >= 5;
    case 'd10':
      return s.discovered >= 10;
    case 'd25':
      return s.discovered >= 25;
    case 'd50':
      return s.discovered >= 50;
    case 'm1':
      return s.mutations >= 1;
    case 'mAll':
      return s.mutations >= MUTATIONS.length;
    case 's1':
      return s.secrets >= 1;
    case 's6':
      return s.secrets >= 6;
    case 'sAll':
      return s.secrets >= SECRETS.length;
    case 'pAll':
      return s.parts >= PARTS.length;
    case 'kAll':
      return s.packs >= PACKS.length;
    default:
      return false;
  }
}

export function milestoneReward(m: Milestone, incomePerSec: number): number {
  return Math.max(m.min, Math.round(incomePerSec * m.sec));
}
