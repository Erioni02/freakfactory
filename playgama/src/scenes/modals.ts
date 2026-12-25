import Phaser from 'phaser';
import { CreatureView } from '../art/CreatureView';
import { PART_ART } from '../art/parts';
import { ensurePart } from '../art/textures';
import {
  MUTATION_BY_ID,
  MUTATIONS,
  MutationDef,
  MutationId,
  PACKS,
  PARTS,
  RARITIES,
  Rarity,
  SECRETS,
  SecretDef,
  UPGRADES,
  UpgradeDef,
} from '../game/data';
import {
  DayReward,
  MILESTONES,
  REWARDS,
  canClaim,
  challengeBonus,
  challengeCoinReward,
  eventForDay,
  eventReward,
  milestoneGoalReached,
  milestoneReward,
  nextRewardDay,
  recipeForDay,
  recipeReward,
  rewardCoins,
} from '../game/daily';
import {
  Creature,
  baseIncome,
  beltSpeed,
  binCapacity,
  clawInterval,
  creatureName,
  creatureRarity,
  fmt,
  fmtDuration,
  incomeMultiplier,
  money,
  mutationChance,
  offlineCapHours,
  offlineRate,
  sellValue,
  spawnInterval,
  Upgrades,
} from '../game/economy';
import {
  COLLECTION_MILESTONES,
  COLLECTION_TOTAL,
  FAMILIES,
  FAMILY_RARITIES,
  FamilyInfo,
  VARIANTS,
  collectionCount,
  collectionPct,
  collectionProgress,
  familyFound,
  variantColor,
  variantCss,
  variantLabel,
} from '../game/collection';
import { GameState, FuseResult } from '../game/state';
import {
  ULTIMATE_BADGE,
  ULTIMATE_GOALS,
  ULTIMATE_NAME,
  WEEKLY_TIER_CSS,
  WEEKLY_TIER_LABEL,
  ultimateCoins,
  ultimateResearch,
  weeklyBonus,
  weeklyResearch,
  weeklyReward,
} from '../game/weekly';
import { CUSTOMER_BY_ID, OrderDef, orderReward, orderText } from '../game/orders';
import { cluesUnlocked, specimenBadgeName, specimenClues, specimenFor, specimenResearch, specimenReward } from '../game/specimen';
import { RESEARCH_BRANCHES, ResearchProject, branchProgress, projectsOf } from '../game/research';
import { DecorDef, ThemeDef, unlockProgress } from '../game/customize';
import type { ShareMeta } from '../systems/share';
import { Fx } from './Fx';
import { C, hex, txt } from '../ui/theme';
import { panelTex } from '../ui/uitex';
import { Button, Modal, Tabs, cssTarget } from '../ui/widgets';

export interface GameApi {
  sc: Phaser.Scene;
  state: GameState;
  fxTop: Fx;
  adsAvailable: boolean;
  placePending(index: number): void;
  sellPending(): void;
  sellPod(i: number): void;
  buyUpgrade(id: UpgradeDef['id']): boolean;
  buyPack(): boolean;
  setMusic(on: boolean): void;
  setSfx(on: boolean): void;
  resetGame(): void;
  collectOffline(amount: number, doubled: boolean): void;
  watchAd(): Promise<boolean>;
  tutorial: { step: number; on(ev: string): void; target?: Phaser.GameObjects.GameObject };
  /** daily hub actions */
  dailyClaimReward(): void;
  dailyClaimChallenge(i: number): void;
  dailyClaimBonus(): void;
  dailyClaimEvent(): void;
  dailyClaimRecipe(): void;
  dailyClaimMilestone(id: string): void;
  /** creature-collection milestone reward */
  claimCollectionMilestone(id: string): void;
  /** weekly hub actions */
  weeklyClaimContract(i: number): void;
  weeklyClaimBonus(): void;
  weeklyClaimUltimate(): void;
  weeklyClaimOrder(i: number): void;
  weeklyClaimSpecimen(): void;
  /** research lab + factory customization */
  buyResearch(id: string): boolean;
  equipTheme(id: string): boolean;
  toggleDecor(id: string): boolean;
  /** image share (best-effort, browser dependent) */
  shareCreature(c: Creature, meta?: ShareMeta): void;
}

const portraitOf = (scene: Phaser.Scene) => scene.scale.height > scene.scale.width;

function rarityLabel(r: Rarity) {
  return RARITIES[r].name.toUpperCase();
}

/** The celebration a discovery earns, scaled to its rarity and (if any) mutation. */
interface Festivity {
  /** confetti pieces; 0 = a quiet reveal */
  confetti: number;
  /** expanding rings after the burst */
  rings: number;
  /** full-screen flash alpha; 0 = none */
  flash: number;
  /** camera shake intensity; 0 = none */
  shake: number;
}
function festivity(rarity: Rarity, mut: MutationId | null): Festivity {
  // common/uncommon = 0, rare/epic = 1, legendary/mythic = 2, secret = 3
  let tier = rarity === Rarity.Secret ? 3 : rarity >= Rarity.Legendary ? 2 : rarity >= Rarity.Rare ? 1 : 0;
  if (mut) tier = Math.min(3, tier + 1); // a mutation is always its own event
  return {
    confetti: [0, 22, 48, 84][tier],
    rings: [0, 1, 2, 3][tier],
    flash: [0, 0, 0.28, 0.45][tier],
    shake: [0, 0, 0.004, 0.006][tier],
  };
}

// ======================================================================== reveal

export class RevealModal extends Modal {
  placeBtn?: Button;
  constructor(api: GameApi, res: FuseResult) {
    const scene = api.sc;
    const portrait = portraitOf(scene);
    const w = 940;
    const h = portrait ? 1180 : 960;
    super(scene, { w, h, closable: false, dimAlpha: 0.82 });
    const c = res.creature;
    const r = res.rarity;
    const col = r === Rarity.Secret ? 0xfff3a0 : RARITIES[r].color;
    // the fx hall (rays, glow, burst, confetti) takes the mutation's colour so a
    // Golden reads differently from a Rainbow at a glance; plain freaks use rarity.
    const accent = c.mut ? MUTATION_BY_ID[c.mut].color : col;
    const fest = festivity(r, c.mut);
    const cx = w / 2;
    const stageY = portrait ? 660 : 590;
    // rays — the burst spins continuously, so its rotated bounding box grows to
    // ~1.41x. Clamp the scale to the room above/below its centre so the reveal can
    // never spill off a short landscape viewport (the window itself always fits).
    const raysCy = scene.scale.height / 2 + (stageY - 220) - h / 2;
    const raysRoom = Math.min(raysCy, scene.scale.height - raysCy);
    const raysScale = Math.min(1.6, Math.max(0.6, (raysRoom - 10) / (512 * 0.5 * Math.SQRT2)));
    const rays = scene.add.image(cx, stageY - 220, 'fx:rays').setTint(accent).setAlpha(0.85).setScale(raysScale);
    this.add_(rays);
    scene.tweens.add({ targets: rays, angle: 360, duration: 16000, repeat: -1 });
    const glow = scene.add.image(cx, stageY - 220, 'fx:glow').setTint(accent).setBlendMode(Phaser.BlendModes.ADD).setScale(2.6).setAlpha(0.6);
    this.add_(glow);
    // creature
    const cv = new CreatureView(scene, cx, stageY, c);
    const topY = c.mut ? 196 : 128;
    const sc = Math.min(0.95, (stageY - topY) / cv.totalHeight);
    cv.setScale(0);
    this.add_(cv);
    scene.tweens.add({ targets: cv, scale: sc, duration: 600, ease: 'Elastic.easeOut', easeParams: [1, 0.6] });

    // texts
    const rText = r === Rarity.Secret ? 'SECRET!' : `${rarityLabel(r)}!`;
    const rarity = this.text(cx, 70, rText, { size: 86, font: 'title', color: r === Rarity.Secret ? '#fff3a0' : RARITIES[r].css, strokeW: 12 });
    rarity.setScale(0);
    scene.tweens.add({ targets: rarity, scale: 1, duration: 500, delay: 150, ease: 'Back.easeOut' });
    // a Secret — or any Rainbow-mutated freak — cycles its title through the spectrum
    if (r === Rarity.Secret || c.mut === 'rainbow') {
      this.own(
        scene.tweens.addCounter({
          from: 0,
          to: 360,
          duration: 3000,
          repeat: -1,
          onUpdate: (tw) => {
            if (!rarity.active) return;
            const hsv = Phaser.Display.Color.HSVToRGB((tw.getValue() ?? 0) / 360, 0.6, 1) as Phaser.Display.Color;
            rarity.setColor(hex(hsv.color));
          },
        }),
      );
    }
    let y = stageY + 50;
    if (c.mut) {
      const m = MUTATION_BY_ID[c.mut];
      const pill = scene.add.image(cx, 160, panelTex(scene, 360, 66, 'card')).setTint(m.color);
      this.add_(pill);
      this.text(cx, 158, `${m.name.toUpperCase()} MUTATION x${m.mult}`, { size: 28, color: '#ffffff' });
    }
    if (res.isNew) {
      const stamp = this.text(w - 150, 150, 'NEW!', { size: 56, font: 'title', color: '#9dff5a', strokeW: 10 }).setAngle(14);
      scene.tweens.add({ targets: stamp, scale: { from: 2.5, to: 1 }, alpha: { from: 0, to: 1 }, duration: 400, delay: 500, ease: 'Back.easeOut' });
    }
    this.text(cx, y + 10, creatureName(c.head, c.body, c.legs), { size: 48, font: 'title', color: '#ffffff', wrap: w - 80 });
    y += 72;
    const inc = api.state.creatureIncome(c);
    this.text(cx, y, `Earns ${money(inc)} per second`, { size: 32, color: '#ffd84a' });
    y += 46;
    if (res.isNew) {
      // a new freak: show the reward and where it lands in the collection
      const cc = collectionCount(api.state.d);
      const cpct = Math.round(collectionPct(api.state.d) * 100);
      const bonus = res.bonus > 0 ? `Discovery bonus: +${money(res.bonus)}   •   ` : '';
      this.text(cx, y, `${bonus}Freakdex ${cc}/${COLLECTION_TOTAL} (${cpct}%)`, { size: 26, color: '#9dff5a' });
      y += 40;
    }
    if (res.isNewSecret) {
      this.text(cx, y, 'You completed a secret recipe!', { size: 26, color: '#fff3a0' });
      y += 40;
    }
    if (res.newVariant && c.mut) {
      const m = MUTATION_BY_ID[c.mut];
      this.text(cx, y, `NEW ${m.name.toUpperCase()} VARIANT COLLECTED!`, { size: 28, color: m.css });
      y += 42;
    }
    // optional share: renders a creature card and hands it to the browser's share sheet.
    // Sized to survive the canvas downscale on a small phone (never under ~46 css).
    const shareS = Math.max(portrait ? 152 : 120, cssTarget(scene, 46));
    this.add_(
      new Button(scene, portrait ? 124 : 104, portrait ? 124 : 104, {
        w: shareS,
        h: shareS,
        round: true,
        color: C.blue,
        icon: 'icon:share',
        iconSize: Math.round(shareS * 0.6),
        onClick: () =>
          api.shareCreature(c, {
            isNew: res.isNew,
            secretName: res.isNewSecret ? FAMILIES.find((f) => f.head === c.head && f.body === c.body && f.legs === c.legs)?.secret.name : undefined,
            found: collectionCount(api.state.d),
            total: COLLECTION_TOTAL,
          }),
      }),
    );
    // actions
    const st = api.state;
    const free = st.freePod();
    const weakest = st.weakestPod();
    const sell = sellValue(c, st.u);
    // portrait stacks the buttons and makes them bigger: two side-by-side 400px
    // buttons do not fit the portrait window and are too small to tap on a phone.
    // Both designs also respect a ~46 css floor so the primary actions stay tappable
    // after the canvas is scaled down to a small screen.
    const minTap = cssTarget(scene, 46);
    const bw = portrait ? 620 : 400;
    const bh = Math.max(portrait ? 148 : 104, minTap);
    const sw = portrait ? 620 : 340;
    const sh = Math.max(portrait ? 132 : 104, minTap);
    const buttons: Button[] = [];
    if (free >= 0) {
      this.placeBtn = new Button(scene, 0, 0, {
        w: bw,
        h: bh,
        color: C.green,
        label: 'PLACE IN POD',
        size: portrait ? 40 : 34,
        icon: 'icon:pod',
        iconSize: portrait ? 74 : 64,
        onClick: () => {
          api.placePending(free);
          this.close();
        },
      });
      buttons.push(this.placeBtn);
    } else if (weakest >= 0) {
      const old = st.d.pods[weakest]!;
      const newIncome = st.creatureIncome(c);
      const oldIncome = st.creatureIncome(old);
      const better = newIncome >= oldIncome;
      this.placeBtn = new Button(scene, 0, 0, {
        w: bw,
        h: bh,
        color: better ? C.green : 0x8a7ad0,
        label: 'SWAP WEAKEST',
        size: portrait ? 38 : 32,
        sub: better ? `replaces ${money(oldIncome)}/s` : `loses ${money(oldIncome - newIncome)}/s`,
        subSize: portrait ? 20 : 18,
        onClick: () => {
          if (!better) {
            api.fxTop.floatText(this.placeBtn!.x, this.placeBtn!.y, 'Would lose income — sell a pod first', '#ff8a8a', 24, 700);
            return;
          }
          api.placePending(weakest);
          this.close();
        },
      });
      buttons.push(this.placeBtn);
      this.text(cx, portrait ? h - 372 : h - 182, better ? 'All pods are full! Swap your weakest freak.' : 'All pods are full! Sell a pod to make room.', { size: portrait ? 26 : 22, color: better ? '#ffb02e' : '#ff8a8a', wrap: w - 80 });
    }
    const sellBtn = new Button(scene, 0, 0, {
      w: sw,
      h: sh,
      color: C.yellow,
      label: `SELL ${money(sell)}`,
      size: portrait ? 38 : 32,
      icon: 'icon:sell',
      iconSize: portrait ? 62 : 56,
      onClick: () => {
        api.sellPending();
        this.close();
      },
    });
    buttons.push(sellBtn);
    if (portrait) {
      // stack: primary action above, sell below
      let yy = h - 300;
      for (const b of buttons) {
        b.setPosition(cx, yy);
        yy += (b === sellBtn ? sh : bh) + 26;
        this.add_(b);
        b.setScale(0);
        scene.tweens.add({ targets: b, scale: 1, duration: 350, delay: 450, ease: 'Back.easeOut' });
      }
    } else {
      const by = h - 90;
      const gap = 30;
      const totalW = buttons.reduce((a, b) => a + (b === sellBtn ? sw : bw), 0) + gap * (buttons.length - 1);
      let bx = cx - totalW / 2;
      for (const b of buttons) {
        const w2 = b === sellBtn ? sw : bw;
        b.setPosition(bx + w2 / 2, by);
        bx += w2 + gap;
        this.add_(b);
        b.setScale(0);
        scene.tweens.add({ targets: b, scale: 1, duration: 350, delay: 450, ease: 'Back.easeOut' });
      }
    }
    // celebration — scaled to the discovery's rarity + mutation tier so a plain
    // Common stays quick while a Secret or a Rainbow takes over the screen.
    const wc = this.win;
    api.fxTop.burst(wc.x, wc.y - 120, accent, 18 + r * 6);
    for (let i = 0; i < fest.rings; i++) {
      scene.time.delayedCall(140 + i * 170, () => api.fxTop.ring(wc.x, wc.y - 140, accent, 1 + i * 0.45));
    }
    if (fest.confetti > 0) api.fxTop.confettiAt(wc.x, wc.y - 200, fest.confetti);
    if (fest.flash > 0) api.fxTop.flash(accent, fest.flash, 320);
    if (fest.shake > 0) scene.cameras.main.shake(260, fest.shake);
    // a mutation gets its own signature flourish on top of the tier effect
    if (c.mut === 'golden') api.fxTop.burst(wc.x, wc.y - 140, 0xffd84a, 30);
    else if (c.mut === 'shadow') api.fxTop.puff(wc.x, wc.y - 100, 16, 0x5a3f8a);
    else if (c.mut === 'toxic') api.fxTop.splat(wc.x, wc.y - 120, 0x7be04a, 20);
    else if (c.mut === 'rainbow') api.fxTop.confettiAt(wc.x, wc.y - 240, 40);
  }
}

