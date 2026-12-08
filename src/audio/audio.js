// Procedural sound (Web Audio, no files): hall ambience, the muffled rain
// behind the glass, water that grows with the falls, wind, the squeeze tone,
// thunder. The context is created on the first user gesture.

export class Sound {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.ready = false;
  }

  unlock() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      const ctx = (this.ctx = new AC());
      this.master = ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.8;
      this.master.connect(ctx.destination);
      const len = ctx.sampleRate * 2;
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      let s = 22222;
      for (let i = 0; i < len; i++) {
        s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
        d[i] = s / 2147483648 - 1;
      }
      this.noise = buf;
      const branch = (type, freq, q) => {
        const src = ctx.createBufferSource();
        src.buffer = buf;
        src.loop = true;
        const f = ctx.createBiquadFilter();
        f.type = type;
        f.frequency.value = freq;
        f.Q.value = q;
        const g = ctx.createGain();
        g.gain.value = 0;
        src.connect(f).connect(g).connect(this.master);
        src.start();
        return { f, g };
      };
      this.amb = branch('lowpass', 160, 0.5);
      this.rain = branch('bandpass', 1400, 0.4);
      this.water = branch('bandpass', 520, 0.6);
      this.wind = branch('bandpass', 320, 0.8);
      this.tone = ctx.createOscillator();
      this.tone.type = 'triangle';
      this.tone.frequency.value = 180;
      this.toneGain = ctx.createGain();
      this.toneGain.gain.value = 0;
      this.tone.connect(this.toneGain).connect(this.master);
      this.tone.start();
      this.ready = true;
    } catch (e) {
      this.ctx = null;
    }
  }

  setMuted(m) {
    this.muted = m;
    if (this.master) this.master.gain.setTargetAtTime(m ? 0 : 0.8, this.ctx.currentTime, 0.05);
  }

  /* s: { macro 0..1, squeeze 0..1, flow m3/s, rain 0..1, wind m/s } */
  update(s) {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    const set = (p, v) => p.setTargetAtTime(Number.isFinite(v) ? v : 0, t, 0.12);
    const micro = 1 - s.macro;
    set(this.amb.g.gain, 0.03 * s.macro);
    set(this.rain.g.gain, s.rain * (0.05 * s.macro + 0.16 * micro));
    set(this.rain.f.frequency, 500 * s.macro + 1700 * micro);
    const w = Math.min(1, Math.sqrt(Math.max(0, s.flow)) * 0.45);
    set(this.water.g.gain, w * (0.05 * s.macro + 0.2 * micro));
    set(this.water.f.frequency, 330 * s.macro + 560 * micro);
    set(this.wind.g.gain, micro * (0.025 + 0.012 * Math.min(6, s.wind)));
    set(this.toneGain.gain, 0.045 * s.squeeze);
    set(this.tone.frequency, 170 + 320 * s.squeeze);
  }

  whoosh() {
    if (!this.ready) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.Q.value = 1.2;
    f.frequency.setValueAtTime(350, t);
    f.frequency.exponentialRampToValueAtTime(1500, t + 0.22);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.14, t + 0.05);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.4);
    src.connect(f).connect(g).connect(this.master);
    src.start(t, Math.random());
    src.stop(t + 0.45);
  }

  /* delay in seconds; inside the tank it is the full-spectrum thunder. */
  thunder(delay, macro) {
    if (!this.ready) return;
    const ctx = this.ctx;
    const t = ctx.currentTime + Math.max(0, delay);
    const burst = (freq, peak, decay, at) => {
      const src = ctx.createBufferSource();
      src.buffer = this.noise;
      src.loop = true;
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = freq;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, at);
      g.gain.linearRampToValueAtTime(peak, at + 0.03);
      g.gain.exponentialRampToValueAtTime(0.001, at + decay);
      src.connect(f).connect(g).connect(this.master);
      src.start(at, Math.random());
      src.stop(at + decay + 0.1);
    };
    if (macro > 0.5) burst(150, 0.55, 1.7, t);
    else {
      burst(3200, 0.5, 0.3, t);
      burst(240, 0.6, 2.4, t + 0.05);
    }
  }
}
