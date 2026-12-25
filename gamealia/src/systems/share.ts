// Shareable creature card.
//
// Renders the player's freak onto an offscreen canvas and hands the PNG to the
// browser's native share sheet when the platform supports sharing files; on
// desktop (or any browser without file sharing) it falls back to a download.
// No accounts, no uploads and no invented statistics — it only ever shares the
// creature the player actually made.

import Phaser from 'phaser';
import { creatureHeight, CreatureLike } from '../art/CreatureView';
import { PART_ART } from '../art/parts';
import { ensurePart, partKey } from '../art/textures';
import { MUTATION_BY_ID, RARITIES, Rarity } from '../game/data';
import { creatureName, creatureRarity } from '../game/economy';

export type ShareableCreature = CreatureLike;

const W = 1080;
const H = 1350;

function roundRectPath(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

const css = (n: number) => '#' + n.toString(16).padStart(6, '0');

function drawCreature(ctx: CanvasRenderingContext2D, scene: Phaser.Scene, c: ShareableCreature, cx: number, groundY: number, boxH: number) {
  const l = PART_ART[c.legs];
  const b = PART_ART[c.body];
  const h = PART_ART[c.head];
  const scale = boxH / creatureHeight(c);
  const hipY = -(l.ay2! - l.ay);
  const neckY = hipY - (b.ay2! - b.ay);
  const put = (id: string, ax: number, _ay: number, wy: number) => {
    const img = scene.textures.get(partKey(id, c.mut)).getSourceImage() as HTMLCanvasElement;
    ctx.drawImage(img, cx - ax * scale, groundY + wy * scale, img.width * scale, img.height * scale);
  };
  put(c.legs, l.ax, l.ay2!, 0);
  put(c.body, b.ax, b.ay2!, hipY);
  put(c.head, h.ax, h.ay, neckY);
}

/** Optional extra context that makes the card feel like a genuine achievement. */
export interface ShareMeta {
  /** first-time discovery → adds a NEW! tag */
  isNew?: boolean;
  /** the named secret this freak completed, if any */
  secretName?: string;
  /** current FREAKDEX progress, if known */
  found?: number;
  total?: number;
}

function pill(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string,
  stroke?: string,
) {
  roundRectPath(ctx, x - w / 2, y - h / 2, w, h, h / 2);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.lineWidth = 4;
    ctx.strokeStyle = stroke;
    ctx.stroke();
  }
}

