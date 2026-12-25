import Phaser from 'phaser';
import { INK, Painter, tone } from './painter';

function canvasTex(scene: Phaser.Scene, key: string, w: number, h: number, draw: (ctx: CanvasRenderingContext2D, p: Painter) => void) {
  if (scene.textures.exists(key)) return;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  draw(ctx, new Painter(ctx));
  scene.textures.addCanvas(key, c);
}

export function makeFxTextures(scene: Phaser.Scene) {
  canvasTex(scene, 'fx:glow', 256, 256, (ctx) => {
    const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, 'rgba(255,255,255,0.9)');
    g.addColorStop(0.35, 'rgba(255,255,255,0.45)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
  });
  canvasTex(scene, 'fx:rays', 512, 512, (ctx) => {
    ctx.translate(256, 256);
    const n = 14;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const g = ctx.createRadialGradient(0, 0, 20, 0, 0, 256);
      g.addColorStop(0, 'rgba(255,245,180,0.9)');
      g.addColorStop(1, 'rgba(255,245,180,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, 256, a - 0.11, a + 0.11);
      ctx.closePath();
      ctx.fill();
    }
  });
  canvasTex(scene, 'fx:dot', 32, 32, (ctx) => {
    const g = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.5, 'rgba(255,255,255,0.8)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 32, 32);
  });
  canvasTex(scene, 'fx:star', 48, 48, (_ctx, p) => {
    p.sparkle(24, 24, 22, '#ffffff');
  });
  canvasTex(scene, 'fx:spark', 64, 16, (ctx) => {
    const g = ctx.createLinearGradient(0, 0, 64, 0);
    g.addColorStop(0, 'rgba(255,255,255,0)');
    g.addColorStop(0.7, 'rgba(255,255,255,1)');
    g.addColorStop(1, 'rgba(255,255,255,0.6)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(32, 8, 32, 5, 0, 0, Math.PI * 2);
    ctx.fill();
  });
  canvasTex(scene, 'fx:smoke', 96, 96, (ctx) => {
    for (const [x, y, r] of [
      [48, 52, 30],
      [30, 46, 20],
      [66, 44, 22],
      [48, 32, 22],
    ] as const) {
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, 'rgba(255,255,255,0.85)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  });
  canvasTex(scene, 'fx:bubble', 40, 40, (ctx) => {
    ctx.strokeStyle = 'rgba(255,255,255,0.9)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(20, 20, 16, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.95)';
    ctx.beginPath();
    ctx.arc(14, 13, 4, 0, Math.PI * 2);
    ctx.fill();
  });
  canvasTex(scene, 'fx:goo', 32, 32, (_ctx, p) => {
    p.circle(16, 16, 11, '#ffffff', { line: 0, noLine: true, shade: 3, shadeColor: '#d8d8d8' });
  });
  canvasTex(scene, 'fx:confetti', 16, 24, (ctx) => {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 16, 24);
  });
  canvasTex(scene, 'ui:coin', 72, 72, (_ctx, p) => {
    p.circle(36, 36, 30, '#ffc928', { line: 5, shade: 6, shadeColor: '#e08a00', gloss: [26, 24, 10, 6, -0.6] });
    p.circle(36, 36, 19, '#ffdd55', { line: 3, shade: 0, gloss: undefined });
    const ctx = p.ctx;
    ctx.fillStyle = '#c46d00';
    ctx.font = 'bold 30px Fredoka, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('$', 36, 38);
  });
  canvasTex(scene, 'ui:lock', 64, 72, (_ctx, p) => {
    p.stroke((q) => {
      q.moveTo(18, 34);
      q.lineTo(18, 22);
      q.arc(32, 22, 14, Math.PI, 0);
      q.lineTo(46, 34);
    }, 16, INK);
    p.stroke((q) => {
      q.moveTo(18, 34);
      q.lineTo(18, 22);
      q.arc(32, 22, 14, Math.PI, 0);
      q.lineTo(46, 34);
    }, 7, '#c9d1e0');
    p.roundRect(8, 30, 48, 38, 10, '#ffc928', { line: 5, shade: 5 });
    p.dot(32, 46, 6, INK);
    p.fill((q) => q.rect(29, 46, 6, 12), INK);
  });
  canvasTex(scene, 'ui:hand', 110, 120, (_ctx, p) => {
    const skin = '#ffe0c2';
    const hand = p.path((q) => {
      q.moveTo(40, 112);
      q.bezierCurveTo(22, 96, 14, 78, 18, 66);
      q.bezierCurveTo(22, 58, 32, 60, 38, 70);
      q.lineTo(38, 18);
      q.bezierCurveTo(38, 4, 58, 4, 58, 18);
      q.lineTo(58, 52);
      q.bezierCurveTo(60, 44, 76, 44, 76, 56);
      q.bezierCurveTo(78, 48, 92, 48, 92, 62);
      q.bezierCurveTo(96, 56, 106, 60, 104, 72);
      q.lineTo(100, 96);
      q.bezierCurveTo(96, 108, 88, 114, 80, 114);
      q.closePath();
    });
    p.shape(path2(hand), skin, { gloss: [46, 24, 4, 10, 0], shade: 6, shadeColor: tone(skin, -0.25) });
  });
}

const path2 = (p: Path2D) => p;
