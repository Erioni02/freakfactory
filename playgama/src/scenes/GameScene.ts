import Phaser from 'phaser';
import { makeBackground } from '../art/lab';
import { PART_ART } from '../art/parts';
import { ensurePart } from '../art/textures';
import { PACKS, PART_BY_ID, PART_VALUE, PARTS, RARITIES, Rarity, SLOTS, Slot, UpgradeId } from '../game/data';
import {
  MILESTONES,
  challengeBonus,
  challengeCoinReward,
  eventReward,
  milestoneGoalReached,
  milestoneReward,
  recipeReward,
  rewardCoins,
  rewardFor,
} from '../game/daily';
import { Creature, creatureRarity, money } from '../game/economy';
import { collectionCount, collectionReward, CollectionMilestone } from '../game/collection';
import { getState } from '../game/session';
import { ULTIMATE_BADGE, ULTIMATE_GOALS, ultimateCoins, ultimateResearch, weeklyBonus, weeklyResearch, weeklyReward } from '../game/weekly';
import { orderReward } from '../game/orders';
import { specimenBadge, specimenFor, specimenResearch, specimenReward } from '../game/specimen';
import { FuseResult, GameState } from '../game/state';
import { Audio } from '../systems/audio';
import { Platform } from '../systems/platform';
import { shareCreatureCard, type ShareMeta } from '../systems/share';
import { txt } from '../ui/theme';
import { panelTex } from '../ui/uitex';
import { Modal } from '../ui/widgets';
import { Belt, BeltPart } from './Belt';
import { FUSION_H, FusionPanel } from './FusionPanel';
import { Fx } from './Fx';
import { Hud } from './Hud';
import { DailyModal, DexModal, GameApi, LabModal, OfflineModal, PodModal, RevealModal, SettingsModal, UpgradesModal, WeeklyModal } from './modals';
import { PODS_H, PODS_W, PodPanel } from './PodPanel';
import { TUT_DONE, Tutorial } from './Tutorial';

type EventKind = 'storm' | 'rush';

let bootedOnce = false;

export class GameScene extends Phaser.Scene implements GameApi {
  state!: GameState;
  fx!: Fx;
  fxTop!: Fx;
  belt!: Belt;
  fusion!: FusionPanel;
  pods!: PodPanel;
  hud!: Hud;
  tutorial!: Tutorial;
  adsAvailable = false;
  private saveT = 0;
  private badgeT = 0;
  private eventKind: EventKind | null = null;
  private eventEnd = 0;
  private nextEvent = 0;
  private stormOverlay?: Phaser.GameObjects.Rectangle;
  private lightningT = 0;
  private hiddenAt = 0;
  private dexSeen = 0;
  private milestoneCelebrated = new Set<string>();
  private bgImage!: Phaser.GameObjects.Image;
  private themeWash?: Phaser.GameObjects.Rectangle;
  private decorLayer?: Phaser.GameObjects.Container;
  private decorTweens: Phaser.Tweens.Tween[] = [];
  private rainbowT = 0;
  private cleanup: (() => void)[] = [];

  constructor() {
    super('Game');
  }

  get sc(): Phaser.Scene {
    return this;
  }

