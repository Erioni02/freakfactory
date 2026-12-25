import { MAX_PODS, MUTATION_BY_ID, MutationId, PACKS, PART_BY_ID, Rarity, SLOTS, Slot, UPGRADE_BY_ID, UpgradeId } from './data';
import {
  CHALLENGE_COUNT,
  ChallengeDef,
  ChallengeKind,
  CollectionSummary,
  MILESTONES,
  canClaim as dailyCanClaim,
  challengeById,
  challengesForDay,
  claimReward as dailyClaimReward,
  dayKey,
  eventForDay,
  milestoneGoalReached,
  recipeForDay,
  syncDaily as syncDailyState,
} from './daily';
import {
  Creature,
  baseIncome,
  binCapacity,
  comboKey,
  creatureRarity,
  discoveryBonus,
  incomeMultiplier,
  offlineCapHours,
  offlineRate,
  podCost,
  rollMutation,
  secretFamily,
  sellValue,
  upgradeCost,
} from './economy';
import { BinItem, SaveData, defaultSave, loadSave, wipeSave, writeSave } from './save';
import { COLLECTION_MILESTONES, CollectionMilestone, collectionGoalReached, collectionPct } from './collection';
import {
  ULTIMATE_BADGE,
  ULTIMATE_GOALS,
  WEEKLY_CONTRACT_COUNT,
  WeeklyContractDef,
  syncWeekly,
  weekKey,
  weeklyContractsFor,
} from './weekly';
import { OrderCtx, OrderDef, orderMatches, reachableParts, syncOrders } from './orders';
import { specimenFor, syncSpecimen } from './specimen';
import {
  PROJECT_BY_ID,
  RESEARCH_PROJECTS,
  ResearchEffects,
  ResearchProject,
  isAvailable as researchAvailable,
  isDone as researchDone,
  isLocked as researchLocked,
  researchEffects,
} from './research';
import { CustomCtx, DECOR_BY_ID, DECORATIONS, DecorDef, DEFAULT_THEME, THEME_BY_ID, THEMES, ThemeDef, decorUnlocked, themeUnlocked } from './customize';

type Handler = (...args: unknown[]) => void;

class Emitter {
  private map = new Map<string, Set<Handler>>();
  on(ev: string, fn: Handler) {
    if (!this.map.has(ev)) this.map.set(ev, new Set());
    this.map.get(ev)!.add(fn);
    return () => this.map.get(ev)?.delete(fn);
  }
  emit(ev: string, ...args: unknown[]) {
    this.map.get(ev)?.forEach((f) => f(...args));
  }
  clear() {
    this.map.clear();
  }
}

export interface FuseResult {
  creature: Creature;
  rarity: Rarity;
  isNew: boolean;
  isNewSecret: boolean;
  newParts: string[];
  bonus: number;
  /** the creature used today's spotlighted mutation for the first time today */
  featuredMutation: boolean;
  /** the creature completed today's featured secret recipe for the first time today */
  featuredRecipe: boolean;
  /** this fusion collected a variant of its family that had never been seen before */
  newVariant: boolean;
}

export type Selection = Record<Slot, number>;

export class GameState extends Emitter {
  d: SaveData;
  /** wall-clock ms when the mutation storm ends */
  stormEnd = 0;
  /** today's spotlighted mutation + featured secret recipe (cached per day) */
  featuredMut!: MutationId;
  featuredRecipe!: string;
  private lastTick = Date.now();
  private dirty = false;
  /** cached aggregation of the completed research projects (invalidated on change) */
  private rxCache: ResearchEffects | null = null;

  constructor() {
    super();
    this.d = loadSave();
    this.sanitize();
    this.refreshDaily();
  }

  /** (re)compute the day-scoped spotlights from the currently open day */
  private refreshDaily() {
    const t = this.d.daily.day || dayKey(Date.now());
    this.featuredMut = eventForDay(t).id;
    this.featuredRecipe = recipeForDay(t).family;
  }

  /** drop anything that references parts that no longer exist */
  private sanitize() {
    const ok = (id: string) => !!PART_BY_ID[id];
    for (const s of SLOTS) this.d.bins[s] = this.d.bins[s].filter((b) => b && ok(b.id) && PART_BY_ID[b.id].slot === s);
    this.d.pods = this.d.pods.map((c) => (c && ok(c.head) && ok(c.body) && ok(c.legs) ? c : null));
    const pc = this.d.pending;
    if (pc && !(ok(pc.head) && ok(pc.body) && ok(pc.legs))) this.d.pending = null;
    if (this.d.packs < 1) this.d.packs = 1;
    if (this.d.packs > PACKS.length) this.d.packs = PACKS.length;
  }

