// Hydrology kernel: deterministic, CPU-only, Float32Array state.
//
// Grid: 1024 x 640 cells of 12 m (meta.json -> grids.sim). Each step:
//   precipitation split into rain / snow by air temperature
//   -> snowpack and degree-day melt
//   -> infiltration (thin soil / bare rock sheds water, deep soil soaks it up)
//   -> surface water routed along the shipped D8 network as a kinematic wave
//      (outflow = storage * min(1, c dt), c from the flow velocity)
//   -> external inflows injected where the streams cross the tank wall
//   -> fog advection and burn-off (every fourth step)
//
// Hillslope excess is split into two pathways, both routed along D8:
//   quick rill flow   (fast, forms the flood peak)
//   thin-film flow    (slow, sustains the long recession)
// In the channel network (upstream area >= 0.02 km2) everything is carried
// by one Manning flow. "God water" (rain squeezed out of a cloud by the
// player) is traced through every store, so its share in any stream is known.

import { SIM_W, SIM_H, SIM_CELL, SIM_CELL_AREA, SIM_N, X0, Z0, H_W, H_QUANT } from '../core/config.js';
import { snowClimatology, soilClimatology, REF_ELEV } from '../world/climate.js';
import { FogField } from './fog.js';
import { footWeight } from './footprint.js';

export const DT = 2; // world seconds per step
export const SWEEP_EVERY = 30; // steps between slow sweeps (snow melt, soil drainage)
const DIAG = SIM_CELL * Math.SQRT2;

export const DEFAULT_PARAMS = {
  nHill: 0.06, // Manning roughness, hillslope flow
  nChan: 0.035, // Manning roughness, channels
  vMin: 0.03, // m/s, channel films keep moving
  vHill: 1.2, // m/s, base velocity of quick rill flow on hillslopes
  vSlow: 0.02, // m/s, thin-film velocity on hillslopes
  quickFrac: 0.2, // share of hillslope excess that takes the quick pathway
  slopeMin: 0.002,
  slopeMax: 4,
  fcapRock: 1.5e-6, // m/s infiltration capacity on bare rock
  fcapSoil: 6.0e-6, // extra capacity on deep soil
  soilCapMin: 0.02, // m of water a bare-rock cell can hold
  soilCapMax: 0.30,
  fieldCap: 0.5, // fraction of capacity above which soil drains
  kDrain: 1 / (6 * 86400), // 1/s
  meltK: 2.5e-3 / 86400, // m of SWE per degC per second
  lapse: 0.0065,
  snowT: 0.5, // degC, below this precipitation falls as snow
  qBase: 4.0e-10, // m3/s per m2 of external catchment at elevRef in October
  elevRef: 2548,
  elevH: 201,
  wetTauDay: 3 * 3600,
  wetTauNight: 8 * 3600,
  flowRef: 0.05, // m, depth that maps to 1.0 in the packed flow channel
  qRef: 0.05, // m3/s
  qMax: 40,
  rainRef: 3.0e-5, // m/s that maps to 1.0 in the packed rain channel
  probeTau: 30, // s, smoothing of the gauge readings
};

const D8_DX = [1, 1, 0, -1, -1, -1, 0, 1];
const D8_DZ = [0, 1, 1, 1, 0, -1, -1, -1];

/* External inflow per square metre of outside catchment (m3/s/m2) for a day of
   year: 1 x qBase in mid-October, about 12 x at the snowmelt peak in mid-May. */
export function inflowFactor(doy, qBase) {
  let d = doy - 135;
  while (d > 182.5) d -= 365;
  while (d < -182.5) d += 365;
  return qBase * (1.0 + 11.4 * Math.exp(-0.5 * (d / 40) * (d / 40)));
}

function sstep(a, b, x) {
  let t = (x - a) / (b - a);
  if (t < 0) t = 0;
  else if (t > 1) t = 1;
  return t * t * (3 - 2 * t);
}