// ======================================================================== pod info

export class PodModal extends Modal {
  constructor(api: GameApi, index: number) {
    const scene = api.sc;
    const c = api.state.d.pods[index] as Creature;
    const portrait = portraitOf(scene);
    const w = portrait ? 920 : 800;
    const h = portrait ? 1080 : 860;
    super(scene, { w, h, title: 'FREAK INFO' });
    const r = creatureRarity(c.head, c.body, c.legs);
    const cx = w / 2;
    const glowY = portrait ? 320 : 300;
    const cvY = portrait ? 560 : 500;
    const glow = scene.add.image(cx, glowY, 'fx:glow').setTint(r === Rarity.Secret ? 0xfff3a0 : RARITIES[r].color).setScale(2.2).setAlpha(0.45).setBlendMode(Phaser.BlendModes.ADD);
    this.add_(glow);
    const cv = new CreatureView(scene, cx, cvY, c);
    cv.setScale(Math.min(portrait ? 0.8 : 0.75, (portrait ? 430 : 390) / cv.totalHeight));
    this.add_(cv);
    const nameY = cvY + 56;
    this.text(cx, nameY, creatureName(c.head, c.body, c.legs), { size: portrait ? 50 : 44, font: 'title', wrap: w - 80 });
    const rCol = r === Rarity.Secret ? '#fff3a0' : RARITIES[r].css;
    let line = r === Rarity.Secret ? 'SECRET' : rarityLabel(r);
    if (c.mut) line += `  •  ${MUTATION_BY_ID[c.mut].name.toUpperCase()} x${MUTATION_BY_ID[c.mut].mult}`;
    this.text(cx, nameY + 54, line, { size: portrait ? 34 : 30, color: rCol });
    this.text(cx, nameY + 104, `${money(api.state.creatureIncome(c))} per second`, { size: portrait ? 36 : 32, color: '#ffd84a' });
    const value = sellValue(c, api.state.u);
    let armed = false;
    const sellH = portrait ? 132 : 100;
    const sell = new Button(scene, cx, h - (portrait ? 120 : 90), {
      w: portrait ? 560 : 380,
      h: sellH,
      color: C.yellow,
      label: `SELL ${money(value)}`,
      size: portrait ? 38 : 32,
      icon: 'icon:sell',
      iconSize: portrait ? 60 : 54,
      onClick: () => {
        if (!armed) {
          armed = true;
          sell.setLabel('TAP TO CONFIRM').setColor(C.red);
          return;
        }
        api.sellPod(index);
        this.close();
      },
    });
    this.add_(sell);
  }
}

// ======================================================================== upgrades & research

function effectText(id: UpgradeDef['id'], u: Upgrades, lvl: number): string {
  const v = { ...u, [id]: lvl } as Upgrades;
  switch (id) {
    case 'belt':
      return `${Math.round((beltSpeed(v) / 150) * 100)}% speed`;
    case 'spawn':
      return `every ${spawnInterval(v).toFixed(2)}s`;
    case 'luck':
      return `rare x${(1 + 0.06 * lvl * 2).toFixed(2)}`;
    case 'mutation':
      return `${(mutationChance(v) * 100).toFixed(1)}% chance`;
    case 'income':
      return `x${incomeMultiplier(v).toFixed(1)} cash`;
    case 'bins':
      return `${binCapacity(v)} per bin`;
    case 'claw':
      return lvl <= 0 ? 'off' : `every ${clawInterval(v).toFixed(1)}s`;
    case 'night':
      return `${Math.round(offlineRate(v) * 100)}% for ${offlineCapHours(v)}h`;
  }
}

export class UpgradesModal extends Modal {
  private api: GameApi;
  private page!: Phaser.GameObjects.Container;
  private tabs: Tabs;
  private refreshers: (() => void)[] = [];
  private unsub: () => void;

  constructor(api: GameApi, startTab = 0) {
    const scene = api.sc;
    const portrait = portraitOf(scene);
    const w = portrait ? 1000 : 1480;
    const h = portrait ? 1640 : 900;
    super(scene, { w, h, title: 'UPGRADES' });
    this.api = api;
    this.tabs = new Tabs(scene, w / 2, 100, ['FACTORY', 'RESEARCH'], 640, (i) => this.show(i));
    this.add_(this.tabs);
    this.unsub = api.state.on('money', () => this.refreshers.forEach((f) => f()));
    this.tabs.select(startTab);
    this.show(startTab);
  }

  // destroy also runs when the scene restarts (rotation), where close() never does
  destroy(fromScene?: boolean) {
    this.unsub();
    super.destroy(fromScene);
  }

  private show(i: number) {
    this.page?.destroy();
    this.refreshers = [];
    this.page = this.scene.add.container(0, 0);
    this.content.add(this.page);
    if (i === 0) this.buildUpgrades();
    else this.buildResearch();
  }

  private buildUpgrades() {
    const scene = this.scene;
    const st = this.api.state;
    const portrait = portraitOf(scene);
    const cols = portrait ? 1 : 2;
    const cw = portrait ? 920 : 690;
    const ch = portrait ? 176 : 170;
    const buyW = portrait ? 300 : 210;
    const buyH = portrait ? 132 : 96;
    const x0 = (this.w - (cols * cw + (cols - 1) * 20)) / 2;
    const y0 = 160;
    UPGRADES.forEach((u, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const x = x0 + col * (cw + 20);
      const y = y0 + row * (ch + 14);
      const card = scene.add.container(x, y);
      card.add(scene.add.image(0, 0, panelTex(scene, cw, ch, 'card')).setOrigin(0));
      card.add(scene.add.image(84, ch / 2, `icon:${u.icon}`).setScale(1.1));
      const textW = cw - 170 - buyW - 40;
      const name = txt(scene, 160, 36, u.name, { size: 32, align: 'left' }).setOrigin(0, 0.5);
      const lvl = txt(scene, 160 + name.width + 14, 38, '', { size: 22, color: '#ffd84a', align: 'left', strokeW: 4 }).setOrigin(0, 0.5);
      const desc = txt(scene, 160, 78, u.desc, { size: 21, color: '#c9c2ea', align: 'left', strokeW: 4, wrap: textW }).setOrigin(0, 0.5);
      const eff = txt(scene, 160, 124, '', { size: 22, color: '#9dff5a', align: 'left', strokeW: 4, wrap: textW }).setOrigin(0, 0.5);
      card.add([name, lvl, desc, eff]);
      const btn = new Button(scene, cw - buyW / 2 - 20, ch / 2, {
        w: buyW,
        h: buyH,
        color: C.green,
        label: 'BUY',
        size: portrait ? 36 : 30,
        sub: '',
        subSize: portrait ? 28 : 24,
        onClick: () => {
          if (this.api.buyUpgrade(u.id)) {
            btn.pulse();
            const m = btn.getWorldTransformMatrix();
            this.api.fxTop.burst(m.tx, m.ty, 0x9dff5a, 14);
            refresh();
          }
        },
      });
      card.add(btn);
      const refresh = () => {
        const l = st.u[u.id];
        const maxed = l >= u.max;
        lvl.setText(`Lv ${l}/${u.max}`);
        eff.setText(maxed ? `${effectText(u.id, st.u, l)} (MAX)` : `${effectText(u.id, st.u, l)} → ${effectText(u.id, st.u, l + 1)}`);
        if (maxed) {
          btn.setLabel('MAXED').setSub('').setEnabled(false);
        } else {
          const cost = st.upgradeCost(u.id);
          btn.setLabel('BUY').setSub(money(cost)).setEnabled(st.d.money >= cost);
        }
      };
      refresh();
      this.refreshers.push(refresh);
      this.page.add(card);
    });
  }

  private buildResearch() {
    const scene = this.scene;
    const st = this.api.state;
    const portrait = portraitOf(scene);
    const cw = this.w - 80;
    const ch = portrait ? 250 : 158;
    const y0 = 160;
    this.page.add(txt(scene, this.w / 2, y0 - 8, 'Unlock new part packs to build stranger, richer freaks.', { size: 24, color: '#c9c2ea', wrap: cw }));
    PACKS.forEach((pk, i) => {
      if (i === 0) return;
      const y = y0 + 26 + (i - 1) * (ch + 12);
      const card = scene.add.container(40, y);
      card.add(scene.add.image(0, 0, panelTex(scene, cw, ch, 'card')).setOrigin(0));
      const unlocked = i < st.d.packs;
      const next = i === st.d.packs;
      card.add(txt(scene, 34, 34, pk.name, { size: 34, font: 'title', color: hex(pk.color), align: 'left' }).setOrigin(0, 0.5));
      card.add(txt(scene, 34, 68, pk.blurb, { size: 22, color: '#c9c2ea', align: 'left', strokeW: 4 }).setOrigin(0, 0.5));
      const parts = PARTS.filter((p) => p.pack === i);
      const iconsY = portrait ? 150 : 116;
      parts.forEach((p, k) => {
        const art = PART_ART[p.id];
        const im = scene.add.image(70 + k * 96, iconsY, ensurePart(scene, p.id));
        im.setScale(portrait ? Math.min(84 / art.w, 74 / art.h) : Math.min(72 / art.w, 58 / art.h));
        if (!unlocked) im.setTintFill(0x1b1236).setAlpha(0.9);
        card.add(im);
      });
      const uw = portrait ? 340 : 260;
      const bx = cw - uw / 2 - 30;
      const by = portrait ? ch - 78 : ch / 2;
      if (unlocked) {
        card.add(txt(scene, cw - 130, by, 'UNLOCKED', { size: 32, color: '#9dff5a' }));
      } else {
        const btn = new Button(scene, bx, by, {
          w: uw,
          h: portrait ? 128 : 100,
          color: next ? C.blue : 0x6c6688,
          label: next ? 'UNLOCK' : 'LOCKED',
          size: portrait ? 34 : 30,
          sub: money(pk.cost),
          subSize: portrait ? 28 : 26,
          onClick: () => {
            if (next && this.api.buyPack()) this.show(1);
          },
        });
        btn.setEnabled(next && st.d.money >= pk.cost);
        if (next) this.refreshers.push(() => btn.setEnabled(st.d.money >= pk.cost));
        card.add(btn);
      }
      this.page.add(card);
    });
  }
}