  create() {
    this.state = getState();
    this.adsAvailable = Platform.available;
    // the scene instance is reused on restart (rotation, reset): clear per-run state
    this.saveT = 0;
    this.badgeT = 0;
    this.eventKind = null;
    this.state.stormEnd = 0;
    this.stormOverlay = undefined;
    this.hiddenAt = 0;
    this.decorTweens = [];
    this.rainbowT = 0;
    this.cleanup = [];
    this.bannerQueue = [];
    this.bannerBusy = false;
    // don't fire a "milestone reached" celebration for goals that were already
    // waiting when the session started — only for ones reached while playing
    this.milestoneCelebrated = new Set(this.state.pendingCollectionMilestones().map((m) => m.id));
    const { width, height } = this.scale;
    const portrait = height > width;
    Modal.open = [];
    // roll the daily hub onto today's calendar day before any play happens, so a
    // new day's challenges/spotlights are the ones that get counted
    const newDay = this.state.dailyRollover();
    // weekly contracts, factory customers and the mystery specimen roll over too
    this.state.returnLoopRollover();

    this.bgImage = this.add.image(0, 0, makeBackground(this, width, height)).setOrigin(0).setDepth(0);
    this.fx = new Fx(this, 800);
    this.fxTop = new Fx(this, 3000);

    // ---------- layout ----------
    let beltY: number;
    let fusionPos: [number, number, number];
    let podsPos: [number, number, number];
    if (portrait) {
      beltY = 330;
      fusionPos = [0, 450, 1];
      podsPos = [(width - PODS_W) / 2, 1170, 1];
    } else {
      beltY = 250;
      fusionPos = [26, 354, 1];
      podsPos = [width - PODS_W - 26, 354, 1];
    }
    this.belt = new Belt(this, this.state, this.fx, 0, width, beltY);
    this.fusion = new FusionPanel(this, fusionPos[0], fusionPos[1], this.state).setScale(fusionPos[2]).setDepth(50);
    this.pods = new PodPanel(this, podsPos[0], podsPos[1], this.state).setScale(podsPos[2]).setDepth(50);
    void FUSION_H;
    void PODS_H;
    this.hud = new Hud(
      this,
      this.state,
      {
        upgrades: () => this.openUpgrades(),
        dex: () => this.openDex(),
        dexReady: () => this.dexReady(),
        settings: () => this.openSettings(),
        boost: () => this.boost(),
        daily: () => this.openDaily(),
        dailyReady: () => this.state.dailyReady(),
        weekly: () => this.openWeekly(),
        weeklyReady: () => this.state.weeklyReady(),
        lab: () => this.openLab(),
        labReady: () => this.state.labReady(),
      },
      this.adsAvailable,
    );
    this.tutorial = new Tutorial(this, this.state);
    // factory customization: restyle the room whenever the theme or decorations change
    this.applyTheme();
    this.applyDecor();

    // ---------- wiring ----------
    this.belt.onTap = (bp) => this.grab(bp, false);
    this.belt.onClaw = (bp) => this.grab(bp, true);
    this.belt.canAccept = (slot, def) => this.binRoomFor(slot, def) !== 'none';
    this.fusion.onFuse = () => this.fuse();
    this.pods.onPodTap = (i) => {
      if (this.tutorial.active && this.tutorial.step < 4) return;
      if (!Modal.anyOpen) new PodModal(this, i);
    };
    this.pods.onBuyPod = () => this.buyPod();
    this.pods.onCoin = (x, y, amount) => this.coinPop(x, y, amount);
    const offs = [
      this.state.on('partDiscovered', (id) => this.onNewPart(id as string)),
      this.state.on('money', () => this.pods.refreshLight()),
      this.state.on('custom', () => {
        this.applyTheme();
        this.applyDecor();
      }),
    ];
    this.cleanup.push(...offs);

    // tutorial targets
    this.tutorial.targets[1] = () => {
      const p = this.belt.parts.find((bp) => !bp.claimed && bp.landed && bp.img.x > 260 && bp.img.x < width - 320);
      return p ? new Phaser.Math.Vector2(p.img.x, p.img.y - 40) : null;
    };
    this.tutorial.targets[2] = () => {
      const m = this.fusion.fuseBtn.getWorldTransformMatrix();
      return new Phaser.Math.Vector2(m.tx, m.ty);
    };
    this.tutorial.targets[3] = () => {
      const top = Modal.open[Modal.open.length - 1];
      if (top instanceof RevealModal && top.placeBtn) {
        const m = top.placeBtn.getWorldTransformMatrix();
        return new Phaser.Math.Vector2(m.tx, m.ty);
      }
      return null;
    };
    this.tutorial.targets[4] = () => {
      const m = this.hud.upgradesBtn.getWorldTransformMatrix();
      return new Phaser.Math.Vector2(m.tx, m.ty + 10);
    };
    this.tutorial.onAdvance = (s) => {
      if (s === 1) this.belt.forced = ['head', 'body', 'legs'];
      this.save();
    };
    if (this.tutorial.step === 1 && this.state.d.bins.head.length + this.state.d.bins.body.length + this.state.d.bins.legs.length === 0) {
      this.belt.forced = ['head', 'body', 'legs'];
    }
    this.tutorial.show();

    // ---------- input ----------
    const kb = this.input.keyboard;
    if (kb) {
      kb.addCapture('SPACE');
      kb.on('keydown-SPACE', () => {
        if (!Modal.anyOpen) this.fuse();
      });
      const cycle = (s: Slot) => {
        if (Modal.anyOpen) return;
        const n = this.state.d.bins[s].length;
        if (n > 0) this.fusion.select(s, (this.fusion.sel[s] + 1) % n);
      };
      kb.on('keydown-ONE', () => cycle('head'));
      kb.on('keydown-TWO', () => cycle('body'));
      kb.on('keydown-THREE', () => cycle('legs'));
      kb.on('keydown-U', () => !Modal.anyOpen && this.openUpgrades());
    }

    // ---------- lifecycle ----------
    const onVis = () => {
      if (document.hidden) {
        this.hiddenAt = Date.now();
        Audio.setHidden(true);
        // the player left the tab: tell the platform gameplay is paused
        Platform.gameplayStop();
        this.save();
      } else {
        Audio.setHidden(false);
        // only resume gameplay if nothing (e.g. the settings menu) is pausing it
        if (!Modal.anyOpen) Platform.gameplayStart();
        this.onReturn();
      }
    };
    const onHide = () => this.save();
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('pagehide', onHide);
    window.addEventListener('beforeunload', onHide);
    this.cleanup.push(() => {
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('pagehide', onHide);
      window.removeEventListener('beforeunload', onHide);
    });
    this.events.once('shutdown', () => {
      this.cleanup.forEach((f) => f());
      this.cleanup = [];
      this.belt.clear();
      this.save();
    });

    this.nextEvent = Date.now() + Phaser.Math.Between(150, 220) * 1000;
    this.state.resyncClock();

    // offline earnings + any creature left mid-reveal
    if (!bootedOnce) {
      bootedOnce = true;
      const off = this.state.offlineEarnings(this.state.d.lastSeen);
      if (this.state.d.tutorial >= TUT_DONE && off.seconds >= 60 && off.amount >= 1) {
        new OfflineModal(this, off.amount, off.seconds, off.capped);
      }
    }
    if (this.state.d.pending) {
      const c = this.state.d.pending;
      this.fusion.busy = true;
      this.fusion.refresh();
      this.openReveal({ creature: c, rarity: creatureRarity(c.head, c.body, c.legs), isNew: false, isNewSecret: false, newParts: [], bonus: 0, featuredMutation: false, featuredRecipe: false, newVariant: false });
    }
    this.pods.refresh();
    this.fusion.refresh();
    this.cameras.main.fadeIn(300, 22, 15, 39);
    Platform.gameplayStart();
    this.exposeDebug();
    // if today is a brand new day and there is something to collect, offer the hub
    this.maybeOpenDaily(newDay);
  }

  // ====================================================================== update
  update(time: number, deltaMs: number) {
    const dt = Math.min(0.1, deltaMs / 1000);
    this.state.tick();
    this.belt.update(dt);
    this.fusion.update(time);
    this.pods.update(dt);
    this.tutorial.update(dt);
    const now = Date.now();
    // events
    if (this.eventKind && now >= this.eventEnd) this.endEvent();
    if (!this.eventKind && now >= this.nextEvent && this.tutorial.step >= TUT_DONE && !Modal.anyOpen) this.startEvent();
    if (this.eventKind === 'storm') {
      this.lightningT -= dt;
      if (this.lightningT <= 0) {
        this.lightningT = 1.5 + Math.random() * 2.5;
        this.fx.flash(0xc9a6ff, 0.25, 220);
        if (Math.random() < 0.5) Audio.zap();
      }
      this.stormOverlay?.setAlpha(0.1 + Math.sin(time / 300) * 0.04);
    }
    if (!this.bannerBusy && this.bannerQueue.length) this.pumpBanners();
    const left = this.eventKind ? (this.eventEnd - now) / 1000 : 0;
    this.hud.update(dt, left, this.eventKind === 'storm' ? 'STORM' : 'RUSH');
    // rainbow theme: slowly rotate the additive wash through the spectrum
    if (this.themeWash && this.state.theme().rainbow) {
      this.rainbowT = (this.rainbowT + dt * 0.06) % 1;
      this.themeWash.setFillStyle(Phaser.Display.Color.HSVToRGB(this.rainbowT, 0.85, 1).color, 0.18);
    }
    // badges + autosave
    this.badgeT -= dt;
    if (this.badgeT <= 0) {
      this.badgeT = 0.5;
      this.hud.badge.setVisible(this.canAffordSomething());
      this.checkCollectionMilestones();
    }
    this.saveT += dt;
    if (this.saveT > 8) {
      this.saveT = 0;
      if (this.state.isDirty) this.save();
    }
  }

