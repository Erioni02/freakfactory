// The Research Lab (Phase 4). A long-term progression track fed by the Research
// Points (RP) that weekly contracts, factory orders, the mystery specimen and the
// ULTIMATE EXPERIMENT already pay out. Players spend RP on a small *tree* of
// projects across three branches — Mutation / Factory / Creature — that grant
// permanent (but modest) production, mutation and discovery bonuses, plus the
// laboratory themes the Factory Customization screen uses.
//
// Kept Phaser-free (like daily.ts / weekly.ts) so the branch rules and the
// aggregated effects can be reasoned about — and unit-checked — on their own.
// Nothing here invents new creatures or mutations: every bonus rides the existing
// economy helpers.

export type ResearchBranch = 'mutation' | 'factory' | 'creature';

/** The permanent modifiers a completed project contributes. */
export interface ResearchEffect {
  /** multiplies per-second income (compounds across projects) */
  prodMult?: number;
  /** multiplies the conveyor speed */
  beltMult?: number;
  /** multiplies the part spawn interval (< 1 = parts arrive sooner) */
  spawnMult?: number;
  /** adds to the mutation chance */
  mutAdd?: number;
  /** adds to the shiny-part chance */
  shinyAdd?: number;
  /** multiplies the first-discovery coin bonus */
  discMult?: number;
  /** reveals secret-recipe hints in the FREAKDEX */
  clue?: boolean;
  /** unlocks a factory theme (see customize.ts) */
  unlockTheme?: string;
}

export interface ResearchProject {
  id: string;
  branch: ResearchBranch;
  /** visual row in the tree (0 = top of its branch) */
  tier: number;
  name: string;
  /** what the project unlocks, in plain language */
  desc: string;
  /** cost in Research Points */
  cost: number;
  /** project ids that must be completed first */
  requires: string[];
  effect: ResearchEffect;
}

export interface ResearchBranchInfo {
  id: ResearchBranch;
  name: string;
  css: string;
  color: number;
  blurb: string;
}

export const RESEARCH_BRANCHES: ResearchBranchInfo[] = [
  { id: 'mutation', name: 'MUTATION RESEARCH', css: '#c070ff', color: 0xc070ff, blurb: 'Bend the freaks toward rarer mutations.' },
  { id: 'factory', name: 'FACTORY RESEARCH', css: '#9dff5a', color: 0x9dff5a, blurb: 'Squeeze more production out of the line.' },
  { id: 'creature', name: 'CREATURE RESEARCH', css: '#4f9dff', color: 0x4f9dff, blurb: 'Understand the freaks and their recipes.' },
];

export const RESEARCH_PROJECTS: ResearchProject[] = [
  // ---- Mutation branch ----
  { id: 'm1', branch: 'mutation', tier: 0, name: 'Mutagen Baseline', cost: 30, requires: [], desc: 'Mutation chance +2%', effect: { mutAdd: 0.02 } },
  { id: 'm2', branch: 'mutation', tier: 1, name: 'Compound Tracking', cost: 60, requires: ['m1'], desc: 'Mutation chance +3%', effect: { mutAdd: 0.03 } },
  { id: 'm3', branch: 'mutation', tier: 2, name: 'Radiant Serum', cost: 70, requires: ['m1'], desc: 'Shiny parts +2%', effect: { shinyAdd: 0.02 } },
  { id: 'm4', branch: 'mutation', tier: 3, name: 'Unstable Reaction', cost: 140, requires: ['m2', 'm3'], desc: 'Mutation +2% · unlocks NEON LAB', effect: { mutAdd: 0.02, unlockTheme: 'neon' } },

  // ---- Factory branch ----
  { id: 'f1', branch: 'factory', tier: 0, name: 'Conveyor Tuning', cost: 30, requires: [], desc: 'Belt speed +12%', effect: { beltMult: 1.12 } },
  { id: 'f2', branch: 'factory', tier: 1, name: 'Auto-Loader', cost: 60, requires: ['f1'], desc: 'Parts arrive 12% sooner', effect: { spawnMult: 0.88 } },
  { id: 'f3', branch: 'factory', tier: 2, name: 'Process Efficiency', cost: 70, requires: ['f1'], desc: 'Income +12%', effect: { prodMult: 1.12 } },
  { id: 'f4', branch: 'factory', tier: 3, name: 'Overclock Core', cost: 140, requires: ['f2', 'f3'], desc: 'Income +18% · unlocks TOXIC LAB', effect: { prodMult: 1.18, unlockTheme: 'toxic' } },

  // ---- Creature branch ----
  { id: 'c1', branch: 'creature', tier: 0, name: 'Field Notes', cost: 30, requires: [], desc: 'Discovery bonus +25%', effect: { discMult: 1.25 } },
  { id: 'c2', branch: 'creature', tier: 1, name: 'Recipe Archive', cost: 60, requires: ['c1'], desc: 'Secret-recipe hints · discovery +10%', effect: { discMult: 1.1, clue: true } },
  { id: 'c3', branch: 'creature', tier: 2, name: 'Genome Atlas', cost: 70, requires: ['c1'], desc: 'Shiny parts +2%', effect: { shinyAdd: 0.02 } },
  { id: 'c4', branch: 'creature', tier: 3, name: 'Rare Taxon', cost: 140, requires: ['c2', 'c3'], desc: 'Discovery +30% · unlocks GOLDEN LAB', effect: { discMult: 1.3, unlockTheme: 'golden' } },
];