// ======================================================================== freakdex

/** A small, static (non-animated) creature picture for the dex grid. */
function creatureThumb(scene: Phaser.Scene, x: number, y: number, c: Creature, fitW: number, fitH: number): CreatureView {
  const cv = new CreatureView(scene, 0, 0, c, { animate: false, shadow: false, aura: false });
  const s = Math.min(fitW / 210, fitH / cv.totalHeight);
  cv.setScale(s);
  cv.setPosition(x, y + (cv.totalHeight * s) / 2);
  return cv;
}

export class DexModal extends Modal {
  private api: GameApi;
  private page!: Phaser.GameObjects.Container;
  private grid?: Phaser.GameObjects.Container;
  private tabs: Tabs;
  private filterTier: number | null = null;
  private filterVar: string | null = null;
  private sortFound = false;
  private gridTop = 384;

  constructor(api: GameApi) {
    const scene = api.sc;
    const portrait = portraitOf(scene);
    const w = portrait ? 1000 : 1480;
    const h = portrait ? 1760 : 960;
    super(scene, { w, h, title: 'FREAKDEX' });
    this.api = api;
    // on phones the tab bar stops short of the round close button, otherwise the
    // last tab (STATS) ends up underneath it
    const tabW = portrait ? 820 : 940;
    this.tabs = new Tabs(scene, portrait ? 40 + tabW / 2 : w / 2, 100, ['COLLECTION', 'SECRETS', 'PARTS', 'STATS'], tabW, (i) => this.show(i));
    this.add_(this.tabs);
    this.show(0);
  }

  private show(i: number) {
    this.page?.destroy();
    this.grid = undefined;
    this.page = this.scene.add.container(0, 0);
    this.content.add(this.page);
    this.tabs.select(i);
    // a "!" on the collection tab while a milestone reward is waiting
    this.tabs.setBadge(0, this.api.state.pendingCollectionMilestones().length > 0);
    if (i === 0) this.collection();
    else if (i === 1) this.secrets();
    else if (i === 2) this.parts();
    else this.stats();
  }

  // ---------------------------------------------------------------- collection
  private collection() {
    const scene = this.scene;
    const st = this.api.state;
    const d = st.d;
    const portrait = portraitOf(scene);
    const found = collectionCount(d);
    const pct = Math.round(collectionPct(d) * 100);
    // Header sits below the tab row (tabs bottom out at y~162 portrait / 135 landscape)
    // so nothing collides. The badge count shares this row (right-aligned).
    const headerY = portrait ? 205 : 160;
    this.page.add(
      txt(scene, this.w / 2, headerY, `Collection   ${found} / ${COLLECTION_TOTAL}   (${pct}%)`, {
        size: portrait ? 28 : 28,
        color: '#ffffff',
      }),
    );
    this.page.add(
      txt(scene, this.w - 40, headerY, `BADGES  ${d.collectionAwards.length} / ${COLLECTION_MILESTONES.length}`, {
        size: portrait ? 20 : 18,
        color: '#ffd84a',
        align: 'right',
      }).setOrigin(1, 0.5),
    );
    const stripY = headerY + 55;
    const pending = st.pendingCollectionMilestones();
    if (pending.length) {
      const m = pending[0];
      this.page.add(
        txt(scene, portrait ? 48 : this.w / 2 - 110, stripY, `${m.label}`, {
          size: portrait ? 22 : 20,
          color: '#9dff5a',
          align: 'left',
          wrap: portrait ? 560 : this.w - 480,
        }).setOrigin(0, 0.5),
      );
      this.page.add(
        new Button(scene, this.w - (portrait ? 190 : 168), stripY, {
          w: portrait ? 300 : 280,
          h: portrait ? 48 : 44,
          color: C.green,
          label: pending.length > 1 ? `CLAIM ALL (${pending.length})` : 'CLAIM REWARD',
          size: portrait ? 22 : 20,
          onClick: () => this.claimAll(),
        }),
      );
    } else {
      const goal = this.nextGoal(st);
      if (goal) {
        this.page.add(txt(scene, 48, stripY - (portrait ? 22 : 18), `Next goal: ${goal.m.label}`, { size: portrait ? 24 : 20, color: '#c9c2ea', align: 'left' }).setOrigin(0, 0.5));
        const barX = 48;
        const barW = this.w - 96;
        const barY = stripY + (portrait ? 14 : 14);
        this.page.add(scene.add.rectangle(barX, barY, barW, 20, 0x1b1236).setOrigin(0, 0.5));
        if (goal.frac > 0) this.page.add(scene.add.rectangle(barX, barY, Math.max(8, barW * goal.frac), 20, 0x4f9dff).setOrigin(0, 0.5));
        this.page.add(txt(scene, this.w / 2, barY + (portrait ? 2 : 2), `${Math.round(goal.frac * 100)}%`, { size: 20, color: '#ffffff' }));
      }
    }
    // chips sit below the strip with a clear gap
    const chipY = portrait ? 330 : 270;
    const chipH = portrait ? 64 : 54;
    this.chipRow(chipY, chipH, [
      { key: 'all', label: 'ALL' },
      ...FAMILY_RARITIES.map((r) => ({ key: String(r), label: RARITIES[r].name.slice(0, 4).toUpperCase(), color: RARITIES[r].color })),
    ], this.filterTier === null ? 'all' : String(this.filterTier), (k) => {
      this.filterTier = k === 'all' ? null : Number(k);
      this.buildGrid();
    });
    const chipY2 = chipY + chipH + (portrait ? 14 : 10);
    this.chipRow(chipY2, chipH, [
      { key: 'all', label: 'ALL' },
      ...VARIANTS.map((v) => ({ key: v, label: v === 'normal' ? 'NORMAL' : MUTATION_BY_ID[v as MutationId].name.toUpperCase(), color: variantColor(v) })),
    ], this.filterVar ?? 'all', (k) => {
      this.filterVar = k === 'all' ? null : k;
      this.buildGrid();
    });
    // sort toggle — its own row above the grid so it never covers the cells
    const sortH = portrait ? 66 : 66;
    const sortY = chipY2 + chipH / 2 + (portrait ? 16 : 16) + sortH / 2;
    this.gridTop = sortY + sortH / 2 + (portrait ? 18 : 18);
    this.page.add(txt(scene, 48, sortY, 'Tap a freak for its file', { size: portrait ? 26 : 22, color: '#8f86b8', align: 'left' }).setOrigin(0, 0.5));
    this.page.add(
      new Button(scene, this.w - (portrait ? 200 : 170), sortY, {
        w: portrait ? 340 : 300,
        h: sortH,
        color: 0x4a3a80,
        label: this.sortFound ? 'SORT: FOUND' : 'SORT: TIER',
        size: portrait ? 26 : 22,
        onClick: () => {
          this.sortFound = !this.sortFound;
          this.show(0);
        },
      }),
    );
    this.buildGrid();
  }

  private claimAll() {
    const pending = this.api.state.pendingCollectionMilestones();
    if (!pending.length) return;
    for (const m of pending) this.api.claimCollectionMilestone(m.id);
    this.show(0);
  }

  private nextGoal(st: GameState): { m: (typeof COLLECTION_MILESTONES)[number]; frac: number } | null {
    const d = st.d;
    const left = COLLECTION_MILESTONES.filter((m) => !d.collectionAwards.includes(m.id));
    if (!left.length) return null;
    const ladder = left.filter((m) => m.kind === 'pct');
    const pool = ladder.length ? ladder : left;
    const sorted = [...pool].sort((a, b) => collectionProgress(b, d) - collectionProgress(a, d));
    const m = sorted[0];
    return { m, frac: collectionProgress(m, d) };
  }

  private chipRow(
    y: number,
    h: number,
    items: { key: string; label: string; color?: number }[],
    selected: string,
    onPick: (key: string) => void,
  ) {
    const scene = this.scene;
    const gap = 8;
    const avail = this.w - 80;
    const w = (avail - (items.length - 1) * gap) / items.length;
    const x0 = 40 + w / 2;
    items.forEach((it, i) => {
      const on = it.key === selected;
      const b = new Button(scene, x0 + i * (w + gap), y, {
        w,
        h,
        color: on ? it.color ?? C.green : 0x352a5e,
        label: it.label,
        size: Math.min(28, Math.max(13, Math.round((w * 1.5) / (it.label.length + 1)))),
        onClick: () => onPick(it.key),
      });
      this.page.add(b);
    });
  }

  private buildGrid() {
    this.grid?.destroy();
    const scene = this.scene;
    const st = this.api.state;
    const d = st.d;
    const portrait = portraitOf(scene);
    const grid = scene.add.container(0, 0);
    this.grid = grid;
    this.page.add(grid);
    let cells: { fam: FamilyInfo; variant: string }[] = [];
    for (const f of FAMILIES) {
      if (this.filterTier !== null && f.rarity !== this.filterTier) continue;
      for (const v of VARIANTS) {
        if (this.filterVar !== null && v !== this.filterVar) continue;
        cells.push({ fam: f, variant: v });
      }
    }
    if (this.sortFound) {
      const rank = (c: { fam: FamilyInfo; variant: string }) => (familyFound(d, c.fam.family).includes(c.variant) ? 0 : 1);
      cells = [...cells].sort((a, b) => rank(a) - rank(b));
    }
    if (!cells.length) {
      grid.add(txt(scene, this.w / 2, 520, 'Nothing matches this filter.', { size: 30, color: '#c9c2ea' }));
      return;
    }
    // six columns keeps one family per row and leaves names room to sit on one line
    const cols = portrait ? 6 : 12;
    const gap = portrait ? 10 : 8;
    const cw = (this.w - 60 - (cols - 1) * gap) / cols;
    const top = this.gridTop;
    const rows = Math.ceil(cells.length / cols);
    const ch = Math.min(portrait ? 148 : 100, (this.h - 24 - top - (rows - 1) * gap) / rows);
    const x0 = 30;
    cells.forEach((cell, i) => {
      const x = x0 + (i % cols) * (cw + gap);
      const y = top + Math.floor(i / cols) * (ch + gap);
      const owned = familyFound(d, cell.fam.family).includes(cell.variant);
      const mut = cell.variant === 'normal' ? null : (cell.variant as MutationId);
      const vcol = variantColor(cell.variant);
      const card = scene.add.container(x, y);
      card.add(scene.add.image(0, 0, panelTex(scene, cw, ch, 'card')).setOrigin(0).setAlpha(owned ? 1 : 0.9));
      card.add(scene.add.rectangle(cw / 2, ch / 2, cw - 6, ch - 6, 0x000000, 0).setStrokeStyle(owned ? 4 : 3, owned ? vcol : 0x5b4d92));
      const c: Creature = { uid: '', head: cell.fam.head, body: cell.fam.body, legs: cell.fam.legs, mut };
      const thumbH = ch - (portrait ? 58 : 46);
      const cv = creatureThumb(scene, cw / 2, (portrait ? 22 : 24) + thumbH / 2, c, cw - 22, thumbH);
      // undiscovered freaks read as a light silhouette instead of a black hole, so
      // the grid looks like a gallery of shapes rather than a wall of dead boxes
      if (!owned) for (const im of [cv.headImg, cv.bodyImg, cv.legsImg]) im.setTintFill(0x50438c);
      card.add(cv);
      card.add(txt(scene, cw / 2, ch - (portrait ? 30 : 30), owned ? cell.fam.secret.name : '???', { size: portrait ? 18 : 14, color: owned ? '#ffffff' : '#b3a8d8', wrap: cw - 8 }));
      if (owned) card.add(txt(scene, cw / 2, ch - (portrait ? 11 : 12), variantLabel(cell.variant), { size: portrait ? 15 : 13, color: variantCss(cell.variant), wrap: cw - 8 }));
      card.setInteractive(new Phaser.Geom.Rectangle(0, 0, cw, ch), Phaser.Geom.Rectangle.Contains);
      card.on('pointerup', () => new CollectionDetailModal(this.api, cell.fam, cell.variant));
      grid.add(card);
    });
  }

