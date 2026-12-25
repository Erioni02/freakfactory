import Phaser from 'phaser';
import { Motion, MutationId, PART_BY_ID } from '../game/data';
import { secretFamily } from '../game/economy';
import { PART_ART } from './parts';
import { ensurePart } from './textures';

export interface CreatureLike {
  head: string;
  body: string;
  legs: string;
  mut: MutationId | null;
}

export interface CreatureViewOpts {
  hologram?: boolean;
  animate?: boolean;
  shadow?: boolean;
  aura?: boolean;
}

const FLOATERS: Motion[] = ['float'];

/** Total height of an assembled creature, from ground to the top of its head, unscaled. */
export function creatureHeight(c: CreatureLike): number {
  const l = PART_ART[c.legs];
  const b = PART_ART[c.body];
  const h = PART_ART[c.head];
  const float = FLOATERS.includes(PART_BY_ID[c.legs].motion ?? 'walk') ? 26 : 0;
  return l.ay2! - l.ay + (b.ay2! - b.ay) + h.ay + float;
}

export class CreatureView extends Phaser.GameObjects.Container {
  rig: Phaser.GameObjects.Container;
  headImg!: Phaser.GameObjects.Image;
  bodyImg!: Phaser.GameObjects.Image;
  legsImg!: Phaser.GameObjects.Image;
  shadow?: Phaser.GameObjects.Ellipse;
  aura?: Phaser.GameObjects.Image;
  rays?: Phaser.GameObjects.Image;
  motion: Motion = 'walk';
  private t = Math.random() * 10;
  private hopT = Math.random() * 2;
  private hologram: boolean;
  animate: boolean;
  data_: CreatureLike;
  speed = 1;
  private neckLen = 0;

  constructor(scene: Phaser.Scene, x: number, y: number, c: CreatureLike, opts: CreatureViewOpts = {}) {
    super(scene, x, y);
    this.data_ = c;
    this.hologram = !!opts.hologram;
    this.animate = opts.animate ?? true;
    if (opts.shadow !== false) {
      this.shadow = scene.add.ellipse(0, 0, 200, 36, 0x12081f, 0.35);
      this.add(this.shadow);
    }
    this.rig = scene.add.container(0, 0);
    this.add(this.rig);
    this.build(c, opts.aura ?? true);
    scene.add.existing(this);
    if (this.animate) scene.sys.updateList.add(this);
  }

  private build(c: CreatureLike, aura: boolean) {
    const scene = this.scene;
    this.rig.removeAll(true);
    this.aura?.destroy();
    this.rays?.destroy();
    this.aura = undefined;
    this.rays = undefined;
    const l = PART_ART[c.legs];
    const b = PART_ART[c.body];
    const h = PART_ART[c.head];
    this.motion = PART_BY_ID[c.legs].motion ?? 'walk';
    const mut = this.hologram ? null : c.mut;

    const hipY = -(l.ay2! - l.ay);
    this.neckLen = b.ay2! - b.ay;
    const neckY = hipY - this.neckLen;
    const total = creatureHeight(c);

    if (aura && !this.hologram) {
      const secret = !!secretFamily(c.head, c.body, c.legs);
      if (secret) {
        this.rays = scene.add.image(0, -total * 0.5, 'fx:rays').setScale((total / 512) * 1.5).setAlpha(0.55);
        this.addAt(this.rays, 0);
      }
      if (c.mut || secret) {
        const col = secret && !c.mut ? 0xfff3a0 : MUT_GLOW[c.mut!];
        this.aura = scene.add
          .image(0, -total * 0.48, 'fx:glow')
          .setTint(col)
          .setScale((total / 256) * 1.15)
          .setAlpha(0.75)
          .setBlendMode(Phaser.BlendModes.ADD);
        this.addAt(this.aura, this.rays ? 1 : 0);
      }
    }

    this.legsImg = scene.add.image(0, 0, ensurePart(scene, c.legs, mut)).setOrigin(l.ax / l.w, l.ay2! / l.h);
    this.bodyImg = scene.add.image(0, hipY, ensurePart(scene, c.body, mut)).setOrigin(b.ax / b.w, b.ay2! / b.h);
    this.headImg = scene.add.image(0, neckY, ensurePart(scene, c.head, mut)).setOrigin(h.ax / h.w, h.ay / h.h);
    this.rig.add([this.legsImg, this.bodyImg, this.headImg]);
    if (this.motion === 'float') this.rig.y = -26;
    if (this.hologram) {
      for (const im of [this.legsImg, this.bodyImg, this.headImg]) im.setTint(0x7ff7ff).setAlpha(0.55);
    }
  }