export class Kernel {
  constructor(input) {
    const p = (this.p = Object.assign({}, DEFAULT_PARAMS, input.params || {}));
    const N = SIM_N;
    this.dt = DT;
    this.time = 0;
    this.stepCount = 0;
    this.d8 = input.d8;
    this.elev = new Float32Array(N);
    this.down = new Int32Array(N);
    this.sqrtS = new Float32Array(N);
    this.rough = new Float32Array(N);
    this.vBase = new Float32Array(N);
    this.vSlowK = new Float32Array(N);
    this.soilNorm = new Float32Array(N);
    this.snowHold = new Uint8Array(N);
    this.chan = new Uint8Array(N);
    this.order = new Int32Array(N);

    this.snow = new Float32Array(N);
    this.godSnow = new Float32Array(N);
    this.soil = new Float32Array(N);
    this.godSoil = new Float32Array(N);
    this.surf = new Float32Array(N);
    this.godSurf = new Float32Array(N);
    this.slow = new Float32Array(N);
    this.godSlow = new Float32Array(N);
    this.rain = new Float32Array(N);
    this.godRain = new Float32Array(N);
    this.wetT = new Float32Array(N).fill(-1);
    this.q = new Float32Array(N);

    this.flags = new Uint8Array(N);
    this.rowAct = new Uint8Array(SIM_H);
    this.active = new Int32Array(N);
    this.out = new Float32Array(N);
    this.gout = new Float32Array(N);
    this.outS = new Float32Array(N);
    this.goutS = new Float32Array(N);
    this.touched = new Int32Array(N);
    this.touchFlag = new Uint8Array(N);
    this.nTouched = 0;
    this.wetList = new Int32Array(N);
    this.nWet = 0;
    this.snowList = new Int32Array(N);
    this.nSnow = 0;
    this.snowFlag = new Uint8Array(N);
    this.drainList = new Int32Array(N);
    this.nDrain = 0;
    this.drainFlag = new Uint8Array(N);
    this.packPrev = new Int32Array(N);
    this.packCur = new Int32Array(N);
    this.nPackPrev = 0;
    this.packFlag = new Uint8Array(N);
    this.packMark = new Uint8Array(N);

    this.extIdx = new Int32Array(0);
    this.extScale = new Float64Array(0);
    this.extQ = new Float32Array(N);
    this._qAcc = new Float32Array(N);
    this.falls = [];
    this.blend = null;
    this.fog = new FogField(input.height);
    this.inflowVolume = 0;
    this.outflowVolume = 0;
    this.rainVolume = 0;
    this.godRainVolume = 0;
    this._build(input);
  }

  _build(input) {
    const { d8, acc, height } = input;
    const N = SIM_N;
    const W = SIM_W;
    const H = SIM_H;
    const p = this.p;
    const elev = this.elev;
    const down = this.down;
    const hq = height;

    /* Cell heights: 3 x 3 tent average of the 6 m nodes (meta.json heightRule). */
    for (let j = 0; j < H; j++) {
      for (let i = 0; i < W; i++) {
        const ci = 2 * i + 1;
        const cj = 2 * j + 1;
        let s = 0;
        for (let dj = -1; dj <= 1; dj++) {
          const wy = dj === 0 ? 2 : 1;
          const row = (cj + dj) * H_W + ci;
          s += (hq[row - 1] + 2 * hq[row] + hq[row + 1]) * wy;
        }
        elev[j * W + i] = (s / 16) * H_QUANT;
      }
    }

    /* D8 topology: code 0 = outlet, 1..8 = E SE S SW W NW N NE. */
    const indeg = new Uint8Array(N);
    for (let k = 0; k < N; k++) {
      const code = d8[k];
      down[k] = -1;
      if (code >= 1 && code <= 8) {
        const i = k % W;
        const j = (k - i) / W;
        const ni = i + D8_DX[code - 1];
        const nj = j + D8_DZ[code - 1];
        if (ni >= 0 && nj >= 0 && ni < W && nj < H) {
          down[k] = nj * W + ni;
          indeg[down[k]]++;
        }
      }
    }
    const order = this.order;
    let head = 0;
    let tail = 0;
    for (let k = 0; k < N; k++) if (indeg[k] === 0) order[tail++] = k;
    while (head < tail) {
      const k = order[head++];
      const d = down[k];
      if (d >= 0 && --indeg[d] === 0) order[tail++] = d;
    }
    if (tail !== N) throw new Error('D8 network contains a cycle');

    /* Upstream area contributed by cells inside the tank, and the external
       area injected where streams cross the wall (acc - internal - inherited). */
    const intAcc = new Float64Array(N);
    const extAcc = new Float64Array(N);
    const extIdx = [];
    const extArea = [];
    for (let a = 0; a < N; a++) {
      const k = order[a];
      intAcc[k] += SIM_CELL_AREA;
      const d = down[k];
      if (d >= 0) intAcc[d] += intAcc[k];
      const e = acc[k] - intAcc[k] - extAcc[k];
      const inj = e > 1000 ? e : 0;
      if (inj > 0) {
        extIdx.push(k);
        extArea.push(inj);
      }
      if (d >= 0) extAcc[d] += extAcc[k] + inj;
    }
    this.extIdx = Int32Array.from(extIdx);
    this.extArea = Float64Array.from(extArea);
    this.extTotalArea = extArea.reduce((s, v) => s + v, 0);
    const inflows = input.inflows || [];
    const extScale = new Float64Array(extIdx.length);
    for (let e = 0; e < extIdx.length; e++) {
      const k = extIdx[e];
      const i = k % W;
      const j = (k - i) / W;
      let best = 1e18;
      let mean = elev[k] + 350;
      for (const f of inflows) {
        const sim = f.at ? f.at.sim : f.sim;
        const dx = sim[0] - i;
        const dz = sim[1] - j;
        const d2 = dx * dx + dz * dz;
        if (d2 < best) {
          best = d2;
          mean = Number.isFinite(f.meanElev_m) ? f.meanElev_m : elev[k] + 350;
        }
      }
      extScale[e] = extArea[e] * Math.exp((mean - p.elevRef) / p.elevH);
    }
    this.extScale = extScale;

    /* Slopes, soil thickness, roughness, velocities. */
    for (let j = 0; j < H; j++) {
      for (let i = 0; i < W; i++) {
        const k = j * W + i;
        const il = i > 0 ? k - 1 : k;
        const ir = i < W - 1 ? k + 1 : k;
        const ju = j > 0 ? k - W : k;
        const jd = j < H - 1 ? k + W : k;
        const gx = (elev[ir] - elev[il]) / ((ir - il) * SIM_CELL);
        const gz = (elev[jd] - elev[ju]) / (((jd - ju) / W) * SIM_CELL);
        const S = Math.sqrt(gx * gx + gz * gz);
        let norm = 1.25 - 3.2 * S;
        if (norm > 1) norm = 1;
        if (elev[k] > 2300) norm *= 0.6;
        if (S > 0.7 || norm < 0) norm = 0;
        this.soilNorm[k] = norm;
        let hold = 1.35 - 2.4 * S;
        if (hold > 1) hold = 1;
        else if (hold < 0.1) hold = 0.1;
        this.snowHold[k] = Math.round(hold * 255);
        const d = down[k];
        let sd = p.slopeMin;
        if (d >= 0) {
          sd = (elev[k] - elev[d]) / ((d8[k] & 1) === 0 ? DIAG : SIM_CELL);
          if (sd < p.slopeMin) sd = p.slopeMin;
          else if (sd > p.slopeMax) sd = p.slopeMax;
        }
        const ss = Math.sqrt(sd);
        this.sqrtS[k] = ss;
        const km2 = acc[k] * 1e-6;
        const isChan = km2 >= 0.02 ? 1 : 0;
        this.chan[k] = isChan;
        const c = sstep(Math.log10(0.03), Math.log10(0.4), Math.log10(km2 > 1e-6 ? km2 : 1e-6));
        this.rough[k] = p.nHill + (p.nChan - p.nHill) * c;
        this.vBase[k] = isChan ? p.vMin : p.vHill * Math.min(2, Math.max(0.5, ss / 0.35));
        this.vSlowK[k] = p.vSlow * (0.6 + 0.4 * Math.min(2, ss / 0.3));
      }
    }
    /* Every wall-crossing stream carries a channel, however small its area. */
    for (let e = 0; e < this.extIdx.length; e++) {
      const k = this.extIdx[e];
      this.chan[k] = 1;
      this.rough[k] = p.nChan;
      this.vBase[k] = p.vMin;
    }
  }

