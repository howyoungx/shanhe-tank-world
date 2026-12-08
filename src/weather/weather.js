// Weather: up to twelve cumulus clouds drifting on a background wind, the
// player's gust strokes, natural rain and lightning. Pure logic (no DOM, no
// three.js) so the whole squeeze -> rain -> runoff chain can be unit-tested.

import { X0, X1, Z0, Z1 } from '../core/config.js';
import { mulberry32, clamp } from '../core/rng.js';
import { gustVelocity } from './wind.js';
import { footAreaEff } from '../sim/footprint.js';

export const MAX_CLOUDS = 12;

export const WEATHER_DEFAULTS = {
  rainMax: 2.3e-5, // m/s at full squeeze: 83 mm/h (calibrated, see DECISIONS.md)
  fallReal: 2.6, // s for a rain shaft to reach the ground
  rainExp: 1.0, // rain rate = rainMax * level^rainExp
  rainOnset: 0.0, // level below which no rain falls
  squeezeTau: 1.45, // s: level = 1 - exp(-t / tau)  (50 % at 1 s, 87 % at 3 s, 97 % at 5 s)
  squeezeDelay: 0.25, // s of holding still before the squeeze starts
  squeezeOffReal: 1.8, // s for a released cloud to stop raining
  glideReal: 3.0, // s for a flung cloud to settle onto the wind
  graceReal: 8.0, // s after the player lets go during which a cloud cannot fade out at the wall
  throwMax: 600, // m/s: fastest a released cloud may slide
  natRain: 6.0e-6, // m/s, showers
  natRainStorm: 1.6e-5, // m/s, thunderstorm
  recoverWorld: 10800, // s for a wrung-out cloud to refill (3 min at x60)
  capacitySqueezes: 2.6, // full 8 s squeezes a cloud holds
  fullSqueezeSeconds: 393, // effective rain seconds of a full 8 s squeeze
  footFrac: 0.85, // rain footprint radius / cloud radius
  hero: { x: -1750, z: -2850, r: 1500 },
  wind0: { x: 0.3, z: 0.08 },
};

/* Squeeze level 0..1 after holding a cloud still for holdSeconds. */
export function squeezeLevel(holdSeconds, p) {
  const q = p || WEATHER_DEFAULTS;
  if (holdSeconds <= q.squeezeDelay) return 0;
  const t = holdSeconds;
  const l = 1 - Math.exp(-t / q.squeezeTau);
  return l < q.rainOnset ? 0 : (l - q.rainOnset) / (1 - q.rainOnset);
}

function makeLobes(rng) {
  const lobes = [{ x: 0, y: 0.3, z: 0, rx: 0.62, ry: 0.42, rz: 0.62, shade: 1 }];
  const n = 5 + Math.floor(rng() * 4);
  for (let i = 1; i < n; i++) {
    const a = rng() * Math.PI * 2;
    const d = 0.3 + rng() * 0.42;
    const s = 0.26 + rng() * 0.26;
    lobes.push({
      x: Math.cos(a) * d,
      y: s * 0.55 + rng() * 0.18,
      z: Math.sin(a) * d,
      rx: s * (0.9 + rng() * 0.3),
      ry: s * (0.62 + rng() * 0.25),
      rz: s * (0.9 + rng() * 0.3),
      shade: 0.8 + rng() * 0.2,
    });
  }
  return lobes;
}

export class Weather {
  constructor(opts) {
    this.p = Object.assign({}, WEATHER_DEFAULTS, opts.params || {});
    this.rng = mulberry32(opts.seed === undefined ? 20261017 : opts.seed);
    this.terrain = opts.terrain;
    this.clouds = [];
    this.gusts = [];
    this.events = [];
    this.time = 0;
    this.nextId = 1;
    this.regime = 'clear';
    this.regimeT = 15000; /* the opening stays clear for the whole proof */
    this.regimeCount = 0;
    this.wind = { x: this.p.wind0.x, z: this.p.wind0.z };
    this.windGoal = { x: this.p.wind0.x, z: this.p.wind0.z };
    this.windAngle = Math.atan2(this.p.wind0.z, this.p.wind0.x);
    this.stormTimer = 0;
    this._g = { u: 0, v: 0, mag: 0 };
    this._stamps = [];
    this._open();
  }