  get u() {
    return this.d.upgrades;
  }

  save() {
    writeSave(this.d);
    this.dirty = false;
  }

  markDirty() {
    this.dirty = true;
  }

  get isDirty() {
    return this.dirty;
  }

  reset() {
    wipeSave();
    this.d = defaultSave();
    this.lastTick = Date.now();
    this.rxCache = null;
    this.save();
  }

  // ---------- money ----------
  get boosted(): boolean {
    return Date.now() < this.d.boostEnd;
  }

  get storming(): boolean {
    return Date.now() < this.stormEnd;
  }

  creatureIncome(c: Creature): number {
    return baseIncome(c) * incomeMultiplier(this.u, this.rx().prodMult) * (this.boosted ? 2 : 1) * this.eventMult(c);
  }

  /** today's spotlighted mutation earns a temporary bonus */
  eventMult(c: Creature): number {
    return c.mut && c.mut === this.featuredMut ? 1.5 : 1;
  }

  incomePerSec(): number {
    let sum = 0;
    for (let i = 0; i < this.d.podCount; i++) {
      const c = this.d.pods[i];
      if (c) sum += this.creatureIncome(c);
    }
    return sum;
  }

  addMoney(n: number) {
    if (!(n > 0)) return;
    this.d.money += n;
    this.d.totalEarned += n;
    this.dirty = true;
    this.emit('money');
  }

  spend(n: number): boolean {
    if (this.d.money + 1e-9 < n) return false;
    this.d.money = Math.max(0, this.d.money - n);
    this.dirty = true;
    this.emit('money');
    return true;
  }

  /** Accrue income using wall-clock time, so throttled frames never lose money. */
  tick(): number {
    const now = Date.now();
    let dt = (now - this.lastTick) / 1000;
    this.lastTick = now;
    if (dt <= 0) return 0;
    // long gaps (tab hidden / device asleep) are paid out as offline earnings instead
    if (dt > 5) return 0;
    const earned = this.incomePerSec() * dt;
    if (earned > 0) {
      this.d.money += earned;
      this.d.totalEarned += earned;
      this.dirty = true;
    }
    return earned;
  }

  resyncClock() {
    this.lastTick = Date.now();
  }

  /** Earnings for time spent away since `since` (ms). Returns amount and seconds counted. */
  offlineEarnings(since: number): { amount: number; seconds: number; capped: boolean } {
    const elapsed = Math.max(0, (Date.now() - since) / 1000);
    const cap = offlineCapHours(this.u) * 3600;
    const seconds = Math.min(elapsed, cap);
    // no boost for offline time
    let inc = 0;
    for (let i = 0; i < this.d.podCount; i++) {
      const c = this.d.pods[i];
      if (c) inc += baseIncome(c) * incomeMultiplier(this.u, this.rx().prodMult);
    }
    return { amount: inc * seconds * offlineRate(this.u), seconds, capped: elapsed > cap };
  }

  // ---------- bins ----------
  binCap(): number {
    return binCapacity(this.u);
  }

  binFull(slot: Slot): boolean {
    return this.d.bins[slot].length >= this.binCap();
  }

  binAdd(slot: Slot, item: BinItem): boolean {
    if (this.binFull(slot)) return false;
    this.d.bins[slot].push(item);
    if (!this.d.parts.includes(item.id)) {
      this.d.parts.push(item.id);
      this.emit('partDiscovered', item.id);
    }
    this.dirty = true;
    this.emit('bins', slot);
    this.track('parts');
    return true;
  }

  binRemove(slot: Slot, index: number): BinItem | null {
    const arr = this.d.bins[slot];
    if (index < 0 || index >= arr.length) return null;
    const [it] = arr.splice(index, 1);
    this.dirty = true;
    this.emit('bins', slot);
    return it;
  }

  canFuse(sel: Selection): boolean {
    return SLOTS.every((s) => sel[s] >= 0 && sel[s] < this.d.bins[s].length);
  }

