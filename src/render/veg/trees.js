// Trees inside the tank: instanced conifers and broadleaf trees, generated
// per terrain chunk on demand from the same forest map the ground uses.
// A tree is a trunk with a few limbs and a crown of flat cards cut out of a
// small foliage texture. The cards carry outward-pointing normals, so the
// crown shades as one soft volume instead of as a pile of planes. Snow and
// wetness come from the simulation where the tree stands.

import * as THREE from 'three';
import { X0, Z0, SIM_W, SIM_CELL } from '../../core/config.js';
import { U, lightUniforms } from '../uniforms.js';
import { LIGHT } from '../glsl.js';
import { TREE_DEPTH_VERT, TREE_DEPTH_FRAG } from '../shadows.js';
import { coniferCard, leafCard } from './foliage.js';

const VERT = `
attribute vec4 aPos;
attribute vec4 aVar;
attribute float aAo;
attribute float aCid;
attribute float aKeep;
uniform float uRange;
uniform vec2 uThin;
uniform float uThinK;
uniform float uGrow;
uniform vec2 uWind;
uniform vec3 uLodFade;
uniform vec4 uTankRect;
uniform float uSnowLine;
uniform float uSnowAmt;
uniform float uAirTemp;
uniform sampler2D uSimA;
uniform sampler2D uSimB;
varying vec3 vWorld;
varying vec3 vN;
varying vec2 vUv;
varying vec4 vVar;
varying float vLit;
varying float vAo;
varying float vCid;
varying vec3 vWx;
varying float vFade;
${LIGHT}
void main() {
  float dist = length(cameraPosition - aPos.xyz);
  // Around the first level boundary both near levels are drawn: each tree thins out through its own stipple.
  float lf = smoothstep(uLodFade.x, uLodFade.y, dist);
  vFade = uLodFade.z > 0.5 ? lf : (uLodFade.z < -0.5 ? 1.0 - lf : 1.0);
  float fade = 1.0 - smoothstep(uRange * 0.82, uRange, dist);
  // Before the far level takes over, every other tree shrinks away and the rest grow to keep the canopy closed.
  float farK = smoothstep(uThin.x, uThin.y, dist) * uThinK;
  fade *= mix(1.0, farK, 1.0 - aKeep);
  float grow = 1.0 + (uGrow - 1.0) * farK * aKeep;
  float c = cos(aVar.x);
  float s = sin(aVar.x);
  float wScale = mix(0.85, 1.25, aVar.z) * (aVar.y > 0.5 ? 1.1 : 1.0);
  vec3 lp = vec3(position.x * wScale, position.y, position.z * wScale);
  vec3 p = vec3(lp.x * c - lp.z * s, lp.y, lp.x * s + lp.z * c) * aPos.w * fade * grow;
  float sway = sin(uTime * 1.4 + aPos.x * 0.013 + aPos.z * 0.017) * 0.5 + 0.5;
  p.xz += uWind * sway * lp.y * lp.y * aPos.w * 0.03;
  // Foliage flutters a little along the card's own normal; wood does not.
  float leaf = step(0.0, aAo);
  p += normal * sin(uTime * 2.9 + aPos.x * 0.21 + aPos.z * 0.17 + position.x * 31.0 + position.z * 17.0) * 0.004 * aPos.w * fade * leaf;
  vec3 w = aPos.xyz + p;
  vWorld = w;
  vN = normalize(vec3(normal.x * c - normal.z * s, normal.y, normal.x * s + normal.z * c));
  vUv = uv;
  vVar = aVar;
  vAo = aAo;
  vCid = fract(aCid * 0.6180339 + aVar.w * 7.31);
  vec2 suv = (aPos.xz - uTankRect.xy) * uTankRect.zw;
  vLit = terrainShadow(aPos.xyz + vec3(0.0, aPos.w * 0.5, 0.0), suv) * cloudShadow(aPos.xyz);
  // Weather on this tree: snow pack and wetness where the simulation has them.
  vec4 sb = texture2D(uSimB, suv);
  float wet = texture2D(uSimA, suv).b;
  float alt = uSnowAmt * smoothstep(uSnowLine - 250.0, uSnowLine + 250.0, aPos.y);
  // Rain wets the foliage; snow settles on it where the simulation has a pack.
  float rainK = smoothstep(0.0, 1.5, uAirTemp - 0.0065 * (aPos.y - 1200.0));
  vWx = vec3(max(alt, smoothstep(0.1, 0.7, sb.r)), max(wet, sb.g * rainK), sb.g);
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
  // A tree this level no longer draws is moved out of the clip volume, so it costs no fill.
  if (vFade <= 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}
`;

