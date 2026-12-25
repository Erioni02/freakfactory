// Pure game data: parts, rarities, mutations, upgrades, packs, secrets.
// No Phaser imports here so it can be reasoned about (and tested) on its own.

export type Slot = 'head' | 'body' | 'legs';
export const SLOTS: Slot[] = ['head', 'body', 'legs'];

export enum Rarity {
  Common = 0,
  Uncommon = 1,
  Rare = 2,
  Epic = 3,
  Legendary = 4,
  Mythic = 5,
  Secret = 6,
}

export interface RarityInfo {
  name: string;
  color: number;
  css: string;
  /** income multiplier applied to a creature of this rarity */
  mult: number;
}

export const RARITIES: RarityInfo[] = [
  { name: 'Common', color: 0xb9c3d0, css: '#b9c3d0', mult: 1 },
  { name: 'Uncommon', color: 0x6ee06e, css: '#6ee06e', mult: 1.25 },
  { name: 'Rare', color: 0x4fb2ff, css: '#4fb2ff', mult: 1.6 },
  { name: 'Epic', color: 0xc070ff, css: '#c070ff', mult: 2.2 },
  { name: 'Legendary', color: 0xffb52e, css: '#ffb52e', mult: 3 },
  { name: 'Mythic', color: 0xff4f8b, css: '#ff4f8b', mult: 4.5 },
  { name: 'Secret', color: 0xffffff, css: '#ffffff', mult: 12 },
];

/** base income value of a part by its rarity */
export const PART_VALUE = [1, 3, 8, 22, 60, 160];

export type Motion = 'walk' | 'bounce' | 'float' | 'wiggle' | 'roll' | 'hop' | 'scuttle';

export interface PartDef {
  id: string;
  slot: Slot;
  name: string;
  rarity: Rarity;
  pack: number;
  family: string;
  /** name fragment: head = prefix, body = adjective, legs = suffix */
  frag: string;
  motion?: Motion;
}

export interface PackDef {
  id: number;
  name: string;
  blurb: string;
  cost: number;
  color: number;
}

export const PACKS: PackDef[] = [
  { id: 0, name: 'Lab Basics', blurb: 'Goo, fluff and spare teeth.', cost: 0, color: 0x7be04a },
  { id: 1, name: 'Swamp Stuff', blurb: 'Slimy, leafy, slightly damp.', cost: 1_500, color: 0x3fbf8f },
  { id: 2, name: 'Robo Junk', blurb: 'Bolts, sparks and old monitors.', cost: 40_000, color: 0x4fb2ff },
  { id: 3, name: 'Spooky Bits', blurb: 'Found in the basement. Do not ask.', cost: 900_000, color: 0xff8a3c },
  { id: 4, name: 'Cosmic Oddities', blurb: 'Fell out of a passing UFO.', cost: 25_000_000, color: 0xc070ff },
];

const P = (
  id: string,
  slot: Slot,
  name: string,
  rarity: Rarity,
  pack: number,
  family: string,
  frag: string,
  motion?: Motion,
): PartDef => ({ id, slot, name, rarity, pack, family, frag, motion });