  private canAffordSomething(): boolean {
    const st = this.state;
    if (st.d.tutorial < 4) return false;
    const m = st.d.money;
    for (const id of Object.keys(st.u) as UpgradeId[]) if (st.upgradeCost(id) <= m) return true;
    const p = st.nextPack();
    return !!p && p.cost <= m;
  }

  save() {
    this.state.save();
  }

  // ====================================================================== grabbing parts
  /** 'free' = space available, 'replace' = will swap out a worse part, 'none' = no room */
  private binRoomFor(slot: Slot, def: { rarity: number }, shiny = false): 'free' | 'replace' | 'none' {
    const bin = this.state.d.bins[slot];
    const n = bin.length + this.belt.inflight[slot];
    if (n < this.state.binCap()) return 'free';
    if (this.belt.inflight[slot] > 0) return 'none';
    const worst = this.worstIndex(slot);
    if (worst < 0) return 'none';
    const w = bin[worst];
    const wr = PART_BY_ID[w.id].rarity + (w.shiny ? 0.5 : 0);
    return def.rarity + (shiny ? 0.5 : 0) > wr ? 'replace' : 'none';
  }

  private worstIndex(slot: Slot): number {
    const bin = this.state.d.bins[slot];
    let worst = -1;
    let wr = Infinity;
    bin.forEach((b, i) => {
      if (i === this.fusion.sel[slot] && bin.length > 1) return;
      const r = PART_BY_ID[b.id].rarity + (b.shiny ? 0.5 : 0);
      if (r < wr) {
        wr = r;
        worst = i;
      }
    });
    return worst;
  }

  grab(bp: BeltPart, fromClaw: boolean) {
    if (bp.claimed && !fromClaw) return;
    const slot = bp.def.slot;
    const room = this.binRoomFor(slot, bp.def, bp.shiny);
    if (room === 'none') {
      Audio.error();
      this.fx.floatText(bp.img.x, bp.img.y - 120, `${slot.toUpperCase()} BIN FULL!`, '#ff8a8a', 30, 60);
      this.tweens.add({ targets: bp.img, angle: { from: -12, to: 0 }, duration: 300, ease: 'Elastic.easeOut' });
      if (fromClaw) {
        bp.claimed = false;
        this.tweens.add({ targets: bp.img, y: this.belt.y, duration: 250, ease: 'Bounce.easeOut' });
      }
      return;
    }
    if (room === 'replace') {
      const wi = this.worstIndex(slot);
      const old = this.state.binRemove(slot, wi);
      if (old) {
        const pos = this.fusion.cellWorld(slot, wi);
        const v = Math.max(1, Math.round(PART_VALUE[PART_BY_ID[old.id].rarity] * 0.5));
        this.state.addMoney(v);
        this.fx.puff(pos.x, pos.y, 4);
        this.fx.floatText(pos.x, pos.y - 30, `swapped +$${v}`, '#c9c2ea', 22, 50);
        if (this.fusion.sel[slot] > wi) this.fusion.sel[slot]--;
        else if (this.fusion.sel[slot] === wi) this.fusion.sel[slot] = -1;
        this.fusion.refresh();
      }
    }
    this.belt.take(bp);
    this.belt.inflight[slot]++;
    const idx = this.state.d.bins[slot].length + this.belt.inflight[slot] - 1;
    const target = this.fusion.cellWorld(slot, idx);
    const start = new Phaser.Math.Vector2(bp.img.x, bp.img.y - 40);
    const art = PART_ART[bp.def.id];
    const endScale = Math.min(84 / art.w, 84 / art.h) * this.fusion.scale;
    const ctrl = new Phaser.Math.Vector2((start.x + target.x) / 2, Math.min(start.y, target.y) - 160);
    const curve = new Phaser.Curves.QuadraticBezier(start, ctrl, target);
    bp.img.setOrigin(0.5).setDepth(600);
    Audio.grab();
    this.fx.burst(start.x, start.y, RARITIES[bp.def.rarity].color, 10);
    const s0 = bp.img.scale;
    this.tweens.addCounter({
      from: 0,
      to: 1,
      duration: 460,
      ease: 'Sine.easeInOut',
      onUpdate: (tw) => {
        const t = tw.getValue() ?? 0;
        const p = curve.getPoint(t);
        bp.img.setPosition(p.x, p.y);
        bp.img.setScale(Phaser.Math.Linear(s0 * 1.15, endScale, t));
        bp.img.rotation = Math.sin(t * Math.PI) * 0.4;
      },
      onComplete: () => {
        bp.img.destroy();
        this.belt.inflight[slot]--;
        this.state.binAdd(slot, { id: bp.def.id, shiny: bp.shiny });
        this.fusion.refresh();
        Audio.land();
        this.fx.ring(target.x, target.y, RARITIES[bp.def.rarity].color, 0.5);
        if (bp.shiny) this.fx.burst(target.x, target.y, 0xfff3a0, 12);
        this.tutorial.on('bins');
      },
    });
  }

  private onNewPart(id: string) {
    const p = PART_BY_ID[id];
    if (this.tutorial.active || this.state.d.parts.length <= 4) return; // early parts are not news
    this.banner(`NEW PART: ${p.name.toUpperCase()}`, RARITIES[p.rarity].css, ensurePart(this, id));
    Audio.discover();
  }

