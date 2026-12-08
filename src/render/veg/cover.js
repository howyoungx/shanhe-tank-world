// Undergrowth inside the tank: grass tufts, shrubs and boulders, instanced per terrain chunk
// around the camera. Each kind shrinks away at the end of its range, so the far ground is the
// terrain's own texture. Nothing here casts a shadow.

import * as THREE from 'three';
import { X0, Z0, SIM_W, SIM_CELL } from '../../core/config.js';
import { U, lightUniforms } from '../uniforms.js';
import { LIGHT } from '../glsl.js';
import { bake, style, rng } from './foliage.js';

// Spacing (m) and range (m) per kind for each tier. A spacing of 0 turns the kind off.
const TIERS = {
  low: { grass: 0, shrub: 18, rock: 0, grassRange: 0, shrubRange: 220, rockRange: 0 },
  medium: { grass: 4.2, shrub: 11, rock: 15, grassRange: 90, shrubRange: 340, rockRange: 450 },
  high: { grass: 2.6, shrub: 8, rock: 12, grassRange: 130, shrubRange: 420, rockRange: 600 },
};
const KINDS = ['grass', 'shrub', 'rock'];

const VERT = `
attribute vec4 aPos;
attribute vec4 aVar;
uniform float uRange;
uniform vec2 uWind;
uniform vec4 uTankRect;
uniform float uSnowLine;
uniform float uSnowAmt;
uniform sampler2D uSimB;
varying vec3 vWorld;
varying vec3 vN;
varying vec2 vUv;
varying vec4 vVar;
varying float vLit;
varying float vSnow;
varying float vH;
${LIGHT}
void main() {
  float dist = length(cameraPosition - aPos.xyz);
  float fade = 1.0 - smoothstep(uRange * 0.7, uRange, dist);
  float c = cos(aVar.x);
  float s = sin(aVar.x);
  vec3 lp = position * aPos.w * fade;
  // Grass and shrubs lean with the wind; a boulder does not.
  float soft = 1.0 - step(1.5, aVar.y);
  float sway = sin(uTime * 1.9 + aPos.x * 0.05 + aPos.z * 0.07 + aVar.w * 6.2832) * 0.5 + 0.5;
  lp.xz += uWind * (0.012 + 0.024 * sway) * position.y * position.y * aPos.w * fade * soft;
  vec3 w = aPos.xyz + vec3(lp.x * c - lp.z * s, lp.y, lp.x * s + lp.z * c);
  vWorld = w;
  vN = normalize(vec3(normal.x * c - normal.z * s, normal.y, normal.x * s + normal.z * c));
  vUv = uv;
  vVar = aVar;
  vH = position.y;
  vec2 suv = (aPos.xz - uTankRect.xy) * uTankRect.zw;
  vLit = terrainShadow(aPos.xyz + vec3(0.0, 1.5, 0.0), suv) * cloudShadow(aPos.xyz);
  vec4 sb = texture2D(uSimB, suv);
  vSnow = max(uSnowAmt * smoothstep(uSnowLine - 250.0, uSnowLine + 250.0, aPos.y), smoothstep(0.1, 0.7, sb.r));
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
}
`;

