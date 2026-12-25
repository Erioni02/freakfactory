import Phaser from 'phaser';
import { CreatureView } from '../art/CreatureView';
import { GameState } from '../game/state';
import { C, txt } from '../ui/theme';
import { panelTex } from '../ui/uitex';
import { Button } from '../ui/widgets';

export const TUT_DONE = 5;

interface StepDef {
  text: string;
  button?: string;
  /** where the speech bubble sits */
  where: 'center' | 'side' | 'top';
}

const STEPS: StepDef[] = [
  { text: "Welcome to your new FREAK FACTORY, Doctor! Let's build your very first creature.", button: "LET'S GO!", where: 'center' },
  { text: 'Tap parts on the conveyor to grab them. You need a HEAD, a BODY and some LEGS.', where: 'side' },
  { text: 'Perfect! Now smash that FUSE button to stitch them together!', where: 'side' },
  { text: 'It lives! Put your freak in a Display Pod. Freaks in pods earn cash every second.', where: 'top' },
  { text: 'Cash rolls in by itself. Keep fusing, fill your pods and buy UPGRADES. Rarer parts and mutations earn way more!', button: 'GOT IT!', where: 'side' },
];

/** Guided first session: speech bubble from a friendly freak plus a pointing hand. */
export class Tutorial {
  scene: Phaser.Scene;
  gs: GameState;
  layer: Phaser.GameObjects.Container;
  bubble: Phaser.GameObjects.Container;
  hand: Phaser.GameObjects.Image;
  text!: Phaser.GameObjects.Text;
  btn?: Button;
  mascot?: CreatureView;
  /** returns the world point the hand should tap, or null to hide the hand */
  targets: Record<number, () => Phaser.Math.Vector2 | null> = {};
  private handT = 0;
  private shownStep = -1;
  onAdvance: (step: number) => void = () => undefined;

  constructor(scene: Phaser.Scene, gs: GameState) {
    this.scene = scene;
    this.gs = gs;
    this.layer = scene.add.container(0, 0).setDepth(1900);
    this.bubble = scene.add.container(0, 0);
    this.layer.add(this.bubble);
    this.hand = scene.add.image(0, 0, 'ui:hand').setOrigin(0.4, 0.05).setDepth(1950).setVisible(false);
  }

  get step() {
    return this.gs.d.tutorial;
  }

  get active() {
    return this.step < TUT_DONE;
  }

  /** advance when a matching event happens */
  on(ev: string) {
    if (!this.active) return;
    const s = this.step;
    const go =
      (s === 1 && ev === 'bins' && this.gs.d.bins.head.length > 0 && this.gs.d.bins.body.length > 0 && this.gs.d.bins.legs.length > 0) ||
      (s === 2 && ev === 'fuse') ||
      (s === 3 && ev === 'placed') ||
      (s === 4 && ev === 'upgrades');
    if (go) this.advance();
    if (s === 3 && ev === 'sold') {
      // they sold their first freak: skip the pod step, still explain income
      this.gs.d.tutorial = 4;
      this.show();
    }
    if (s === 2 && ev === 'reveal') this.show();
  }

  advance() {
    this.gs.d.tutorial = Math.min(TUT_DONE, this.gs.d.tutorial + 1);
    this.gs.markDirty();
    this.onAdvance(this.gs.d.tutorial);
    this.show();
  }

  /** Skip the rest of the guided steps — offered once the basics are shown. */
  skip() {
    this.gs.d.tutorial = TUT_DONE;
    this.gs.markDirty();
    this.onAdvance(TUT_DONE);
    this.show();
  }

  /** hide while something else (fuse animation) is happening */
  hideFor(ms: number) {
    this.layer.setVisible(false);
    this.hand.setVisible(false);
    this.scene.time.delayedCall(ms, () => this.show());
  }