export const PARTS: PartDef[] = [
  // ---- heads ----
  P('h_blob', 'head', 'Blob Head', Rarity.Common, 0, 'goo', 'Gloop'),
  P('h_buck', 'head', 'Bucktooth', Rarity.Common, 0, 'classic', 'Nib'),
  P('h_cyclops', 'head', 'Horned Cyclops', Rarity.Uncommon, 0, 'toy', 'Zork'),
  P('h_fuzz', 'head', 'Fuzzball', Rarity.Uncommon, 0, 'fluff', 'Fuzz'),
  P('h_frog', 'head', 'Frog Mouth', Rarity.Uncommon, 1, 'bog', 'Croak'),
  P('h_shroom', 'head', 'Mushroom Cap', Rarity.Rare, 1, 'sprout', 'Shroom'),
  P('h_screen', 'head', 'Monitor Head', Rarity.Rare, 2, 'retro', 'Byte'),
  P('h_tincan', 'head', 'Tin Can Bot', Rarity.Epic, 2, 'mecha', 'Clank'),
  P('h_pumpkin', 'head', 'Jack Pumpkin', Rarity.Epic, 3, 'harvest', 'Gourd'),
  P('h_ghost', 'head', 'Boo Head', Rarity.Legendary, 3, 'phantom', 'Boo'),
  P('h_alien', 'head', 'Brain Alien', Rarity.Legendary, 4, 'alien', 'Zorp'),
  P('h_star', 'head', 'Star Eye', Rarity.Mythic, 4, 'astral', 'Nova'),
  // ---- bodies ----
  P('b_bean', 'body', 'Bean Belly', Rarity.Common, 0, 'classic', 'Chubby'),
  P('b_sweater', 'body', 'Stripy Sweater', Rarity.Common, 0, 'toy', 'Cozy'),
  P('b_jelly', 'body', 'Jelly Torso', Rarity.Uncommon, 0, 'goo', 'Wobbly'),
  P('b_fur', 'body', 'Shag Coat', Rarity.Uncommon, 0, 'fluff', 'Fluffy'),
  P('b_snail', 'body', 'Snail Shell', Rarity.Uncommon, 1, 'bog', 'Slimy'),
  P('b_plant', 'body', 'Pitcher Plant', Rarity.Rare, 1, 'sprout', 'Leafy'),
  P('b_boiler', 'body', 'Boiler Bot', Rarity.Rare, 2, 'retro', 'Rusty'),
  P('b_tesla', 'body', 'Tesla Core', Rarity.Epic, 2, 'mecha', 'Zappy'),
  P('b_mummy', 'body', 'Mummy Wraps', Rarity.Epic, 3, 'harvest', 'Wrapped'),
  P('b_cape', 'body', 'Vampire Cape', Rarity.Legendary, 3, 'phantom', 'Fancy'),
  P('b_ufo', 'body', 'Saucer Belly', Rarity.Legendary, 4, 'alien', 'Cosmic'),
  P('b_crystal', 'body', 'Crystal Core', Rarity.Mythic, 4, 'astral', 'Prismatic'),
  // ---- legs ----
  P('l_stubby', 'legs', 'Stubby Feet', Rarity.Common, 0, 'classic', 'ster', 'walk'),
  P('l_duck', 'legs', 'Duck Feet', Rarity.Common, 0, 'fluff', 'waddle', 'walk'),
  P('l_spring', 'legs', 'Spring Legs', Rarity.Uncommon, 0, 'toy', 'boing', 'bounce'),
  P('l_tentacle', 'legs', 'Tentacles', Rarity.Uncommon, 0, 'goo', 'pus', 'wiggle'),
  P('l_frog', 'legs', 'Frog Legs', Rarity.Uncommon, 1, 'bog', 'hop', 'hop'),
  P('l_roots', 'legs', 'Root Legs', Rarity.Rare, 1, 'sprout', 'sprout', 'wiggle'),
  P('l_wheels', 'legs', 'Wheelie Base', Rarity.Rare, 2, 'retro', 'tron', 'roll'),
  P('l_rocket', 'legs', 'Rocket Boots', Rarity.Epic, 2, 'mecha', 'jet', 'float'),
  P('l_spider', 'legs', 'Spider Legs', Rarity.Epic, 3, 'harvest', 'pede', 'scuttle'),
  P('l_ghost', 'legs', 'Ghost Tail', Rarity.Legendary, 3, 'phantom', 'wisp', 'float'),
  P('l_ufo', 'legs', 'Tractor Beam', Rarity.Legendary, 4, 'alien', 'zoid', 'float'),
  P('l_crystal', 'legs', 'Crystal Shards', Rarity.Mythic, 4, 'astral', 'ite', 'walk'),
];

export const PART_BY_ID: Record<string, PartDef> = Object.fromEntries(PARTS.map((p) => [p.id, p]));

export interface SecretDef {
  family: string;
  name: string;
  hint: string;
}

