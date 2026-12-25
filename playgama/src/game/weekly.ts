// Weekly Factory Contracts (Phase 2). A separate system from the daily hub:
// contracts are larger goals that live for the whole calendar week, pay out
// big income-scaled coin rewards plus Research, and reset each Monday.
//
// Kept free of Phaser imports (like daily.ts) so the calendar rules can be
// reasoned about on their own. The stored week only ever moves *forward* (see
// maxWeek), so winding the clock back cannot re-open a week or re-claim a reward.

import { ChallengeKind, hashStr, rngFrom } from './daily';

export interface WeeklySave {
  /** the week currently open, e.g. "2026-W52" */
  week: string;
  /** highest week key ever observed — monotonic guard against clock tampering */
  maxWeek: string;
  /** first week this save ever saw (used to avoid popping the modal on week one) */
  seen: string;
  /** the week the progress arrays below belong to */
  pWeek: string;
  /** per-contract progress + claim flag (4 contracts: easy / medium / hard / elite) */
  prog: number[];
  claimed: boolean[];
  /** the all-contracts bonus was collected this week */
  bonusClaimed: boolean;
  /** the special "ULTIMATE EXPERIMENT" contract */
  ultProg: number[];
  ultClaimed: boolean;
  /** lifetime ultimate completions (repeat completions still pay out) */
  ultDone: number;
  /** cosmetic badges earned (the ultimate's exclusive reward) */
  badges: string[];
}

export const WEEKLY_CONTRACT_COUNT = 4;

export function defaultWeekly(): WeeklySave {
  return {
    week: '',
    maxWeek: '',
    seen: '',
    pWeek: '',
    prog: new Array(WEEKLY_CONTRACT_COUNT).fill(0),
    claimed: new Array(WEEKLY_CONTRACT_COUNT).fill(false),
    bonusClaimed: false,
    ultProg: new Array(ULTIMATE_GOALS.length).fill(0),
    ultClaimed: false,
    ultDone: 0,
    badges: [],
  };
}

/** Merge a stored blob over the defaults so older saves gain the new fields. */
export function normalizeWeekly(raw: unknown): WeeklySave {
  const d = defaultWeekly();
  if (!raw || typeof raw !== 'object') return d;
  const r = raw as Partial<WeeklySave>;
  const str = (v: unknown) => (typeof v === 'string' ? v : '');
  const num = (v: unknown) => (typeof v === 'number' && isFinite(v) ? v : 0);
  d.week = str(r.week);
  d.maxWeek = str(r.maxWeek);
  d.seen = str(r.seen);
  d.pWeek = str(r.pWeek);
  d.prog = padNum(r.prog, WEEKLY_CONTRACT_COUNT).map(num);
  d.claimed = padNum(r.claimed, WEEKLY_CONTRACT_COUNT).map((v) => v === true);
  d.bonusClaimed = r.bonusClaimed === true;
  d.ultProg = padNum(r.ultProg, ULTIMATE_GOALS.length).map(num);
  d.ultClaimed = r.ultClaimed === true;
  d.ultDone = num(r.ultDone);
  d.badges = Array.isArray(r.badges) ? r.badges.filter((m) => typeof m === 'string') : [];
  return d;
}

function padNum(arr: unknown, n: number): unknown[] {
  const out = Array.isArray(arr) ? arr.slice(0, n) : [];
  while (out.length < n) out.push(0);
  return out;
}

// ---------------------------------------------------------------- week maths

/** ISO-8601 week key (Monday-based) for the given timestamp, e.g. "2026-W52". */
export function weekKey(ms: number): string {
  const d = new Date(ms);
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = (t.getUTCDay() + 6) % 7; // Monday = 0 … Sunday = 6
  t.setUTCDate(t.getUTCDate() - day + 3); // move to this week's Thursday
  const year = t.getUTCFullYear();
  const firstThu = new Date(Date.UTC(year, 0, 4));
  const fday = (firstThu.getUTCDay() + 6) % 7;
  firstThu.setUTCDate(firstThu.getUTCDate() - fday + 3);
  const wk = 1 + Math.round((t.getTime() - firstThu.getTime()) / (7 * 86_400_000));
  return `${year}-W${String(wk).padStart(2, '0')}`;
}

