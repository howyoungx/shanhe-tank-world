// CPU-side terrain maps built once at start-up: surface normals, the
// vegetation / rock material map, and horizon angles for sun shadows.

import { H_W, H_H, H_STEP, H_QUANT, X0, Z0, SIM_W, SIM_CELL } from '../../core/config.js';

function hash2(i, j, seed) {
  let h = (Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(seed, 1442695041)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

export function vnoise(x, y, seed) {
  const i = Math.floor(x);
  const j = Math.floor(y);
  let fx = x - i;
  let fy = y - j;
  fx = fx * fx * (3 - 2 * fx);
  fy = fy * fy * (3 - 2 * fy);
  const a = hash2(i, j, seed);
  const b = hash2(i + 1, j, seed);
  const c = hash2(i, j + 1, seed);
  const d = hash2(i + 1, j + 1, seed);
  return (a + (b - a) * fx) * (1 - fy) + (c + (d - c) * fx) * fy;
}

export function fbm(x, y, seed, oct) {
  let a = 0.5;
  let s = 0;
  for (let o = 0; o < oct; o++) {
    s += a * vnoise(x, y, seed + o * 17);
    x = x * 2.03 + 11.7;
    y = y * 2.03 - 5.3;
    a *= 0.5;
  }
  return s;
}

function sstep(a, b, x) {
  let t = (x - a) / (b - a);
  if (t < 0) t = 0;
  else if (t > 1) t = 1;
  return t * t * (3 - 2 * t);
}

/* RGBA8 normals (world space) + cavity in alpha. div = 1: full 6 m grid. */
export function buildNormalMap(heightQ, div) {
  const w = (H_W - 1) / div + 1;
  const h = (H_H - 1) / div + 1;
  const data = new Uint8Array(w * h * 4);
  const hs = new Float32Array(w * h);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) hs[j * w + i] = heightQ[j * div * H_W + i * div] * H_QUANT;
  const e = 2 * div;
  for (let j = 0; j < h; j++) {
    for (let i = 0; i < w; i++) {
      const k = j * w + i;
      const il = i >= e ? k - e : k;
      const ir = i < w - e ? k + e : k;
      const ju = j >= e ? k - e * w : k;
      const jd = j < h - e ? k + e * w : k;
      const gx = (hs[ir] - hs[il]) / ((ir - il) * H_STEP);
      const gz = (hs[jd] - hs[ju]) / (((jd - ju) / w) * H_STEP);
      const l = Math.sqrt(gx * gx + 1 + gz * gz);
      const o = k * 4;
      data[o] = (-gx / l) * 127.5 + 127.5;
      data[o + 1] = (1 / l) * 127.5 + 127.5;
      data[o + 2] = (-gz / l) * 127.5 + 127.5;
      const cav = (hs[il] + hs[ir] + hs[ju] + hs[jd]) * 0.25 - hs[k];
      let ao = 1 - cav * 0.045;
      if (ao < 0.55) ao = 0.55;
      else if (ao > 1.12) ao = 1.12;
      data[o + 3] = ao * 127.5;
    }
  }
  return { data, width: w, height: h };
}

/* Horizon elevation (sin of the angle) for eight azimuths, as one byte each:
   value = (sin + 0.25) / 1.25. nodes: w x h samples spaced step metres. */
export function buildHorizonMaps(nodes, w, h, step) {
  const out = [];
  const dirs = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
  const stack = new Int32Array(Math.max(w, h) + 4);
  const tStack = new Int32Array(Math.max(w, h) + 4);
  for (let d = 0; d < 8; d++) {
    const dx = dirs[d][0];
    const dz = dirs[d][1];
    const dist = dx !== 0 && dz !== 0 ? step * Math.SQRT2 : step;
    const res = new Uint8Array(w * h);
    const starts = [];
    if (dx !== 0 && dz === 0) {
      for (let j = 0; j < h; j++) starts.push(dx > 0 ? [w - 1, j] : [0, j]);
    } else if (dx === 0) {
      for (let i = 0; i < w; i++) starts.push(dz > 0 ? [i, h - 1] : [i, 0]);
    } else {
      for (let j = 0; j < h; j++) starts.push(dx > 0 ? [w - 1, j] : [0, j]);
      for (let i = 0; i < w; i++) starts.push(dz > 0 ? [i, h - 1] : [i, 0]);
    }
    for (const s of starts) {
      let n = 0;
      let i = s[0];
      let j = s[1];
      let t = 0;
      while (i >= 0 && i < w && j >= 0 && j < h) {
        const k = j * w + i;
        const y = nodes[k];
        while (n >= 2) {
          const a = stack[n - 2];
          const b = stack[n - 1];
          const sb = (nodes[b] - y) / ((t - tStack[n - 1]) * dist);
          const sa = (nodes[a] - y) / ((t - tStack[n - 2]) * dist);
          if (sa >= sb) n--;
          else break;
        }
        let m = -1;
        if (n >= 1) m = (nodes[stack[n - 1]] - y) / ((t - tStack[n - 1]) * dist);
        const sn = m / Math.sqrt(1 + m * m);
        let v = Math.round(((sn + 0.25) / 1.25) * 255);
        if (v < 0) v = 0;
        else if (v > 255) v = 255;
        res[k] = v;
        stack[n] = k;
        tStack[n] = t;
        n++;
        i -= dx;
        j -= dz;
        t++;
      }
    }
    out.push(res);
  }
  return out;
}

/* Height nodes of the tank at 12 m spacing (every second node of the 6 m grid). */
export function tankNodes12(heightQ) {
  const w = (H_W - 1) / 2 + 1;
  const h = (H_H - 1) / 2 + 1;
  const nodes = new Float32Array(w * h);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) nodes[j * w + i] = heightQ[j * 2 * H_W + i * 2] * H_QUANT;
  return { nodes, w, h };
}