  private secrets() {
    const scene = this.scene;
    const st = this.api.state;
    const portrait = portraitOf(scene);
    const cols = portrait ? 3 : 6;
    const cw = portrait ? 296 : 226;
    const ch = portrait ? 340 : 330;
    const x0 = (this.w - cols * cw - (cols - 1) * 12) / 2;
    const y0 = 170;
    this.page.add(txt(scene, this.w / 2, y0 - 16, `Secret freaks found: ${st.d.secrets.length} / ${SECRETS.length}   (combine 3 parts of one family)`, { size: 24, color: '#c9c2ea', wrap: this.w - 80 }));
    // CREATURE RESEARCH "Recipe Archive" reveals the exact 3-part recipe for every
    // secret whose pack is already open (instead of the vaguer flavour hint).
    const clueOn = st.researchEffect().clue;
    SECRETS.forEach((s, i) => {
      const x = x0 + (i % cols) * (cw + 12);
      const y = y0 + 20 + Math.floor(i / cols) * (ch + 12);
      const card = scene.add.container(x, y);
      card.add(scene.add.image(0, 0, panelTex(scene, cw, ch, 'card')).setOrigin(0));
      const parts = PARTS.filter((p) => p.family === s.family);
      const found = st.d.secrets.includes(s.family);
      const packOpen = parts.every((p) => p.pack < st.d.packs);
      const c = { head: parts.find((p) => p.slot === 'head')!.id, body: parts.find((p) => p.slot === 'body')!.id, legs: parts.find((p) => p.slot === 'legs')!.id, mut: null };
      const cv = new CreatureView(scene, cw / 2, ch - 110, c, { aura: found, animate: found });
      cv.setScale(Math.min(0.36, (ch - 150) / cv.totalHeight));
      if (!found) {
        for (const im of [cv.headImg, cv.bodyImg, cv.legsImg]) im.setTintFill(0x140c28);
        cv.shadow?.setVisible(false);
      }
      card.add(cv);
      card.add(txt(scene, cw / 2, ch - 76, found ? s.name : '???', { size: found ? 22 : 30, color: found ? '#fff3a0' : '#8f86b8', wrap: cw - 16 }));
      const hint = packOpen
        ? clueOn
          ? `Recipe:  ${(['head', 'body', 'legs'] as const).map((sl) => parts.find((p) => p.slot === sl)!.name).join('  +  ')}`
          : s.hint
        : `Needs ${PACKS[Math.max(...parts.map((p) => p.pack))].name}`;
      card.add(txt(scene, cw / 2, ch - 34, found ? `${money(baseIncome({ ...c, uid: '' }) * incomeMultiplier(st.u))}/s` : hint, { size: found ? 22 : 16, color: found ? '#ffd84a' : packOpen && clueOn ? '#4f9dff' : '#c9c2ea', wrap: cw - 20, strokeW: 4 }));
      this.page.add(card);
    });
  }

  private parts() {
    const scene = this.scene;
    const st = this.api.state;
    const portrait = portraitOf(scene);
    const cols = portrait ? 6 : 12;
    const cs = portrait ? 150 : 112;
    const x0 = (this.w - cols * cs) / 2;
    const y0 = 190;
    this.page.add(txt(scene, this.w / 2, y0 - 34, `Parts discovered: ${st.d.parts.length} / ${PARTS.length}`, { size: 26, color: '#c9c2ea' }));
    const ordered = [...PARTS].sort((a, b) => a.pack - b.pack || a.slot.localeCompare(b.slot));
    ordered.forEach((p, i) => {
      const x = x0 + (i % cols) * cs + cs / 2;
      const y = y0 + Math.floor(i / cols) * (cs + 36) + cs / 2;
      const seen = st.d.parts.includes(p.id);
      const locked = p.pack >= st.d.packs;
      this.page.add(scene.add.image(x, y, panelTex(scene, cs - 8, cs - 8, 'card')).setTint(seen ? RARITIES[p.rarity].color : 0x8f86b8).setAlpha(seen ? 1 : 0.55));
      const art = PART_ART[p.id];
      const im = scene.add.image(x, y, ensurePart(scene, p.id)).setScale(Math.min((cs - 26) / art.w, (cs - 26) / art.h));
      if (!seen) im.setTintFill(0x1b1236);
      this.page.add(im);
      if (locked) this.page.add(scene.add.image(x, y, 'ui:lock').setScale(0.6));
      this.page.add(txt(scene, x, y + cs / 2 + 10, seen ? p.name : '???', { size: 16, color: seen ? RARITIES[p.rarity].css : '#8f86b8', strokeW: 4, wrap: cs + 10 }));
    });
  }

  private stats() {
    const scene = this.scene;
    const d = this.api.state.d;
    const rows: [string, string][] = [
      ['Freaks created', fmt(d.created)],
      ['Unique combos', `${d.discovered.length} / ${12 * 12 * 12}`],
      ['Named freaks collected', `${collectionCount(d)} / ${COLLECTION_TOTAL}`],
      ['Secret freaks', `${d.secrets.length} / ${SECRETS.length}`],
      ['Parts discovered', `${d.parts.length} / ${PARTS.length}`],
      ['Mutants made', fmt(d.stats.mutants)],
      ['Mutations seen', MUTATIONS.filter((m) => d.mutationsSeen.includes(m.id)).map((m) => m.name).join(', ') || 'none yet'],
      ['Freaks sold', fmt(d.stats.sold)],
      ['Best income', `${money(d.bestIncome)}/s`],
      ['Total earned', money(d.totalEarned)],
    ];
    const x0 = this.w / 2 - 420;
    rows.forEach(([k, v], i) => {
      const y = 190 + i * 62;
      this.page.add(scene.add.image(this.w / 2, y, panelTex(scene, 860, 52, 'card')));
      this.page.add(txt(scene, x0 + 20, y, k, { size: 26, color: '#c9c2ea', align: 'left' }).setOrigin(0, 0.5));
      this.page.add(txt(scene, x0 + 820, y, v, { size: 26, color: '#ffffff', align: 'right' }).setOrigin(1, 0.5));
    });
  }
}

// ======================================================================== collection detail

export class CollectionDetailModal extends Modal {
  constructor(api: GameApi, fam: FamilyInfo, variant: string) {
    const scene = api.sc;
    const portrait = portraitOf(scene);
    const w = portrait ? 880 : 720;
    // sized to its content: the old 1040-tall portrait window ended in a big empty
    // violet field ~400px below the last line of text
    const h = portrait ? 800 : 700;
    super(scene, { w, h, title: 'FREAK FILE' });
    const st = api.state;
    const owned = familyFound(st.d, fam.family).includes(variant);
    const cx = w / 2;
    const mut = variant === 'normal' ? null : (variant as MutationId);
    const c: Creature = { uid: '', head: fam.head, body: fam.body, legs: fam.legs, mut };
    const stageY = portrait ? 520 : 440;
    this.add_(scene.add.image(cx, stageY - 150, 'fx:glow').setTint(owned ? variantColor(variant) : 0x4a3a80).setScale(2.2).setAlpha(0.5).setBlendMode(Phaser.BlendModes.ADD));
    const cv = new CreatureView(scene, cx, stageY, c);
    cv.setScale(Math.min(portrait ? 0.8 : 0.75, (portrait ? 300 : 250) / cv.totalHeight));
    if (!owned) for (const im of [cv.headImg, cv.bodyImg, cv.legsImg]) im.setTintFill(0x150d29);
    this.add_(cv);
    // the name sits below the title banner (which covers roughly y 0…40) instead of
    // being hidden behind it
    this.text(cx, portrait ? 118 : 106, owned ? fam.secret.name : 'NOT DISCOVERED YET', { size: portrait ? 42 : 36, font: 'title', color: owned ? '#ffffff' : '#8f86b8', wrap: w - 80 });
    this.text(cx, portrait ? 172 : 154, `${RARITIES[fam.rarity].name.toUpperCase()}   •   ${variantLabel(variant).toUpperCase()}`, { size: portrait ? 28 : 24, color: owned ? variantCss(variant) : rarityCss(fam.rarity) });
    let y = stageY + (portrait ? 74 : 64);
    if (owned) {
      this.text(cx, y, `${money(baseIncome(c) * incomeMultiplier(st.u))} per second`, { size: portrait ? 34 : 30, color: '#ffd84a' });
      y += 54;
      this.text(cx, y, `Variants of this freak collected: ${familyFound(st.d, fam.family).length} / ${VARIANTS.length}`, { size: portrait ? 28 : 24, color: '#c9c2ea', wrap: w - 80 });
    } else {
      this.text(cx, y, `Hint: ${fam.secret.hint}`, { size: portrait ? 28 : 24, color: '#c9c2ea', wrap: w - 80 });
      y += portrait ? 78 : 66;
      this.text(cx, y, 'Fuse the three matching family parts to reveal this freak.', { size: portrait ? 25 : 21, color: '#8f86b8', wrap: w - 80 });
    }
    // share sits at the foot of the window, clear of the name and the stat lines
    if (owned) {
      const bs = portrait ? 100 : 84;
      this.add_(
        new Button(scene, cx, h - (portrait ? 74 : 66), {
          w: bs,
          h: bs,
          round: true,
          color: C.blue,
          icon: 'icon:share',
          iconSize: Math.round(bs * 0.58),
          onClick: () =>
            api.shareCreature(c, {
              secretName: mut ? undefined : fam.secret.name,
              found: collectionCount(st.d),
              total: COLLECTION_TOTAL,
            }),
        }),
      );
    }
  }
}

// ======================================================================== settings

export class SettingsModal extends Modal {
  constructor(api: GameApi, onClose: () => void) {
    const scene = api.sc;
    const portrait = portraitOf(scene);
    const w = portrait ? 920 : 760;
    const h = portrait ? 1020 : 820;
    super(scene, { w, h, title: 'SETTINGS', onClose });
    const st = api.state;
    const cx = w / 2;
    const tW = portrait ? 250 : 170;
    const tH = portrait ? 120 : 80;
    const cardW = portrait ? 780 : 620;
    const cardH = portrait ? 150 : 110;
    const rowY = portrait ? [200, 380] : [170, 300];
    const mk = (y: number, label: string, icon: string, get: () => boolean, set: (b: boolean) => void) => {
      this.add_(scene.add.image(cx, y, panelTex(scene, cardW, cardH, 'card')));
      this.add_(scene.add.image(cx - cardW / 2 + 70, y, `icon:${icon}`).setScale(portrait ? 0.95 : 0.75));
      this.text(cx - cardW / 2 + 150, y, label, { size: portrait ? 40 : 34, align: 'left' }).setOrigin(0, 0.5);
      const b = new Button(scene, cx + cardW / 2 - tW / 2 - 24, y, {
        w: tW,
        h: tH,
        color: get() ? C.green : C.red,
        label: get() ? 'ON' : 'OFF',
        size: portrait ? 38 : 32,
        onClick: () => {
          const v = !get();
          set(v);
          b.setLabel(v ? 'ON' : 'OFF').setColor(v ? C.green : C.red);
        },
      });
      this.add_(b);
    };
    mk(rowY[0], 'Music', 'music', () => st.d.music, (v) => api.setMusic(v));
    mk(rowY[1], 'Sounds', 'sfx', () => st.d.sfx, (v) => api.setSfx(v));
    const helpY = portrait ? 520 : 430;
    this.text(cx, helpY, 'Grab parts • Fuse freaks • Fill pods\nCollect all 12 secret freaks!', { size: portrait ? 32 : 26, color: '#c9c2ea', lineSpacing: 8 });
    this.text(cx, portrait ? 630 : 510, 'Space = Fuse   •   1/2/3 = cycle parts', { size: portrait ? 26 : 22, color: '#8f86b8', stroke: null });
    const credits = portrait ? 760 : 740;
    let armed = false;
    const reset = new Button(scene, cx, portrait ? 900 : 640, {
      w: portrait ? 560 : 420,
      h: portrait ? 124 : 90,
      color: 0x8a3050,
      label: 'RESET PROGRESS',
      size: portrait ? 34 : 28,
      onClick: () => {
        if (!armed) {
          armed = true;
          reset.setLabel('TAP AGAIN TO WIPE').setColor(C.red);
          return;
        }
        this.close();
        api.resetGame();
      },
    });
    this.add_(reset);
    this.text(cx, portrait ? 990 : credits, 'Freak Factory v1.0', { size: portrait ? 24 : 20, color: '#6f6898', stroke: null });
  }
}

// ======================================================================== offline earnings

