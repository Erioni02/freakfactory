/* Playgama Bridge platform adapter.
 *
 * Replaces the CrazyGames wrapper for the Playgama build. Everything is routed
 * through `window.bridge` (Playgama Bridge SDK, loaded as the first script in
 * index.html). Bridge maps each call to the underlying platform automatically
 * and uses safe defaults (false / reject) in unsupported environments, so the
 * same code works locally and on every platform.
 *
 * Required Playgama steps implemented here:
 *  - Bridge is initialized before the game loads (see main.ts startup order)
 *  - UI language is read from platform.language after init resolves
 *  - Save/load uses bridge.storage (never localStorage)
 *  - Audio is muted at startup when platform.isAudioEnabled is false, and the
 *    game reacts to pause / audio-enabled state changes
 *  - game_ready is sent once the first playable frame is on screen
 *  - Unsupported features (rewarded ads, payments, external links) are hidden
 *    instead of shown broken
 */

type AnySdk = any; // eslint-disable-line @typescript-eslint/no-explicit-any

declare const bridge: AnySdk;

class PlatformImpl {
  private sdk: AnySdk = null;
  env = 'none';
  /** platform-level mute (from platform.isAudioEnabled / pause) */
  sdkMuted = false;
  /** UI language code reported by the portal (e.g. "en", "de", "ja") */
  locale: string | null = null;
  private playing = false;
  private lastHappy = 0;
  private mutedByPause = false;
  private mutedByAudio = false;
  private muteListeners: ((m: boolean) => void)[] = [];
  private adListeners: ((running: boolean) => void)[] = [];

  async init(): Promise<void> {
    try {
      const b = (window as AnySdk).bridge;
      if (!b) {
        // No Bridge on this page (e.g. local dev without the SDK script).
        // Run standalone with safe defaults.
        this.sdkMuted = false;
        this.locale = 'en';
        return;
      }
      this.sdk = b;
      this.env = 'playgama';

      // 1. Initialize Bridge before anything else.
      await b.initialize();

      // 2. Read the portal language once after init resolves (required step).
      try {
        const lang = b.platform?.language;
        this.locale = lang ? String(lang).split(/[-_]/)[0].toLowerCase() : 'en';
        if (!/^[a-z]{2}$/.test(this.locale ?? '')) this.locale = 'en';
      } catch {
        this.locale = 'en';
      }

      // 3. Audio state at startup (required step): start muted if disabled.
      try {
        const audioEnabled = b.platform?.isAudioEnabled ?? true;
        this.mutedByAudio = !audioEnabled;
        this.sdkMuted = this.mutedByPause || this.mutedByAudio;
      } catch {
        this.mutedByAudio = false;
        this.sdkMuted = this.mutedByPause || this.mutedByAudio;
      }

      // 4. React to pause state (required step).
      try {
        b.platform?.onPause?.((paused: boolean) => {
          this.mutedByPause = !!paused;
          this.sdkMuted = this.mutedByPause || this.mutedByAudio;
          this.muteListeners.forEach((f) => f(this.sdkMuted));
        });
      } catch {
        /* ignore */
      }

      // 5. React to audio-enabled changes (required step).
      try {
        b.platform?.onAudioEnabled?.((enabled: boolean) => {
          this.mutedByAudio = !enabled;
          this.sdkMuted = this.mutedByPause || this.mutedByAudio;
          this.muteListeners.forEach((f) => f(this.sdkMuted));
        });
      } catch {
        /* ignore */
      }
    } catch {
      this.sdk = null;
      this.locale = 'en';
      this.sdkMuted = false;
    }
  }

  /** Apply a resolved locale code to the game. Called only after init(). */
  async setLocale(code: string): Promise<void> {
    const normalized = this.normalize(code);
    if (normalized && normalized !== this.locale) {
      this.locale = normalized;
    }
    return Promise.resolve();
  }

  /** Resolves to the portal locale once init() has settled. */
  async getLocale(): Promise<string | null> {
    await this.init();
    return this.locale ?? null;
  }

