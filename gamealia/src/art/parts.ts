import { INK, Painter, blobPath, furPath, rgba, roundRectPath, tone } from './painter';

/**
 * Canvas sizes are shared per slot so creatures stack consistently.
 *  head: anchor (ax, ay) = neck point (bottom of the head)
 *  body: (ax, ay) = neck point, ay2 = hip point
 *  legs: (ax, ay) = hip point, ay2 = ground line
 */
export interface PartArt {
  w: number;
  h: number;
  ax: number;
  ay: number;
  ay2?: number;
  draw(p: Painter): void;
}

export const HEAD_W = 300;
export const HEAD_H = 270;
export const BODY_W = 320;
export const BODY_H = 250;
export const LEGS_W = 300;
export const LEGS_H = 190;

const head = (ay: number, draw: (p: Painter) => void): PartArt => ({ w: HEAD_W, h: HEAD_H, ax: 150, ay, draw });
const body = (ay: number, ay2: number, draw: (p: Painter) => void): PartArt => ({ w: BODY_W, h: BODY_H, ax: 160, ay, ay2, draw });
const legs = (ay: number, ay2: number, draw: (p: Painter) => void): PartArt => ({ w: LEGS_W, h: LEGS_H, ax: 150, ay, ay2, draw });

type Pt = [number, number];

function poly(q: Path2D, pts: Pt[]) {
  q.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) q.lineTo(pts[i][0], pts[i][1]);
  q.closePath();
}

/** a thick limb along a path: ink outline, shaded body, highlight */
function limb(p: Painter, build: (q: Path2D) => void, w: number, color: string, hl = true) {
  const ctx = p.ctx;
  p.stroke(build, w + 12, INK);
  p.stroke(build, w, tone(color, -0.28));
  ctx.save();
  ctx.translate(-w * 0.12, -w * 0.14);
  p.stroke(build, w * 0.7, color);
  if (hl) {
    ctx.translate(-w * 0.1, -w * 0.08);
    p.stroke(build, Math.max(2, w * 0.18), rgba('#ffffff', 0.4));
  }
  ctx.restore();
}

function starPath(q: Path2D, cx: number, cy: number, R: number, r: number, n = 5, rot = -Math.PI / 2) {
  for (let i = 0; i < n * 2; i++) {
    const a = rot + (i * Math.PI) / n;
    const rr = i % 2 === 0 ? R : r;
    const x = cx + Math.cos(a) * rr;
    const y = cy + Math.sin(a) * rr;
    if (i === 0) q.moveTo(x, y);
    else q.lineTo(x, y);
  }
  q.closePath();
}

function clipDraw(p: Painter, path: Path2D, fn: (ctx: CanvasRenderingContext2D) => void) {
  const ctx = p.ctx;
  ctx.save();
  ctx.clip(path);
  fn(ctx);
  ctx.restore();
  ctx.save();
  ctx.lineWidth = 7;
  ctx.lineJoin = 'round';
  ctx.strokeStyle = INK;
  ctx.stroke(path);
  ctx.restore();
}

function rivets(p: Painter, pts: Pt[], r = 5, color = '#e8eef8') {
  for (const [x, y] of pts) p.circle(x, y, r, color, { line: 3, shade: 2, gloss: undefined });
}