export class OfflineModal extends Modal {
  constructor(api: GameApi, amount: number, seconds: number, capped: boolean) {
    const scene = api.sc;
    super(scene, { w: 820, h: 640, title: 'WELCOME BACK!', closable: false });
    const cx = 410;
    this.add_(scene.add.image(cx, 200, 'fx:glow').setTint(0xffd84a).setScale(1.4).setAlpha(0.6).setBlendMode(Phaser.BlendModes.ADD));
    const coin = scene.add.image(cx, 200, 'ui:coin').setScale(2);
    this.add_(coin);
    scene.tweens.add({ targets: coin, angle: { from: -8, to: 8 }, yoyo: true, repeat: -1, duration: 600, ease: 'Sine.easeInOut' });
    this.text(cx, 310, `Your freaks worked the night shift for ${fmtDuration(seconds)}${capped ? ' (max)' : ''}`, { size: 26, color: '#c9c2ea', wrap: 720 });
    this.text(cx, 380, `+${money(amount)}`, { size: 72, font: 'title', color: '#ffd84a' });
    const collect = new Button(scene, api.adsAvailable ? cx - 190 : cx, 520, {
      w: 330,
      h: 100,
      color: C.green,
      label: 'COLLECT',
      size: 34,
      onClick: () => {
        api.collectOffline(amount, false);
        this.close();
      },
    });
    this.add_(collect);
    if (api.adsAvailable) {
      const dbl = new Button(scene, cx + 190, 520, {
        w: 330,
        h: 100,
        color: 0xff5fa2,
        label: 'COLLECT x2',
        size: 30,
        sub: 'watch ad',
        subSize: 18,
        icon: 'icon:tv',
        iconSize: 52,
        onClick: async () => {
          dbl.setEnabled(false);
          collect.setEnabled(false);
          const ok = await api.watchAd();
          api.collectOffline(amount, ok);
          this.close();
        },
      });
      this.add_(dbl);
    }
  }
}

// ======================================================================== daily hub

const TIER_LABEL = ['EASY', 'MEDIUM', 'HARD'];
const TIER_CSS = ['#9dff5a', '#ffd84a', '#ff8ab0'];

/** Short line describing what a cycle day pays out. */
function rewardLine(r: DayReward, day: number, income: number): string {
  switch (r.kind) {
    case 'coins':
      return money(rewardCoins(day, income));
    case 'boost':
      return '5 min  x2 cash';
    case 'parts':
      return 'rare parts';
    default:
      return `${money(rewardCoins(day, income))} + bonus`;
  }
}

/** Everything the daily return loop offers: rewards, quests, spotlight and milestones. */
export class DailyModal extends Modal {
  private api: GameApi;
  private page!: Phaser.GameObjects.Container;
  private tabs: Tabs;

  constructor(api: GameApi) {
    const scene = api.sc;
    const portrait = portraitOf(scene);
    const w = portrait ? 1000 : 1480;
    const h = portrait ? 1640 : 900;
    super(scene, { w, h, title: 'DAILY GOALS' });
    this.api = api;
    this.tabs = new Tabs(scene, w / 2, 100, ['REWARDS', 'QUESTS', 'EVENT', 'RECIPE', 'AWARDS'], 940, (i) => this.show(i));
    this.add_(this.tabs);
    this.show(0);
  }

  private show(i: number) {
    this.page?.destroy();
    this.page = this.scene.add.container(0, 0);
    this.content.add(this.page);
    this.tabs.select(i);
    // mark every tab that still holds something to collect
    const ready = this.api.state.dailyTabReady();
    ready.forEach((on, j) => this.tabs.setBadge(j, on));
    if (i === 0) this.rewards();
    else if (i === 1) this.quests();
    else if (i === 2) this.eventTab();
    else if (i === 3) this.recipeTab();
    else this.awards();
  }

  // ---------------------------------------------------------------- rewards
  private rewards() {
    const scene = this.scene;
    const st = this.api.state;
    const d = st.d.daily;
    const today = st.today();
    const income = st.incomePerSec();
    const portrait = portraitOf(scene);
    const cols = portrait ? 4 : 7;
    const cw = portrait ? 226 : 188;
    const ch = portrait ? 258 : 214;
    const gap = portrait ? 12 : 10;
    const rows = Math.ceil(REWARDS.length / cols);
    const x0 = (this.w - (cols * cw + (cols - 1) * gap)) / 2;
    const y0 = 176;
    const nextDay = nextRewardDay(d, today);
    const claimable = canClaim(d, today);
    REWARDS.forEach((r, i) => {
      const day = i + 1;
      const x = x0 + (i % cols) * (cw + gap);
      const y = y0 + Math.floor(i / cols) * (ch + gap);
      const isNext = day === nextDay && claimable;
      const card = scene.add.container(x, y);
      card.add(scene.add.image(0, 0, panelTex(scene, cw, ch, 'card')).setOrigin(0).setAlpha(isNext ? 1 : 0.7));
      if (isNext) card.add(scene.add.rectangle(cw / 2, ch / 2, cw - 6, ch - 6, 0x000000, 0).setStrokeStyle(6, 0xffd84a));
      card.add(txt(scene, cw / 2, 30, `DAY ${day}`, { size: 26, color: isNext ? '#ffd84a' : '#c9c2ea' }));
      const ic = scene.add.image(cw / 2, 96, r.icon).setDisplaySize(74, 74);
      ic.setAlpha(isNext ? 1 : 0.8);
      card.add(ic);
      card.add(txt(scene, cw / 2, 160, r.title, { size: 21, color: '#ffffff', wrap: cw - 20 }));
      card.add(txt(scene, cw / 2, 218, rewardLine(r, day, income), { size: 19, color: '#9dff5a', wrap: cw - 20 }));
      this.page.add(card);
    });
    let yy = y0 + rows * (ch + gap) + 20;
    this.page.add(txt(scene, this.w / 2, yy, `Streak ${d.streak}  •  Best ${d.best}`, { size: 28, color: '#c9c2ea' }));
    yy += 50;
    this.page.add(
      txt(scene, this.w / 2, yy, claimable ? `Claim Day ${nextDay} now!` : `Claimed today — come back tomorrow for Day ${nextDay}.`, {
        size: 32,
        color: claimable ? '#ffd84a' : '#8f86b8',
        wrap: this.w - 120,
      }),
    );
    yy += portrait ? 112 : 92;
    const claim = new Button(scene, this.w / 2, yy, {
      w: portrait ? 620 : 520,
      h: portrait ? 148 : 108,
      color: C.green,
      label: `CLAIM DAY ${nextDay}`,
      size: portrait ? 40 : 34,
      icon: 'icon:gift',
      iconSize: portrait ? 74 : 58,
      onClick: () => {
        this.api.dailyClaimReward();
        this.show(0);
      },
    });
    claim.setEnabled(claimable);
    this.page.add(claim);
  }

  // ---------------------------------------------------------------- quests
  private quests() {
    const scene = this.scene;
    const st = this.api.state;
    const d = st.d.daily;
    const today = st.today();
    const income = st.incomePerSec();
    const portrait = portraitOf(scene);
    const chs = st.dailyChallenges();
    const cw = portrait ? 920 : 1320;
    const ch = portrait ? 258 : 182;
    const bw = portrait ? 300 : 268;
    const bh = portrait ? 130 : 112;
    const x0 = (this.w - cw) / 2;
    const y0 = 176;
    chs.forEach((c, i) => {
      const y = y0 + i * (ch + 14);
      const card = scene.add.container(x0, y);
      card.add(scene.add.image(0, 0, panelTex(scene, cw, ch, 'card')).setOrigin(0));
      card.add(txt(scene, 30, 32, TIER_LABEL[c.tier] ?? '', { size: 24, color: TIER_CSS[c.tier] ?? '#c9c2ea', align: 'left' }).setOrigin(0, 0.5));
      card.add(txt(scene, 30, portrait ? 84 : 74, c.label, { size: portrait ? 38 : 32, align: 'left', wrap: cw - bw - 70 }).setOrigin(0, 0.5));
      const barW = cw - bw - 90;
      const barX = 30;
      const barY = portrait ? 172 : 132;
      const done = d.cProg[i] >= c.target;
      card.add(scene.add.rectangle(barX, barY, barW, 28, 0x1b1236).setOrigin(0, 0.5));
      const frac = Math.min(1, d.cProg[i] / c.target);
      if (frac > 0) card.add(scene.add.rectangle(barX, barY, Math.max(8, barW * frac), 28, done ? 0x5fdc4a : 0x4f9dff).setOrigin(0, 0.5));
      card.add(txt(scene, barX + barW / 2, barY, `${Math.min(d.cProg[i], c.target)} / ${c.target}`, { size: 22, color: '#ffffff' }));
      const claimed = d.cClaimed[i];
      const btn = new Button(scene, cw - bw / 2 - 26, ch / 2, {
        w: bw,
        h: bh,
        color: claimed ? 0x6c6688 : C.green,
        label: claimed ? 'CLAIMED' : done ? 'CLAIM' : 'IN PROGRESS',
        size: portrait ? 32 : 28,
        sub: claimed ? '' : money(challengeCoinReward(today, i, income)),
        subSize: portrait ? 26 : 22,
        onClick: () => {
          if (!done || claimed) return;
          this.api.dailyClaimChallenge(i);
          this.show(1);
        },
      });
      btn.setEnabled(done && !claimed);
      card.add(btn);
      this.page.add(card);
    });
    const bonusY = y0 + chs.length * (ch + 14) + 34;
    const allClaimed = d.cClaimed.every(Boolean);
    if (!allClaimed) {
      this.page.add(txt(scene, this.w / 2, bonusY, 'Finish all three quests for a big bonus reward!', { size: 26, color: '#c9c2ea', wrap: this.w - 120 }));
    } else {
      const bonus = new Button(scene, this.w / 2, bonusY + 44, {
        w: portrait ? 640 : 540,
        h: portrait ? 140 : 104,
        color: 0xffa62e,
        label: d.cBonus ? 'BONUS CLAIMED' : 'CLAIM ALL-QUESTS BONUS',
        size: portrait ? 32 : 28,
        sub: d.cBonus ? '' : money(challengeBonus(income)),
        subSize: portrait ? 26 : 22,
        icon: 'icon:trophy',
        iconSize: portrait ? 66 : 52,
        onClick: () => {
          if (d.cBonus) return;
          this.api.dailyClaimBonus();
          this.show(1);
        },
      });
      bonus.setEnabled(!d.cBonus);
      this.page.add(bonus);
    }
  }

  // ---------------------------------------------------------------- event
  private eventTab() {
    const scene = this.scene;
    const st = this.api.state;
    const d = st.d.daily;
    const today = st.today();
    const income = st.incomePerSec();
    const portrait = portraitOf(scene);
    const m: MutationDef = eventForDay(today);
    const cw = portrait ? 880 : 1100;
    const ch = portrait ? 620 : 500;
    const cardY = 184;
    const card = scene.add.container((this.w - cw) / 2, cardY);
    card.add(scene.add.image(0, 0, panelTex(scene, cw, ch, 'card')).setOrigin(0));
    card.add(scene.add.image(cw / 2, 210, 'fx:glow').setTint(m.color).setScale(portrait ? 2.4 : 2).setAlpha(0.6).setBlendMode(Phaser.BlendModes.ADD));
    card.add(scene.add.image(cw / 2, 200, 'icon:mutation').setDisplaySize(portrait ? 190 : 170, portrait ? 190 : 170));
    card.add(txt(scene, cw / 2, 320, `${m.name.toUpperCase()} DAY`, { size: portrait ? 54 : 48, font: 'title', color: hex(m.color), strokeW: 10 }));
    card.add(txt(scene, cw / 2, 386, `${capitalize(m.name)} mutants earn x${m.mult} income, forever.`, { size: portrait ? 30 : 26, color: '#ffd84a', wrap: cw - 80 }));
    card.add(
      txt(scene, cw / 2, 448, `TODAY ONLY: ${m.name} mutants earn +50% extra and are 4x more likely to appear.`, {
        size: portrait ? 26 : 22,
        color: '#c9c2ea',
        wrap: cw - 80,
      }),
    );
    this.page.add(card);
    const oy = cardY + ch + 44;
    this.page.add(txt(scene, this.w / 2, oy, `OBJECTIVE: create a ${m.name} mutant today`, { size: portrait ? 30 : 26, color: d.eDone ? '#9dff5a' : '#ffffff', wrap: this.w - 120 }));
    const btn = new Button(scene, this.w / 2, oy + (portrait ? 112 : 94), {
      w: portrait ? 620 : 520,
      h: portrait ? 140 : 104,
      color: C.green,
      label: d.eClaimed ? 'COLLECTED' : d.eDone ? 'COLLECT' : 'NOT DONE YET',
      size: portrait ? 36 : 30,
      sub: d.eClaimed ? '' : money(eventReward(income)),
      subSize: portrait ? 26 : 22,
      icon: 'icon:gift',
      iconSize: portrait ? 66 : 52,
      onClick: () => {
        if (!d.eDone || d.eClaimed) return;
        this.api.dailyClaimEvent();
        this.show(2);
      },
    });
    btn.setEnabled(d.eDone && !d.eClaimed);
    this.page.add(btn);
  }

