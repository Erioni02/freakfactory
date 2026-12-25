import Phaser from 'phaser';
import { FONT } from '../ui/theme';

type Emitter = Phaser.GameObjects.Particles.ParticleEmitter;

/** Pooled particle effects and floating text for one depth layer. */
export class Fx {
  stars: Emitter;
  dots: Emitter;
  smoke: Emitter;
  confetti: Emitter;
  goo: Emitter;
  bubbles: Emitter;
  private pool: Phaser.GameObjects.Text[] = [];
  private scene: Phaser.Scene;
  private depth: number;

  constructor(scene: Phaser.Scene, depth: number) {
    this.scene = scene;
    this.depth = depth;
    const mk = (key: string, cfg: Phaser.Types.GameObjects.Particles.ParticleEmitterConfig) =>
      scene.add.particles(0, 0, key, { emitting: false, ...cfg }).setDepth(depth);
    this.stars = mk('fx:star', {
      speed: { min: 160, max: 520 },
      scale: { start: 0.8, end: 0 },
      lifespan: { min: 400, max: 800 },
      rotate: { min: 0, max: 360 },
      blendMode: 'ADD',
    });
    this.dots = mk('fx:dot', {
      speed: { min: 80, max: 360 },
      scale: { start: 0.9, end: 0 },
      lifespan: { min: 300, max: 700 },
      blendMode: 'ADD',
    });
    this.smoke = mk('fx:smoke', {
      speed: { min: 20, max: 110 },
      scale: { start: 0.5, end: 1.5 },
      alpha: { start: 0.55, end: 0 },
      lifespan: 900,
      rotate: { min: 0, max: 360 },
    });
    this.confetti = mk('fx:confetti', {
      speedX: { min: -520, max: 520 },
      speedY: { min: -1100, max: -400 },
      gravityY: 1400,
      scale: { min: 0.6, max: 1.1 },
      rotate: { start: 0, end: 720 },
      lifespan: 2200,
      tint: [0xff5fa2, 0x7be04a, 0x4fb2ff, 0xffc928, 0xc070ff, 0xff9a3c],
    });
    this.goo = mk('fx:goo', {
      speed: { min: 150, max: 460 },
      angle: { min: 200, max: 340 },
      gravityY: 1300,
      scale: { start: 1, end: 0.3 },
      lifespan: 900,
    });
    this.bubbles = mk('fx:bubble', {
      speedY: { min: -160, max: -60 },
      speedX: { min: -20, max: 20 },
      scale: { start: 0.4, end: 1 },
      alpha: { start: 0.9, end: 0 },
      lifespan: 1200,
    });
  }

  burst(x: number, y: number, color = 0xffffff, n = 18) {
    this.stars.setParticleTint(color);
    this.stars.explode(n, x, y);
    this.dots.setParticleTint(color);
    this.dots.explode(Math.round(n * 0.8), x, y);
  }

  puff(x: number, y: number, n = 6, color = 0xffffff) {
    this.smoke.setParticleTint(color);
    this.smoke.explode(n, x, y);
  }

  splat(x: number, y: number, color: number, n = 10) {
    this.goo.setParticleTint(color);
    this.goo.explode(n, x, y);
  }

  confettiAt(x: number, y: number, n = 60) {
    this.confetti.explode(n, x, y);
  }

  bubble(x: number, y: number, n = 1) {
    this.bubbles.explode(n, x, y);
  }

  floatText(x: number, y: number, s: string, color = '#ffd84a', size = 40, rise = 90, dur = 900) {
    let t = this.pool.pop();
    if (!t || !t.scene) {
      t = this.scene.add
        .text(0, 0, '', {
          fontFamily: FONT.ui,
          fontStyle: '700',
          fontSize: `${size}px`,
          color,
          stroke: '#2a1838',
          strokeThickness: 8,
        })
        .setOrigin(0.5)
        .setDepth(this.depth + 1);
    }
    t.setText(s).setColor(color).setFontSize(size).setPosition(x, y).setAlpha(1).setScale(0.6).setVisible(true);
    this.scene.tweens.add({ targets: t, scale: 1, duration: 160, ease: 'Back.easeOut' });
    this.scene.tweens.add({
      targets: t,
      y: y - rise,
      alpha: { from: 1, to: 0 },
      delay: 120,
      duration: dur,
      ease: 'Cubic.easeOut',
      onComplete: () => {
        t!.setVisible(false);
        this.pool.push(t!);
      },
    });
  }

  flash(color = 0xffffff, alpha = 0.7, dur = 350) {
    const { width, height } = this.scene.scale;
    const r = this.scene.add.rectangle(0, 0, width, height, color, alpha).setOrigin(0).setDepth(this.depth + 5);
    this.scene.tweens.add({ targets: r, alpha: 0, duration: dur, onComplete: () => r.destroy() });
  }

  /** a glowing ring that expands and fades */
  ring(x: number, y: number, color: number, size = 1) {
    const g = this.scene.add.image(x, y, 'fx:glow').setTint(color).setBlendMode(Phaser.BlendModes.ADD).setDepth(this.depth).setScale(0.2 * size);
    this.scene.tweens.add({ targets: g, scale: 2.4 * size, alpha: { from: 1, to: 0 }, duration: 600, ease: 'Cubic.easeOut', onComplete: () => g.destroy() });
  }
}
