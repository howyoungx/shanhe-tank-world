// Trees inside the tank: instanced conifers and broadleaf trees, generated
// per terrain chunk on demand from the same forest map the ground uses.

import * as THREE from 'three';
import { X0, Z0, SIM_W, SIM_CELL } from '../../core/config.js';
import { U, lightUniforms } from '../uniforms.js';
import { LIGHT } from '../glsl.js';

const VERT = `
attribute vec4 aPos;
attribute vec4 aVar;
attribute float aAo;
uniform float uRange;
uniform vec2 uWind;
uniform vec4 uTankRect;
uniform float uSnowLine;
uniform float uSnowAmt;
varying vec3 vWorld;
varying vec3 vN;
varying float vH;
varying vec4 vVar;
varying float vLit;
varying float vSnow;
varying float vAo;
${LIGHT}
void main() {
  float dist = length(cameraPosition - aPos.xyz);
  float fade = 1.0 - smoothstep(uRange * 0.82, uRange, dist);
  float c = cos(aVar.x);
  float s = sin(aVar.x);
  float wScale = mix(0.85, 1.25, aVar.z) * (aVar.y > 0.5 ? 1.45 : 1.0);
  vec3 lp = vec3(position.x * wScale, position.y, position.z * wScale);
  vec3 p = vec3(lp.x * c - lp.z * s, lp.y, lp.x * s + lp.z * c) * aPos.w * fade;
  float sway = sin(uTime * 1.4 + aPos.x * 0.013 + aPos.z * 0.017) * 0.5 + 0.5;
  p.xz += uWind * sway * lp.y * lp.y * aPos.w * 0.03;
  vec3 w = aPos.xyz + p;
  vWorld = w;
  vN = normalize(vec3(normal.x * c - normal.z * s, normal.y, normal.x * s + normal.z * c));
  vH = position.y;
  vVar = aVar;
  vec2 uv = (aPos.xz - uTankRect.xy) * uTankRect.zw;
  vLit = terrainShadow(aPos.xyz + vec3(0.0, aPos.w * 0.5, 0.0), uv) * cloudShadow(aPos.xyz);
  vSnow = uSnowAmt * smoothstep(uSnowLine - 250.0, uSnowLine + 250.0, aPos.y);
  vAo = aAo;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
}
`;

const FRAG = `
varying vec3 vWorld;
varying vec3 vN;
varying float vH;
varying vec4 vVar;
varying float vLit;
varying float vSnow;
varying float vAo;
uniform float uAutumn;
uniform sampler2D uNoiseTex;
${LIGHT}
void main() {
  vec3 N = normalize(vN);
  float autumn = clamp(uAutumn, 0.0, 1.0);
  float winter = clamp(uAutumn - 1.0, 0.0, 1.0);
  vec3 conifer = mix(vec3(0.020, 0.036, 0.020), vec3(0.032, 0.046, 0.024), vVar.z);
  vec3 leaf = mix(vec3(0.06, 0.10, 0.03), mix(vec3(0.30, 0.20, 0.045), vec3(0.34, 0.13, 0.035), vVar.z), autumn);
  leaf = mix(leaf, vec3(0.10, 0.085, 0.07), winter);
  float isLeaf = step(0.5, vVar.y) * step(0.3, vH);
  // How open this bit of the crown is: 1 on the outside, 0 deep among the boughs.
  float open = vAo * vAo * (3.0 - 2.0 * vAo);
  leaf = mix(leaf * vec3(0.7, 0.58, 0.5), leaf, mix(0.35, 1.0, open));
  vec3 alb = mix(conifer, leaf, isLeaf);
  alb = mix(vec3(0.045, 0.035, 0.028), alb, smoothstep(0.02, 0.16, vH));
  float snow = vSnow * smoothstep(0.3, 0.8, N.y) * smoothstep(0.3, 0.7, vH) * (1.0 - isLeaf * winter);
  alb = mix(alb, vec3(0.86, 0.88, 0.92), snow * 0.8);
  // Needle and leaf clumps: albedo breakup and a roughened normal at two scales, each faded out
  // before it gets finer than a pixel, and light coming through the crown.
  float px = length(cameraPosition - vWorld) * uPixelAngle;
  float fineK = 1.0 - smoothstep(0.06, 0.25, px);
  float midK = 1.0 - smoothstep(0.25, 0.9, px);
  vec4 nz = texture2D(uNoiseTex, vWorld.xz / 7.0 + vWorld.y / 5.0);
  vec4 nc = texture2D(uNoiseTex, vWorld.xz / 23.0 + vWorld.y / 17.0 + 0.37);
  alb *= 1.0 + 0.34 * (nc.r - 0.5) * midK + 0.44 * (nz.r - 0.5) * fineK;
  N = normalize(N + (nc.xyz - 0.5) * 0.5 * midK + (nz.xyz - 0.5) * 0.5 * fineK);
  vec3 V = normalize(cameraPosition - vWorld);
  float ndl = clamp(dot(N, uSunDir) * 0.6 + 0.4, 0.0, 1.0);
  float ao = mix(0.3, 1.0, smoothstep(0.1, 0.75, vH)) * (0.8 + 0.4 * nz.a) * mix(0.42, 1.0, open);
  float cs = csmShadowSoft(vWorld, N, 0.3) * mix(0.4, 1.0, open);
  float back = pow(clamp(dot(V, -uSunDir), 0.0, 1.0), 2.0) * (1.0 - cs) * 0.6;
  float rim = pow(1.0 - max(dot(N, V), 0.0), 3.0);
  vec3 col = alb * (uSunColor * vLit * (ndl * cs + back) + ambientLight(N) * ao * (1.25 + 0.9 * rim) + uMoonColor * ndl);
  col = aerial(col, vWorld);
  gl_FragColor = vec4(col * uExposure, 1.0);
}
`;

