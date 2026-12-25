import Phaser from 'phaser';
import { CreatureView } from '../art/CreatureView';
import { PART_ART } from '../art/parts';
import { ensurePart } from '../art/textures';
import { PART_BY_ID, RARITIES, SLOTS, Slot } from '../game/data';
import { comboKey, creatureName } from '../game/economy';
import { GameState, Selection } from '../game/state';
import { Audio } from '../systems/audio';
import { C, txt } from '../ui/theme';
import { cellTex, panelTex } from '../ui/uitex';
import { Button } from '../ui/widgets';

export const FUSION_W = 900;
export const FUSION_H = 700;

// landscape geometry (fixed-aspect 1920x1080 design)
const CELL = 92;
const CELL_GAP = 102;
const ROW_Y = [92, 236, 380];
const CELLS_X = 392;
// portrait geometry: the panel fills the whole 1080-wide canvas so the part
// bins get a 150 px pitch — that keeps every bin a >=44 CSS px touch target on
// phones, where the fixed-aspect scale is only ~0.30-0.40x.
const P_W = 1080;
const P_CELL = 122;
const P_CELL_GAP = 150;
const P_ROW_Y = [84, 230, 376];
const P_CELLS_X = 318;
const P_CHAMBER_X = 162;
const SLOT_LABEL: Record<Slot, string> = { head: 'HEADS', body: 'BODIES', legs: 'LEGS' };

interface CellView {
  bg: Phaser.GameObjects.Image;
  icon: Phaser.GameObjects.Image;
  dot: Phaser.GameObjects.Arc;
  shine: Phaser.GameObjects.Image;
}

/** Left panel: the fusion chamber, the three part bins and the FUSE button. */
export class FusionPanel extends Phaser.GameObjects.Container {
  gs: GameState;
  sel: Selection = { head: -1, body: -1, legs: -1 };
  cells: Record<Slot, CellView[]> = { head: [], body: [], legs: [] };
  counts: Record<Slot, Phaser.GameObjects.Text> = {} as Record<Slot, Phaser.GameObjects.Text>;
  fuseBtn: Button;
  chamberX = 190;
  private cell = CELL;
  chamberFloorY = 80 + 452;
  preview?: CreatureView;
  previewKey = '';
  previewLabel: Phaser.GameObjects.Text;
  hint: Phaser.GameObjects.Text;
  hintIcons: Phaser.GameObjects.Image[] = [];
  liquid: Phaser.GameObjects.Rectangle;
  chamberGlow: Phaser.GameObjects.Image;
  busy = false;
  onFuse: () => void = () => undefined;
  /** world position for a slot's next free cell (for flying parts) */