const FRAG = `
varying vec3 vWorld;
varying vec3 vN;
varying vec2 vUv;
varying vec4 vVar;
varying float vLit;
varying float vAo;
varying float vCid;
varying vec3 vWx;
varying float vFade;
uniform float uAutumn;
uniform sampler2D uCard;
uniform float uKind;
${LIGHT}
void main() {
  // One stipple cell per pixel, fixed to the card. Taken before any branch: derivatives want that.
  float stip = fract(52.9829189 * fract(dot(floor(vUv / max(fwidth(vUv), vec2(1e-6))), vec2(0.06711056, 0.00583715))));
  if (stip >= vFade) discard;
  float leaf = step(0.0, vAo);
  float winter = clamp(uAutumn - 1.0, 0.0, 1.0);
  float bare = winter * uKind;
  // A broadleaf crown in winter sheds most of its cards, card by card, so the limbs show through.
  if (leaf > 0.5 && bare > 0.02 && vCid < bare * 0.72) discard;
  vec4 t = texture2D(uCard, vUv);
  float px = length(cameraPosition - vWorld) * uPixelAngle;
  // The cut-out thins out with distance as the mip chain averages it; ask for more of it there.
  float cut = mix(0.4, 0.52, bare) / (1.0 + 0.6 * smoothstep(0.06, 0.6, px));
  // A one- or two-pixel band of ordered dither along the edge of a card, so the cut-out is not a stair.
  float fw = clamp(fwidth(t.a), 0.0, 0.22) * 1.3;
  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  if (t.a < cut - fw + 2.0 * fw * ign) discard;
  vec3 N = normalize(vN);
  float autumn = clamp(uAutumn, 0.0, 1.0);
  vec3 conifer = mix(vec3(0.022, 0.040, 0.022), vec3(0.036, 0.052, 0.026), vVar.z);
  vec3 broad = mix(vec3(0.06, 0.10, 0.03), mix(vec3(0.32, 0.21, 0.045), vec3(0.36, 0.13, 0.035), vVar.z), autumn);
  broad = mix(broad, vec3(0.10, 0.085, 0.07), winter);
  // Far away a crown is part of the forest's texture: pull its colour towards the canopy's mean, so a
  // hillside of aspens reads as a warm haze instead of a field of bright dots.
  broad = mix(broad, vec3(0.105, 0.09, 0.048), 0.74 * smoothstep(350.0, 1700.0, length(cameraPosition - vWorld)));
  vec3 alb = mix(conifer, broad, uKind) * (0.4 + 1.2 * t.r) * (0.82 + 0.36 * t.g);
  alb = mix(vec3(0.045, 0.035, 0.028) * (0.6 + 1.5 * t.r), alb, leaf);
  // Snow settles on whatever faces up: the top of a bough, not its underside.
  // Rain darkens the foliage and gives it a sheen.
  float top = mix(gl_FrontFacing ? 1.0 : 0.12, 1.0, uKind);
  float up = N.y * 0.65 + t.g * 0.5;
  float snow = vWx.x * leaf * top * smoothstep(0.42, 0.75, up) * (1.0 - 0.6 * winter * uKind);
  alb = mix(alb, vec3(0.86, 0.88, 0.92), snow * 0.82);
  float wet = vWx.y * leaf;
  alb *= 1.0 - 0.32 * wet;
  vec3 V = normalize(cameraPosition - vWorld);
  float ndl = clamp(dot(N, uSunDir) * 0.6 + 0.4, 0.0, 1.0);
  float ao = mix(0.4, 1.0, clamp(vAo, 0.0, 1.0)) * (0.8 + 0.4 * t.g);
  float cs = csmShadowSoft(vWorld, N, 0.3);
  float back = pow(clamp(dot(V, -uSunDir), 0.0, 1.0), 2.0) * (1.0 - cs) * 0.6;
  float rim = pow(1.0 - max(dot(N, V), 0.0), 3.0);
  vec3 col = alb * (uSunColor * vLit * (ndl * cs + back) + ambientLight(N) * ao * (1.25 + 0.9 * rim) + uMoonColor * ndl);
  vec3 Hh = normalize(V + uSunDir);
  col += (uSunColor * vLit * pow(max(dot(N, Hh), 0.0), 32.0) * 0.35 + uSkyAmb * rim * 0.8) * wet * 0.22;
  col = aerial(col, vWorld);
  gl_FragColor = vec4(col * uExposure, 1.0);
}
`;