export const PART_ART: Record<string, PartArt> = {
  // =====================================================================
  // HEADS
  // =====================================================================
  h_blob: head(232, (p) => {
    const c = '#7be04a';
    const path = p.path((q) => {
      q.moveTo(58, 172);
      q.bezierCurveTo(36, 62, 106, 30, 150, 30);
      q.bezierCurveTo(196, 30, 266, 62, 244, 172);
      q.bezierCurveTo(240, 206, 230, 224, 212, 226);
      q.lineTo(204, 227);
      q.bezierCurveTo(206, 256, 178, 258, 180, 230);
      q.quadraticCurveTo(150, 238, 120, 229);
      q.bezierCurveTo(120, 247, 98, 247, 100, 227);
      q.bezierCurveTo(78, 224, 62, 206, 58, 172);
      q.closePath();
    });
    p.shape(path, c, {
      gloss: [100, 72, 30, 16, -0.6],
      inside: (pp) => {
        for (const [x, y, r] of [
          [210, 92, 12],
          [222, 128, 7],
          [80, 150, 9],
          [196, 60, 6],
        ] as const)
          pp.dot(x, y, r, tone(c, 0.28));
      },
    });
    p.eye(150, 108, 46, { iris: '#ff5fa2', look: [0.18, 0.2] });
    p.mouth(150, 176, 112, 44, { teeth: 'top', tongue: true });
    p.shape(
      p.path((q) => {
        q.moveTo(196, 180);
        q.bezierCurveTo(204, 196, 206, 212, 198, 214);
        q.bezierCurveTo(190, 214, 190, 198, 196, 180);
      }),
      '#c9ff9e',
      { shade: 2, line: 4 },
    );
  }),

  h_buck: head(226, (p) => {
    const c = '#ff9a3c';
    for (const x of [74, 226]) {
      p.circle(x, 74, 32, c, { shade: 6 });
      p.circle(x, 76, 17, '#ffb0c4', { line: 4, shade: 3, gloss: undefined });
    }
    // hair tuft
    p.shape(
      p.path((q) => {
        q.moveTo(130, 52);
        q.quadraticCurveTo(122, 14, 150, 22);
        q.quadraticCurveTo(160, 4, 172, 26);
        q.quadraticCurveTo(190, 20, 176, 52);
        q.closePath();
      }),
      tone(c, -0.12),
      { shade: 4, line: 6 },
    );
    p.ellipse(150, 136, 100, 94, c, {
      gloss: [96, 84, 28, 14, -0.6],
      inside: (pp) => {
        pp.ellipse(150, 176, 62, 44, tone(c, 0.5), { noLine: true, shade: 0, gloss: undefined });
        for (const [x, y] of [
          [86, 150],
          [96, 162],
          [80, 166],
          [214, 150],
          [204, 162],
          [220, 166],
        ] as const)
          pp.dot(x, y, 3.5, tone(c, -0.35));
      },
    });
    p.eye(114, 116, 25, { iris: '#4a8cff', look: [0.15, 0.15] });
    p.eye(186, 116, 25, { iris: '#4a8cff', look: [0.15, 0.15] });
    p.ellipse(150, 152, 14, 10, '#ff6f9e', { line: 4, shade: 3, gloss: [146, 148, 4, 2, 0] });
    p.smile(150, 168, 74, 14, 6);
    p.ctx.save();
    p.roundRect(128, 168, 21, 30, 5, '#fffbea', { line: 4, shade: 3, gloss: undefined });
    p.roundRect(151, 168, 21, 30, 5, '#fffbea', { line: 4, shade: 3, gloss: undefined });
    p.ctx.restore();
  }),

  h_cyclops: head(236, (p) => {
    const c = '#9b6bff';
    // horn
    p.shape(
      p.path((q) => {
        q.moveTo(126, 66);
        q.bezierCurveTo(120, 30, 150, 8, 184, 4);
        q.bezierCurveTo(170, 20, 168, 42, 176, 66);
        q.closePath();
      }),
      '#fff1c9',
      {
        shade: 5,
        inside: (pp) => {
          for (const y of [26, 40, 54]) pp.stroke((q) => { q.moveTo(120, y + 6); q.quadraticCurveTo(155, y - 4, 190, y - 10); }, 3, tone('#fff1c9', -0.35));
        },
      },
    );
    const head_ = p.path((q) => {
      q.moveTo(150, 52);
      q.bezierCurveTo(220, 52, 252, 110, 248, 160);
      q.bezierCurveTo(244, 214, 200, 238, 150, 238);
      q.bezierCurveTo(100, 238, 56, 214, 52, 160);
      q.bezierCurveTo(48, 110, 80, 52, 150, 52);
      q.closePath();
    });
    p.shape(head_, c, {
      gloss: [96, 98, 24, 14, -0.7],
      inside: (pp) => {
        for (const [x, y, r] of [
          [74, 176, 10],
          [88, 196, 6],
          [226, 176, 10],
          [214, 198, 6],
        ] as const)
          pp.dot(x, y, r, tone(c, 0.25));
      },
    });
    p.eye(150, 128, 50, { iris: '#ffd23f', slit: true, lid: 'angry', skin: c, look: [0, 0.15] });
    p.mouth(150, 192, 92, 32, { teeth: 'zigzag', flat: 0.05 });
  }),

  h_fuzz: head(230, (p) => {
    const c = '#ff7eb6';
    const fur = p.path((q) => furPath(q, 150, 138, 90, 84, 20, 16, 0.2));
    p.shape(fur, c, {
      gloss: [102, 86, 26, 14, -0.6],
      inside: (pp) => {
        pp.ellipse(156, 168, 56, 40, tone(c, 0.4), { noLine: true, shade: 0, gloss: undefined });
      },
    });
    // curl on top
    p.stroke((q) => {
      q.moveTo(150, 60);
      q.bezierCurveTo(140, 26, 182, 22, 176, 44);
      q.bezierCurveTo(172, 58, 154, 50, 162, 40);
    }, 13, INK);
    p.stroke((q) => {
      q.moveTo(150, 60);
      q.bezierCurveTo(140, 26, 182, 22, 176, 44);
      q.bezierCurveTo(172, 58, 154, 50, 162, 40);
    }, 6, c);
    p.eye(114, 126, 32, { iris: '#3fd0b0', look: [-0.35, 0.3] });
    p.eye(190, 118, 22, { iris: '#3fd0b0', look: [0.4, -0.25] });
    p.ellipse(156, 178, 11, 14, '#5b1630', { line: 5, shade: 0, gloss: undefined });
    p.blush(88, 170, 16);
    p.blush(216, 162, 14);
  }),

  h_frog: head(214, (p) => {
    const c = '#5fd38a';
    const headPath = p.path((q) => {
      q.moveTo(30, 150);
      q.bezierCurveTo(30, 90, 90, 84, 150, 84);
      q.bezierCurveTo(210, 84, 270, 90, 270, 150);
      q.bezierCurveTo(270, 200, 220, 218, 150, 218);
      q.bezierCurveTo(80, 218, 30, 200, 30, 150);
      q.closePath();
    });
    p.shape(headPath, c, {
      gloss: [80, 112, 26, 12, -0.3],
      inside: (pp) => {
        pp.ellipse(150, 200, 90, 30, '#d8f5a2', { noLine: true, shade: 0, gloss: undefined });
        for (const [x, y, r] of [
          [60, 130, 8],
          [244, 126, 9],
          [228, 160, 6],
        ] as const)
          pp.dot(x, y, r, tone(c, -0.15));
      },
    });
    for (const x of [92, 208]) {
      p.circle(x, 78, 42, c, { shade: 6, gloss: [x - 16, 56, 10, 6, -0.6] });
      p.eye(x, 76, 29, { iris: '#ffb52e', lid: 'half', skin: c, look: [x < 150 ? 0.2 : -0.2, 0.2] });
    }
    p.dot(138, 132, 4, INK);
    p.dot(162, 132, 4, INK);
    p.mouth(150, 158, 176, 46, { tongue: true, flat: 0.08 });
    p.blush(58, 168, 14);
    p.blush(242, 168, 14);
  }),

  h_shroom: head(226, (p) => {
    const skin = '#fff0d6';
    p.roundRect(86, 118, 128, 112, 48, skin, { gloss: [108, 160, 8, 16, 0] });
    const cap = p.path((q) => {
      q.moveTo(22, 146);
      q.bezierCurveTo(10, 30, 290, 30, 278, 146);
      q.bezierCurveTo(250, 128, 200, 120, 150, 122);
      q.bezierCurveTo(100, 120, 50, 128, 22, 146);
      q.closePath();
    });
    p.shape(cap, '#ef4256', {
      gloss: [92, 66, 34, 14, -0.4],
      inside: (pp) => {
        for (const [x, y, rx, ry] of [
          [150, 52, 22, 15],
          [84, 96, 18, 12],
          [218, 92, 20, 13],
          [254, 128, 10, 8],
          [42, 130, 9, 7],
          [172, 104, 10, 8],
        ] as const)
          pp.ellipse(x, y, rx, ry, '#fff6ea', { line: 4, shade: 3, gloss: undefined });
      },
    });
    p.eye(122, 170, 18, { iris: '#7a4a2a', lid: 'sleepy', skin, look: [0, 0.3] });
    p.eye(178, 170, 18, { iris: '#7a4a2a', lid: 'sleepy', skin, look: [0, 0.3] });
    p.smile(150, 202, 30, 10, 5);
    p.blush(104, 196, 12);
    p.blush(196, 196, 12);
  }),

  h_screen: head(230, (p) => {
    const ctx = p.ctx;
    // antennas
    p.stroke((q) => { q.moveTo(130, 46); q.lineTo(104, 10); }, 6);
    p.stroke((q) => { q.moveTo(170, 46); q.lineTo(200, 16); }, 6);
    p.circle(104, 10, 8, '#ff5a6a', { line: 4, shade: 2 });
    p.circle(200, 16, 8, '#4fe08f', { line: 4, shade: 2 });
    // stand
    p.roundRect(124, 196, 52, 36, 8, '#7c7a90', { shade: 4, gloss: undefined });
    p.roundRect(42, 40, 216, 168, 28, '#ddd5bf', { gloss: [80, 60, 20, 8, -0.2] });
    const scr = p.path((q) => roundRectPath(q, 64, 58, 172, 122, 22));
    clipDraw(p, scr, () => {
      const g = ctx.createRadialGradient(150, 115, 10, 150, 115, 110);
      g.addColorStop(0, '#1f6a4c');
      g.addColorStop(1, '#0b2a1f');
      ctx.fillStyle = g;
      ctx.fillRect(60, 54, 180, 130);
      ctx.fillStyle = 'rgba(125,255,154,0.08)';
      for (let y = 58; y < 182; y += 6) ctx.fillRect(60, y, 180, 2);
      ctx.fillStyle = '#8dffae';
      ctx.shadowColor = '#7dff9a';
      ctx.shadowBlur = 10;
      const px = (x: number, y: number) => ctx.fillRect(x, y, 11, 11);
      for (const [ox] of [[104], [172]] as const) {
        for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) px(ox - 6 + i * 12, 86 + j * 12);
      }
      for (const [x, y] of [
        [108, 140],
        [120, 152],
        [132, 152],
        [144, 152],
        [156, 152],
        [168, 152],
        [180, 140],
      ] as const)
        px(x, y);
      ctx.shadowBlur = 0;
      ctx.fillStyle = 'rgba(255,255,255,0.18)';
      ctx.beginPath();
      ctx.ellipse(110, 80, 40, 16, -0.3, 0, Math.PI * 2);
      ctx.fill();
    });
    p.circle(220, 194, 7, '#ff5a6a', { line: 3, shade: 2, gloss: undefined });
    p.circle(200, 194, 7, '#ffd23f', { line: 3, shade: 2, gloss: undefined });
    for (const y of [190, 197]) p.stroke((q) => { q.moveTo(72, y); q.lineTo(110, y); }, 3, tone('#ddd5bf', -0.4));
  }),

  h_tincan: head(228, (p) => {
    const m = '#b8c4d6';
    p.stroke((q) => { q.moveTo(150, 46); q.lineTo(150, 18); }, 7);
    p.circle(150, 14, 10, '#ff4a4a', { line: 4, shade: 3 });
    p.glow(150, 14, 26, '#ff4a4a', 0.5);
    for (const x of [66, 234]) {
      p.circle(x, 132, 20, tone(m, -0.15), { shade: 4 });
      p.circle(x, 132, 8, tone(m, 0.3), { line: 3, shade: 0, gloss: undefined });
    }
    const can = p.path((q) => roundRectPath(q, 74, 44, 152, 184, 22));
    p.shape(can, m, {
      gloss: [104, 120, 10, 50, 0],
      inside: (pp) => {
        const ctx = pp.ctx;
        ctx.fillStyle = tone(m, -0.2);
        ctx.fillRect(70, 70, 160, 10);
        ctx.fillRect(70, 196, 160, 10);
        ctx.fillStyle = 'rgba(255,255,255,0.25)';
        ctx.fillRect(196, 44, 10, 190);
      },
    });
    p.ellipse(150, 46, 76, 16, tone(m, 0.25), { shade: 3, gloss: undefined });
    rivets(p, [
      [92, 75],
      [120, 75],
      [150, 75],
      [180, 75],
      [208, 75],
      [92, 201],
      [208, 201],
    ]);
    const visor = p.path((q) => roundRectPath(q, 88, 94, 124, 48, 24));
    clipDraw(p, visor, (ctx) => {
      ctx.fillStyle = '#1a1530';
      ctx.fillRect(80, 90, 140, 60);
      const g = ctx.createLinearGradient(100, 0, 200, 0);
      g.addColorStop(0, '#ff2d4a');
      g.addColorStop(0.5, '#ffd0d0');
      g.addColorStop(1, '#ff2d4a');
      ctx.shadowColor = '#ff2d4a';
      ctx.shadowBlur = 16;
      ctx.fillStyle = g;
      ctx.beginPath();
      roundRectPath(ctx, 104, 110, 92, 14, 7);
      ctx.fill();
      ctx.shadowBlur = 0;
    });
    const grill = p.path((q) => roundRectPath(q, 112, 154, 76, 34, 10));
    clipDraw(p, grill, (ctx) => {
      ctx.fillStyle = '#3a3552';
      ctx.fillRect(100, 150, 100, 40);
      ctx.fillStyle = tone(m, 0.1);
      for (let x = 118; x < 190; x += 14) ctx.fillRect(x, 154, 7, 34);
    });
  }),

  h_pumpkin: head(228, (p) => {
    const c = '#ff8a1f';
    p.shape(
      p.path((q) => {
        q.moveTo(140, 58);
        q.bezierCurveTo(136, 34, 150, 14, 172, 10);
        q.lineTo(176, 24);
        q.bezierCurveTo(162, 30, 158, 44, 162, 58);
        q.closePath();
      }),
      '#7a5230',
      { shade: 4 },
    );
    p.shape(
      p.path((q) => {
        q.moveTo(164, 40);
        q.bezierCurveTo(190, 14, 230, 24, 236, 40);
        q.bezierCurveTo(212, 52, 186, 52, 164, 40);
        q.closePath();
      }),
      '#5fcf54',
      { shade: 4, inside: (pp) => pp.stroke((q) => { q.moveTo(170, 40); q.lineTo(226, 38); }, 3, tone('#5fcf54', -0.4)) },
    );
    p.ellipse(92, 142, 64, 88, tone(c, -0.08), { shade: 8, gloss: undefined });
    p.ellipse(208, 142, 64, 88, tone(c, -0.08), { shade: 8, gloss: undefined });
    p.ellipse(150, 140, 72, 92, c, { gloss: [124, 82, 16, 26, -0.2] });
    const carve = (build: (q: Path2D) => void) => {
      const path = p.path(build);
      const ctx = p.ctx;
      ctx.save();
      ctx.fillStyle = '#5a1e00';
      ctx.fill(path);
      ctx.clip(path);
      const g = ctx.createRadialGradient(150, 150, 5, 150, 150, 110);
      g.addColorStop(0, '#fff6a0');
      g.addColorStop(1, '#ffb800');
      ctx.fillStyle = g;
      ctx.translate(3, 5);
      ctx.fill(path);
      ctx.restore();
      ctx.save();
      ctx.lineWidth = 5;
      ctx.lineJoin = 'round';
      ctx.strokeStyle = INK;
      ctx.stroke(path);
      ctx.restore();
    };
    carve((q) => poly(q, [[90, 136], [118, 96], [138, 138]]));
    carve((q) => poly(q, [[162, 138], [182, 96], [210, 136]]));
    carve((q) => poly(q, [[140, 160], [150, 146], [160, 160]]));
    carve((q) =>
      poly(q, [
        [80, 174],
        [100, 186],
        [112, 176],
        [128, 190],
        [142, 178],
        [158, 192],
        [172, 178],
        [188, 190],
        [202, 176],
        [220, 172],
        [204, 208],
        [150, 220],
        [96, 208],
      ]),
    );
    p.glow(150, 150, 120, '#ffcc33', 0.18);
  }),

  h_ghost: head(212, (p) => {
    const c = '#eef0ff';
    const ghost = p.path((q) => {
      q.moveTo(46, 196);
      q.bezierCurveTo(30, 110, 70, 28, 150, 28);
      q.bezierCurveTo(230, 28, 270, 110, 254, 196);
      q.quadraticCurveTo(240, 220, 222, 200);
      q.quadraticCurveTo(204, 226, 186, 204);
      q.quadraticCurveTo(168, 228, 150, 206);
      q.quadraticCurveTo(132, 228, 114, 204);
      q.quadraticCurveTo(96, 226, 78, 200);
      q.quadraticCurveTo(60, 220, 46, 196);
      q.closePath();
    });
    p.glow(150, 120, 150, '#bfa8ff', 0.35);
    p.shape(ghost, c, { gloss: [98, 70, 30, 16, -0.6], shadeColor: '#c4c0f0' });
    for (const x of [112, 188]) {
      p.ellipse(x, 118, 22, 31, '#1d1433', { line: 5, shade: 0, gloss: undefined });
      p.dot(x - 7, 106, 7, '#ffffff');
      p.dot(x + 6, 128, 3.5, '#ffffff');
    }
    p.ellipse(150, 170, 16, 20, '#1d1433', { line: 5, shade: 0, gloss: undefined });
    p.ellipse(150, 180, 9, 7, '#ff7a9a', { noLine: true, shade: 0, gloss: undefined });
    p.blush(84, 156, 16, 10, '#ff6f9e', 0.5);
    p.blush(216, 156, 16, 10, '#ff6f9e', 0.5);
    // spirit flame on top
    p.shape(
      p.path((q) => {
        q.moveTo(136, 34);
        q.bezierCurveTo(128, 10, 150, 0, 156, 0);
        q.bezierCurveTo(150, 14, 170, 14, 166, 34);
        q.closePath();
      }),
      '#b7a6ff',
      { shade: 3, line: 5 },
    );
  }),

  h_alien: head(232, (p) => {
    const c = '#8ef07a';
    const h = p.path((q) => {
      q.moveTo(150, 236);
      q.bezierCurveTo(104, 236, 52, 176, 48, 126);
      q.bezierCurveTo(44, 56, 100, 22, 150, 22);
      q.bezierCurveTo(200, 22, 256, 56, 252, 126);
      q.bezierCurveTo(248, 176, 196, 236, 150, 236);
      q.closePath();
    });
    p.shape(h, c, { gloss: [92, 132, 14, 24, 0.2] });
    const brain = p.path((q) => {
      q.moveTo(62, 104);
      q.bezierCurveTo(56, 40, 110, 18, 150, 18);
      q.bezierCurveTo(190, 18, 244, 40, 238, 104);
      q.quadraticCurveTo(222, 96, 206, 106);
      q.quadraticCurveTo(190, 94, 172, 106);
      q.quadraticCurveTo(150, 94, 128, 106);
      q.quadraticCurveTo(110, 94, 94, 106);
      q.quadraticCurveTo(78, 96, 62, 104);
      q.closePath();
    });
    p.shape(brain, '#ff9ec4', {
      gloss: [104, 42, 22, 10, -0.3],
      inside: (pp) => {
        const sq = tone('#ff9ec4', -0.35);
        pp.stroke((q) => { q.moveTo(150, 24); q.bezierCurveTo(140, 50, 160, 70, 150, 100); }, 5, sq);
        pp.stroke((q) => { q.moveTo(90, 50); q.bezierCurveTo(110, 56, 100, 76, 120, 82); }, 4, sq);
        pp.stroke((q) => { q.moveTo(200, 44); q.bezierCurveTo(186, 60, 206, 70, 188, 86); }, 4, sq);
        pp.stroke((q) => { q.moveTo(76, 86); q.quadraticCurveTo(84, 70, 98, 78); }, 4, sq);
        pp.stroke((q) => { q.moveTo(222, 80); q.quadraticCurveTo(214, 66, 226, 58); }, 4, sq);
        pp.stroke((q) => { q.moveTo(120, 36); q.quadraticCurveTo(128, 48, 118, 60); }, 4, sq);
      },
    });
    for (const [x, rot] of [
      [108, 0.5],
      [192, -0.5],
    ] as const) {
      const eye = p.path((q) => q.ellipse(x, 152, 32, 19, rot, 0, Math.PI * 2));
      p.shape(eye, '#120a1e', { shade: 0, line: 5 });
      p.dot(x - 10, 146, 7, '#ffffff');
      p.dot(x + 10, 158, 3, '#ffffff');
    }
    p.smile(150, 204, 26, 7, 5);
  }),

  h_star: head(188, (p) => {
    const c = '#5b2bd9';
    p.glow(150, 128, 150, '#c070ff', 0.45);
    const star = p.path((q) => starPath(q, 150, 132, 124, 62));
    p.shape(star, c, {
      line: 8,
      shadeColor: '#2b1170',
      inside: (pp) => {
        const ctx = pp.ctx;
        const g = ctx.createRadialGradient(150, 132, 10, 150, 132, 130);
        g.addColorStop(0, 'rgba(255,120,220,0.55)');
        g.addColorStop(1, 'rgba(255,120,220,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 300, 270);
        let s = 7;
        const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
        for (let i = 0; i < 40; i++) pp.dot(30 + rnd() * 240, 10 + rnd() * 240, 1 + rnd() * 2.5, 'rgba(255,255,255,0.9)');
        pp.sparkle(98, 92, 9);
        pp.sparkle(206, 176, 7);
      },
    });
    p.stroke((q) => starPath(q, 150, 132, 110, 54), 4, 'rgba(255,215,80,0.85)');
    p.eye(150, 128, 44, { iris: '#ffc928', slit: true, look: [0, 0.1] });
  }),

  // =====================================================================
  // BODIES
  // =====================================================================
  b_bean: body(34, 212, (p) => {
    const c = '#ffcf5c';
    p.ellipse(72, 128, 24, 42, tone(c, -0.08), { gloss: undefined, shade: 6 });
    p.ellipse(248, 128, 24, 42, tone(c, -0.08), { gloss: undefined, shade: 6 });
    const bean = p.path((q) => {
      q.moveTo(160, 22);
      q.bezierCurveTo(226, 22, 248, 92, 242, 142);
      q.bezierCurveTo(236, 202, 200, 226, 160, 226);
      q.bezierCurveTo(114, 226, 76, 202, 76, 144);
      q.bezierCurveTo(76, 94, 94, 22, 160, 22);
      q.closePath();
    });
    p.shape(bean, c, {
      gloss: [118, 68, 26, 14, -0.7],
      inside: (pp) => {
        pp.ellipse(164, 150, 50, 52, tone(c, 0.45), { noLine: true, shade: 0, gloss: undefined });
      },
    });
    p.stroke((q) => {
      q.moveTo(156, 150);
      q.quadraticCurveTo(162, 158, 168, 150);
    }, 5);
    p.circle(58, 168, 15, tone(c, -0.05), { shade: 4, line: 6 });
    p.circle(262, 168, 15, tone(c, -0.05), { shade: 4, line: 6 });
  }),

  b_sweater: body(30, 212, (p) => {
    const blue = '#4f8cff';
    const red = '#ff6a5a';
    // sleeves
    for (const s of [-1, 1]) {
      const sleeve = p.path((q) => {
        q.moveTo(160 + s * 62, 46);
        q.bezierCurveTo(160 + s * 110, 50, 160 + s * 128, 110, 160 + s * 124, 158);
        q.lineTo(160 + s * 92, 160);
        q.bezierCurveTo(160 + s * 94, 120, 160 + s * 80, 90, 160 + s * 62, 86);
        q.closePath();
      });
      p.shape(sleeve, blue, {
        gloss: undefined,
        inside: (pp) => {
          pp.ctx.fillStyle = red;
          for (const y of [84, 118]) pp.ctx.fillRect(0, y, 320, 14);
        },
      });
      p.circle(160 + s * 108, 172, 22, '#ffd23f', { shade: 5 });
    }
    const torso = p.path((q) => {
      q.moveTo(98, 34);
      q.lineTo(222, 34);
      q.bezierCurveTo(246, 60, 250, 140, 244, 214);
      q.lineTo(76, 214);
      q.bezierCurveTo(70, 140, 74, 60, 98, 34);
      q.closePath();
    });
    p.shape(torso, blue, {
      gloss: [118, 62, 20, 10, -0.4],
      inside: (pp) => {
        const ctx = pp.ctx;
        ctx.fillStyle = red;
        for (const y of [74, 120, 166]) ctx.fillRect(0, y, 320, 18);
        ctx.fillStyle = '#fff2d8';
        for (const y of [92, 138]) ctx.fillRect(0, y, 320, 6);
        ctx.fillStyle = tone(blue, -0.25);
        ctx.fillRect(0, 196, 320, 20);
        ctx.fillStyle = tone(blue, -0.45);
        for (let x = 80; x < 250; x += 12) ctx.fillRect(x, 196, 3, 20);
      },
    });
    p.roundRect(116, 14, 88, 34, 14, tone(blue, -0.12), {
      gloss: undefined,
      inside: (pp) => {
        pp.ctx.fillStyle = tone(blue, -0.4);
        for (let x = 122; x < 204; x += 12) pp.ctx.fillRect(x, 14, 3, 34);
      },
    });
  }),

  b_jelly: body(30, 212, (p) => {
    const c = '#5ee6ff';
    for (const s of [-1, 1]) {
      const arm = p.path((q) => {
        q.moveTo(160 + s * 70, 70);
        q.bezierCurveTo(160 + s * 120, 80, 160 + s * 130, 140, 160 + s * 118, 176);
        q.bezierCurveTo(160 + s * 112, 192, 160 + s * 96, 186, 160 + s * 100, 168);
        q.bezierCurveTo(160 + s * 104, 140, 160 + s * 92, 112, 160 + s * 70, 106);
        q.closePath();
      });
      p.shape(arm, tone(c, -0.05), { alpha: 0.9, gloss: undefined, shade: 5 });
    }
    const blob = p.path((q) =>
      blobPath(q, [
        [160, 18],
        [226, 36],
        [250, 110],
        [238, 196],
        [196, 224],
        [160, 214],
        [122, 226],
        [80, 196],
        [70, 110],
        [94, 36],
      ]),
    );
    p.shape(blob, c, {
      alpha: 0.88,
      gloss: [116, 62, 22, 12, -0.6],
      glossAlpha: 0.6,
      inside: (pp) => {
        const ctx = pp.ctx;
        for (const [x, y, r] of [
          [130, 150, 9],
          [200, 120, 13],
          [176, 180, 7],
          [110, 100, 6],
          [210, 170, 5],
        ] as const) {
          ctx.strokeStyle = 'rgba(255,255,255,0.7)';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.stroke();
          pp.dot(x - r * 0.3, y - r * 0.35, r * 0.25, 'rgba(255,255,255,0.9)');
        }
      },
    });
    // heart core
    p.shape(
      p.path((q) => {
        q.moveTo(160, 148);
        q.bezierCurveTo(130, 128, 132, 98, 150, 100);
        q.bezierCurveTo(156, 100, 160, 106, 160, 110);
        q.bezierCurveTo(160, 106, 164, 100, 170, 100);
        q.bezierCurveTo(188, 98, 190, 128, 160, 148);
        q.closePath();
      }),
      '#ff4f8b',
      { shade: 4, line: 5, gloss: [148, 110, 6, 4, -0.5] },
    );
  }),

  b_fur: body(30, 210, (p) => {
    const c = '#57d1c9';
    for (const s of [-1, 1]) {
      const arm = p.path((q) => furPath(q, 160 + s * 92, 128, 26, 48, 10, 8, 0.3));
      p.shape(arm, tone(c, -0.08), { gloss: undefined, shade: 6 });
      for (const k of [-12, 0, 12]) {
        p.shape(
          p.path((q) => poly(q, [[160 + s * 92 + k - 5, 172], [160 + s * 92 + k + 5, 172], [160 + s * 92 + k, 192]])),
          '#fff7e6',
          { line: 4, shade: 2 },
        );
      }
    }
    const fur = p.path((q) => furPath(q, 160, 124, 80, 88, 22, 12, 0.1));
    p.shape(fur, c, {
      gloss: [120, 70, 22, 12, -0.6],
      inside: (pp) => {
        const belly = new Path2D();
        furPath(belly, 160, 140, 48, 56, 14, 7, 0.3);
        pp.ctx.fillStyle = '#e8fff8';
        pp.ctx.fill(belly);
      },
    });
    // fluffy collar
    const collar = p.path((q) => furPath(q, 160, 34, 62, 20, 14, 9, 0));
    p.shape(collar, '#fff7e6', { shade: 4, gloss: undefined });
  }),

  b_snail: body(30, 212, (p) => {
    const c = '#a8e05f';
    p.circle(76, 150, 16, tone(c, -0.05), { shade: 4 });
    const bod = p.path((q) => {
      q.moveTo(160, 22);
      q.bezierCurveTo(206, 22, 222, 80, 220, 130);
      q.bezierCurveTo(218, 190, 200, 222, 150, 222);
      q.bezierCurveTo(100, 222, 92, 190, 94, 130);
      q.bezierCurveTo(96, 70, 114, 22, 160, 22);
      q.closePath();
    });
    p.shape(bod, c, {
      gloss: [128, 60, 14, 26, -0.2],
      inside: (pp) => {
        for (const [x, y] of [
          [120, 180],
          [140, 196],
          [112, 150],
        ] as const)
          pp.dot(x, y, 5, tone(c, -0.2));
      },
    });
    const shell = p.path((q) => q.arc(222, 128, 76, 0, Math.PI * 2));
    p.shape(shell, '#e8a04a', {
      gloss: [196, 82, 22, 12, -0.6],
      inside: (pp) => {
        const ctx = pp.ctx;
        ctx.strokeStyle = tone('#e8a04a', -0.4);
        ctx.lineWidth = 9;
        ctx.lineCap = 'round';
        ctx.beginPath();
        let r = 6;
        for (let a = 0; a < Math.PI * 6.2; a += 0.12) {
          r += 0.62;
          const x = 222 + Math.cos(a) * r;
          const y = 128 + Math.sin(a) * r;
          if (a === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.strokeStyle = tone('#e8a04a', 0.35);
        ctx.lineWidth = 3;
        ctx.stroke();
      },
    });
    // slime
    p.shape(
      p.path((q) => {
        q.moveTo(112, 210);
        q.bezierCurveTo(108, 236, 128, 240, 128, 216);
        q.closePath();
      }),
      '#d9ffa8',
      { line: 4, shade: 2 },
    );
  }),

  b_plant: body(32, 214, (p) => {
    const c = '#4cc95a';
    for (const s of [-1, 1]) {
      const leaf = p.path((q) => {
        q.moveTo(160 + s * 60, 100);
        q.bezierCurveTo(160 + s * 110, 50, 160 + s * 160, 90, 160 + s * 150, 150);
        q.bezierCurveTo(160 + s * 120, 150, 160 + s * 80, 140, 160 + s * 60, 120);
        q.closePath();
      });
      p.shape(leaf, tone(c, 0.12), {
        gloss: undefined,
        inside: (pp) => {
          pp.stroke((q) => {
            q.moveTo(160 + s * 62, 110);
            q.quadraticCurveTo(160 + s * 110, 96, 160 + s * 146, 140);
          }, 4, tone(c, -0.35));
        },
      });
    }
    const pitcher = p.path((q) => {
      q.moveTo(112, 36);
      q.bezierCurveTo(118, 70, 84, 110, 86, 160);
      q.bezierCurveTo(88, 206, 120, 222, 160, 222);
      q.bezierCurveTo(200, 222, 232, 206, 234, 160);
      q.bezierCurveTo(236, 110, 202, 70, 208, 36);
      q.closePath();
    });
    p.shape(pitcher, c, {
      gloss: [118, 120, 10, 30, 0.2],
      inside: (pp) => {
        const d = tone(c, -0.3);
        for (const x of [130, 160, 190]) pp.stroke((q) => { q.moveTo(x, 50); q.quadraticCurveTo(x + (x - 160) * 0.4, 150, x + (x - 160) * 0.2, 222); }, 4, d);
        for (const [x, y] of [
          [120, 170],
          [206, 140],
          [180, 196],
        ] as const)
          pp.dot(x, y, 6, '#ff6fa5');
      },
    });
    p.ellipse(160, 36, 56, 16, '#ff6fa5', { shade: 4, gloss: undefined });
    // flower
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      p.circle(214 + Math.cos(a) * 12, 176 + Math.sin(a) * 12, 10, '#fff17a', { line: 4, shade: 2, gloss: undefined });
    }
    p.circle(214, 176, 8, '#ff8a3c', { line: 4, shade: 2, gloss: undefined });
  }),

  b_boiler: body(30, 212, (p) => {
    const cu = '#de8550';
    for (const s of [-1, 1]) {
      limb(p, (q) => {
        q.moveTo(160 + s * 64, 80);
        q.lineTo(160 + s * 112, 92);
        q.lineTo(160 + s * 118, 160);
      }, 18, '#9aa3b8');
      // claw
      p.shape(
        p.path((q) => {
          q.moveTo(160 + s * 104, 158);
          q.lineTo(160 + s * 132, 158);
          q.lineTo(160 + s * 138, 186);
          q.lineTo(160 + s * 126, 180);
          q.lineTo(160 + s * 118, 168);
          q.lineTo(160 + s * 110, 180);
          q.lineTo(160 + s * 98, 186);
          q.closePath();
        }),
        '#7c86a0',
        { shade: 3, line: 5 },
      );
    }
    // chimney
    p.roundRect(206, 8, 26, 40, 6, '#5d5870', { shade: 4, gloss: undefined });
    p.roundRect(82, 28, 156, 192, 42, cu, {
      gloss: [112, 70, 12, 30, 0.1],
      inside: (pp) => {
        const ctx = pp.ctx;
        ctx.fillStyle = tone(cu, -0.25);
        ctx.fillRect(70, 60, 180, 12);
        ctx.fillRect(70, 180, 180, 12);
      },
    });
    rivets(p, [
      [100, 66],
      [130, 66],
      [190, 66],
      [220, 66],
      [100, 186],
      [130, 186],
      [190, 186],
      [220, 186],
    ], 4.5, '#ffd8a8');
    p.circle(160, 118, 32, '#fff8e8', { shade: 4, gloss: undefined });
    for (let i = 0; i < 7; i++) {
      const a = Math.PI * 0.8 + (i / 6) * Math.PI * 1.4;
      p.stroke((q) => {
        q.moveTo(160 + Math.cos(a) * 22, 118 + Math.sin(a) * 22);
        q.lineTo(160 + Math.cos(a) * 28, 118 + Math.sin(a) * 28);
      }, 3);
    }
    p.stroke((q) => { q.moveTo(160, 118); q.lineTo(178, 100); }, 5, '#e33b3b');
    p.dot(160, 118, 5, INK);
    p.roundRect(140, 150, 40, 18, 6, '#4a455c', { shade: 2, gloss: undefined });
  }),

  b_tesla: body(30, 214, (p) => {
    const steel = '#4d5375';
    for (const s of [-1, 1]) {
      limb(p, (q) => {
        q.moveTo(160 + s * 80, 70);
        q.quadraticCurveTo(160 + s * 128, 110, 160 + s * 116, 166);
      }, 20, '#6b7299');
      for (const k of [-1, 0, 1]) {
        p.stroke((q) => {
          q.moveTo(160 + s * 116, 166);
          q.lineTo(160 + s * (116 + k * 14), 196);
        }, 12, INK);
        p.stroke((q) => {
          q.moveTo(160 + s * 116, 166);
          q.lineTo(160 + s * (116 + k * 14), 196);
        }, 5, '#c9d1e8');
      }
    }
    const chest = p.path((q) =>
      poly(q, [
        [104, 30],
        [216, 30],
        [244, 80],
        [232, 190],
        [196, 220],
        [124, 220],
        [88, 190],
        [76, 80],
      ]),
    );
    p.shape(chest, steel, {
      gloss: [118, 56, 24, 8, -0.2],
      inside: (pp) => {
        pp.stroke((q) => { q.moveTo(90, 160); q.lineTo(230, 160); }, 4, tone(steel, -0.4));
        pp.stroke((q) => { q.moveTo(160, 160); q.lineTo(160, 222); }, 4, tone(steel, -0.4));
      },
    });
    for (const s of [-1, 1]) p.roundRect(160 + s * 82 - 30, 30, 60, 44, 16, '#6b7299', { shade: 5, gloss: undefined });
    p.glow(160, 108, 80, '#5ff2ff', 0.7);
    p.circle(160, 108, 40, '#b8f6ff', { shade: 0, line: 7, gloss: undefined });
    for (const r of [32, 22]) p.stroke((q) => q.arc(160, 108, r, 0, Math.PI * 2), 5, '#d97a3a');
    p.circle(160, 108, 13, '#ffffff', { shade: 0, line: 0, noLine: true });
    const bolt = (x: number, y: number, s: number) => {
      const b = (q: Path2D) => {
        q.moveTo(x, y);
        q.lineTo(x + s * 14, y + 10);
        q.lineTo(x + s * 6, y + 16);
        q.lineTo(x + s * 22, y + 30);
      };
      p.stroke(b, 9, INK);
      p.stroke(b, 4, '#fff36a');
    };
    bolt(186, 128, 1);
    bolt(134, 128, -1);
  }),

  b_mummy: body(30, 212, (p) => {
    const c = '#efe2c4';
    for (const s of [-1, 1]) {
      limb(p, (q) => {
        q.moveTo(160 + s * 66, 78);
        q.lineTo(160 + s * 122, 120);
      }, 30, c, false);
      for (const k of [0, 1, 2]) {
        const x = 160 + s * (80 + k * 14);
        p.stroke((q) => { q.moveTo(x, 70 + k * 12); q.lineTo(x + s * 4, 106 + k * 10); }, 3, tone(c, -0.4));
      }
    }
    const torso = p.path((q) => {
      q.moveTo(160, 22);
      q.bezierCurveTo(222, 22, 240, 80, 238, 130);
      q.bezierCurveTo(236, 196, 206, 224, 160, 224);
      q.bezierCurveTo(114, 224, 84, 196, 82, 130);
      q.bezierCurveTo(80, 80, 98, 22, 160, 22);
      q.closePath();
    });
    p.shape(torso, c, {
      gloss: [118, 62, 20, 10, -0.6],
      inside: (pp) => {
        const ctx = pp.ctx;
        ctx.save();
        ctx.fillStyle = '#2a1840';
        ctx.beginPath();
        ctx.ellipse(186, 132, 22, 10, -0.4, 0, Math.PI * 2);
        ctx.fill();
        pp.dot(190, 131, 4, '#8dff3a');
        ctx.restore();
        const d = tone(c, -0.35);
        for (let i = 0; i < 9; i++) {
          const y = 30 + i * 24;
          pp.stroke((q) => {
            q.moveTo(70, y + (i % 2 ? 10 : -6));
            q.quadraticCurveTo(160, y + (i % 2 ? -14 : 18), 250, y + (i % 2 ? 6 : -10));
          }, 4, d);
        }
      },
    });
    // loose wrap
    p.shape(
      p.path((q) => {
        q.moveTo(212, 170);
        q.bezierCurveTo(250, 180, 240, 210, 268, 226);
        q.lineTo(254, 238);
        q.bezierCurveTo(228, 222, 236, 196, 204, 186);
        q.closePath();
      }),
      c,
      { shade: 3, line: 5, gloss: undefined },
    );
  }),

  b_cape: body(32, 214, (p) => {
    const black = '#2c2244';
    const red = '#d6223b';
    // collar wings
    for (const s of [-1, 1]) {
      p.shape(
        p.path((q) => poly(q, [[160 + s * 30, 44], [160 + s * 104, 0], [160 + s * 84, 56]])),
        red,
        { shade: 5, gloss: undefined },
      );
    }
    const cape = p.path((q) => {
      q.moveTo(104, 40);
      q.lineTo(216, 40);
      q.bezierCurveTo(262, 80, 292, 160, 304, 226);
      q.quadraticCurveTo(278, 210, 262, 232);
      q.quadraticCurveTo(240, 210, 216, 232);
      q.lineTo(104, 232);
      q.quadraticCurveTo(80, 210, 58, 232);
      q.quadraticCurveTo(42, 210, 16, 226);
      q.bezierCurveTo(28, 160, 58, 80, 104, 40);
      q.closePath();
    });
    p.shape(cape, black, { gloss: [92, 110, 10, 40, 0.5], shadeColor: '#160f26' });
    const lining = p.path((q) => {
      q.moveTo(120, 50);
      q.lineTo(200, 50);
      q.bezierCurveTo(214, 110, 216, 180, 224, 232);
      q.lineTo(96, 232);
      q.bezierCurveTo(104, 180, 106, 110, 120, 50);
      q.closePath();
    });
    p.shape(lining, red, { gloss: undefined, shade: 6 });
    p.shape(
      p.path((q) => {
        q.moveTo(130, 44);
        q.lineTo(190, 44);
        q.bezierCurveTo(196, 110, 198, 170, 196, 226);
        q.lineTo(124, 226);
        q.bezierCurveTo(122, 170, 124, 110, 130, 44);
        q.closePath();
      }),
      '#f6f3ff',
      { gloss: undefined, shade: 5 },
    );
    for (const y of [104, 140, 176]) p.circle(160, y, 6, '#ffd23f', { line: 3, shade: 2, gloss: undefined });
    // bow tie
    p.shape(p.path((q) => poly(q, [[160, 64], [128, 48], [128, 82]])), red, { shade: 3, line: 5, gloss: undefined });
    p.shape(p.path((q) => poly(q, [[160, 64], [192, 48], [192, 82]])), red, { shade: 3, line: 5, gloss: undefined });
    p.circle(160, 64, 9, tone(red, -0.15), { line: 5, shade: 2, gloss: undefined });
    for (const s of [-1, 1]) p.circle(160 + s * 86, 190, 15, '#d9d4ef', { shade: 4 });
  }),

  b_ufo: body(30, 214, (p) => {
    const g = '#8ef07a';
    for (const s of [-1, 1]) {
      limb(p, (q) => {
        q.moveTo(160 + s * 40, 70);
        q.quadraticCurveTo(160 + s * 90, 60, 160 + s * 104, 20);
      }, 12, g);
      for (const k of [-1, 0, 1]) p.circle(160 + s * 104 + k * 9, 14 - Math.abs(k) * -4, 6, g, { line: 4, shade: 2, gloss: undefined });
    }
    p.roundRect(112, 22, 96, 140, 40, g, { gloss: [132, 52, 8, 18, 0] });
    p.ellipse(160, 196, 70, 30, '#6d7690', { shade: 4, gloss: undefined });
    p.glow(160, 210, 50, '#b8ff6a', 0.6);
    const disc = p.path((q) => q.ellipse(160, 160, 150, 40, 0, 0, Math.PI * 2));
    p.shape(disc, '#c9d3e6', {
      gloss: [100, 146, 50, 8, 0],
      inside: (pp) => {
        pp.ctx.fillStyle = tone('#c9d3e6', -0.3);
        pp.ctx.fillRect(0, 168, 320, 40);
      },
    });
    const lights = ['#ff5a6a', '#ffd23f', '#5ff2ff', '#ff5a6a', '#ffd23f', '#5ff2ff', '#ff5a6a'];
    lights.forEach((col, i) => {
      const a = Math.PI * (0.12 + (i / (lights.length - 1)) * 0.76);
      const x = 160 - Math.cos(a) * 124;
      const y = 166 + Math.sin(a) * 14;
      p.glow(x, y, 18, col, 0.6);
      p.circle(x, y, 7, col, { line: 3, shade: 0, gloss: undefined });
    });
  }),

  b_crystal: body(34, 214, (p) => {
    const c = '#9d6bff';
    const shard = (pts: Pt[], col: string) => p.shape(p.path((q) => poly(q, pts)), col, { shade: 6, gloss: undefined });
    shard([[92, 70], [36, 36], [44, 104], [86, 120]], '#7fd8ff');
    shard([[228, 70], [284, 36], [276, 104], [234, 120]], '#7fd8ff');
    shard([[96, 150], [52, 190], [100, 196]], '#c3a6ff');
    shard([[224, 150], [268, 190], [220, 196]], '#c3a6ff');
    p.glow(160, 124, 120, '#c070ff', 0.55);
    const V: Pt[] = [
      [160, 18],
      [236, 70],
      [242, 160],
      [160, 230],
      [78, 160],
      [84, 70],
    ];
    const C: Pt = [160, 124];
    const gem = p.path((q) => poly(q, V));
    const ctx = p.ctx;
    ctx.save();
    ctx.clip(gem);
    const faceTones = [0.35, 0.05, -0.25, -0.35, -0.1, 0.25];
    for (let i = 0; i < V.length; i++) {
      const a = V[i];
      const b = V[(i + 1) % V.length];
      ctx.fillStyle = tone(c, faceTones[i]);
      ctx.beginPath();
      ctx.moveTo(C[0], C[1]);
      ctx.lineTo(a[0], a[1]);
      ctx.lineTo(b[0], b[1]);
      ctx.closePath();
      ctx.fill();
    }
    const g = ctx.createRadialGradient(160, 124, 4, 160, 124, 60);
    g.addColorStop(0, 'rgba(255,255,255,0.95)');
    g.addColorStop(1, 'rgba(255,190,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(80, 40, 160, 170);
    ctx.restore();
    for (const v of V) p.stroke((q) => { q.moveTo(C[0], C[1]); q.lineTo(v[0], v[1]); }, 3, 'rgba(255,255,255,0.55)');
    p.stroke((q) => poly(q, V), 7);
    p.sparkle(122, 70, 10);
    p.sparkle(200, 176, 8);
  }),

  // =====================================================================
  // LEGS
  // =====================================================================
  l_stubby: legs(18, 166, (p) => {
    const c = '#ff9a62';
    for (const x of [108, 192]) {
      p.roundRect(x - 26, 8, 52, 118, 24, c, { gloss: [x - 10, 40, 6, 22, 0] });
    }
    for (const [x, s] of [
      [100, -1],
      [200, 1],
    ] as const) {
      const foot = p.path((q) => {
        q.moveTo(x - 44 + s * 6, 160);
        q.bezierCurveTo(x - 50 + s * 6, 116, x + 48 + s * 6, 116, x + 44 + s * 6, 160);
        q.closePath();
      });
      p.shape(foot, '#fff1d6', { gloss: [x - 14 + s * 6, 136, 14, 6, -0.2], shade: 7 });
      for (const t of [-18, 0, 18]) {
        p.stroke((q) => {
          q.moveTo(x + t + s * 6, 160);
          q.lineTo(x + t + s * 6, 150);
        }, 4);
      }
    }
  }),

  l_duck: legs(22, 168, (p) => {
    const o = '#ffa21c';
    for (const x of [118, 182]) limb(p, (q) => { q.moveTo(x, 30); q.lineTo(x, 150); }, 14, o);
    for (const [x, s] of [
      [118, -1],
      [182, 1],
    ] as const) {
      const foot = p.path((q) => {
        q.moveTo(x, 146);
        q.lineTo(x + s * 64, 150);
        q.quadraticCurveTo(x + s * 56, 158, x + s * 62, 166);
        q.quadraticCurveTo(x + s * 40, 162, x + s * 30, 168);
        q.quadraticCurveTo(x + s * 14, 160, x - s * 6, 168);
        q.quadraticCurveTo(x - s * 10, 156, x, 146);
        q.closePath();
      });
      p.shape(foot, o, { shade: 5, gloss: undefined });
      p.stroke((q) => { q.moveTo(x, 152); q.lineTo(x + s * 36, 162); }, 3, tone(o, -0.4));
    }
    const puff = p.path((q) => furPath(q, 150, 30, 74, 28, 14, 10, 0));
    p.shape(puff, '#fffaf0', { gloss: [118, 20, 18, 6, 0], shade: 5 });
  }),

  l_spring: legs(20, 170, (p) => {
    for (const x of [112, 188]) {
      const coil = (q: Path2D) => {
        q.moveTo(x, 14);
        for (let i = 0; i < 6; i++) {
          q.lineTo(x + (i % 2 ? -24 : 24), 26 + i * 18);
        }
        q.lineTo(x, 130);
      };
      p.stroke(coil, 18, INK);
      p.stroke(coil, 9, '#c7d0e2');
      p.ctx.save();
      p.ctx.translate(-2, -2);
      p.stroke(coil, 3, '#ffffff');
      p.ctx.restore();
    }
    for (const [x, s] of [
      [108, -1],
      [192, 1],
    ] as const) {
      const toe = x + s * 40;
      const heel = x - s * 30;
      const shoe = p.path((q) => {
        q.moveTo(heel, 166);
        q.bezierCurveTo(heel - s * 4, 134, x, 122, x + s * 8, 136);
        q.bezierCurveTo(toe, 138, toe + s * 6, 156, toe, 166);
        q.closePath();
      });
      p.shape(shoe, '#ff4a5a', { gloss: [x - s * 6, 136, 10, 6, -0.3] });
      p.roundRect(Math.min(heel, toe) - 4, 160, 78, 12, 6, '#ffffff', { shade: 3, gloss: undefined, line: 5 });
    }
  }),

  l_tentacle: legs(24, 170, (p) => {
    const c = '#a066ff';
    const tent = (x0: number, x1: number, curl: number, col: string) => {
      const path = p.path((q) => {
        q.moveTo(x0 - 20, 30);
        q.bezierCurveTo(x0 - 26, 90, x1 - 30, 120, x1 - 8 * curl, 160);
        q.bezierCurveTo(x1 + 4 * curl, 176, x1 + 30 * curl, 172, x1 + 26 * curl, 152);
        q.bezierCurveTo(x1 + 22 * curl, 140, x1 + 8 * curl, 146, x1 + 12 * curl, 154);
        q.bezierCurveTo(x1 + 4, 130, x0 + 24, 100, x0 + 20, 30);
        q.closePath();
      });
      p.shape(path, col, { gloss: undefined, shade: 6 });
    };
    tent(130, 110, -1, tone(c, -0.15));
    tent(170, 192, 1, tone(c, -0.15));
    tent(96, 56, -1, c);
    tent(204, 246, 1, c);
    for (const [x, y] of [
      [70, 120],
      [62, 140],
      [232, 120],
      [240, 140],
    ] as const)
      p.circle(x, y, 6, '#ffc2f0', { line: 3, shade: 0, gloss: undefined });
    p.ellipse(150, 30, 92, 26, c, { gloss: [116, 20, 20, 6, 0] });
  }),

  l_frog: legs(22, 168, (p) => {
    const c = '#4fc27a';
    for (const s of [-1, 1]) {
      p.ellipse(150 + s * 64, 78, 46, 56, c, { gloss: [150 + s * 64 - 18, 58, 10, 16, -0.4], shade: 7 });
      limb(p, (q) => {
        q.moveTo(150 + s * 90, 108);
        q.quadraticCurveTo(150 + s * 60, 138, 150 + s * 36, 150);
      }, 22, c);
      for (const k of [-1, 0, 1]) {
        const tx = 150 + s * 36 + k * 20 + s * 10;
        p.stroke((q) => { q.moveTo(150 + s * 36, 152); q.lineTo(tx, 164); }, 13, INK);
        p.stroke((q) => { q.moveTo(150 + s * 36, 152); q.lineTo(tx, 164); }, 6, tone(c, 0.2));
        p.circle(tx, 164, 7, tone(c, 0.35), { line: 4, shade: 0, gloss: undefined });
      }
      for (const [x, y] of [
        [150 + s * 60, 64],
        [150 + s * 80, 92],
      ] as const)
        p.dot(x, y, 6, tone(c, -0.25));
    }
    p.ellipse(150, 30, 58, 22, tone(c, 0.1), { gloss: undefined, shade: 4 });
  }),

  l_roots: legs(22, 170, (p) => {
    const c = '#9a6a43';
    const root = (pts: [number, number, number, number, number, number], w: number) => {
      limb(p, (q) => {
        q.moveTo(150, 30);
        q.quadraticCurveTo(pts[0], pts[1], pts[2], pts[3]);
        q.quadraticCurveTo(pts[4], pts[5], pts[4] + (pts[4] - pts[2]) * 0.3, 168);
      }, w, c);
    };
    root([110, 80, 80, 120, 40, 160], 20);
    root([190, 80, 220, 120, 262, 160], 20);
    root([130, 100, 118, 136, 104, 160], 24);
    root([170, 100, 182, 136, 196, 160], 24);
    p.ellipse(150, 34, 60, 24, tone(c, 0.05), { gloss: undefined, shade: 5 });
    for (const [x, y, r] of [
      [114, 26, 16],
      [150, 20, 18],
      [188, 28, 15],
    ] as const)
      p.circle(x, y, r, '#5fcf54', { shade: 4, gloss: undefined });
    p.shape(
      p.path((q) => {
        q.moveTo(244, 140);
        q.bezierCurveTo(258, 112, 286, 118, 284, 128);
        q.bezierCurveTo(272, 142, 256, 146, 244, 140);
        q.closePath();
      }),
      '#7be04a',
      { shade: 3, line: 4, gloss: undefined },
    );
  }),

  l_wheels: legs(20, 170, (p) => {
    p.roundRect(134, 10, 32, 80, 10, '#8a90a8', { shade: 4, gloss: undefined });
    p.roundRect(56, 76, 188, 34, 16, '#ffb52e', {
      gloss: [90, 84, 20, 5, 0],
      inside: (pp) => {
        pp.ctx.fillStyle = INK;
        for (let x = 66; x < 240; x += 26) {
          pp.ctx.beginPath();
          pp.ctx.moveTo(x, 110);
          pp.ctx.lineTo(x + 12, 76);
          pp.ctx.lineTo(x + 22, 76);
          pp.ctx.lineTo(x + 10, 110);
          pp.ctx.fill();
        }
      },
    });
    for (const x of [92, 208]) {
      p.circle(x, 130, 40, '#2e2a40', { shade: 6, gloss: [x - 14, 112, 10, 6, -0.6], glossAlpha: 0.25 });
      p.circle(x, 130, 20, '#d5dbe8', { line: 5, shade: 4 });
      p.circle(x, 130, 6, '#ff5a6a', { line: 3, shade: 0, gloss: undefined });
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        p.dot(x + Math.cos(a) * 32, 130 + Math.sin(a) * 32, 3, '#4c4664');
      }
    }
  }),

  l_rocket: legs(18, 184, (p) => {
    for (const x of [108, 192]) {
      const flame = p.path((q) => {
        q.moveTo(x - 20, 124);
        q.bezierCurveTo(x - 26, 150, x - 6, 168, x, 186);
        q.bezierCurveTo(x + 6, 168, x + 26, 150, x + 20, 124);
        q.closePath();
      });
      const ctx = p.ctx;
      ctx.save();
      const g = ctx.createLinearGradient(0, 124, 0, 186);
      g.addColorStop(0, '#fff7b0');
      g.addColorStop(0.5, '#ffb52e');
      g.addColorStop(1, 'rgba(255,80,40,0.2)');
      ctx.fillStyle = g;
      ctx.fill(flame);
      ctx.restore();
      p.glow(x, 140, 40, '#ffb52e', 0.5);
      for (const s of [-1, 1]) {
        p.shape(p.path((q) => poly(q, [[x + s * 22, 60], [x + s * 40, 104], [x + s * 20, 100]])), '#ff4a5a', { shade: 3, gloss: undefined, line: 5 });
      }
      p.roundRect(x - 24, 8, 48, 104, 20, '#f3f5ff', {
        gloss: [x - 10, 34, 5, 18, 0],
        inside: (pp) => {
          pp.ctx.fillStyle = '#ff4a5a';
          pp.ctx.fillRect(x - 30, 46, 60, 14);
        },
      });
      p.shape(p.path((q) => poly(q, [[x - 18, 108], [x + 18, 108], [x + 24, 128], [x - 24, 128]])), '#6d7690', { shade: 3, gloss: undefined, line: 6 });
      p.circle(x, 80, 8, '#5ff2ff', { line: 4, shade: 2, gloss: undefined });
    }
  }),

  l_spider: legs(26, 170, (p) => {
    const c = '#3a2f5c';
    const legPts: [number, number, number, number][] = [
      [20, 150, 50, 60],
      [60, 166, 84, 40],
      [100, 168, 112, 56],
      [200, 168, 188, 56],
      [240, 166, 216, 40],
      [280, 150, 250, 60],
    ];
    for (const [fx, fy, kx, ky] of legPts) {
      const l = (q: Path2D) => {
        q.moveTo(150 + (fx - 150) * 0.15, 40);
        q.lineTo(kx, ky);
        q.lineTo(fx, fy);
      };
      p.stroke(l, 20, INK);
      p.stroke(l, 10, c);
      p.ctx.save();
      p.ctx.translate(-1.5, -2);
      p.stroke(l, 2.5, 'rgba(200,170,255,0.7)');
      p.ctx.restore();
      p.dot(kx, ky, 7, '#9b6bff');
    }
    p.ellipse(150, 38, 72, 30, c, { gloss: [124, 26, 22, 7, 0], glossAlpha: 0.3 });
    for (const x of [126, 150, 174]) p.dot(x, 46, 5, '#ff5a6a');
  }),

  l_ghost: legs(22, 176, (p) => {
    const c = '#eef0ff';
    p.glow(150, 90, 120, '#bfa8ff', 0.35);
    const tail = p.path((q) => {
      q.moveTo(58, 26);
      q.lineTo(242, 26);
      q.bezierCurveTo(246, 90, 210, 120, 196, 150);
      q.bezierCurveTo(186, 176, 210, 186, 226, 170);
      q.bezierCurveTo(216, 196, 168, 192, 170, 156);
      q.bezierCurveTo(150, 170, 130, 150, 136, 130);
      q.bezierCurveTo(110, 130, 90, 110, 100, 90);
      q.bezierCurveTo(70, 80, 56, 50, 58, 26);
      q.closePath();
    });
    p.shape(tail, c, { alpha: 0.92, gloss: [100, 44, 26, 8, -0.2], shadeColor: '#c4c0f0' });
    for (const [x, y, r] of [
      [70, 120, 8],
      [52, 92, 5],
      [236, 110, 6],
    ] as const)
      p.circle(x, y, r, c, { line: 4, shade: 0, alpha: 0.8, gloss: undefined });
  }),

  l_ufo: legs(22, 182, (p) => {
    const ctx = p.ctx;
    ctx.save();
    const beam = p.path((q) => poly(q, [[100, 50], [200, 50], [262, 184], [38, 184]]));
    const g = ctx.createLinearGradient(0, 50, 0, 184);
    g.addColorStop(0, 'rgba(200,255,120,0.75)');
    g.addColorStop(1, 'rgba(200,255,120,0.05)');
    ctx.fillStyle = g;
    ctx.fill(beam);
    ctx.strokeStyle = 'rgba(230,255,170,0.6)';
    ctx.lineWidth = 3;
    for (const y of [90, 126, 162]) {
      ctx.beginPath();
      const w = 50 + (y - 50) * 0.46;
      ctx.ellipse(150, y, w, 8, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
    p.ellipse(150, 46, 112, 26, '#c9d3e6', {
      gloss: [100, 36, 34, 6, 0],
      inside: (pp) => {
        pp.ctx.fillStyle = tone('#c9d3e6', -0.3);
        pp.ctx.fillRect(0, 50, 300, 30);
      },
    });
    p.ellipse(150, 30, 52, 18, '#9aa3c0', { shade: 3, gloss: undefined });
    for (const [i, col] of ['#ff5a6a', '#ffd23f', '#5ff2ff', '#ffd23f', '#ff5a6a'].entries()) {
      const x = 70 + i * 40;
      p.glow(x, 54, 14, col, 0.7);
      p.circle(x, 54, 6, col, { line: 3, shade: 0, gloss: undefined });
    }
  }),

  l_crystal: legs(24, 170, (p) => {
    const shard = (cx: number, top: number, bottom: number, w: number, col: string, lean: number) => {
      const pts: Pt[] = [
        [cx - w * 0.5, top],
        [cx + w * 0.5, top],
        [cx + w * 0.6 + lean * 0.5, (top + bottom) * 0.55],
        [cx + lean, bottom],
        [cx - w * 0.6 + lean * 0.5, (top + bottom) * 0.55],
      ];
      p.shape(p.path((q) => poly(q, pts)), col, {
        gloss: undefined,
        shade: 7,
        inside: (pp) => {
          pp.stroke((q) => { q.moveTo(cx, top); q.lineTo(cx + lean, bottom); }, 3, 'rgba(255,255,255,0.6)');
        },
      });
    };
    p.glow(150, 90, 110, '#7fd8ff', 0.4);
    shard(78, 40, 150, 40, '#c3a6ff', -22);
    shard(222, 40, 150, 40, '#c3a6ff', 22);
    shard(118, 30, 168, 50, '#7fd8ff', -6);
    shard(182, 30, 168, 50, '#7fd8ff', 6);
    p.ellipse(150, 32, 80, 22, '#9d6bff', { shade: 4, gloss: [120, 24, 20, 5, 0] });
    p.sparkle(112, 96, 9);
    p.sparkle(200, 120, 7);
  }),
};