function merge(parts) {
  const pos = [];
  const nor = [];
  const ao = [];
  for (const g of parts) {
    const n = g.index ? g.toNonIndexed() : g;
    pos.push(...n.attributes.position.array);
    nor.push(...n.attributes.normal.array);
    const a = g.userData.ao;
    if (a) ao.push(...a);
    else ao.push(...new Float32Array(n.attributes.position.count).fill(1));
  }
  return { pos: new Float32Array(pos), nor: new Float32Array(nor), ao: new Float32Array(ao) };
}

function coniferBase(tiers, seg) {
  const h = 0.42 * Math.sqrt(3 / tiers);
  const parts = [new THREE.CylinderGeometry(0.016, 0.03, 0.3, 5, 1, true).translate(0, 0.15, 0)];
  for (let i = 0; i < tiers; i++) {
    const t = i / (tiers - 1);
    const r = 0.24 * (1 - 0.72 * t) * (i % 2 ? 0.9 : 1);
    const y = 0.13 + (1 - h - 0.13) * t;
    // An open cone whose rim alternates between branch tips (long, drooping) and gaps.
    const g = new THREE.ConeGeometry(r, h, seg, 1, true);
    const p = g.attributes.position;
    for (let k = 0; k < p.count; k++) {
      if (p.getY(k) > -h * 0.25) continue;
      const a = Math.atan2(p.getZ(k), p.getX(k));
      const tip = Math.round(a / ((2 * Math.PI) / seg)) % 2 === 0;
      const s = tip ? 1.22 : 0.76;
      p.setXYZ(k, p.getX(k) * s, p.getY(k) - (tip ? 0.07 * h : 0), p.getZ(k) * s);
    }
    g.computeVertexNormals();
    g.rotateY(i * 0.7);
    parts.push(g.translate(0, y + h / 2, 0));
  }
  return merge(parts);
}

/* A broadleaf tree: a short stout trunk, four limbs reaching into the crown, and many small
   lobes of foliage. Each vertex carries how deep inside the crown it sits, so the boughs
   shade each other. */
function broadleafBase(detail, rich) {
  const parts = [new THREE.CylinderGeometry(0.03, 0.058, 0.44, 6, 1, true).translate(0, 0.22, 0)];
  for (let k = 0; k < 4; k++) {
    const limb = new THREE.CylinderGeometry(0.012, 0.026, 0.34, 4, 1, true).translate(0, 0.17, 0);
    limb.rotateZ(0.75);
    limb.rotateY(k * 1.7 + 0.4);
    parts.push(limb.translate(0, 0.36, 0));
  }
  let s = 20240917;
  const rnd = () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
  const lobes = [[0, 0.9, 0, 0.16, 0.14]];
  const rings = rich ? [[5, 0.17, 0.78, 0.15], [6, 0.25, 0.6, 0.17]] : [[4, 0.19, 0.76, 0.17], [4, 0.24, 0.58, 0.18]];
  for (const [n, rad, y, r] of rings) {
    const off = rnd() * 6.2832;
    for (let k = 0; k < n; k++) {
      const a = off + (k + (rnd() - 0.5) * 0.5) * (6.2832 / n);
      const rr = rad * (0.85 + 0.3 * rnd());
      lobes.push([Math.cos(a) * rr, y + (rnd() - 0.5) * 0.08, Math.sin(a) * rr, r * (0.85 + 0.3 * rnd()), r * (0.8 + 0.25 * rnd())]);
    }
  }
  lobes.push([0, 0.68, 0, 0.24, 0.2]);
  for (const [cx, cy, cz, rx, ry] of lobes) {
    const crown = new THREE.IcosahedronGeometry(1, detail);
    const p = crown.attributes.position;
    const ao = new Float32Array(p.count);
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i);
      const y = p.getY(i);
      const z = p.getZ(i);
      const bump = 1 + 0.13 * Math.sin(x * 7.3 + cx * 23.0) * Math.cos(z * 6.1 + cy * 17.0) + 0.08 * Math.sin(y * 11.0 + x * 5.0 + cz * 11.0);
      const vx = cx + x * rx * bump;
      const vy = cy + y * ry * bump;
      const vz = cz + z * rx * bump;
      p.setXYZ(i, vx, vy, vz);
      ao[i] = Math.min(1, Math.max(0, 1.2 - Math.hypot(vx, (vy - 0.7) * 1.15, vz) / 0.34));
    }
    crown.userData.ao = ao;
    parts.push(crown);
  }
  return merge(parts);
}