/** Advance the stored state to `week`. Returns whether a genuinely new week opened. */
export function syncWeekly(w: WeeklySave, week: string): { newWeek: boolean } {
  if (!w.seen) w.seen = week;
  let newWeek = false;
  if (week > w.maxWeek) {
    w.maxWeek = week;
    w.week = week;
    newWeek = true;
  }
  if (w.week !== w.maxWeek) w.week = w.maxWeek;
  if (w.pWeek !== w.week) {
    w.pWeek = w.week;
    w.prog = new Array(WEEKLY_CONTRACT_COUNT).fill(0);
    w.claimed = new Array(WEEKLY_CONTRACT_COUNT).fill(false);
    w.bonusClaimed = false;
    w.ultProg = new Array(ULTIMATE_GOALS.length).fill(0);
    w.ultClaimed = false;
  }
  return { newWeek: newWeek && w.seen !== w.week };
}

// ---------------------------------------------------------------- contracts

export const WEEKLY_TIER_LABEL = ['EASY', 'MEDIUM', 'HARD', 'ELITE'];
export const WEEKLY_TIER_CSS = ['#7fe8ff', '#9dff5a', '#ffd84a', '#ff6ad5'];

export interface WeeklyContractDef {
  id: string;
  kind: ChallengeKind;
  target: number;
  label: string;
  /** 0 easy … 3 elite */
  tier: number;
}

export const WEEKLY_CONTRACTS: WeeklyContractDef[] = [
  // easy
  { id: 'wfuse15', kind: 'fuse', target: 15, tier: 0, label: 'Fuse 15 freaks' },
  { id: 'wparts40', kind: 'parts', target: 40, tier: 0, label: 'Collect 40 parts' },
  { id: 'wsell10', kind: 'sell', target: 10, tier: 0, label: 'Sell 10 freaks' },
  // medium
  { id: 'wfuse30', kind: 'fuse', target: 30, tier: 1, label: 'Fuse 30 freaks' },
  { id: 'wplace12', kind: 'place', target: 12, tier: 1, label: 'Place 12 freaks in pods' },
  { id: 'wmut4', kind: 'mutation', target: 4, tier: 1, label: 'Create 4 mutants' },
  // hard
  { id: 'wcombo12', kind: 'combo', target: 12, tier: 2, label: 'Discover 12 new freaks' },
  { id: 'wmut8', kind: 'mutation', target: 8, tier: 2, label: 'Create 8 mutants' },
  { id: 'wparts90', kind: 'parts', target: 90, tier: 2, label: 'Collect 90 parts' },
  // elite
  { id: 'wsecret4', kind: 'secret', target: 4, tier: 3, label: 'Complete 4 secret recipes' },
  { id: 'wcombo20', kind: 'combo', target: 20, tier: 3, label: 'Discover 20 new freaks' },
  { id: 'wupg10', kind: 'upgrade', target: 10, tier: 3, label: 'Buy 10 upgrades' },
];

/** One contract per difficulty tier, deterministic for the week. */
export function weeklyContractsFor(week: string): WeeklyContractDef[] {
  const rng = rngFrom(hashStr('weekly:' + week));
  const out: WeeklyContractDef[] = [];
  for (const tier of [0, 1, 2, 3]) {
    const pool = WEEKLY_CONTRACTS.filter((c) => c.tier === tier);
    out.push(pool[Math.floor(rng() * pool.length)]);
  }
  return out;
}

/** Coin payout for one contract, scaled to the player's income so it stays relevant. */
export function weeklyReward(tier: number, incomePerSec: number): number {
  const sec = [200, 480, 1000, 2000][tier] ?? 200;
  const floor = [5_000, 28_000, 140_000, 650_000][tier] ?? 5_000;
  return Math.max(floor, Math.round(incomePerSec * sec));
}

/** Research points granted by one contract (spent later in the Research Lab). */
export function weeklyResearch(tier: number): number {
  return [8, 16, 28, 45][tier] ?? 8;
}

/** Payout for clearing every contract this week. */
export function weeklyBonus(incomePerSec: number): number {
  return Math.max(60_000, Math.round(incomePerSec * 3000));
}

// ---------------------------------------------------------------- ultimate

export interface UltimateGoal {
  kind: ChallengeKind;
  target: number;
  label: string;
}

/** The special weekly contract: a pinnacle challenge that is always repeatable. */
export const ULTIMATE_NAME = 'THE ULTIMATE EXPERIMENT';
export const ULTIMATE_BADGE = 'badge_ultimate';

export const ULTIMATE_GOALS: UltimateGoal[] = [
  { kind: 'fuse', target: 30, label: 'Fuse 30 freaks' },
  { kind: 'mutation', target: 6, label: 'Create 6 mutants' },
  { kind: 'combo', target: 8, label: 'Discover 8 new freaks' },
];

export function ultimateCoins(incomePerSec: number): number {
  return Math.max(500_000, Math.round(incomePerSec * 4000));
}

export function ultimateResearch(): number {
  return 150;
}
