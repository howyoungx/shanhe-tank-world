// Foliage cards: two small textures drawn once on a canvas at start-up. Each
// carries a grey level in R (how bright the needles or leaves are), a
// per-element random in G (so snow and colour break up leaf by leaf) and
// coverage in A. The top-left corner is a patch of bark for trunks and limbs.

import * as THREE from 'three';

export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/* draw(ctx, mask, size) runs twice with the same strokes: once in colour, once
   as a white-on-clear coverage mask. Colour and coverage are then merged, so
   filtering never bleeds black into the cut-out edge. */
export function bake(size, draw) {
  const cc = document.createElement('canvas');
  const cm = document.createElement('canvas');
  cc.width = cm.width = size;
  cc.height = cm.height = size;
  const col = cc.getContext('2d');
  const msk = cm.getContext('2d');
  draw(col, false, size);
  draw(msk, true, size);
  const dc = col.getImageData(0, 0, size, size).data;
  const dm = msk.getImageData(0, 0, size, size).data;
  const data = new Uint8Array(size * size * 4);
  for (let i = 0; i < size * size; i++) {
    data[i * 4] = dc[i * 4];
    data[i * 4 + 1] = dc[i * 4 + 1];
    data[i * 4 + 2] = dc[i * 4 + 2];
    data[i * 4 + 3] = dm[i * 4 + 3];
  }
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat, THREE.UnsignedByteType);
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = true;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}

export const style = (mask, r, g) => (mask ? '#fff' : 'rgb(' + Math.round(r * 255) + ',' + Math.round(g * 255) + ',' + Math.round(r * 255) + ')');

function corner(ctx, mask, S) {
  ctx.fillStyle = style(mask, 0.3, 0.5);
  ctx.fillRect(0, 0, S * 0.03, S * 0.03);
}

/* A bough of needles: the base at the top centre, the tip at the bottom centre. */
export function coniferCard(size = 256) {
  return bake(size, (ctx, mask, S) => {
    const rnd = rng(9137);
    if (!mask) {
      ctx.fillStyle = 'rgb(120,128,120)';
      ctx.fillRect(0, 0, S, S);
    }
    corner(ctx, mask, S);
    ctx.lineCap = 'round';
    const X = (u) => u * S;
    const Y = (v) => v * S;
    const twigs = [];
    const left = [];
    const right = [];
    const n = 13;
    for (let k = 0; k < n; k++) {
      const s = 0.08 + 0.86 * Math.pow(k / (n - 1), 0.9);
      const side = k % 2 ? 1 : -1;
      const len = (0.42 * Math.pow(1 - s, 0.7) + 0.05) * (0.85 + 0.3 * rnd());
      const ang = (0.62 + 0.2 * rnd()) * side;
      const x1 = 0.5 + Math.sin(ang) * len;
      const y1 = s + Math.cos(ang) * len;
      twigs.push([0.5, s, x1, y1, 1]);
      (side < 0 ? left : right).push([x1, y1]);
      const m = 2 + Math.floor(rnd() * 3);
      for (let j = 0; j < m; j++) {
        const t = 0.25 + (0.6 * (j + rnd() * 0.6)) / m;
        const sx = 0.5 + (x1 - 0.5) * t;
        const sy = s + (y1 - s) * t;
        const a2 = ang + (j % 2 ? 1 : -1) * (0.45 + 0.3 * rnd());
        const l2 = len * (0.35 + 0.3 * rnd()) * (1 - 0.5 * t);
        twigs.push([sx, sy, sx + Math.sin(a2) * l2, sy + Math.cos(a2) * l2, 0.8]);
      }
    }
    twigs.push([0.5, 0.06, 0.5, 0.98, 1]);
    /* A soft body, pulled in from the twig tips, so the bough is not see-through between the needles. */
    const inset = (p, s) => [0.5 + (p[0] - 0.5) * 0.7, s + (p[1] - s) * 0.7];
    ctx.beginPath();
    ctx.moveTo(X(0.5), Y(0.07));
    left.forEach((p, i) => { const q = inset(p, 0.08 + (0.86 * i) / left.length); ctx.lineTo(X(q[0]), Y(q[1])); });
    ctx.lineTo(X(0.5), Y(0.96));
    for (let i = right.length - 1; i >= 0; i--) { const q = inset(right[i], 0.08 + (0.86 * i) / right.length); ctx.lineTo(X(q[0]), Y(q[1])); }
    ctx.closePath();
    ctx.fillStyle = mask ? 'rgba(255,255,255,0.66)' : 'rgb(64,84,64)';
    ctx.fill();
    for (const [x0, y0, x1, y1, w] of twigs) {
      ctx.strokeStyle = style(mask, 0.2, 0.5);
      ctx.lineWidth = Math.max(1, 2.4 * w);
      ctx.beginPath();
      ctx.moveTo(X(x0), Y(y0));
      ctx.lineTo(X(x1), Y(y1));
      ctx.stroke();
    }
    for (const [x0, y0, x1, y1, w] of twigs) {
      const dx = x1 - x0;
      const dy = y1 - y0;
      const len = Math.hypot(dx, dy);
      const steps = Math.max(2, Math.floor((len * S) / 2.3));
      const ux = dx / len;
      const uy = dy / len;
      for (let i = 0; i < steps; i++) {
        const t = (i + rnd()) / steps;
        const px = x0 + dx * t;
        const py = y0 + dy * t;
        for (const sd of [-1, 1]) {
          const a = (0.55 + 0.5 * rnd()) * sd;
          const nl = (0.028 + 0.02 * rnd()) * (0.7 + 0.3 * w);
          const nx = ux * Math.cos(a) - uy * Math.sin(a);
          const ny = ux * Math.sin(a) + uy * Math.cos(a);
          ctx.strokeStyle = style(mask, 0.45 + 0.55 * rnd(), rnd());
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.moveTo(X(px), Y(py));
          ctx.lineTo(X(px + nx * nl), Y(py + ny * nl));
          ctx.stroke();
        }
      }
    }
  });
}

