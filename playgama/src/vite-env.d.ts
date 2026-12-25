/// <reference types="vite/client" />

/* Playgama Bridge global (loaded via <script src="https://bridge.playgama.com/..."> in index.html).
   Declared here so TypeScript knows about `window.bridge` without pulling the SDK
   runtime into the bundle. */
declare const bridge: {
  initialize(): Promise<void>;
  setGameLoadingProgress(percent: number): void;
  platform: {
    language: string | null;
    isAudioEnabled: boolean;
    isPaused: boolean;
    sendMessage(message: string): void;
    onPause(callback: (paused: boolean) => void): void;
    onAudioEnabled(callback: (enabled: boolean) => void): void;
    isExternalLinksAllowed(): boolean;
  };
  storage: {
    get(keys: string[]): Promise<Record<string, string | null>>;
    set(data: Record<string, string>): Promise<void>;
    remove(keys: string[]): Promise<void>;
  };
  advertisement: {
    interstitial: {
      show(): Promise<{ state: string }>;
      isSupported(): boolean;
    };
    rewarded: {
      isSupported(): boolean;
      show(): Promise<{ state: string }>;
    };
  };
  payments: {
    isSupported(): boolean;
  };
  player: {
    isAuthorizationSupported(): boolean;
  };
};
