// Small cartoon painting toolkit on top of Canvas 2D.
// Every shape gets: a cel shadow (bottom-right), a gloss highlight and a thick ink outline.

export const INK = '#2a1838';

export function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function rgbToHex(r: number, g: number, b: number): string {
  const c = (v: number) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0');
  return `#${c(r)}${c(g)}${c(b)}`;
}

/** amt < 0 darkens towards a purple-ish ink, amt > 0 lightens towards white */
export function tone(hex: string, amt: number): string {
  const [r, g, b] = hexToRgb(hex);
  if (amt >= 0) return rgbToHex(r + (255 - r) * amt, g + (255 - g) * amt, b + (255 - b) * amt);
  const a = -amt;
  // darken towards a cool purple so shadows feel cartoony rather than muddy
  return rgbToHex(r + (52 - r) * a, g + (28 - g) * a, b + (78 - b) * a);
}

export function rgba(hex: string, a: number): string {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r},${g},${b},${a})`;
}

export interface ShapeOpts {
  /** cel shadow offset; 0 disables */
  shade?: number;
  shadeColor?: string;
  /** gloss ellipse: [x, y, rx, ry, rotation] */
  gloss?: [number, number, number, number, number?];
  glossAlpha?: number;
  line?: number;
  ink?: string;
  /** fill-only, no outline */
  noLine?: boolean;
  alpha?: number;
  /** draw additional details clipped inside the shape before the outline */
  inside?: (p: Painter) => void;
}

export class Painter {
  constructor(public ctx: CanvasRenderingContext2D) {}

  path(build: (p: Path2D) => void): Path2D {
    const p = new Path2D();
    build(p);
    return p;
  }

  /** Fill a shape with cartoon shading and an ink outline. */
  shape(path: Path2D, base: string, o: ShapeOpts = {}): Path2D {
    const ctx = this.ctx;
    const shade = o.shade ?? 9;
    ctx.save();
    if (o.alpha !== undefined) ctx.globalAlpha = o.alpha;
    ctx.save();
    ctx.clip(path);
    if (shade > 0) {
      ctx.fillStyle = o.shadeColor ?? tone(base, -0.32);
      ctx.fill(path);
      ctx.translate(-shade * 0.7, -shade);
    }
    ctx.fillStyle = base;
    ctx.fill(path);
    if (shade > 0) ctx.translate(shade * 0.7, shade);
    if (o.inside) o.inside(this);
    if (o.gloss) {
      const [x, y, rx, ry, rot] = o.gloss;
      ctx.fillStyle = `rgba(255,255,255,${o.glossAlpha ?? 0.42})`;
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, rot ?? -0.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    if (!o.noLine) {
      ctx.lineWidth = o.line ?? 7;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.strokeStyle = o.ink ?? INK;
      ctx.stroke(path);
    }
    ctx.restore();
    return path;
  }

  circle(x: number, y: number, r: number, base: string, o: ShapeOpts = {}) {
    return this.shape(
      this.path((p) => p.arc(x, y, r, 0, Math.PI * 2)),
      base,
      { gloss: [x - r * 0.35, y - r * 0.4, r * 0.32, r * 0.2], ...o },
    );
  }

  ellipse(x: number, y: number, rx: number, ry: number, base: string, o: ShapeOpts = {}) {
    return this.shape(
      this.path((p) => p.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2)),
      base,
      { gloss: [x - rx * 0.35, y - ry * 0.45, rx * 0.3, ry * 0.18], ...o },
    );
  }

  roundRect(x: number, y: number, w: number, h: number, r: number, base: string, o: ShapeOpts = {}) {
    return this.shape(
      this.path((p) => roundRectPath(p, x, y, w, h, r)),
      base,
      { gloss: [x + w * 0.28, y + h * 0.22, w * 0.18, h * 0.1, -0.3], ...o },
    );
  }

  /** a plain ink stroke along a path */
  stroke(build: (p: Path2D) => void, width = 6, color = INK) {
    const ctx = this.ctx;
    ctx.save();
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = color;
    ctx.stroke(this.path(build));
    ctx.restore();
  }

  fill(build: (p: Path2D) => void, color: string) {
    this.ctx.save();
    this.ctx.fillStyle = color;
    this.ctx.fill(this.path(build));
    this.ctx.restore();
  }

  dot(x: number, y: number, r: number, color: string) {
    this.fill((p) => p.arc(x, y, r, 0, Math.PI * 2), color);
  }

  /** soft radial glow */
  glow(x: number, y: number, r: number, color: string, a = 0.7) {
    const ctx = this.ctx;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, rgba(color, a));
    g.addColorStop(1, rgba(color, 0));
    ctx.save();
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // ---------------- faces ----------------

  eye(
    x: number,
    y: number,
    r: number,
    o: {
      iris?: string;
      look?: [number, number];
      lid?: 'none' | 'half' | 'angry' | 'sad' | 'sleepy';
      skin?: string;
      slit?: boolean;
      pupil?: number;
      sclera?: string;
      line?: number;
    } = {},
  ) {
    const ctx = this.ctx;
    const look = o.look ?? [0.15, 0.1];
    const iris = o.iris ?? '#3b2a66';
    const line = o.line ?? Math.max(4, r * 0.18);
    const sclera = this.path((p) => p.arc(x, y, r, 0, Math.PI * 2));
    ctx.save();
    ctx.save();
    ctx.clip(sclera);
    ctx.fillStyle = o.sclera ?? '#ffffff';
    ctx.fill(sclera);
    // subtle shading on the sclera
    ctx.fillStyle = 'rgba(80,60,140,0.16)';
    ctx.beginPath();
    ctx.arc(x + r * 0.25, y + r * 0.3, r, 0, Math.PI * 2);
    ctx.arc(x, y, r * 1.2, 0, Math.PI * 2, true);
    ctx.fill();
    const ix = x + look[0] * r;
    const iy = y + look[1] * r;
    const ir = r * 0.6;
    ctx.fillStyle = iris;
    ctx.beginPath();
    ctx.arc(ix, iy, ir, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = tone(iris, 0.35);
    ctx.beginPath();
    ctx.arc(ix + ir * 0.15, iy + ir * 0.25, ir * 0.62, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#120a1e';
    ctx.beginPath();
    if (o.slit) ctx.ellipse(ix, iy, ir * 0.22, ir * 0.85, 0, 0, Math.PI * 2);
    else ctx.arc(ix, iy, ir * (o.pupil ?? 0.5), 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(ix - ir * 0.35, iy - ir * 0.38, ir * 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(ix + ir * 0.35, iy + ir * 0.3, ir * 0.13, 0, Math.PI * 2);
    ctx.fill();
    // lids
    const lid = o.lid ?? 'none';
    if (lid !== 'none') {
      ctx.fillStyle = o.skin ?? '#888';
      ctx.beginPath();
      if (lid === 'half' || lid === 'sleepy') {
        const ly = lid === 'sleepy' ? y + r * 0.05 : y - r * 0.25;
        ctx.rect(x - r * 1.2, y - r * 1.2, r * 2.4, ly - (y - r * 1.2));
      } else if (lid === 'angry') {
        ctx.moveTo(x - r * 1.3, y - r * 1.3);
        ctx.lineTo(x + r * 1.3, y - r * 1.3);
        ctx.lineTo(x + r * 1.3, y - r * 0.05);
        ctx.lineTo(x - r * 1.3, y - r * 0.75);
      } else if (lid === 'sad') {
        ctx.moveTo(x - r * 1.3, y - r * 1.3);
        ctx.lineTo(x + r * 1.3, y - r * 1.3);
        ctx.lineTo(x + r * 1.3, y - r * 0.75);
        ctx.lineTo(x - r * 1.3, y - r * 0.05);
      }
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#2a1838';
      ctx.lineWidth = line;
      ctx.stroke();
    }
    ctx.restore();
    ctx.lineWidth = line;
    ctx.strokeStyle = INK;
    ctx.stroke(sclera);
    ctx.restore();
  }

  /** open mouth with optional teeth and tongue */
  mouth(
    x: number,
    y: number,
    w: number,
    h: number,
    o: {
      teeth?: 'none' | 'top' | 'both' | 'fangs' | 'buck' | 'zigzag';
      tongue?: boolean;
      flat?: number;
      line?: number;
      inner?: string;
    } = {},
  ) {
    const ctx = this.ctx;
    const flat = o.flat ?? 0.15;
    const m = this.path((p) => {
      p.moveTo(x - w / 2, y);
      p.quadraticCurveTo(x, y - h * flat, x + w / 2, y);
      p.bezierCurveTo(x + w / 2, y + h * 0.9, x - w / 2, y + h * 0.9, x - w / 2, y);
      p.closePath();
    });
    ctx.save();
    ctx.save();
    ctx.clip(m);
    ctx.fillStyle = o.inner ?? '#5b1630';
    ctx.fill(m);
    if (o.tongue) {
      ctx.fillStyle = '#ff6f8e';
      ctx.beginPath();
      ctx.ellipse(x + w * 0.08, y + h * 0.75, w * 0.28, h * 0.38, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ff9fb4';
      ctx.beginPath();
      ctx.ellipse(x - w * 0.02, y + h * 0.62, w * 0.1, h * 0.1, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#fffbea';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    const t = o.teeth ?? 'none';
    if (t === 'top' || t === 'both') {
      const n = Math.max(3, Math.round(w / 22));
      const tw = w / n;
      for (let i = 0; i < n; i++) {
        ctx.beginPath();
        ctx.rect(x - w / 2 + i * tw, y - h * 0.3, tw, h * 0.42);
        ctx.fill();
        ctx.stroke();
      }
      if (t === 'both') {
        for (let i = 1; i < n - 1; i++) {
          ctx.beginPath();
          ctx.rect(x - w / 2 + i * tw, y + h * 0.5, tw, h * 0.4);
          ctx.fill();
          ctx.stroke();
        }
      }
    } else if (t === 'fangs') {
      for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(x + s * w * 0.3, y - 2);
        ctx.lineTo(x + s * w * 0.18, y - 2);
        ctx.lineTo(x + s * w * 0.24, y + h * 0.45);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    } else if (t === 'zigzag') {
      ctx.beginPath();
      const n = Math.max(4, Math.round(w / 16));
      ctx.moveTo(x - w / 2, y - 4);
      for (let i = 0; i <= n; i++) {
        const px = x - w / 2 + (i / n) * w;
        ctx.lineTo(px, y - 4);
        if (i < n) ctx.lineTo(px + w / n / 2, y + h * 0.32);
      }
      ctx.lineTo(x + w / 2, y - 10);
      ctx.lineTo(x - w / 2, y - 10);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
    if (t === 'buck') {
      this.roundRect(x - w * 0.2, y - h * 0.08, w * 0.19, h * 0.62, 5, '#fffbea', { line: 4, shade: 3, gloss: undefined });
      this.roundRect(x + w * 0.01, y - h * 0.08, w * 0.19, h * 0.62, 5, '#fffbea', { line: 4, shade: 3, gloss: undefined });
    }
    ctx.lineWidth = o.line ?? 6;
    ctx.lineJoin = 'round';
    ctx.strokeStyle = INK;
    ctx.stroke(m);
    ctx.restore();
  }

  smile(x: number, y: number, w: number, depth: number, width = 6) {
    this.stroke((p) => {
      p.moveTo(x - w / 2, y);
      p.quadraticCurveTo(x, y + depth, x + w / 2, y);
    }, width);
  }

  blush(x: number, y: number, rx: number, ry = rx * 0.6, color = '#ff6f9e', a = 0.45) {
    this.ctx.save();
    this.ctx.fillStyle = rgba(color, a);
    this.ctx.beginPath();
    this.ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    this.ctx.fill();
    this.ctx.restore();
  }

  /** 4 point sparkle */
  sparkle(x: number, y: number, r: number, color = '#ffffff') {
    this.fill((p) => {
      p.moveTo(x, y - r);
      p.quadraticCurveTo(x + r * 0.15, y - r * 0.15, x + r, y);
      p.quadraticCurveTo(x + r * 0.15, y + r * 0.15, x, y + r);
      p.quadraticCurveTo(x - r * 0.15, y + r * 0.15, x - r, y);
      p.quadraticCurveTo(x - r * 0.15, y - r * 0.15, x, y - r);
    }, color);
  }
}

export function roundRectPath(p: Path2D | CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  r = Math.min(r, w / 2, h / 2);
  p.moveTo(x + r, y);
  p.lineTo(x + w - r, y);
  p.quadraticCurveTo(x + w, y, x + w, y + r);
  p.lineTo(x + w, y + h - r);
  p.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  p.lineTo(x + r, y + h);
  p.quadraticCurveTo(x, y + h, x, y + h - r);
  p.lineTo(x, y + r);
  p.quadraticCurveTo(x, y, x + r, y);
  p.closePath();
}

/** wobbly closed blob through points using smooth quadratic joins */
export function blobPath(p: Path2D, pts: [number, number][]) {
  const n = pts.length;
  const mid = (a: [number, number], b: [number, number]): [number, number] => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const start = mid(pts[n - 1], pts[0]);
  p.moveTo(start[0], start[1]);
  for (let i = 0; i < n; i++) {
    const cur = pts[i];
    const next = pts[(i + 1) % n];
    const m = mid(cur, next);
    p.quadraticCurveTo(cur[0], cur[1], m[0], m[1]);
  }
  p.closePath();
}

/** fuzzy outline: a circle-ish shape with spiky fur tufts */
export function furPath(p: Path2D, cx: number, cy: number, rx: number, ry: number, tufts: number, depth: number, phase = 0) {
  for (let i = 0; i <= tufts; i++) {
    const a0 = phase + (i / tufts) * Math.PI * 2;
    const a1 = phase + ((i + 0.5) / tufts) * Math.PI * 2;
    const x0 = cx + Math.cos(a0) * rx;
    const y0 = cy + Math.sin(a0) * ry;
    const x1 = cx + Math.cos(a1) * (rx + depth);
    const y1 = cy + Math.sin(a1) * (ry + depth);
    if (i === 0) p.moveTo(x0, y0);
    else p.quadraticCurveTo(cx + Math.cos(a0 - 0.15) * (rx + depth * 0.2), cy + Math.sin(a0 - 0.15) * (ry + depth * 0.2), x0, y0);
    if (i < tufts) p.quadraticCurveTo(cx + Math.cos(a1 - 0.1) * (rx + depth * 0.6), cy + Math.sin(a1 - 0.1) * (ry + depth * 0.6), x1, y1);
  }
  p.closePath();
}
