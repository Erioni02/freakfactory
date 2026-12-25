// Factory Customization (Phase 6). Purely cosmetic: laboratory themes recolour the
// room and decorations add props to it. Nothing here changes income or odds — it
// is the "something personal to build" layer, deliberately kept separate from the
// gameplay-power upgrades (SHOP) and the Research Lab's small bonuses.
//
// Unlocks are *earned* through play, never bought with real money and never
// permanently missable:
//   • Collection milestones (how much of the FREAKDEX you have filled)
//   • Research (finishing a research project)
//   • Weekly goals (the ULTIMATE EXPERIMENT badge, orders served)
//
// Phaser-free like daily.ts / weekly.ts.

export type UnlockKind = 'default' | 'research' | 'collection' | 'ultimate' | 'served';

export interface UnlockRule {
  kind: UnlockKind;
  /** project id (research), percent (collection) or a count (served) */
  value?: string | number;
  /** human-readable requirement, shown while locked */
  label: string;
}

export interface ThemeDef {
  id: string;
  name: string;
  css: string;
  color: number;
  /** multiplies the background texture (0xffffff = unchanged) */
  tint: number;
  /** additive wash laid over the room */
  overlay: number;
  overlayAlpha: number;
  /** the overlay cycles through the spectrum instead of a fixed colour */
  rainbow?: boolean;
  /** accent colour for small glow highlights */
  accent: number;
  blurb: string;
  unlock: UnlockRule;
}

export interface DecorDef {
  id: string;
  name: string;
  desc: string;
  color: number;
  unlock: UnlockRule;
}

export const THEMES: ThemeDef[] = [
  { id: 'classic', name: 'CLASSIC LAB', css: '#c9c2ea', color: 0xc9c2ea, tint: 0xffffff, overlay: 0x000000, overlayAlpha: 0, accent: 0x7be04a, blurb: 'The factory as it was built.', unlock: { kind: 'default', label: 'Always available' } },
  { id: 'neon', name: 'NEON LAB', css: '#ff5fd0', color: 0xff5fd0, tint: 0xd9c2ff, overlay: 0x6a2fff, overlayAlpha: 0.2, accent: 0xff5fd0, blurb: 'Electric violet after-hours glow.', unlock: { kind: 'research', value: 'm4', label: 'Research “Unstable Reaction”' } },
  { id: 'toxic', name: 'TOXIC LAB', css: '#9dff5a', color: 0x9dff5a, tint: 0xc6ffb0, overlay: 0x39ff14, overlayAlpha: 0.16, accent: 0x9dff5a, blurb: 'Bubbling green sludge vats.', unlock: { kind: 'research', value: 'f4', label: 'Research “Overclock Core”' } },
  { id: 'frozen', name: 'FROZEN LAB', css: '#7fd8ff', color: 0x7fd8ff, tint: 0xbfe6ff, overlay: 0x2fa8ff, overlayAlpha: 0.2, accent: 0x7fd8ff, blurb: 'Cryo-cooled, icy blue corridors.', unlock: { kind: 'collection', value: 50, label: 'Fill 50% of the CREATURE COLLECTION' } },
  { id: 'golden', name: 'GOLDEN LAB', css: '#ffd84a', color: 0xffd84a, tint: 0xffe9a8, overlay: 0xffc928, overlayAlpha: 0.18, accent: 0xffd84a, blurb: 'Solid-gold plating, top to bottom.', unlock: { kind: 'research', value: 'c4', label: 'Research “Rare Taxon”' } },
  { id: 'rainbow', name: 'RAINBOW LAB', css: '#ffffff', color: 0xffffff, tint: 0xffffff, overlay: 0xff5fa2, overlayAlpha: 0.18, rainbow: true, accent: 0xff5fa2, blurb: 'The whole spectrum, slowly cycling.', unlock: { kind: 'ultimate', label: 'Complete THE ULTIMATE EXPERIMENT' } },
];