  // ====================================================================== fusing
  fuse() {
    const st = this.state;
    if (this.fusion.busy || Modal.anyOpen) return;
    if (!st.canFuse(this.fusion.sel)) {
      Audio.error();
      this.fusion.fuseBtn.shake();
      const missing = SLOTS.filter((s) => st.d.bins[s].length === 0);
      const c = this.fusion.chamberWorld();
      this.fx.floatText(c.x, c.y, missing.length ? `Need ${missing.join(' + ').toUpperCase()}` : 'Pick parts!', '#ff8a8a', 30, 60);
      return;
    }
    // capture flying icons before the bins change
    const ghosts = SLOTS.map((s) => {
      const i = this.fusion.sel[s];
      const cell = this.fusion.cells[s][i];
      const m = cell.icon.getWorldTransformMatrix();
      return this.add.image(m.tx, m.ty, cell.icon.texture.key).setScale(cell.icon.scale * this.fusion.scale).setDepth(610);
    });
    const res = st.fuse(this.fusion.sel);
    if (!res) {
      ghosts.forEach((g) => g.destroy());
      return;
    }
    this.save();
    this.fusion.busy = true;
    this.fusion.clearPreview();
    this.fusion.sel = { head: -1, body: -1, legs: -1 };
    this.fusion.refresh();
    this.tutorial.on('fuse');
    if (this.tutorial.active) this.tutorial.hideFor(1900);
    Platform.gameplayStart();

    const center = this.fusion.chamberWorld();
    const scale = this.fusion.scale;
    ghosts.forEach((g, i) => {
      this.tweens.add({
        targets: g,
        x: center.x,
        y: center.y - 40 * scale,
        scale: g.scale * 0.6,
        angle: 360,
        duration: 340,
        delay: i * 60,
        ease: 'Back.easeIn',
        onComplete: () => {
          this.fx.splat(center.x, center.y, 0x9dff5a, 6);
          g.destroy();
        },
      });
    });
    Audio.whoosh();
    const chargeMs = 1350;
    this.time.delayedCall(320, () => Audio.fuseCharge(chargeMs / 1000));
    // liquid + bubbles + zaps
    const liquid = this.fusion.liquid;
    liquid.setFillStyle(0x7be04a, 0.5);
    this.tweens.add({ targets: liquid, height: 380, duration: chargeMs * 0.7, delay: 300, ease: 'Sine.easeOut' });
    const zapper = this.time.addEvent({
      delay: 120,
      repeat: Math.floor(chargeMs / 120),
      startAt: 0,
      callback: () => {
        this.fx.bubble(center.x + (Math.random() - 0.5) * 180 * scale, center.y + 160 * scale, 2);
        if (Math.random() < 0.6) this.lightning(center.x, center.y, scale);
      },
    });
    // rarity roulette on the chamber glow
    const glow = this.fusion.chamberGlow;
    const finalR = res.rarity;
    const steps = Math.min(finalR, 5) + 1 + (finalR === Rarity.Secret ? 1 : 0);
    for (let k = 0; k < steps; k++) {
      const r = Math.min(k, finalR);
      this.time.delayedCall(350 + (k * (chargeMs - 200)) / steps, () => {
        glow.setTint(r === Rarity.Secret ? 0xfff3a0 : RARITIES[r].color).setAlpha(0.6);
        liquid.setFillStyle(r === Rarity.Secret ? 0xfff3a0 : RARITIES[r].color, 0.5);
        Audio.tick(k);
      });
    }
    this.tweens.add({ targets: this.fusion, x: this.fusion.x + 3, yoyo: true, repeat: 14, duration: 45, delay: 400 });
    this.time.delayedCall(chargeMs + 320, () => {
      zapper.remove();
      const col = finalR === Rarity.Secret ? 0xfff3a0 : RARITIES[finalR].color;
      this.fx.flash(col, 0.75, 450);
      this.cameras.main.shake(250 + finalR * 60, 0.004 + finalR * 0.002);
      Audio.boom();
      this.fx.burst(center.x, center.y, col, 30);
      this.fx.puff(center.x, center.y, 8, 0xd8ffe0);
      this.tweens.add({ targets: liquid, height: 0, duration: 400 });
      glow.setTint(0x7be04a);
      this.time.delayedCall(220, () => this.openReveal(res));
    });
  }

  private lightning(cx: number, cy: number, scale: number) {
    const g = this.add.graphics().setDepth(620).setBlendMode(Phaser.BlendModes.ADD);
    const x0 = cx + (Math.random() - 0.5) * 200 * scale;
    const y0 = cy - 190 * scale;
    let x = x0;
    let y = y0;
    g.lineStyle(6, 0xb8ffff, 0.9);
    g.beginPath();
    g.moveTo(x, y);
    for (let i = 0; i < 6; i++) {
      x += (Math.random() - 0.5) * 60 * scale;
      y += 55 * scale;
      g.lineTo(x, y);
    }
    g.strokePath();
    g.lineStyle(2, 0xffffff, 1);
    g.strokePath();
    Audio.zap();
    this.tweens.add({ targets: g, alpha: 0, duration: 160, onComplete: () => g.destroy() });
  }

  private openReveal(res: FuseResult) {
    Audio.reveal(res.rarity);
    if (res.creature.mut) this.time.delayedCall(400, () => Audio.mutation());
    if (res.isNewSecret) {
      this.time.delayedCall(500, () => Audio.fanfare());
      Platform.happytime();
    } else if (res.isNew) this.time.delayedCall(300, () => Audio.discover());
    new RevealModal(this, res);
    this.tutorial.on('reveal');
  }

  private finishFuse() {
    this.fusion.busy = false;
    this.fusion.refresh();
  }

  placePending(index: number) {
    const c = this.state.d.pending;
    if (!c) return;
    const { soldFor } = this.state.placePending(index);
    this.save();
    this.pods.refresh();
    this.pods.pop(index);
    const w = this.pods.podWorld(index);
    const r = creatureRarity(c.head, c.body, c.legs);
    this.fx.burst(w.x, w.y - 80, r === Rarity.Secret ? 0xfff3a0 : RARITIES[r].color, 22);
    this.fx.ring(w.x, w.y - 80, 0xffffff, 0.8);
    Audio.buy();
    if (soldFor > 0) this.fx.floatText(w.x, w.y - 170, `old freak sold +${money(soldFor)}`, '#ffd84a', 26, 70);
    this.finishFuse();
    this.tutorial.on('placed');
    this.checkPodsFullTip();
  }

