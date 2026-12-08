// A small tileable 3D value-noise texture (three octaves, one byte per
// voxel) for the volumetric cloud lobes. Built once on the CPU: 48^3 voxels.

import * as THREE from 'three';

function lattice(m, seed) {
  const a = new Float32Array(m * m * m);
  let s = seed >>> 0;
  for (let i = 0; i < a.length; i++) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    a[i] = s / 4294967296;
  }
  return a;
}

export function buildNoise3D(n = 48) {
  const octs = [
    { m: 6, L: lattice(6, 12345), w: 0.5 },
    { m: 12, L: lattice(12, 67890), w: 0.3 },
    { m: 24, L: lattice(24, 24680), w: 0.2 },
  ];
  const data = new Uint8Array(n * n * n);
  for (let k = 0; k < n; k++) {
    for (let j = 0; j < n; j++) {
      for (let i = 0; i < n; i++) {
        let val = 0;
        for (const o of octs) {
          const m = o.m;
          const x = (i / n) * m;
          const y = (j / n) * m;
          const z = (k / n) * m;
          const xi = Math.floor(x);
          const yi = Math.floor(y);
          const zi = Math.floor(z);
          const fx = x - xi;
          const fy = y - yi;
          const fz = z - zi;
          const sx = fx * fx * (3 - 2 * fx);
          const sy = fy * fy * (3 - 2 * fy);
          const sz = fz * fz * (3 - 2 * fz);
          const x0 = xi % m;
          const x1 = (x0 + 1) % m;
          const y0 = yi % m;
          const y1 = (y0 + 1) % m;
          const z0 = zi % m;
          const z1 = (z0 + 1) % m;
          const L = o.L;
          const g = (a, b, c) => L[(c * m + b) * m + a];
          const a0 = g(x0, y0, z0) + (g(x1, y0, z0) - g(x0, y0, z0)) * sx;
          const a1 = g(x0, y1, z0) + (g(x1, y1, z0) - g(x0, y1, z0)) * sx;
          const b0 = g(x0, y0, z1) + (g(x1, y0, z1) - g(x0, y0, z1)) * sx;
          const b1 = g(x0, y1, z1) + (g(x1, y1, z1) - g(x0, y1, z1)) * sx;
          const c0 = a0 + (a1 - a0) * sy;
          const c1 = b0 + (b1 - b0) * sy;
          val += (c0 + (c1 - c0) * sz) * o.w;
        }
        data[(k * n + j) * n + i] = Math.max(0, Math.min(255, Math.round(val * 255)));
      }
    }
  }
  const tex = new THREE.Data3DTexture(data, n, n, n);
  tex.format = THREE.RedFormat;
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