/* Material map at 12 m: R forest, G meadow, B bare rock, A waterfall
   proximity. fallIdx holds (fall index + 1) for the nearest waterfall path. */
export function buildMaterialMap(heightQ, acc, falls) {
  const w = (H_W - 1) / 2 + 1;
  const h = (H_H - 1) / 2 + 1;
  const data = new Uint8Array(w * h * 4);
  const fallIdx = new Uint8Array(w * h);
  const hs = new Float32Array(w * h);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) hs[j * w + i] = heightQ[j * 2 * H_W + i * 2] * H_QUANT;
  const step = H_STEP * 2;
  for (let j = 0; j < h; j++) {
    for (let i = 0; i < w; i++) {
      const k = j * w + i;
      const il = i > 0 ? k - 1 : k;
      const ir = i < w - 1 ? k + 1 : k;
      const ju = j > 0 ? k - w : k;
      const jd = j < h - 1 ? k + w : k;
      const gx = (hs[ir] - hs[il]) / ((ir - il) * step);
      const gz = (hs[jd] - hs[ju]) / (((jd - ju) / w) * step);
      const S = Math.sqrt(gx * gx + gz * gz);
      const inv = 1 / Math.sqrt(S * S + 1);
      const north = (gz * inv);
      const conv = hs[k] - (hs[il] + hs[ir] + hs[ju] + hs[jd]) * 0.25;
      const x = X0 + i * step;
      const z = Z0 + j * step;
      const y = hs[k];
      const n1 = fbm(x / 420, z / 420, 3, 4);
      const n2 = fbm(x / 95, z / 95, 9, 3);
      const n3 = fbm(x / 260 + 7.3, z / 260 - 2.1, 21, 3);
      const n4 = fbm(x / 520, z / 520, 33, 3);

      const flat = 1 - sstep(0.012, 0.04, S);
      const low = 1 - sstep(1235, 1290, y);
      let meadow = flat * low * (0.3 + 0.7 * sstep(0.42, 0.6, n3));
      const flat2 = 1 - sstep(0.03, 0.085, S);
      meadow = Math.max(meadow, 0.75 * flat2 * sstep(0.58, 0.72, n4) * (1 - sstep(2500, 2700, y)));

      const slopeF = 1 - sstep(0.5, 0.8, S);
      const elevF = 1 - sstep(2350, 2650, y);
      const moist = 0.6 + 0.22 * north + 0.5 * (n1 - 0.5) + 0.2 * (n2 - 0.5);
      let forest = slopeF * elevF * Math.min(1, Math.max(0, moist));
      forest *= 1 - meadow;

      const steep = sstep(0.55, 0.85, S);
      const dome = sstep(1950, 2250, y) * sstep(0.5, 2.2, conv);
      const alpine = sstep(2450, 2700, y);
      const rock = Math.max(steep, 0.85 * dome, 0.6 * alpine * (1 - flat2));
      const o = k * 4;
      data[o] = Math.round(forest * 255);
      data[o + 1] = Math.round(meadow * 255);
      data[o + 2] = Math.round(rock * 255);
    }
  }

  /* Waterfall proximity: distance to the fall path in plan view. */
  const reach = 70;
  falls.forEach((f, fi) => {
    const path = f.path;
    for (let s = 0; s < path.length - 1; s++) {
      const ax = path[s][0];
      const az = path[s][2];
      const bx = path[s + 1][0];
      const bz = path[s + 1][2];
      const i0 = Math.max(0, Math.floor((Math.min(ax, bx) - reach - X0) / step));
      const i1 = Math.min(w - 1, Math.ceil((Math.max(ax, bx) + reach - X0) / step));
      const j0 = Math.max(0, Math.floor((Math.min(az, bz) - reach - Z0) / step));
      const j1 = Math.min(h - 1, Math.ceil((Math.max(az, bz) + reach - Z0) / step));
      const dx = bx - ax;
      const dz = bz - az;
      const l2 = dx * dx + dz * dz || 1;
      for (let j = j0; j <= j1; j++) {
        for (let i = i0; i <= i1; i++) {
          const x = X0 + i * step;
          const z = Z0 + j * step;
          let t = ((x - ax) * dx + (z - az) * dz) / l2;
          t = t < 0 ? 0 : t > 1 ? 1 : t;
          const d = Math.hypot(x - (ax + dx * t), z - (az + dz * t));
          if (d >= reach) continue;
          const k = j * w + i;
          const p = 1 - d / reach;
          if (p * 255 > data[k * 4 + 3]) {
            data[k * 4 + 3] = Math.round(p * 255);
            fallIdx[k] = fi + 1;
          }
        }
      }
    }
  });
  void SIM_W;
  void SIM_CELL;
  return { data, fallIdx, width: w, height: h };
}