  sellPending() {
    const v = this.state.sellPending();
    this.save();
    const c = this.hud.coinWorld();
    this.fx.floatText(c.x + 140, c.y + 70, `+${money(v)}`, '#ffd84a', 40, 60);
    this.flyCoins(this.scale.width / 2, this.scale.height / 2, 6);
    Audio.sell();
    this.finishFuse();
    this.tutorial.on('sold');
  }

  sellPod(i: number) {
    const w = this.pods.podWorld(i);
    const v = this.state.sellPod(i);
    this.save();
    this.pods.refresh();
    this.fx.puff(w.x, w.y - 60, 6);
    this.fx.floatText(w.x, w.y - 120, `+${money(v)}`, '#ffd84a', 36, 70);
    this.flyCoins(w.x, w.y - 80, 5);
    Audio.sell();
  }

  private checkPodsFullTip() {
    if (this.state.freePod() < 0 && this.state.d.podCount < 12 && !this.registry.get('podTip')) {
      this.registry.set('podTip', true);
      this.time.delayedCall(600, () => this.banner('PODS FULL! BUY MORE PODS', '#ffd84a', 'icon:pod'));
    }
  }

  // ====================================================================== money fx
  private coinPop(x: number, y: number, amount: number) {
    this.fx.floatText(x, y, `+${money(amount)}`, '#ffd84a', 26, 50, 700);
    if (Math.random() < 0.5) this.flyCoins(x, y, 1);
  }

  private flyCoins(x: number, y: number, n: number) {
    const t = this.hud.coinWorld();
    for (let i = 0; i < n; i++) {
      const c = this.add.image(x + (Math.random() - 0.5) * 40, y, 'ui:coin').setScale(0.5).setDepth(780);
      this.tweens.add({
        targets: c,
        x: t.x,
        y: t.y,
        scale: 0.35,
        duration: 600 + i * 60,
        delay: i * 50,
        ease: 'Cubic.easeIn',
        onComplete: () => {
          c.destroy();
          this.hud.bumpCoin();
          Audio.coin();
        },
      });
    }
  }

  // ====================================================================== shop actions
  buyUpgrade(id: UpgradeId): boolean {
    if (!this.state.buyUpgrade(id)) {
      Audio.error();
      return false;
    }
    Audio.buy();
    if (id === 'claw') this.belt.refreshClaw();
    if (id === 'bins') this.fusion.refresh();
    this.pods.refresh();
    this.save();
    return true;
  }

  buyPack(): boolean {
    const pk = this.state.nextPack();
    if (!pk || !this.state.buyPack()) {
      Audio.error();
      return false;
    }
    Audio.fanfare();
    this.fxTop.confettiAt(this.scale.width / 2, this.scale.height / 2, 80);
    this.banner(`UNLOCKED: ${pk.name.toUpperCase()}!`, '#9dff5a', 'icon:flask');
    // a little welcome parade of the new parts
    const fresh = PARTS.filter((p) => p.pack === pk.id);
    fresh.slice(0, 3).forEach((p, i) => this.time.delayedCall(800 + i * 500, () => this.belt.spawn(p.slot, p)));
    this.save();
    return true;
  }

  private buyPod() {
    if (!this.state.buyPod()) {
      Audio.error();
      return;
    }
    Audio.buy();
    const i = this.state.d.podCount - 1;
    this.pods.refresh();
    const w = this.pods.podWorld(i);
    this.fx.burst(w.x, w.y - 80, 0x7fe8ff, 20);
    this.save();
  }

  private boost() {
    if (!this.adsAvailable) return;
    const left = (this.state.d.boostEnd - Date.now()) / 1000;
    if (left > 25 * 60) {
      this.banner('BOOST IS MAXED (30 MIN)', '#ff9fe0', 'icon:tv');
      return;
    }
    this.watchAd().then((ok) => {
      if (!ok) {
        this.banner('NO AD AVAILABLE RIGHT NOW', '#c9c2ea', 'icon:tv');
        return;
      }
      this.state.addBoost(5 * 60);
      this.save();
      this.pods.refresh();
      Audio.fanfare();
      this.banner('2x CASH FOR 5 MINUTES!', '#ff9fe0', 'icon:tv');
    });
  }

  async watchAd(): Promise<boolean> {
    return Platform.requestRewardedAd();
  }

  collectOffline(amount: number, doubled: boolean) {
    const v = amount * (doubled ? 2 : 1);
    this.state.addMoney(v);
    this.save();
    this.flyCoins(this.scale.width / 2, this.scale.height / 2, 10);
    Audio.cash();
  }

  setMusic(on: boolean) {
    this.state.d.music = on;
    Audio.setMusic(on);
    this.save();
  }

  setSfx(on: boolean) {
    this.state.d.sfx = on;
    Audio.setSfx(on);
    this.save();
  }

  resetGame() {
    this.state.reset();
    this.registry.set('podTip', false);
    Audio.setMusic(this.state.d.music);
    Audio.setSfx(this.state.d.sfx);
    this.scene.restart();
  }

  // ====================================================================== menus
  private openUpgrades() {
    if (Modal.anyOpen) return;
    this.tutorial.on('upgrades');
    new UpgradesModal(this, this.state.d.packs < PACKS.length && this.state.nextPack()!.cost <= this.state.d.money && !this.anyUpgradeAffordable() ? 1 : 0);
  }

  private anyUpgradeAffordable() {
    return (Object.keys(this.state.u) as UpgradeId[]).some((id) => this.state.upgradeCost(id) <= this.state.d.money);
  }

  private openDex() {
    if (Modal.anyOpen) return;
    this.dexSeen = this.state.d.parts.length + this.state.d.secrets.length * 100 + collectionCount(this.state.d) * 1000;
    new DexModal(this);
  }