  fuse(sel: Selection, rng: () => number = Math.random): FuseResult | null {
    if (!this.canFuse(sel)) return null;
    const items = {} as Record<Slot, BinItem>;
    for (const s of SLOTS) items[s] = this.d.bins[s][sel[s]];
    for (const s of SLOTS) this.d.bins[s].splice(sel[s], 1);
    const shiny = SLOTS.filter((s) => items[s].shiny).length;
    const mut = rollMutation(this.u, shiny, this.storming, rng, this.featuredMut, this.rx().mutAdd);
    const creature: Creature = {
      uid: 'c' + this.d.nextUid++,
      head: items.head.id,
      body: items.body.id,
      legs: items.legs.id,
      mut,
    };
    const key = comboKey(creature.head, creature.body, creature.legs);
    const isNew = !this.d.discovered.includes(key);
    if (isNew) this.d.discovered.push(key);
    const fam = secretFamily(creature.head, creature.body, creature.legs);
    const isNewSecret = !!fam && !this.d.secrets.includes(fam);
    if (fam && isNewSecret) this.d.secrets.push(fam);
    // creature collection: record which variant (normal or mutation) of each family is now owned
    let newVariant = false;
    if (fam) {
      const variant = mut ?? 'normal';
      const owned = (this.d.familyMut[fam] ??= []);
      if (!owned.includes(variant)) {
        owned.push(variant);
        newVariant = true;
      }
    }
    if (mut) {
      this.d.stats.mutants++;
      if (!this.d.mutationsSeen.includes(mut)) this.d.mutationsSeen.push(mut);
    }
    // daily spotlights: bank the objective the first time it is satisfied today
    const daily = this.d.daily;
    const featuredMutation = !!mut && mut === this.featuredMut && !daily.eDone;
    if (featuredMutation) daily.eDone = true;
    const featuredRecipe = !!fam && fam === this.featuredRecipe && !daily.rDone;
    if (featuredRecipe) daily.rDone = true;
    this.d.created++;
    // challenge / contract progress (daily hub + weekly contracts)
    this.track('fuse');
    if (isNew) this.track('combo');
    if (mut) this.track('mutation');
    if (fam) this.track('secret');
    // factory customers & the weekly mystery specimen
    const rarity = creatureRarity(creature.head, creature.body, creature.legs);
    this.orderProgress({ head: creature.head, body: creature.body, legs: creature.legs, mut, rarity, isNew, family: fam });
    this.specimenFuse(fam);
    this.d.pending = creature;
    const bonus = isNew ? discoveryBonus(creature, this.u, this.rx().discMult) : 0;
    if (bonus > 0) this.addMoney(bonus);
    this.dirty = true;
    for (const s of SLOTS) this.emit('bins', s);
    return {
      creature,
      rarity,
      isNew,
      isNewSecret,
      newParts: [],
      bonus,
      featuredMutation,
      featuredRecipe,
      newVariant,
    };
  }

  // ---------- pods ----------
  freePod(): number {
    for (let i = 0; i < this.d.podCount; i++) if (!this.d.pods[i]) return i;
    return -1;
  }

  weakestPod(): number {
    let best = -1;
    let bestInc = Infinity;
    for (let i = 0; i < this.d.podCount; i++) {
      const c = this.d.pods[i];
      if (c) {
        const inc = this.creatureIncome(c);
        if (inc < bestInc) {
          bestInc = inc;
          best = i;
        }
      }
    }
    return best;
  }

  place(c: Creature, index: number): Creature | null {
    if (index < 0 || index >= this.d.podCount) return null;
    const old = this.d.pods[index];
    this.d.pods[index] = c;
    this.d.bestIncome = Math.max(this.d.bestIncome, this.incomePerSec());
    this.dirty = true;
    this.emit('pods', index);
    this.emit('money');
    return old;
  }

  /** Put the pending creature in a pod. If the pod was occupied the old one is sold. */
  placePending(index: number): { old: Creature | null; soldFor: number } {
    const c = this.d.pending;
    if (!c) return { old: null, soldFor: 0 };
    this.d.pending = null;
    const old = this.place(c, index);
    const soldFor = old ? this.sell(old) : 0;
    this.track('place');
    return { old, soldFor };
  }

  sellPending(): number {
    const c = this.d.pending;
    if (!c) return 0;
    this.d.pending = null;
    const v = this.sell(c);
    this.track('sell');
    return v;
  }

  sell(c: Creature): number {
    const v = sellValue(c, this.u, this.rx().prodMult);
    this.d.stats.sold++;
    this.addMoney(v);
    return v;
  }

