// Factory Customers & Special Orders (Phase 3). A roster of regulars visit the
// factory with rotating requests; fulfil the request (fuse a creature that
// matches) and the order is served for coins + research (and occasionally a
// spare part). Orders refresh each calendar day and are stored, so two players
// with different unlocked packs get equally reachable requests.
//
// Phaser-free like daily.ts / weekly.ts.

import { FAMILIES } from './collection';
import { MUTATIONS, MutationId, PART_BY_ID, PARTS, RARITIES, Rarity } from './data';
import { hashStr, rngFrom } from './daily';

export interface CustomerDef {
  id: string;
  name: string;
  title: string;
  color: number;
  css: string;
}

/** Visually distinct regulars — each has its own colour and face (drawn in the UI). */
export const CUSTOMERS: CustomerDef[] = [
  { id: 'vex', name: 'Dr. Vex', title: 'Chief Researcher', color: 0x7be04a, css: '#7be04a' },
  { id: 'mags', name: 'Mags', title: 'Scrap Dealer', color: 0xffa62e, css: '#ffa62e' },
  { id: 'pixel', name: 'Pixel', title: 'Robot Collector', color: 0x4fb2ff, css: '#4fb2ff' },
  { id: 'gloom', name: 'Madame Gloom', title: 'Occult Buyer', color: 0xc070ff, css: '#c070ff' },
  { id: 'nova', name: 'Captain Nova', title: 'Off-World Broker', color: 0xff6ad5, css: '#ff6ad5' },
  { id: 'fern', name: 'Groundskeeper Fern', title: 'Botanist', color: 0x3fbf8f, css: '#3fbf8f' },
  { id: 'barnaby', name: 'Barnaby', title: 'Toy Magnate', color: 0xffd84a, css: '#ffd84a' },
  { id: 'hex', name: 'Hex', title: 'Data Wraith', color: 0x8ff3ff, css: '#8ff3ff' },
];

export const CUSTOMER_BY_ID: Record<string, CustomerDef> = Object.fromEntries(CUSTOMERS.map((c) => [c.id, c]));

export type OrderReq =
  | { kind: 'mut'; mut: MutationId }
  | { kind: 'rarity'; rarity: Rarity }
  | { kind: 'family'; family: string }
  | { kind: 'part'; part: string }
  | { kind: 'new' };

export interface OrderDef {
  id: string;
  customer: string;
  req: OrderReq;
  /** 0..2 — scales the reward */
  tier: number;
  /** research points granted */
  research: number;
  /** an extra part handed to the belt on completion (optional) */
  part?: string;
}

export interface OrdersSave {
  /** the day the active orders belong to */
  day: string;
  maxDay: string;
  seen: string;
  /** the day the stored roster was generated for */
  rDay: string;
  /** the resolved orders for the day (stored so they never shift mid-day) */
  list: OrderDef[];
  /** whether each order has been served */
  done: boolean[];
  /** whether each order's reward has been collected */
  claimed: boolean[];
  /** lifetime orders served (achievement-ish counter) */
  served: number;
}

export const ORDER_COUNT = 3;

export function defaultOrders(): OrdersSave {
  return { day: '', maxDay: '', seen: '', rDay: '', list: [], done: [], claimed: [], served: 0 };
}

export function normalizeOrders(raw: unknown): OrdersSave {
  const d = defaultOrders();
  if (!raw || typeof raw !== 'object') return d;
  const r = raw as Partial<OrdersSave>;
  const str = (v: unknown) => (typeof v === 'string' ? v : '');
  const num = (v: unknown) => (typeof v === 'number' && isFinite(v) ? v : 0);
  d.day = str(r.day);
  d.maxDay = str(r.maxDay);
  d.seen = str(r.seen);
  d.rDay = str(r.rDay);
  d.list = Array.isArray(r.list) ? r.list.filter(isOrder).slice(0, ORDER_COUNT) : [];
  d.done = padBool(r.done);
  d.claimed = padBool(r.claimed);
  d.served = num(r.served);
  return d;
}

function padBool(v: unknown): boolean[] {
  const out = Array.isArray(v) ? v.slice(0, ORDER_COUNT).map((x) => x === true) : [];
  while (out.length < ORDER_COUNT) out.push(false);
  return out;
}

function isOrder(o: unknown): o is OrderDef {
  if (!o || typeof o !== 'object') return false;
  const r = o as Partial<OrderDef>;
  return typeof r.id === 'string' && !!r.req && typeof (r.req as OrderReq).kind === 'string';
}

