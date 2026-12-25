import Phaser from 'phaser';
import { INK, Painter, roundRectPath, tone, rgba } from '../art/painter';
import { hex } from './theme';

function canvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D, Painter] {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.ceil(w));
  c.height = Math.max(1, Math.ceil(h));
  const ctx = c.getContext('2d')!;
  return [c, ctx, new Painter(ctx)];
}

function add(scene: Phaser.Scene, key: string, c: HTMLCanvasElement) {
  if (!scene.textures.exists(key)) scene.textures.addCanvas(key, c);
  return key;
}

/** chunky 3D candy button background */
export function buttonTex(scene: Phaser.Scene, w: number, h: number, color: number): string {
  const key = `btn:${w}x${h}:${color.toString(16)}`;
  if (scene.textures.exists(key)) return key;
  const pad = 6;
  const lip = Math.max(6, Math.round(h * 0.1));
  const [c, ctx] = canvas(w + pad * 2, h + pad * 2 + lip);
  const base = hex(color);
  const r = Math.min(h * 0.32, 30);
  // drop shadow / lip
  ctx.fillStyle = tone(base, -0.45);
  ctx.beginPath();
  roundRectPath(ctx, pad, pad + lip, w, h, r);
  ctx.fill();
  const g = ctx.createLinearGradient(0, pad, 0, pad + h);
  g.addColorStop(0, tone(base, 0.28));
  g.addColorStop(0.5, base);
  g.addColorStop(1, tone(base, -0.12));
  ctx.fillStyle = g;
  ctx.beginPath();
  roundRectPath(ctx, pad, pad, w, h, r);
  ctx.fill();
  // top shine
  ctx.save();
  ctx.beginPath();
  roundRectPath(ctx, pad, pad, w, h, r);
  ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,0.28)';
  ctx.beginPath();
  roundRectPath(ctx, pad + 10, pad + 6, w - 20, h * 0.36, r * 0.7);
  ctx.fill();
  ctx.restore();
  ctx.lineWidth = 5;
  ctx.strokeStyle = INK;
  ctx.beginPath();
  roundRectPath(ctx, pad, pad, w, h + lip, r);
  ctx.stroke();
  ctx.beginPath();
  roundRectPath(ctx, pad, pad, w, h, r);
  ctx.stroke();
  return add(scene, key, c);
}

export type PanelStyle = 'metal' | 'dark' | 'card' | 'glass' | 'light';

export function panelTex(scene: Phaser.Scene, w: number, h: number, style: PanelStyle = 'metal', accent = 0x7be04a): string {
  w = Math.round(w);
  h = Math.round(h);
  const key = `panel:${style}:${w}x${h}:${accent.toString(16)}`;
  if (scene.textures.exists(key)) return key;
  const [c, ctx, p] = canvas(w, h + 10);
  const r = style === 'card' ? 22 : 30;
  const fills: Record<PanelStyle, [string, string]> = {
    metal: ['#3e2f6e', '#271c4a'],
    dark: ['#241a42', '#1a1232'],
    card: ['#4a3a80', '#372a66'],
    glass: ['rgba(40,28,80,0.92)', 'rgba(26,18,52,0.92)'],
    light: ['#fff6e2', '#f1dfc0'],
  };
  const [a, b] = fills[style];
  // shadow
  ctx.fillStyle = 'rgba(10,4,24,0.45)';
  ctx.beginPath();
  roundRectPath(ctx, 4, 10, w - 8, h - 4, r);
  ctx.fill();
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, a);
  g.addColorStop(1, b);
  ctx.fillStyle = g;
  ctx.beginPath();
  roundRectPath(ctx, 4, 4, w - 8, h - 8, r);
  ctx.fill();
  // inner bevel
  ctx.save();
  ctx.beginPath();
  roundRectPath(ctx, 4, 4, w - 8, h - 8, r);
  ctx.clip();
  ctx.strokeStyle = style === 'light' ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 6;
  ctx.beginPath();
  roundRectPath(ctx, 10, 10, w - 20, h - 20, r - 6);
  ctx.stroke();
  if (style === 'metal') {
    // subtle diagonal plate texture
    ctx.strokeStyle = 'rgba(255,255,255,0.025)';
    ctx.lineWidth = 14;
    for (let x = -h; x < w; x += 46) {
      ctx.beginPath();
      ctx.moveTo(x, h);
      ctx.lineTo(x + h, 0);
      ctx.stroke();
    }
  }
  ctx.restore();
  ctx.lineWidth = 6;
  ctx.strokeStyle = INK;
  ctx.beginPath();
  roundRectPath(ctx, 4, 4, w - 8, h - 8, r);
  ctx.stroke();
  if (style === 'metal') {
    for (const [x, y] of [
      [24, 24],
      [w - 24, 24],
      [24, h - 24],
      [w - 24, h - 24],
    ])
      p.circle(x, y, 6, '#8d84b8', { line: 3, shade: 2, gloss: undefined });
    void accent;
  }
  return add(scene, key, c);
}

