import Phaser from 'phaser';
import { Audio } from '../systems/audio';
import { C, TextOpts, txt } from './theme';
import { buttonTex, panelTex, PanelStyle, roundTex } from './uitex';

/**
 * Ratio between on-screen (CSS) pixels and the fixed logical design pixels. The
 * whole canvas is scaled uniformly to fit the device, so a logical size only
 * becomes a comfortable tap target if it survives this factor.
 */
export function screenScale(scene: Phaser.Scene) {
  const rect = scene.game.canvas.getBoundingClientRect();
  if (rect.width > 0) return rect.width / scene.scale.width;
  return Math.max(0.25, scene.scale.displayScale?.x || 1);
}

/** Logical size that shows up as at least `css` on-screen pixels. */
export function cssTarget(scene: Phaser.Scene, css: number) {
  return Math.ceil(css / screenScale(scene));
}

export interface ButtonOpts {
  w: number;
  h: number;
  color?: number;
  label?: string;
  size?: number;
  icon?: string;
  iconSize?: number;
  sub?: string;
  subSize?: number;
  round?: boolean;
  onClick?: () => void;
  silent?: boolean;
}

export class Button extends Phaser.GameObjects.Container {
  bg: Phaser.GameObjects.Image;
  label?: Phaser.GameObjects.Text;
  sub?: Phaser.GameObjects.Text;
  icon?: Phaser.GameObjects.Image;
  enabled = true;
  private o: ButtonOpts;
  private color: number;
  private pressed = false;
  private face: Phaser.GameObjects.Container;
  onClick?: () => void;

  constructor(scene: Phaser.Scene, x: number, y: number, o: ButtonOpts) {
    super(scene, x, y);
    this.o = o;
    this.color = o.color ?? C.green;
    this.onClick = o.onClick;
    this.face = scene.add.container(0, 0);
    this.bg = scene.add.image(0, 0, this.texFor(this.color));
    this.setBgOrigin();
    this.face.add(this.bg);
    const hasIcon = !!o.icon;
    const hasLabel = !!o.label;
    if (hasIcon) {
      const is = o.iconSize ?? Math.min(o.h * 0.7, 80);
      const ix = hasLabel && !o.round ? -o.w / 2 + is / 2 + 18 : 0;
      this.icon = scene.add.image(ix, 0, o.icon!).setDisplaySize(is, is);
      this.face.add(this.icon);
    }
    if (hasLabel) {
      const is = hasIcon && !o.round ? (o.iconSize ?? Math.min(o.h * 0.7, 80)) + 12 : 0;
      const size = o.size ?? Math.round(o.h * 0.38);
      this.label = txt(scene, is / 2, o.sub !== undefined ? -size * 0.35 : 0, o.label!, { size, font: 'ui' });
      if (o.round) this.label.setY(o.h / 2 + 4).setFontSize(size);
      this.face.add(this.label);
      if (o.sub !== undefined) {
        this.sub = txt(scene, is / 2, size * 0.62, o.sub, { size: o.subSize ?? Math.round(size * 0.62), color: '#fff6c8' });
        this.face.add(this.sub);
      }
    }
    this.add(this.face);
    const hitW = o.round ? o.w : o.w;
    const hitH = o.round ? o.w : o.h;
    this.setSize(hitW, hitH);
    this.setInteractive({ useHandCursor: true });
    this.on('pointerdown', () => {
      if (!this.enabled) {
        Audio.error();
        this.shake();
        return;
      }
      this.pressed = true;
      this.face.y = 4;
      this.face.setScale(0.96);
    });
    this.on('pointerup', () => {
      if (!this.pressed) return;
      this.pressed = false;
      this.face.y = 0;
      this.face.setScale(1);
      if (!this.o.silent) Audio.click();
      this.onClick?.();
    });
    this.on('pointerout', () => {
      this.pressed = false;
      this.face.y = 0;
      this.face.setScale(1);
    });
    this.on('pointerover', () => {
      if (this.enabled) this.face.setScale(1.03);
    });
    scene.add.existing(this);
  }

  private texFor(color: number) {
    return this.o.round ? roundTex(this.scene, this.o.w, color) : buttonTex(this.scene, this.o.w, this.o.h, color);
  }

  private setBgOrigin() {
    const pad = 6;
    if (this.o.round) {
      const d = this.o.w;
      this.bg.setOrigin(0.5, (d / 2 + 6) / this.bg.height);
    } else {
      this.bg.setOrigin(0.5, (pad + this.o.h / 2) / this.bg.height);
    }
  }