export const PROJECT_BY_ID: Record<string, ResearchProject> = Object.fromEntries(RESEARCH_PROJECTS.map((p) => [p.id, p]));

export function projectsOf(branch: ResearchBranch): ResearchProject[] {
  return RESEARCH_PROJECTS.filter((p) => p.branch === branch).sort((a, b) => a.tier - b.tier || a.id.localeCompare(b.id));
}

/** Total RP needed to finish the whole tree (used to show overall progress). */
export const RESEARCH_TOTAL_COST = RESEARCH_PROJECTS.reduce((n, p) => n + p.cost, 0);

// ------------------------------------------------------------------- save

export interface ResearchSave {
  /** completed project ids */
  done: string[];
}

export function defaultResearch(): ResearchSave {
  return { done: [] };
}

export function normalizeResearch(raw: unknown): ResearchSave {
  const d = defaultResearch();
  if (!raw || typeof raw !== 'object') return d;
  const r = raw as Partial<ResearchSave>;
  d.done = Array.isArray(r.done) ? r.done.filter((id) => typeof id === 'string' && !!PROJECT_BY_ID[id]) : [];
  return d;
}

// ------------------------------------------------------------------- rules

export function isDone(save: ResearchSave, id: string): boolean {
  return save.done.includes(id);
}

/** A project can be started once every prerequisite is done and it isn't already done. */
export function isAvailable(save: ResearchSave, id: string): boolean {
  const p = PROJECT_BY_ID[id];
  if (!p || isDone(save, id)) return false;
  return p.requires.every((r) => isDone(save, r));
}

/** Locked = not done and at least one prerequisite is missing. */
export function isLocked(save: ResearchSave, id: string): boolean {
  return !isDone(save, id) && !isAvailable(save, id);
}

// ------------------------------------------------------------------- effects

export interface ResearchEffects {
  prodMult: number;
  beltMult: number;
  spawnMult: number;
  mutAdd: number;
  shinyAdd: number;
  discMult: number;
  clue: boolean;
  themes: string[];
}

const NO_EFFECTS: ResearchEffects = { prodMult: 1, beltMult: 1, spawnMult: 1, mutAdd: 0, shinyAdd: 0, discMult: 1, clue: false, themes: [] };

/** Aggregate every completed project into a single modifier set. */
export function researchEffects(done: string[]): ResearchEffects {
  if (!done.length) return { ...NO_EFFECTS, themes: [] };
  const e: ResearchEffects = { ...NO_EFFECTS, themes: [] };
  for (const id of done) {
    const p = PROJECT_BY_ID[id];
    if (!p) continue;
    const f = p.effect;
    if (f.prodMult) e.prodMult *= f.prodMult;
    if (f.beltMult) e.beltMult *= f.beltMult;
    if (f.spawnMult) e.spawnMult *= f.spawnMult;
    if (f.mutAdd) e.mutAdd += f.mutAdd;
    if (f.shinyAdd) e.shinyAdd += f.shinyAdd;
    if (f.discMult) e.discMult *= f.discMult;
    if (f.clue) e.clue = true;
    if (f.unlockTheme) e.themes.push(f.unlockTheme);
  }
  return e;
}

/** Themes granted by completed research (consumed by the customization screen). */
export function researchThemes(done: string[]): string[] {
  return researchEffects(done).themes;
}

/** Branch completion fraction (0..1) — drives the tree's per-branch progress bars. */
export function branchProgress(save: ResearchSave, branch: ResearchBranch): number {
  const ps = projectsOf(branch);
  const n = ps.filter((p) => isDone(save, p.id)).length;
  return ps.length ? n / ps.length : 0;
}

/** Sanity check, run once in dev builds alongside economy.selfCheck(). */
export function selfCheck(): string[] {
  const problems: string[] = [];
  const seen = new Set<string>();
  for (const p of RESEARCH_PROJECTS) {
    if (seen.has(p.id)) problems.push(`duplicate research id ${p.id}`);
    seen.add(p.id);
    if (p.cost <= 0) problems.push(`research ${p.id} has no cost`);
    for (const r of p.requires) if (!PROJECT_BY_ID[r]) problems.push(`research ${p.id} requires unknown ${r}`);
  }
  // every branch must be completable (its tier-3 project reachable from tier 0)
  for (const b of RESEARCH_BRANCHES) {
    const ps = projectsOf(b.id);
    if (!ps.length) problems.push(`branch ${b.id} has no projects`);
    const top = ps[ps.length - 1];
    if (top.requires.length === 0) problems.push(`branch ${b.id} top project has no prerequisites`);
  }
  const finishable = RESEARCH_PROJECTS.every((p) => p.requires.every((r) => PROJECT_BY_ID[r].tier < p.tier));
  if (!finishable) problems.push('a research prerequisite does not sit in an earlier tier');
  return problems;
}
