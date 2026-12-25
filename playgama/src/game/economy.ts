import {
  MUTATION_BY_ID,
  MUTATIONS,
  MutationId,
  PART_BY_ID,
  PART_VALUE,
  PARTS,
  PartDef,
  RARITIES,
  Rarity,
  SECRET_BY_FAMILY,
  Slot,
  UPGRADE_BY_ID,
  UpgradeId,
} from './data';

export interface Creature {
  uid: string;
  head: string;
  body: string;
  legs: string;
  mut: MutationId | null;
}

export type Upgrades = Record<UpgradeId, number>;

export const comboKey = (h: string, b: string, l: string) => `${h}|${b}|${l}`;

export function secretFamily(h: string, b: string, l: string): string | null {
  const fh = PART_BY_ID[h].family;
  if (fh === PART_BY_ID[b].family && fh === PART_BY_ID[l].family && SECRET_BY_FAMILY[fh]) return fh;
  return null;
}

export function creatureRarity(h: string, b: string, l: string): Rarity {
  if (secretFamily(h, b, l)) return Rarity.Secret;
  const sum = PART_BY_ID[h].rarity + PART_BY_ID[b].rarity + PART_BY_ID[l].rarity;
  return Math.min(Rarity.Mythic, Math.floor(sum / 3 + 0.5)) as Rarity;
}

export function creatureName(h: string, b: string, l: string): string {
  const fam = secretFamily(h, b, l);
  if (fam) return SECRET_BY_FAMILY[fam].name;
  const head = PART_BY_ID[h].frag;
  const legs = PART_BY_ID[l].frag;
  // avoid ugly doubled letters at the seam: "Boo" + "ooze" etc.
  let joined = head + legs;
  if (head[head.length - 1].toLowerCase() === legs[0].toLowerCase()) joined = head + legs.slice(1);
  return `${PART_BY_ID[b].frag} ${joined}`;
}

export function fullName(c: Creature): string {
  const base = creatureName(c.head, c.body, c.legs);
  return c.mut ? `${MUTATION_BY_ID[c.mut].name} ${base}` : base;
}

/** Base income per second, before global multipliers. */
export function baseIncome(c: Creature): number {
  const parts = [c.head, c.body, c.legs].map((id) => PART_VALUE[PART_BY_ID[id].rarity]);
  const sum = parts[0] + parts[1] + parts[2];
  const r = creatureRarity(c.head, c.body, c.legs);
  const m = c.mut ? MUTATION_BY_ID[c.mut].mult : 1;
  return sum * RARITIES[r].mult * m;
}

/**
 * Global income multiplier from the SHOP upgrades. `extra` lets a second source
 * (the Research Lab) compound on top without either module knowing about the other.
 */
export const incomeMultiplier = (u: Upgrades, extra = 1) => (1 + 0.2 * u.income) * extra;

export const sellValue = (c: Creature, u: Upgrades, extra = 1) => Math.ceil(baseIncome(c) * incomeMultiplier(u, extra) * 40);

export const discoveryBonus = (c: Creature, u: Upgrades, extra = 1) => Math.ceil(baseIncome(c) * incomeMultiplier(u) * 15 * extra);

export function upgradeCost(id: UpgradeId, level: number): number {
  const d = UPGRADE_BY_ID[id];
  return Math.round(d.baseCost * Math.pow(d.growth, level));
}

export function podCost(currentPods: number): number {
  return Math.round(250 * Math.pow(4.2, currentPods - 3));
}

// ---- upgrade effects ----
// Each effect takes an optional modifier so the Research Lab can compound its
// permanent bonuses on top of the SHOP upgrades (default = no research).
export const beltSpeed = (u: Upgrades, mult = 1) => 150 * (1 + 0.11 * u.belt) * mult; // px / s along the belt
export const spawnInterval = (u: Upgrades, mult = 1) => Math.max(0.5, 2.3 * Math.pow(0.915, u.spawn) * mult); // s
export const binCapacity = (u: Upgrades) => 3 + u.bins; // per slot
export const clawInterval = (u: Upgrades) => (u.claw <= 0 ? 0 : 6.5 * Math.pow(0.8, u.claw - 1)); // s
export const mutationChance = (u: Upgrades, add = 0) => 0.04 + 0.012 * u.mutation + add;
export const offlineRate = (u: Upgrades) => Math.min(1, 0.2 + 0.08 * u.night);
export const offlineCapHours = (u: Upgrades) => 2 + u.night;
export const shinyChance = (u: Upgrades, add = 0) => 0.025 + 0.002 * u.luck + add;