/** Draw the full 1080x1350 share card and return the canvas. */
export function renderCreatureCard(scene: Phaser.Scene, c: ShareableCreature, meta: ShareMeta = {}): HTMLCanvasElement {
  // make sure every part (including its mutated variant) has a texture
  ensurePart(scene, c.head, c.mut);
  ensurePart(scene, c.body, c.mut);
  ensurePart(scene, c.legs, c.mut);

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;
  const r = creatureRarity(c.head, c.body, c.legs);
  const mut = c.mut ? MUTATION_BY_ID[c.mut] : null;
  // a mutation drives the accent so the card reads as that variant at a glance
  const accent = mut ? mut.css : r === Rarity.Secret ? '#fff3a0' : RARITIES[r].css;
  const accentHex = mut ? mut.color : r === Rarity.Secret ? 0xfff3a0 : RARITIES[r].color;
  const rarityText = r === Rarity.Secret ? 'SECRET' : RARITIES[r].name.toUpperCase();

  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#2f2158');
  bg.addColorStop(0.55, '#231842');
  bg.addColorStop(1, '#170f2c');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // faint diagonal pinstripes so the flat background has a little texture
  ctx.save();
  ctx.translate(W / 2, H / 2);
  ctx.rotate(-Math.PI / 9);
  ctx.fillStyle = 'rgba(255,255,255,0.035)';
  for (let x = -W; x < W; x += 96) ctx.fillRect(x, -H, 34, H * 2);
  ctx.restore();

  const glow = ctx.createRadialGradient(W / 2, 700, 40, W / 2, 700, 580);
  glow.addColorStop(0, `${accent}66`);
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = `${accent}cc`;
  ctx.lineWidth = 12;
  roundRectPath(ctx, 26, 26, W - 52, H - 52, 48);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#9dff5a';
  ctx.font = '700 40px Fredoka, sans-serif';
  ctx.fillText('FREAK FACTORY', W / 2, 118);

  drawCreature(ctx, scene, c, W / 2, 900, 600);

  // rarity chip under the wordmark
  ctx.font = '700 40px Fredoka, sans-serif';
  const chipW = Math.max(240, ctx.measureText(rarityText).width + 90);
  pill(ctx, W / 2, 184, chipW, 66, `${accent}22`, accent);
  ctx.fillStyle = accent;
  ctx.fillText(rarityText, W / 2, 198);

  // a completed secret recipe gets a golden banner
  if (meta.secretName) {
    const label = `SECRET COMPLETE  •  ${meta.secretName.toUpperCase()}`;
    ctx.font = '700 32px Fredoka, sans-serif';
    const sw = ctx.measureText(label).width + 80;
    pill(ctx, W / 2, 268, sw, 56, 'rgba(255,243,160,0.18)', '#fff3a0');
    ctx.fillStyle = '#fff3a0';
    ctx.fillText(label, W / 2, 280);
  }

  // first-time discovery tag
  if (meta.isNew) {
    ctx.save();
    ctx.translate(W - 96, 96);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = '#9dff5a';
    roundRectPath(ctx, -140, -34, 280, 68, 16);
    ctx.fill();
    ctx.fillStyle = '#1b1230';
    ctx.font = '400 42px "Luckiest Guy", Fredoka, sans-serif';
    ctx.fillText('NEW!', 0, 14);
    ctx.restore();
  }

  // name plate
  const name = creatureName(c.head, c.body, c.legs);
  ctx.font = '400 82px "Luckiest Guy", Fredoka, sans-serif';
  const plateW = Math.min(W - 140, Math.max(520, ctx.measureText(name).width + 140));
  roundRectPath(ctx, W / 2 - plateW / 2, 986, plateW, 118, 34);
  ctx.fillStyle = 'rgba(0,0,0,0.30)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.18)';
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.fillText(name, W / 2, 1058);

  // mutation line (or a quiet "no mutation" note)
  if (mut) {
    ctx.fillStyle = mut.css;
    ctx.font = '700 44px Fredoka, sans-serif';
    ctx.fillText(`${mut.name.toUpperCase()} MUTATION  x${mut.mult}`, W / 2, 1152);
  } else {
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.font = '700 36px Fredoka, sans-serif';
    ctx.fillText('A TOTALLY NORMAL FREAK', W / 2, 1148);
  }

  // collection progress bar
  if (meta.total && meta.found !== undefined) {
    const barW = 620;
    const barX = W / 2 - barW / 2;
    const barY = 1210;
    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    roundRectPath(ctx, barX, barY, barW, 18, 9);
    ctx.fill();
    const frac = Math.max(0, Math.min(1, meta.found / meta.total));
    ctx.fillStyle = css(accentHex);
    if (frac > 0) {
      roundRectPath(ctx, barX, barY, Math.max(18, barW * frac), 18, 9);
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(255,255,255,0.78)';
    ctx.font = '700 30px Fredoka, sans-serif';
    ctx.fillText(`FREAKDEX  ${meta.found} / ${meta.total}`, W / 2, 1276);
  } else {
    ctx.fillStyle = 'rgba(255,255,255,0.62)';
    ctx.font = '700 32px Fredoka, sans-serif';
    ctx.fillText('fuse your own freaks', W / 2, H - 66);
  }
  return canvas;
}

/** Share (or save) the creature card. Returns false if the player cancelled. */
export async function shareCreatureCard(scene: Phaser.Scene, c: ShareableCreature, meta: ShareMeta = {}): Promise<boolean> {
  const canvas = renderCreatureCard(scene, c, meta);
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob((b) => resolve(b), 'image/png'));
  if (!blob) return false;
  const name = creatureName(c.head, c.body, c.legs);
  const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean };
  if (typeof nav.share === 'function' && nav.canShare) {
    const file = new File([blob], 'freak-factory.png', { type: 'image/png' });
    const data = { files: [file], title: name, text: `I made ${name} in Freak Factory!` } as unknown as ShareData;
    if (nav.canShare(data)) {
      try {
        await nav.share(data);
        return true;
      } catch {
        return false; // the player dismissed the share sheet
      }
    }
  }
  // desktop / unsupported browsers: save the image instead
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${name.replace(/[^a-z0-9]+/gi, '-').toLowerCase() || 'freak'}-freak-factory.png`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 2000);
  return true;
}
