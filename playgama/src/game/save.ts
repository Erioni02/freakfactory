import { MAX_PODS, START_PODS, Slot, UPGRADES } from './data';
import { Creature, Upgrades } from './economy';
import { DailySave, defaultDaily, normalizeDaily } from './daily';
import { WeeklySave, defaultWeekly, normalizeWeekly } from './weekly';
import { OrdersSave, defaultOrders, normalizeOrders } from './orders';
import { SpecimenSave, defaultSpecimen, normalizeSpecimen } from './specimen';
import { ResearchSave, defaultResearch, normalizeResearch } from './research';
import { CustomizeSave, defaultCustomize, normalizeCustomize } from './customize';
import { Platform } from '../systems/platform';

export interface BinItem {
  id: string;
  shiny: boolean;
}

export interface SaveData {
  v: number;
  money: number;
  totalEarned: number;
  bins: Record<Slot, BinItem[]>;
  pods: (Creature | null)[];
  podCount: number;
  upgrades: Upgrades;
  packs: number;
  discovered: string[];
  parts: string[];
  secrets: string[];
  mutationsSeen: string[];
  /** family id -> collected variant ids ('normal' or a mutation id) */
  familyMut: Record<string, string[]>;
  /** collection milestone ids already banked */
  collectionAwards: string[];
  created: number;
  bestIncome: number;
  tutorial: number;
  music: boolean;
  sfx: boolean;
  lastSeen: number;
  nextUid: number;
  boostEnd: number;
  /** a freshly fused creature waiting for the player to place or sell it */
  pending: Creature | null;
  stats: { sold: number; mutants: number; scrap: number };
  /** daily return-loop state (rewards, challenges, spotlights) */
  daily: DailySave;
  /** Research points earned from contracts, quests and discoveries (spent in the Lab) */
  research: number;
  /** weekly Factory Contracts state */
  weekly: WeeklySave;
  /** Factory Customers & Special Orders state */
  orders: OrdersSave;
  /** Weekly Mystery Specimen state */
  specimen: SpecimenSave;
  /** Research Lab: which projects have been completed (spent with `research`) */
  lab: ResearchSave;
  /** Factory customization: equipped theme + decorations (cosmetic only) */
  custom: CustomizeSave;
}

const KEY = 'freakfactory_save_v1';
export const SAVE_VERSION = 1;

export function defaultSave(): SaveData {
  const upgrades = Object.fromEntries(UPGRADES.map((u) => [u.id, 0])) as Upgrades;
  return {
    v: SAVE_VERSION,
    money: 25,
    totalEarned: 0,
    bins: { head: [], body: [], legs: [] },
    pods: new Array(MAX_PODS).fill(null),
    podCount: START_PODS,
    upgrades,
    packs: 1,
    discovered: [],
    parts: [],
    secrets: [],
    mutationsSeen: [],
    familyMut: {},
    collectionAwards: [],
    created: 0,
    bestIncome: 0,
    tutorial: 0,
    music: true,
    sfx: true,
    lastSeen: Date.now(),
    nextUid: 1,
    boostEnd: 0,
    pending: null,
    stats: { sold: 0, mutants: 0, scrap: 0 },
    daily: defaultDaily(),
    research: 0,
    weekly: defaultWeekly(),
    orders: defaultOrders(),
    specimen: defaultSpecimen(),
    lab: defaultResearch(),
    custom: defaultCustomize(),
  };
}

/** Keep only legitimate family -> variant-list entries so a corrupt blob cannot break the dex. */
function normalizeFamilyMut(raw: unknown): Record<string, string[]> {
  const out: Record<string, string[]> = {};
  if (!raw || typeof raw !== 'object') return out;
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (Array.isArray(v)) out[k] = v.filter((x): x is string => typeof x === 'string');
  }
  return out;
}

/** Merge whatever was stored over the defaults so new fields always exist. */
function normalize(raw: unknown): SaveData | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Partial<SaveData>;
  const d = defaultSave();
  const out: SaveData = { ...d, ...r } as SaveData;
  out.upgrades = { ...d.upgrades, ...(r.upgrades || {}) };
  out.stats = { ...d.stats, ...(r.stats || {}) };
  out.daily = normalizeDaily(r.daily);
  out.weekly = normalizeWeekly(r.weekly);
  out.orders = normalizeOrders(r.orders);
  out.specimen = normalizeSpecimen(r.specimen);
  out.lab = normalizeResearch(r.lab);
  out.custom = normalizeCustomize(r.custom);
  if (!isFinite(out.research) || out.research < 0) out.research = 0;
  out.familyMut = normalizeFamilyMut(r.familyMut);
  out.collectionAwards = Array.isArray(r.collectionAwards) ? r.collectionAwards.filter((m) => typeof m === 'string') : [];
  out.bins = {
    head: Array.isArray(r.bins?.head) ? r.bins!.head : [],
    body: Array.isArray(r.bins?.body) ? r.bins!.body : [],
    legs: Array.isArray(r.bins?.legs) ? r.bins!.legs : [],
  };
  const pods = Array.isArray(r.pods) ? r.pods.slice(0, MAX_PODS) : [];
  while (pods.length < MAX_PODS) pods.push(null);
  out.pods = pods;
  if (!isFinite(out.money) || out.money < 0) out.money = 0;
  out.podCount = Math.max(START_PODS, Math.min(MAX_PODS, out.podCount | 0));
  out.v = SAVE_VERSION;
  return out;
}

/** In-memory cache of the save, populated once at startup from Bridge storage. */
let cachedSave: SaveData | null = null;

/** Load the save once from Playgama Bridge storage (required step: Storage only,
   never localStorage). Reads all keys in a single storage.get() call. */
export async function loadSaveAsync(): Promise<SaveData> {
  if (cachedSave) return cachedSave;
  let raw: string | null = null;
  try {
    raw = await Platform.dataLoad(KEY);
  } catch {
    /* storage unavailable; fall back to defaults */
  }
  cachedSave = raw ? normalize(JSON.parse(raw)) : null;
  return cachedSave ?? defaultSave();
}

/** Synchronous read used by GameState after the async load has populated the cache. */
export function loadSave(): SaveData {
  if (cachedSave) return cachedSave;
  return defaultSave();
}

/** Write the save to Bridge storage. The synchronous version updates the cache and
   fires an async write (fire-and-forget); the async version awaits it. */
export function writeSave(data: SaveData): void {
  data.lastSeen = Date.now();
  cachedSave = data;
  void (async () => {
    try {
      const json = JSON.stringify(data);
      await Platform.dataSave(KEY, json);
    } catch {
      /* Bridge storage may be unavailable in sandboxed iframes */
    }
  })();
}

export async function writeSaveAsync(data: SaveData): Promise<void> {
  data.lastSeen = Date.now();
  cachedSave = data;
  try {
    const json = JSON.stringify(data);
    await Platform.dataSave(KEY, json);
  } catch {
    /* ignore */
  }
}

export function wipeSave(): void {
  cachedSave = null;
  void (async () => {
    try {
      await Platform.dataRemove(KEY);
    } catch {
      /* ignore */
    }
  })();
}

export async function wipeSaveAsync(): Promise<void> {
  cachedSave = null;
  try {
    await Platform.dataRemove(KEY);
  } catch {
    /* ignore */
  }
}
