/* Procedural Web Audio: every sound effect and the music loop are synthesised,
   so the game ships with zero audio files. */

type Osc = OscillatorType;

const midi = (n: number) => 440 * Math.pow(2, (n - 69) / 12);

class AudioEngine {
  ctx: AudioContext | null = null;
  /** dev/test visibility: how many music steps have been scheduled */
  stepsPlayed = 0;
  private master!: GainNode;
  private sfxBus!: GainNode;
  private musicBus!: GainNode;
  private comp!: DynamicsCompressorNode;
  private noiseBuf!: AudioBuffer;
  musicOn = true;
  sfxOn = true;
  private platformMuted = false;
  private adMuted = false;
  private hidden = false;
  private schedTimer = 0;
  private nextNoteTime = 0;
  private step = 0;
  private lastCoin = 0;
  private lastTick = 0;

  /** Must be called from a user gesture the first time. */
  unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      try {
        this.ctx = new AC();
      } catch {
        return;
      }
      const ctx = this.ctx;
      this.comp = ctx.createDynamicsCompressor();
      this.comp.threshold.value = -14;
      this.comp.ratio.value = 4;
      this.master = ctx.createGain();
      this.sfxBus = ctx.createGain();
      this.musicBus = ctx.createGain();
      this.sfxBus.gain.value = 0.9;
      this.musicBus.gain.value = this.musicOn ? 0.32 : 0;
      this.sfxBus.connect(this.master);
      this.musicBus.connect(this.master);
      this.master.connect(this.comp);
      this.comp.connect(ctx.destination);
      const len = ctx.sampleRate * 1.5;
      this.noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      this.applyMaster();
      const resume = () => {
        if (this.ctx && this.ctx.state !== 'running') this.ctx.resume().catch(() => undefined);
      };
      document.addEventListener('touchend', resume, { passive: true });
      document.addEventListener('pointerdown', resume, { passive: true });
      document.addEventListener('keydown', resume);
    }
    if (this.ctx.state !== 'running') this.ctx.resume().catch(() => undefined);
    if (this.musicOn) this.startMusic();
  }

  private get muted() {
    return this.platformMuted || this.adMuted || this.hidden;
  }

  private applyMaster() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(t);
    this.master.gain.setTargetAtTime(this.muted ? 0 : 1, t, 0.05);
  }

  setPlatformMuted(m: boolean) {
    this.platformMuted = m;
    this.applyMaster();
  }
  setAdMuted(m: boolean) {
    this.adMuted = m;
    this.applyMaster();
    if (this.ctx) {
      if (m) this.ctx.suspend().catch(() => undefined);
      else this.ctx.resume().catch(() => undefined);
    }
  }
  setHidden(h: boolean) {
    this.hidden = h;
    this.applyMaster();
  }

  setMusic(on: boolean) {
    this.musicOn = on;
    if (!this.ctx) return;
    this.musicBus.gain.setTargetAtTime(on ? 0.32 : 0, this.ctx.currentTime, 0.1);
    if (on) this.startMusic();
    else this.stopMusic();
  }
  setSfx(on: boolean) {
    this.sfxOn = on;
  }

  // ------------------------------------------------------------ primitives
  private ok(): boolean {
    return !!this.ctx && this.sfxOn && this.ctx.state === 'running';
  }

  private env(g: GainNode, t: number, vol: number, a: number, d: number) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
  }

  tone(
    freq: number,
    dur: number,
    o: { type?: Osc; vol?: number; slide?: number; delay?: number; attack?: number; bus?: 'sfx' | 'music'; vib?: number; lp?: number } = {},
  ) {
    if (!this.ctx) return;
    if (o.bus !== 'music' && !this.ok()) return;
    const ctx = this.ctx;
    const t = ctx.currentTime + (o.delay ?? 0);
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = o.type ?? 'sine';
    osc.frequency.setValueAtTime(freq, t);
    if (o.slide) osc.frequency.exponentialRampToValueAtTime(Math.max(20, o.slide), t + dur);
    let node: AudioNode = osc;
    if (o.lp) {
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = o.lp;
      osc.connect(f);
      node = f;
    }
    if (o.vib) {
      const lfo = ctx.createOscillator();
      const lg = ctx.createGain();
      lfo.frequency.value = 6;
      lg.gain.value = o.vib;
      lfo.connect(lg);
      lg.connect(osc.frequency);
      lfo.start(t);
      lfo.stop(t + dur + 0.1);
    }
    node.connect(g);
    g.connect(o.bus === 'music' ? this.musicBus : this.sfxBus);
    this.env(g, t, o.vol ?? 0.25, o.attack ?? 0.005, dur);
    osc.start(t);
    osc.stop(t + dur + (o.attack ?? 0.005) + 0.05);
  }

  noise(dur: number, o: { vol?: number; freq?: number; q?: number; type?: BiquadFilterType; delay?: number; sweep?: number; bus?: 'sfx' | 'music'; attack?: number } = {}) {
    if (!this.ctx) return;
    if (o.bus !== 'music' && !this.ok()) return;
    const ctx = this.ctx;
    const t = ctx.currentTime + (o.delay ?? 0);
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const f = ctx.createBiquadFilter();
    f.type = o.type ?? 'bandpass';
    f.frequency.setValueAtTime(o.freq ?? 1200, t);
    if (o.sweep) f.frequency.exponentialRampToValueAtTime(o.sweep, t + dur);
    f.Q.value = o.q ?? 1;
    const g = ctx.createGain();
    src.connect(f);
    f.connect(g);
    g.connect(o.bus === 'music' ? this.musicBus : this.sfxBus);
    this.env(g, t, o.vol ?? 0.2, o.attack ?? 0.004, dur);
    src.start(t, Math.random() * 0.5);
    src.stop(t + dur + 0.05);
  }

  // ------------------------------------------------------------ sfx
  click() {
    this.tone(660, 0.05, { type: 'triangle', vol: 0.18, slide: 900 });
  }
  hover() {
    this.tone(900, 0.03, { type: 'sine', vol: 0.06 });
  }
  grab() {
    this.tone(320, 0.12, { type: 'sine', vol: 0.32, slide: 980 });
    this.tone(640, 0.08, { type: 'triangle', vol: 0.1, slide: 1500, delay: 0.02 });
  }
  land() {
    this.tone(520, 0.08, { type: 'triangle', vol: 0.2, slide: 360 });
  }
  plop() {
    this.tone(240, 0.09, { type: 'sine', vol: 0.18, slide: 120 });
  }
  error() {
    this.tone(190, 0.16, { type: 'square', vol: 0.12, slide: 120, lp: 1200 });
    this.tone(150, 0.16, { type: 'square', vol: 0.1, slide: 90, lp: 1000, delay: 0.09 });
  }
  recycle() {
    this.noise(0.28, { vol: 0.16, freq: 700, q: 2, sweep: 300 });
    this.tone(80, 0.25, { type: 'sawtooth', vol: 0.08, lp: 600, vib: 30 });
  }
  zap() {
    this.noise(0.07, { vol: 0.15, freq: 4000, type: 'highpass' });
    this.tone(1900, 0.07, { type: 'square', vol: 0.05, slide: 600 });
  }
  fuseCharge(dur: number) {
    if (!this.ok()) return;
    this.tone(110, dur, { type: 'sawtooth', vol: 0.12, slide: 880, lp: 2400, vib: 18, attack: 0.1 });
    this.tone(55, dur, { type: 'square', vol: 0.06, slide: 220, lp: 500, attack: 0.1 });
    this.noise(dur, { vol: 0.07, freq: 500, sweep: 5000, q: 3, attack: 0.2 });
  }
  boom() {
    this.noise(0.6, { vol: 0.35, freq: 1800, type: 'lowpass', sweep: 120 });
    this.tone(160, 0.5, { type: 'sine', vol: 0.45, slide: 40 });
  }
  tick(i: number) {
    const now = performance.now();
    if (now - this.lastTick < 30) return;
    this.lastTick = now;
    this.tone(500 + i * 120, 0.05, { type: 'square', vol: 0.07, lp: 3000 });
  }
  reveal(rarity: number) {
    const base = [72, 74, 76, 77, 79, 81, 84][rarity] ?? 72;
    const steps = [0, 4, 7, 12, 16, 19, 24];
    const n = Math.min(steps.length, 3 + rarity);
    for (let i = 0; i < n; i++) {
      this.tone(midi(base - 12 + steps[i]), 0.25 + (i === n - 1 ? 0.5 : 0), { type: 'triangle', vol: 0.2, delay: i * 0.07 });
      this.tone(midi(base + steps[i]), 0.2 + (i === n - 1 ? 0.6 : 0), { type: 'sine', vol: 0.12, delay: i * 0.07 + 0.01 });
    }
    if (rarity >= 4) this.shimmer(0.07 * n);
  }
  shimmer(delay = 0) {
    for (let i = 0; i < 10; i++) {
      const n = [84, 86, 88, 91, 93, 96][Math.floor(Math.random() * 6)];
      this.tone(midi(n), 0.3, { type: 'sine', vol: 0.06, delay: delay + i * 0.05, vib: 8 });
    }
  }
  coin() {
    const now = performance.now();
    if (now - this.lastCoin < 90) return;
    this.lastCoin = now;
    this.tone(988, 0.05, { type: 'square', vol: 0.06, lp: 5000 });
    this.tone(1319, 0.16, { type: 'square', vol: 0.06, lp: 5000, delay: 0.05 });
  }
  cash() {
    this.tone(1046, 0.08, { type: 'triangle', vol: 0.15 });
    this.tone(1318, 0.08, { type: 'triangle', vol: 0.15, delay: 0.06 });
    this.tone(1568, 0.2, { type: 'triangle', vol: 0.15, delay: 0.12 });
  }
  buy() {
    [60, 64, 67, 72].forEach((n, i) => this.tone(midi(n + 12), 0.12, { type: 'triangle', vol: 0.16, delay: i * 0.05 }));
  }
  fanfare() {
    [60, 64, 67, 72, 76, 79, 84].forEach((n, i) => {
      this.tone(midi(n), 0.18 + (i === 6 ? 0.5 : 0), { type: 'square', vol: 0.07, delay: i * 0.08, lp: 3000 });
      this.tone(midi(n + 12), 0.18 + (i === 6 ? 0.5 : 0), { type: 'triangle', vol: 0.1, delay: i * 0.08 });
    });
    this.shimmer(0.55);
  }
  discover() {
    this.tone(midi(79), 0.12, { type: 'triangle', vol: 0.18 });
    this.tone(midi(84), 0.35, { type: 'triangle', vol: 0.18, delay: 0.1 });
    this.tone(midi(91), 0.35, { type: 'sine', vol: 0.08, delay: 0.1 });
  }
  mutation() {
    this.shimmer();
    this.tone(midi(72), 0.6, { type: 'sine', vol: 0.12, vib: 20, slide: midi(84) });
  }
  whoosh() {
    this.noise(0.3, { vol: 0.12, freq: 400, sweep: 3000, q: 1.5 });
  }
  pop() {
    this.tone(500 + Math.random() * 300, 0.06, { type: 'sine', vol: 0.15, slide: 1200 });
  }
  thunder() {
    this.noise(1.6, { vol: 0.3, freq: 600, type: 'lowpass', sweep: 60, attack: 0.02 });
    this.noise(0.15, { vol: 0.2, freq: 3000, type: 'highpass' });
  }
  sell() {
    this.cash();
    this.noise(0.1, { vol: 0.08, freq: 6000, type: 'highpass', delay: 0.05 });
  }

  // ------------------------------------------------------------ music
  private readonly BPM = 108;
  // 8 bars: Am F C E | Am F Dm E (bass midi + chord tones)
  private readonly CHORDS: [number, number[]][] = [
    [45, [57, 60, 64]],
    [41, [57, 60, 65]],
    [48, [60, 64, 67]],
    [40, [56, 59, 64]],
    [45, [57, 60, 64]],
    [41, [57, 60, 65]],
    [38, [57, 62, 65]],
    [40, [56, 59, 62]],
  ];
  private readonly ARP = [0, 1, 2, 1, 0, 2, 3, 2, 0, 1, 2, 1, 3, 2, 1, 2];
  private readonly MELODY: (number | null)[] = [
    // bars 5-8, one note per 8th
    76, null, 72, null, 69, 72, 76, null,
    77, null, 76, 72, 69, null, null, null,
    74, null, 77, null, 81, 77, 74, null,
    71, null, 74, null, 76, null, null, null,
  ];

  startMusic() {
    if (!this.ctx || this.schedTimer) return;
    this.nextNoteTime = this.ctx.currentTime + 0.1;
    this.schedTimer = window.setInterval(() => this.schedule(), 25);
  }

  stopMusic() {
    if (this.schedTimer) window.clearInterval(this.schedTimer);
    this.schedTimer = 0;
  }

  private schedule() {
    if (!this.ctx) return;
    if (this.ctx.state !== 'running') {
      this.nextNoteTime = this.ctx.currentTime + 0.05;
      return;
    }
    const spb = 60 / this.BPM / 4; // 16th note
    // after a stall (busy frame, throttled timer) skip the backlog instead of playing it all at once
    if (this.nextNoteTime < this.ctx.currentTime - 0.1) this.nextNoteTime = this.ctx.currentTime + 0.02;
    while (this.nextNoteTime < this.ctx.currentTime + 0.15) {
      this.playStep(this.step, this.nextNoteTime - this.ctx.currentTime);
      this.nextNoteTime += spb;
      this.step = (this.step + 1) % (16 * 8);
    }
  }

  private playStep(step: number, delay: number) {
    this.stepsPlayed++;
    if (delay < 0) delay = 0;
    const bar = Math.floor(step / 16);
    const s = step % 16;
    const [bass, chord] = this.CHORDS[bar];
    const m = { bus: 'music' as const, delay };
    // bass: bouncy root / octave
    if (s % 4 === 0) this.tone(midi(bass), 0.22, { ...m, type: 'square', vol: 0.16, lp: 520 });
    if (s % 4 === 2) this.tone(midi(bass + 12), 0.1, { ...m, type: 'square', vol: 0.1, lp: 700 });
    // marimba arp
    if (s % 2 === 0 || bar % 2 === 1) {
      const idx = this.ARP[s];
      const note = idx === 3 ? chord[0] + 12 : chord[idx];
      this.tone(midi(note + 12), 0.14, { ...m, type: 'sine', vol: 0.07 });
      this.tone(midi(note + 24), 0.05, { ...m, type: 'triangle', vol: 0.02 });
    }
    // melody in the second half
    if (bar >= 4 && s % 2 === 0) {
      const n = this.MELODY[(bar - 4) * 8 + s / 2];
      if (n) this.tone(midi(n), 0.32, { ...m, type: 'triangle', vol: 0.07, vib: 5, attack: 0.02 });
    }
    // drums
    if (s === 0 || s === 8 || (s === 14 && bar % 2 === 1)) this.tone(130, 0.16, { ...m, type: 'sine', vol: 0.35, slide: 45 });
    if (s === 4 || s === 12) this.noise(0.12, { ...m, vol: 0.09, freq: 1800, q: 0.8 });
    if (s % 2 === 0) this.noise(0.03, { ...m, vol: s % 4 === 2 ? 0.05 : 0.025, freq: 8000, type: 'highpass' });
  }
}

export const Audio = new AudioEngine();
