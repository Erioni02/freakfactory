import Phaser from 'phaser';
import { PART_ART } from '../art/parts';
import { ensurePart } from '../art/textures';
import { PART_VALUE, PartDef, RARITIES, SLOTS, Slot } from '../game/data';
import { beltSpeed, clawInterval, rollPart, shinyChance, spawnInterval } from '../game/economy';
import { GameState } from '../game/state';
import { Audio } from '../systems/audio';
import { Fx } from './Fx';

export interface BeltPart {
  img: Phaser.GameObjects.Image;
  glow?: Phaser.GameObjects.Image;
  tag?: Phaser.GameObjects.Image;
  def: PartDef;
  shiny: boolean;
  claimed: boolean;
  landed: boolean;
  bob: number;
}

export const BELT_PART_SCALE = 0.42;

/** The conveyor: spawns parts on the left, carries them right, recycles leftovers. */
export class Belt {
  scene: Phaser.Scene;
  state: GameState;
  fx: Fx;
  x0: number;
  x1: number;
  y: number;
  parts: BeltPart[] = [];
  surface: Phaser.GameObjects.TileSprite;
  rollers: Phaser.GameObjects.Image[] = [];
  claw: Phaser.GameObjects.Container;
  clawBusy = false;
  spawnT = 0.6;
  clawT = 0;
  speedMult = 1;
  spawnMult = 1;
  /** tutorial can force the next slots to spawn */
  forced: Slot[] = [];
  paused = false;
  /** returns how many parts of a slot are flying towards bins */
  inflight: Record<Slot, number> = { head: 0, body: 0, legs: 0 };
  onTap: (bp: BeltPart) => void = () => undefined;
  onClaw: (bp: BeltPart) => void = () => undefined;
  canAccept: (slot: Slot, def: PartDef) => boolean = () => true;
  private spawner: Phaser.GameObjects.Image;
  private lamp: Phaser.GameObjects.Image;

  constructor(scene: Phaser.Scene, state: GameState, fx: Fx, x0: number, x1: number, y: number) {
    this.scene = scene;
    this.state = state;
    this.fx = fx;
    this.x0 = x0;
    this.x1 = x1;
    this.y = y;
    const w = x1 - x0;
    // frame
    const g = scene.add.graphics().setDepth(20);
    g.fillStyle(0x2a1838, 1);
    g.fillRoundedRect(x0 - 6, y - 14, w + 12, 96, 22);
    g.fillStyle(0x5d4f94, 1);
    g.fillRoundedRect(x0, y - 8, w, 84, 18);
    g.fillStyle(0x47397a, 1);
    g.fillRect(x0 + 10, y + 52, w - 20, 18);
    g.fillStyle(0xffc928, 1);
    g.fillRect(x0 + 10, y + 62, w - 20, 10);
    g.fillStyle(0x2a1838, 1);
    for (let x = x0 + 10; x < x1 - 20; x += 36) {
      g.fillTriangle(x, y + 72, x + 18, y + 72, x + 28, y + 62);
      g.fillTriangle(x + 18, y + 72, x + 28, y + 62, x + 10, y + 62);
    }
    for (let x = x0 + 60; x < x1 - 40; x += 140) {
      const r = scene.add.image(x, y + 36, 'belt:roller').setDepth(21).setScale(0.9);
      this.rollers.push(r);
    }
    this.surface = scene.add.tileSprite(x0 + 8, y - 6, w - 16, 44, 'belt:surface').setOrigin(0, 0).setDepth(22);
    // rail for the claw
    const rail = scene.add.graphics().setDepth(19);
    rail.fillStyle(0x2a1838, 1);
    rail.fillRoundedRect(x0 + 200, y - 166, w - 420, 22, 10);
    rail.fillStyle(0x8d84b8, 1);
    rail.fillRoundedRect(x0 + 204, y - 162, w - 428, 14, 7);
    rail.setVisible(false);
    this.claw = scene.add.container((x0 + x1) / 2, y - 160).setDepth(40);
    const cable = scene.add.rectangle(0, -60, 8, 70, 0x2a1838).setOrigin(0.5, 1);
    const clawImg = scene.add.image(0, -70, 'mach:claw').setOrigin(0.5, 0).setScale(0.8);
    this.claw.add([cable, clawImg]);
    this.claw.setData('rail', rail);
    this.claw.setVisible(false);
    // spawner and recycler
    this.spawner = scene.add.image(x0 + 120, y - 112, 'mach:spawner').setOrigin(0.5, 240 / 300).setDepth(35).setScale(0.82);
    this.lamp = scene.add.image(x0 + 120 + (206 - 120) * 0.82, y - 112 - (240 - 120) * 0.82, 'fx:glow').setTint(0xff4a5a).setScale(0.25).setBlendMode(Phaser.BlendModes.ADD).setDepth(36);
    scene.add.image(x1 - 96, y - 26, 'mach:recycler').setOrigin(0.5, 84 / 300).setDepth(24).setScale(0.72);
    this.refreshClaw();
  }

