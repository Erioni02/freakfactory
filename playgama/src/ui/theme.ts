import Phaser from 'phaser';

export const C = {
  ink: 0x2a1838,
  inkCss: '#2a1838',
  bg: 0x160f27,
  panel: 0x2d2150,
  panelDark: 0x1f163a,
  panelLight: 0x3d2d6a,
  green: 0x5fdc4a,
  greenCss: '#7be04a',
  lime: 0x9dff5a,
  blue: 0x4f9dff,
  pink: 0xff5fa2,
  orange: 0xff9a3c,
  yellow: 0xffc928,
  red: 0xff4a5a,
  purple: 0x9b6bff,
  teal: 0x3fd0b0,
  grey: 0x8a86a6,
  white: 0xffffff,
  cash: '#ffd84a',
};

export const FONT = {
  title: '"Luckiest Guy", "Fredoka", sans-serif',
  ui: '"Fredoka", sans-serif',
};

export type TextOpts = {
  size?: number;
  color?: string;
  stroke?: string | null;
  strokeW?: number;
  font?: 'title' | 'ui';
  weight?: 500 | 700;
  align?: 'left' | 'center' | 'right';
  wrap?: number;
  shadow?: boolean;
  lineSpacing?: number;
};

export function txt(scene: Phaser.Scene, x: number, y: number, s: string, o: TextOpts = {}): Phaser.GameObjects.Text {
  const size = o.size ?? 32;
  const font = o.font ?? 'ui';
  const weight = font === 'title' ? '' : `${o.weight ?? 700} `;
  const style: Phaser.Types.GameObjects.Text.TextStyle = {
    fontFamily: FONT[font],
    fontSize: `${size}px`,
    color: o.color ?? '#ffffff',
    align: o.align ?? 'center',
    fontStyle: weight.trim() || undefined,
  };
  if (o.stroke !== null) {
    style.stroke = o.stroke ?? C.inkCss;
    style.strokeThickness = o.strokeW ?? Math.max(4, Math.round(size * 0.18));
  }
  if (o.wrap) style.wordWrap = { width: o.wrap, useAdvancedWrap: true };
  if (o.lineSpacing !== undefined) style.lineSpacing = o.lineSpacing;
  const t = scene.add.text(x, y, s, style).setOrigin(0.5);
  if (o.shadow !== false && o.stroke !== null) t.setShadow(0, Math.max(2, Math.round(size * 0.08)), 'rgba(20,8,40,0.55)', 0, true, false);
  return t;
}

export const hex = (n: number) => '#' + n.toString(16).padStart(6, '0');