  /** Is there something new (or an unclaimed reward) behind the FREAKDEX button? */
  private dexReady(): boolean {
    const d = this.state.d;
    if (this.state.pendingCollectionMilestones().length > 0) return true;
    const dexScore = d.parts.length + d.secrets.length * 100 + collectionCount(d) * 1000;
    return dexScore > this.dexSeen && this.dexSeen > 0;
  }

  /** Celebrate each FREAKDEX milestone the moment it becomes claimable. */
  private checkCollectionMilestones() {
    for (const m of this.state.pendingCollectionMilestones()) {
      if (this.milestoneCelebrated.has(m.id)) continue;
      this.milestoneCelebrated.add(m.id);
      this.celebrateMilestone(m);
    }
  }

  private celebrateMilestone(m: CollectionMilestone) {
    Audio.fanfare();
    Platform.happytime();
    const cx = this.scale.width / 2;
    const cy = this.scale.height * 0.42;
    this.fxTop.confettiAt(cx, cy, 64);
    this.fxTop.ring(cx, cy, 0xffd84a, 2.4);
    this.fxTop.ring(cx, cy, 0x9dff5a, 1.4);
    this.fxTop.flash(0xffd84a, 0.34, 340);
    this.cameras.main.shake(260, 0.004);
    const short = m.label.length > 34 ? `${m.label.slice(0, 33)}...` : m.label;
    this.banner(`FREAKDEX MILESTONE! ${short}`, '#ffd84a', 'icon:book');
  }

  private openSettings() {
    if (Modal.anyOpen) return;
    Platform.gameplayStop();
    new SettingsModal(this, () => Platform.gameplayStart());
  }

  // ====================================================================== daily hub
  private openDaily() {
    if (Modal.anyOpen) return;
    new DailyModal(this);
  }

  /** On a genuinely new day, offer the daily hub once (never interrupts another modal). */
  private maybeOpenDaily(newDay: boolean) {
    if (!newDay) return;
    this.time.delayedCall(700, () => {
      if (!Modal.anyOpen && this.state.dailyReady()) this.openDaily();
    });
  }

  /** Shared coin payout feedback for every daily claim. */
  private payout(amount: number) {
    this.state.addMoney(amount);
    this.save();
    Audio.coin();
    const cx = this.scale.width / 2;
    const cy = this.scale.height / 2;
    this.fxTop.floatText(cx, cy, `+${money(amount)}`, '#ffd84a', 52, 90);
    this.flyCoins(cx, cy, 6);
  }

  dailyClaimReward() {
    const day = this.state.claimDailyReward();
    if (!day) return;
    this.grantReward(day);
    this.save();
    Audio.fanfare();
  }

  /** Hand over whatever cycle-day `day` promises (coins / boost / parts / the mega reward). */
  private grantReward(day: number) {
    const st = this.state;
    const r = rewardFor(day);
    if (r.kind === 'coins' || r.kind === 'grand') this.payout(rewardCoins(day, st.incomePerSec()));
    if (r.kind === 'boost' || r.kind === 'grand') {
      st.addBoost(5 * 60);
      this.banner('2x CASH FOR 5 MINUTES!', '#ff9fe0', 'icon:tv');
    }
    if (r.kind === 'parts' || r.kind === 'grand') {
      const ids = new Set(PACKS.slice(0, st.d.packs).map((p) => p.id));
      const pool = PARTS.filter((p) => ids.has(p.pack));
      const n = r.kind === 'grand' ? 3 : 2;
      for (let i = 0; i < n; i++) {
        const p = pool[Math.floor(Math.random() * pool.length)];
        if (p) this.time.delayedCall(500 + i * 320, () => this.belt.spawn(p.slot, p));
      }
    }
    this.pods.refresh();
  }

  dailyClaimChallenge(i: number) {
    const st = this.state;
    const c = st.challengeDef(i);
    const d = st.d.daily;
    if (!c || d.cClaimed[i] || d.cProg[i] < c.target) return;
    d.cClaimed[i] = true;
    st.markDirty();
    this.payout(challengeCoinReward(st.today(), i, st.incomePerSec()));
  }

  dailyClaimBonus() {
    const st = this.state;
    const d = st.d.daily;
    if (!d.cClaimed.every(Boolean) || d.cBonus) return;
    d.cBonus = true;
    st.markDirty();
    st.addBoost(3 * 60);
    this.fxTop.confettiAt(this.scale.width / 2, this.scale.height / 2, 60);
    Audio.fanfare();
    this.payout(challengeBonus(st.incomePerSec()));
  }

  dailyClaimEvent() {
    const st = this.state;
    const d = st.d.daily;
    if (!d.eDone || d.eClaimed) return;
    d.eClaimed = true;
    st.markDirty();
    this.payout(eventReward(st.incomePerSec()));
  }

  dailyClaimRecipe() {
    const st = this.state;
    const d = st.d.daily;
    if (!d.rDone || d.rClaimed) return;
    d.rClaimed = true;
    st.markDirty();
    this.payout(recipeReward(st.incomePerSec()));
  }

  dailyClaimMilestone(id: string) {
    const st = this.state;
    const d = st.d.daily;
    const m = MILESTONES.find((x) => x.id === id);
    if (!m || d.milestones.includes(id)) return;
    if (!milestoneGoalReached(m, st.collectionSummary())) return;
    d.milestones.push(id);
    st.markDirty();
    this.payout(milestoneReward(m, st.incomePerSec()));
  }

  claimCollectionMilestone(id: string) {
    const st = this.state;
    const m = st.claimCollectionMilestone(id);
    if (!m) return;
    Audio.fanfare();
    this.fxTop.confettiAt(this.scale.width / 2, this.scale.height / 2, 50);
    this.payout(collectionReward(m, st.incomePerSec()));
  }

  shareCreature(c: Creature, meta?: ShareMeta) {
    void shareCreatureCard(this, c, meta).then((ok) => {
      if (ok) this.banner('CREATURE CARD SHARED!', '#7fe8ff', 'icon:share');
    });
  }

  // ====================================================================== weekly hub
  private openWeekly() {
    if (Modal.anyOpen) return;
    new WeeklyModal(this);
  }

