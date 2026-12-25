import Phaser from 'phaser';
import { INK, Painter, roundRectPath, tone, rgba } from './painter';

function canvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D, Painter] {
  const c = document.createElement('canvas');
  c.width = Math.ceil(w);
  c.height = Math.ceil(h);
  const ctx = c.getContext('2d')!;
  return [c, ctx, new Painter(ctx)];
}

function put(scene: Phaser.Scene, key: string, c: HTMLCanvasElement) {
  if (scene.textures.exists(key)) scene.textures.remove(key);
  scene.textures.addCanvas(key, c);
}

function hazard(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, step = 34) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.fillStyle = '#ffc928';
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#2a1838';
  for (let i = -h; i < w + h; i += step) {
    ctx.beginPath();
    ctx.moveTo(x + i, y + h);
    ctx.lineTo(x + i + step / 2, y + h);
    ctx.lineTo(x + i + step / 2 + h, y);
    ctx.lineTo(x + i + h, y);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

/** Full-screen lab wall. Re-generated per orientation. */
export function makeBackground(scene: Phaser.Scene, w: number, h: number): string {
  const key = `bg:${w}x${h}`;
  if (scene.textures.exists(key)) return key;
  const [c, ctx, p] = canvas(w, h);
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#2f2158');
  g.addColorStop(0.55, '#231842');
  g.addColorStop(1, '#170f2c');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  // wall tiles
  const ts = 120;
  for (let y = 0; y < h; y += ts) {
    for (let x = (y / ts) % 2 ? -ts / 2 : 0; x < w; x += ts) {
      ctx.fillStyle = `rgba(255,255,255,${0.018 + ((x * 7 + y * 13) % 5) * 0.004})`;
      ctx.fillRect(x + 3, y + 3, ts - 6, ts - 6);
    }
  }
  ctx.strokeStyle = 'rgba(0,0,0,0.18)';
  ctx.lineWidth = 3;
  for (let y = 0; y < h; y += ts) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  // glowing spots behind things
  const spot = (x: number, y: number, r: number, col: string, a: number) => {
    const rg = ctx.createRadialGradient(x, y, 0, x, y, r);
    rg.addColorStop(0, rgba(col, a));
    rg.addColorStop(1, rgba(col, 0));
    ctx.fillStyle = rg;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  };
  spot(w * 0.25, h * 0.55, w * 0.35, '#7be04a', 0.1);
  spot(w * 0.78, h * 0.6, w * 0.35, '#c070ff', 0.1);
  spot(w * 0.5, h * 0.18, w * 0.4, '#4fe0c8', 0.08);
  // pipes along the top
  const pipe = (y: number, col: string, r: number) => {
    ctx.fillStyle = INK;
    ctx.fillRect(0, y - r - 4, w, r * 2 + 8);
    const pg = ctx.createLinearGradient(0, y - r, 0, y + r);
    pg.addColorStop(0, tone(col, 0.35));
    pg.addColorStop(0.45, col);
    pg.addColorStop(1, tone(col, -0.35));
    ctx.fillStyle = pg;
    ctx.fillRect(0, y - r, w, r * 2);
    for (let x = 140; x < w; x += 360) {
      ctx.fillStyle = INK;
      ctx.fillRect(x - 4, y - r - 10, 40, r * 2 + 20);
      ctx.fillStyle = tone(col, -0.15);
      ctx.fillRect(x, y - r - 6, 32, r * 2 + 12);
      ctx.fillStyle = 'rgba(255,255,255,0.25)';
      ctx.fillRect(x + 4, y - r - 4, 6, r * 2 + 8);
    }
  };
  pipe(26, '#3fbfa0', 12);
  pipe(64, '#6b5aa6', 8);
  // floor
  const fy = h - 26;
  ctx.fillStyle = '#120b22';
  ctx.fillRect(0, fy, w, 26);
  hazard(ctx, 0, fy, w, 12, 40);
  void p;
  put(scene, key, c);
  return key;
}

export function makeLabTextures(scene: Phaser.Scene) {
  // ------- belt surface tile (scrolls) -------
  {
    const [c, ctx] = canvas(128, 60);
    const g = ctx.createLinearGradient(0, 0, 0, 60);
    g.addColorStop(0, '#4a4366');
    g.addColorStop(0.5, '#38314f');
    g.addColorStop(1, '#2a2440');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 60);
    for (const x of [0, 64]) {
      ctx.fillStyle = '#24203a';
      ctx.fillRect(x, 0, 8, 60);
      ctx.fillStyle = 'rgba(255,255,255,0.12)';
      ctx.fillRect(x + 8, 0, 3, 60);
    }
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.fillRect(0, 4, 128, 3);
    put(scene, 'belt:surface', c);
  }
  // ------- roller -------
  {
    const [c, , p] = canvas(52, 52);
    p.circle(26, 26, 21, '#8d84b8', { line: 5, shade: 4, gloss: undefined });
    p.stroke((q) => { q.moveTo(26, 9); q.lineTo(26, 43); q.moveTo(9, 26); q.lineTo(43, 26); }, 4, '#4a4366');
    p.circle(26, 26, 6, '#c9d1e0', { line: 3, shade: 0, gloss: undefined });
    put(scene, 'belt:roller', c);
  }
  // ------- spawner pipe -------
  {
    const [c, ctx, p] = canvas(240, 300);
    const col = '#3fbfa0';
    // vertical pipe coming from the ceiling
    p.roundRect(70, -20, 100, 190, 16, col, {
      gloss: [96, 60, 8, 50, 0],
      inside: (pp) => {
        pp.ctx.fillStyle = tone(col, -0.25);
        pp.ctx.fillRect(60, 40, 120, 12);
      },
    });
    // nozzle
    const noz = p.path((q) => {
      q.moveTo(50, 160);
      q.lineTo(190, 160);
      q.lineTo(172, 232);
      q.lineTo(68, 232);
      q.closePath();
    });
    p.shape(noz, '#8d84b8', { gloss: [80, 176, 10, 20, 0.2] });
    p.roundRect(40, 150, 160, 30, 12, '#6b5aa6', { gloss: undefined, shade: 4 });
    p.roundRect(62, 226, 116, 18, 8, '#4a4366', { gloss: undefined, shade: 3 });
    // dark opening
    ctx.fillStyle = '#120a1e';
    ctx.beginPath();
    ctx.ellipse(120, 240, 50, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    // warning lamp
    p.circle(206, 120, 18, '#ff4a5a', { shade: 4 });
    p.roundRect(196, 134, 20, 24, 4, '#4a4366', { gloss: undefined, shade: 2 });
    // label plate
    p.roundRect(82, 76, 76, 40, 8, '#fff6e2', { gloss: undefined, shade: 3 });
    ctx.fillStyle = INK;
    ctx.font = 'bold 22px Fredoka, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('PARTS', 120, 97);
    put(scene, 'mach:spawner', c);
  }
  // ------- recycler -------
  {
    const [c, ctx, p] = canvas(250, 300);
    const body = p.path((q) => {
      q.moveTo(20, 80);
      q.lineTo(230, 80);
      q.lineTo(206, 290);
      q.lineTo(44, 290);
      q.closePath();
    });
    p.shape(body, '#6b5aa6', {
      gloss: [70, 130, 10, 40, 0.1],
      inside: (pp) => {
        hazard(pp.ctx, 0, 236, 250, 26, 30);
      },
    });
    // hopper mouth
    ctx.fillStyle = '#120a1e';
    ctx.beginPath();
    ctx.ellipse(125, 84, 100, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    // teeth
    for (let i = 0; i < 7; i++) {
      const x = 44 + i * 27;
      p.shape(p.path((q) => { q.moveTo(x, 80); q.lineTo(x + 22, 80); q.lineTo(x + 11, 104); q.closePath(); }), '#e6eaf5', { shade: 2, line: 4, gloss: undefined });
    }
    p.stroke((q) => q.ellipse(125, 82, 104, 20, 0, 0, Math.PI * 2), 8);
    p.roundRect(60, 140, 130, 60, 12, '#2a1838', { gloss: undefined, shade: 0 });
    ctx.fillStyle = '#9dff5a';
    ctx.font = 'bold 26px Fredoka, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('RECYCLE', 125, 170);
    put(scene, 'mach:recycler', c);
  }
  // ------- claw -------
  {
    const [c, , p] = canvas(120, 150);
    p.roundRect(50, 0, 20, 60, 6, '#9aa3b8', { gloss: undefined, shade: 3 });
    p.roundRect(26, 52, 68, 30, 12, '#ffc928', { gloss: [40, 58, 10, 4, 0], shade: 4 });
    p.circle(60, 67, 7, '#ff4a5a', { line: 3, shade: 0, gloss: undefined });
    for (const s of [-1, 1]) {
      p.stroke((q) => { q.moveTo(60 + s * 20, 80); q.quadraticCurveTo(60 + s * 52, 104, 60 + s * 26, 142); }, 18, INK);
      p.stroke((q) => { q.moveTo(60 + s * 20, 80); q.quadraticCurveTo(60 + s * 52, 104, 60 + s * 26, 142); }, 8, '#c9d1e0');
    }
    put(scene, 'mach:claw', c);
  }
  // ------- fusion chamber -------
  {
    const W = 300;
    const H = 560;
    const [c, ctx, p] = canvas(W, H);
    // back of the tube
    const inner = p.path((q) => roundRectPath(q, 30, 90, W - 60, H - 190, 40));
    ctx.save();
    ctx.clip(inner);
    const g = ctx.createLinearGradient(0, 90, 0, H - 100);
    g.addColorStop(0, '#173a3a');
    g.addColorStop(1, '#0d2026');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(125,255,214,0.08)';
    ctx.lineWidth = 2;
    for (let y = 90; y < H; y += 26) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
    for (let x = 30; x < W; x += 26) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    ctx.restore();
    put(scene, 'mach:chamber_back', c);

    // front: glass + caps
    const [c2, ctx2, p2] = canvas(W, H);
    void p;
    ctx2.save();
    ctx2.clip(inner);
    ctx2.fillStyle = 'rgba(180,255,240,0.06)';
    ctx2.fillRect(0, 0, W, H);
    ctx2.fillStyle = 'rgba(255,255,255,0.22)';
    ctx2.beginPath();
    roundRectPath(ctx2, 48, 110, 22, H - 240, 11);
    ctx2.fill();
    ctx2.fillStyle = 'rgba(255,255,255,0.12)';
    ctx2.beginPath();
    roundRectPath(ctx2, 80, 110, 10, H - 240, 5);
    ctx2.fill();
    ctx2.restore();
    ctx2.lineWidth = 8;
    ctx2.strokeStyle = INK;
    ctx2.stroke(inner);
    ctx2.lineWidth = 3;
    ctx2.strokeStyle = 'rgba(200,255,240,0.5)';
    ctx2.beginPath();
    roundRectPath(ctx2, 36, 96, W - 72, H - 202, 36);
    ctx2.stroke();
    // top cap
    p2.roundRect(10, 40, W - 20, 70, 24, '#6b5aa6', {
      gloss: [70, 56, 30, 6, 0],
      inside: (pp) => {
        pp.ctx.fillStyle = tone('#6b5aa6', -0.25);
        pp.ctx.fillRect(0, 92, W, 18);
      },
    });
    p2.roundRect(110, 0, 80, 50, 12, '#4a4366', { gloss: undefined, shade: 4 });
    for (const x of [50, 90, 210, 250]) p2.circle(x, 74, 9, '#9dff5a', { line: 4, shade: 2, gloss: undefined });
    // base
    p2.roundRect(10, H - 110, W - 20, 100, 26, '#6b5aa6', {
      gloss: [70, H - 96, 30, 6, 0],
      inside: (pp) => {
        hazard(pp.ctx, 0, H - 44, W, 20, 30);
      },
    });
    p2.ellipse(W / 2, H - 108, 108, 18, '#8d84b8', { gloss: undefined, shade: 3 });
    put(scene, 'mach:chamber_front', c2);
  }
  // ------- pod -------
  {
    const W = 210;
    const H = 210;
    const [c, ctx, p] = canvas(W, H);
    const dome = p.path((q) => {
      q.moveTo(20, 168);
      q.lineTo(20, 70);
      q.bezierCurveTo(20, 6, 190, 6, 190, 70);
      q.lineTo(190, 168);
      q.closePath();
    });
    ctx.save();
    ctx.clip(dome);
    const g = ctx.createLinearGradient(0, 10, 0, 170);
    g.addColorStop(0, '#23395a');
    g.addColorStop(1, '#162034');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(140,200,255,0.08)';
    ctx.lineWidth = 2;
    for (let y = 20; y < 170; y += 20) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
    ctx.restore();
    put(scene, 'pod:back', c);

    const [c2, ctx2, p2] = canvas(W, H);
    void p;
    ctx2.save();
    ctx2.clip(dome);
    ctx2.fillStyle = 'rgba(170,230,255,0.08)';
    ctx2.fillRect(0, 0, W, H);
    ctx2.fillStyle = 'rgba(255,255,255,0.3)';
    ctx2.beginPath();
    ctx2.ellipse(56, 70, 12, 40, 0.15, 0, Math.PI * 2);
    ctx2.fill();
    ctx2.fillStyle = 'rgba(255,255,255,0.18)';
    ctx2.beginPath();
    ctx2.ellipse(80, 36, 26, 8, -0.3, 0, Math.PI * 2);
    ctx2.fill();
    ctx2.restore();
    ctx2.lineWidth = 7;
    ctx2.strokeStyle = INK;
    ctx2.stroke(dome);
    p2.roundRect(8, 158, W - 16, 46, 14, '#5d4f94', {
      gloss: [44, 166, 20, 4, 0],
      inside: (pp) => {
        pp.ctx.fillStyle = tone('#5d4f94', -0.25);
        pp.ctx.fillRect(0, 190, W, 20);
      },
    });
    p2.roundRect(30, 6, W - 60, 18, 8, '#8d84b8', { gloss: undefined, shade: 3 });
    put(scene, 'pod:front', c2);
  }
}
