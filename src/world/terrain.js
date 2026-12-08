// Height-field sampling for the tank grid and the far field.

import {
  H_W, H_H, H_STEP, H_QUANT, X0, Z0, X1, Z1,
  F_W, F_H, F_STEP, F_X0, F_Z0, F_QUANT,
} from '../core/config.js';

export class Terrain {
  constructor(heightQ, farQ) {
    this.hq = heightQ;
    this.fq = farQ || null;
  }

  /* Bilinear height (m) on the tank grid, clamped to the tank. */
  heightAt(x, z) {
    const hq = this.hq;
    let fx = (x - X0) / H_STEP;
    let fz = (z - Z0) / H_STEP;
    if (fx < 0) fx = 0;
    else if (fx > H_W - 1.0001) fx = H_W - 1.0001;
    if (fz < 0) fz = 0;
    else if (fz > H_H - 1.0001) fz = H_H - 1.0001;
    const i = fx | 0;
    const j = fz | 0;
    const tx = fx - i;
    const tz = fz - j;
    const k = j * H_W + i;
    const a = hq[k];
    const b = hq[k + 1];
    const c = hq[k + H_W];
    const d = hq[k + H_W + 1];
    return ((a + (b - a) * tx) * (1 - tz) + (c + (d - c) * tx) * tz) * H_QUANT;
  }

  /* Bilinear height on the far grid (48 m), clamped to its extent. */
  farHeightAt(x, z) {
    const fq = this.fq;
    if (!fq) return 0;
    let fx = (x - F_X0) / F_STEP;
    let fz = (z - F_Z0) / F_STEP;
    if (fx < 0) fx = 0;
    else if (fx > F_W - 1.0001) fx = F_W - 1.0001;
    if (fz < 0) fz = 0;
    else if (fz > F_H - 1.0001) fz = F_H - 1.0001;
    const i = fx | 0;
    const j = fz | 0;
    const tx = fx - i;
    const tz = fz - j;
    const k = j * F_W + i;
    return ((fq[k] * (1 - tx) + fq[k + 1] * tx) * (1 - tz) + (fq[k + F_W] * (1 - tx) + fq[k + F_W + 1] * tx) * tz) * F_QUANT;
  }

  /* Height used for the world outside the tank: tank grid inside, far grid outside. */
  worldHeightAt(x, z) {
    if (x >= X0 && x <= X1 && z >= Z0 && z <= Z1) return this.heightAt(x, z);
    return this.farHeightAt(x, z);
  }

  /* Extreme height inside a disc, sampled on a lattice of the given spacing. */
  extremeInDisc(x, z, r, wantMax, step) {
    const s = step || 24;
    let best = wantMax ? -Infinity : Infinity;
    const n = Math.max(1, Math.ceil(r / s));
    for (let j = -n; j <= n; j++) {
      for (let i = -n; i <= n; i++) {
        if (i * i + j * j > n * n) continue;
        const px = Math.min(X1, Math.max(X0, x + i * s));
        const pz = Math.min(Z1, Math.max(Z0, z + j * s));
        const h = this.heightAt(px, pz);
        if (wantMax ? h > best : h < best) best = h;
      }
    }
    return best;
  }

  /* Surface normal (unit, y up) by central differences. */
  normalAt(x, z, e) {
    const d = e || H_STEP;
    const gx = (this.heightAt(x + d, z) - this.heightAt(x - d, z)) / (2 * d);
    const gz = (this.heightAt(x, z + d) - this.heightAt(x, z - d)) / (2 * d);
    const l = Math.sqrt(gx * gx + 1 + gz * gz);
    return [-gx / l, 1 / l, -gz / l];
  }
}