/** Completing a family (head + body + legs of the same family) creates a Secret freak. */
export const SECRETS: SecretDef[] = [
  { family: 'classic', name: 'Sir Nibsworth', hint: 'Buck teeth, a bean belly and stubby little feet.' },
  { family: 'goo', name: 'Gloop Supreme', hint: 'Goo on top, goo in the middle, goo below.' },
  { family: 'fluff', name: 'Lord Fluffington', hint: 'Fluffy all over... and it quacks.' },
  { family: 'toy', name: 'Boingo the Great', hint: 'A horned toy in a sweater that never stops bouncing.' },
  { family: 'bog', name: 'Bog Monarch', hint: 'Everything a frog could want, plus a shell.' },
  { family: 'sprout', name: 'Elder Shroomroot', hint: 'Grown entirely from the garden patch.' },
  { family: 'retro', name: 'Mainframe Max', hint: 'An old monitor, a boiler and some wheels.' },
  { family: 'mecha', name: 'Clanktron X', hint: 'Tin, tesla and rockets. Maximum robot.' },
  { family: 'harvest', name: 'Pumpkin Pharaoh', hint: 'A carved head, old wraps and eight creepy legs.' },
  { family: 'phantom', name: 'Count Boolington', hint: 'A ghostly head in a fancy cape, floating on a wisp.' },
  { family: 'alien', name: 'Zorp Overlord', hint: 'Big brain, flying saucer, tractor beam.' },
  { family: 'astral', name: 'Nova Prime', hint: 'Star, crystal and shards. The rarest freak of all.' },
];

export const SECRET_BY_FAMILY: Record<string, SecretDef> = Object.fromEntries(SECRETS.map((s) => [s.family, s]));

// ---------------- Mutations ----------------

export type MutationId = 'golden' | 'crystal' | 'shadow' | 'toxic' | 'rainbow';

export interface MutationDef {
  id: MutationId;
  name: string;
  mult: number;
  /** relative weight among mutations once a mutation happens */
  weight: number;
  color: number;
  css: string;
}

export const MUTATIONS: MutationDef[] = [
  { id: 'golden', name: 'Golden', mult: 2, weight: 50, color: 0xffd23f, css: '#ffd23f' },
  { id: 'crystal', name: 'Crystal', mult: 3, weight: 25, color: 0x8ff3ff, css: '#8ff3ff' },
  { id: 'shadow', name: 'Shadow', mult: 5, weight: 13, color: 0x9a5cff, css: '#b88cff' },
  { id: 'toxic', name: 'Toxic', mult: 8, weight: 8, color: 0x9dff3a, css: '#9dff3a' },
  { id: 'rainbow', name: 'Rainbow', mult: 15, weight: 4, color: 0xff6ad5, css: '#ff6ad5' },
];

export const MUTATION_BY_ID: Record<MutationId, MutationDef> = Object.fromEntries(
  MUTATIONS.map((m) => [m.id, m]),
) as Record<MutationId, MutationDef>;

// ---------------- Upgrades ----------------

export type UpgradeId = 'belt' | 'spawn' | 'luck' | 'mutation' | 'income' | 'bins' | 'claw' | 'night';

export interface UpgradeDef {
  id: UpgradeId;
  name: string;
  icon: string;
  desc: string;
  max: number;
  baseCost: number;
  growth: number;
}

export const UPGRADES: UpgradeDef[] = [
  { id: 'belt', name: 'Turbo Belt', icon: 'belt', desc: 'Conveyor moves faster', max: 15, baseCost: 40, growth: 1.75 },
  { id: 'spawn', name: 'Part Printer', icon: 'spawn', desc: 'Parts arrive more often', max: 20, baseCost: 60, growth: 1.7 },
  { id: 'luck', name: 'Rarity Radar', icon: 'luck', desc: 'Rare parts show up more', max: 20, baseCost: 150, growth: 1.85 },
  { id: 'mutation', name: 'Gamma Lamp', icon: 'mutation', desc: 'Higher mutation chance', max: 20, baseCost: 250, growth: 1.9 },
  { id: 'income', name: 'Comfy Pods', icon: 'income', desc: '+20% income from all freaks', max: 30, baseCost: 120, growth: 1.65 },
  { id: 'bins', name: 'Bigger Bins', icon: 'bins', desc: 'Hold more parts of each type', max: 2, baseCost: 400, growth: 12 },
  { id: 'claw', name: 'Robo Claw', icon: 'claw', desc: 'Grabs parts for you', max: 10, baseCost: 900, growth: 2.2 },
  { id: 'night', name: 'Night Shift', icon: 'night', desc: 'Earn more while away', max: 10, baseCost: 1_000, growth: 2.1 },
];

export const UPGRADE_BY_ID: Record<UpgradeId, UpgradeDef> = Object.fromEntries(
  UPGRADES.map((u) => [u.id, u]),
) as Record<UpgradeId, UpgradeDef>;

export const MAX_PODS = 12;
export const START_PODS = 3;