  refreshClaw() {
    const on = this.state.u.claw > 0;
    this.claw.setVisible(on);
    (this.claw.getData('rail') as Phaser.GameObjects.Graphics).setVisible(on);
  }

  get speed() {
    return beltSpeed(this.state.u, this.state.researchEffect().beltMult) * this.speedMult;
  }

  private chooseSlot(): Slot {
    if (this.forced.length) return this.forced.shift()!;
    const onBelt: Record<Slot, number> = { head: 0, body: 0, legs: 0 };
    for (const p of this.parts) if (!p.claimed) onBelt[p.def.slot]++;
    const weights = SLOTS.map((s) => {
      const n = this.state.d.bins[s].length + this.inflight[s];
      let w = 1;
      if (n === 0) w += onBelt[s] === 0 ? 2.5 : 1.2;
      if (n >= this.state.binCap()) w *= 0.5;
      if (onBelt[s] >= 3) w *= 0.6;
      return w;
    });
    const total = weights.reduce((a, b) => a + b, 0);
    let r = Math.random() * total;
    for (let i = 0; i < 3; i++) {
      r -= weights[i];
      if (r <= 0) return SLOTS[i];
    }
    return 'legs';
  }

  spawn(slot?: Slot, def?: PartDef, shiny?: boolean) {
    const s = slot ?? this.chooseSlot();
    const d = def ?? rollPart(s, this.state.d.packs, this.state.u, Math.random);
    const sh = shiny ?? Math.random() < shinyChance(this.state.u, this.state.researchEffect().shinyAdd);
    const art = PART_ART[d.id];
    const img = this.scene.add.image(this.x0 + 120, this.y - 150, ensurePart(this.scene, d.id)).setScale(BELT_PART_SCALE * 0.4).setDepth(30);
    // sit the visible bottom of the part on the belt
    const bottom = d.slot === 'legs' ? art.ay2! : d.slot === 'body' ? art.ay2! + 10 : art.ay + 6;
    img.setOrigin(0.5, Math.min(1, bottom / art.h));
    const bp: BeltPart = { img, def: d, shiny: sh, claimed: false, landed: false, bob: Math.random() * 6 };
    if (sh) {
      bp.glow = this.scene.add.image(img.x, img.y, 'fx:glow').setTint(0xfff3a0).setBlendMode(Phaser.BlendModes.ADD).setDepth(29).setScale(0.7);
    }
    if (d.rarity >= 2) {
      bp.tag = this.scene.add.image(img.x, img.y, 'fx:glow').setTint(RARITIES[d.rarity].color).setBlendMode(Phaser.BlendModes.ADD).setDepth(28).setScale(0.55).setAlpha(0.55);
    }
    img.setInteractive(new Phaser.Geom.Circle(art.w / 2, art.h / 2, Math.max(art.w, art.h) * 0.62), Phaser.Geom.Circle.Contains);
    img.input!.cursor = 'pointer';
    img.on('pointerdown', () => {
      if (!bp.claimed) this.onTap(bp);
    });
    this.parts.push(bp);
    // drop out of the pipe
    this.scene.tweens.add({ targets: img, scale: BELT_PART_SCALE, duration: 200, ease: 'Back.easeOut' });
    this.scene.tweens.add({
      targets: img,
      y: this.y,
      duration: 380,
      ease: 'Bounce.easeOut',
      onComplete: () => {
        bp.landed = true;
      },
    });
    this.scene.tweens.add({ targets: this.spawner, scaleY: { from: 0.74, to: 0.82 }, scaleX: { from: 0.9, to: 0.82 }, duration: 260, ease: 'Back.easeOut' });
    this.lamp.setAlpha(1);
    this.scene.tweens.add({ targets: this.lamp, alpha: 0.2, duration: 400 });
    this.fx.puff(this.x0 + 120, this.y - 100, 3, 0xd8f5ff);
    Audio.plop();
    return bp;
  }

  /** Detach a part from the belt (it is about to fly somewhere). */
  take(bp: BeltPart) {
    bp.claimed = true;
    this.parts = this.parts.filter((p) => p !== bp);
    bp.img.disableInteractive();
    bp.glow?.destroy();
    bp.tag?.destroy();
    bp.glow = undefined;
    bp.tag = undefined;
  }

