import Phaser from 'phaser';
import { MutationId } from '../game/data';
import { Painter } from './painter';
import { PART_ART } from './parts';

export const partKey = (id: string, mut: MutationId | null = null) => (mut ? `part:${id}:${mut}` : `part:${id}`);

const baseCanvases = new Map<string, HTMLCanvasElement>();

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  return [c, ctx];
}

function drawBase(id: string): HTMLCanvasElement {
  const cached = baseCanvases.get(id);
  if (cached) return cached;
  const art = PART_ART[id];
  if (!art) throw new Error(`no art for part ${id}`);
  const [c, ctx] = makeCanvas(art.w, art.h);
  art.draw(new Painter(ctx));
  baseCanvases.set(id, c);
  return c;
}

function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function hash(str: string) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
  return h >>> 0;
}

/** Recolour a finished part for a mutation while keeping its shading and outline. */
function applyMutation(src: HTMLCanvasElement, mut: MutationId, id: string): HTMLCanvasElement {
  const w = src.width;
  const h = src.height;
  const [c, ctx] = makeCanvas(w, h);
  ctx.drawImage(src, 0, 0);
  const rnd = seeded(hash(id + mut));
  const overlay = (op: GlobalCompositeOperation, style: string | CanvasGradient, alpha = 1) => {
    ctx.save();
    ctx.globalCompositeOperation = op;
    ctx.globalAlpha = alpha;
    ctx.fillStyle = style;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  };
  const lin = (stops: [number, string][], x0 = 0, y0 = 0, x1 = w, y1 = h) => {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    for (const [o, col] of stops) g.addColorStop(o, col);
    return g;
  };
  switch (mut) {
    case 'golden':
      overlay('color', lin([[0, '#fff27a'], [0.5, '#ffc21a'], [1, '#e08a00']]));
      overlay('soft-light', lin([[0, '#ffffff'], [1, '#ffb000']]), 0.6);
      break;
    case 'crystal':
      overlay('color', lin([[0, '#b6fbff'], [0.5, '#7fd8ff'], [1, '#c3a6ff']]));
      overlay('screen', '#9fe9ff', 0.35);
      break;
    case 'shadow':
      overlay('color', '#7d4dff');
      overlay('multiply', '#4a3a6a', 0.85);
      break;
    case 'toxic':
      overlay('color', lin([[0, '#d4ff4a'], [1, '#38e05a']]));
      overlay('screen', '#5aff3a', 0.18);
      break;
    case 'rainbow':
      overlay(
        'color',
        lin(
          [
            [0, '#ff4f6d'],
            [0.2, '#ffb02e'],
            [0.4, '#f6ff4a'],
            [0.6, '#4dff9a'],
            [0.8, '#4fb2ff'],
            [1, '#c070ff'],
          ],
          0,
          0,
          w,
          h * 0.6,
        ),
      );
      overlay('screen', '#ffffff', 0.12);
      break;
  }
  // details clipped to the part
  ctx.save();
  ctx.globalCompositeOperation = 'source-atop';
  const p = new Painter(ctx);
  if (mut === 'golden' || mut === 'rainbow') {
    for (let i = 0; i < 7; i++) p.sparkle(rnd() * w, rnd() * h, 6 + rnd() * 9, 'rgba(255,255,255,0.9)');
  } else if (mut === 'crystal') {
    ctx.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx.lineWidth = 3;
    for (let i = 0; i < 9; i++) {
      const x = rnd() * w;
      const y = rnd() * h;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 20 + rnd() * 30, y + 30 + rnd() * 30);
      ctx.lineTo(x - 10 + rnd() * 20, y + 50 + rnd() * 30);
      ctx.stroke();
    }
    for (let i = 0; i < 5; i++) p.sparkle(rnd() * w, rnd() * h, 5 + rnd() * 6, 'rgba(255,255,255,0.95)');
  } else if (mut === 'toxic') {
    for (let i = 0; i < 12; i++) {
      ctx.fillStyle = `rgba(20,90,10,${0.18 + rnd() * 0.2})`;
      ctx.beginPath();
      ctx.arc(rnd() * w, rnd() * h, 4 + rnd() * 10, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (mut === 'shadow') {
    for (let i = 0; i < 6; i++) p.sparkle(rnd() * w, rnd() * h, 4 + rnd() * 5, 'rgba(210,170,255,0.8)');
  }
  ctx.restore();
  // mask back to the original silhouette
  ctx.save();
  ctx.globalCompositeOperation = 'destination-in';
  ctx.drawImage(src, 0, 0);
  ctx.restore();
  return c;
}

/** Ensures a texture for a part (optionally mutated) exists and returns its key. */
export function ensurePart(scene: Phaser.Scene, id: string, mut: MutationId | null = null): string {
  const key = partKey(id, mut);
  if (scene.textures.exists(key)) return key;
  const base = drawBase(id);
  const canvas = mut ? applyMutation(base, mut, id) : base;
  scene.textures.addCanvas(key, canvas);
  return key;
}

export function generateAllBaseParts(scene: Phaser.Scene) {
  for (const id of Object.keys(PART_ART)) ensurePart(scene, id);
}
