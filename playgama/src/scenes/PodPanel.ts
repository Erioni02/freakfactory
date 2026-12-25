import Phaser from 'phaser';
import { CreatureView } from '../art/CreatureView';
import { MAX_PODS, RARITIES } from '../game/data';
import { creatureRarity, money } from '../game/economy';
import { GameState } from '../game/state';
import { C, txt } from '../ui/theme';
import { panelTex } from '../ui/uitex';
import { Button } from '../ui/widgets';

export const PODS_W = 930;
export const PODS_H = 700;
const COLS = 4;
const CW = 222;
const CH = 202;
const GX = 22 + CW / 2;
const GY = 86;

interface PodView {
  root: Phaser.GameObjects.Container;
  back: Phaser.GameObjects.Image;
  front: Phaser.GameObjects.Image;
  light: Phaser.GameObjects.Rectangle;
  label: Phaser.GameObjects.Text;
  empty: Phaser.GameObjects.Text;
  lock: Phaser.GameObjects.Image;
  buy?: Button;
  creature?: CreatureView;
  uid?: string;
  coinT: number;
  earned: number;
}

/** Right panel: grid of display pods that hold freaks and pay out income. */
export class PodPanel extends Phaser.GameObjects.Container {
  gs: GameState;
  pods: PodView[] = [];
  total: Phaser.GameObjects.Text;
  onPodTap: (i: number) => void = () => undefined;
  onBuyPod: () => void = () => undefined;
  onCoin: (x: number, y: number, amount: number) => void = () => undefined;

  constructor(scene: Phaser.Scene, x: number, y: number, state: GameState) {
    super(scene, x, y);
    this.gs = state;
    this.add(scene.add.image(0, 0, panelTex(scene, PODS_W, PODS_H, 'metal')).setOrigin(0));
    this.add(txt(scene, 200, 40, 'DISPLAY PODS', { size: 36, font: 'title', color: '#7fe8ff' }));
    this.total = txt(scene, PODS_W - 36, 40, '', { size: 30, color: '#ffd84a', align: 'right' }).setOrigin(1, 0.5);
    this.add(this.total);
    for (let i = 0; i < MAX_PODS; i++) {
      const cx = GX + (i % COLS) * CW;
      const cy = GY + Math.floor(i / COLS) * CH;
      const root = scene.add.container(cx, cy);
      const back = scene.add.image(0, 0, 'pod:back').setOrigin(0.5, 0);
      const front = scene.add.image(0, 0, 'pod:front').setOrigin(0.5, 0);
      const light = scene.add.rectangle(0, 188, 150, 8, 0xffffff).setOrigin(0.5);
      const label = txt(scene, 0, 181, '', { size: 22, color: '#ffffff', strokeW: 5 });
      const empty = txt(scene, 0, 92, 'EMPTY', { size: 24, color: '#6f86b0', stroke: null });
      const lock = scene.add.image(0, 84, 'ui:lock').setScale(0.8);
      root.add([back, empty, lock, front, light, label]);
      back.setInteractive({ useHandCursor: true });
      back.on('pointerup', () => {
        if (i < this.gs.d.podCount && this.gs.d.pods[i]) this.onPodTap(i);
      });
      this.add(root);
      this.pods.push({ root, back, front, light, label, empty, lock, coinT: Math.random() * 3, earned: 0 });
    }
    scene.add.existing(this);
    this.refresh();
  }

  podWorld(i: number): Phaser.Math.Vector2 {
    const p = this.pods[i].root;
    const m = this.getWorldTransformMatrix();
    return new Phaser.Math.Vector2(m.transformPoint(p.x, p.y + 110, new Phaser.Math.Vector2()));
  }

  refresh() {
    const d = this.gs.d;
    for (let i = 0; i < MAX_PODS; i++) {
      const pv = this.pods[i];
      const unlocked = i < d.podCount;
      const c = unlocked ? d.pods[i] : null;
      pv.back.setAlpha(unlocked ? 1 : 0.45);
      pv.front.setAlpha(unlocked ? 1 : 0.45);
      pv.lock.setVisible(!unlocked && i !== d.podCount);
      pv.empty.setVisible(unlocked && !c);
      if (!unlocked && i === d.podCount) {
        if (!pv.buy) {
          pv.buy = new Button(this.scene, 0, 96, {
            w: 170,
            h: 74,
            color: C.yellow,
            label: 'BUY POD',
            size: 24,
            sub: '',
            subSize: 22,
            onClick: () => this.onBuyPod(),
          });
          pv.root.add(pv.buy);
        }
        pv.buy.setVisible(true).setSub(money(this.gs.nextPodCost()));
        pv.buy.setEnabled(this.gs.d.money >= this.gs.nextPodCost());
      } else if (pv.buy) {
        pv.buy.setVisible(false);
      }
      if (c) {
        const r = creatureRarity(c.head, c.body, c.legs);
        pv.light.setFillStyle(RARITIES[r].color).setVisible(true);
        pv.label.setText(`${money(this.gs.creatureIncome(c))}/s`);
        if (pv.uid !== c.uid) {
          pv.creature?.destroy();
          const cv = new CreatureView(this.scene, 0, 160, c);
          cv.setScale(Math.min(0.3, 138 / cv.totalHeight));
          pv.root.addAt(cv, pv.root.getIndex(pv.front));
          pv.creature = cv;
          pv.uid = c.uid;
        }
      } else {
        pv.creature?.destroy();
        pv.creature = undefined;
        pv.uid = undefined;
        pv.light.setVisible(unlocked).setFillStyle(0x3a4a6a);
        pv.label.setText('');
      }
    }
    this.total.setText(`${money(this.gs.incomePerSec())}/s`);
  }

  /** update affordability of the buy button + income labels (boost changes) */
  refreshLight() {
    const d = this.gs.d;
    const pv = this.pods[d.podCount];
    if (pv?.buy) pv.buy.setEnabled(d.money >= this.gs.nextPodCost());
    this.total.setText(`${money(this.gs.incomePerSec())}/s`);
  }

  pop(i: number) {
    const pv = this.pods[i];
    if (!pv.creature) return;
    this.scene.tweens.add({ targets: pv.creature, scaleY: pv.creature.scaleY * 1.15, scaleX: pv.creature.scaleX * 0.9, yoyo: true, duration: 120 });
  }

  update(dt: number) {
    const d = this.gs.d;
    for (let i = 0; i < d.podCount; i++) {
      const c = d.pods[i];
      const pv = this.pods[i];
      if (!c) continue;
      pv.earned += this.gs.creatureIncome(c) * dt;
      pv.coinT -= dt;
      if (pv.coinT <= 0) {
        pv.coinT = 3 + Math.random() * 0.6;
        if (pv.earned > 0) {
          const w = this.podWorld(i);
          this.onCoin(w.x, w.y - 150, pv.earned);
          pv.earned = 0;
        }
      }
    }
  }
}