/** Advance the stored state to `day`; regenerate the roster when a new day opens. */
export function syncOrders(o: OrdersSave, day: string, reachableParts: string[]): { newDay: boolean } {
  if (!o.seen) o.seen = day;
  let newDay = false;
  if (day > o.maxDay) {
    o.maxDay = day;
    o.day = day;
    newDay = true;
  }
  if (o.day !== o.maxDay) o.day = o.maxDay;
  if (o.rDay !== o.day || o.list.length !== ORDER_COUNT) {
    // new day, first run, or a save from before this system existed
    rerollOrders(o, o.day, reachableParts);
  }
  return { newDay: newDay && o.seen !== o.day };
}

/** Refresh the roster for a new day. */
export function rerollOrders(o: OrdersSave, day: string, reachableParts: string[]): void {
  o.day = day;
  o.rDay = day;
  o.list = ordersForDay(day, reachableParts);
  o.done = new Array(ORDER_COUNT).fill(false);
  o.claimed = new Array(ORDER_COUNT).fill(false);
}

// ---------------------------------------------------------------- generation

/** All parts from packs the player has unlocked; used to keep orders reachable. */
export function reachableParts(packsUnlocked: number): string[] {
  return PARTS.filter((p) => p.pack < packsUnlocked).map((p) => p.id);
}

export function ordersForDay(day: string, reachable: string[]): OrderDef[] {
  const rng = rngFrom(hashStr('order:' + day));
  // distinct customers, deterministic
  const customers = [...CUSTOMERS];
  for (let i = customers.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [customers[i], customers[j]] = [customers[j], customers[i]];
  }
  const parts = reachable.length ? reachable : PARTS.map((p) => p.id);
  const out: OrderDef[] = [];
  for (let i = 0; i < ORDER_COUNT; i++) {
    const tier = i; // 3 orders, increasing difficulty/reward
    const kinds: OrderReq['kind'][] = tier === 0 ? ['new', 'mut', 'part'] : tier === 1 ? ['part', 'rarity', 'family'] : ['family', 'rarity', 'mut'];
    const kind = kinds[Math.floor(rng() * kinds.length)];
    let req: OrderReq;
    if (kind === 'mut') req = { kind: 'mut', mut: MUTATIONS[Math.floor(rng() * MUTATIONS.length)].id };
    else if (kind === 'rarity') req = { kind: 'rarity', rarity: (1 + Math.floor(rng() * 4)) as Rarity };
    else if (kind === 'family') {
      const pool = FAMILIES.filter((f) => parts.includes(f.head));
      const fam = (pool.length ? pool : FAMILIES)[Math.floor(rng() * (pool.length || FAMILIES.length))];
      req = { kind: 'family', family: fam.family };
    } else if (kind === 'part') req = { kind: 'part', part: parts[Math.floor(rng() * parts.length)] };
    else req = { kind: 'new' };
    out.push({
      id: 'o' + i,
      customer: customers[i % customers.length].id,
      req,
      tier,
      research: [10, 18, 30][tier] ?? 10,
      part: tier >= 1 && rng() < 0.5 ? parts[Math.floor(rng() * parts.length)] : undefined,
    });
  }
  return out;
}

// ---------------------------------------------------------------- matching

export interface OrderCtx {
  head: string;
  body: string;
  legs: string;
  mut: MutationId | null;
  rarity: Rarity;
  isNew: boolean;
  family: string | null;
}

export function orderMatches(o: OrderDef, ctx: OrderCtx): boolean {
  const r = o.req;
  switch (r.kind) {
    case 'mut':
      return ctx.mut === r.mut;
    case 'rarity':
      return ctx.rarity >= r.rarity;
    case 'family':
      return ctx.family === r.family;
    case 'part':
      return ctx.head === r.part || ctx.body === r.part || ctx.legs === r.part;
    case 'new':
      return ctx.isNew;
    default:
      return false;
  }
}

/** Human-readable request, e.g. "A Golden mutant" / "Anything with a Star Eye". */
export function orderText(o: OrderDef): string {
  const r = o.req;
  switch (r.kind) {
    case 'mut':
      return `Wants a ${MUTATIONS.find((m) => m.id === r.mut)?.name ?? r.mut} mutant`;
    case 'rarity':
      return `Wants a ${RARITIES[r.rarity].name} freak or better`;
    case 'family':
      return `Wants a ${FAMILIES.find((f) => f.family === r.family)?.secret.name ?? r.family}`;
    case 'part':
      return `Wants anything with a ${PART_BY_ID[r.part]?.name ?? r.part}`;
    case 'new':
      return 'Wants a freak nobody has ever seen';
    default:
      return 'Wants a freak';
  }
}

/** The reward the request promises (income-scaled coins). */
export function orderReward(tier: number, incomePerSec: number): number {
  const sec = [140, 320, 620][tier] ?? 140;
  const floor = [3_000, 15_000, 70_000][tier] ?? 3_000;
  return Math.max(floor, Math.round(incomePerSec * sec));
}