  constructor(scene: Phaser.Scene, x: number, y: number, state: GameState) {
    super(scene, x, y);
    this.gs = state;
    // portrait takes the full canvas width so the bins can be touch-sized
    const portrait = scene.scale.height > scene.scale.width;
    const w = portrait ? P_W : FUSION_W;
    const cell = portrait ? P_CELL : CELL;
    const gap = portrait ? P_CELL_GAP : CELL_GAP;
    const cellsX = portrait ? P_CELLS_X : CELLS_X;
    const rowY = portrait ? P_ROW_Y : ROW_Y;
    const chamberX = portrait ? P_CHAMBER_X : 190;
    const binRight = cellsX + 4 * gap + cell;
    this.cell = cell;
    this.chamberX = chamberX;
    this.add(scene.add.image(0, 0, panelTex(scene, w, FUSION_H, 'metal')).setOrigin(0));
    // header tab
    this.add(txt(scene, chamberX, 40, 'FUSION LAB', { size: 36, font: 'title', color: '#9dff5a' }));

    // chamber
    this.add(scene.add.image(this.chamberX, 80, 'mach:chamber_back').setOrigin(0.5, 0));
    this.chamberGlow = scene.add.image(this.chamberX, 330, 'fx:glow').setTint(0x7be04a).setScale(1.6, 2.2).setAlpha(0.18).setBlendMode(Phaser.BlendModes.ADD);
    this.add(this.chamberGlow);
    this.liquid = scene.add.rectangle(this.chamberX, 80 + 470, 236, 0, 0x7be04a, 0.45).setOrigin(0.5, 1);
    this.add(this.liquid);
    this.previewLabel = txt(scene, this.chamberX, 640 - 6, '', { size: 24, wrap: 300, color: '#bffcff' });
    this.hint = txt(scene, this.chamberX, 250, 'Grab parts from\nthe conveyor!', { size: 28, color: '#bffcff', wrap: 220 });
    this.add(this.hint);
    SLOTS.forEach((s, i) => {
      const ic = scene.add.image(this.chamberX - 60 + i * 60, 350, `icon:${s}`).setScale(0.55);
      this.hintIcons.push(ic);
      this.add(ic);
    });
    this.add(scene.add.image(this.chamberX, 80, 'mach:chamber_front').setOrigin(0.5, 0).setName('chamberFront'));
    this.add(this.previewLabel);

    // bins
    SLOTS.forEach((s, r) => {
      const y = rowY[r];
      this.add(scene.add.image(cellsX + 2, y - 2, `icon:${s}`).setScale(0.36).setOrigin(0, 0.5));
      this.add(txt(scene, cellsX + 44, y, SLOT_LABEL[s], { size: 26, align: 'left' }).setOrigin(0, 0.5));
      this.counts[s] = txt(scene, binRight, y, '0/3', { size: 24, color: '#c9c2ea', align: 'right' }).setOrigin(1, 0.5);
      this.add(this.counts[s]);
      for (let i = 0; i < 5; i++) {
        const cx = cellsX + cell / 2 + i * gap;
        const cy = y + 32 + cell / 2;
        const bg = scene.add.image(cx, cy, cellTex(scene, cell, 'empty'));
        const shine = scene.add.image(cx, cy, 'fx:glow').setTint(0xfff3a0).setBlendMode(Phaser.BlendModes.ADD).setScale(0.6).setVisible(false);
        const icon = scene.add.image(cx, cy, '__WHITE').setVisible(false);
        const dot = scene.add.circle(cx + cell / 2 - 12, cy - cell / 2 + 12, 9, 0xffffff).setStrokeStyle(4, C.ink).setVisible(false);
        // tap target spans the full column pitch (cell + gap) so the gaps between
        // parts are not dead zones on touch screens
        const pad = (gap - cell) / 2;
        bg.setInteractive(new Phaser.Geom.Rectangle(-pad, -pad, gap, gap), Phaser.Geom.Rectangle.Contains);
        bg.input!.cursor = 'pointer';
        bg.on('pointerdown', () => this.select(s, i));
        this.add([bg, shine, icon, dot]);
        this.cells[s].push({ bg, icon, dot, shine });
      }
    });

    this.fuseBtn = new Button(scene, cellsX + cell / 2 + 2 * gap, portrait ? 615 : 610, {
      w: 480,
      h: portrait ? 150 : 128,
      color: C.green,
      label: 'FUSE!',
      size: 54,
      silent: true,
      onClick: () => this.onFuse(),
    });
    this.add(this.fuseBtn);
    scene.add.existing(this);
    this.refresh();
  }

  cellWorld(slot: Slot, i: number): Phaser.Math.Vector2 {
    const cell = this.cells[slot][Math.min(4, Math.max(0, i))];
    const m = this.getWorldTransformMatrix();
    return new Phaser.Math.Vector2(m.transformPoint(cell.bg.x, cell.bg.y, new Phaser.Math.Vector2()));
  }

  chamberWorld(): Phaser.Math.Vector2 {
    const m = this.getWorldTransformMatrix();
    return new Phaser.Math.Vector2(m.transformPoint(this.chamberX, 330, new Phaser.Math.Vector2()));
  }

  select(s: Slot, i: number) {
    if (this.busy) return;
    if (i >= this.gs.d.bins[s].length) return;
    this.sel[s] = i;
    Audio.click();
    this.refresh();
    this.scene.tweens.add({ targets: this.cells[s][i].icon, scale: { from: this.cells[s][i].icon.scale * 1.2, to: this.cells[s][i].icon.scale }, duration: 200, ease: 'Back.easeOut' });
  }