const CARD_FRAG = `
varying vec3 vWorld;
varying vec3 vN;
varying vec2 vUv;
varying vec4 vVar;
varying float vLit;
varying float vSnow;
varying float vH;
uniform float uAutumn;
uniform sampler2D uCard;
${LIGHT}
void main() {
  vec4 t = texture2D(uCard, vUv);
  float px = length(cameraPosition - vWorld) * uPixelAngle;
  float cut = 0.42 / (1.0 + 0.6 * smoothstep(0.02, 0.3, px));
  float fw = clamp(fwidth(t.a), 0.0, 0.22) * 1.3;
  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  if (t.a < cut - fw + 2.0 * fw * ign) discard;
  float autumn = clamp(uAutumn, 0.0, 1.0);
  float winter = clamp(uAutumn - 1.0, 0.0, 1.0);
  float shrub = step(0.5, vVar.y);
  // Grass takes the meadow's own colour, lighter at the tips; a shrub is dark green that turns in autumn.
  vec3 grass = mix(vec3(0.085, 0.115, 0.045), vec3(0.27, 0.215, 0.10), autumn) * mix(0.7, 1.3, vH) * (0.8 + 0.4 * vVar.z);
  grass = mix(grass, vec3(0.19, 0.165, 0.11) * mix(0.7, 1.2, vH), winter);
  // Most shrubs stay green; a share of them turn with the season.
  vec3 bush = mix(vec3(0.05, 0.078, 0.034), mix(vec3(0.2, 0.15, 0.04), vec3(0.22, 0.09, 0.03), vVar.w), autumn * (0.12 + 0.6 * vVar.z)) * (0.7 + 0.6 * t.r);
  bush = mix(bush, vec3(0.09, 0.075, 0.06), winter);
  vec3 alb = mix(grass, bush, shrub) * (0.78 + 0.44 * t.g);
  alb = mix(alb, vec3(0.86, 0.88, 0.92), vSnow * 0.6 * (0.3 + 0.7 * vH) * (1.0 - 0.7 * winter * shrub));
  vec3 N = normalize(vN);
  float ndl = clamp(dot(N, uSunDir) * 0.5 + 0.5, 0.0, 1.0);
  float cs = csmShadowSoft(vWorld, N, 0.35);
  // Darker at the root, where the neighbours shade it.
  float ao = mix(0.5, 1.0, vH);
  vec3 col = alb * (uSunColor * vLit * ndl * cs + ambientLight(N) * ao * 1.2 + uMoonColor * ndl);
  col = aerial(col, vWorld);
  gl_FragColor = vec4(col * uExposure, 1.0);
}
`;

const ROCK_FRAG = `
varying vec3 vWorld;
varying vec3 vN;
varying float vLit;
varying float vSnow;
uniform sampler2D uNoiseTex;
${LIGHT}
void main() {
  vec3 N = normalize(vN);
  float n = texture2D(uNoiseTex, vWorld.xz / 3.1 + vWorld.y * 0.37).r;
  float n2 = texture2D(uNoiseTex, vWorld.xz / 0.9 + vWorld.y * 0.61).g;
  vec3 alb = mix(vec3(0.165, 0.158, 0.148), vec3(0.285, 0.272, 0.252), n) * (0.85 + 0.3 * n2);
  alb = mix(alb, vec3(0.86, 0.88, 0.92), vSnow * smoothstep(0.3, 0.7, N.y) * 0.85);
  float cs = csmShadow(vWorld, N);
  vec3 col = alb * (uSunColor * vLit * max(dot(N, uSunDir), 0.0) * cs + ambientLight(N) + uMoonColor * max(dot(N, uMoonDir), 0.0));
  col = aerial(col, vWorld);
  gl_FragColor = vec4(col * uExposure, 1.0);
}
`;

/* A tuft of grass: blades fanning up from the bottom centre of the card. */
function grassCard(size = 128) {
  return bake(size, (ctx, mask, S) => {
    const rnd = rng(5521);
    if (!mask) {
      ctx.fillStyle = 'rgb(140,140,140)';
      ctx.fillRect(0, 0, S, S);
    }
    ctx.lineCap = 'round';
    const blades = [];
    for (let i = 0; i < 46; i++) {
      const x0 = 0.5 + (rnd() - 0.5) * 0.34;
      const lean = (rnd() - 0.5) * 1.0;
      const h = 0.45 + 0.52 * rnd();
      blades.push([x0, lean, h, 1.6 + 2.6 * rnd(), 0.45 + 0.55 * rnd(), rnd()]);
    }
    blades.sort((a, b) => a[2] - b[2]);
    for (const [x0, lean, h, w, br, g] of blades) {
      ctx.strokeStyle = style(mask, br, g);
      ctx.lineWidth = w;
      ctx.beginPath();
      ctx.moveTo(x0 * S, S);
      ctx.quadraticCurveTo((x0 + lean * 0.25) * S, (1 - h * 0.6) * S, (x0 + lean * h) * S, (1 - h) * S);
      ctx.stroke();
    }
  });
}

