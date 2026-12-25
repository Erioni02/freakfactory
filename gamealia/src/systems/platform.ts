/* Gamealia SDK adapter.
 *
 * Replaces the CrazyGames wrapper for the Gamealia build. The Gamealia SDK
 * script (https://gamealia.app/sdk/v1.js) is the one remote script allowed by
 * Gamealia and is loaded directly from gamealia/index.html. Everything else
 * (assets, code, fonts) loads from this build with relative URLs so the game
 * works offline.
 *
 * The adapter:
 *  - calls Gamealia.init() and exposes the portal locale
 *  - applies the locale inside Gamealia.init().then(...) (never reads it before
 *    init resolves)
 *  - forwards mute / ad / save-game events to the game where the SDK supports
 *    them, degrading gracefully when the SDK is missing or blocked
 *  - never loads sdk.crazygames.com or any other remote host
 */

type AnySdk = any; // eslint-disable-line @typescript-eslint/no-explicit-any

class PlatformImpl {
  private sdk: AnySdk = null;
  env = 'none';
  /** platform-level mute (from Gamealia init / settings) */
  sdkMuted = false;
  /** UI language code reported by the portal (e.g. "en", "de", "ja") */
  locale: string | null = null;
  private playing = false;
  private lastHappy = 0;
  private muteListeners: ((m: boolean) => void)[] = [];
  private adListeners: ((running: boolean) => void)[] = [];
  /** Resolves to the locale once init() has settled. */
  private localeReady: Promise<string | null> = Promise.resolve(null);

  async init(): Promise<void> {
    try {
      const w = window as AnySdk;
      const g = w.Gamealia;
      if (!g) {
        // No Gamealia SDK on this page (e.g. local dev). Run standalone.
        this.localeReady = Promise.resolve(null);
        return;
      }

      // Gamealia.init() resolves with { locale, ... }. Apply the language only
      // after init resolves — never read it at startup.
      let info: AnySdk | null = null;
      try {
        info = await g.init();
      } catch {
        info = null;
      }

      this.sdk = g;
      this.env = 'gamealia';

      if (info && info.locale) {
        this.locale = String(info.locale);
      } else if (typeof g.peekInit === 'function') {
        const peek = g.peekInit();
        if (peek && peek.locale) this.locale = String(peek.locale);
      }
      this.localeReady = Promise.resolve(this.locale ?? null);

      // Follow locale changes reported by the portal.
      if (typeof g.on === 'function') {
        try {
          g.on('localeChange', (next: AnySdk) => {
            const code = next && next.locale ? String(next.locale) : null;
            if (code && code !== this.locale) {
              this.locale = code;
              // Re-apply language through the same init() path so the game
              // always sets language after a resolved init().
              void this.setLocale(code);
            }
          });
        } catch {
          /* ignore */
        }
      }

      // Platform mute state, if the SDK reports it.
      try {
        this.sdkMuted = !!info?.muteAudio;
        if (typeof this.sdk.on === 'function') {
          this.sdk.on('muteChange', (m: AnySdk) => {
            this.sdkMuted = !!m;
            this.muteListeners.forEach((f) => f(this.sdkMuted));
          });
        }
        if (typeof this.sdk.addSettingsChangeListener === 'function') {
          this.sdk.addSettingsChangeListener((s: { muteAudio?: boolean }) => {
            this.sdkMuted = !!s?.muteAudio;
            this.muteListeners.forEach((f) => f(this.sdkMuted));
          });
        }
      } catch {
        /* ignore SDK errors */
      }
    } catch {
      this.sdk = null;
      this.localeReady = Promise.resolve(null);
    }
  }

  /** Apply a resolved locale code to the game. Called only after init(). */
  async setLocale(code: string): Promise<void> {
    const normalized = this.normalize(code);
    if (normalized && normalized !== this.locale) {
      this.locale = normalized;
    }
    // Language is applied by the game via Platform.getLocale(); no-op here
    // beyond keeping this.locale in sync.
    return Promise.resolve();
  }

  /** Resolves to the portal locale once init() has settled (null = standalone). */
  async getLocale(): Promise<string | null> {
    await this.init();
    return this.localeReady;
  }

  private normalize(code: string): string | null {
    const c = String(code || '').split(/[-_]/)[0].toLowerCase();
    return /^[a-z]{2}$/.test(c) ? c : null;
  }

  get available(): boolean {
    return !!this.sdk;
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
    this.call((s) => s.game?.loadingStart?.());
  }
  loadingStop() {
    this.call((s) => s.game?.loadingStop?.());
  }
  gameplayStart() {
    if (this.playing) return;
    if (!this.sdk) return;
    this.playing = true;
    this.call((s) => s.game?.gameplayStart?.());
  }
  gameplayStop() {
    if (!this.playing) return;
    this.playing = false;
    this.call((s) => s.game?.gameplayStop?.());
  }
  happytime() {
    const now = Date.now();
    if (now - this.lastHappy < 1000) return;
    this.lastHappy = now;
    this.call((s) => s.game?.happytime?.());
  }

  /** Requests a midgame (interstitial) ad. Resolves true only if the ad finished. */
  requestMidgameAd(): Promise<boolean> {
    return new Promise((resolve) => {
      if (!this.sdk) return resolve(false);
      let done = false;
      const finish = (ok: boolean) => {
        if (done) return;
        done = true;
        this.adListeners.forEach((f) => f(false));
        if (this.playing) this.gameplayStart();
        resolve(ok);
      };
      try {
        this.sdk.game?.requestMidgameAd?.({
          adStarted: () => {
            this.gameplayStop();
            this.adListeners.forEach((f) => f(true));
          },
          adFinished: () => finish(true),
          adError: () => finish(false),
        });
      } catch {
        finish(false);
      }
    });
  }

  /** Shows a rewarded ad. Resolves true only if the ad finished. */
  requestRewardedAd(): Promise<boolean> {
    return new Promise((resolve) => {
      if (!this.sdk) return resolve(false);
      let done = false;
      const finish = (ok: boolean) => {
        if (done) return;
        done = true;
        this.adListeners.forEach((f) => f(false));
        if (this.playing) this.gameplayStart();
        resolve(ok);
      };
      try {
        this.sdk.ad?.requestAd?.('rewarded', {
          adStarted: () => {
            this.gameplayStop();
            this.adListeners.forEach((f) => f(true));
          },
          adFinished: () => finish(true),
          adError: () => finish(false),
        });
      } catch {
        finish(false);
      }
    });
  }

  /** Alias for requestRewardedAd, kept for backward compatibility. */
  rewarded(): Promise<boolean> {
    return this.requestRewardedAd();
  }

  dataGet(key: string): string | null {
    if (!this.sdk) return null;
    try {
      return this.sdk.data?.getItem?.(key) ?? null;
    } catch {
      return null;
    }
  }
  dataSet(key: string, value: string) {
    this.call((s) => s.data?.setItem?.(key, value));
  }
  dataRemove(key: string) {
    this.call((s) => s.data?.removeItem?.(key));
  }
}

export const Platform = new PlatformImpl();