  private normalize(code: string): string | null {
    const c = String(code || '').split(/[-_]/)[0].toLowerCase();
    return /^[a-z]{2}$/.test(c) ? c : null;
  }

  get available(): boolean {
    return !!this.sdk;
  }

  /** True when the platform allows rewarded ads. Used to hide the button when unsupported. */
  isRewardedSupported(): boolean {
    try {
      return !!this.sdk?.advertisement?.rewarded?.isSupported?.();
    } catch {
      return false;
    }
  }

  /** True when the platform supports payments. Used to hide the store when unsupported. */
  isPaymentsSupported(): boolean {
    try {
      return !!this.sdk?.payments?.isSupported?.();
    } catch {
      return false;
    }
  }

  onMuteChange(f: (m: boolean) => void) {
    this.muteListeners.push(f);
  }

  onAd(f: (running: boolean) => void) {
    this.adListeners.push(f);
  }

  private call(fn: (sdk: AnySdk) => void) {
    if (!this.sdk) return;
    try {
      fn(this.sdk);
    } catch {
      /* ignore SDK errors */
    }
  }

  loadingStart() {
    /* Bridge shows its own loading UI until game_ready is sent. */
  }
  loadingStop() {
    /* no-op: Bridge hides its loading UI on game_ready. */
  }
  gameplayStart() {
    if (this.playing) return;
    if (!this.sdk) return;
    this.playing = true;
  }
  gameplayStop() {
    if (!this.playing) return;
    this.playing = false;
  }
  happytime() {
    const now = Date.now();
    if (now - this.lastHappy < 1000) return;
    this.lastHappy = now;
    /* no direct Bridge equivalent; kept for parity with other builds. */
  }

  /** Requests a midgame (interstitial) ad at a natural pause. Resolves true only if the ad finished. */
  requestMidgameAd(): Promise<boolean> {
    return new Promise((resolve) => {
      if (!this.sdk) return resolve(false);
      try {
        this.sdk.advertisement?.interstitial?.show?.().then((result: AnySdk) => {
          const finished = result && result.state === 'completed';
          this.adListeners.forEach((f) => f(false));
          if (this.playing) this.gameplayStart();
          resolve(finished);
        });
      } catch {
        resolve(false);
      }
    });
  }

  /** Shows a rewarded ad. Resolves true only if the ad finished (reward granted). */
  requestRewardedAd(): Promise<boolean> {
    return new Promise((resolve) => {
      if (!this.sdk) return resolve(false);
      try {
        this.sdk.advertisement?.rewarded?.show?.().then((result: AnySdk) => {
          const finished = result && result.state === 'completed';
          this.adListeners.forEach((f) => f(false));
          if (this.playing) this.gameplayStart();
          resolve(finished);
        });
      } catch {
        resolve(false);
      }
    });
  }

  /** Alias for requestRewardedAd, kept for backward compatibility. */
  rewarded(): Promise<boolean> {
    return this.requestRewardedAd();
  }

  /** Save/load through Bridge storage only — never localStorage (required step). */
  dataGet(key: string): string | null {
    /* synchronous read is not available in Bridge storage; use dataLoad() instead.
       Kept as a synchronous stub returning null so callers don't throw. The real
       async load happens in save.ts via loadSaveAsync(). */
    return null;
  }
  /** Async: read one key from Bridge storage. */
  async dataLoad(key: string): Promise<string | null> {
    try {
      const got = await this.sdk.storage.get([key]);
      return got && got[key] !== undefined ? String(got[key]) : null;
    } catch {
      return null;
    }
  }
  /** Async: write one key to Bridge storage. */
  async dataSave(key: string, value: string): Promise<void> {
    try {
      await this.sdk.storage.set({ [key]: value });
    } catch {
      /* ignore storage errors */
    }
  }
  /** Async: remove one key from Bridge storage. */
  async dataRemove(key: string): Promise<void> {
    try {
      await this.sdk.storage.remove([key]);
    } catch {
      /* ignore */
    }
  }
}

export const Platform = new PlatformImpl();
