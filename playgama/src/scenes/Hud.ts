import Phaser from 'phaser';
import { collectionCount } from '../game/collection';
import { fmtDuration, money } from '../game/economy';
import { GameState } from '../game/state';
import { C, txt } from '../ui/theme';
import { panelTex } from '../ui/uitex';
import { Button, cssTarget } from '../ui/widgets';
import { TUT_DONE } from './Tutorial';
import type { GameScene } from './GameScene';

export interface HudHandlers {
  upgrades: () => void;
  dex: () => void;
  dexReady: () => boolean;
  settings: () => void;
  boost: () => void;
  daily: () => void;
  dailyReady: () => boolean;
  weekly: () => void;
  weeklyReady: () => boolean;
  lab: () => void;
  labReady: () => boolean;
}

/** Top bar: money, income, boost, event timer and the menu buttons. */
export class Hud extends Phaser.GameObjects.Container {
  gs: GameState;
  moneyText: Phaser.GameObjects.Text;
  incomeText: Phaser.GameObjects.Text;
  coin: Phaser.GameObjects.Image;
  upgradesBtn: Button;
  dexBtn: Button;
  settingsBtn: Button;
  dailyBtn: Button;
  weeklyBtn!: Button;
  labBtn!: Button;
  boostBtn?: Button;
  badge: Phaser.GameObjects.Container;
  dexBadge: Phaser.GameObjects.Container;
  dailyBadge: Phaser.GameObjects.Container;
  weeklyBadge!: Phaser.GameObjects.Container;
  labBadge!: Phaser.GameObjects.Container;
  eventPill: Phaser.GameObjects.Container;
  private eventIcon: Phaser.GameObjects.Image;
  eventText: Phaser.GameObjects.Text;
  private handlers: HudHandlers;
  shownMoney = 0;
  private lastStr = '';
  private lastInc = '';
  private portrait = false;
  private unlockedMask = 0;
  private unlockFinger: { btn: Button; graphic: Phaser.GameObjects.Graphics } | null = null;