  sellPod(index: number): number {
    const c = this.d.pods[index];
    if (!c) return 0;
    this.d.pods[index] = null;
    this.emit('pods', index);
    const v = this.sell(c);
    this.track('sell');
    return v;
  }

  swapPods(a: number, b: number) {
    const t = this.d.pods[a];
    this.d.pods[a] = this.d.pods[b];
    this.d.pods[b] = t;
    this.dirty = true;
    this.emit('pods', a);
    this.emit('pods', b);
  }

  nextPodCost(): number {
    return this.d.podCount >= MAX_PODS ? Infinity : podCost(this.d.podCount);
  }

  buyPod(): boolean {
    if (this.d.podCount >= MAX_PODS) return false;
    if (!this.spend(this.nextPodCost())) return false;
    this.d.podCount++;
    this.emit('pods', this.d.podCount - 1);
    this.emit('podCount');
    return true;
  }

  // ---------- upgrades / research ----------
  upgradeCost(id: UpgradeId): number {
    const lvl = this.u[id];
    return lvl >= UPGRADE_BY_ID[id].max ? Infinity : upgradeCost(id, lvl);
  }

  buyUpgrade(id: UpgradeId): boolean {
    if (this.u[id] >= UPGRADE_BY_ID[id].max) return false;
    if (!this.spend(this.upgradeCost(id))) return false;
    this.u[id]++;
    this.track('upgrade');
    this.emit('upgrades', id);
    return true;
  }

  nextPack() {
    return PACKS[this.d.packs] ?? null;
  }

  buyPack(): boolean {
    const p = this.nextPack();
    if (!p) return false;
    if (!this.spend(p.cost)) return false;
    this.d.packs++;
    this.emit('packs', p.id);
    return true;
  }

  // ---------- boosts ----------
  addBoost(seconds: number) {
    const now = Date.now();
    this.d.boostEnd = Math.max(now, this.d.boostEnd) + seconds * 1000;
    this.dirty = true;
    this.emit('boost');
  }

  mutationLabel(c: Creature) {
    return c.mut ? MUTATION_BY_ID[c.mut] : null;
  }

  // ---------- daily return loop ----------

  /** the effective "today" — never moves backwards, even if the clock is changed */
  today(): string {
    return this.d.daily.maxDay || dayKey(Date.now());
  }

  /** Roll the stored state onto today's calendar day. Returns true if a new day opened. */
  dailyRollover(): boolean {
    const { newDay } = syncDailyState(this.d.daily, dayKey(Date.now()));
    if (newDay) {
      this.dirty = true;
      this.refreshDaily();
    }
    return newDay;
  }

  dailyChallenges(): ChallengeDef[] {
    return challengesForDay(this.d.daily.day || dayKey(Date.now()));
  }

  /** Record progress on any matching challenge. Returns the indices that just completed. */
  dailyCount(kind: ChallengeKind, n = 1): number[] {
    const d = this.d.daily;
    const chs = this.dailyChallenges();
    const done: number[] = [];
    for (let i = 0; i < CHALLENGE_COUNT; i++) {
      const c = chs[i];
      if (c.kind !== kind || d.cProg[i] >= c.target) continue;
      d.cProg[i] = Math.min(c.target, d.cProg[i] + n);
      if (d.cProg[i] >= c.target) done.push(i);
    }
    if (done.length) this.dirty = true;
    return done;
  }

  collectionSummary(): CollectionSummary {
    return {
      discovered: this.d.discovered.length,
      secrets: this.d.secrets.length,
      parts: this.d.parts.length,
      mutations: this.d.mutationsSeen.length,
      packs: this.d.packs,
    };
  }

  /** Collection milestones whose goal is met but not yet banked. */
  pendingMilestones() {
    const s = this.collectionSummary();
    return MILESTONES.filter((m) => !this.d.daily.milestones.includes(m.id) && milestoneGoalReached(m, s));
  }

  /** Creature-collection milestones met but not yet claimed. */
  pendingCollectionMilestones(): CollectionMilestone[] {
    return COLLECTION_MILESTONES.filter((m) => !this.d.collectionAwards.includes(m.id) && collectionGoalReached(m, this.d));
  }

  collectionMilestoneClaimed(id: string): boolean {
    return this.d.collectionAwards.includes(id);
  }