const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const scale = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a) => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};

const BARK = 0.015; // uv of the bark patch in the corner of the card texture
const U0 = 0.06;
const U1 = 0.98;
const V0 = 0.05;
const V1 = 1.0; // the part of the texture a card uses

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function builder() {
  const pos = [];
  const nor = [];
  const uv = [];
  const ao = [];
  const cid = [];
  const idx = [];
  let cur = 0;
  return {
    card(id) {
      cur = id;
    },
    /* aAo is -1 for wood, and 0..1 (how far out in the crown) for foliage. */
    vert(p, n, u, v, a) {
      pos.push(p[0], p[1], p[2]);
      nor.push(n[0], n[1], n[2]);
      uv.push(u, v);
      ao.push(a);
      cid.push(cur);
      return pos.length / 3 - 1;
    },
    quad(a, b, c, d) {
      idx.push(a, b, c, a, c, d);
    },
    done() {
      return { pos: new Float32Array(pos), nor: new Float32Array(nor), uv: new Float32Array(uv), ao: new Float32Array(ao), cid: new Float32Array(cid), idx: new Uint16Array(idx) };
    },
  };
}

/* A tapered tube between two points, textured with the bark patch. */
function tube(b, p0, p1, r0, r1, sides) {
  const d = norm([p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]]);
  const e1 = norm(cross(d, Math.abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0]));
  const e2 = cross(d, e1);
  const base = b.done().pos.length / 3;
  for (let i = 0; i <= sides; i++) {
    const a = (i / sides) * 2 * Math.PI;
    const cx = Math.cos(a);
    const sx = Math.sin(a);
    const n = [e1[0] * cx + e2[0] * sx, e1[1] * cx + e2[1] * sx, e1[2] * cx + e2[2] * sx];
    b.vert(add(p0, scale(n, r0)), n, BARK, BARK, -1);
    b.vert(add(p1, scale(n, r1)), n, BARK, BARK, -1);
  }
  for (let i = 0; i < sides; i++) {
    const k = base + i * 2;
    b.quad(k, k + 2, k + 1, k + 3);
  }
}

/* A conifer: a straight trunk and whorls of drooping boughs, long at the foot
   of the crown and short at the top, with two crossed cards for the leader. */
