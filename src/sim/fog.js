/* Ground fog: a 256 x 160 field (48 m cells) advected by the wind, drained
   down-slope at night and burned off by the sun in the daytime. */

import { X0, Z0, H_W, H_QUANT } from '../core/config.js';
import { gustVelocity } from '../weather/wind.js';

export const FOG_W = 256;
export const FOG_H = 160;
export const FOG_CELL = 48;
const FN = FOG_W * FOG_H;
const _g = { u: 0, v: 0, mag: 0 };

export class FogField {
  constructor(heightQ) {
    this.f = new Float32Array(FN);
    this.tmp = new Float32Array(FN);
    this.elev = new Float32Array(FN);
    this.gx = new Float32Array(FN);
    this.gz = new Float32Array(FN);
    for (let j = 0; j < FOG_H; j++) {
      for (let i = 0; i < FOG_W; i++) {
        this.elev[j * FOG_W + i] = heightQ[(8 * j + 4) * H_W + 8 * i + 4] * H_QUANT;
      }
    }
    for (let j = 0; j < FOG_H; j++) {
      for (let i = 0; i < FOG_W; i++) {
        const k = j * FOG_W + i;
        const il = i > 0 ? k - 1 : k;
        const ir = i < FOG_W - 1 ? k + 1 : k;
        const ju = j > 0 ? k - FOG_W : k;
        const jd = j < FOG_H - 1 ? k + FOG_W : k;
        this.gx[k] = (this.elev[ir] - this.elev[il]) / ((ir - il) * FOG_CELL);
        this.gz[k] = (this.elev[jd] - this.elev[ju]) / (((jd - ju) / FOG_W) * FOG_CELL);
      }
    }
  }

  clear() {
    this.f.fill(0);
  }

  /* Paint fog around a point. */
  add(x, z, r, amount) {
    const f = this.f;
    const i0 = Math.max(0, Math.floor((x - r - X0) / FOG_CELL));
    const i1 = Math.min(FOG_W - 1, Math.floor((x + r - X0) / FOG_CELL));
    const j0 = Math.max(0, Math.floor((z - r - Z0) / FOG_CELL));
    const j1 = Math.min(FOG_H - 1, Math.floor((z + r - Z0) / FOG_CELL));
    const r2 = r * r;
    for (let j = j0; j <= j1; j++) {
      const dz = Z0 + (j + 0.5) * FOG_CELL - z;
      for (let i = i0; i <= i1; i++) {
        const dx = X0 + (i + 0.5) * FOG_CELL - x;
        const d2 = (dx * dx + dz * dz) / r2;
        if (d2 >= 1) continue;
        const k = j * FOG_W + i;
        const v = f[k] + amount * (1 - d2) * (1 - d2);
        f[k] = v > 1 ? 1 : v;
      }
    }
  }

  step(dt, env, gusts) {
    const f = this.f;
    const tmp = this.tmp;
    const sun = env.sun || 0;
    const night = sun < 0.05;
    const tau = night ? Infinity : 1500 / (0.3 + 0.7 * sun);
    const decay = night ? 1 : Math.exp(-dt / tau);
    const kd = night ? 0.5 : 0.0;
    const wx = env.windX || 0;
    const wz = env.windZ || 0;
    for (let j = 0; j < FOG_H; j++) {
      const zc = Z0 + (j + 0.5) * FOG_CELL;
      for (let i = 0; i < FOG_W; i++) {
        const k = j * FOG_W + i;
        const xc = X0 + (i + 0.5) * FOG_CELL;
        let u = wx;
        let v = wz;
        let blow = 0;
        if (gusts && gusts.length) {
          gustVelocity(xc, zc, gusts, _g);
          u += _g.u;
          v += _g.v;
          blow = _g.mag;
        }
        if (kd > 0) {
          let du = -kd * this.gx[k];
          let dv = -kd * this.gz[k];
          const m = Math.sqrt(du * du + dv * dv);
          if (m > 1.2) {
            du *= 1.2 / m;
            dv *= 1.2 / m;
          }
          u += du;
          v += dv;
        }
        let sx = i - (u * dt) / FOG_CELL;
        let sz = j - (v * dt) / FOG_CELL;
        if (sx < 0) sx = 0;
        else if (sx > FOG_W - 1.001) sx = FOG_W - 1.001;
        if (sz < 0) sz = 0;
        else if (sz > FOG_H - 1.001) sz = FOG_H - 1.001;
        const i0 = sx | 0;
        const j0 = sz | 0;
        const tx = sx - i0;
        const tz = sz - j0;
        const b = j0 * FOG_W + i0;
        let val = (f[b] * (1 - tx) + f[b + 1] * tx) * (1 - tz) + (f[b + FOG_W] * (1 - tx) + f[b + FOG_W + 1] * tx) * tz;
        val *= decay;
        if (blow > 0) val *= 1 - 0.5 * blow;
        tmp[k] = val;
      }
    }
    /* A touch of diffusion so the edges stay soft. */
    for (let j = 0; j < FOG_H; j++) {
      for (let i = 0; i < FOG_W; i++) {
        const k = j * FOG_W + i;
        const c = tmp[k];
        const l = i > 0 ? tmp[k - 1] : c;
        const r = i < FOG_W - 1 ? tmp[k + 1] : c;
        const u = j > 0 ? tmp[k - FOG_W] : c;
        const d = j < FOG_H - 1 ? tmp[k + FOG_W] : c;
        const v = c + 0.03 * ((l + r + u + d) * 0.25 - c);
        f[k] = v > 1 ? 1 : v < 0.001 ? 0 : v;
      }
    }
  }

  sample(x, z) {
    let sx = (x - X0) / FOG_CELL - 0.5;
    let sz = (z - Z0) / FOG_CELL - 0.5;
    if (sx < 0) sx = 0;
    else if (sx > FOG_W - 1.001) sx = FOG_W - 1.001;
    if (sz < 0) sz = 0;
    else if (sz > FOG_H - 1.001) sz = FOG_H - 1.001;
    const i = sx | 0;
    const j = sz | 0;
    const tx = sx - i;
    const tz = sz - j;
    const f = this.f;
    const b = j * FOG_W + i;
    return (f[b] * (1 - tx) + f[b + 1] * tx) * (1 - tz) + (f[b + FOG_W] * (1 - tx) + f[b + FOG_W + 1] * tx) * tz;
  }

  total() {
    let s = 0;
    const f = this.f;
    for (let k = 0; k < FN; k++) s += f[k];
    return s * FOG_CELL * FOG_CELL;
  }
}