  setEnabled(b: boolean) {
    if (b === this.enabled) return this;
    this.enabled = b;
    this.bg.setTexture(this.texFor(b ? this.color : 0x6c6688));
    this.setBgOrigin();
    this.label?.setAlpha(b ? 1 : 0.75);
    this.icon?.setAlpha(b ? 1 : 0.7);
    return this;
  }

  setColor(color: number) {
    this.color = color;
    if (this.enabled) {
      this.bg.setTexture(this.texFor(color));
      this.setBgOrigin();
    }
    return this;
  }

  setLabel(s: string) {
    this.label?.setText(s);
    return this;
  }

  setSub(s: string) {
    if (!this.sub || !this.label) return this;
    this.sub.setText(s);
    const size = Number(this.label.style.fontSize.toString().replace('px', ''));
    this.label.setY(s ? -size * 0.35 : 0);
    this.sub.setVisible(!!s);
    return this;
  }

  shake() {
    this.scene.tweens.add({ targets: this.face, x: { from: -8, to: 0 }, duration: 260, ease: 'Elastic.easeOut' });
  }

  pulse() {
    this.scene.tweens.add({ targets: this.face, scale: { from: 1.12, to: 1 }, duration: 300, ease: 'Back.easeOut' });
  }
}

export function panel(scene: Phaser.Scene, x: number, y: number, w: number, h: number, style: PanelStyle = 'metal') {
  return scene.add.image(x, y, panelTex(scene, w, h, style)).setOrigin(0, 0);
}

export interface ModalOpts {
  title?: string;
  w: number;
  h: number;
  closable?: boolean;
  onClose?: () => void;
  dimAlpha?: number;
  titleColor?: string;
}

/** Centered pop-up window with a dimmed, input-blocking backdrop. */
export class Modal extends Phaser.GameObjects.Container {
  dim: Phaser.GameObjects.Rectangle;
  win: Phaser.GameObjects.Container;
  content: Phaser.GameObjects.Container;
  w: number;
  h: number;
  closing = false;
  private onCloseCb?: () => void;
  static open: Modal[] = [];

  constructor(scene: Phaser.Scene, o: ModalOpts) {
    const { width, height } = scene.scale;
    super(scene, 0, 0);
    this.w = o.w;
    this.h = o.h;
    this.onCloseCb = o.onClose;
    this.dim = scene.add.rectangle(0, 0, width, height, 0x0b0618, o.dimAlpha ?? 0.72).setOrigin(0, 0);
    this.dim.setInteractive();
    this.dim.on('pointerup', () => {
      if (o.closable !== false) this.close();
    });
    this.add(this.dim);
    this.win = scene.add.container(width / 2, height / 2);
    this.add(this.win);
    const bg = scene.add.image(0, 0, panelTex(scene, o.w, o.h, 'metal')).setOrigin(0.5);
    bg.setInteractive(); // swallow clicks on the window
    this.win.add(bg);
    this.content = scene.add.container(-o.w / 2, -o.h / 2);
    this.win.add(this.content);
    if (o.title) {
      const banner = scene.add.image(0, -o.h / 2 + 4, buttonTex(scene, Math.min(o.w - 160, Math.max(380, o.title.length * 34 + 120)), 84, 0x7b4dff));
      banner.setOrigin(0.5, (6 + 42) / banner.height);
      this.win.add(banner);
      this.win.add(txt(scene, 0, -o.h / 2 + 2, o.title, { size: 50, font: 'title', color: o.titleColor ?? '#ffffff' }));
    }
    if (o.closable !== false) {
      // Comfortable tap target on phones: never smaller than ~46 on-screen px, and
      // inset by its own half-size so it never pokes outside the window.
      const cs = Math.max(height > width ? 108 : 84, cssTarget(scene, 46));
      const close = new Button(scene, o.w / 2 - cs / 2 - 8, -o.h / 2 + cs / 2 + 8, { w: cs, h: cs, round: true, color: C.red, icon: 'icon:close', iconSize: Math.round(cs * 0.6), onClick: () => this.close() });
      this.win.add(close);
    }
    this.setDepth(1000 + Modal.open.length * 10);
    scene.add.existing(this);
    Modal.open.push(this);
    this.dim.setAlpha(0);
    this.win.setScale(0.6).setAlpha(0);
    scene.tweens.add({ targets: this.dim, alpha: 1, duration: 180 });
    scene.tweens.add({ targets: this.win, scale: this.fitScale(), alpha: 1, duration: 320, ease: 'Back.easeOut' });
    Audio.whoosh();
  }