function coniferBase(whorls, per, bent) {
  const b = builder();
  const rnd = rng(7001);
  tube(b, [0, 0, 0], [0, 0.97, 0], 0.02, 0.004, bent ? 6 : 5);
  for (let i = 0; i < whorls; i++) {
    const t = i / (whorls - 1);
    const y = 0.11 + 0.82 * Math.pow(t, 0.92);
    const len = 0.27 * (1 - 0.85 * Math.pow(t, 1.05));
    const off = i * 2.39996;
    for (let k = 0; k < per; k++) {
      const a = off + (k + 0.35 * (rnd() - 0.5)) * ((2 * Math.PI) / per);
      const L = len * (0.8 + 0.4 * rnd());
      const droop = 0.48 - 0.36 * t + 0.14 * (rnd() - 0.5);
      const roll = 0.8 * (rnd() - 0.5);
      const cx = Math.cos(a);
      const cz = Math.sin(a);
      const side = [-cz, 0, cx];
      const along = (ang) => [cx * Math.cos(ang), -Math.sin(ang), cz * Math.cos(ang)];
      const d1 = along(droop);
      const d2 = along(droop - 0.4);
      const up1 = cross(side, d1);
      const up2 = cross(side, d2);
      const s2 = add(scale(side, Math.cos(roll)), scale(up1, Math.sin(roll)));
      const n1 = norm(add(scale(add(scale(up1, Math.cos(roll)), scale(side, -Math.sin(roll))), 0.5), [cx * 0.55, 0.55, cz * 0.55]));
      const n2 = norm(add(scale(add(scale(up2, Math.cos(roll)), scale(side, -Math.sin(roll))), 0.5), [cx * 0.55, 0.55, cz * 0.55]));
      const w = L * (bent ? 0.5 : 0.62);
      const b0 = [cx * 0.012, y, cz * 0.012];
      b.card(1 + i * per + k);
      const i0 = b.vert(add(b0, scale(s2, -w)), n1, U0, V0, 0.3);
      const i1 = b.vert(add(b0, scale(s2, w)), n1, U1, V0, 0.3);
      if (bent) {
        // The inner half droops, the outer half levels out and turns up, as spruce boughs do.
        const b1 = add(b0, scale(d1, L * 0.55));
        const b2 = add(b1, scale(d2, L * 0.45));
        const i2 = b.vert(add(b1, scale(s2, w)), n1, U1, 0.55, 0.7);
        const i3 = b.vert(add(b1, scale(s2, -w)), n1, U0, 0.55, 0.7);
        const i4 = b.vert(add(b2, scale(s2, w)), n2, U1, V1, 1.0);
        const i5 = b.vert(add(b2, scale(s2, -w)), n2, U0, V1, 1.0);
        b.quad(i0, i1, i2, i3);
        b.quad(i3, i2, i4, i5);
      } else {
        const b1 = add(b0, scale(d1, L));
        const i2 = b.vert(add(b1, scale(s2, w)), n1, U1, V1, 1.0);
        const i3 = b.vert(add(b1, scale(s2, -w)), n1, U0, V1, 1.0);
        b.quad(i0, i1, i2, i3);
      }
    }
  }
  for (let k = 0; k < 2; k++) {
    const a = k * Math.PI * 0.5 + 0.4;
    const sx = Math.cos(a) * 0.055;
    const sz = Math.sin(a) * 0.055;
    const n = norm([Math.cos(a + 1.57) * 0.6, 0.7, Math.sin(a + 1.57) * 0.6]);
    b.card(1 + whorls * per + k);
    const i0 = b.vert([-sx, 0.86, -sz], n, U0, V0, 0.6);
    const i1 = b.vert([sx, 0.86, sz], n, U1, V0, 0.6);
    const i2 = b.vert([sx, 1.03, sz], n, U1, V1, 1.0);
    const i3 = b.vert([-sx, 1.03, -sz], n, U0, V1, 1.0);
    b.quad(i0, i1, i2, i3);
  }
  return b.done();
}

/* A broadleaf tree: a stout trunk, limbs reaching into the crown, and leaf
   cards scattered over an ellipsoid, facing outwards and tilted at random. */
