import Phaser from 'phaser';
import { CreatureView } from '../art/CreatureView';
import { makeBackground } from '../art/lab';
import { PARTS } from '../game/data';
import { getState } from '../game/session';
import { Audio } from '../systems/audio';
import { Platform } from '../systems/platform';
import { C, txt } from '../ui/theme';
import { Button } from '../ui/widgets';

/** Title: logo, a parade of freaks and one big PLAY button (also unlocks audio). */
export class TitleScene extends Phaser.Scene {
  private parade: CreatureView[] = [];
  private belt?: Phaser.GameObjects.TileSprite;
  private starting = false;

  constructor() {
    super('Title');
  }

  create() {
    const { width, height } = this.scale;
    const portrait = height > width;
    const st = getState();
    this.starting = false;
    this.parade = [];
    this.add.image(0, 0, makeBackground(this, width, height)).setOrigin(0);
    // floor / conveyor for the parade
    const floorY = portrait ? height * 0.72 : height * 0.8;
    const g = this.add.graphics();
    g.fillStyle(0x2a1838, 1).fillRoundedRect(-20, floorY - 6, width + 40, 70, 18);
    g.fillStyle(0x5d4f94, 1).fillRoundedRect(-20, floorY, width + 40, 54, 14);
    this.belt = this.add.tileSprite(0, floorY, width, 30, 'belt:surface').setOrigin(0, 0);

    // unlocked parts only, so the title never spoils the late packs
    const pool = PARTS.filter((p) => p.pack < Math.max(2, st.d.packs));
    const pick = (slot: string) => {
      const arr = pool.filter((p) => p.slot === slot);
      return arr[Math.floor(Math.random() * arr.length)].id;
    };
    const n = portrait ? 4 : 6;
    for (let i = 0; i < n; i++) {
      const c = { head: pick('head'), body: pick('body'), legs: pick('legs'), mut: null };
      const cv = new CreatureView(this, (i + 0.5) * (width / n), floorY, c);
      cv.setScale(Math.min(0.42, (portrait ? 330 : 250) / cv.totalHeight));
      this.parade.push(cv);
    }

    // logo
    const ly = portrait ? height * 0.2 : height * 0.2;
    const glow = this.add.image(width / 2, ly, 'fx:glow').setTint(0x7be04a).setScale(5, 2).setAlpha(0.35).setBlendMode(Phaser.BlendModes.ADD);
    this.tweens.add({ targets: glow, alpha: 0.2, yoyo: true, repeat: -1, duration: 1400 });
    const words = ['FREAK', 'FACTORY'];
    const size = portrait ? 150 : 170;
    words.forEach((w, wi) => {
      const y = portrait ? ly - 90 + wi * 170 : ly - 20 + wi * 0;
      const total = w.length * size * 0.62;
      const startX = portrait ? width / 2 - total / 2 : width / 2 + (wi === 0 ? -total - 30 : 30);
      w.split('').forEach((ch, i) => {
        const t = txt(this, startX + i * size * 0.62 + size * 0.31, y, ch, {
          size,
          font: 'title',
          color: wi === 0 ? '#9dff5a' : '#ff7eb6',
          strokeW: 16,
        });
        t.setAngle(Phaser.Math.Between(-6, 6));
        this.tweens.add({ targets: t, y: y - 14, yoyo: true, repeat: -1, duration: 700 + i * 40, delay: i * 90, ease: 'Sine.easeInOut' });
      });
    });
    txt(this, width / 2, portrait ? ly + 215 : ly + 130, 'Stitch heads, bodies and legs into weird little money makers!', {
      size: portrait ? 34 : 36,
      color: '#e8e0ff',
      wrap: width - 120,
    });

    const by = portrait ? height * 0.5 : height * 0.46;
    const play = new Button(this, width / 2, by, { w: 460, h: 140, color: C.green, label: st.d.created > 0 ? 'CONTINUE' : 'PLAY', size: 64, onClick: () => this.start() });
    this.tweens.add({ targets: play, scale: 1.05, yoyo: true, repeat: -1, duration: 650, ease: 'Sine.easeInOut' });
    if (st.d.created > 0) {
      txt(this, width / 2, by + (portrait ? 125 : 108), `${st.d.discovered.length} freaks discovered  •  ${st.d.secrets.length}/12 secrets`, { size: 28, color: '#c9c2ea' });
    }
    this.input.keyboard?.once('keydown-SPACE', () => this.start());
    this.input.keyboard?.once('keydown-ENTER', () => this.start());
    this.cameras.main.fadeIn(350, 22, 15, 39);
    Platform.loadingStop();
  }

  private start() {
    if (this.starting) return;
    this.starting = true;
    const st = getState();
    Audio.musicOn = st.d.music;
    Audio.setSfx(st.d.sfx);
    Audio.unlock();
    Audio.buy();
    this.cameras.main.fadeOut(260, 22, 15, 39);
    this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start('Game'));
  }

  update(_t: number, d: number) {
    const { width } = this.scale;
    if (this.belt) this.belt.tilePositionX -= d * 0.12;
    for (const cv of this.parade) {
      cv.x += d * 0.12;
      if (cv.x > width + 120) cv.x = -120;
    }
  }
}