  /**
   * Bank a creature-collection milestone (the caller pays the coins, like the
   * daily claims). Returns the milestone when it was genuinely claimed.
   */
  claimCollectionMilestone(id: string): CollectionMilestone | null {
    const m = COLLECTION_MILESTONES.find((x) => x.id === id);
    if (!m || this.d.collectionAwards.includes(id)) return null;
    if (!collectionGoalReached(m, this.d)) return null;
    this.d.collectionAwards.push(id);
    this.dirty = true;
    return m;
  }

  /** True when there is anything in the daily hub worth a visit. */
  dailyReady(): boolean {
    return this.dailyTabReady().some(Boolean);
  }

  /** Per-tab "unclaimed reward" flags: [rewards, quests, event, recipe, awards]. */
  dailyTabReady(): boolean[] {
    const d = this.d.daily;
    const chs = this.dailyChallenges();
    let quests = false;
    for (let i = 0; i < CHALLENGE_COUNT; i++) if (d.cProg[i] >= chs[i].target && !d.cClaimed[i]) quests = true;
    if (d.cClaimed.every(Boolean) && !d.cBonus) quests = true;
    return [
      dailyCanClaim(d, this.today()),
      quests,
      d.eDone && !d.eClaimed,
      d.rDone && !d.rClaimed,
      this.pendingMilestones().length > 0,
    ];
  }

  /** Claim the day's reward; returns the granted cycle day (0 if already claimed). */
  claimDailyReward(): number {
    const day = dailyClaimReward(this.d.daily, this.today());
    if (day) this.dirty = true;
    return day;
  }

  challengeDef(i: number): ChallengeDef | undefined {
    return this.dailyChallenges()[i];
  }

  /** Look up a challenge definition by id (used by the UI). */
  challengeInfo(id: string) {
    return challengeById(id);
  }

  // ---------- research points ----------

  get research(): number {
    return this.d.research;
  }

  addResearch(n: number) {
    if (!(n > 0)) return;
    this.d.research += n;
    this.dirty = true;
    this.emit('research');
  }

  /** Aggregated permanent modifiers from every completed research project. */
  researchEffect(): ResearchEffects {
    return this.rx();
  }

  /** Cached aggregation of the completed projects (invalidated whenever the tree changes). */
  private rx(): ResearchEffects {
    return (this.rxCache ??= researchEffects(this.d.lab.done));
  }

  researchProjects(): ResearchProject[] {
    return RESEARCH_PROJECTS;
  }

  project(id: string): ResearchProject | undefined {
    return PROJECT_BY_ID[id];
  }

  researchDone(id: string): boolean {
    return researchDone(this.d.lab, id);
  }

  researchAvailable(id: string): boolean {
    return researchAvailable(this.d.lab, id);
  }

  researchLocked(id: string): boolean {
    return researchLocked(this.d.lab, id);
  }

  /** Start a research project when it is available and affordable; spends its RP cost. */
  buyResearch(id: string): boolean {
    const p = PROJECT_BY_ID[id];
    if (!p || !this.researchAvailable(id)) return false;
    if (this.d.research + 1e-9 < p.cost) return false;
    this.d.research -= p.cost;
    this.d.lab.done.push(id);
    this.rxCache = null;
    this.dirty = true;
    this.emit('research');
    this.emit('lab', id);
    // finishing a project can unlock a factory theme, so the room may need restyling
    this.emit('custom');
    return true;
  }

  /** True when the Lab has a project the player can start right now. */
  labReady(): boolean {
    if (this.d.research <= 0) return false;
    return RESEARCH_PROJECTS.some((p) => this.researchAvailable(p.id) && p.cost <= this.d.research);
  }

  // ---------- weekly factory contracts ----------

  /** the effective "this week" key — never moves backwards */
  week(): string {
    return this.d.weekly.maxWeek || weekKey(Date.now());
  }

  /** Roll the weekly contracts, customers and specimen onto the current week/day. */
  returnLoopRollover(): { newWeek: boolean; newDay: boolean } {
    const wk = weekKey(Date.now());
    const newWeek = syncWeekly(this.d.weekly, wk).newWeek;
    syncSpecimen(this.d.specimen, wk);
    const newDay = syncOrders(this.d.orders, dayKey(Date.now()), reachableParts(this.d.packs)).newDay;
    if (newWeek || newDay) this.dirty = true;
    return { newWeek, newDay };
  }

  weeklyContracts(): WeeklyContractDef[] {
    return weeklyContractsFor(this.week());
  }

  /** Record progress on both the daily challenges and the weekly contracts. */
  private track(kind: ChallengeKind, n = 1) {
    this.dailyCount(kind, n);
    this.weeklyCount(kind, n);
  }