  _open() {
    const h = this.p.hero;
    const hero = this._spawn(h.x, h.z, h.r);
    hero.hero = true;
    hero.fade = 1;
    const spots = [
      [-4300, -600, 620],
      [2300, -2300, 760],
      [3600, 1700, 560],
      [-1200, 2500, 700],
    ];
    for (const s of spots) {
      const c = this._spawn(s[0], s[1], s[2]);
      c.fade = 1;
    }
  }

  _baseFor(x, z, r) {
    const top = this.terrain.extremeInDisc(x, z, r * 0.8, true, 96);
    return clamp(top + 480, 2650, 3200);
  }

  _spawn(x, z, r) {
    if (this.clouds.length >= MAX_CLOUDS) return null;
    const p = this.p;
    const foot = r * p.footFrac;
    const areaEff = footAreaEff(foot);
    const cap = p.capacitySqueezes * p.rainMax * areaEff * p.fullSqueezeSeconds;
    const c = {
      id: this.nextId++,
      x, z, vx: 0, vz: 0, r, foot, areaEff,
      base: this._baseFor(x, z, r),
      thick: Math.min(r * (0.42 + this.rng() * 0.2), 3480 - this._baseFor(x, z, r)),
      water: cap, cap,
      squeeze: 0, squeezeTarget: 0,
      natRate: 0, rain: 0, landed: 0, godFrac: 0, fall: 0,
      charge: 0, boltAt: -1, shake: 0,
      age: 0, fade: 0, dying: false, hero: false, held: false, grab: 0, grace: 0,
      dryTold: false,
      seed: (this.rng() * 1e9) | 0,
      lobes: makeLobes(this.rng),
    };
    this.clouds.push(c);
    return c;
  }

  /* --- player actions ------------------------------------------------- */

  cloudAt(x, z, slack) {
    let best = null;
    let bd = Infinity;
    for (const c of this.clouds) {
      const d = Math.hypot(c.x - x, c.z - z) - c.r * (1 + (slack || 0));
      if (d < 0 && d < bd) {
        bd = d;
        best = c;
      }
    }
    return best;
  }

  setSqueeze(c, level) {
    c.squeezeTarget = clamp(level, 0, 1);
  }

  shake(c, amount) {
    c.charge += amount;
    c.shake = 1;
  }

  /* Drag a held cloud to a new position (world metres); velocity in m/s. */
  moveTo(c, x, z, vx, vz) {
    /* A cloud in the player's hand stops at the wall; it never fades out there. */
    const m = c.r * 0.55;
    c.x = clamp(x, X0 + m, X1 - m);
    c.z = clamp(z, Z0 + m, Z1 - m);
    /* A flick slides the cloud a couple of kilometres at most, never across the tank. */
    const v = Math.hypot(vx, vz);
    const vmax = this.p.throwMax;
    c.vx = v > vmax ? (vx * vmax) / v : vx;
    c.vz = v > vmax ? (vz * vmax) / v : vz;
    c.grace = this.p.graceReal;
    c.base = this._baseFor(c.x, c.z, c.r);
  }

  condense(x, z, size) {
    const r = 420 + 620 * clamp(size, 0, 1);
    let c = this.cloudAt(x, z, 0.2);
    if (c && !c.hero) {
      c.r = Math.min(1500, Math.max(c.r, r));
      c.foot = c.r * this.p.footFrac;
      c.areaEff = footAreaEff(c.foot);
      c.cap = this.p.capacitySqueezes * this.p.rainMax * c.areaEff * this.p.fullSqueezeSeconds;
      c.water = c.cap;
      c.dying = false;
      c.fade = 0.25;
      return c;
    }
    c = this._spawn(x, z, r);
    if (c) c.fade = 0.25;
    return c;
  }

  addGust(x0, z0, x1, z1, timeScale) {
    const dx = x1 - x0;
    const dz = z1 - z0;
    const len = Math.hypot(dx, dz);
    if (len < 1) return;
    const s = 14 * clamp(len / 600, 0.6, 1);
    this.gusts.push({
      x0, z0, x1, z1,
      ux: (dx / len) * s, uz: (dz / len) * s,
      sigma: 240, age: 0, dur: 15 * Math.max(timeScale, 1),
    });
    if (this.gusts.length > 8) this.gusts.shift();
  }