  setCreature(c: CreatureLike) {
    this.data_ = c;
    this.build(c, true);
  }

  get totalHeight() {
    return creatureHeight(this.data_);
  }

  preUpdate(_time: number, delta: number) {
    if (!this.animate || !this.visible) return;
    const dt = (delta / 1000) * this.speed;
    this.t += dt;
    const t = this.t;
    const rig = this.rig;
    let shadowScale = 1;
    const breathe = 1 + Math.sin(t * 2.6) * 0.025;
    this.bodyImg.scaleY = breathe;
    this.bodyImg.scaleX = 2 - breathe;
    this.headImg.rotation = Math.sin(t * 1.7) * 0.06;
    this.headImg.y = this.bodyImg.y - this.neckLen * breathe;
    switch (this.motion) {
      case 'walk': {
        rig.y = -Math.abs(Math.sin(t * 4)) * 7;
        rig.rotation = Math.sin(t * 4) * 0.025;
        this.legsImg.scaleX = 1 + Math.sin(t * 8) * 0.03;
        shadowScale = 1 + rig.y / 160;
        break;
      }
      case 'bounce': {
        const s = Math.abs(Math.sin(t * 3.4));
        rig.y = -s * 34;
        this.legsImg.scaleY = 0.82 + s * 0.3;
        shadowScale = 1 - s * 0.3;
        break;
      }
      case 'float': {
        rig.y = -26 + Math.sin(t * 2.1) * 10;
        rig.rotation = Math.sin(t * 1.3) * 0.04;
        shadowScale = 0.8 - Math.sin(t * 2.1) * 0.08;
        break;
      }
      case 'wiggle': {
        this.legsImg.rotation = Math.sin(t * 3) * 0.05;
        this.legsImg.scaleX = 1 + Math.sin(t * 6) * 0.05;
        rig.rotation = Math.sin(t * 3) * 0.03;
        rig.y = -Math.abs(Math.sin(t * 3)) * 4;
        break;
      }
      case 'roll': {
        rig.x = Math.sin(t * 1.2) * 16;
        rig.rotation = Math.cos(t * 1.2) * 0.04;
        if (this.shadow) this.shadow.x = rig.x;
        break;
      }
      case 'hop': {
        this.hopT += dt;
        const period = 1.7;
        const ph = this.hopT % period;
        if (ph < 0.45) {
          const k = ph / 0.45;
          rig.y = -Math.sin(k * Math.PI) * 46;
          this.legsImg.scaleY = 1.12;
        } else {
          rig.y = 0;
          const k = Math.min(1, (ph - 0.45) / 0.15);
          this.legsImg.scaleY = 0.86 + 0.14 * k;
        }
        shadowScale = 1 + rig.y / 120;
        break;
      }
      case 'scuttle': {
        rig.x = Math.sin(t * 2) * 10 + Math.sin(t * 17) * 1.5;
        rig.y = -Math.abs(Math.sin(t * 17)) * 2;
        this.legsImg.scaleX = 1 + Math.sin(t * 17) * 0.03;
        if (this.shadow) this.shadow.x = rig.x;
        break;
      }
    }
    if (this.shadow) this.shadow.setScale(Math.max(0.4, shadowScale));
    if (this.aura) this.aura.setAlpha(0.6 + Math.sin(t * 3) * 0.15);
    if (this.rays) this.rays.rotation = t * 0.35;
    if (this.hologram) {
      const a = 0.45 + Math.sin(t * 20) * 0.05 + (Math.random() < 0.03 ? -0.25 : 0);
      for (const im of [this.legsImg, this.bodyImg, this.headImg]) im.setAlpha(a);
    }
  }

  destroy(fromScene?: boolean) {
    this.scene?.sys.updateList.remove(this);
    super.destroy(fromScene);
  }
}

export const MUT_GLOW: Record<MutationId, number> = {
  golden: 0xffcf3a,
  crystal: 0x7feaff,
  shadow: 0x9a5cff,
  toxic: 0x8dff3a,
  rainbow: 0xff7ad5,
};