  // ---------------------------------------------------------------- recipe
  private recipeTab() {
    const scene = this.scene;
    const st = this.api.state;
    const d = st.d.daily;
    const today = st.today();
    const income = st.incomePerSec();
    const portrait = portraitOf(scene);
    const s: SecretDef = recipeForDay(today);
    const known = st.d.secrets.includes(s.family) || d.rDone;
    const cw = portrait ? 880 : 1100;
    const ch = portrait ? 620 : 500;
    const cardY = 184;
    const card = scene.add.container((this.w - cw) / 2, cardY);
    card.add(scene.add.image(0, 0, panelTex(scene, cw, ch, 'card')).setOrigin(0));
    card.add(scene.add.image(cw / 2, 210, 'fx:glow').setTint(0xfff3a0).setScale(portrait ? 2.4 : 2).setAlpha(0.5).setBlendMode(Phaser.BlendModes.ADD));
    card.add(scene.add.image(cw / 2, 200, 'icon:flask').setDisplaySize(portrait ? 190 : 170, portrait ? 190 : 170));
    card.add(txt(scene, cw / 2, 320, known ? `${s.name.toUpperCase()} RECIPE` : 'MYSTERY RECIPE', { size: portrait ? 48 : 42, font: 'title', color: '#fff3a0', strokeW: 10 }));
    card.add(txt(scene, cw / 2, 386, `Hint: ${s.hint}`, { size: portrait ? 28 : 24, color: '#c9c2ea', wrap: cw - 80 }));
    card.add(txt(scene, cw / 2, 470, 'Combine 3 parts from the same family to finish it.', { size: portrait ? 26 : 22, color: '#8f86b8', wrap: cw - 80 }));
    this.page.add(card);
    const oy = cardY + ch + 44;
    this.page.add(txt(scene, this.w / 2, oy, known ? `OBJECTIVE: fusing today's recipe earns a reward` : 'OBJECTIVE: work out and fuse today\'s secret freak', { size: portrait ? 30 : 26, color: d.rDone ? '#9dff5a' : '#ffffff', wrap: this.w - 120 }));
    const btn = new Button(scene, this.w / 2, oy + (portrait ? 112 : 94), {
      w: portrait ? 620 : 520,
      h: portrait ? 140 : 104,
      color: C.green,
      label: d.rClaimed ? 'COLLECTED' : d.rDone ? 'COLLECT' : 'NOT DONE YET',
      size: portrait ? 36 : 30,
      sub: d.rClaimed ? '' : money(recipeReward(income)),
      subSize: portrait ? 26 : 22,
      icon: 'icon:flask',
      iconSize: portrait ? 66 : 52,
      onClick: () => {
        if (!d.rDone || d.rClaimed) return;
        this.api.dailyClaimRecipe();
        this.show(3);
      },
    });
    btn.setEnabled(d.rDone && !d.rClaimed);
    this.page.add(btn);
  }

  // ---------------------------------------------------------------- milestones
  private awards() {
    const scene = this.scene;
    const st = this.api.state;
    const d = st.d.daily;
    const income = st.incomePerSec();
    const portrait = portraitOf(scene);
    const s = st.collectionSummary();
    const cols = portrait ? 2 : 3;
    const cw = portrait ? 453 : 456;
    const ch = portrait ? 150 : 118;
    const gap = portrait ? 14 : 16;
    const x0 = (this.w - (cols * cw + (cols - 1) * gap)) / 2;
    const y0 = 224;
    this.page.add(
      txt(scene, this.w / 2, 188, `Freaks ${s.discovered}  •  Secrets ${s.secrets}/${SECRETS.length}  •  Parts ${s.parts}/${PARTS.length}  •  Mutations ${s.mutations}/${MUTATIONS.length}`, {
        size: portrait ? 25 : 22,
        color: '#c9c2ea',
        wrap: this.w - 80,
      }),
    );
    MILESTONES.forEach((m, i) => {
      const x = x0 + (i % cols) * (cw + gap);
      const y = y0 + Math.floor(i / cols) * (ch + gap);
      const reached = milestoneGoalReached(m, s);
      const banked = d.milestones.includes(m.id);
      const card = scene.add.container(x, y);
      card.add(scene.add.image(0, 0, panelTex(scene, cw, ch, 'card')).setOrigin(0).setAlpha(banked ? 0.6 : 1));
      const bw = portrait ? 150 : 140;
      card.add(txt(scene, 20, portrait ? 46 : 36, m.label, { size: portrait ? 28 : 24, align: 'left', wrap: cw - bw - 46 }).setOrigin(0, 0.5));
      card.add(
        txt(scene, 20, portrait ? 102 : 84, banked ? 'COLLECTED' : money(milestoneReward(m, income)), {
          size: portrait ? 26 : 22,
          color: banked ? '#8f86b8' : '#ffd84a',
          align: 'left',
        }).setOrigin(0, 0.5),
      );
      const btn = new Button(scene, cw - bw / 2 - 16, ch / 2, {
        w: bw,
        h: portrait ? 112 : 92,
        color: C.green,
        label: banked ? 'DONE' : 'CLAIM',
        size: portrait ? 30 : 26,
        onClick: () => {
          if (!reached || banked) return;
          this.api.dailyClaimMilestone(m.id);
          this.show(4);
        },
      });
      btn.setEnabled(reached && !banked);
      card.add(btn);
      this.page.add(card);
    });
  }
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

// ==================================================================== weekly hub

/** A customer's face: a coloured head with simple eyes and a mouth. */
function customerFace(scene: Phaser.Scene, x: number, y: number, color: number, r: number) {
  const c = scene.add.container(x, y);
  c.add(scene.add.circle(0, 0, r, color).setStrokeStyle(6, C.ink));
  c.add(scene.add.circle(-r * 0.34, -r * 0.16, r * 0.15, C.ink));
  c.add(scene.add.circle(r * 0.34, -r * 0.16, r * 0.15, C.ink));
  c.add(scene.add.rectangle(0, r * 0.34, r * 0.7, r * 0.12, C.ink).setAngle(0));
  c.add(scene.add.rectangle(0, r * 0.56, r * 0.9, r * 0.1, C.ink).setAlpha(0));
  return c;
}

/** Weekly Factory Contracts, Factory Customers and the Weekly Mystery Specimen. */
export class WeeklyModal extends Modal {
  private api: GameApi;
  private page!: Phaser.GameObjects.Container;
  private tabs: Tabs;

  constructor(api: GameApi) {
    const scene = api.sc;
    const portrait = portraitOf(scene);
    const w = portrait ? 1000 : 1480;
    const h = portrait ? 1640 : 900;
    super(scene, { w, h, title: 'WEEKLY CONTRACTS' });
    this.api = api;
    // on phones the tab bar stops short of the round close button, otherwise the
    // last tab (SPECIMEN) ends up underneath it
    const tabW = portrait ? 820 : 940;
    this.tabs = new Tabs(scene, portrait ? 40 + tabW / 2 : w / 2, 100, ['CONTRACTS', 'ORDERS', 'SPECIMEN'], tabW, (i) => this.show(i));
    this.add_(this.tabs);
    this.show(0);
  }

  private show(i: number) {
    this.page?.destroy();
    this.page = this.scene.add.container(0, 0);
    this.content.add(this.page);
    this.tabs.select(i);
    const ready = this.api.state.weeklyTabReady();
    ready.forEach((on, j) => this.tabs.setBadge(j, on));
    if (i === 0) this.contracts();
    else if (i === 1) this.ordersTab();
    else this.specimenTab();
  }

  // ---------------------------------------------------------------- contracts
  private contracts() {
    const scene = this.scene;
    const st = this.api.state;
    const wk = st.d.weekly;
    const income = st.incomePerSec();
    const portrait = portraitOf(scene);
    const cs = st.weeklyContracts();
    this.page.add(
      txt(scene, this.w / 2, portrait ? 176 : 168, `${st.week()}  •  contracts reset every Monday`, {
        size: portrait ? 26 : 22,
        color: '#c9c2ea',
      }),
    );
    let yEnd: number;
    if (portrait) {
      const cw = 920;
      const ch = 176;
      const gap = 14;
      const x0 = (this.w - cw) / 2;
      const y0 = 212;
      cs.forEach((c, i) => this.contractCard(c, i, x0, y0 + i * (ch + gap), cw, ch, income));
      yEnd = y0 + cs.length * (ch + gap);
    } else {
      const cw = 322;
      const ch = 228;
      const gap = 14;
      const x0 = (this.w - (cs.length * cw + (cs.length - 1) * gap)) / 2;
      const y0 = 196;
      cs.forEach((c, i) => this.contractCard(c, i, x0 + i * (cw + gap), y0, cw, ch, income));
      yEnd = y0 + ch + 20;
    }
    const allClaimed = wk.claimed.every(Boolean);
    if (allClaimed && !wk.bonusClaimed) {
      const b = new Button(scene, this.w / 2, yEnd + (portrait ? 70 : 42), {
        w: portrait ? 640 : 520,
        h: portrait ? 140 : 84,
        color: 0xffa62e,
        label: 'CLAIM ALL-CONTRACTS BONUS',
        size: portrait ? 32 : 28,
        sub: money(weeklyBonus(income)),
        subSize: portrait ? 26 : 22,
        icon: 'icon:trophy',
        iconSize: portrait ? 66 : 54,
        onClick: () => this.api.weeklyClaimBonus(),
      });
      this.page.add(b);
      yEnd += portrait ? 150 : 100;
    } else if (!allClaimed) {
      this.page.add(
        txt(scene, this.w / 2, yEnd + (portrait ? 26 : 18), 'Clear all four contracts for a big bonus.', {
          size: portrait ? 26 : 22,
          color: '#c9c2ea',
        }),
      );
      yEnd += portrait ? 62 : 44;
    } else {
      yEnd += portrait ? 16 : 12;
    }
    this.ultimateCard(yEnd + (portrait ? 20 : 8), income);
  }

  private contractCard(c: { label: string; tier: number; target: number }, i: number, x: number, y: number, cw: number, ch: number, income: number) {
    const scene = this.scene;
    const wk = this.api.state.d.weekly;
    const portrait = portraitOf(scene);
    const card = scene.add.container(x, y);
    card.add(scene.add.image(0, 0, panelTex(scene, cw, ch, 'card')).setOrigin(0));
    const bw = portrait ? 288 : cw - 40;
    const bh = portrait ? 124 : 58;
    const bx = portrait ? cw - bw / 2 - 22 : cw / 2;
    const by = portrait ? ch / 2 : ch - bh / 2 - 14;
    card.add(txt(scene, 22, portrait ? 34 : 28, WEEKLY_TIER_LABEL[c.tier] ?? '', { size: portrait ? 26 : 22, color: WEEKLY_TIER_CSS[c.tier] ?? '#c9c2ea', align: 'left' }).setOrigin(0, 0.5));
    card.add(txt(scene, 22, portrait ? 82 : 66, c.label, { size: portrait ? 36 : 26, align: 'left', wrap: portrait ? cw - bw - 70 : cw - 44 }).setOrigin(0, 0.5));
    const barW = portrait ? cw - bw - 90 : cw - 44;
    const barY = portrait ? 142 : 108;
    const done = wk.prog[i] >= c.target;
    card.add(scene.add.rectangle(22, barY, barW, portrait ? 28 : 22, 0x1b1236).setOrigin(0, 0.5));
    const frac = Math.min(1, wk.prog[i] / c.target);
    if (frac > 0) card.add(scene.add.rectangle(22, barY, Math.max(8, barW * frac), portrait ? 28 : 22, done ? 0x5fdc4a : 0x4f9dff).setOrigin(0, 0.5));
    card.add(txt(scene, 22 + barW / 2, barY, `${Math.min(wk.prog[i], c.target)} / ${c.target}`, { size: portrait ? 22 : 18, color: '#ffffff' }));
    const claimed = wk.claimed[i];
    const btn = new Button(scene, bx, by, {
      w: bw,
      h: bh,
      color: claimed ? 0x6c6688 : C.green,
      label: claimed ? 'CLAIMED' : done ? 'CLAIM' : 'IN PROGRESS',
      size: portrait ? 30 : 24,
      sub: claimed ? '' : `${money(weeklyReward(c.tier, income))} · +${weeklyResearch(c.tier)} RP`,
      subSize: portrait ? 22 : 17,
      onClick: () => {
        if (!done || claimed) return;
        this.api.weeklyClaimContract(i);
        this.show(0);
      },
    });
    btn.setEnabled(done && !claimed);
    card.add(btn);
    this.page.add(card);
  }