  /* Lightning on demand: from the nearest cloud within reach, else from the sky. */
  strike(x, z) {
    let best = null;
    let bd = 2500;
    for (const c of this.clouds) {
      const d = Math.hypot(c.x - x, c.z - z);
      if (d < bd) {
        bd = d;
        best = c;
      }
    }
    this.events.push({ type: 'bolt', x, z, y: this.terrain.heightAt(x, z), cloud: best ? best.id : -1, t: this.time });
  }

  /* --- time stepping --------------------------------------------------- */

  step(dt, timeScale) {
    const p = this.p;
    const ts = Math.max(timeScale, 1e-6);
    this.time += dt;

    this.regimeT -= dt;
    if (this.regimeT <= 0) this._nextRegime();

    const wa = 1 - Math.exp(-dt / (20 * ts));
    this.wind.x += (this.windGoal.x - this.wind.x) * wa;
    this.wind.z += (this.windGoal.z - this.wind.z) * wa;

    for (let i = this.gusts.length - 1; i >= 0; i--) {
      this.gusts[i].age += dt;
      if (this.gusts[i].age >= this.gusts[i].dur) this.gusts.splice(i, 1);
    }

    const glide = 1 - Math.exp(-dt / (p.glideReal * ts));
    const off = 1 - Math.exp(-dt / (p.squeezeOffReal * ts));
    const fadeRate = dt / (3 * ts);
    const dieRate = dt / (2 * ts);
    let raining = 0;
    for (let i = this.clouds.length - 1; i >= 0; i--) {
      const c = this.clouds[i];
      c.age += dt;
      if (c.squeezeTarget >= c.squeeze) c.squeeze = c.squeezeTarget;
      else c.squeeze += (c.squeezeTarget - c.squeeze) * off;
      c.shake = Math.max(0, c.shake - dt / (0.4 * ts));

      if (!c.held) {
        let wx = this.wind.x;
        let wz = this.wind.z;
        if (this.gusts.length) {
          gustVelocity(c.x, c.z, this.gusts, this._g);
          wx += this._g.u * 1.4;
          wz += this._g.v * 1.4;
        }
        c.vx += (wx - c.vx) * glide;
        c.vz += (wz - c.vz) * glide;
        c.x += c.vx * dt;
        c.z += c.vz * dt;
      }

      const wfr = c.water / c.cap / 0.12;
      const wf = wfr < 1e-4 ? 0 : Math.min(1, wfr);
      const godRate = c.squeeze > 0.01 && wf > 0 ? p.rainMax * Math.pow(c.squeeze, p.rainExp) * wf : 0;
      const natRate = c.natRate * wf;
      const rate = godRate + natRate;
      /* A shaft needs time to fall: nothing reaches the ground until it has. */
      if (rate > 0) c.fall = Math.min(1, c.fall + dt / (p.fallReal * ts));
      else c.fall = Math.max(0, c.fall - dt / (0.6 * ts));
      const landed = rate * c.fall * c.fall * (3 - 2 * c.fall);
      c.rain = rate;
      c.landed = landed;
      c.godFrac = rate > 0 ? godRate / rate : 0;
      if (landed > 0) raining++;
      c.water = Math.max(0, c.water - landed * c.areaEff * dt);
      const squeezing = c.squeeze > 0.01;
      if (squeezing && c.water < c.cap * 1e-4 && !c.dryTold) {
        c.dryTold = true;
        this.events.push({ type: 'dry', cloud: c.id, t: this.time });
      }
      /* A cloud only refills once it is left alone. */
      if (!squeezing) {
        c.water = Math.min(c.cap, c.water + (c.cap * dt) / p.recoverWorld);
        if (c.water > c.cap * 0.2) c.dryTold = false;
      }

      const m = c.r * 0.55;
      const out = c.x < X0 + m || c.x > X1 - m || c.z < Z0 + m || c.z > Z1 - m;
      if (out && (c.held || c.grace > 0)) {
        const nx = clamp(c.x, X0 + m, X1 - m);
        const nz = clamp(c.z, Z0 + m, Z1 - m);
        if (nx !== c.x) c.vx = 0;
        if (nz !== c.z) c.vz = 0;
        c.x = nx;
        c.z = nz;
      } else if (!c.dying && out) c.dying = true;
      if (c.grace > 0) c.grace -= dt / ts;
      c.fade = c.dying ? c.fade - dieRate : Math.min(1, c.fade + fadeRate);
      if (c.fade <= 0) {
        this.clouds.splice(i, 1);
        continue;
      }

      if (c.charge >= 1 && c.boltAt < 0) c.boltAt = this.time + (3 + 3 * this.rng()) * ts;
      if (c.boltAt >= 0 && this.time >= c.boltAt) {
        c.charge = 0;
        c.boltAt = -1;
        const tx = c.x + (this.rng() - 0.5) * c.r * 0.8;
        const tz = c.z + (this.rng() - 0.5) * c.r * 0.8;
        this.events.push({ type: 'bolt', x: tx, z: tz, y: this.terrain.heightAt(tx, tz), cloud: c.id, t: this.time });
      }
    }

    /* Natural lightning in thunderstorms. */
    if (this.regime === 'storm') {
      this.stormTimer -= dt;
      if (this.stormTimer <= 0) {
        this.stormTimer = (4 + 5 * this.rng()) * ts;
        const wet = this.clouds.filter((c) => c.natRate > 0 && c.charge < 0.2);
        if (wet.length) wet[Math.floor(this.rng() * wet.length)].charge = 1;
      }
    }

    this._balance(ts);
  }