  /* Depth (m) that carries a discharge q (m3/s) through channel cell k. */
  _depthFor(q, k) {
    if (q <= 0) return 0;
    const p = this.p;
    const s = this.sqrtS[k];
    const n = this.rough[k];
    let h = Math.pow((q * n) / (SIM_CELL * s), 0.6);
    for (let it = 0; it < 2; it++) {
      const v = p.vMin + (Math.cbrt(h * h) * s) / n;
      h = q / (SIM_CELL * v);
    }
    return h;
  }

  /* Steady-state channel depths for a given external inflow factor. */
  _steadyBaseflow(qFactor, out) {
    const qAcc = this._qAcc;
    qAcc.fill(0);
    const order = this.order;
    const chan = this.chan;
    const down = this.down;
    const extQ = this.extQ;
    for (let e = 0; e < this.extIdx.length; e++) extQ[this.extIdx[e]] = qFactor * this.extScale[e];
    for (let a = 0; a < SIM_N; a++) {
      const k = order[a];
      if (chan[k] === 0) continue;
      const q = qAcc[k] + extQ[k];
      out[k] = this._depthFor(q, k);
      const d = down[k];
      if (d >= 0) qAcc[d] += q;
    }
  }

  /* Move the world to the climatology of a day of year. With blendSeconds <= 0
     the state is set at once (used at start-up); otherwise snow, soil moisture
     and the channel baseflow ease over that many world seconds. */
  setSeason(doy, blendSeconds) {
    const N = SIM_N;
    const W = SIM_W;
    const H = SIM_H;
    const elev = this.elev;
    const snowT = new Float32Array(N);
    const soilT = new Float32Array(N);
    const frac = soilClimatology(doy);
    for (let j = 0; j < H; j++) {
      for (let i = 0; i < W; i++) {
        const k = j * W + i;
        const il = i > 0 ? k - 1 : k;
        const ir = i < W - 1 ? k + 1 : k;
        const ju = j > 0 ? k - W : k;
        const jd = j < H - 1 ? k + W : k;
        const gx = (elev[ir] - elev[il]) / ((ir - il) * SIM_CELL);
        const gz = (elev[jd] - elev[ju]) / (((jd - ju) / W) * SIM_CELL);
        snowT[k] = snowClimatology(elev[k], Math.sqrt(gx * gx + gz * gz), doy);
        soilT[k] = frac * (this.p.soilCapMin + (this.p.soilCapMax - this.p.soilCapMin) * this.soilNorm[k]);
      }
    }
    const baseT = new Float32Array(N);
    this._steadyBaseflow(inflowFactor(doy, this.p.qBase), baseT);
    this.doy = doy;
    if (blendSeconds > 0) {
      this.blend = { t: 0, dur: blendSeconds, snowT, soilT, baseT };
      return;
    }
    this.blend = null;
    for (let k = 0; k < N; k++) {
      this.snow[k] = snowT[k];
      this.godSnow[k] = 0;
      this.soil[k] = soilT[k];
      this.godSoil[k] = 0;
      if (this.chan[k]) {
        this.surf[k] = baseT[k];
        this.godSurf[k] = 0;
        const hh = baseT[k];
        this.q[k] = hh > 0 ? hh * (this.p.vMin + (Math.cbrt(hh * hh) * this.sqrtS[k]) / this.rough[k]) * SIM_CELL : 0;
        if (baseT[k] > 0) {
          this.flags[k] = 1;
          this.rowAct[(k / W) | 0] = 1;
        }
      }
    }
    this._rebuildSnowList();
    /* Gauges start on the steady baseflow, not at zero. */
    for (const f of this.falls) {
      f.q = this.q[f.brink];
      f.qRaw = f.q;
      if (f.foot >= 0) {
        f.qFoot = this.q[f.foot];
        f.qFootRaw = f.qFoot;
      }
    }
  }