function broadleafBase(limbs, perLimb, top, grow) {
  const b = builder();
  const rnd = rng(8101);
  tube(b, [0, 0, 0], [0, 0.46, 0], 0.038, 0.026, 6);
  tube(b, [0, 0.44, 0], [0, 0.84, 0], 0.026, 0.008, 5);
  // One lobe at the end of each limb, and one on top of the trunk.
  // A wide, low crown: limbs reach well out from the trunk, so the tree is not a ball on a stick.
  const lobes = [[0, 0.8, 0, 0.15 * grow]];
  for (let k = 0; k < limbs; k++) {
    const a = (k / limbs) * 2 * Math.PI + 0.5 + 0.5 * (rnd() - 0.5);
    const r = (0.17 + 0.09 * rnd()) * grow;
    const y0 = 0.2 + 0.1 * rnd();
    const e = [Math.cos(a) * r, y0 + 0.26 + 0.12 * rnd(), Math.sin(a) * r];
    tube(b, [0, y0, 0], e, 0.02, 0.007, 4);
    lobes.push([e[0], e[1] + 0.05, e[2], (0.13 + 0.04 * rnd()) * grow]);
  }
  const C = [0, 0.6, 0];
  let id = 1;
  lobes.forEach((l, li) => {
    const n = li === 0 ? top : perLimb;
    for (let i = 0; i < n; i++) {
      let dy = 1 - (2 * (i + rnd())) / n;
      const rad = Math.sqrt(Math.max(0, 1 - dy * dy));
      const a = i * 2.39996 + rnd() * 0.8;
      const dx = Math.cos(a) * rad;
      const dz = Math.sin(a) * rad;
      if (dy < 0) dy *= 0.6;
      const shell = 0.45 + 0.55 * Math.sqrt(rnd());
      const p = [l[0] + dx * l[3] * shell, l[1] + dy * l[3] * shell * 0.9, l[2] + dz * l[3] * shell];
      // Cards face outwards from their lobe and a little upwards; the ones
      // on top of a lobe lie almost flat, so the crown is closed from above.
      const out = norm([dx, dy + 0.2, dz]);
      const far = norm([p[0] - C[0], p[1] - C[1] + 0.15, p[2] - C[2]]);
      const nrm = norm(add(add(scale(out, 0.6), scale(far, 0.45)), [0, 0.3, 0]));
      const t1 = norm(cross(nrm, Math.abs(nrm[1]) > 0.85 ? [1, 0, 0] : [0, 1, 0]));
      const t2 = cross(nrm, t1);
      const rot = rnd() * Math.PI;
      const c1 = add(scale(t1, Math.cos(rot)), scale(t2, Math.sin(rot)));
      const c2 = norm(add(add(scale(t2, Math.cos(rot)), scale(t1, -Math.sin(rot))), scale(nrm, (rnd() - 0.5) * 0.9)));
      const s = (0.095 + 0.04 * rnd()) * grow;
      const ao = Math.min(1, 0.3 + 0.7 * Math.pow(Math.hypot(p[0] - C[0], p[1] - C[1], p[2] - C[2]) / 0.4, 1.5));
      b.card(id++);
      const i0 = b.vert(add(add(p, scale(c1, -s)), scale(c2, -s)), nrm, U0, V0, ao);
      const i1 = b.vert(add(add(p, scale(c1, s)), scale(c2, -s)), nrm, U1, V0, ao);
      const i2 = b.vert(add(add(p, scale(c1, s)), scale(c2, s)), nrm, U1, V1, ao);
      const i3 = b.vert(add(add(p, scale(c1, -s)), scale(c2, s)), nrm, U0, V1, ao);
      b.quad(i0, i1, i2, i3);
    }
  });
  return b.done();
}

// Each quality tier lists its levels of detail, near to far. A conifer:
// whorls, boughs per whorl, and whether the boughs are bent. A broadleaf
// tree: limbs, cards per limb, cards in the top lobe, and how much larger
// the cards and lobes are to make up for having fewer of them.
const SHAPE = {
  low: [{ conifer: [10, 5, false], broadleaf: [3, 4, 5, 1.15] }],
  medium: [{ conifer: [10, 4, true], broadleaf: [4, 5, 7, 1.1] }, { conifer: [7, 3, false], broadleaf: [3, 3, 4, 1.4] }],
  high: [
    { conifer: [17, 6, true], broadleaf: [5, 9, 12, 1] },
    { conifer: [10, 4, true], broadleaf: [4, 5, 7, 1.1] },
    { conifer: [7, 3, false], broadleaf: [3, 3, 4, 1.4] },
  ],
};
// Shares of the tree range at which the next level takes over.
const LOD_SPLIT = [0.1, 0.3];
// The far level draws every other tree, a quarter larger, to keep the canopy closed with half the cards.
const FAR_STRIDE = 2;
const FAR_GROW = 1.25;
// The shadow pass never sees the richest cards: the middle level in the first cascade, the thinned
// far level in the next two. Nothing samples the shadow maps beyond the last cascade, so only
// chunks nearer than that cast.
const SHADOW_NEAR = 320;