  private ultimateCard(y: number, income: number) {
    const scene = this.scene;
    const st = this.api.state;
    const wk = st.d.weekly;
    const portrait = portraitOf(scene);
    const cw = portrait ? 920 : 1330;
    const ch = portrait ? 420 : 320;
    const x0 = (this.w - cw) / 2;
    const card = scene.add.container(x0, y);
    card.add(scene.add.image(0, 0, panelTex(scene, cw, ch, 'card')).setOrigin(0).setTint(0xfff0c0));
    card.add(scene.add.rectangle(cw / 2, ch / 2, cw - 10, ch - 10, 0x000000, 0).setStrokeStyle(6, 0xffc928));
    card.add(txt(scene, cw / 2, portrait ? 40 : 38, ULTIMATE_NAME, { size: portrait ? 42 : 40, font: 'title', color: '#ffd84a', strokeW: 8 }));
    card.add(txt(scene, cw / 2, portrait ? 84 : 78, 'The weekly pinnacle — clear all three objectives.', { size: portrait ? 24 : 22, color: '#c9c2ea' }));
    if (portrait) {
      ULTIMATE_GOALS.forEach((g, i) => {
        const gy = 132 + i * 60;
        const p = Math.min(g.target, wk.ultProg[i]);
        card.add(txt(scene, 40, gy, g.label, { size: 28, align: 'left' }).setOrigin(0, 0.5));
        const barW = 320;
        const barX = cw - barW - 130;
        card.add(scene.add.rectangle(barX, gy, barW, 26, 0x1b1236).setOrigin(0, 0.5));
        const frac = p / g.target;
        if (frac > 0) card.add(scene.add.rectangle(barX, gy, Math.max(8, barW * frac), 26, p >= g.target ? 0x5fdc4a : 0xffc928).setOrigin(0, 0.5));
        card.add(txt(scene, barX + barW + 46, gy, `${p}/${g.target}`, { size: 24, color: '#ffffff' }).setOrigin(0, 0.5));
      });
    } else {
      const colW = (cw - 430) / ULTIMATE_GOALS.length;
      ULTIMATE_GOALS.forEach((g, i) => {
        const cx = colW * (i + 0.5);
        const p = Math.min(g.target, wk.ultProg[i]);
        card.add(txt(scene, cx, 132, g.label, { size: 24, wrap: colW - 24 }));
        const barW = colW - 90;
        card.add(scene.add.rectangle(cx - barW / 2, 182, barW, 22, 0x1b1236).setOrigin(0, 0.5));
        const frac = p / g.target;
        if (frac > 0) card.add(scene.add.rectangle(cx - barW / 2, 182, Math.max(8, barW * frac), 22, p >= g.target ? 0x5fdc4a : 0xffc928).setOrigin(0, 0.5));
        card.add(txt(scene, cx, 214, `${p} / ${g.target}`, { size: 22, color: '#ffffff' }));
      });
    }
    const owned = wk.badges.includes(ULTIMATE_BADGE);
    const ready = wk.ultProg.every((v, i) => v >= ULTIMATE_GOALS[i].target);
    const btn = new Button(scene, portrait ? cw / 2 : cw - 230, portrait ? ch - 78 : ch / 2, {
      w: portrait ? 640 : 400,
      h: portrait ? 120 : 118,
      color: ready && !wk.ultClaimed ? 0xffa62e : 0x6c6688,
      label: wk.ultClaimed ? 'COLLECTED' : ready ? 'CLAIM' : 'IN PROGRESS',
      size: portrait ? 32 : 28,
      sub: wk.ultClaimed ? '' : money(ultimateCoins(income)),
      subSize: portrait ? 24 : 20,
      icon: 'icon:trophy',
      iconSize: portrait ? 60 : 52,
      onClick: () => {
        if (!ready || wk.ultClaimed) return;
        this.api.weeklyClaimUltimate();
      },
    });
    btn.setEnabled(ready && !wk.ultClaimed);
    card.add(btn);
    if (!owned && !portrait) card.add(txt(scene, cw - 230, ch / 2 + 90, `+${ultimateResearch()} RP  •  exclusive badge`, { size: 20, color: '#ffd84a' }));
    if (!owned && portrait) card.add(txt(scene, cw / 2, ch - 148, `+${ultimateResearch()} RP  •  exclusive badge`, { size: 24, color: '#ffd84a' }));
    this.page.add(card);
  }

  // ---------------------------------------------------------------- orders
  private ordersTab() {
    const scene = this.scene;
    const st = this.api.state;
    const income = st.incomePerSec();
    const portrait = portraitOf(scene);
    const list = st.orders();
    this.page.add(
      txt(scene, this.w / 2, portrait ? 176 : 168, `${st.today()}  •  customers refresh every day`, { size: portrait ? 26 : 22, color: '#c9c2ea' }),
    );
    const cw = portrait ? 920 : 1320;
    const ch = portrait ? 300 : 182;
    const gap = portrait ? 16 : 16;
    const x0 = (this.w - cw) / 2;
    const y0 = portrait ? 216 : 196;
    list.forEach((o, i) => {
      const y = y0 + i * (ch + gap);
      this.orderCard(o, i, x0, y, cw, ch, income);
    });
  }

  private orderCard(o: OrderDef, i: number, x: number, y: number, cw: number, ch: number, income: number) {
    const scene = this.scene;
    const os = this.api.state.d.orders;
    const portrait = portraitOf(scene);
    const cust = CUSTOMER_BY_ID[o.customer];
    const done = os.done[i];
    const claimed = os.claimed[i];
    const card = scene.add.container(x, y);
    card.add(scene.add.image(0, 0, panelTex(scene, cw, ch, 'card')).setOrigin(0).setAlpha(claimed ? 0.7 : 1));
    // every child is placed in the card's own space (the card already sits at x,y),
    // so it must not re-add x/y — adding the face container itself keeps the head
    // and its pupils together at the left of the card
    card.add(customerFace(scene, portrait ? 104 : 100, ch / 2, cust?.color ?? 0x8888aa, portrait ? 54 : 48));
    const tx = portrait ? 200 : 190;
    const wrap = cw - tx - (portrait ? 340 : 330);
    card.add(txt(scene, tx, portrait ? 56 : 42, cust?.name ?? 'Customer', { size: portrait ? 40 : 32, align: 'left' }).setOrigin(0, 0.5));
    card.add(txt(scene, tx, portrait ? 104 : 80, cust?.title ?? '', { size: portrait ? 24 : 20, color: '#c9c2ea', align: 'left' }).setOrigin(0, 0.5));
    card.add(txt(scene, tx, portrait ? 166 : 126, orderText(o), { size: portrait ? 32 : 28, color: '#ffffff', align: 'left', wrap }).setOrigin(0, 0.5));
    const state0 = claimed ? 'SERVED' : done ? 'READY TO SERVE' : 'IN PROGRESS';
    const stateCol = claimed ? '#8f86b8' : done ? '#9dff5a' : '#c9c2ea';
    card.add(txt(scene, tx, portrait ? 232 : 160, state0, { size: portrait ? 26 : 22, color: stateCol, align: 'left' }).setOrigin(0, 0.5));
    const btn = new Button(scene, cw - (portrait ? 170 : 170), ch / 2, {
      w: portrait ? 300 : 300,
      h: portrait ? 130 : 108,
      color: claimed ? 0x6c6688 : C.green,
      label: claimed ? 'SERVED' : done ? 'SERVE' : 'WAITING',
      size: portrait ? 30 : 26,
      sub: claimed ? '' : money(orderReward(o.tier, income)),
      subSize: portrait ? 24 : 20,
      icon: 'icon:sell',
      iconSize: portrait ? 54 : 46,
      onClick: () => {
        if (!done || claimed) return;
        this.api.weeklyClaimOrder(i);
        this.show(1);
      },
    });
    btn.setEnabled(done && !claimed);
    card.add(btn);
    this.page.add(card);
  }

  // ---------------------------------------------------------------- specimen
  private specimenTab() {
    const scene = this.scene;
    const st = this.api.state;
    const portrait = portraitOf(scene);
    const sp = st.d.specimen;
    const fam = specimenFor(st.week());
    const clues = specimenClues(fam);
    const unlocked = cluesUnlocked(sp.fuses);
    const cw = portrait ? 920 : 1240;
    const ch = portrait ? 820 : 520;
    const x0 = (this.w - cw) / 2;
    const y0 = portrait ? 180 : 168;
    const card = scene.add.container(x0, y0);
    card.add(scene.add.image(0, 0, panelTex(scene, cw, ch, 'card')).setOrigin(0));
    // mysterious specimen portrait
    const fx = portrait ? cw / 2 : 210;
    const fy = portrait ? 210 : ch / 2;
    card.add(scene.add.image(fx, fy, 'fx:glow').setTint(0xb88cff).setScale(portrait ? 2.6 : 2.2).setAlpha(0.5).setBlendMode(Phaser.BlendModes.ADD));
    card.add(scene.add.circle(fx, fy, portrait ? 130 : 120, 0x1b1236).setStrokeStyle(8, 0xb88cff));
    card.add(
      txt(scene, fx, fy, sp.solved ? '✓' : '?', { size: portrait ? 190 : 170, font: 'title', color: sp.solved ? '#9dff5a' : '#b88cff' }),
    );
    card.add(txt(scene, fx, fy + (portrait ? 176 : 150), 'MYSTERY SPECIMEN', { size: portrait ? 26 : 22, color: '#b88cff' }));
    const clx = portrait ? 60 : 420;
    const cly = portrait ? 400 : 70;
    card.add(txt(scene, clx, cly, sp.solved ? `SOLVED: ${specimenBadgeName(fam.family)}` : 'CLUES', { size: portrait ? 32 : 28, font: 'title', color: sp.solved ? '#9dff5a' : '#ffd84a', align: 'left' }).setOrigin(0, 0.5));
    const avail = portrait ? 60 : 100;
    const wrap = portrait ? cw - 120 : cw - clx - 60;
    clues.forEach((clue, i) => {
      const cy = cly + (portrait ? 66 + i * 96 : 60 + i * 92);
      const shown = i < unlocked || sp.solved;
      const line = shown ? clue : `Locked — fuse ${SPECIMEN_LOCK_LABELS[i]} to reveal clue ${i + 1}`;
      card.add(
        txt(scene, clx, cy, `${shown ? '🔎' : '🔒'} ${line}`, {
          size: portrait ? 26 : 22,
          color: shown ? '#ffffff' : '#8f86b8',
          align: 'left',
          wrap,
        }).setOrigin(0, 0.5),
      );
    });
    if (!sp.solved) card.add(txt(scene, clx, cly + (portrait ? 320 : 340), `Progress: ${sp.fuses} fuses this week`, { size: portrait ? 24 : 20, color: '#c9c2ea', align: 'left' }).setOrigin(0, 0.5));
    void avail;
    this.page.add(card);
    const oy = y0 + ch + (portrait ? 34 : 40);
    this.page.add(
      txt(scene, this.w / 2, oy, sp.solved ? (sp.claimed ? 'Specimen reward collected.' : 'Specimen solved — collect your reward!') : 'Fuse the featured freak this week to solve the specimen.', { size: portrait ? 28 : 24, color: sp.solved && !sp.claimed ? '#9dff5a' : '#c9c2ea', wrap: this.w - 120 }),
    );
    const btn = new Button(scene, this.w / 2, oy + (portrait ? 108 : 84), {
      w: portrait ? 620 : 520,
      h: portrait ? 140 : 100,
      color: sp.solved && !sp.claimed ? C.green : 0x6c6688,
      label: sp.claimed ? 'COLLECTED' : sp.solved ? 'COLLECT REWARD' : 'NOT SOLVED YET',
      size: portrait ? 34 : 30,
      sub: sp.claimed || !sp.solved ? '' : `${money(specimenReward(st.incomePerSec()))} · +${specimenResearch()} RP`,
      subSize: portrait ? 24 : 20,
      icon: 'icon:flask',
      iconSize: portrait ? 62 : 52,
      onClick: () => {
        if (!sp.solved || sp.claimed) return;
        this.api.weeklyClaimSpecimen();
        this.show(2);
      },
    });
    btn.setEnabled(sp.solved && !sp.claimed);
    this.page.add(btn);
  }
}

/** Fuse counts needed to unlock each specimen clue (mirrors SPECIMEN_CLUE_AT). */
const SPECIMEN_LOCK_LABELS = ['0', '5 more freaks', '12 more freaks'];

export function rarityCss(r: Rarity) {
  return r === Rarity.Secret ? '#fff3a0' : RARITIES[r].css;
}

// ====================================================================== research lab

/**
 * The Research Lab: a four-tab hub. The first three tabs are the research branches
 * (Mutation / Factory / Creature) laid out as a tier tree; the last is the Factory
 * Customization screen (themes + decorations). Every project is bought with the
 * Research Points that contracts, orders and the specimen pay out.
 */
export class LabModal extends Modal {
  private api: GameApi;
  private page!: Phaser.GameObjects.Container;
  private tabs: Tabs;