  _rebuildSnowList() {
    let n = 0;
    const snow = this.snow;
    for (let k = 0; k < SIM_N; k++) {
      if (snow[k] > 0) {
        this.snowList[n++] = k;
        this.snowFlag[k] = 1;
      } else {
        this.snowFlag[k] = 0;
        this.godSnow[k] = 0;
      }
    }
    this.nSnow = n;
  }

  setFalls(falls) {
    const W = SIM_W;
    this.falls = falls.map((f) => ({
      id: f.id,
      brink: f.brink.sim[1] * W + f.brink.sim[0],
      foot: f.foot ? f.foot.sim[1] * W + f.foot.sim[0] : -1,
      q: 0,
      god: 0,
      qFoot: 0,
      godFoot: 0,
      qRaw: 0,
      qFootRaw: 0,
    }));
  }

  addFog(x, z, r, amount) {
    this.fog.add(x, z, r, amount);
  }

  /* One step of dt world seconds. stamps: [{x, z, r, rate (m/s), god (0..1)}]. */
  step(stamps, env) {
    const dt = this.dt;
    const p = this.p;
    const W = SIM_W;
    const elev = this.elev;
    const down = this.down;
    const d8 = this.d8;
    const sqrtS = this.sqrtS;
    const rough = this.rough;
    const vBase = this.vBase;
    const vSlowK = this.vSlowK;
    const chan = this.chan;
    const soilNorm = this.soilNorm;
    const snow = this.snow;
    const godSnow = this.godSnow;
    const soil = this.soil;
    const godSoil = this.godSoil;
    const surf = this.surf;
    const godSurf = this.godSurf;
    const slow = this.slow;
    const godSlow = this.godSlow;
    const rain = this.rain;
    const godRain = this.godRain;
    const wetT = this.wetT;
    const flags = this.flags;
    const rowAct = this.rowAct;
    const active = this.active;
    const out = this.out;
    const gout = this.gout;
    const outS = this.outS;
    const goutS = this.goutS;
    const q = this.q;
    const touched = this.touched;
    const touchFlag = this.touchFlag;
    const wetList = this.wetList;
    const snowList = this.snowList;
    const snowFlag = this.snowFlag;
    const drainList = this.drainList;
    const drainFlag = this.drainFlag;
    const time = (this.time += dt);
    this.stepCount++;
    /* The thin-film store moves ~1 cm/s: it is advanced every fourth step. */
    const slowStep = (this.stepCount & 3) === 0;
    const dtS = dt * 4;

    /* Clear the previous step's rain field, then rasterise the stamps. */
    for (let a = 0; a < this.nTouched; a++) {
      const k = touched[a];
      rain[k] = 0;
      godRain[k] = 0;
      touchFlag[k] = 0;
    }
    let nt = 0;
    if (stamps) {
      for (let s = 0; s < stamps.length; s++) {
        const st = stamps[s];
        if (!(st.rate > 0)) continue;
        const r = st.r;
        const r2 = r * r;
        const i0 = Math.max(0, Math.floor((st.x - r - X0) / SIM_CELL));
        const i1 = Math.min(W - 1, Math.floor((st.x + r - X0) / SIM_CELL));
        const j0 = Math.max(0, Math.floor((st.z - r - Z0) / SIM_CELL));
        const j1 = Math.min(SIM_H - 1, Math.floor((st.z + r - Z0) / SIM_CELL));
        for (let j = j0; j <= j1; j++) {
          const dz = Z0 + (j + 0.5) * SIM_CELL - st.z;
          for (let i = i0; i <= i1; i++) {
            const dx = X0 + (i + 0.5) * SIM_CELL - st.x;
            const d2 = (dx * dx + dz * dz) / r2;
            if (d2 >= 1) continue;
            const w = footWeight(d2);
            const k = j * W + i;
            rain[k] += st.rate * w;
            godRain[k] += st.rate * st.god * w;
            flags[k] = 1;
            rowAct[j] = 1;
            if (touchFlag[k] === 0) {
              touchFlag[k] = 1;
              touched[nt++] = k;
            }
          }
        }
      }
    }
    this.nTouched = nt;

    /* Vertical processes and outflow for every flagged cell (explicit scheme). */
    const tBase = env.t1200;
    const meltK = p.meltK * dt;
    const snowT = p.snowT;
    const cMin = p.soilCapMin;
    const cRange = p.soilCapMax - p.soilCapMin;
    const fRock = p.fcapRock;
    const fSoil = p.fcapSoil;
    const fCap = p.fieldCap;
    const lapse = p.lapse;
    const quick = p.quickFrac;
    let nWet = this.nWet;
    let nSnow = this.nSnow;
    let nDrain = this.nDrain;
    let na = 0;
    let rainVol = 0;
    let godVol = 0;
    for (let j = 0; j < SIM_H; j++) {
      if (rowAct[j] === 0) continue;
      rowAct[j] = 0;
      const base = j * W;
      for (let i = 0; i < W; i++) {
        const k = base + i;
        if (flags[k] === 0) continue;
        const r = rain[k];
        let h = surf[k];
        let hs = slow[k];
        if (r === 0 && h === 0) {
          if (hs === 0) flags[k] = 0;
          if (hs === 0 || !slowStep) continue;
        }
        active[na++] = k;
        let P = 0;
        let Pg = 0;
        if (r > 0) {
          rainVol += r * dt;
          godVol += godRain[k] * dt;
        }
        const T = tBase - lapse * (elev[k] - REF_ELEV);
        let sn = snow[k];
        if (r > 0 || sn > 0) {
          if (T < snowT) {
            if (r > 0) {
              P = r * dt;
              Pg = godRain[k] * dt;
              godSnow[k] = (godSnow[k] * sn + Pg) / (sn + P);
              sn += P;
              snow[k] = sn;
              if (snowFlag[k] === 0) {
                snowFlag[k] = 1;
                snowList[nSnow++] = k;
              }
            }
          } else {
            if (r > 0) {
              P = r * dt;
              Pg = godRain[k] * dt;
            }
            if (sn > 0) {
              let m = meltK * T;
              if (m > sn) m = sn;
              const gm = godSnow[k] * m;
              sn -= m;
              snow[k] = sn;
              if (sn <= 1e-7) {
                snow[k] = 0;
                godSnow[k] = 0;
              }
              P += m;
              Pg += gm;
            }
          }
        }
        if (P > 0) {
          const norm = soilNorm[k];
          const cap = cMin + cRange * norm;
          const s = soil[k];
          let inf = (fRock + fSoil * norm) * dt * (1 - 0.6 * (s / cap));
          if (inf > P) inf = P;
          const fr = inf / P;
          soil[k] = s + inf;
          godSoil[k] += Pg * fr;
          P -= inf;
          Pg *= 1 - fr;
          if (chan[k]) {
            h += P;
            godSurf[k] += Pg;
          } else {
            h += P * quick;
            godSurf[k] += Pg * quick;
            hs += P * (1 - quick);
            godSlow[k] += Pg * (1 - quick);
          }
          if (soil[k] > fCap * cap && drainFlag[k] === 0) {
            drainFlag[k] = 1;
            drainList[nDrain++] = k;
          }
        }
        if (r > 0) {
          if (wetT[k] < 0) wetList[nWet++] = k;
          wetT[k] = time;
        }
        surf[k] = h;
        slow[k] = hs;
        let o = 0;
        let go = 0;
        let os = 0;
        let gos = 0;
        const d = down[k];
        if (h > 1e-9) {
          if (d >= 0) {
            const len = (d8[k] & 1) === 0 ? DIAG : SIM_CELL;
            let f = ((vBase[k] + (Math.cbrt(h * h) * sqrtS[k]) / rough[k]) * dt) / len;
            if (f > 1) f = 1;
            o = h * f;
            go = godSurf[k] * f;
          } else {
            o = h;
            go = godSurf[k];
          }
        }
        if (hs > 1e-9 && slowStep) {
          if (d >= 0) {
            const len = (d8[k] & 1) === 0 ? DIAG : SIM_CELL;
            let f = (vSlowK[k] * dtS) / len;
            if (f > 1) f = 1;
            os = hs * f;
            gos = godSlow[k] * f;
          } else {
            os = hs;
            gos = godSlow[k];
          }
        }
        out[k] = o;
        gout[k] = go;
        outS[k] = os;
        goutS[k] = gos;
        q[k] = (o + os) * (SIM_CELL_AREA / dt);
      }
    }
    this.nWet = nWet;
    this.nSnow = nSnow;
    this.nDrain = nDrain;
    this.rainVolume += rainVol * SIM_CELL_AREA;
    this.godRainVolume += godVol * SIM_CELL_AREA;

    /* Apply the outflows. */
    for (let a = 0; a < na; a++) {
      const k = active[a];
      const d = down[k];
      const o = out[k];
      const os = outS[k];
      let h = surf[k];
      let g = godSurf[k];
      let hs = slow[k];
      let gs = godSlow[k];
      if (o > 0) {
        h -= o;
        g -= gout[k];
        if (h <= 1e-9) {
          h = 0;
          g = 0;
        } else if (g < 0) {
          g = 0;
        }
        surf[k] = h;
        godSurf[k] = g;
        if (d >= 0) {
          surf[d] += o;
          godSurf[d] += gout[k];
        } else {
          this.outflowVolume += o * SIM_CELL_AREA;
        }
      }
      if (os > 0) {
        hs -= os;
        gs -= goutS[k];
        if (hs <= 1e-9) {
          hs = 0;
          gs = 0;
        } else if (gs < 0) {
          gs = 0;
        }
        slow[k] = hs;
        godSlow[k] = gs;
        if (d >= 0) {
          if (chan[d]) {
            surf[d] += os;
            godSurf[d] += goutS[k];
          } else {
            slow[d] += os;
            godSlow[d] += goutS[k];
          }
        } else {
          this.outflowVolume += os * SIM_CELL_AREA;
        }
      }
      if (d >= 0 && (o > 0 || os > 0)) {
        flags[d] = 1;
        rowAct[(d / W) | 0] = 1;
      }
      if (h === 0 && hs === 0 && rain[k] === 0) flags[k] = 0;
    }

    /* External inflows. */
    const qf = env.qFactor;
    const extK = this.extIdx;
    const extS = this.extScale;
    for (let e = 0; e < extK.length; e++) {
      const k = extK[e];
      const v = (qf * extS[e] * dt) / SIM_CELL_AREA;
      surf[k] += v;
      flags[k] = 1;
      rowAct[(k / W) | 0] = 1;
      this.inflowVolume += v * SIM_CELL_AREA;
    }

    /* Slow processes: snow melt and soil drainage for idle cells. */
    if (this.stepCount % SWEEP_EVERY === 0) {
      const ds = dt * SWEEP_EVERY;
      this._sweepSnow(ds, tBase);
      this._sweepDrain(ds);
    }

    /* Seasonal blend. */
    const b = this.blend;
    if (b && this.stepCount % 3 === 0) {
      b.t += dt * 3;
      const done = b.t >= b.dur;
      const a = done ? 1 : 1 - Math.exp((-dt * 3 * 5) / b.dur);
      for (let k = 0; k < SIM_N; k++) {
        const st = b.snowT[k];
        if (st > 0 || snow[k] > 0) {
          let v = snow[k] + (st - snow[k]) * a;
          if (v < 1e-6) v = 0;
          snow[k] = v;
          godSnow[k] = 0;
        }
        soil[k] += (b.soilT[k] - soil[k]) * a;
        godSoil[k] = 0;
        if (chan[k]) {
          surf[k] += (b.baseT[k] - surf[k]) * a;
          godSurf[k] *= 1 - a;
        }
      }
      if (done) {
        for (let k = 0; k < SIM_N; k++) {
          if (chan[k] && b.baseT[k] > 0) {
            flags[k] = 1;
            rowAct[(k / W) | 0] = 1;
          }
        }
        this._rebuildSnowList();
        this.blend = null;
      }
    }

    if (this.stepCount % 4 === 0) this.fog.step(dt * 4, env, env.gusts);

    /* Gauge readings. */
    if (this.falls.length) {
      const ap = 1 - Math.exp(-dt / p.probeTau);
      for (let f = 0; f < this.falls.length; f++) {
        const fall = this.falls[f];
        const kb = fall.brink;
        const qb = q[kb];
        const gb = out[kb] > 0 ? gout[kb] / out[kb] : 0;
        fall.qRaw = qb;
        fall.q += (qb - fall.q) * ap;
        fall.god += (gb - fall.god) * ap;
        if (fall.foot >= 0) {
          const kf = fall.foot;
          const qf2 = q[kf];
          const gf = out[kf] > 0 ? gout[kf] / out[kf] : 0;
          fall.qFootRaw = qf2;
          fall.qFoot += (qf2 - fall.qFoot) * ap;
          fall.godFoot += (gf - fall.godFoot) * ap;
        }
      }
    }
  }