function makeBase(s) {
  return { conifer: coniferBase(...s.conifer), broadleaf: broadleafBase(...s.broadleaf) };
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
    this.cards = { conifer: coniferCard(256), broadleaf: leafCard(256) };
    const depth = (kind) => new THREE.ShaderMaterial({
      vertexShader: TREE_DEPTH_VERT, fragmentShader: TREE_DEPTH_FRAG, side: THREE.DoubleSide, colorWrite: false,
      uniforms: { uRange: { value: this.range }, uCamPos: { value: new THREE.Vector3() }, uCard: { value: this.cards[kind] }, uAutumn: U.uAutumn },
    });
    this.depths = { conifer: depth('conifer'), broadleaf: depth('broadleaf') };
    this.base = [];
    this.lit = [];
    this.levels = 1;
    this._shapes(quality);
    // Shadow casters live in their own group on layers 3 and 4, so a cascade never draws the lit trees.
    this.shadowGroup = new THREE.Group();
    this.group.add(this.shadowGroup);
    this.shadowOn = quality.shadowCascades > 0;
    this.chunks = terrain.chunks.map((c) => ({ c, built: false, lv: null, dual: false, meshes: [], meshesB: [], shadowMeshes: [], data: null }));
  }

  // Near the camera chunks use the richest base; further out they switch to
  // bases with fewer, simpler cards.
  _shapes(q) {
    const s = SHAPE[q.id] || SHAPE.medium;
    this.levels = s.length;
    this.base = s.map(makeBase);
    // One material per level: the level before the last thins its trees out with distance.
    for (const m of this.lit) {
      m.conifer.dispose();
      m.broadleaf.dispose();
    }
    const sw = this.range * (this.levels > 2 ? LOD_SPLIT[1] : LOD_SPLIT[0]);
    // Trees change from the richest cards to the next level between these two distances.
    const b0 = this.range * LOD_SPLIT[0] * 0.94;
    const b1 = this.range * LOD_SPLIT[0] * 1.06;
    this.fadeEnd = b1;
    this.lit = s.map((_, lv) => {
      const thin = this.levels > 1 && lv === this.levels - 2 ? 1 : 0;
      const mk = (kind) => new THREE.ShaderMaterial({
        vertexShader: VERT, fragmentShader: FRAG, side: THREE.DoubleSide,
        uniforms: Object.assign({
          uRange: { value: this.range }, uWind: U.uWind, uTankRect: U.uTankRect, uAutumn: U.uAutumn, uSnowLine: U.uSnowLine, uSnowAmt: U.uSnowAmt,
          uSimA: U.uSimA, uSimB: U.uSimB, uCard: { value: this.cards[kind] }, uKind: { value: kind === 'broadleaf' ? 1 : 0 },
          uThin: { value: new THREE.Vector2(sw * 0.55, sw * 0.98) }, uThinK: { value: thin }, uGrow: { value: FAR_GROW },
          // -1: fades out over the band, 1: fades in, 0: always drawn.
          uLodFade: { value: new THREE.Vector3(b0, b1, this.levels < 2 ? 0 : lv === 0 ? -1 : lv === 1 ? 1 : 0) },
        }, lightUniforms()),
      });
      return { conifer: mk('conifer'), broadleaf: mk('broadleaf') };
    });
  }

  // layer 0: the lit tree. Layer 3: a shadow caster near the camera, layer 4: one further out.
  _mesh(base, data, chunk, kind, stride, grow, layer, mat) {
    const n = Math.ceil(data.length / 8 / stride);
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(base.pos, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(base.nor, 3));
    g.setAttribute('uv', new THREE.BufferAttribute(base.uv, 2));
    g.setAttribute('aAo', new THREE.BufferAttribute(base.ao, 1));
    g.setAttribute('aCid', new THREE.BufferAttribute(base.cid, 1));
    g.setIndex(new THREE.BufferAttribute(base.idx, 1));
    const pos = new Float32Array(n * 4);
    const v = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      const k = i * stride * 8;
      pos[i * 4] = data[k];
      pos[i * 4 + 1] = data[k + 1];
      pos[i * 4 + 2] = data[k + 2];
      pos[i * 4 + 3] = data[k + 3] * grow;
      v[i * 4] = data[k + 4];
      v[i * 4 + 1] = data[k + 5];
      v[i * 4 + 2] = data[k + 6];
      v[i * 4 + 3] = data[k + 7];
    }
    g.setAttribute('aPos', new THREE.InstancedBufferAttribute(pos, 4));
    g.setAttribute('aVar', new THREE.InstancedBufferAttribute(v, 4));
    // Which trees stay when the far level keeps only every other one.
    const keep = new Float32Array(n);
    for (let i = 0; i < n; i++) keep[i] = (i * stride) % 2 === 0 ? 1 : 0;
    g.setAttribute('aKeep', new THREE.InstancedBufferAttribute(keep, 1));
    g.instanceCount = n;
    g.boundingSphere = new THREE.Sphere(chunk.c.center.clone(), chunk.c.radius + 60);
    const m = new THREE.Mesh(g, layer ? this.depths[kind] : mat);
    m.userData.depth = this.depths[kind];
    m.matrixAutoUpdate = false;
    m.layers.set(layer);
    (layer ? this.shadowGroup : this.group).add(m);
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
    ch.data = { conifer: con.length ? Float32Array.from(con) : null, broadleaf: bro.length ? Float32Array.from(bro) : null };
    ch.built = true;
  }

  _rebuild(ch, lv, dual) {
    for (const m of ch.meshes.concat(ch.meshesB)) {
      this.group.remove(m);
      m.geometry.dispose();
    }
    for (const m of ch.shadowMeshes) {
      this.shadowGroup.remove(m);
      m.geometry.dispose();
    }
    ch.meshes = [];
    ch.meshesB = [];
    ch.shadowMeshes = [];
    const last = this.levels - 1;
    this._fill(ch, lv, ch.meshes);
    // Around the first boundary the other near level is drawn as well, and each tree picks its share.
    if (dual) this._fill(ch, lv === 0 ? 1 : 0, ch.meshesB);
    if (this.shadowOn) {
      const near = this.base[Math.min(1, last)];
      for (const kind of ['conifer', 'broadleaf']) {
        const data = ch.data[kind];
        if (!data) continue;
        // Both proxies serve the chunks inside the shadow range: the middle level for the first cascade, the thinned far level for the next two.
        ch.shadowMeshes.push(this._mesh(near[kind], data, ch, kind, 1, 1, 3));
        if (last > 0) ch.shadowMeshes.push(this._mesh(this.base[last][kind], data, ch, kind, FAR_STRIDE, FAR_GROW, 4));
      }
    }
    ch.lv = lv;
    ch.dual = dual;
  }

  _fill(ch, lv, out) {
    const base = this.base[lv];
    const far = this.levels > 1 && lv === this.levels - 1;
    for (const kind of ['conifer', 'broadleaf']) {
      const data = ch.data[kind];
      if (!data) continue;
      out.push(this._mesh(base[kind], data, ch, kind, far ? FAR_STRIDE : 1, far ? FAR_GROW : 1, 0, this.lit[lv][kind]));
    }
  }

  setQuality(q) {
    this.range = q.treeRange;
    this.spacing = q.treeSpacing;
    for (const k of ['conifer', 'broadleaf']) this.depths[k].uniforms.uRange.value = this.range;
    this.shadowOn = q.shadowCascades > 0;
    this._shapes(q);
    for (const ch of this.chunks) {
      for (const m of ch.meshes.concat(ch.meshesB)) {
        this.group.remove(m);
        m.geometry.dispose();
      }
      for (const m of ch.shadowMeshes) {
        this.shadowGroup.remove(m);
        m.geometry.dispose();
      }
      ch.meshes = [];
      ch.meshesB = [];
      ch.shadowMeshes = [];
      ch.built = false;
      ch.lv = null;
      ch.dual = false;
    }
  }

  casters() {
    return this.shadowGroup.children;
  }

  update(camera) {
    const r = this.range;
    for (const ch of this.chunks) {
      const d = camera.position.distanceTo(ch.c.center) - ch.c.radius;
      const vis = d < r;
      if (vis && !ch.built) this._build(ch);
      let lv = 0;
      if (this.levels > 1 && d > r * LOD_SPLIT[0]) lv = 1;
      if (this.levels > 2 && d > r * LOD_SPLIT[1]) lv = 2;
      // A chunk that still reaches into the band around the first boundary is drawn at both near levels.
      const dual = this.levels > 1 && d < this.fadeEnd;
      if (vis && (ch.lv !== lv || ch.dual !== dual)) this._rebuild(ch, lv, dual);
      for (const m of ch.meshes) m.visible = vis;
      for (const m of ch.meshesB) m.visible = vis;
      const sv = vis && d < SHADOW_NEAR;
      for (const m of ch.shadowMeshes) m.visible = sv;
    }
  }
}