  constructor(scene: Phaser.Scene, state: GameState, h: HudHandlers, adsAvailable: boolean) {
    super(scene, 0, 0);
    this.gs = state;
    this.handlers = h;
    this.portrait = scene.scale.height > scene.scale.width;
    const { width } = scene.scale;
    const portrait = this.portrait;
    // The design is a fixed 1920x1080 / 1080x1920 canvas that Phaser scales down to
    // the device, so a logical size only becomes a comfortable tap target if it
    // survives that scale. We grow the controls to reach a ~46 CSS px target on
    // small phones instead of scaling the whole UI.
    const minBox = cssTarget(scene, 46);
    const mx = portrait ? 20 : 250;
    const mw = 400;
    this.add(scene.add.image(mx, 10, panelTex(scene, mw, portrait ? 104 : 96, 'dark')).setOrigin(0));
    this.coin = scene.add.image(mx + 52, portrait ? 58 : 56, 'ui:coin').setScale(portrait ? 1.05 : 0.95);
    this.add(this.coin);
    this.moneyText = txt(scene, mx + 100, portrait ? 48 : 44, '$0', { size: portrait ? 58 : 52, font: 'title', color: '#ffd84a', align: 'left' }).setOrigin(0, 0.5);
    this.incomeText = txt(scene, mx + 102, portrait ? 92 : 84, '+$0/s', { size: portrait ? 28 : 24, color: '#9dff5a', align: 'left', strokeW: 5 }).setOrigin(0, 0.5);
    this.add([this.moneyText, this.incomeText]);

    // Control sizes: grow a control towards the ~46 CSS px target, but keep the
    // portrait layout inside its two top rows (belt sits at y=330) and the
    // landscape cluster clear of the money panel.
    const rb = portrait ? Math.min(Math.max(132, minBox), 148) : Math.max(122, minBox); // round button diameter
    const bh = portrait ? Math.min(Math.max(132, minBox), 148) : Math.max(122, minBox); // rectangle button height
    const rstep = rb + (portrait ? 14 : 16);
    let x = width - 20;
    const y = portrait ? rb / 2 + 10 : Math.max(68, bh / 2 + 10);
    this.settingsBtn = new Button(scene, x - rb / 2, y, { w: rb, h: rb, round: true, color: 0x6b5aa6, icon: 'icon:gear', iconSize: portrait ? 84 : Math.round(rb * 0.62), onClick: h.settings });
    x -= rstep;
    this.dexBtn = new Button(scene, x - rb / 2, y, { w: rb, h: rb, round: true, color: 0xc070ff, icon: 'icon:book', iconSize: portrait ? 86 : Math.round(rb * 0.63), onClick: h.dex });
    x -= rstep;
    // Top row, right to left: settings, dex, shop. On phones the LAB button joins the
    // top navbar here (taking weekly's former slot; weekly moves to the second row).
    this.upgradesBtn = new Button(scene, x - rb / 2, y, { w: rb, h: rb, round: true, color: C.green, icon: 'icon:wrench', iconSize: Math.round(rb * 0.62), onClick: h.upgrades });
    x -= rstep;
    if (portrait) {
      this.labBtn = new Button(scene, x - rb / 2, y, { w: rb, h: rb, round: true, color: 0x2fb6c8, icon: 'icon:atom', iconSize: Math.round(rb * 0.62), onClick: h.lab });
      this.add(this.labBtn);
      this.labBadge = this.makeBadge(this.labBtn.x + rb * 0.31, y - rb / 2 + 8);
      x -= rstep;
    }
    this.add([this.settingsBtn, this.dexBtn, this.upgradesBtn]);
    const uHalfW = rb / 2;
    const uHalfH = rb / 2;
    this.badge = this.makeBadge(this.upgradesBtn.x + uHalfW - 12, this.upgradesBtn.y - uHalfH + 8);
    this.dexBadge = this.makeBadge(this.dexBtn.x + rb * 0.31, y - rb / 2 + 8);

    // daily hub: second row on phones (top row is full), in the empty middle of
    // the top bar on desktop so it never covers the conveyor
    const dailyW = portrait ? 344 : 300;
    const dailyH = bh;
    const dailyX = portrait ? mx + dailyW / 2 : x - dailyW / 2;
    const dailyY = portrait ? y + bh + 12 : y;
    this.dailyBtn = new Button(scene, dailyX, dailyY, {
      w: dailyW,
      h: dailyH,
      color: 0xffa62e,
      label: portrait ? 'DAILY' : 'DAILY GOALS',
      size: portrait ? 34 : 28,
      icon: 'icon:gift',
      iconSize: portrait ? 66 : 58,
      onClick: h.daily,
    });
    this.add(this.dailyBtn);
    this.dailyBadge = this.makeBadge(dailyX + dailyW / 2 - 12, dailyY - dailyH / 2 + 8);
    if (!portrait) x -= dailyW + 16;
    // Weekly hub: portrait puts it on the second row's right end (top row is full
    // with LAB); desktop keeps it on the top row.
    if (portrait) {
      this.weeklyBtn = new Button(scene, width - 20 - rb / 2, dailyY, { w: rb, h: rb, round: true, color: 0x4fb2ff, icon: 'icon:flask', iconSize: Math.round(rb * 0.62), onClick: h.weekly });
      this.add(this.weeklyBtn);
      this.weeklyBadge = this.makeBadge(this.weeklyBtn.x + rb * 0.31, y - rb / 2 + 8);
    } else {
      this.weeklyBtn = new Button(scene, x - rb / 2, y, { w: rb, h: rb, round: true, color: 0x4fb2ff, icon: 'icon:flask', iconSize: Math.round(rb * 0.62), onClick: h.weekly });
      this.add(this.weeklyBtn);
      this.weeklyBadge = this.makeBadge(this.weeklyBtn.x + rb * 0.31, y - rb / 2 + 8);
      x -= rstep;
    }

    // Research Lab: landscape puts it at the left end of the top navbar (clear of
    // the money panel and the conveyor); portrait already placed it in the top row.
    if (!portrait) {
      this.labBtn = new Button(scene, mx - 24 - rb / 2, y, { w: rb, h: rb, round: true, color: 0x2fb6c8, icon: 'icon:atom', iconSize: Math.round(rb * 0.62), onClick: h.lab });
      this.add(this.labBtn);
      this.labBadge = this.makeBadge(this.labBtn.x + rb * 0.31, y - rb / 2 + 8);
    }

    let gapStart = dailyX + dailyW / 2;
    if (adsAvailable) {
      // portrait: third control on the second row. landscape: the empty gap in the
      // top bar between the money panel and the control cluster — sitting on the top
      // row keeps the ad boost from hanging over the conveyor belt below it. Its
      // width is clamped to the space actually left on the widest top-row buttons
      // (small landscape phones) so it never reaches the weekly hub.
      const slotL = mx + mw + 16;
      const bw = portrait ? 300 : Math.max(180, Math.min(250, this.weeklyBtn.x - rb / 2 - 16 - slotL));
      const boostX = portrait ? dailyX + dailyW / 2 + 24 + bw / 2 : slotL + bw / 2;
      const boostY = portrait ? dailyY : y;
      this.boostBtn = new Button(scene, boostX, boostY, {
        w: bw,
        h: bh,
        color: 0xff5fa2,
        label: '2x CASH',
        size: portrait ? 26 : 26,
        sub: 'watch ad',
        subSize: portrait ? 20 : 18,
        icon: 'icon:tv',
        iconSize: portrait ? 50 : 50,
        onClick: h.boost,
      });
      this.add(this.boostBtn);
      if (portrait) gapStart = boostX + bw / 2;
    }
    // Event pill (mutation storm etc.): portrait parks it top-right clear of the
    // controls; landscape leaves it left of the control cluster.
    const pillW = portrait ? Math.max(150, Math.min(208, this.labBtn.x - rb / 2 - gapStart - 24)) : 280;
    const ex = portrait ? 840 : mx + 160;
    const ey = portrait ? 196 : 176;
    this.eventPill = scene.add.container(ex, ey);
    const pill = scene.add.image(0, 0, panelTex(scene, pillW, 70, 'card')).setTint(0xd0b0ff);
    this.eventText = txt(scene, 29, 0, '', { size: portrait ? 22 : 24, color: '#ffffff' });
    this.eventIcon = scene.add.image(-pillW / 2 + 34, 0, 'icon:storm').setScale(0.5);
    this.eventPill.add([pill, this.eventIcon, this.eventText]);
    this.eventPill.setVisible(false);
    this.add(this.eventPill);
    this.setDepth(700);
    scene.add.existing(this);
    this.shownMoney = state.d.money;
    // Track which hubs are unlocked so we can celebrate newly-unlocked ones.
    const u0 = this.unlocked();
    let m0 = 0;
    if (u0.dex) m0 |= 1;
    if (u0.daily) m0 |= 2;
    if (u0.weekly) m0 |= 4;
    if (u0.lab) m0 |= 8;
    if (u0.boost) m0 |= 16;
    this.unlockedMask = m0;
    this.syncReveal();
  }