  show() {
    const s = this.step;
    this.bubble.removeAll(true);
    this.mascot = undefined;
    this.btn = undefined;
    if (s >= TUT_DONE) {
      this.layer.setVisible(false);
      this.hand.setVisible(false);
      return;
    }
    this.layer.setVisible(true);
    const def = STEPS[s];
    const { width, height } = this.scene.scale;
    const portrait = height > width;
    // The bubble is measured to fit its message: the words own a column that starts
    // to the right of the mascot, and the SKIP / action buttons get their own
    // reserved rows, so a button can never be drawn on top of the text.
    const bw = portrait ? 960 : 760;
    const pad = portrait ? 30 : 22;
    const skip = s >= 1;
    const skipH = portrait ? 84 : 64;
    const btnH = def.button ? (portrait ? 104 : 84) : 0;
    const headH = skip ? skipH + (portrait ? 24 : 18) : 0;
    const footH = def.button ? btnH + (portrait ? 22 : 18) : 0;
    const label = portrait ? def.text.replace('buy UPGRADES', 'spend cash in the SHOP') : def.text;
    const textX = -bw / 2 + (portrait ? 186 : 172);
    this.text = txt(this.scene, textX, 0, label, {
      size: portrait ? 36 : 30,
      color: '#2a1838',
      stroke: null,
      wrap: bw - (portrait ? 226 : 204),
      lineSpacing: portrait ? 8 : 6,
    }).setOrigin(0, 0);
    const bh = Math.round(pad * 2 + headH + this.text.height + footH);
    let bx = width / 2;
    let by = height / 2;
    if (def.where === 'side') {
      bx = portrait ? width / 2 : width * 0.745;
      // the last tip sits over the lab on phones so the freshly filled pod stays visible
      by = portrait ? (s === 4 ? 820 : height - bh / 2 - 300) : 700;
    } else if (def.where === 'top') {
      bx = width / 2;
      by = (portrait ? 40 : 24) + bh / 2;
    }
    this.bubble.setPosition(bx, by);
    this.bubble.add(this.scene.add.image(0, 0, panelTex(this.scene, bw, bh, 'light')));
    const mascot = new CreatureView(this.scene, -bw / 2 + 80, bh / 2 - 26, { head: 'h_blob', body: 'b_bean', legs: 'l_stubby', mut: null }, { shadow: false });
    mascot.setScale(0.36);
    this.bubble.add(mascot);
    this.mascot = mascot;
    this.text.setPosition(textX, -bh / 2 + pad + headH);
    this.bubble.add(this.text);
    if (def.button) {
      this.btn = new Button(this.scene, 40, bh / 2 - pad - btnH / 2, { w: portrait ? 360 : 300, h: btnH, color: C.green, label: def.button, size: portrait ? 36 : 32, onClick: () => this.advance() });
      this.bubble.add(this.btn);
    }
    // from the second tip onwards the player can bail out of the rest of the tour
    if (skip) {
      const sk = new Button(this.scene, bw / 2 - (portrait ? 148 : 116), -bh / 2 + pad + skipH / 2, {
        w: portrait ? 240 : 180,
        h: skipH,
        color: 0x6b5aa6,
        label: 'SKIP',
        size: portrait ? 28 : 24,
        onClick: () => this.skip(),
      });
      this.bubble.add(sk);
    }
    if (this.shownStep !== s) {
      this.shownStep = s;
      this.bubble.setScale(0.5).setAlpha(0);
      this.scene.tweens.add({ targets: this.bubble, scale: 1, alpha: 1, duration: 350, ease: 'Back.easeOut' });
    }
    this.update(0);
  }

  update(dt: number) {
    if (!this.active || !this.layer.visible) {
      this.hand.setVisible(false);
      return;
    }
    const f = this.targets[this.step];
    const p = f ? f() : null;
    if (!p) {
      this.hand.setVisible(false);
      return;
    }
    this.handT += dt;
    const tap = Math.abs(Math.sin(this.handT * 4));
    this.hand.setVisible(true).setPosition(p.x + 6, p.y + 10 + tap * 26).setScale(1 - tap * 0.08);
  }
}