  weeklyClaimContract(i: number) {
    const st = this.state;
    const w = st.d.weekly;
    const c = st.weeklyContracts()[i];
    if (!c || w.claimed[i] || w.prog[i] < c.target) return;
    w.claimed[i] = true;
    st.markDirty();
    st.addResearch(weeklyResearch(c.tier));
    Audio.fanfare();
    this.payout(weeklyReward(c.tier, st.incomePerSec()));
  }

  weeklyClaimBonus() {
    const st = this.state;
    const w = st.d.weekly;
    if (!w.claimed.every(Boolean) || w.bonusClaimed) return;
    w.bonusClaimed = true;
    st.markDirty();
    this.fxTop.confettiAt(this.scale.width / 2, this.scale.height / 2, 60);
    Audio.fanfare();
    this.payout(weeklyBonus(st.incomePerSec()));
  }

  weeklyClaimUltimate() {
    const st = this.state;
    const w = st.d.weekly;
    const done = w.ultProg.every((v, i) => v >= ULTIMATE_GOALS[i].target);
    if (!done || w.ultClaimed) return;
    w.ultClaimed = true;
    w.ultDone++;
    if (!w.badges.includes(ULTIMATE_BADGE)) w.badges.push(ULTIMATE_BADGE);
    st.markDirty();
    st.addResearch(ultimateResearch());
    this.fxTop.confettiAt(this.scale.width / 2, this.scale.height / 2, 80);
    Audio.fanfare();
    this.payout(ultimateCoins(st.incomePerSec()));
  }

  weeklyClaimOrder(i: number) {
    const st = this.state;
    const o = st.d.orders;
    const def = o.list[i];
    if (!def || !o.done[i] || o.claimed[i]) return;
    o.claimed[i] = true;
    o.served++;
    st.markDirty();
    st.addResearch(def.research);
    if (def.part) {
      const p = PART_BY_ID[def.part];
      if (p) this.belt.spawn(p.slot, p);
    }
    this.pods.refresh();
    this.payout(orderReward(def.tier, st.incomePerSec()));
  }

  weeklyClaimSpecimen() {
    const st = this.state;
    const s = st.d.specimen;
    if (!s.solved || s.claimed) return;
    s.claimed = true;
    const badge = specimenBadge(specimenFor(st.week()).family);
    if (!s.badges.includes(badge)) s.badges.push(badge);
    st.markDirty();
    st.addResearch(specimenResearch());
    this.fxTop.confettiAt(this.scale.width / 2, this.scale.height / 2, 60);
    Audio.fanfare();
    this.payout(specimenReward(st.incomePerSec()));
  }

  // ====================================================================== research lab + customization
  private openLab() {
    if (Modal.anyOpen) return;
    new LabModal(this);
  }

  /** Start a research project; spends research points and restyles the room if it unlocks a theme. */
  buyResearch(id: string): boolean {
    if (!this.state.buyResearch(id)) {
      Audio.error();
      return false;
    }
    Audio.fanfare();
    this.fxTop.confettiAt(this.scale.width / 2, this.scale.height / 2, 40);
    this.save();
    return true;
  }

  equipTheme(id: string): boolean {
    if (!this.state.equipTheme(id)) return false;
    Audio.click();
    this.save();
    return true;
  }

  toggleDecor(id: string): boolean {
    if (!this.state.toggleDecor(id)) return false;
    Audio.click();
    this.save();
    return true;
  }

  /** Recolour the room to match the equipped theme (tint + an additive wash over the panels). */
  private applyTheme() {
    const t = this.state.theme();
    this.bgImage.setTint(t.tint);
    this.themeWash?.destroy();
    this.themeWash = undefined;
    this.rainbowT = 0;
    if (t.overlayAlpha > 0) {
      const { width, height } = this.scale;
      this.themeWash = this.add.rectangle(0, 0, width, height, t.overlay, t.overlayAlpha).setOrigin(0).setDepth(300).setBlendMode(Phaser.BlendModes.ADD);
    }
  }

  /** Draw the equipped decorations as small room props (behind the HUD, over the machines). */
  private applyDecor() {
    this.decorTweens.forEach((tw) => tw.remove());
    this.decorTweens = [];
    this.decorLayer?.destroy();
    this.decorLayer = undefined;
    const equipped = this.state.d.custom.decor;
    if (!equipped.length) return;
    const { width } = this.scale;
    const portrait = this.scale.height > width;
    // prop anchors: phones tuck them into the free side channels beside the pods,
    // desktop uses the free wall column left of the money panel
    const spots: Record<string, [number, number]> = portrait
      ? { beacon: [40, 1210], shelf: [40, 1430], vats: [1040, 1430], trophy: [1040, 1210] }
      : { beacon: [118, 116], shelf: [72, 200], vats: [168, 300], trophy: [96, 300] };
    const layer = this.add.container(0, 0).setDepth(305);
    this.decorLayer = layer;
    for (const id of equipped) {
      const p = spots[id];
      if (p) layer.add(this.buildDecor(id, p[0], p[1]));
    }
    if (!layer.list.length) {
      layer.destroy();
      this.decorLayer = undefined;
    }
  }