  weeklyCount(kind: ChallengeKind, n = 1) {
    const w = this.d.weekly;
    const cs = this.weeklyContracts();
    let changed = false;
    for (let i = 0; i < WEEKLY_CONTRACT_COUNT; i++) {
      const c = cs[i];
      if (c.kind !== kind || w.prog[i] >= c.target) continue;
      w.prog[i] = Math.min(c.target, w.prog[i] + n);
      changed = true;
    }
    for (let i = 0; i < ULTIMATE_GOALS.length; i++) {
      const g = ULTIMATE_GOALS[i];
      if (g.kind !== kind || w.ultProg[i] >= g.target) continue;
      w.ultProg[i] = Math.min(g.target, w.ultProg[i] + n);
      changed = true;
    }
    if (changed) this.dirty = true;
  }

  /** Per-tab "unclaimed reward" flags for the weekly hub: [contracts, orders, specimen]. */
  weeklyTabReady(): boolean[] {
    const w = this.d.weekly;
    const cs = this.weeklyContracts();
    let contracts = false;
    for (let i = 0; i < WEEKLY_CONTRACT_COUNT; i++) if (w.prog[i] >= cs[i].target && !w.claimed[i]) contracts = true;
    if (w.claimed.every(Boolean) && !w.bonusClaimed) contracts = true;
    const ultDone = w.ultProg.every((v, i) => v >= ULTIMATE_GOALS[i].target);
    if (ultDone && !w.ultClaimed) contracts = true;
    const o = this.d.orders;
    const orders = o.list.some((_, i) => o.done[i] && !o.claimed[i]);
    const specimen = this.d.specimen.solved && !this.d.specimen.claimed;
    return [contracts, orders, specimen];
  }

  weeklyReady(): boolean {
    return this.weeklyTabReady().some(Boolean);
  }

  // ---------- factory customers & special orders ----------

  private orderProgress(ctx: OrderCtx) {
    const o = this.d.orders;
    let changed = false;
    for (let i = 0; i < o.list.length; i++) {
      if (o.done[i]) continue;
      if (orderMatches(o.list[i], ctx)) {
        o.done[i] = true;
        changed = true;
      }
    }
    if (changed) this.dirty = true;
  }

  orders(): OrderDef[] {
    return this.d.orders.list;
  }

  // ---------- weekly mystery specimen ----------

  private specimenFuse(family: string | null) {
    const s = this.d.specimen;
    s.fuses++;
    if (family && family === specimenFor(this.week()).family) s.solved = true;
    this.dirty = true;
  }

  // ---------- factory customization ----------

  /** Everything the cosmetic unlock rules need to know about this save. */
  customCtx(): CustomCtx {
    return {
      research: this.d.lab.done,
      collectionPct: collectionPct(this.d) * 100,
      ultimateBadge: this.d.weekly.badges.includes(ULTIMATE_BADGE),
      served: this.d.orders.served,
    };
  }

  themes(): ThemeDef[] {
    return THEMES;
  }

  decorations(): DecorDef[] {
    return DECORATIONS;
  }

  /** The currently equipped theme definition. */
  theme(): ThemeDef {
    return THEME_BY_ID[this.d.custom.theme] ?? THEME_BY_ID[DEFAULT_THEME];
  }

  themeUnlocked(id: string): boolean {
    const t = THEME_BY_ID[id];
    return !!t && themeUnlocked(t, this.customCtx());
  }

  decorUnlocked(id: string): boolean {
    const d = DECOR_BY_ID[id];
    return !!d && decorUnlocked(d, this.customCtx());
  }

  decorEquipped(id: string): boolean {
    return this.d.custom.decor.includes(id);
  }

  /** Equip a theme the player has unlocked. */
  equipTheme(id: string): boolean {
    if (!this.themeUnlocked(id) || this.d.custom.theme === id) return false;
    this.d.custom.theme = id;
    this.dirty = true;
    this.emit('custom');
    return true;
  }

  /** Add or remove an equipped decoration (only unlocked ones can be equipped). */
  toggleDecor(id: string): boolean {
    if (!this.decorUnlocked(id)) return false;
    const list = this.d.custom.decor;
    const i = list.indexOf(id);
    if (i >= 0) list.splice(i, 1);
    else list.push(id);
    this.dirty = true;
    this.emit('custom');
    return true;
  }
}