  /**
   * Progressive disclosure (first-impression): a brand-new factory starts with
   * only the money panel, the settings gear and the shop — the daily hub,
   * collection, contracts and research appear as the player actually reaches
   * them, so the first screen is never a wall of buttons.
   */
  unlocked() {
    const d = this.gs.d;
    const done = d.tutorial >= TUT_DONE;
    const found = collectionCount(d);
    return {
      dex: d.tutorial >= 3, // right after the first freak is revealed
      daily: done, // once the core loop is learned
      weekly: done && found >= 3, // a few discoveries in
      lab: done && found >= 6, // research is the late-bloomer
      boost: done,
    };
  }

  /** Show/hide each secondary control (and its badge) to match progression. */
  private syncReveal() {
    const u = this.unlocked();
    this.dexBtn.setVisible(u.dex);
    this.dailyBtn.setVisible(u.daily);
    this.weeklyBtn.setVisible(u.weekly);
    this.labBtn.setVisible(u.lab);
    this.boostBtn?.setVisible(u.boost);
    this.dexBadge.setVisible(u.dex && this.handlers.dexReady());
    this.dailyBadge.setVisible(u.daily && this.handlers.dailyReady());
    this.weeklyBadge.setVisible(u.weekly && this.handlers.weeklyReady());
    this.labBadge.setVisible(u.lab && this.handlers.labReady());
  }

  private makeBadge(x: number, y: number) {
    const c = this.scene.add.container(x, y);
    c.add(this.scene.add.circle(0, 0, 16, C.red).setStrokeStyle(4, C.ink));
    c.add(txt(this.scene, 0, -1, '!', { size: 22, strokeW: 4 }));
    c.setVisible(false);
    this.add(c);
    this.scene.tweens.add({ targets: c, scale: { from: 1, to: 1.2 }, yoyo: true, repeat: -1, duration: 500 });
    return c;
  }

  /** Remove the unlock finger graphic, if one is showing. */
  private clearFinger() {
    if (this.unlockFinger) {
      this.unlockFinger.graphic.destroy();
      this.unlockFinger = null;
    }
  }

