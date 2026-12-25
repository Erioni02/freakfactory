# Freak Factory

A cartoon idle/merge game: grab heads, bodies and legs off a conveyor belt, fuse them into
freaks, and show them off in display pods that earn cash every second. Spend the cash on
factory upgrades and new part packs, hunt 12 secret recipes and 5 rare mutations.

Built with Phaser 3, TypeScript and Vite. All art is drawn in code and all sound is synthesized,
so there are no image or audio files to manage.

## Run it

```powershell
npm install
npm run dev
```

Then open http://127.0.0.1:5287.

## Build for CrazyGames

```powershell
npm run package
```

This type-checks, builds into `dist/` and writes `freakfactory-crazygames.zip` with `index.html`
at the root. Upload that zip as an HTML5 game.

Upload **only** that zip (or the contents of `dist/`), never the project folder. The project's
own `index.html` is the source page that needs the dev server; hosted as-is, it stops at the
loading bar, the SDK is never initialized, and CrazyGames reports "SDK not currently detected".
If that happens, the loading screen now says so.

The CrazyGames SDK v3 is wired in (`src/systems/platform.ts`) and degrades gracefully anywhere
else:

- loading start/stop, gameplay start/stop (stopped during ads and the settings menu), happytime on secret discoveries
- rewarded ads for **2x CASH** (5 min, stacks to 30) and **COLLECT x2** on offline earnings; the ad buttons hide when ads are unavailable
- progress is saved to the SDK data module and to localStorage; the newest save wins
- the game mutes itself during ads and follows the platform mute setting

## Controls

- Tap or click parts on the belt to grab them; tap bin slots to pick which parts to fuse
- **FUSE!** (or Space) combines the selected head, body and legs
- Keys 1 / 2 / 3 cycle the selected head / body / legs, U opens upgrades
- Works in landscape (1920×1080) and portrait (1080×1920) and switches layout when a phone rotates

## Dev helpers (dev server only)

- `?gallery&page=0..3` shows every part, sample creatures and mutation variants
- `window.__ff` in the console: `money(n)`, `fill([ids])`, `fuse()`, `spawn(id)`, `event()`, `step(n)`
- `window.__step(frames)` advances the game while the tab is hidden; `window.__shot(name)` saves a frame to `%TEMP%\freakfactory-shots`
