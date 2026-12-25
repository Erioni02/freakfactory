import Phaser from 'phaser';
import '@fontsource/fredoka/latin-500.css';
import '@fontsource/fredoka/latin-700.css';
import '@fontsource/luckiest-guy/latin-400.css';
import { Platform } from './systems/platform';
import { Audio } from './systems/audio';
import { BootScene } from './scenes/BootScene';
import { GalleryScene } from './scenes/GalleryScene';
import { TitleScene } from './scenes/TitleScene';
import { GameScene } from './scenes/GameScene';
import { selfCheck } from './game/economy';
import { loadSaveAsync } from './game/save';
import { setLanguage } from './game/language';
import { isPortraitViewport, setProgress } from './systems/dom';

const LANDSCAPE: [number, number] = [1920, 1080];
const PORTRAIT: [number, number] = [1080, 1920];

/** Report loading progress both to the on-screen bar and to Playgama Bridge. */
function setLoadProgress(p: number) {
  setProgress(p);
  const b = (window as any).bridge;
  if (b?.setGameLoadingProgress) b.setGameLoadingProgress(Math.round(p * 100));
}

async function start() {
  // Required Playgama step 1+2: initialize Bridge before the game loads, then
  // apply the portal language after init resolves (never before).
  const locale = await Platform.getLocale();
  setLanguage(locale);

  // Required Playgama step: load saved progress from Bridge storage (Storage only,
  // never localStorage) before the game boots so state is restored at startup.
  await loadSaveAsync();

  // Required Playgama step: report loading progress while the game loads.
  setLoadProgress(0.1);
  try {
    await Promise.race([
      Promise.all([
        document.fonts.load('500 32px Fredoka'),
        document.fonts.load('700 32px Fredoka'),
        document.fonts.load('32px "Luckiest Guy"'),
      ]),
      new Promise((r) => setTimeout(r, 3000)),
    ]);
  } catch {
    /* fall back to system fonts */
  }
  setLoadProgress(0.6);

  if (import.meta.env.DEV) {
    const problems = selfCheck();
    if (problems.length) console.warn('[FreakFactory] data problems', problems);
    else console.info('[FreakFactory] data self-check passed');
  }

  let portrait = isPortraitViewport();
  const size = portrait ? PORTRAIT : LANDSCAPE;
  const scenes: Phaser.Types.Scenes.SceneType[] = [BootScene, TitleScene, GameScene];
  if (import.meta.env.DEV) scenes.push(GalleryScene);
  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game',
    backgroundColor: '#160f27',
    width: size[0],
    height: size[1],
    scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
    render: { antialias: true, roundPixels: false, powerPreference: 'high-performance' },
    input: { activePointers: 2 },
    disableContextMenu: true,
    banner: false,
    scene: scenes,
    callbacks: {
      postBoot: () => {
        // Required Playgama step: first playable frame is ready — tell the platform.
        setLoadProgress(1);
        const b = (window as any).bridge;
        if (b?.platform?.sendMessage) b.platform.sendMessage('game_ready');
      },
    },
  });

  if (import.meta.env.DEV) {
    // test hook: advance the game by N frames even when the tab is throttled
    const w = window as unknown as Record<string, unknown>;
    w.__game = game;
    w.__audio = Audio;
    w.__step = (frames = 60, ms = 16.67) => {
      const loop = game.loop as unknown as { step: (t: number) => void; now: number };
      let t = loop.now || performance.now();
      for (let i = 0; i < frames; i++) {
        t += ms;
        loop.step(t);
      }
      return frames;
    };
    // test hook: render a frame and save it via the dev server (works while the tab is hidden)
    w.__shot = (name = 'shot', scale = 0.5, crop?: [number, number, number, number]) =>
      new Promise<string>((resolve) => {
        game.renderer.snapshot((img) => {
          const src = img as HTMLImageElement;
          const done = () => {
            const [sx, sy, sw, sh] = crop ?? [0, 0, src.width, src.height];
            const c = document.createElement('canvas');
            c.width = Math.round(sw * scale);
            c.height = Math.round(sh * scale);
            c.getContext('2d')!.drawImage(src, sx, sy, sw, sh, 0, 0, c.width, c.height);
            fetch(`/__shot?name=${name}`, { method: 'POST', body: c.toDataURL('image/png') })
              .then((r) => r.text())
              .then(resolve);
          };
          if (src.complete) done();
          else src.onload = done;
        });
        (w.__step as (n: number) => number)(1);
      });
  }

  // switch between landscape and portrait layouts when the device rotates
  let timer = 0;
  window.addEventListener('resize', () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      const p = isPortraitViewport();
      if (p === portrait) return;
      portrait = p;
      const [w, h] = p ? PORTRAIT : LANDSCAPE;
      game.scale.setGameSize(w, h);
      for (const s of game.scene.getScenes(true)) {
        if (s.scene.key === 'Title' || s.scene.key === 'Game') s.scene.restart();
      }
    }, 250);
  });
}

start();