  private recycle(bp: BeltPart) {
    this.take(bp);
    const value = Math.max(1, Math.round(PART_VALUE[bp.def.rarity] * 0.5 * (bp.shiny ? 3 : 1)));
    this.scene.tweens.add({
      targets: bp.img,
      x: this.x1 - 96,
      y: this.y + 40,
      scale: 0.12,
      angle: 200,
      duration: 380,
      ease: 'Quad.easeIn',
      onComplete: () => {
        bp.img.destroy();
        this.state.addMoney(value);
        this.state.d.stats.scrap += value;
        this.fx.puff(this.x1 - 96, this.y + 10, 4, 0xb0a8d0);
        this.fx.floatText(this.x1 - 96, this.y - 40, `+$${value}`, '#ffd84a', 30, 60);
        Audio.recycle();
      },
    });
  }

  update(dt: number) {
    const v = this.speed;
    this.surface.tilePositionX -= v * dt;
    for (const r of this.rollers) r.rotation += (v * dt) / 22;
    if (this.paused) return;
    // spawn
    this.spawnT -= dt * this.spawnMult;
    if (this.spawnT <= 0) {
      this.spawnT = spawnInterval(this.state.u, this.state.researchEffect().spawnMult) * (0.85 + Math.random() * 0.3);
      if (this.parts.length < 14) this.spawn();
    }
    const end = this.x1 - 175;
    for (const bp of [...this.parts]) {
      if (bp.claimed) continue;
      if (bp.landed) bp.img.x += v * dt;
      bp.bob += dt * 6;
      if (bp.landed) bp.img.y = this.y - Math.abs(Math.sin(bp.bob)) * 3;
      if (bp.glow) {
        bp.glow.setPosition(bp.img.x, bp.img.y - 45).setAlpha(0.6 + Math.sin(bp.bob * 1.5) * 0.3);
        if (Math.random() < dt * 3) this.fx.stars.setParticleTint(0xfff3a0), this.fx.stars.explode(1, bp.img.x + (Math.random() - 0.5) * 90, bp.img.y - 40 - Math.random() * 60);
      }
      if (bp.tag) bp.tag.setPosition(bp.img.x, bp.img.y - 45);
      if (bp.img.x >= end) this.recycle(bp);
    }
    // robo claw
    if (this.state.u.claw > 0 && !this.clawBusy) {
      this.clawT += dt;
      if (this.clawT >= clawInterval(this.state.u)) {
        const target = this.pickClawTarget();
        if (target) {
          this.clawT = 0;
          this.clawGrab(target);
        }
      }
    }
  }

  private pickClawTarget(): BeltPart | null {
    let best: BeltPart | null = null;
    let bestScore = -Infinity;
    for (const bp of this.parts) {
      if (bp.claimed || !bp.landed) continue;
      if (bp.img.x < this.x0 + 260 || bp.img.x > this.x1 - 300) continue;
      if (!this.canAccept(bp.def.slot, bp.def)) continue;
      const have = this.state.d.bins[bp.def.slot].length + this.inflight[bp.def.slot];
      const score = bp.def.rarity * 10 + (bp.shiny ? 25 : 0) + (have === 0 ? 30 : 0) - have * 2;
      if (score > bestScore) {
        bestScore = score;
        best = bp;
      }
    }
    return best;
  }

  private clawGrab(bp: BeltPart) {
    this.clawBusy = true;
    bp.claimed = true;
    const homeY = this.y - 160;
    this.scene.tweens.chain({
      targets: this.claw,
      tweens: [
        { x: bp.img.x, duration: 260, ease: 'Sine.easeInOut' },
        { y: bp.img.y - 70, duration: 160, ease: 'Quad.easeIn' },
        {
          y: homeY,
          duration: 220,
          ease: 'Quad.easeOut',
          onStart: () => {
            Audio.grab();
            this.scene.tweens.add({ targets: bp.img, y: homeY + 80, duration: 220, ease: 'Quad.easeOut' });
          },
          onComplete: () => {
            // un-claim so the scene's normal grab flow can take it
            bp.claimed = false;
            this.onClaw(bp);
          },
        },
        {
          x: (this.x0 + this.x1) / 2,
          duration: 400,
          ease: 'Sine.easeInOut',
          onComplete: () => {
            this.clawBusy = false;
          },
        },
      ],
    });
  }

  clear() {
    for (const bp of this.parts) {
      bp.img.destroy();
      bp.glow?.destroy();
      bp.tag?.destroy();
    }
    this.parts = [];
  }
}