/* Tiling RGBA noise texture (256 x 256), four independent value-noise fields. */
export function buildNoiseTexture(size) {
  const n = size || 256;
  const data = new Uint8Array(n * n * 4);
  const period = 32;
  const lattice = (seed) => {
    const g = new Float32Array(period * period);
    for (let j = 0; j < period; j++) for (let i = 0; i < period; i++) g[j * period + i] = hash2(i, j, seed);
    return g;
  };
  const grids = [lattice(101), lattice(202), lattice(303), lattice(404)];
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      for (let c = 0; c < 4; c++) {
        const g = grids[c];
        const x = (i / n) * period;
        const y = (j / n) * period;
        const i0 = Math.floor(x);
        const j0 = Math.floor(y);
        let fx = x - i0;
        let fy = y - j0;
        fx = fx * fx * (3 - 2 * fx);
        fy = fy * fy * (3 - 2 * fy);
        const i1 = (i0 + 1) % period;
        const j1 = (j0 + 1) % period;
        const a = g[j0 * period + i0];
        const b = g[j0 * period + i1];
        const cc = g[j1 * period + i0];
        const d = g[j1 * period + i1];
        data[(j * n + i) * 4 + c] = Math.round(((a + (b - a) * fx) * (1 - fy) + (cc + (d - cc) * fx) * fy) * 255);
      }
    }
  }
  return { data, width: n, height: n };
}