  _nextRegime() {
    const r = this.rng();
    let next;
    if (this.regime === 'clear') next = r < 0.6 ? 'showers' : 'clear';
    else if (this.regime === 'showers') next = r < 0.55 ? 'clear' : 'storm';
    else next = r < 0.6 ? 'showers' : 'clear';
    this.regime = next;
    this.regimeCount++;
    const d = this.rng();
    this.regimeT = next === 'clear' ? 9000 + 6000 * d : next === 'showers' ? 5000 + 3000 * d : 4000 + 3000 * d;
    this.windAngle += (this.rng() - 0.5) * 1.6;
    const speed = next === 'clear' ? 0.8 : next === 'showers' ? 2.2 : 3.4;
    this.windGoal.x = Math.cos(this.windAngle) * speed;
    this.windGoal.z = Math.sin(this.windAngle) * speed * 0.6;
    for (const c of this.clouds) c.natRate = this._natFor();
    this.events.push({ type: 'regime', regime: next, t: this.time });
  }

  _natFor() {
    if (this.regime === 'clear') return 0;
    const r = this.rng();
    if (this.regime === 'showers') return r < 0.45 ? this.p.natRain * (0.5 + r) : 0;
    return r < 0.8 ? this.p.natRainStorm * (0.5 + r * 0.6) : 0;
  }

  _balance(ts) {
    const want = this.regime === 'clear' ? 5 : this.regime === 'showers' ? 9 : MAX_CLOUDS;
    const alive = this.clouds.filter((c) => !c.dying);
    if (alive.length > want) {
      const c = alive.find((x) => !x.hero && !x.held && x.squeeze < 0.05 && x.natRate === 0) || alive.find((x) => !x.hero && !x.held);
      if (c) c.dying = true;
      return;
    }
    if (alive.length < want && this.rng() < 1 - Math.exp(-1 / (4 * ts))) {
      const r = 480 + 520 * this.rng();
      const wx = this.windGoal.x;
      const wz = this.windGoal.z;
      let x = X0 + r + this.rng() * (X1 - X0 - 2 * r);
      let z = Z0 + r + this.rng() * (Z1 - Z0 - 2 * r);
      if (Math.abs(wx) > 0.3) x = wx > 0 ? X0 + r * 0.9 : X1 - r * 0.9;
      else if (Math.abs(wz) > 0.3) z = wz > 0 ? Z0 + r * 0.9 : Z1 - r * 0.9;
      const c = this._spawn(x, z, r);
      if (c) c.natRate = this._natFor();
    }
  }

  /* Rain footprints for the kernel: [{x, z, r, rate (m/s), god (0..1)}]. */
  rainStamps() {
    const out = this._stamps;
    out.length = 0;
    for (const c of this.clouds) {
      if (c.landed > 0 && c.fade > 0.05) out.push({ x: c.x, z: c.z, r: c.foot, rate: c.landed, god: c.godFrac });
    }
    return out;
  }

  totalRainRate() {
    let s = 0;
    for (const c of this.clouds) s += c.landed * c.areaEff;
    return s;
  }
}