  constructor(api: GameApi) {
    const scene = api.sc;
    const portrait = portraitOf(scene);
    const w = portrait ? 1000 : 1480;
    const h = portrait ? 1640 : 900;
    super(scene, { w, h, title: 'RESEARCH LAB' });
    this.api = api;
    this.tabs = new Tabs(scene, w / 2, 100, ['MUTATION', 'FACTORY', 'CREATURE', 'CUSTOMIZE'], portrait ? 940 : 1180, (i) => this.show(i));
    this.add_(this.tabs);
    this.show(0);
  }

  private show(i: number) {
    this.page?.destroy();
    this.page = this.scene.add.container(0, 0);
    this.content.add(this.page);
    this.tabs.select(i);
    const ready = this.tabReady();
    ready.forEach((on, j) => this.tabs.setBadge(j, on));
    if (i < 3) this.branchTab(i);
    else this.customizeTab();
  }

  /** Per-tab "there is something to do here" flags: [mutation, factory, creature, customize]. */
  private tabReady(): boolean[] {
    const st = this.api.state;
    const out = RESEARCH_BRANCHES.map((b) => projectsOf(b.id).some((p) => st.researchAvailable(p.id) && p.cost <= st.research));
    const cur = st.theme().id;
    const custom = st.themes().some((t) => st.themeUnlocked(t.id) && t.id !== cur) || st.decorations().some((d) => st.decorUnlocked(d.id) && !st.decorEquipped(d.id));
    return [...out, custom];
  }

  // ---------------------------------------------------------------- branches
  private branchTab(i: number) {
    const scene = this.scene;
    const st = this.api.state;
    const portrait = portraitOf(scene);
    const info = RESEARCH_BRANCHES[i];
    const projs = projectsOf(info.id);
    this.page.add(txt(scene, this.w / 2, portrait ? 192 : 178, `${info.name}  •  ${st.research} RP`, { size: portrait ? 30 : 26, color: info.css }));
    this.page.add(txt(scene, this.w / 2, portrait ? 236 : 214, info.blurb, { size: portrait ? 24 : 20, color: '#c9c2ea' }));
    // branch completion bar
    const pw = portrait ? 720 : 560;
    const px = (this.w - pw) / 2;
    const py = portrait ? 292 : 256;
    const frac = branchProgress(st.d.lab, info.id);
    this.page.add(scene.add.rectangle(px, py, pw, portrait ? 24 : 20, 0x1b1236).setOrigin(0, 0.5));
    if (frac > 0) this.page.add(scene.add.rectangle(px, py, Math.max(8, pw * frac), portrait ? 24 : 20, info.color).setOrigin(0, 0.5));
    this.page.add(txt(scene, this.w / 2, py, `${Math.round(frac * projs.length)} / ${projs.length} projects`, { size: portrait ? 22 : 18 }));

    const y0 = portrait ? 336 : 300;
    if (portrait) {
      const cw = 920;
      const ch = 240;
      const gap = 16;
      const x0 = (this.w - cw) / 2;
      projs.forEach((p, k) => this.projectCard(p, i, x0, y0 + k * (ch + gap), cw, ch, info.css));
    } else {
      const cw = 328;
      const ch = 480;
      const gap = 18;
      const total = projs.length * cw + (projs.length - 1) * gap;
      const x0 = (this.w - total) / 2;
      projs.forEach((p, k) => this.projectCard(p, i, x0 + k * (cw + gap), y0, cw, ch, info.css));
    }
  }

  private projectCard(p: ResearchProject, tab: number, x: number, y: number, cw: number, ch: number, css: string) {
    const scene = this.scene;
    const st = this.api.state;
    const portrait = portraitOf(scene);
    const done = st.researchDone(p.id);
    const avail = st.researchAvailable(p.id);
    const affordable = st.research + 1e-9 >= p.cost;
    const card = scene.add.container(x, y);
    card.add(scene.add.image(0, 0, panelTex(scene, cw, ch, 'card')).setOrigin(0).setAlpha(done ? 0.85 : 1));
    const border = done ? 0x5fdc4a : avail ? (p.tier >= 3 ? 0xffc928 : 0x4f9dff) : 0x4a3a80;
    card.add(scene.add.rectangle(cw / 2, ch / 2, cw - 10, ch - 10, 0x000000, 0).setStrokeStyle(6, border));

    const requires = p.requires.map((r) => st.project(r)?.name ?? r).join(', ');
    const status = done ? 'Completed' : avail ? (affordable ? `Cost ${p.cost} RP` : `Cost ${p.cost} RP — not enough points`) : `Locked — needs ${requires}`;
    const statusCss = done ? '#9dff5a' : avail ? (affordable ? '#ffffff' : '#ffd84a') : '#8f86b8';

    // tier chip (reused in both layouts)
    const chip = (cxp: number, cyp: number) => {
      card.add(scene.add.rectangle(cxp, cyp, 150, portrait ? 44 : 40, 0x1b1236).setStrokeStyle(4, border));
      card.add(txt(scene, cxp, cyp, `TIER ${p.tier + 1}`, { size: portrait ? 22 : 20, color: css }));
    };

    if (portrait) {
      chip(112, 46);
      card.add(txt(scene, 204, 48, p.name, { size: 40, align: 'left' }).setOrigin(0, 0.5));
      card.add(txt(scene, 36, 116, p.desc, { size: 28, color: '#c9c2ea', align: 'left', wrap: cw - 420 }).setOrigin(0, 0.5));
      card.add(txt(scene, 36, 178, status, { size: 26, color: statusCss, align: 'left', wrap: cw - 420 }).setOrigin(0, 0.5));
      card.add(this.projectButton(p, tab, cw - 168, ch / 2, 300, 150, done, avail, affordable, portrait));
    } else {
      chip(cw / 2, 40);
      card.add(txt(scene, cw / 2, 116, p.name, { size: 30, wrap: cw - 40 }));
      card.add(txt(scene, cw / 2, 202, p.desc, { size: 22, color: '#c9c2ea', wrap: cw - 40 }));
      card.add(txt(scene, cw / 2, 306, status, { size: 21, color: statusCss, wrap: cw - 40 }));
      card.add(this.projectButton(p, tab, cw / 2, ch - 70, cw - 40, 104, done, avail, affordable, portrait));
    }
    this.page.add(card);
  }

  private projectButton(p: ResearchProject, tab: number, x: number, y: number, w: number, h: number, done: boolean, avail: boolean, affordable: boolean, portrait: boolean) {
    const label = done ? 'COMPLETED' : !avail ? 'LOCKED' : affordable ? 'START RESEARCH' : 'NEED MORE RP';
    const btn = new Button(this.scene, x, y, {
      w,
      h,
      color: done || !avail ? 0x6c6688 : affordable ? C.green : 0x4a3a80,
      label,
      size: portrait ? 30 : 24,
      sub: done ? '✓' : `${p.cost} RP`,
      subSize: portrait ? 24 : 18,
      icon: done ? undefined : 'icon:flask',
      iconSize: portrait ? 58 : 44,
      onClick: () => {
        if (done || !avail || !affordable) return;
        if (this.api.buyResearch(p.id)) this.show(tab);
      },
    });
    btn.setEnabled(avail && affordable);
    return btn;
  }

  // ---------------------------------------------------------------- customization
  private customizeTab() {
    const scene = this.scene;
    const st = this.api.state;
    const portrait = portraitOf(scene);
    this.page.add(txt(scene, this.w / 2, portrait ? 192 : 176, `FACTORY CUSTOMIZATION  •  ${st.research} RP`, { size: portrait ? 30 : 26, color: '#ffd84a' }));
    this.page.add(txt(scene, this.w / 2, portrait ? 236 : 214, 'Purely cosmetic — earned by playing, never bought.', { size: portrait ? 24 : 20, color: '#c9c2ea' }));

    const gap = 16;
    const gw = portrait ? 920 : 1400;
    const gx = (this.w - gw) / 2;

    this.page.add(txt(scene, this.w / 2, portrait ? 292 : 262, 'THEMES', { size: portrait ? 30 : 26, font: 'title', color: '#c9c2ea' }));
    const tcols = portrait ? 2 : 3;
    const trows = Math.ceil(st.themes().length / tcols);
    const tcw = (gw - (tcols - 1) * gap) / tcols;
    const tch = portrait ? 150 : 160;
    const ty = portrait ? 320 : 290;
    st.themes().forEach((t, k) => {
      const cx = gx + (k % tcols) * (tcw + gap);
      const cy = ty + Math.floor(k / tcols) * (tch + gap);
      this.themeCard(t, cx, cy, tcw, tch);
    });
    const y = ty + trows * (tch + gap) + (portrait ? 20 : 12);
    this.page.add(txt(scene, this.w / 2, y, 'DECORATIONS', { size: portrait ? 30 : 26, font: 'title', color: '#c9c2ea' }));
    const dcols = portrait ? 2 : 4;
    const dcw = (gw - (dcols - 1) * gap) / dcols;
    const dch = portrait ? 150 : 150;
    const dy = y + (portrait ? 32 : 30);
    st.decorations().forEach((d, k) => {
      const cx = gx + (k % dcols) * (dcw + gap);
      const cy = dy + Math.floor(k / dcols) * (dch + gap);
      this.decorCard(d, cx, cy, dcw, dch);
    });
  }

  private themeCard(t: ThemeDef, x: number, y: number, w: number, h: number) {
    const scene = this.scene;
    const st = this.api.state;
    const unlocked = st.themeUnlocked(t.id);
    const equipped = st.theme().id === t.id;
    const card = scene.add.container(x, y);
    card.add(scene.add.image(0, 0, panelTex(scene, w, h, 'card')).setOrigin(0));
    card.add(scene.add.rectangle(w / 2, h / 2, w - 10, h - 10, 0x000000, 0).setStrokeStyle(6, unlocked ? (equipped ? 0x5fdc4a : t.color) : 0x4a3a80));
    card.add(scene.add.circle(40, h / 2, 22, t.color).setStrokeStyle(5, C.ink));
    card.add(txt(scene, 78, 44, t.name, { size: 26, color: unlocked ? t.css : '#8f86b8', align: 'left' }).setOrigin(0, 0.5));
    card.add(txt(scene, 78, h / 2 + 22, t.blurb, { size: 19, color: '#c9c2ea', align: 'left', wrap: w - 260 }).setOrigin(0, 0.5));
    this.cardAction(card, w, h, unlocked, equipped ? 'equipped' : 'idle', unlockProgress(t.unlock, st.customCtx()), () => {
      if (this.api.equipTheme(t.id)) this.show(3);
    });
    this.page.add(card);
  }

  private decorCard(d: DecorDef, x: number, y: number, w: number, h: number) {
    const scene = this.scene;
    const st = this.api.state;
    const unlocked = st.decorUnlocked(d.id);
    const equipped = st.decorEquipped(d.id);
    const card = scene.add.container(x, y);
    card.add(scene.add.image(0, 0, panelTex(scene, w, h, 'card')).setOrigin(0));
    card.add(scene.add.rectangle(w / 2, h / 2, w - 10, h - 10, 0x000000, 0).setStrokeStyle(6, unlocked ? (equipped ? 0x5fdc4a : d.color) : 0x4a3a80));
    card.add(scene.add.circle(40, h / 2, 22, d.color).setStrokeStyle(5, C.ink));
    card.add(txt(scene, 78, 44, d.name, { size: 26, color: unlocked ? '#ffffff' : '#8f86b8', align: 'left' }).setOrigin(0, 0.5));
    card.add(txt(scene, 78, h / 2 + 22, d.desc, { size: 19, color: '#c9c2ea', align: 'left', wrap: w - 260 }).setOrigin(0, 0.5));
    this.cardAction(card, w, h, unlocked, equipped ? 'equipped' : 'idle', unlockProgress(d.unlock, st.customCtx()), () => {
      if (this.api.toggleDecor(d.id)) this.show(3);
    });
    this.page.add(card);
  }

  /** The right-hand control shared by theme/decor cards: an action button or a lock label. */
  private cardAction(card: Phaser.GameObjects.Container, w: number, h: number, unlocked: boolean, state: 'idle' | 'equipped', lockText: string, onClick: () => void) {
    const scene = this.scene;
    const cx = w - 96;
    if (!unlocked) {
      card.add(txt(scene, cx, h / 2, lockText, { size: 18, color: '#8f86b8', wrap: 168 }));
      return;
    }
    if (state === 'equipped') {
      card.add(scene.add.rectangle(cx, h / 2, 168, 64, 0x1b1236).setStrokeStyle(5, 0x5fdc4a));
      card.add(txt(scene, cx, h / 2, '✓ EQUIPPED', { size: 22, color: '#9dff5a' }));
      return;
    }
    card.add(
      new Button(scene, cx, h / 2, {
        w: 176,
        h: 72,
        color: C.green,
        label: 'EQUIP',
        size: 24,
        onClick,
      }),
    );
  }
}