  _addSurface(k, amount, godAmount) {
    if (this.chan[k]) {
      this.surf[k] += amount;
      this.godSurf[k] += godAmount;
    } else {
      const qf = this.p.quickFrac;
      this.surf[k] += amount * qf;
      this.godSurf[k] += godAmount * qf;
      this.slow[k] += amount * (1 - qf);
      this.godSlow[k] += godAmount * (1 - qf);
    }
    this.flags[k] = 1;
    this.rowAct[(k / SIM_W) | 0] = 1;
  }

  _sweepSnow(ds, tBase) {
    const snow = this.snow;
    const godSnow = this.godSnow;
    const list = this.snowList;
    const cnt = this.nSnow;
    const elev = this.elev;
    const lapse = this.p.lapse;
    const k0 = this.p.meltK * ds;
    const snowT = this.p.snowT;
    let n = 0;
    for (let a = 0; a < cnt; a++) {
      const k = list[a];
      const sn = snow[k];
      if (sn <= 0) continue;
      const T = tBase - lapse * (elev[k] - REF_ELEV);
      if (T > snowT) {
        let m = k0 * (T - snowT);
        if (m > sn) m = sn;
        const gm = godSnow[k] * m;
        const left = sn - m;
        if (left <= 1e-7) {
          snow[k] = 0;
          godSnow[k] = 0;
        } else {
          snow[k] = left;
        }
        this._addSurface(k, m, gm);
      }
      if (snow[k] > 0) list[n++] = k;
      else this.snowFlag[k] = 0;
    }
    this.nSnow = n;
  }