/** circle badge / round icon button background */
export function roundTex(scene: Phaser.Scene, d: number, color: number): string {
  const key = `round:${d}:${color.toString(16)}`;
  if (scene.textures.exists(key)) return key;
  const lip = Math.round(d * 0.08);
  const [c, ctx] = canvas(d + 12, d + 12 + lip);
  const base = hex(color);
  const cx = (d + 12) / 2;
  ctx.fillStyle = tone(base, -0.45);
  ctx.beginPath();
  ctx.arc(cx, cx + lip, d / 2, 0, Math.PI * 2);
  ctx.fill();
  const g = ctx.createLinearGradient(0, 6, 0, d + 6);
  g.addColorStop(0, tone(base, 0.3));
  g.addColorStop(1, tone(base, -0.1));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx, cx, d / 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.3)';
  ctx.beginPath();
  ctx.ellipse(cx, cx - d * 0.22, d * 0.3, d * 0.14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = INK;
  ctx.beginPath();
  ctx.arc(cx, cx, d / 2, 0, Math.PI * 2);
  ctx.stroke();
  return add(scene, key, c);
}

/** slot cell for part icons */
export function cellTex(scene: Phaser.Scene, s: number, state: 'empty' | 'filled' | 'selected'): string {
  const key = `cell:${s}:${state}`;
  if (scene.textures.exists(key)) return key;
  const [c, ctx] = canvas(s + 12, s + 12);
  const r = s * 0.22;
  ctx.fillStyle = state === 'empty' ? 'rgba(10,4,24,0.35)' : state === 'selected' ? '#5a4796' : '#3a2c6a';
  ctx.beginPath();
  roundRectPath(ctx, 6, 6, s, s, r);
  ctx.fill();
  if (state !== 'empty') {
    const g = ctx.createRadialGradient(s / 2 + 6, s / 2, 4, s / 2 + 6, s / 2 + 6, s * 0.7);
    g.addColorStop(0, state === 'selected' ? 'rgba(157,255,90,0.35)' : 'rgba(255,255,255,0.12)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fill();
  }
  ctx.lineWidth = state === 'selected' ? 7 : 4;
  ctx.strokeStyle = state === 'selected' ? '#9dff5a' : state === 'empty' ? 'rgba(160,140,220,0.35)' : INK;
  if (state === 'empty') ctx.setLineDash([10, 8]);
  ctx.beginPath();
  roundRectPath(ctx, 6, 6, s, s, r);
  ctx.stroke();
  return add(scene, key, c);
}

// ---------------------------------------------------------------- icons

type IconDraw = (p: Painter, ctx: CanvasRenderingContext2D) => void;

const ICONS: Record<string, IconDraw> = {
  belt: (p) => {
    p.roundRect(8, 44, 80, 30, 15, '#5d5870', { gloss: undefined, shade: 4 });
    for (const x of [24, 48, 72]) p.circle(x, 59, 8, '#c9d1e0', { line: 4, shade: 2, gloss: undefined });
    p.shape(p.path((q) => { q.moveTo(30, 12); q.lineTo(58, 12); q.lineTo(58, 2); q.lineTo(80, 22); q.lineTo(58, 42); q.lineTo(58, 32); q.lineTo(30, 32); q.closePath(); }), '#ffc928', { shade: 3, line: 5, gloss: undefined });
  },
  spawn: (p) => {
    p.roundRect(22, 6, 52, 34, 8, '#7c86a0', { shade: 4, gloss: undefined });
    p.roundRect(32, 36, 32, 16, 4, '#5d5870', { shade: 2, gloss: undefined });
    p.circle(48, 72, 18, '#7be04a', { shade: 4 });
    p.dot(42, 68, 4, INK);
    p.dot(54, 68, 4, INK);
  },
  luck: (p) => {
    p.circle(48, 50, 40, '#14402e', { shade: 0, gloss: undefined });
    const ctx = p.ctx;
    ctx.save();
    ctx.strokeStyle = 'rgba(125,255,154,0.5)';
    ctx.lineWidth = 3;
    for (const r of [14, 26]) {
      ctx.beginPath();
      ctx.arc(48, 50, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(125,255,154,0.45)';
    ctx.beginPath();
    ctx.moveTo(48, 50);
    ctx.arc(48, 50, 38, -1.4, -0.4);
    ctx.fill();
    ctx.restore();
    p.dot(66, 36, 6, '#ffd23f');
    p.dot(34, 62, 5, '#ff5fa2');
    p.dot(58, 70, 4, '#4fb2ff');
    p.stroke((q) => q.arc(48, 50, 40, 0, Math.PI * 2), 6);
  },
  mutation: (p) => {
    const ctx = p.ctx;
    for (const [col, ph] of [
      ['#ff5fa2', 0],
      ['#4fb2ff', Math.PI],
    ] as const) {
      p.stroke((q) => {
        for (let y = 8; y <= 88; y += 2) {
          const x = 48 + Math.sin(y / 12 + ph) * 24;
          if (y === 8) q.moveTo(x, y);
          else q.lineTo(x, y);
        }
      }, 14, INK);
      p.stroke((q) => {
        for (let y = 8; y <= 88; y += 2) {
          const x = 48 + Math.sin(y / 12 + ph) * 24;
          if (y === 8) q.moveTo(x, y);
          else q.lineTo(x, y);
        }
      }, 7, col);
    }
    ctx.save();
    for (let y = 14; y < 86; y += 12) {
      const x1 = 48 + Math.sin(y / 12) * 24;
      const x2 = 48 + Math.sin(y / 12 + Math.PI) * 24;
      p.stroke((q) => { q.moveTo(x1, y); q.lineTo(x2, y); }, 4, '#fff4c2');
    }
    ctx.restore();
  },
  income: (p) => {
    for (let i = 0; i < 4; i++) p.ellipse(48, 76 - i * 14, 32, 12, '#ffc928', { shade: 3, line: 5, gloss: undefined, shadeColor: '#e08a00' });
    p.circle(62, 30, 22, '#ffd84a', { line: 5, shade: 4, shadeColor: '#e08a00' });
    const ctx = p.ctx;
    ctx.fillStyle = '#b86200';
    ctx.font = 'bold 28px Fredoka, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('$', 62, 32);
  },
  bins: (p) => {
    p.roundRect(12, 34, 72, 54, 8, '#c98b4f', {
      gloss: undefined,
      inside: (pp) => {
        pp.ctx.fillStyle = tone('#c98b4f', -0.25);
        pp.ctx.fillRect(0, 52, 96, 6);
        pp.ctx.fillRect(0, 70, 96, 6);
      },
    });
    p.circle(34, 28, 16, '#7be04a', { shade: 3 });
    p.circle(62, 24, 14, '#ff7eb6', { shade: 3 });
    p.roundRect(8, 30, 80, 16, 6, '#a86d3a', { gloss: undefined, shade: 3 });
  },
  claw: (p) => {
    p.roundRect(40, 2, 16, 34, 4, '#9aa3b8', { gloss: undefined, shade: 2 });
    p.roundRect(26, 30, 44, 20, 8, '#ffc928', { gloss: undefined, shade: 3 });
    for (const s of [-1, 1]) {
      p.stroke((q) => { q.moveTo(48 + s * 14, 48); q.quadraticCurveTo(48 + s * 34, 66, 48 + s * 18, 88); }, 14, INK);
      p.stroke((q) => { q.moveTo(48 + s * 14, 48); q.quadraticCurveTo(48 + s * 34, 66, 48 + s * 18, 88); }, 6, '#c9d1e0');
    }
  },
  night: (p) => {
    const moon = p.path((q) => {
      q.arc(46, 50, 36, Math.PI * 0.25, Math.PI * 1.75, false);
      q.bezierCurveTo(52, 20, 52, 80, 71.5, 75.5);
      q.closePath();
    });
    p.shape(moon, '#ffe58a', { gloss: [30, 40, 6, 12, 0] });
    p.sparkle(76, 20, 10, '#ffffff');
    p.sparkle(84, 48, 6, '#ffffff');
  },
  book: (p) => {
    p.roundRect(14, 10, 68, 80, 10, '#c070ff', { gloss: [34, 22, 10, 5, 0] });
    p.roundRect(14, 76, 68, 14, 5, '#fff6e2', { gloss: undefined, shade: 2 });
    p.eye(50, 44, 18, { iris: '#7be04a', look: [0.2, 0.2], line: 5 });
  },
  wrench: (p) => {
    const ctx = p.ctx;
    ctx.save();
    ctx.translate(48, 48);
    ctx.rotate(-Math.PI / 4);
    p.roundRect(-9, -14, 18, 58, 8, '#c9d1e0', { gloss: undefined, shade: 3 });
    const head = p.path((q) => {
      q.moveTo(-22, -24);
      q.bezierCurveTo(-26, -50, 26, -50, 22, -24);
      q.lineTo(9, -10);
      q.lineTo(-9, -10);
      q.closePath();
    });
    p.shape(head, '#c9d1e0', { shade: 3, gloss: undefined });
    p.roundRect(-7, -48, 14, 22, 3, '#3d2d6a', { gloss: undefined, shade: 0, line: 4 });
    ctx.restore();
    p.circle(70, 70, 16, '#ffc928', { shade: 3 });
  },
  gear: (p) => {
    const g = p.path((q) => {
      const n = 8;
      for (let i = 0; i < n * 2; i++) {
        const a = (i / (n * 2)) * Math.PI * 2;
        const r = i % 2 === 0 ? 42 : 32;
        const a2 = a + Math.PI / (n * 2);
        if (i === 0) q.moveTo(48 + Math.cos(a) * r, 48 + Math.sin(a) * r);
        else q.lineTo(48 + Math.cos(a) * r, 48 + Math.sin(a) * r);
        q.lineTo(48 + Math.cos(a2) * r, 48 + Math.sin(a2) * r);
      }
      q.closePath();
    });
    p.shape(g, '#c9d1e0', { shade: 4, gloss: undefined });
    p.circle(48, 48, 13, '#3d2d6a', { line: 5, shade: 0, gloss: undefined });
  },
  tv: (p) => {
    p.roundRect(8, 16, 80, 62, 14, '#ff5fa2', { gloss: [24, 24, 10, 4, 0] });
    p.roundRect(18, 26, 60, 42, 8, '#2a1838', { gloss: undefined, shade: 0, line: 4 });
    p.shape(p.path((q) => { q.moveTo(40, 34); q.lineTo(60, 47); q.lineTo(40, 60); q.closePath(); }), '#ffffff', { shade: 0, line: 3, gloss: undefined });
    p.stroke((q) => { q.moveTo(36, 6); q.lineTo(48, 16); q.lineTo(60, 6); }, 5);
  },
  music: (p) => {
    p.stroke((q) => { q.moveTo(38, 70); q.lineTo(38, 18); q.lineTo(76, 10); q.lineTo(76, 62); }, 13, INK);
    p.stroke((q) => { q.moveTo(38, 70); q.lineTo(38, 18); q.lineTo(76, 10); q.lineTo(76, 62); }, 5, '#ffffff');
    p.ellipse(28, 72, 14, 11, '#ffffff', { shade: 3 });
    p.ellipse(66, 64, 14, 11, '#ffffff', { shade: 3 });
  },
  sfx: (p) => {
    p.shape(p.path((q) => { q.moveTo(12, 36); q.lineTo(30, 36); q.lineTo(52, 16); q.lineTo(52, 80); q.lineTo(30, 60); q.lineTo(12, 60); q.closePath(); }), '#ffffff', { shade: 4, gloss: undefined });
    p.stroke((q) => q.arc(54, 48, 18, -0.8, 0.8), 6, '#ffffff');
    p.stroke((q) => q.arc(54, 48, 32, -0.8, 0.8), 6, '#ffffff');
  },
  flask: (p) => {
    const f = p.path((q) => {
      q.moveTo(38, 8);
      q.lineTo(58, 8);
      q.lineTo(58, 36);
      q.lineTo(84, 80);
      q.quadraticCurveTo(88, 90, 76, 90);
      q.lineTo(20, 90);
      q.quadraticCurveTo(8, 90, 12, 80);
      q.lineTo(38, 36);
      q.closePath();
    });
    p.shape(f, '#dff8ff', {
      shade: 0,
      gloss: undefined,
      inside: (pp) => {
        pp.ctx.fillStyle = '#7be04a';
        pp.ctx.fillRect(0, 58, 96, 40);
        pp.ctx.fillStyle = tone('#7be04a', 0.35);
        pp.ctx.fillRect(0, 58, 96, 6);
        pp.dot(40, 74, 5, 'rgba(255,255,255,0.8)');
        pp.dot(58, 80, 3, 'rgba(255,255,255,0.8)');
      },
    });
    p.roundRect(32, 2, 32, 10, 4, '#9aa3b8', { gloss: undefined, shade: 0, line: 4 });
  },
  atom: (p) => {
    // nucleus
    p.circle(48, 48, 12, '#c070ff', { shadeColor: '#7a3fb8', shade: 4 });
    // three elliptical orbits
    p.stroke((q) => q.ellipse(48, 48, 34, 14, 0, 0, Math.PI * 2), 4, '#dff8ff');
    p.stroke((q) => q.ellipse(48, 48, 34, 14, Math.PI / 3, 0, Math.PI * 2), 4, '#dff8ff');
    p.stroke((q) => q.ellipse(48, 48, 34, 14, -Math.PI / 3, 0, Math.PI * 2), 4, '#dff8ff');
  },
  head: (p) => {
    p.circle(48, 50, 34, '#7be04a', { shade: 5 });
    p.eye(48, 44, 14, { iris: '#ff5fa2', line: 4 });
    p.smile(48, 66, 24, 8, 4);
  },
  body: (p) => {
    p.ellipse(48, 52, 28, 36, '#ffcf5c', { shade: 5 });
    p.ellipse(20, 50, 8, 16, '#ffcf5c', { shade: 3, gloss: undefined });
    p.ellipse(76, 50, 8, 16, '#ffcf5c', { shade: 3, gloss: undefined });
  },
  legs: (p) => {
    p.roundRect(28, 10, 16, 56, 8, '#ff9a62', { gloss: undefined, shade: 3 });
    p.roundRect(52, 10, 16, 56, 8, '#ff9a62', { gloss: undefined, shade: 3 });
    p.ellipse(32, 76, 18, 10, '#fff1d6', { shade: 3, gloss: undefined });
    p.ellipse(64, 76, 18, 10, '#fff1d6', { shade: 3, gloss: undefined });
  },
  close: (p) => {
    p.stroke((q) => { q.moveTo(26, 26); q.lineTo(70, 70); q.moveTo(70, 26); q.lineTo(26, 70); }, 20, INK);
    p.stroke((q) => { q.moveTo(26, 26); q.lineTo(70, 70); q.moveTo(70, 26); q.lineTo(26, 70); }, 9, '#ffffff');
  },
  trophy: (p) => {
    p.roundRect(30, 70, 36, 18, 4, '#7a5230', { gloss: undefined, shade: 3 });
    p.roundRect(42, 52, 12, 22, 3, '#ffc928', { gloss: undefined, shade: 2 });
    p.stroke((q) => q.arc(22, 30, 14, Math.PI * 0.5, Math.PI * 1.5), 7);
    p.stroke((q) => q.arc(74, 30, 14, -Math.PI * 0.5, Math.PI * 0.5), 7);
    p.shape(p.path((q) => { q.moveTo(20, 12); q.lineTo(76, 12); q.bezierCurveTo(76, 50, 60, 58, 48, 58); q.bezierCurveTo(36, 58, 20, 50, 20, 12); q.closePath(); }), '#ffc928', { gloss: [34, 22, 6, 10, 0], shadeColor: '#e08a00' });
    p.sparkle(48, 30, 9, '#fff8c8');
  },
  sell: (p) => {
    p.circle(48, 48, 38, '#ffc928', { shadeColor: '#e08a00' });
    const ctx = p.ctx;
    ctx.fillStyle = '#b86200';
    ctx.font = 'bold 46px Fredoka, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('$', 48, 52);
  },
  pod: (p) => {
    p.roundRect(14, 66, 68, 22, 6, '#5d5870', { gloss: undefined, shade: 3 });
    const d = p.path((q) => { q.moveTo(20, 68); q.lineTo(20, 40); q.bezierCurveTo(20, 2, 76, 2, 76, 40); q.lineTo(76, 68); q.closePath(); });
    p.shape(d, rgba('#9fe9ff', 0.55), { shade: 0, gloss: [36, 26, 5, 14, 0] });
  },
  storm: (p) => {
    p.shape(p.path((q) => { q.moveTo(56, 4); q.lineTo(20, 52); q.lineTo(44, 52); q.lineTo(34, 92); q.lineTo(76, 38); q.lineTo(50, 38); q.closePath(); }), '#fff36a', { gloss: undefined, shade: 4 });
  },
  gift: (p) => {
    // box
    p.roundRect(14, 42, 68, 48, 6, '#ff5fa2', { gloss: undefined, shade: 4 });
    // lid
    p.roundRect(10, 26, 76, 22, 6, '#ff7eb6', { gloss: [30, 32, 12, 6, 0], shade: 3 });
    // ribbon (vertical stripe)
    p.roundRect(42, 28, 12, 60, 3, '#ffd84a', { gloss: undefined, shade: 2 });
    // bow
    p.ellipse(33, 18, 18, 11, '#ffd84a', { shade: 3 });
    p.ellipse(63, 18, 18, 11, '#ffd84a', { shade: 3 });
    p.circle(48, 20, 8, '#ffc928', { shade: 2 });
  },
  share: (p) => {
    // tray
    p.stroke((q) => { q.moveTo(26, 48); q.lineTo(26, 84); q.lineTo(70, 84); q.lineTo(70, 48); }, 8, INK);
    p.stroke((q) => { q.moveTo(26, 48); q.lineTo(26, 84); q.lineTo(70, 84); q.lineTo(70, 48); }, 4, '#ffffff');
    // arrow up out of the tray
    p.stroke((q) => { q.moveTo(48, 62); q.lineTo(48, 14); }, 9, INK);
    p.shape(p.path((q) => { q.moveTo(48, 6); q.lineTo(70, 34); q.lineTo(26, 34); q.closePath(); }), '#ffffff', { shade: 2, line: 4, gloss: undefined });
  },
};

export const ICON_SIZE = 96;

export function makeIcons(scene: Phaser.Scene) {
  for (const [name, draw] of Object.entries(ICONS)) {
    const key = `icon:${name}`;
    if (scene.textures.exists(key)) continue;
    const [c, ctx, p] = canvas(ICON_SIZE, ICON_SIZE);
    draw(p, ctx);
    scene.textures.addCanvas(key, c);
  }
}