  /** Celebrate a newly-unlocked hub: confetti at its button, a banner, and a
   *  pointing finger that lingers until the player taps the button. */
  private celebrateUnlock(key: string, btn: Button) {
    if (!btn) return;
    this.clearFinger();
    const names: Record<string, string> = { dex: 'FREAKDEX', daily: 'DAILY GOALS', weekly: 'WEEKLY CONTRACTS', lab: 'RESEARCH LAB', boost: '2x CASH' };
    const scene = this.scene as GameScene;
    const { width } = scene.scale;
    const portrait = this.portrait;
    scene.fxTop.confettiAt(btn.x, btn.y, 60);
    const banner = txt(scene, width / 2, portrait ? 120 : 90, `NEW ${names[key]} UNLOCKED!`, { size: portrait ? 32 : 28, color: '#ffd84a' }).setOrigin(0.5);
    scene.tweens.add({ targets: banner, y: { from: banner.y, to: banner.y - 40 }, alpha: { from: 1, to: 0 }, duration: 2200, onComplete: () => banner.destroy() });
    const g = scene.add.graphics();
    g.fillStyle(0xffd84a, 1);
    g.fillTriangle(-12, -12, 12, -12, 0, 12);
    g.fillPath();
    g.setPosition(btn.x, btn.y - btn.displayHeight / 2 - 20);
    g.setDepth(750);
    scene.tweens.add({ targets: g, scaleX: { from: 1, to: 1.3 }, scaleY: { from: 1, to: 1.3 }, alpha: { from: 1, to: 0.5 }, yoyo: true, repeat: -1, duration: 900 });
    scene.tweens.add({ targets: g, alpha: { to: 0 }, duration: 500, delay: 4500, onComplete: () => { g.destroy(); if (this.unlockFinger?.graphic === g) this.unlockFinger = null; } });
    this.unlockFinger = { btn, graphic: g };
  }

  coinWorld() {
    return new Phaser.Math.Vector2(this.coin.x, this.coin.y);
  }

  bumpCoin() {
    this.scene.tweens.add({ targets: this.coin, scale: { from: 1.25, to: 0.95 }, duration: 200, ease: 'Back.easeOut' });
  }

  update(dt: number, stormLeft: number, stormLabel: string) {
    const target = this.gs.d.money;
    // ease the visible number towards the real one
    const diff = target - this.shownMoney;
    if (Math.abs(diff) < 0.5 || Math.abs(diff) / Math.max(1, target) < 0.0005) this.shownMoney = target;
    else this.shownMoney += diff * Math.min(1, dt * 10);
    const s = money(this.shownMoney);
    if (s !== this.lastStr) {
      this.lastStr = s;
      this.moneyText.setText(s);
    }
    const inc = `+${money(this.gs.incomePerSec())}/s${this.gs.boosted ? '  x2!' : ''}`;
    if (inc !== this.lastInc) {
      this.lastInc = inc;
      this.incomeText.setText(inc).setColor(this.gs.boosted ? '#ff9fe0' : '#9dff5a');
    }
    if (this.boostBtn) {
      const left = (this.gs.d.boostEnd - Date.now()) / 1000;
      if (left > 0) this.boostBtn.setLabel('2x ACTIVE').setSub(fmtDuration(left));
      else this.boostBtn.setLabel('2x CASH').setSub('watch ad');
    }
    this.syncReveal();
    // Celebrate newly-unlocked hubs with confetti and a pointing finger.
    const u = this.unlocked();
    let mask = 0;
    if (u.dex) mask |= 1;
    if (u.daily) mask |= 2;
    if (u.weekly) mask |= 4;
    if (u.lab) mask |= 8;
    if (u.boost) mask |= 16;
    const newly = mask & ~this.unlockedMask;
    this.unlockedMask = mask;
    if (newly & 1) this.celebrateUnlock('dex', this.dexBtn);
    if (newly & 2) this.celebrateUnlock('daily', this.dailyBtn);
    if (newly & 4) this.celebrateUnlock('weekly', this.weeklyBtn);
    if (newly & 8) this.celebrateUnlock('lab', this.labBtn);
    if (newly & 16) this.celebrateUnlock('boost', this.boostBtn!);
    this.eventPill.setVisible(stormLeft > 0);
    if (stormLeft > 0) {
      this.eventText.setText(`${stormLabel} ${Math.ceil(stormLeft)}s`);
      const key = stormLabel === 'STORM' ? 'icon:storm' : 'icon:belt';
      if (this.eventIcon.texture.key !== key) this.eventIcon.setTexture(key).setDisplaySize(50, 50);
    }
  }
}
