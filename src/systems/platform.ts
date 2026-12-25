/* CrazyGames SDK v3 wrapper. Everything degrades gracefully when the SDK is
   missing, blocked, or running on a domain where it is disabled. */

type AnySdk = any; // eslint-disable-line @typescript-eslint/no-explicit-any

const SDK_URL = 'https://sdk.crazygames.com/crazygames-sdk-v3.js';

function loadScript(url: string, timeoutMs: number): Promise<boolean> {
  return new Promise((resolve) => {
    const s = document.createElement('script');
    s.src = url;
    s.async = true;
    const t = window.setTimeout(() => resolve(false), timeoutMs);
    s.onload = () => {
      window.clearTimeout(t);
      resolve(true);
    };
    s.onerror = () => {
      window.clearTimeout(t);
      resolve(false);
    };
    document.head.appendChild(s);
  });
}

function withTimeout<T>(p: Promise<T>, ms: number): Promise<T | 'timeout'> {
  return Promise.race([p, new Promise<'timeout'>((r) => window.setTimeout(() => r('timeout'), ms))]);
}

class PlatformImpl {
  private sdk: AnySdk = null;
  env = 'none';
  /** platform-level mute (CrazyGames settings.muteAudio) */
  sdkMuted = false;
  private playing = false;
  private lastHappy = 0;
  private muteListeners: ((m: boolean) => void)[] = [];
  private adListeners: ((running: boolean) => void)[] = [];

  async init(): Promise<void> {
    try {
      const w = window as AnySdk;
      if (!w.CrazyGames?.SDK) {
        const ok = await loadScript(SDK_URL, 4000);
        if (!ok) return;
      }
      const sdk = w.CrazyGames?.SDK;
      if (!sdk) return;
      const r = await withTimeout(Promise.resolve(sdk.init()), 4000).catch(() => 'error');
      if (r === 'timeout' || r === 'error') return;
      this.env = sdk.environment;
      if (this.env !== 'local' && this.env !== 'crazygames') return;
      this.sdk = sdk;
      try {
        this.sdkMuted = !!sdk.game.settings?.muteAudio;
        sdk.game.addSettingsChangeListener((s: { muteAudio?: boolean }) => {
          this.sdkMuted = !!s.muteAudio;
          this.muteListeners.forEach((f) => f(this.sdkMuted));
        });
      } catch {
        /* ignore */
      }
    } catch {
      this.sdk = null;
    }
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
    this.call((s) => s.game.loadingStart());
  }
  loadingStop() {
    this.call((s) => s.game.loadingStop());
  }
  gameplayStart() {
    if (this.playing) return;
    if (!this.sdk) return; // SDK not initialized yet
    this.playing = true;
    this.call((s) => s.game.gameplayStart());
  }
  gameplayStop() {
    if (!this.playing) return;
    this.playing = false;
    this.call((s) => s.game.gameplayStop());
  }
  happytime() {
    // the SDK throttles happytime() to once per second and logs an error when
    // called more often; drop calls that land inside the cooldown ourselves
    const now = Date.now();
    if (now - this.lastHappy < 1000) return;
    this.lastHappy = now;
    this.call((s) => s.game.happytime());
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
        this.sdk.game.requestMidgameAd({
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
        this.sdk.ad.requestAd('rewarded', {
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
      return this.sdk.data.getItem(key);
    } catch {
      return null;
    }
  }
  dataSet(key: string, value: string) {
    this.call((s) => s.data.setItem(key, value));
  }
  dataRemove(key: string) {
    this.call((s) => s.data.removeItem(key));
  }
}

export const Platform = new PlatformImpl();