/* A shrub: a low mound of small leaf clusters on a few stems, wider than it is tall. */
function shrubCard(size = 128) {
  return bake(size, (ctx, mask, S) => {
    const rnd = rng(7741);
    if (!mask) {
      ctx.fillStyle = 'rgb(150,150,150)';
      ctx.fillRect(0, 0, S, S);
    }
    const blobs = [];
    for (let i = 0; i < 11; i++) blobs.push([0.15 + 0.7 * rnd(), 0.16 + 0.58 * rnd(), 0.085 + 0.075 * rnd()]);
    ctx.fillStyle = mask ? 'rgba(255,255,255,0.45)' : 'rgb(58,66,58)';
    for (const [x, y, r] of blobs) {
      ctx.beginPath();
      ctx.arc(x * S, y * S, r * S, 0, 6.2832);
      ctx.fill();
    }
    ctx.lineCap = 'round';
    for (let i = 0; i < 7; i++) {
      const x = 0.5 + (rnd() - 0.5) * 0.6;
      ctx.strokeStyle = style(mask, 0.2, 0.5);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0.5 * S, S);
      ctx.lineTo(x * S, (0.3 + 0.35 * rnd()) * S);
      ctx.stroke();
    }
    for (let i = 0; i < 280; i++) {
      const b = blobs[Math.floor(rnd() * blobs.length)];
      const a = rnd() * 6.2832;
      const r = Math.sqrt(rnd()) * b[2];
      const sz = 0.7 + 0.5 * rnd();
      ctx.save();
      ctx.translate((b[0] + Math.cos(a) * r) * S, (b[1] + Math.sin(a) * r) * S);
      ctx.rotate(rnd() * 3.1416);
      ctx.fillStyle = style(mask, 0.5 + 0.5 * rnd(), rnd());
      ctx.beginPath();
      ctx.ellipse(0, 0, 6.5 * sz, 3.2 * sz, 0, 0, 6.2832);
      ctx.fill();
      ctx.restore();
    }
  });
}
/* Crossed cards: [angle, y0, y1, half width]. The canvas bottom (v = 1) is the root. */
function cards(list) {
  const pos = [];
  const nor = [];
  const uv = [];
  const idx = [];
  for (const [a, y0, y1, hw] of list) {
    const cx = Math.cos(a);
    const sz = Math.sin(a);
    const b = pos.length / 3;
    // A card's normal leans up, so a tuft is lit like the ground it stands on.
    for (const [u, y] of [[0, y0], [1, y0], [1, y1], [0, y1]]) {
      const s = (u * 2 - 1) * hw;
      pos.push(-sz * s, y, cx * s);
      nor.push(cx * 0.25, 0.95, sz * 0.25);
      uv.push(u, y === y1 ? 0 : 1);
    }
    idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
  }
  return { pos: new Float32Array(pos), nor: new Float32Array(nor), uv: new Float32Array(uv), idx: new Uint16Array(idx) };
}

/* A boulder: an icosahedron with every vertex pushed in or out, flattened and half sunk. */
function rockBase() {
  const t = (1 + Math.sqrt(5)) / 2;
  const v = [[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]];
  const f = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
  const rnd = rng(3301);
  const p = v.map((q) => {
    const k = (0.78 + 0.36 * rnd()) / Math.hypot(q[0], q[1], q[2]);
    return [q[0] * k, Math.max(-0.35, q[1] * k * 0.72) + 0.25, q[2] * k];
  });
  const n = p.map(() => [0, 0, 0]);
  for (const [a, b, c] of f) {
    const e1 = [p[b][0] - p[a][0], p[b][1] - p[a][1], p[b][2] - p[a][2]];
    const e2 = [p[c][0] - p[a][0], p[c][1] - p[a][1], p[c][2] - p[a][2]];
    const nn = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
    // Outward, whatever the winding.
    const m = [(p[a][0] + p[b][0] + p[c][0]) / 3, (p[a][1] + p[b][1] + p[c][1]) / 3 - 0.25, (p[a][2] + p[b][2] + p[c][2]) / 3];
    const sgn = nn[0] * m[0] + nn[1] * m[1] + nn[2] * m[2] < 0 ? -1 : 1;
    for (const i of [a, b, c]) {
      n[i][0] += nn[0] * sgn;
      n[i][1] += nn[1] * sgn;
      n[i][2] += nn[2] * sgn;
    }
  }
  const nor = [];
  for (const q of n) {
    const l = Math.hypot(q[0], q[1], q[2]) || 1;
    nor.push(q[0] / l, q[1] / l, q[2] / l);
  }
  const pos = [];
  for (const q of p) pos.push(q[0], q[1], q[2]);
  return { pos: new Float32Array(pos), nor: new Float32Array(nor), uv: new Float32Array(p.length * 2), idx: new Uint16Array(f.flat()) };
}