export const THEME_BY_ID: Record<string, ThemeDef> = Object.fromEntries(THEMES.map((t) => [t.id, t]));

export const DECORATIONS: DecorDef[] = [
  { id: 'shelf', name: 'Display Shelf', desc: 'A shelf of your finest freaks.', color: 0xc070ff, unlock: { kind: 'collection', value: 25, label: 'Fill 25% of the CREATURE COLLECTION' } },
  { id: 'beacon', name: 'Lab Beacon', desc: 'A rotating warning light.', color: 0xff4a5a, unlock: { kind: 'served', value: 5, label: 'Serve 5 factory customers' } },
  { id: 'vats', name: 'Specimen Vats', desc: 'Bubbling research tanks.', color: 0x3fd0b0, unlock: { kind: 'collection', value: 50, label: 'Fill 50% of the CREATURE COLLECTION' } },
  { id: 'trophy', name: 'Champion Trophy', desc: 'Proof of the Ultimate Experiment.', color: 0xffd84a, unlock: { kind: 'ultimate', label: 'Complete THE ULTIMATE EXPERIMENT' } },
];

export const DECOR_BY_ID: Record<string, DecorDef> = Object.fromEntries(DECORATIONS.map((d) => [d.id, d]));

/** Everything the unlock rules need to know about a save. */
export interface CustomCtx {
  /** completed research project ids */
  research: string[];
  /** creature-collection completion, 0..100 */
  collectionPct: number;
  /** the ULTIMATE EXPERIMENT badge was earned at least once */
  ultimateBadge: boolean;
  /** total factory orders served */
  served: number;
}

export function unlockMet(rule: UnlockRule, c: CustomCtx): boolean {
  switch (rule.kind) {
    case 'default':
      return true;
    case 'research':
      return c.research.includes(String(rule.value));
    case 'collection':
      return c.collectionPct >= Number(rule.value ?? 0);
    case 'ultimate':
      return c.ultimateBadge;
    case 'served':
      return c.served >= Number(rule.value ?? 0);
  }
}

export function themeUnlocked(t: ThemeDef, c: CustomCtx): boolean {
  return unlockMet(t.unlock, c);
}

export function decorUnlocked(d: DecorDef, c: CustomCtx): boolean {
  return unlockMet(d.unlock, c);
}

/** Human-readable progress toward an unlock, e.g. "32% / 50%". */
export function unlockProgress(rule: UnlockRule, c: CustomCtx): string {
  if (rule.kind === 'collection') return `${Math.min(100, Math.round(c.collectionPct))}% / ${rule.value}%`;
  if (rule.kind === 'served') return `${Math.min(Number(rule.value), c.served)} / ${rule.value} served`;
  return rule.label;
}

// ------------------------------------------------------------------- save

export interface CustomizeSave {
  /** equipped theme id */
  theme: string;
  /** equipped decoration ids (a subset of the unlocked ones) */
  decor: string[];
}

export const DEFAULT_THEME = 'classic';

export function defaultCustomize(): CustomizeSave {
  return { theme: DEFAULT_THEME, decor: [] };
}

export function normalizeCustomize(raw: unknown): CustomizeSave {
  const d = defaultCustomize();
  if (!raw || typeof raw !== 'object') return d;
  const r = raw as Partial<CustomizeSave>;
  d.theme = typeof r.theme === 'string' && THEME_BY_ID[r.theme] ? r.theme : DEFAULT_THEME;
  d.decor = Array.isArray(r.decor) ? r.decor.filter((id) => typeof id === 'string' && !!DECOR_BY_ID[id]) : [];
  return d;
}

/** Self-check run once in dev builds. */
export function selfCheck(): string[] {
  const problems: string[] = [];
  if (!THEMES.some((t) => t.unlock.kind === 'default')) problems.push('no default theme');
  const ids = new Set<string>();
  for (const t of [...THEMES, ...DECORATIONS]) {
    if (ids.has(t.id)) problems.push(`duplicate customization id ${t.id}`);
    ids.add(t.id);
  }
  return problems;
}