/* A cluster of leaves on a few twigs, roughly round, ragged at the edge. */
export function leafCard(size = 256) {
  return bake(size, (ctx, mask, S) => {
    const rnd = rng(4421);
    if (!mask) {
      ctx.fillStyle = 'rgb(150,150,150)';
      ctx.fillRect(0, 0, S, S);
    }
    corner(ctx, mask, S);
    const blobs = [[0.52, 0.52, 0.25]];
    for (let i = 0; i < 7; i++) {
      const a = rnd() * 6.2832;
      const r = 0.1 + 0.15 * rnd();
      blobs.push([0.52 + Math.cos(a) * r, 0.52 + Math.sin(a) * r, 0.16 + 0.07 * rnd()]);
    }
    ctx.fillStyle = mask ? 'rgba(255,255,255,0.5)' : 'rgb(62,70,62)';
    for (const [x, y, r] of blobs) {
      ctx.beginPath();
      ctx.arc(x * S, y * S, r * S * 0.72, 0, 6.2832);
      ctx.fill();
    }
    ctx.lineCap = 'round';
    for (let i = 0; i < 6; i++) {
      const a = rnd() * 6.2832;
      const l = 0.2 + 0.18 * rnd();
      ctx.strokeStyle = style(mask, 0.2, 0.5);
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(0.52 * S, 0.52 * S);
      ctx.lineTo((0.52 + Math.cos(a) * l) * S, (0.52 + Math.sin(a) * l) * S);
      ctx.stroke();
    }
    const leaves = [];
    for (let i = 0; i < 320; i++) {
      const b = blobs[Math.floor(rnd() * blobs.length)];
      const a = rnd() * 6.2832;
      const r = Math.sqrt(rnd()) * b[2];
      leaves.push([b[0] + Math.cos(a) * r, b[1] + Math.sin(a) * r, rnd() * 3.1416, 0.7 + 0.5 * rnd(), 0.5 + 0.5 * rnd(), rnd()]);
    }
    for (const [x, y, rot, sz, br, g] of leaves) {
      ctx.save();
      ctx.translate(x * S, y * S);
      ctx.rotate(rot);
      ctx.fillStyle = style(mask, br, g);
      ctx.beginPath();
      ctx.ellipse(0, 0, 8.5 * sz, 4.2 * sz, 0, 0, 6.2832);
      ctx.fill();
      ctx.restore();
    }
  });
}