function hash(i, j, k) {
  let h = (Math.imul(i, 374761393) + Math.imul(j, 668265793) + Math.imul(k, 1442695041)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

export class Cover {
  constructor(world, terrain, quality) {
    this.group = new THREE.Group();
    this.group.visible = false;
    this.world = world;
    this.terrain = terrain;
    const mk = (frag, extra) => new THREE.ShaderMaterial({
      vertexShader: VERT, fragmentShader: frag, side: THREE.DoubleSide,
      uniforms: Object.assign({
        uRange: { value: 100 }, uWind: U.uWind, uTankRect: U.uTankRect, uSnowLine: U.uSnowLine, uSnowAmt: U.uSnowAmt,
        uSimB: U.uSimB, uAutumn: U.uAutumn,
      }, extra, lightUniforms()),
    });
    this.tex = { grass: grassCard(128), shrub: shrubCard(128) };
    this.mats = {
      grass: mk(CARD_FRAG, { uCard: { value: this.tex.grass } }),
      shrub: mk(CARD_FRAG, { uCard: { value: this.tex.shrub } }),
      rock: mk(ROCK_FRAG, { uNoiseTex: U.uNoiseTex }),
    };
    const D = Math.PI / 3;
    this.base = {
      grass: cards([[0, 0, 1, 0.5], [D, 0, 1, 0.5], [2 * D, 0, 1, 0.5]]),
      shrub: cards([[0, 0, 1, 0.75], [D, 0, 1, 0.75], [2 * D, 0, 1, 0.75], [D / 2, 0.2, 1.1, 0.55], [1.5 * D, 0.2, 1.1, 0.55], [2.5 * D, 0.2, 1.1, 0.55]]),
      rock: rockBase(),
    };
    this.chunks = terrain.chunks.map((c) => ({ c, mesh: { grass: null, shrub: null, rock: null } }));
    this.setQuality(quality);
  }

  setQuality(q) {
    this.t = TIERS[q.id] || TIERS.medium;
    for (const k of KINDS) this.mats[k].uniforms.uRange.value = this.t[k + 'Range'];
    this._dispose();
  }

  _dispose() {
    for (const ch of this.chunks) {
      for (const k of KINDS) {
        const m = ch.mesh[k];
        if (!m) continue;
        this.group.remove(m);
        m.geometry.dispose();
        ch.mesh[k] = null;
      }
    }
  }

  _build(ch, kind) {
    const c = ch.c;
    const s = this.t[kind];
    const size = 64 * 6;
    const n = Math.floor(size / s);
    const x0 = X0 + c.cx * size;
    const z0 = Z0 + c.cz * size;
    const out = [];
    const acc = this.world.acc;
    const seed = kind === 'grass' ? 11 : kind === 'shrub' ? 23 : 37;
    for (let j = 0; j < n; j++) {
      for (let i = 0; i < n; i++) {
        const h1 = hash(c.cx * 131 + i, c.cz * 197 + j, seed);
        const h2 = hash(c.cx * 131 + i, c.cz * 197 + j, seed + 1);
        const h3 = hash(c.cx * 131 + i, c.cz * 197 + j, seed + 2);
        const h4 = hash(c.cx * 131 + i, c.cz * 197 + j, seed + 3);
        const x = x0 + (i + 0.15 + 0.7 * h1) * s;
        const z = z0 + (j + 0.15 + 0.7 * h2) * s;
        const m = this.terrain.materialAt(x, z);
        if (m.rock > 0.62) continue;
        const ci = Math.min(SIM_W - 1, Math.floor((x - X0) / SIM_CELL));
        const cj = Math.min(639, Math.floor((z - Z0) / SIM_CELL));
        if (acc[cj * SIM_W + ci] > 0.03e6) continue;
        const y = this.world.terrain.heightAt(x, z);
        if (kind === 'grass') {
          const open = m.meadow > 0.25 && m.forest < 0.55;
          if (!(open ? h3 < 0.3 + 0.6 * m.meadow : m.forest > 0.5 && h3 < 0.16)) continue;
          out.push(x, y - 0.06, z, open ? 0.45 + 0.6 * h4 : 0.6 + 0.6 * h4, h1 * 6.2832, 0, open ? h3 : 0.2, h4);
        } else if (kind === 'shrub') {
          // Thickets along the streams, undergrowth at the forest's edge, little in the open meadow.
          const near = acc[cj * SIM_W + Math.min(SIM_W - 1, ci + 2)] > 0.03e6 || acc[cj * SIM_W + Math.max(0, ci - 2)] > 0.03e6 || acc[Math.min(639, cj + 2) * SIM_W + ci] > 0.03e6 || acc[Math.max(0, cj - 2) * SIM_W + ci] > 0.03e6;
          const edge = m.forest > 0.12 && m.forest < 0.62;
          const p = near ? 0.45 : edge ? 0.45 : m.forest >= 0.62 ? 0.08 : m.meadow > 0.3 ? 0.02 : 0;
          if (h3 >= p) continue;
          out.push(x, y - 0.15, z, 1.5 + 2.2 * h4, h1 * 6.2832, 1, near ? 0.1 : h3, h4);
        } else {
          if (h3 > 0.14 + 0.5 * m.rock) continue;
          const sc = 0.45 + 2.4 * h4 * h4;
          out.push(x, y - 0.12 * sc, z, sc, h1 * 6.2832, 2, h3, h4);
        }
      }
    }
    if (!out.length) return;
    const b = this.base[kind];
    const cnt = out.length / 8;
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(b.pos, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(b.nor, 3));
    g.setAttribute('uv', new THREE.BufferAttribute(b.uv, 2));
    g.setIndex(new THREE.BufferAttribute(b.idx, 1));
    const pos = new Float32Array(cnt * 4);
    const v = new Float32Array(cnt * 4);
    for (let i = 0; i < cnt; i++) {
      pos.set(out.slice(i * 8, i * 8 + 4), i * 4);
      v.set(out.slice(i * 8 + 4, i * 8 + 8), i * 4);
    }
    g.setAttribute('aPos', new THREE.InstancedBufferAttribute(pos, 4));
    g.setAttribute('aVar', new THREE.InstancedBufferAttribute(v, 4));
    g.instanceCount = cnt;
    g.boundingSphere = new THREE.Sphere(c.center.clone(), c.radius + 12);
    const mesh = new THREE.Mesh(g, this.mats[kind]);
    mesh.matrixAutoUpdate = false;
    this.group.add(mesh);
    ch.mesh[kind] = mesh;
  }

  update(camera) {
    for (const ch of this.chunks) {
      const d = camera.position.distanceTo(ch.c.center) - ch.c.radius;
      for (const k of KINDS) {
        const r = this.t[k + 'Range'];
        if (r <= 0) continue;
        if (!ch.mesh[k] && d < r + 80) this._build(ch, k);
        else if (ch.mesh[k] && d > r + 900) {
          this.group.remove(ch.mesh[k]);
          ch.mesh[k].geometry.dispose();
          ch.mesh[k] = null;
        }
      }
    }
  }
}
