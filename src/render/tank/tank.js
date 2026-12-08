// The glass tank around the terrain: strata section on the walls, the glass
// itself with condensation, the sun arc with its bead, and the season ring.

import * as THREE from 'three';
import { SCALE, X0, X1, Z0, Z1, H_W, H_H, H_STEP, H_QUANT, TANK_BASE_Y, TANK_RIM_Y, LATITUDE_DEG } from '../../core/config.js';
import { U } from '../uniforms.js';
import { sunDirection, declination, SOLAR_TERMS, MONTHS_EN } from '../../world/sun.js';

export const RING_R = 0.86 * SCALE;
export const RING_Y0 = 1650;
export const RING_Y1 = 2250;
export const ARC_R = 0.62 * SCALE;
export const ARC_CENTER = new THREE.Vector3(0, 1900, 0);
export const COND_W = 512;
export const COND_H = 64;
const PERIM = 2 * (X1 - X0) + 2 * (Z1 - Z0);

/* Walls in perimeter order: north, east, south, west. */
const WALLS = [
  { name: 'N', ax: X0, az: Z0, bx: X1, bz: Z0, nx: 0, nz: -1, len: X1 - X0 },
  { name: 'E', ax: X1, az: Z0, bx: X1, bz: Z1, nx: 1, nz: 0, len: Z1 - Z0 },
  { name: 'S', ax: X1, az: Z1, bx: X0, bz: Z1, nx: 0, nz: 1, len: X1 - X0 },
  { name: 'W', ax: X0, az: Z1, bx: X0, bz: Z0, nx: -1, nz: 0, len: Z1 - Z0 },
];
{
  let acc = 0;
  for (const w of WALLS) {
    w.u0 = acc / PERIM;
    acc += w.len;
    w.u1 = acc / PERIM;
  }
}