  /** keep selections valid; prefer the rarest part when nothing sensible is chosen */
  private fixSelection() {
    for (const s of SLOTS) {
      const bin = this.gs.d.bins[s];
      if (bin.length === 0) {
        this.sel[s] = -1;
        continue;
      }
      if (this.sel[s] < 0 || this.sel[s] >= bin.length) {
        let best = 0;
        bin.forEach((b, i) => {
          const r = PART_BY_ID[b.id].rarity + (b.shiny ? 0.5 : 0);
          const rb = PART_BY_ID[bin[best].id].rarity + (bin[best].shiny ? 0.5 : 0);
          if (r > rb) best = i;
        });
        this.sel[s] = best;
      }
    }
  }

  refresh() {
    this.fixSelection();
    const cap = this.gs.binCap();
    for (const s of SLOTS) {
      const bin = this.gs.d.bins[s];
      this.counts[s].setText(`${bin.length}/${cap}`).setColor(bin.length >= cap ? '#ffb02e' : '#c9c2ea');
      this.cells[s].forEach((cv, i) => {
        const locked = i >= cap;
        const item = bin[i];
        cv.bg.setVisible(!locked);
        if (!item) {
          cv.bg.setTexture(cellTex(this.scene, this.cell, 'empty'));
          cv.icon.setVisible(false);
          cv.dot.setVisible(false);
          cv.shine.setVisible(false);
          return;
        }
        cv.bg.setTexture(cellTex(this.scene, this.cell, this.sel[s] === i ? 'selected' : 'filled'));
        const art = PART_ART[item.id];
        cv.icon.setTexture(ensurePart(this.scene, item.id)).setVisible(true);
        cv.icon.setScale(Math.min((this.cell - 8) / art.w, (this.cell - 8) / art.h));
        cv.dot.setFillStyle(RARITIES[PART_BY_ID[item.id].rarity].color).setVisible(true);
        cv.shine.setVisible(item.shiny);
      });
    }
    this.fuseBtn.setEnabled(!this.busy && this.gs.canFuse(this.sel));
    this.updatePreview();
  }

  private updatePreview() {
    const ok = this.gs.canFuse(this.sel) && !this.busy;
    const key = ok
      ? comboKey(this.gs.d.bins.head[this.sel.head].id, this.gs.d.bins.body[this.sel.body].id, this.gs.d.bins.legs[this.sel.legs].id)
      : '';
    this.hint.setVisible(!ok && !this.busy);
    this.hintIcons.forEach((ic, i) => {
      const has = this.gs.d.bins[SLOTS[i]].length > 0;
      ic.setVisible(!ok && !this.busy).setAlpha(has ? 1 : 0.3).setTint(has ? 0xffffff : 0x6a6290);
    });
    if (key === this.previewKey) return;
    this.previewKey = key;
    this.preview?.destroy();
    this.preview = undefined;
    if (!ok) {
      this.previewLabel.setText('');
      return;
    }
    const [h, b, l] = key.split('|');
    const c = { head: h, body: b, legs: l, mut: null };
    this.preview = new CreatureView(this.scene, this.chamberX, this.chamberFloorY, c, { hologram: true, shadow: false });
    const sc = Math.min(0.66, 370 / this.preview.totalHeight);
    this.preview.setScale(sc);
    const front = this.getByName('chamberFront') as Phaser.GameObjects.Image;
    this.addAt(this.preview, this.getIndex(front));
    const known = this.gs.d.discovered.includes(key);
    this.previewLabel.setText(known ? creatureName(h, b, l) : '??? NEW COMBO ???').setColor(known ? '#bffcff' : '#9dff5a');
  }

  /** remove hologram (during fuse animation) */
  clearPreview() {
    this.preview?.destroy();
    this.preview = undefined;
    this.previewKey = '';
    this.previewLabel.setText('');
  }

  update(time: number) {
    this.chamberGlow.setAlpha(0.14 + Math.sin(time / 500) * 0.05);
    for (const s of SLOTS) for (const cv of this.cells[s]) if (cv.shine.visible) cv.shine.setAlpha(0.5 + Math.sin(time / 200) * 0.3);
  }
}