  _sweepDrain(ds) {
    const soil = this.soil;
    const godSoil = this.godSoil;
    const list = this.drainList;
    const cnt = this.nDrain;
    const soilNorm = this.soilNorm;
    const p = this.p;
    const range = p.soilCapMax - p.soilCapMin;
    let n = 0;
    for (let a = 0; a < cnt; a++) {
      const k = list[a];
      const fc = p.fieldCap * (p.soilCapMin + range * soilNorm[k]);
      const s = soil[k];
      if (s > fc) {
        let d = p.kDrain * (s - fc) * ds;
        if (d > s - fc) d = s - fc;
        const g = godSoil[k] / s;
        soil[k] = s - d;
        this._addSurface(k, d, d * g);
        if (soil[k] > fc + 1e-9) list[n++] = k;
        else this.drainFlag[k] = 0;
      } else {
        this.drainFlag[k] = 0;
      }
    }
    this.nDrain = n;
  }

  /* Pack the state into two RGBA8 rasters for the renderer.
     A (1024 x 640): R flow depth (sqrt, flowRef -> 1), G god-water share,
                      B surface wetness, A log discharge (qRef..qMax -> 0..1)
     B (512 x 320):  R snow cover, G rain intensity (sqrt), B fog, A soil saturation */
  pack(A, B, env) {
    const p = this.p;
    const time = this.time;
    const tau = (env.sun || 0) > 0.05 ? p.wetTauDay : p.wetTauNight;
    const surf = this.surf;
    const godSurf = this.godSurf;
    const slow = this.slow;
    const godSlow = this.godSlow;
    const q = this.q;
    const wetT = this.wetT;
    const flags = this.flags;
    const packFlag = this.packFlag;
    const packMark = this.packMark;
    const prev = this.packPrev;
    let cur = this.packCur;
    const logQ = 1 / Math.log(1 + p.qMax / p.qRef);
    const invFlow = 1 / p.flowRef;
    const cMin = p.soilCapMin;
    const cRange = p.soilCapMax - p.soilCapMin;

    /* wet list: write wetness, drop expired entries */
    const wetList = this.wetList;
    const nWet = this.nWet;
    let nw = 0;
    let nc = 0;
    for (let a = 0; a < nWet; a++) {
      const k = wetList[a];
      const age = time - wetT[k];
      if (age >= tau) {
        wetT[k] = -1;
        continue;
      }
      wetList[nw++] = k;
      const w = 1 - age / tau;
      const o = k * 4;
      A[o + 2] = w * 255;
      packFlag[k] = 1;
      if (packMark[k] === 0) {
        packMark[k] = 1;
        cur[nc++] = k;
      }
    }
    this.nWet = nw;

    /* flagged cells: flow, god share, discharge */
    for (let j = 0; j < SIM_H; j++) {
      for (let i = 0; i < SIM_W; i++) {
        const k = j * SIM_W + i;
        if (flags[k] === 0) continue;
        const h = surf[k] + slow[k];
        const o = k * 4;
        let nz = 0;
        if (h > 0) {
          const r = Math.sqrt(h * invFlow);
          A[o] = r >= 1 ? 255 : r * 255;
          const g = (godSurf[k] + godSlow[k]) / h;
          A[o + 1] = (g >= 1 ? 1 : g) * 255;
          if (A[o] > 0) nz = 1;
        } else {
          A[o] = 0;
          A[o + 1] = 0;
        }
        const qq = q[k];
        if (qq > 0) {
          const l = Math.log(1 + qq / p.qRef) * logQ;
          A[o + 3] = (l >= 1 ? 1 : l) * 255;
          if (A[o + 3] > 0) nz = 1;
        } else {
          A[o + 3] = 0;
        }
        if (A[o + 2] > 0) nz = 1;
        packFlag[k] = nz;
        if (packMark[k] === 0) {
          packMark[k] = 1;
          cur[nc++] = k;
        }
      }
    }
    /* cells that left the packed set: zero them */
    for (let a = 0; a < this.nPackPrev; a++) {
      const k = prev[a];
      if (packMark[k] === 0 && packFlag[k] === 1) {
        const o = k * 4;
        A[o] = 0;
        A[o + 1] = 0;
        A[o + 2] = 0;
        A[o + 3] = 0;
        packFlag[k] = 0;
      }
    }
    for (let a = 0; a < nc; a++) packMark[cur[a]] = 0;
    this.packCur = prev;
    this.packPrev = cur;
    this.nPackPrev = nc;

    /* B: half resolution */
    const snow = this.snow;
    const rain = this.rain;
    const soil = this.soil;
    const soilNorm = this.soilNorm;
    const hold = this.snowHold;
    const fog = this.fog.f;
    const invRain = 1 / p.rainRef;
    const BW = SIM_W >> 1;
    const BH = SIM_H >> 1;
    for (let J = 0; J < BH; J++) {
      for (let I = 0; I < BW; I++) {
        const k = (2 * J) * SIM_W + 2 * I;
        const o = (J * BW + I) * 4;
        const sn = (snow[k] + snow[k + 1] + snow[k + SIM_W] + snow[k + SIM_W + 1]) * 0.25;
        let c = (sn - 0.003) / 0.027;
        c = c < 0 ? 0 : c > 1 ? 1 : c;
        c = c * c * (3 - 2 * c);
        B[o] = c * hold[k];
        const rn = (rain[k] + rain[k + 1] + rain[k + SIM_W] + rain[k + SIM_W + 1]) * 0.25;
        const rr = Math.sqrt(rn * invRain);
        B[o + 1] = (rr >= 1 ? 1 : rr) * 255;
        const fx = (I + 0.5) * 0.5 - 0.5;
        const fz = (J + 0.5) * 0.5 - 0.5;
        let i0 = fx | 0;
        let j0 = fz | 0;
        if (i0 > 254) i0 = 254;
        if (j0 > 158) j0 = 158;
        const tx = fx - i0;
        const tz = fz - j0;
        const fb = j0 * 256 + i0;
        B[o + 2] = ((fog[fb] * (1 - tx) + fog[fb + 1] * tx) * (1 - tz) + (fog[fb + 256] * (1 - tx) + fog[fb + 257] * tx) * tz) * 255;
        const cap = cMin + cRange * soilNorm[k];
        const sat = cap > 0 ? soil[k] / cap : 0;
        B[o + 3] = (sat >= 1 ? 1 : sat < 0 ? 0 : sat) * 255;
      }
    }
  }

  totals() {
    let snow = 0;
    let soil = 0;
    let surf = 0;
    let god = 0;
    for (let k = 0; k < SIM_N; k++) {
      snow += this.snow[k];
      soil += this.soil[k];
      surf += this.surf[k] + this.slow[k];
      god += this.godSurf[k] + this.godSlow[k];
    }
    return {
      snow: snow * SIM_CELL_AREA,
      soil: soil * SIM_CELL_AREA,
      surf: surf * SIM_CELL_AREA,
      godSurf: god * SIM_CELL_AREA,
      inflow: this.inflowVolume,
      outflow: this.outflowVolume,
      rain: this.rainVolume,
      godRain: this.godRainVolume,
      time: this.time,
    };
  }

  probeFalls() {
    const o = {};
    for (const f of this.falls) {
      o[f.id] = { q: f.q, godShare: f.god, qFoot: f.qFoot, godShareFoot: f.godFoot, qRaw: f.qRaw, qFootRaw: f.qFootRaw };
    }
    return o;
  }
}