const VERT = `
varying vec3 vWorld;
varying vec2 vUv;
varying vec3 vN;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  vUv = uv;
  vN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;

const STRATA = `
varying vec3 vWorld;
varying vec2 vUv;
uniform vec3 uHallColor;
uniform float uHallFlash;
uniform float uMacro;
uniform sampler2D uNoiseTex;
float hash11(float p) { p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
void main() {
  float y = vWorld.y;
  float warp = 60.0 * sin(vUv.x / 1900.0 + 1.3) + 25.0 * sin(vUv.x / 610.0);
  float d = (y + warp) / 55.0;
  float bed = floor(d);
  float f = fract(d);
  float h1 = hash11(bed);
  float h2 = hash11(bed + 17.0);
  vec3 a = mix(vec3(0.046, 0.040, 0.034), vec3(0.105, 0.090, 0.072), h1);
  a = mix(a, vec3(0.068, 0.064, 0.060), step(0.72, h2));
  a *= 0.7 + 0.3 * smoothstep(0.0, 0.08, f) * smoothstep(1.0, 0.94, f);
  a *= 0.86 + 0.28 * texture2D(uNoiseTex, vec2(vUv.x / 2600.0, y / 96.0)).r;
  float soil = smoothstep(vUv.y - 16.0, vUv.y - 2.0, y);
  a = mix(a, vec3(0.026, 0.021, 0.016), soil);
  float rr = length(vWorld.xz) / ${SCALE.toFixed(1)};
  vec3 pool = uHallColor * (0.55 * exp(-rr * rr / 2.2) + 0.035);
  vec3 col = a * pool * 2.1 * (1.0 + uHallFlash * 5.0);
  gl_FragColor = vec4(col * uMacro, 1.0);
}
`;

const GLASS = `
varying vec3 vWorld;
varying vec2 vUv;
varying vec3 vN;
uniform sampler2D uCondTex;
uniform vec3 uHallColor;
uniform float uHallFlash;
uniform float uMacro;
float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
void main() {
  vec3 V = normalize(cameraPosition - vWorld);
  float nv = abs(dot(normalize(vN), V));
  float fres = pow(1.0 - nv, 3.0);
  float cond = texture2D(uCondTex, vUv).r;
  vec2 dm = vUv * vec2(${PERIM.toFixed(1)}, ${(TANK_RIM_Y - TANK_BASE_Y).toFixed(1)}) / 7.0;
  vec2 id = floor(dm);
  vec2 f = fract(dm) - 0.5;
  float h = hash12(id);
  vec2 jitter = (vec2(hash12(id + 3.1), hash12(id + 7.7)) - 0.5) * 0.3;
  float drop = step(0.7, h) * smoothstep(0.42, 0.2, length(f + jitter));
  drop *= 1.0 - smoothstep(0.25, 0.8, max(fwidth(dm.x), fwidth(dm.y)));
  float edge = smoothstep(0.08, 0.3, cond) * smoothstep(0.7, 0.3, cond);
  float fogged = cond * 0.7 + drop * cond * 0.45 + drop * edge * 0.6;
  float rr = length(vWorld.xz) / ${SCALE.toFixed(1)};
  vec3 pool = uHallColor * (0.55 * exp(-rr * rr / 2.2) + 0.035);
  float hv = clamp((vWorld.y - ${TANK_BASE_Y.toFixed(1)}) / ${(TANK_RIM_Y - TANK_BASE_Y).toFixed(1)}, 0.0, 1.0);
  vec3 refl = uHallColor * (0.03 + 0.1 * smoothstep(0.55, 1.0, hv)) + vec3(0.02, 0.03, 0.035);
  vec3 col = mix(vec3(0.012, 0.03, 0.024), refl, fres) + pool * fogged * 0.3;
  float a = 0.03 + 0.5 * fres + 0.2 * fogged;
  gl_FragColor = vec4(col * (1.0 + uHallFlash * 4.0) * uMacro, a * uMacro);
}
`;

const METAL = `
varying vec3 vWorld;
varying vec2 vUv;
varying vec3 vN;
uniform vec3 uHallColor;
uniform float uMacro;
uniform float uHallFlash;
uniform vec3 uTint;
uniform sampler2D uRingTex;
uniform float uRows;
void main() {
  float rr = length(vWorld.xz) / ${SCALE.toFixed(1)};
  vec3 pool = uHallColor * (0.55 * exp(-rr * rr / 2.2) + 0.035);
  float lum = dot(pool, vec3(0.3, 0.6, 0.1));
  vec3 V = normalize(cameraPosition - vWorld);
  float spec = pow(max(dot(normalize(vN), V), 0.0), 6.0);
#ifdef RING
  vec4 t = texture2D(uRingTex, vUv);
  /* Engraved on the outside only; the inner face is plain brass. */
  if (!gl_FrontFacing) t.g = 0.0;
  vec3 brass = uTint * (0.55 + 0.6 * t.r);
  float row = mix(uRows, 1.0 - uRows, step(0.5, t.b));
  vec3 col = brass * (0.22 + lum * 1.5) + t.g * row * vec3(0.62, 0.5, 0.3) * (0.045 + lum * 1.4);
#else
  vec3 col = uTint * (0.25 + lum * 1.6 + 0.6 * spec);
#endif
  gl_FragColor = vec4(col * (1.0 + uHallFlash * 4.0) * uMacro, 1.0);
}
`;

const BEAD = `
varying vec3 vWorld;
varying vec3 vN;
uniform vec3 uSunColor;
uniform float uMacro;
uniform float uBeadGain;
void main() {
  gl_FragColor = vec4(uSunColor * uBeadGain * uMacro, 1.0);
}
`;

const GLOW_VERT = `
uniform float uSize;
varying vec2 vP;
void main() {
  vP = position.xy;
  vec4 mv = viewMatrix * modelMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  mv.xy += position.xy * uSize;
  gl_Position = projectionMatrix * mv;
}
`;

const GLOW = `
varying vec2 vP;
uniform vec3 uSunColor;
uniform float uMacro;
uniform float uBeadGain;
void main() {
  float r = length(vP);
  float a = exp(-r * r * 5.0) * 0.5 + exp(-r * 22.0) * 1.2;
  a *= smoothstep(1.0, 0.7, r);
  gl_FragColor = vec4(uSunColor * a * uBeadGain * 0.12 * uMacro, 1.0);
}
`;

function ringCanvas() {
  const W = 4096;
  const H = 128;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d');
  g.fillStyle = '#000';
  g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = 'lighter';
  /* R: brushed streaks. */
  for (let i = 0; i < 900; i++) {
    const x = Math.random() * W;
    g.fillStyle = 'rgba(255,0,0,' + (0.05 + Math.random() * 0.2).toFixed(3) + ')';
    g.fillRect(x, 0, 1 + Math.random() * 3, H);
  }
  const px = (doy) => (doy / 365) * W;
  /* G + B: engraving. Top row: the 24 solar terms. Bottom row: months. */
  g.fillStyle = 'rgba(0,255,0,0.4)';
  g.fillRect(0, 2, W, 2);
  g.fillRect(0, H - 4, W, 2);
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  for (const t of SOLAR_TERMS) {
    g.fillStyle = '#00ff00';
    g.fillRect(px(t[0]) - 1.5, 0, 3, 22);
    g.font = '600 44px "Songti SC", "STSong", "SimSun", "Noto Serif CJK SC", "Microsoft YaHei", serif';
    g.fillText(t[1], px(t[0] + 7.6), 46);
  }
  let start = 1;
  const mdays = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  for (let m = 0; m < 12; m++) {
    g.fillStyle = '#00ff00';
    g.fillRect(px(start) - 1.5, H - 20, 3, 20);
    g.fillStyle = '#00ff00';
    g.font = '500 34px Georgia, "Times New Roman", serif';
    g.fillText(MONTHS_EN[m], px(start + mdays[m] / 2), 92);
    g.fillStyle = 'rgba(0,0,255,0.9)';
    g.fillRect(px(start + mdays[m] / 2) - 140, 104, 280, 12);
    start += mdays[m];
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = 8;
  tex.colorSpace = THREE.NoColorSpace;
  return tex;
}

export class Tank {
  constructor(world) {
    this.group = new THREE.Group();
    const hq = world.height;
    const edgeY = (i, j) => hq[j * H_W + i] * H_QUANT;

    /* Strata section: from the plinth up to the terrain profile. */
    {
      const pos = [];
      const uv = [];
      const idx = [];
      let base = 0;
      for (const w of WALLS) {
        const n = Math.round(w.len / (H_STEP * 2));
        for (let t = 0; t <= n; t++) {
          const x = w.ax + ((w.bx - w.ax) * t) / n;
          const z = w.az + ((w.bz - w.az) * t) / n;
          let top;
          if (w.name === 'N') top = edgeY(t * 2, 0);
          else if (w.name === 'S') top = edgeY(H_W - 1 - t * 2, H_H - 1);
          else if (w.name === 'E') top = edgeY(H_W - 1, t * 2);
          else top = edgeY(0, H_H - 1 - t * 2);
          pos.push(x, top, z, x, TANK_BASE_Y, z);
          uv.push(t * H_STEP * 2, top, t * H_STEP * 2, TANK_BASE_Y);
          if (t < n) {
            const a = base + t * 2;
            idx.push(a, a + 1, a + 2, a + 2, a + 1, a + 3);
          }
        }
        base += (n + 1) * 2;
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      g.setIndex(idx);
      this.strata = new THREE.Mesh(g, new THREE.ShaderMaterial({
        vertexShader: VERT, fragmentShader: STRATA, side: THREE.DoubleSide,
        uniforms: { uHallColor: U.uHallColor, uHallFlash: U.uHallFlash, uMacro: U.uMacro, uNoiseTex: U.uNoiseTex },
      }));
      this.strata.frustumCulled = false;
      this.strata.renderOrder = -2;
      this.group.add(this.strata);
    }

    /* Glass: one quad per wall, sharing a condensation mask around the perimeter. */
    this.cond = new Float32Array(COND_W * COND_H).fill(0.4);
    this.condData = new Uint8Array(COND_W * COND_H);
    for (let k = 0; k < this.cond.length; k++) this.condData[k] = Math.round(this.cond[k] * 255);
    this.condTex = new THREE.DataTexture(this.condData, COND_W, COND_H, THREE.RedFormat, THREE.UnsignedByteType);
    this.condTex.minFilter = THREE.LinearFilter;
    this.condTex.magFilter = THREE.LinearFilter;
    this.condTex.wrapS = THREE.RepeatWrapping;
    this.condTex.needsUpdate = true;
    this.condTarget = 0.4;
    this.condDirty = true;
    this.glass = [];
    for (const w of WALLS) {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute([w.ax, TANK_BASE_Y, w.az, w.bx, TANK_BASE_Y, w.bz, w.bx, TANK_RIM_Y, w.bz, w.ax, TANK_RIM_Y, w.az], 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute([w.u0, 0, w.u1, 0, w.u1, 1, w.u0, 1], 2));
      g.setAttribute('normal', new THREE.Float32BufferAttribute([w.nx, 0, w.nz, w.nx, 0, w.nz, w.nx, 0, w.nz, w.nx, 0, w.nz], 3));
      g.setIndex([0, 1, 2, 0, 2, 3]);
      const m = new THREE.Mesh(g, new THREE.ShaderMaterial({
        vertexShader: VERT, fragmentShader: GLASS, transparent: true, depthWrite: false, side: THREE.DoubleSide,
        uniforms: { uCondTex: { value: this.condTex }, uHallColor: U.uHallColor, uHallFlash: U.uHallFlash, uMacro: U.uMacro },
      }));
      m.frustumCulled = false;
      m.layers.set(2);
      m.userData.wall = w;
      m.userData.center = new THREE.Vector3((w.ax + w.bx) / 2, 2200, (w.az + w.bz) / 2);
      this.glass.push(m);
      this.group.add(m);
    }

    /* Green glass edges: top rim and four corners. */
    {
      const t = 14;
      const mat = new THREE.ShaderMaterial({
        vertexShader: VERT, fragmentShader: METAL, defines: {},
        uniforms: { uHallColor: U.uHallColor, uMacro: U.uMacro, uHallFlash: U.uHallFlash, uTint: { value: new THREE.Vector3(0.035, 0.16, 0.115) }, uRingTex: { value: null }, uRows: { value: 1 } },
      });
      const add = (sx, sy, sz, x, y, z) => {
        const m = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), mat);
        m.position.set(x, y, z);
        m.frustumCulled = false;
        this.group.add(m);
      };
      add(X1 - X0 + t, t, t, 0, TANK_RIM_Y, Z0);
      add(X1 - X0 + t, t, t, 0, TANK_RIM_Y, Z1);
      add(t, t, Z1 - Z0 + t, X0, TANK_RIM_Y, 0);
      add(t, t, Z1 - Z0 + t, X1, TANK_RIM_Y, 0);
      for (const [x, z] of [[X0, Z0], [X1, Z0], [X0, Z1], [X1, Z1]]) add(t, TANK_RIM_Y - TANK_BASE_Y, t, x, (TANK_RIM_Y + TANK_BASE_Y) / 2, z);
    }

    /* Sun arc: the daily circle, tilted by the season, with the bead on it. */
    {
      const brass = new THREE.ShaderMaterial({
        vertexShader: VERT, fragmentShader: METAL,
        uniforms: { uHallColor: U.uHallColor, uMacro: U.uMacro, uHallFlash: U.uHallFlash, uTint: { value: new THREE.Vector3(0.36, 0.27, 0.13) }, uRingTex: { value: null }, uRows: { value: 1 } },
      });
      this.arc = new THREE.Mesh(new THREE.TorusGeometry(ARC_R, 0.0034 * SCALE, 8, 180), brass);
      this.arc.rotation.x = (LATITUDE_DEG * Math.PI) / 180 + Math.PI;
      this.arc.frustumCulled = false;
      this.group.add(this.arc);
      this.beadGain = { value: 1 };
      this.bead = new THREE.Mesh(new THREE.SphereGeometry(0.019 * SCALE, 20, 14), new THREE.ShaderMaterial({
        vertexShader: VERT, fragmentShader: BEAD,
        uniforms: { uSunColor: U.uSunColor, uMacro: U.uMacro, uBeadGain: this.beadGain },
      }));
      this.bead.frustumCulled = false;
      this.group.add(this.bead);
      const quad = new THREE.BufferGeometry();
      quad.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
      quad.setIndex([0, 1, 2, 0, 2, 3]);
      this.glow = new THREE.Mesh(quad, new THREE.ShaderMaterial({
        vertexShader: GLOW_VERT, fragmentShader: GLOW, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending,
        uniforms: { uSunColor: U.uSunColor, uMacro: U.uMacro, uBeadGain: this.beadGain, uSize: { value: 0.2 * SCALE } },
      }));
      this.glow.frustumCulled = false;
      this.glow.renderOrder = 8;
      this.glow.layers.set(2);
      this.group.add(this.glow);
    }

    /* Season ring: a brass band engraved with the solar terms and the months. */
    {
      this.ringTex = ringCanvas();
      this.ringRows = { value: 1 };
      this.ring = new THREE.Mesh(
        new THREE.CylinderGeometry(RING_R, RING_R, RING_Y1 - RING_Y0, 180, 1, true),
        new THREE.ShaderMaterial({
          vertexShader: VERT, fragmentShader: METAL, defines: { RING: 1 }, side: THREE.DoubleSide,
          uniforms: { uHallColor: U.uHallColor, uMacro: U.uMacro, uHallFlash: U.uHallFlash, uTint: { value: new THREE.Vector3(0.17, 0.125, 0.065) }, uRingTex: { value: this.ringTex }, uRows: this.ringRows },
        }),
      );
      this.ring.position.y = (RING_Y0 + RING_Y1) / 2;
      this.ring.frustumCulled = false;
      this.group.add(this.ring);
      const tri = new THREE.BufferGeometry();
      tri.setAttribute('position', new THREE.Float32BufferAttribute([0, RING_Y0 - 30, RING_R + 60, -170, RING_Y0 - 30, RING_R + 430, 170, RING_Y0 - 30, RING_R + 430], 3));
      tri.setAttribute('normal', new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0], 3));
      this.index = new THREE.Mesh(tri, new THREE.ShaderMaterial({
        vertexShader: VERT, fragmentShader: METAL, side: THREE.DoubleSide,
        uniforms: { uHallColor: U.uHallColor, uMacro: U.uMacro, uHallFlash: U.uHallFlash, uTint: { value: new THREE.Vector3(0.75, 0.56, 0.26) }, uRingTex: { value: null }, uRows: { value: 1 } },
      }));
      this.index.frustumCulled = false;
      this.group.add(this.index);
    }
    this.sunDir = new THREE.Vector3(0, 1, 0);
    this.beadPos = new THREE.Vector3();
  }

  /* Where the bead sits for an hour; also used to turn a drag into a time. */
  beadFor(hour, out) {
    const s = sunDirection(this.doy, hour);
    return out.set(ARC_CENTER.x + ARC_R * s[0], ARC_CENTER.y + ARC_R * s[1], ARC_CENTER.z + ARC_R * s[2]);
  }

  setRingRows(zh) {
    this.ringRows.value = zh ? 1 : 0.45;
  }

  update(doy, hour, camera, dt, weather) {
    this.doy = doy;
    const dec = (declination(doy) * Math.PI) / 180;
    const lat = (LATITUDE_DEG * Math.PI) / 180;
    const pole = new THREE.Vector3(0, Math.sin(lat), -Math.cos(lat));
    this.arc.scale.setScalar(Math.cos(dec));
    this.arc.position.copy(ARC_CENTER).addScaledVector(pole, ARC_R * Math.sin(dec));
    const s = sunDirection(doy, hour);
    this.sunDir.set(s[0], s[1], s[2]);
    this.beadFor(hour, this.beadPos);
    this.bead.position.copy(this.beadPos);
    this.glow.position.copy(this.beadPos);
    const up = Math.min(1, Math.max(0, (s[1] + 0.02) / 0.1));
    this.beadGain.value = up;
    this.bead.visible = up > 0.01;
    this.glow.visible = up > 0.01;
    this.ring.rotation.y = -(2 * Math.PI * (doy + 7.6)) / 365;

    /* Near walls are drawn after everything inside the tank. */
    for (const m of this.glass) {
      const w = m.userData.wall;
      const facing = (camera.position.x - m.userData.center.x) * w.nx + (camera.position.z - m.userData.center.z) * w.nz;
      m.renderOrder = facing > 0 ? 5 : 1;
    }

    /* Condensation creeps back; rain, night and fog thicken it. */
    if (weather) this.condTarget = Math.min(1, 0.38 + 0.3 * weather.rain + 0.22 * weather.night + 0.25 * weather.fog);
    const a = 1 - Math.exp(-dt / 22);
    let changed = false;
    for (let k = 0; k < this.cond.length; k++) {
      const v = this.cond[k];
      if (Math.abs(this.condTarget - v) > 0.002) {
        const nv = v + (this.condTarget - v) * a;
        this.cond[k] = nv;
        this.condData[k] = nv * 255;
        changed = true;
      }
    }
    if (changed || this.condDirty) {
      this.condTex.needsUpdate = true;
      this.condDirty = false;
    }
  }

  /* Clear the glass around a point given in mask coordinates. */
  wipe(u, v, ru, rv) {
    const cx = u * COND_W;
    const cy = v * COND_H;
    const rx = Math.max(2, ru * COND_W);
    const ry = Math.max(1.5, rv * COND_H);
    for (let j = Math.max(0, Math.floor(cy - ry)); j <= Math.min(COND_H - 1, Math.ceil(cy + ry)); j++) {
      for (let i = Math.floor(cx - rx); i <= Math.ceil(cx + rx); i++) {
        const dx = (i - cx) / rx;
        const dy = (j - cy) / ry;
        if (dx * dx + dy * dy > 1) continue;
        const k = j * COND_W + (((i % COND_W) + COND_W) % COND_W);
        this.cond[k] = 0;
        this.condData[k] = 0;
      }
    }
    this.condDirty = true;
  }

  /* Which wall does a ray hit, and where on the condensation mask? */
  wallHit(origin, dir) {
    let best = null;
    for (const w of WALLS) {
      const denom = dir.x * w.nx + dir.z * w.nz;
      if (Math.abs(denom) < 1e-6) continue;
      const t = ((w.ax - origin.x) * w.nx + (w.az - origin.z) * w.nz) / denom;
      if (t <= 0) continue;
      const x = origin.x + dir.x * t;
      const y = origin.y + dir.y * t;
      const z = origin.z + dir.z * t;
      if (y < TANK_BASE_Y || y > TANK_RIM_Y) continue;
      const along = w.nx !== 0 ? (z - w.az) * Math.sign(w.bz - w.az) : (x - w.ax) * Math.sign(w.bx - w.ax);
      if (along < 0 || along > w.len) continue;
      if (!best || t < best.t) best = { t, wall: w, x, y, z, u: w.u0 + (along / w.len) * (w.u1 - w.u0), v: (y - TANK_BASE_Y) / (TANK_RIM_Y - TANK_BASE_Y) };
    }
    return best;
  }

  setVisible(v) {
    this.group.visible = v;
  }
}

export { WALLS };
