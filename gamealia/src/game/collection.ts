// The creature collection: every collectible freak in the game, built on top of
// the existing generation data (PARTS / SECRETS / MUTATIONS). No new creatures or
// mutations are invented here — the collectible set is derived from what can
// actually be fused:
//
//   * 12 families, each a valid head+body+legs trio (a "named" freak)
//   * × 6 variants = normal + the 5 real mutations (golden/crystal/shadow/toxic/rainbow)
//   *  = 72 collectible creatures.
//
// The 1 728 unnamed combos are surfaced separately as a raw discovery stat; the
// collection proper is the family×variant grid, which is finite, meaningful and
// maps 1:1 onto tracked save data. Kept Phaser-free like data.ts / economy.ts.

import { MUTATIONS, MUTATION_BY_ID, PARTS, PART_BY_ID, RARITIES, Rarity, SECRET_BY_FAMILY, SecretDef } from './data';

export const VARIANTS: string[] = ['normal', ...MUTATIONS.map((m) => m.id)];

export interface FamilyInfo {
  family: string;
  secret: SecretDef;
  /** the three part ids that make this family's named freak */
  head: string;
  body: string;
  legs: string;
  /** the tier of the family, taken from the rarest of its three parts */
  rarity: Rarity;
}

function buildFamilies(): FamilyInfo[] {
  const out: FamilyInfo[] = [];
  for (const s of Object.values(SECRET_BY_FAMILY)) {
    const of = (slot: string) => PARTS.find((p) => p.family === s.family && p.slot === slot);
    const head = of('head');
    const body = of('body');
    const legs = of('legs');
    if (!head || !body || !legs) continue; // a family without a full trio cannot be fused
    const rarity = Math.max(head.rarity, body.rarity, legs.rarity) as Rarity;
    out.push({ family: s.family, secret: s, head: head.id, body: body.id, legs: legs.id, rarity });
  }
  return out;
}

/** The 12 named freaks, ordered by rarity then by family name. */
export const FAMILIES: FamilyInfo[] = buildFamilies().sort((a, b) => a.rarity - b.rarity || a.secret.name.localeCompare(b.secret.name));

export const FAMILY_BY_ID: Record<string, FamilyInfo> = Object.fromEntries(FAMILIES.map((f) => [f.family, f]));

export const COLLECTION_TOTAL = FAMILIES.length * VARIANTS.length;

export function variantLabel(v: string): string {
  return v === 'normal' ? 'Normal' : MUTATION_BY_ID[v as keyof typeof MUTATION_BY_ID]?.name ?? v;
}

export function variantColor(v: string): number {
  return v === 'normal' ? 0xb9c3d0 : MUTATION_BY_ID[v as keyof typeof MUTATION_BY_ID]?.color ?? 0xb9c3d0;
}

export function variantCss(v: string): string {
  return v === 'normal' ? '#b9c3d0' : MUTATION_BY_ID[v as keyof typeof MUTATION_BY_ID]?.css ?? '#b9c3d0';
}

/** How many variants of one family the player has collected. */
export function familyFound(d: { familyMut: Record<string, string[]> }, family: string): string[] {
  const v = d.familyMut?.[family];
  return Array.isArray(v) ? v.filter((x) => VARIANTS.includes(x)) : [];
}

export function familyVariantCount(d: { familyMut: Record<string, string[]> }, family: string): number {
  return familyFound(d, family).length;
}

/** Total creatures collected across every family. */
export function collectionCount(d: { familyMut: Record<string, string[]> }): number {
  let n = 0;
  for (const f of FAMILIES) n += familyVariantCount(d, f.family);
  return n;
}

export function collectionPct(d: { familyMut: Record<string, string[]> }): number {
  return COLLECTION_TOTAL ? collectionCount(d) / COLLECTION_TOTAL : 0;
}

/** Distinct rarity tiers that actually contain families (for per-rarity milestones). */
export const FAMILY_RARITIES: Rarity[] = [...new Set(FAMILIES.map((f) => f.rarity))].sort((a, b) => a - b);

// ---------------------------------------------------------------- milestones

export type CollectionMilestoneKind = 'pct' | 'rarity' | 'perfect';

export interface CollectionMilestone {
  id: string;
  label: string;
  kind: CollectionMilestoneKind;
  /** for kind 'pct': 0..1 target; for 'rarity': the tier; for 'perfect': unused */
  target?: number;
  rarity?: Rarity;
  /** guaranteed minimum coin payout */
  min: number;
  /** seconds of current income added on top */
  sec: number;
  /** cosmetic badge id granted (shown in the collection header) */
  badge: string;
}

export const COLLECTION_MILESTONES: CollectionMilestone[] = [
  { id: 'c25', kind: 'pct', target: 0.25, label: 'Collect 25% of all freaks', min: 20_000, sec: 120, badge: 'badge_quarter' },
  { id: 'c50', kind: 'pct', target: 0.5, label: 'Collect 50% of all freaks', min: 120_000, sec: 240, badge: 'badge_half' },
  { id: 'c75', kind: 'pct', target: 0.75, label: 'Collect 75% of all freaks', min: 700_000, sec: 360, badge: 'badge_three_quarter' },
  { id: 'c100', kind: 'pct', target: 1, label: 'Collect 100% — the complete FREAKDEX', min: 8_000_000, sec: 900, badge: 'badge_complete' },
  { id: 'perfect', kind: 'perfect', label: 'Collect all 6 variants of one freak', min: 60_000, sec: 180, badge: 'badge_perfect' },
];

// one "master every variant of this tier" milestone per tier that has families
for (const r of FAMILY_RARITIES) {
  COLLECTION_MILESTONES.push({
    id: `rar_${r}`,
    kind: 'rarity',
    rarity: r,
    label: `Master every ${RARITIES[r].name} freak`,
    min: 40_000 * (r + 1),
    sec: 150,
    badge: `badge_tier_${r}`,
  });
}

export function collectionGoalReached(m: CollectionMilestone, d: { familyMut: Record<string, string[]> }): boolean {
  if (m.kind === 'pct') return collectionPct(d) >= (m.target ?? 0);
  if (m.kind === 'perfect') return FAMILIES.some((f) => familyVariantCount(d, f.family) >= VARIANTS.length);
  if (m.kind === 'rarity') {
    const fams = FAMILIES.filter((f) => f.rarity === m.rarity);
    return fams.length > 0 && fams.every((f) => familyVariantCount(d, f.family) >= VARIANTS.length);
  }
  return false;
}

export function collectionReward(m: CollectionMilestone, incomePerSec: number): number {
  return Math.max(m.min, Math.round(incomePerSec * m.sec));
}

/** Progress towards a milestone as 0..1 (for the UI progress bars). */
export function collectionProgress(m: CollectionMilestone, d: { familyMut: Record<string, string[]> }): number {
  if (m.kind === 'pct') return Math.min(1, collectionPct(d) / (m.target ?? 1));
  if (m.kind === 'perfect') {
    const best = Math.max(0, ...FAMILIES.map((f) => familyVariantCount(d, f.family)));
    return best / VARIANTS.length;
  }
  if (m.kind === 'rarity') {
    const fams = FAMILIES.filter((f) => f.rarity === m.rarity);
    const got = fams.reduce((a, f) => a + familyVariantCount(d, f.family), 0);
    return fams.length ? got / (fams.length * VARIANTS.length) : 0;
  }
  return 0;
}

/** All 36 parts belong to a family; expose a sanity count for the UI. */
export const FUSABLE_PART_COUNT = PARTS.filter((p) => !!PART_BY_ID[p.id]).length;