  /** Shrink windows that are larger than the screen. */
  fitScale() {
    const { width, height } = this.scene.scale;
    return Math.min(1, (width - 40) / (this.w + 40), (height - 40) / (this.h + 70));
  }

  add_(o: Phaser.GameObjects.GameObject | Phaser.GameObjects.GameObject[]) {
    this.content.add(o);
    return this;
  }

  text(x: number, y: number, s: string, o: TextOpts = {}) {
    const t = txt(this.scene, x, y, s, o);
    this.content.add(t);
    return t;
  }

  close() {
    if (this.closing) return;
    this.closing = true;
    Modal.open = Modal.open.filter((m) => m !== this);
    this.scene.tweens.add({ targets: this.win, scale: this.win.scale * 0.8, alpha: 0, duration: 160, ease: 'Quad.easeIn' });
    this.scene.tweens.add({
      targets: this.dim,
      alpha: 0,
      duration: 180,
      onComplete: () => {
        this.onCloseCb?.();
        this.destroy();
      },
    });
  }

  private ownTweens: Phaser.Tweens.Tween[] = [];

  /** Register a looping tween that must die with this window (e.g. counters with no target). */
  own(t: Phaser.Tweens.Tween) {
    this.ownTweens.push(t);
    return t;
  }

  destroy(fromScene?: boolean) {
    if (this.scene && !fromScene) {
      // stop every tween that animates something inside this window
      const all: Phaser.GameObjects.GameObject[] = [];
      const walk = (o: Phaser.GameObjects.GameObject) => {
        all.push(o);
        if (o instanceof Phaser.GameObjects.Container) o.list.forEach(walk);
      };
      walk(this);
      this.scene.tweens.killTweensOf(all);
      this.ownTweens.forEach((t) => t.remove());
    }
    this.ownTweens = [];
    Modal.open = Modal.open.filter((m) => m !== this);
    super.destroy(fromScene);
  }

  static closeAll() {
    for (const m of [...Modal.open]) m.close();
  }

  static get anyOpen() {
    return Modal.open.length > 0;
  }
}

/** Simple segmented tab bar. */
export class Tabs extends Phaser.GameObjects.Container {
  buttons: Button[] = [];
  dots: Phaser.GameObjects.Container[] = [];
  index = 0;
  constructor(scene: Phaser.Scene, x: number, y: number, labels: string[], w: number, onChange: (i: number) => void) {
    super(scene, x, y);
    const portrait = scene.scale.height > scene.scale.width;
    // taller tab buttons on phones: a 70px tab scaled to ~36% of a phone is too small to hit
    const bh = portrait ? 124 : 70;
    const bw = Math.min(portrait ? 300 : 300, (w - (labels.length - 1) * 14) / labels.length);
    labels.forEach((l, i) => {
      const bx = (i - (labels.length - 1) / 2) * (bw + 14);
      const b = new Button(scene, bx, 0, {
        w: bw,
        h: bh,
        color: i === 0 ? C.green : 0x4a3a80,
        label: l,
        size: portrait ? (labels.length >= 5 ? 26 : 32) : 30,
        onClick: () => {
          this.select(i);
          onChange(i);
        },
      });
      this.buttons.push(b);
      this.add(b);
      // "there is something to collect here" badge, shown on the top-right corner
      const dot = scene.add.container(bx + bw / 2 - 20, -bh / 2 + 20);
      dot.add(scene.add.circle(0, 0, 19, 0xff4d4d).setStrokeStyle(5, C.ink));
      dot.add(txt(scene, 0, -2, '!', { size: 24, color: '#ffffff' }));
      dot.setVisible(false);
      this.dots.push(dot);
      this.add(dot);
    });
    scene.add.existing(this);
  }
  select(i: number) {
    this.index = i;
    this.buttons.forEach((b, j) => b.setColor(j === i ? C.green : 0x4a3a80));
  }
  /** Flag a tab as having an unclaimed reward. */
  setBadge(i: number, on: boolean) {
    this.dots[i]?.setVisible(on);
    return this;
  }
}