const RARITY_WEIGHT = [10, 7, 5, 3.5, 2.4, 1.3];

export function partWeight(p: PartDef, u: Upgrades, topPack: number): number {
  let w = RARITY_WEIGHT[p.rarity];
  if (p.rarity >= Rarity.Rare) w *= 1 + 0.06 * u.luck * p.rarity;
  if (p.pack === topPack && topPack > 0) w *= 1.6;
  return w;
}

export type Rng = () => number;

export function pickWeighted<T>(items: T[], weight: (t: T) => number, rng: Rng): T {
  let total = 0;
  for (const it of items) total += Math.max(0, weight(it));
  let r = rng() * total;
  for (const it of items) {
    r -= Math.max(0, weight(it));
    if (r <= 0) return it;
  }
  return items[items.length - 1];
}

export function rollPart(slot: Slot, unlockedPacks: number, u: Upgrades, rng: Rng): PartDef {
  const pool = PARTS.filter((p) => p.slot === slot && p.pack < unlockedPacks);
  return pickWeighted(pool, (p) => partWeight(p, u, unlockedPacks - 1), rng);
}

export function rollMutation(u: Upgrades, shinyCount: number, storm: boolean, rng: Rng, featured: MutationId | null = null, add = 0): MutationId | null {
  let chance = mutationChance(u, add) + 0.2 * shinyCount;
  if (storm) chance *= 3;
  if (shinyCount > 0) chance = Math.max(chance, 0.35 * shinyCount);
  if (rng() >= Math.min(0.95, chance)) return null;
  // luckier players skew towards better mutations
  const skew = 1 + u.luck * 0.04 + (storm ? 0.5 : 0);
  // today's spotlighted mutation is more likely while it is featured
  return pickWeighted(MUTATIONS, (m) => m.weight * (featured === m.id ? 4 : 1) * Math.pow(skew, MUTATIONS.indexOf(m)), rng).id;
}

// ---- number formatting ----
const SUFFIX = ['', 'K', 'M', 'B', 'T', 'Qa', 'Qi', 'Sx', 'Sp', 'Oc', 'No', 'Dc'];

export function fmt(n: number): string {
  if (!isFinite(n)) return '∞';
  const neg = n < 0;
  n = Math.abs(n);
  let out: string;
  if (n < 1000) {
    out = n < 10 && n % 1 !== 0 ? n.toFixed(1) : Math.floor(n).toString();
  } else {
    let i = 0;
    while (n >= 1000 && i < SUFFIX.length - 1) {
      n /= 1000;
      i++;
    }
    out = (n >= 100 ? n.toFixed(0) : n >= 10 ? n.toFixed(1) : n.toFixed(2)) + SUFFIX[i];
  }
  return (neg ? '-' : '') + out;
}

export const money = (n: number) => '$' + fmt(n);

export function fmtDuration(sec: number): string {
  sec = Math.max(0, Math.floor(sec));
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  if (h > 0) return `${h}h ${m}m`;
  if (m > 0) return `${m}m ${s.toString().padStart(2, '0')}s`;
  return `${s}s`;
}

/** Sanity checks run once in dev builds. */
export function selfCheck(): string[] {
  const problems: string[] = [];
  const names = new Map<string, string>();
  const heads = PARTS.filter((p) => p.slot === 'head');
  const bodies = PARTS.filter((p) => p.slot === 'body');
  const legs = PARTS.filter((p) => p.slot === 'legs');
  const seen = new Set<Rarity>();
  for (const h of heads)
    for (const b of bodies)
      for (const l of legs) {
        const n = creatureName(h.id, b.id, l.id);
        const k = comboKey(h.id, b.id, l.id);
        if (names.has(n)) problems.push(`duplicate name ${n}: ${names.get(n)} vs ${k}`);
        names.set(n, k);
        seen.add(creatureRarity(h.id, b.id, l.id));
      }
  for (let r = 0; r <= 6; r++) if (!seen.has(r)) problems.push(`rarity ${RARITIES[r].name} unreachable`);
  return problems;
}