function makeBase(q) {
  const hi = q.id === 'high';
  const mid = q.id === 'medium';
  return { conifer: coniferBase(hi ? 7 : mid ? 5 : 4, hi ? 10 : mid ? 8 : 6), broadleaf: broadleafBase(1, hi) };
}

function hash(i, j, k) {
  let h = (Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(k, 1442695041)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

export class Trees {
  constructor(world, terrain, quality) {
    this.group = new THREE.Group();
    this.group.visible = false;
    this.terrain = terrain;
    this.world = world;
    this.range = quality.treeRange;
    this.spacing = quality.treeSpacing;
    this.material = new THREE.ShaderMaterial({
      vertexShader: VERT, fragmentShader: FRAG,
      uniforms: Object.assign({ uRange: { value: this.range }, uWind: U.uWind, uTankRect: U.uTankRect, uAutumn: U.uAutumn, uSnowLine: U.uSnowLine, uSnowAmt: U.uSnowAmt, uNoiseTex: U.uNoiseTex }, lightUniforms()),
    });
    this.base = makeBase(quality);
    this.chunks = terrain.chunks.map((c) => ({ c, built: false, meshes: [] }));
  }

  _mesh(base, data, chunk) {
    const n = data.length / 8;
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(base.pos, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(base.nor, 3));
    g.setAttribute('aAo', new THREE.BufferAttribute(base.ao, 1));
    const pos = new Float32Array(n * 4);
    const v = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      pos.set(data.subarray(i * 8, i * 8 + 4), i * 4);
      v.set(data.subarray(i * 8 + 4, i * 8 + 8), i * 4);
    }
    g.setAttribute('aPos', new THREE.InstancedBufferAttribute(pos, 4));
    g.setAttribute('aVar', new THREE.InstancedBufferAttribute(v, 4));
    g.instanceCount = n;
    g.boundingSphere = new THREE.Sphere(chunk.c.center.clone(), chunk.c.radius + 60);
    const m = new THREE.Mesh(g, this.material);
    m.matrixAutoUpdate = false;
    m.layers.enable(1);
    this.group.add(m);
    return m;
  }

  _build(ch) {
    const c = ch.c;
    const s = this.spacing;
    const size = 64 * 6;
    const n = Math.floor(size / s);
    const x0 = X0 + c.cx * size;
    const z0 = Z0 + c.cz * size;
    const con = [];
    const bro = [];
    const acc = this.world.acc;
    for (let j = 0; j < n; j++) {
      for (let i = 0; i < n; i++) {
        const h1 = hash(c.cx * 131 + i, c.cz * 197 + j, 1);
        const h2 = hash(c.cx * 131 + i, c.cz * 197 + j, 2);
        const h3 = hash(c.cx * 131 + i, c.cz * 197 + j, 3);
        const h4 = hash(c.cx * 131 + i, c.cz * 197 + j, 4);
        const x = x0 + (i + 0.15 + 0.7 * h1) * s;
        const z = z0 + (j + 0.15 + 0.7 * h2) * s;
        const m = this.terrain.materialAt(x, z);
        if (m.rock > 0.65) continue;
        if (h3 > m.forest * 0.95) continue;
        const ci = Math.min(SIM_W - 1, Math.floor((x - X0) / SIM_CELL));
        const cj = Math.min(639, Math.floor((z - Z0) / SIM_CELL));
        if (acc[cj * SIM_W + ci] > 0.03e6) continue;
        const y = this.world.terrain.heightAt(x, z);
        const valley = y < 1300;
        const broad = valley && m.meadow > 0.15 && h4 < 0.6;
        const hgt = broad ? 8 + 9 * h2 : (13 + 30 * h2) * (0.55 + 0.45 * m.forest);
        (broad ? bro : con).push(x, y - 0.6, z, hgt, h1 * 6.2832, broad ? 1 : 0, h3, h4);
      }
    }
    if (con.length) ch.meshes.push(this._mesh(this.base.conifer, Float32Array.from(con), ch));
    if (bro.length) ch.meshes.push(this._mesh(this.base.broadleaf, Float32Array.from(bro), ch));
    ch.built = true;
  }

  setQuality(q) {
    this.range = q.treeRange;
    this.spacing = q.treeSpacing;
    this.material.uniforms.uRange.value = this.range;
    this.base = makeBase(q);
    for (const ch of this.chunks) {
      for (const m of ch.meshes) {
        this.group.remove(m);
        m.geometry.dispose();
      }
      ch.meshes = [];
      ch.built = false;
    }
  }

  casters() {
    return this.group.children;
  }

  update(camera) {
    const r = this.range;
    for (const ch of this.chunks) {
      const d = camera.position.distanceTo(ch.c.center) - ch.c.radius;
      const vis = d < r;
      if (vis && !ch.built) this._build(ch);
      for (const m of ch.meshes) m.visible = vis;
    }
  }
}
