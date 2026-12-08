// Tileable 3D noise for the cloud volume, built once on the CPU (64^3 voxels,
// one byte per channel):
//   R  Perlin-Worley: the large billows
//   G  Worley fbm with medium cells
//   B  Worley fbm with small cells
//   A  Perlin fbm, for wisps

import * as THREE from 'three';

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// 1 at a feature point, falling to 0 a cell away.
function worley(n, cells, seed) {
  const rnd = rng(seed);
  const pts = new Float32Array(cells * cells * cells * 3);
  for (let i = 0; i < pts.length; i++) pts[i] = rnd();
  const out = new Float32Array(n * n * n);
  const k = cells / n;
  for (let z = 0; z < n; z++) {
    const pz = z * k;
    const cz = Math.floor(pz);
    for (let y = 0; y < n; y++) {
      const py = y * k;
      const cy = Math.floor(py);
      for (let x = 0; x < n; x++) {
        const px = x * k;
        const cx = Math.floor(px);
        let best = 9;
        for (let dz = -1; dz <= 1; dz++) {
          const zz = cz + dz;
          const wz = ((zz % cells) + cells) % cells;
          for (let dy = -1; dy <= 1; dy++) {
            const yy = cy + dy;
            const wy = ((yy % cells) + cells) % cells;
            for (let dx = -1; dx <= 1; dx++) {
              const xx = cx + dx;
              const wx = ((xx % cells) + cells) % cells;
              const o = ((wz * cells + wy) * cells + wx) * 3;
              const ex = xx + pts[o] - px;
              const ey = yy + pts[o + 1] - py;
              const ez = zz + pts[o + 2] - pz;
              const d = ex * ex + ey * ey + ez * ez;
              if (d < best) best = d;
            }
          }
        }
        out[(z * n + y) * n + x] = 1 - Math.min(1, Math.sqrt(best));
      }
    }
  }
  return out;
}

// Gradient noise in about -0.7..0.7, tileable with a period of 'cells'.
function perlin(n, cells, seed) {
  const rnd = rng(seed);
  const g = new Float32Array(cells * cells * cells * 3);
  for (let i = 0; i < cells * cells * cells; i++) {
    const u = rnd() * 2 - 1;
    const a = rnd() * 6.2831853;
    const s = Math.sqrt(1 - u * u);
    g[i * 3] = s * Math.cos(a);
    g[i * 3 + 1] = s * Math.sin(a);
    g[i * 3 + 2] = u;
  }
  const out = new Float32Array(n * n * n);
  const k = cells / n;
  for (let z = 0; z < n; z++) {
    const pz = z * k;
    const z0 = Math.floor(pz);
    const fz = pz - z0;
    const z1 = (z0 + 1) % cells;
    for (let y = 0; y < n; y++) {
      const py = y * k;
      const y0 = Math.floor(py);
      const fy = py - y0;
      const y1 = (y0 + 1) % cells;
      for (let x = 0; x < n; x++) {
        const px = x * k;
        const x0 = Math.floor(px);
        const fx = px - x0;
        const x1 = (x0 + 1) % cells;
        let v = 0;
        for (let c = 0; c < 8; c++) {
          const ox = c & 1;
          const oy = c & 2 ? 1 : 0;
          const oz = c & 4 ? 1 : 0;
          const o = (((z0 + oz) % cells) * cells + ((y0 + oy) % cells)) * cells + ((x0 + ox) % cells);
          const dot = g[o * 3] * (ox - fx) + g[o * 3 + 1] * (oy - fy) + g[o * 3 + 2] * (oz - fz);
          v += dot * (ox ? fx : 1 - fx) * (oy ? fy : 1 - fy) * (oz ? fz : 1 - fz);
        }
        out[(z * n + y) * n + x] = v;
      }
    }
  }
  return out;
}

export function buildCloudNoise(n = 64) {
  const w4 = worley(n, 4, 11);
  const w8 = worley(n, 8, 12);
  const w16 = worley(n, 16, 13);
  const w32 = worley(n, 32, 14);
  const p4 = perlin(n, 4, 21);
  const p8 = perlin(n, 8, 22);
  const p16 = perlin(n, 16, 23);
  const p32 = perlin(n, 32, 24);
  const N = n * n * n;
  const data = new Uint8Array(N * 4);
  const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
  for (let i = 0; i < N; i++) {
    const pf = clamp01(0.5 + 0.9 * (p4[i] * 0.55 + p8[i] * 0.3 + p16[i] * 0.15));
    const wl = w4[i] * 0.625 + w8[i] * 0.25 + w16[i] * 0.125;
    // Perlin-Worley: the Perlin pattern with the Worley cells stamped into it, so its lumps are round.
    data[i * 4] = clamp01((pf + 1 - wl) / (2 - wl)) * 255;
    data[i * 4 + 1] = (w8[i] * 0.625 + w16[i] * 0.25 + w32[i] * 0.125) * 255;
    data[i * 4 + 2] = (w16[i] * 0.625 + w32[i] * 0.375) * 255;
    data[i * 4 + 3] = clamp01(0.5 + 0.9 * (p8[i] * 0.5 + p16[i] * 0.3 + p32[i] * 0.2)) * 255;
  }
  const tex = new THREE.Data3DTexture(data, n, n, n);
  tex.format = THREE.RGBAFormat;
  tex.type = THREE.UnsignedByteType;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.wrapR = THREE.RepeatWrapping;
  tex.unpackAlignment = 1;
  tex.needsUpdate = true;
  return tex;
}