  private buildDecor(id: string, x: number, y: number): Phaser.GameObjects.Container {
    const c = this.add.container(x, y);
    if (id === 'beacon') {
      c.add(this.add.circle(0, 0, 16, 0xff4a5a).setStrokeStyle(4, 0x2a1838));
      c.add(this.add.circle(-4, -4, 5, 0xffd0d5));
      const cone = this.add.graphics().setBlendMode(Phaser.BlendModes.ADD);
      cone.fillStyle(0xff6a7a, 0.4);
      cone.fillTriangle(0, 0, -46, 54, 46, 54);
      c.add(cone);
      this.decorTweens.push(this.tweens.add({ targets: cone, angle: 360, duration: 4200, repeat: -1 }));
    } else if (id === 'shelf') {
      c.add(this.add.rectangle(0, 0, 62, 9, 0x8d84b8).setStrokeStyle(3, 0x2a1838));
      c.add(this.add.circle(-15, -14, 10, 0x7be04a).setStrokeStyle(3, 0x2a1838));
      c.add(this.add.circle(15, -14, 10, 0xff5fa2).setStrokeStyle(3, 0x2a1838));
    } else if (id === 'vats') {
      for (const dx of [-15, 15]) {
        c.add(this.add.rectangle(dx, 0, 24, 50, 0x2fb6c8, 0.45).setStrokeStyle(3, 0x2a1838));
        c.add(this.add.rectangle(dx, 14, 18, 20, 0x7be04a, 0.85));
      }
      const bubble = this.add.circle(15, 2, 4, 0xdfffff, 0.85);
      c.add(bubble);
      this.decorTweens.push(this.tweens.add({ targets: bubble, y: -18, alpha: 0, duration: 1500, repeat: -1 }));
    } else if (id === 'trophy') {
      c.add(this.add.image(0, 2, 'icon:trophy').setScale(0.62));
    }
    return c;
  }

  // ====================================================================== events
  private startEvent() {
    const kind: EventKind = Math.random() < 0.6 ? 'storm' : 'rush';
    this.eventKind = kind;
    const now = Date.now();
    if (kind === 'storm') {
      this.eventEnd = now + 30_000;
      this.state.stormEnd = this.eventEnd;
      this.stormOverlay = this.add.rectangle(0, 0, this.scale.width, this.scale.height, 0x7b4dff, 0.12).setOrigin(0).setDepth(45).setBlendMode(Phaser.BlendModes.ADD);
      Audio.thunder();
      this.fx.flash(0xd0b0ff, 0.6, 500);
      this.banner('MUTATION STORM! 3x MUTATIONS', '#d0b0ff', 'icon:storm');
    } else {
      this.eventEnd = now + 20_000;
      this.belt.speedMult = 1.6;
      this.belt.spawnMult = 2.4;
      Audio.fanfare();
      this.banner('PART RUSH! GRAB EVERYTHING!', '#9dff5a', 'icon:belt');
    }
  }

  private endEvent() {
    this.eventKind = null;
    this.state.stormEnd = 0;
    this.belt.speedMult = 1;
    this.belt.spawnMult = 1;
    this.stormOverlay?.destroy();
    this.stormOverlay = undefined;
    this.nextEvent = Date.now() + Phaser.Math.Between(180, 300) * 1000;
  }

  // ====================================================================== misc
  private bannerQueue: [string, string, string | undefined][] = [];
  private bannerBusy = false;

  /** Announcements show one at a time and wait while a reveal is on screen. */
  banner(text: string, color: string, icon?: string) {
    if (this.bannerQueue.some((b) => b[0] === text)) return;
    this.bannerQueue.push([text, color, icon]);
    this.pumpBanners();
  }

  private pumpBanners() {
    if (this.bannerBusy || !this.bannerQueue.length) return;
    if (Modal.open.some((m) => m instanceof RevealModal) || this.fusion.busy) return;
    const [text, color, icon] = this.bannerQueue.shift()!;
    this.bannerBusy = true;
    this.showBanner(text, color, icon);
  }

  private showBanner(text: string, color: string, icon?: string) {
    const { width } = this.scale;
    // The announcement must never sit on the conveyor: on wide screens it hangs in
    // the free strip between the top bar and the belt, on phones (where the top bar
    // already fills that strip) it drops just below the belt instead.
    const y = this.scale.height > width ? this.belt.y + 82 + 62 : this.belt.y - 14 - 62;
    const c = this.add.container(width / 2, y).setDepth(2500);
    const w = Math.min(width - 60, text.length * 26 + 220);
    c.add(this.add.image(0, 0, panelTex(this, w, 100, 'glass')));
    const t = txt(this, icon ? 40 : 0, 0, text, { size: 38, font: 'title', color });
    c.add(t);
    if (icon) {
      const im = this.add.image(-t.width / 2 - 20, 0, icon);
      im.setScale(Math.min(70 / im.width, 70 / im.height));
      c.add(im);
    }
    c.setScale(0.4).setAlpha(0);
    this.tweens.chain({
      targets: c,
      tweens: [
        { scale: 1, alpha: 1, duration: 300, ease: 'Back.easeOut' },
        { scale: 1, duration: 1600 },
        {
          alpha: 0,
          y: y - 40,
          duration: 300,
          onComplete: () => {
            c.destroy();
            this.bannerBusy = false;
            this.pumpBanners();
          },
        },
      ],
    });
  }

  private onReturn() {
    if (!this.hiddenAt) return;
    const away = Date.now() - this.hiddenAt;
    const since = this.hiddenAt;
    this.hiddenAt = 0;
    this.state.resyncClock();
    this.maybeOpenDaily(this.state.dailyRollover());
    this.state.returnLoopRollover();
    if (away < 1000) return;
    if (away < 90_000) {
      // short break: pay out normally
      this.state.addMoney(this.state.incomePerSec() * (away / 1000));
      return;
    }
    const off = this.state.offlineEarnings(since);
    if (off.amount >= 1 && !Modal.anyOpen && this.tutorial.step >= TUT_DONE) new OfflineModal(this, off.amount, off.seconds, off.capped);
    else this.state.addMoney(off.amount);
  }

  private exposeDebug() {
    if (!import.meta.env.DEV) return;
    const w = window as unknown as Record<string, unknown>;
    w.__ff = {
      scene: this,
      state: this.state,
      money: (n: number) => this.state.addMoney(n),
      fill: (ids?: string[]) => {
        const pick = ids ?? ['h_blob', 'b_jelly', 'l_tentacle'];
        for (const id of pick) this.state.binAdd(PART_BY_ID[id].slot, { id, shiny: false });
        this.fusion.refresh();
      },
      fuse: () => this.fuse(),
      step: (n: number) => {
        this.state.d.tutorial = n;
        this.tutorial.show();
      },
      spawn: (id: string, shiny = false) => this.belt.spawn(PART_BY_ID[id].slot, PART_BY_ID[id], shiny),
      event: () => {
        this.nextEvent = 0;
      },
      packs: (n: number) => {
        this.state.d.packs = n;
      },
    };
  }
}
