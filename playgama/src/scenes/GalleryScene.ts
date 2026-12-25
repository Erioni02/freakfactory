import Phaser from 'phaser';
import { CreatureView } from '../art/CreatureView';
import { PART_ART } from '../art/parts';
import { ensurePart } from '../art/textures';
import { MUTATIONS, MutationId, PARTS } from '../game/data';

/** Dev-only art gallery: /?gallery  (add &page=1 for creatures, &page=2 for mutations) */
export class GalleryScene extends Phaser.Scene {
  constructor() {
    super('Gallery');
  }

  create() {
    const page = Number(new URLSearchParams(location.search).get('page') ?? 0);
    this.cameras.main.setBackgroundColor('#3a2a5e');
    const { width } = this.scale;
    if (page === 0) {
      const ids = PARTS.map((p) => p.id).filter((id) => PART_ART[id]);
      ids.forEach((id, i) => {
        const col = i % 8;
        const row = Math.floor(i / 8);
        const x = 130 + col * 230;
        const y = 120 + row * 210;
        this.add.rectangle(x, y, 220, 200, 0xffffff, 0.06);
        this.add.image(x, y - 10, ensurePart(this, id)).setScale(0.6);
        this.add.text(x, y + 85, id, { fontFamily: 'Fredoka', fontSize: '20px', color: '#fff' }).setOrigin(0.5);
      });
    } else {
      const heads = PARTS.filter((p) => p.slot === 'head' && PART_ART[p.id]);
      const bodies = PARTS.filter((p) => p.slot === 'body' && PART_ART[p.id]);
      const legs = PARTS.filter((p) => p.slot === 'legs' && PART_ART[p.id]);
      const n = 12;
      for (let i = 0; i < n; i++) {
        const mut: MutationId | null = page === 2 ? MUTATIONS[i % MUTATIONS.length].id : null;
        const c = {
          head: heads[i % heads.length].id,
          body: bodies[(i * 5 + 1) % bodies.length].id,
          legs: legs[(i * 7 + 2) % legs.length].id,
          mut,
        };
        if (page === 3) {
          c.head = heads[i % heads.length].id;
          c.body = bodies[i % bodies.length].id;
          c.legs = legs[i % legs.length].id;
        }
        const col = i % 6;
        const row = Math.floor(i / 6);
        const x = 170 + col * (width - 200) / 6;
        const y = 480 + row * 500;
        new CreatureView(this, x, y, c).setScale(0.62);
      }
    }
  }
}
