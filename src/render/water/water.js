// Water that needs geometry: waterfalls (ribbons down the cliff, lit white
// water), river surfaces inside the tank (ribbons along the D8 channels,
// width from the simulated discharge), and rain or snow falling around the
// camera when it flies under a cloud.

import * as THREE from 'three';
import { X0, Z0, X1, Z1, SIM_W, SIM_H, SIM_CELL, SCALE, H_W, H_H, H_STEP, H_QUANT } from '../../core/config.js';
import { U, lightUniforms } from '../uniforms.js';
import { NOISE, LIGHT } from '../glsl.js';
import { DEFAULT_PARAMS } from '../../sim/kernel.js';

const FALL_STEP = 8; // metres between ribbon samples
const FALL_CLEAR = 5; // metres a ribbon keeps from the rock

/* Height of the rendered terrain mesh at a grid position, for a mesh step of s cells.
   The mesh splits every cell along the same diagonal, so this is what the depth buffer sees. */
function meshHeight(hq, fx, fz, s) {
  const i0 = Math.floor(fx / s) * s;
  const j0 = Math.floor(fz / s) * s;
  const tx = (fx - i0) / s;
  const tz = (fz - j0) / s;
  const i1 = Math.min(H_W - 1, i0 + s);
  const j1 = Math.min(H_H - 1, j0 + s);
  const a = hq[j0 * H_W + i0] * H_QUANT;
  const b = hq[j0 * H_W + i1] * H_QUANT;
  const c = hq[j1 * H_W + i0] * H_QUANT;
  const d = hq[j1 * H_W + i1] * H_QUANT;
  return tx + tz <= 1 ? a + (b - a) * tx + (c - a) * tz : d + (c - d) * (1 - tx) + (b - d) * (1 - tz);
}

/* Running maximum, then running mean: never below the input, but without the kinks. */
function smoothMax(arr, wMax, wMean) {
  const n = arr.length;
  const mx = new Float32Array(n);
  for (let j = 0; j < n; j++) {
    let m = -Infinity;
    for (let k = Math.max(0, j - wMax); k <= Math.min(n - 1, j + wMax); k++) m = Math.max(m, arr[k]);
    mx[j] = m;
  }
  const out = new Float32Array(n);
  for (let j = 0; j < n; j++) {
    let s = 0;
    let c = 0;
    for (let k = Math.max(0, j - wMean); k <= Math.min(n - 1, j + wMean); k++) { s += mx[k]; c++; }
    out[j] = s / c;
  }
  return out;
}

const FALL_VERT = `
attribute vec3 aTangent;
attribute vec4 aInfo;
attribute float aLayer;
attribute vec2 aDrop;
uniform float uFlow[12];
uniform float uPixelAngle;
uniform float uMacro;
varying vec3 vWorld;
varying vec3 vTangent;
varying vec4 vInfo;
varying float vQ;
varying float vLayer;
varying vec3 vFall;
varying vec2 vDrop;
void main() {
  int fi = int(aInfo.w + 0.5);
  float q = uFlow[fi];
  float strength = smoothstep(0.015, 0.25, q);
  float wPhys = clamp(4.2 * sqrt(q), 0.6, 26.0);
  vec3 toCam = cameraPosition - position;
  float dist = length(toCam);
  float wMin = dist * uPixelAngle * (1.5 + 3.3 * strength) * mix(0.7, 1.0, uMacro);
  vec3 side = cross(aTangent, toCam);
  float sl = length(side);
  side = sl > 1e-4 ? side / sl : vec3(1.0, 0.0, 0.0);
  // Layer 0 is the body of the fall, 1 a fast narrow core in front, 2 a wide soft veil against the rock.
  // Every layer spreads on the way down: narrow and glassy at the brink, a broad plume at the foot.
  float f = clamp(aDrop.x, 0.0, 1.0);
  float wk = aLayer < 0.5 ? mix(0.78, 1.3, f) : (aLayer < 1.5 ? mix(0.4, 0.72, f) : mix(1.0, 2.8, f));
  float body = 0.5 * max(wPhys, wMin);
  vec3 p = position + side * aInfo.x * body * wk;
  p += vec3(aTangent.x, 0.0, aTangent.z) * (aLayer < 0.5 ? 0.0 : (aLayer < 1.5 ? 1.6 : -0.8));
  vWorld = p;
  vTangent = aTangent;
  vInfo = aInfo;
  vQ = q;
  vLayer = aLayer;
  // Half-width of this layer, half-width of the body, distance to the camera.
  vFall = vec3(body * wk, body, dist);
  vDrop = aDrop;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
`;

const FALL_FRAG = `
varying vec3 vWorld;
varying vec3 vTangent;
varying vec4 vInfo;
varying float vQ;
varying float vLayer;
varying vec3 vFall;
varying vec2 vDrop;
uniform vec4 uTankRect;
uniform sampler2D uNoiseTex;
${NOISE}
${LIGHT}
void main() {
  float strength = smoothstep(0.015, 0.25, vQ);
  float core = step(0.5, vLayer) * (1.0 - step(1.5, vLayer));
  float veil = step(1.5, vLayer);
  float u = vInfo.x;
  float px = vFall.z * uPixelAngle;
  float rel = vFall.x / max(vFall.y, 1e-3);
  float bodyW = 2.0 * vFall.y;
  // Time of free fall from the brink of this drop: the strands stretch as the water accelerates.
  float tau = sqrt(max(vDrop.y, 0.0) * 0.204);
  float t = uTime * (0.5 + 0.5 * strength) * (1.0 + 0.6 * core) * (1.0 - 0.45 * veil);
  float sx = u * rel * 0.14 + 0.11 + vLayer * 0.37;
  float s1 = texture2D(uNoiseTex, vec2(sx, (tau - t) * 0.045)).r;
  float s2 = texture2D(uNoiseTex, vec2(sx * 3.6 + 0.5, (tau - t) * 0.16)).g;
  // Strands finer than a pixel melt into their mean, so a distant fall is a clean white ribbon.
  // The noise lattice is 1/32 of the texture wide; the body spans 9 cells of s1 and 32 of s2.
  float a1 = smoothstep(0.2, 0.6, px / (bodyW * 0.11));
  float a2 = smoothstep(0.2, 0.6, px / (bodyW * 0.03));
  s1 = mix(s1, 0.62, a1);
  s2 = mix(s2, 0.5, a2);
  float strands = smoothstep(0.2 + 0.5 * (1.0 - strength), 0.78, s1 * 0.6 + s2 * 0.4);
  // Glassy sheet at the brink, breaking into strands below it.
  strands = mix(mix(0.9, strands, smoothstep(0.0, 0.15, vDrop.x)), 0.9, a1 * strength);
  float edge = 1.0 - smoothstep(0.3 + 0.3 * s1, 1.0, abs(u));
  float reach = mix(0.5, 1.0, smoothstep(0.03, 0.6, vQ));
  float breakup = 1.0 - smoothstep(reach - 0.3, reach, vInfo.z) * (1.0 - strength) * 0.9;
  float alpha = strands * edge * breakup * mix(0.5, 0.97, strength);
  alpha = mix(alpha, strands * edge * breakup * mix(0.3, 0.85, strength), core);
  alpha = mix(alpha, edge * breakup * mix(0.1, 0.42, strength) * (0.55 + 0.45 * s1) * smoothstep(0.0, 0.12, vDrop.x), veil);
  if (alpha < 0.01) discard;
  vec2 uv = (vWorld.xz - uTankRect.xy) * uTankRect.zw;
  vec3 toCam = normalize(cameraPosition - vWorld);
  // A plume scatters light from every side: it is sunlit when the cliff it falls down faces the sun.
  vec3 F = normalize(vec3(vTangent.x, 0.0, vTangent.z) + vec3(1e-4, 0.0, 0.0));
  float ndl = 0.35 + 0.65 * clamp(dot(F, uSunDir) * 0.6 + 0.5, 0.0, 1.0);
  float back = pow(max(dot(-toCam, uSunDir), 0.0), 4.0);
  float sh = sunShadow(vWorld, uv, vec3(0.0, 1.0, 0.0));
  float cs = cloudShadow(vWorld);
  vec3 col = vec3(0.84, 0.87, 0.9) * (uSunColor * (ndl + 0.6 * back) * sh * cs + ambientLight(vec3(0.0, 0.4, 0.0)) * 2.3 + uMoonColor * 1.6);
  if (uMacro < 0.5) col = aerial(col, vWorld);
  gl_FragColor = vec4(col * uExposure, alpha);
}
`;

const MIST_VERT = `
attribute vec3 aBase;
attribute vec4 aSeed;
attribute float aFall;
attribute float aScale;
uniform float uFlow[12];
uniform float uPixelAngle;
uniform float uMacro;
uniform float uTime;
varying vec2 vUv;
varying float vA;
varying vec3 vWorld;
void main() {
  int fi = int(aFall + 0.5);
  float strength = smoothstep(0.04, 1.1, uFlow[fi]);
  float life = fract(uTime * (0.035 + 0.03 * aSeed.x) + aSeed.y);
  float ang = aSeed.z * 6.2831853;
  // The spray of a tall drop billows higher and wider than that of a short step.
  float spread = (4.0 + 10.0 * aSeed.w) * (0.3 + life) * aScale;
  vec3 c = aBase + vec3(cos(ang), 0.0, sin(ang)) * spread;
  c.y += 2.0 + 16.0 * life * (0.5 + aSeed.x) * aScale;
  float size = (4.0 + 13.0 * life) * (0.7 + 0.6 * aSeed.w) * mix(1.0, aScale, 0.75);
  vec3 toCam = cameraPosition - c;
  float dist = length(toCam);
  float s = max(size, dist * uPixelAngle * (2.0 + 5.0 * strength));
  vec3 dir = toCam / max(dist, 1e-3);
  vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), dir));
  vec3 up = cross(dir, right);
  vec3 p = c + (right * position.x + up * position.y) * s;
  vUv = position.xy;
  vWorld = p;
  vA = strength * smoothstep(0.0, 0.12, life) * (1.0 - life) * mix(0.3, 0.4, uMacro) / aScale;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
`;

const MIST_FRAG = `
varying vec2 vUv;
varying float vA;
varying vec3 vWorld;
uniform vec4 uTankRect;
uniform sampler2D uNoiseTex;
${NOISE}
${LIGHT}
void main() {
  float d = length(vUv);
  float n = texture2D(uNoiseTex, vUv * 0.21 + vec2(vWorld.x, vWorld.z) * 0.004 + uTime * 0.01).r;
  float a = (1.0 - smoothstep(0.15, 1.0, d)) * (0.55 + 0.45 * n) * vA;
  if (a < 0.004) discard;
  vec2 uv = (vWorld.xz - uTankRect.xy) * uTankRect.zw;
  float sh = sunShadow(vWorld, uv, vec3(0.0, 1.0, 0.0));
  float cs = cloudShadow(vWorld);
  vec3 col = vec3(0.8, 0.82, 0.85) * (uSunColor * 0.55 * sh * cs + ambientLight(vec3(0.0, 1.0, 0.0)) * 1.7 + uMoonColor * 1.4);
  if (uMacro < 0.5) col = aerial(col, vWorld);
  gl_FragColor = vec4(col * uExposure, a);
}
`;

const RIVER_VERT = `
attribute vec3 aCenter;
attribute vec3 aDir;
attribute vec3 aSide;
attribute float aSlope;
uniform sampler2D uSimA;
uniform float uLogMax;
uniform float uQRef;
varying vec3 vWorld;
varying float vSide;
varying float vQ;
varying vec2 vFlow;
varying float vSlope;
void main() {
  float lq = texture2D(uSimA, aSide.yz).a;
  float q = (exp(lq * uLogMax) - 1.0) * uQRef;
  float w = clamp(6.0 * sqrt(q), 0.0, 30.0) * 0.5;
  vec3 p = aCenter + vec3(-aDir.z, 0.0, aDir.x) * aSide.x * w + vec3(0.0, 0.35, 0.0);
  vWorld = p;
  vSide = aSide.x;
  vQ = q;
  vFlow = aDir.xz;
  vSlope = aSlope;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
`;

const RIVER_FRAG = `
varying vec3 vWorld;
varying float vSide;
varying float vQ;
varying vec2 vFlow;
varying float vSlope;
uniform vec4 uTankRect;
uniform sampler2D uSimB;
uniform sampler2D uNoiseTex;
uniform vec3 uSkyZenith;
uniform vec3 uSkyHorizon;
uniform float uAirTemp;
${NOISE}
${LIGHT}
void main() {
  // A trickle is left to the wet sheen on the ground; the ribbon starts where there is a stream.
  float edge = (1.0 - smoothstep(0.55, 1.0, abs(vSide))) * smoothstep(0.03, 0.35, vQ);
  if (edge < 0.01) discard;
  vec2 uv = (vWorld.xz - uTankRect.xy) * uTankRect.zw;
  vec3 V = normalize(cameraPosition - vWorld);
  vec2 fd = normalize(vFlow + vec2(1e-4));
  vec2 fp = vec2(dot(vWorld.xz, fd), dot(vWorld.xz, vec2(-fd.y, fd.x)));
  float speed = 0.2 + 0.25 * min(1.0, sqrt(vQ) * 0.4);
  float px = length(cameraPosition - vWorld) * uPixelAngle;
  float rip = 1.0 - smoothstep(0.05, 0.5, px);
  float n1 = texture2D(uNoiseTex, fp / vec2(15.0, 9.0) + vec2(-uTime * speed, 0.0)).r;
  // Foam is drawn out along the current, and melts into its mean when it is finer than a pixel.
  float n2 = mix(0.5, texture2D(uNoiseTex, fp / vec2(7.0, 2.2) + vec2(-uTime * speed * 2.0, 0.3)).g, 1.0 - smoothstep(0.5, 2.0, px / 2.2));
  vec3 N = normalize(vec3(((n1 - 0.5) * 0.4 + (n2 - 0.5) * 0.25) * rip, 1.0, (n2 - 0.5) * 0.4 * rip));
  float fres = 0.02 + 0.98 * pow(1.0 - max(dot(N, V), 0.0), 5.0);
  vec3 R = reflect(-V, N);
  float sa = max(dot(normalize(R.xz + vec2(1e-4)), normalize(uSunDir.xz + vec2(1e-4))), 0.0);
  vec3 skyRefl = mix(mix(uFogAnti, uFogSun, sa * sa), uSkyZenith, pow(clamp(R.y, 0.0, 1.0), 0.6));
  float sh = sunShadow(vWorld, uv, vec3(0.0, 1.0, 0.0));
  float cs = cloudShadow(vWorld);
  vec3 Hh = normalize(V + uSunDir);
  float spec = pow(max(dot(N, Hh), 0.0), 240.0) * sh * cs;
  vec3 body = vec3(0.012, 0.024, 0.02) * (uSunColor * 0.5 * sh * cs + ambientLight(vec3(0.0, 1.0, 0.0)));
  float foam = smoothstep(0.6, 0.9, n1 * 0.6 + n2 * 0.5) * smoothstep(0.5, 3.0, vQ) * 0.45;
  // Whitewater where the channel is steep and the discharge is high: streaks with dark water between them.
  float rapid = smoothstep(0.035, 0.11, vSlope) * smoothstep(0.25, 1.6, vQ);
  foam = clamp(foam + rapid * smoothstep(0.3, 0.75, n2 * 0.75 + n1 * 0.35), 0.0, 1.0);
  vec3 col = mix(body, skyRefl * 0.85, fres * 0.7) + uSunColor * spec * 7.0 + vec3(0.62, 0.65, 0.68) * foam * (uSunColor * sh * cs * 0.7 + ambientLight(vec3(0.0, 1.0, 0.0)) * 1.4);
  /* Rain rings on the surface. */
  float rain = texture2D(uSimB, uv).g * smoothstep(0.0, 1.5, uAirTemp - 0.0065 * (vWorld.y - 1200.0));
  if (rain > 0.02) {
    vec2 g = vWorld.xz / 2.2;
    vec2 id = floor(g);
    vec2 f = fract(g) - 0.5;
    float ph = fract(uTime * 1.3 + hash12(id) * 7.0);
    float ring = smoothstep(0.06, 0.0, abs(length(f) - ph * 0.45)) * (1.0 - ph);
    col += vec3(0.5, 0.55, 0.6) * ring * rain * 0.35 * (uSunColor * sh + ambientLight(vec3(0.0, 1.0, 0.0)));
  }
  col = aerial(col, vWorld);
  gl_FragColor = vec4(col * uExposure, edge);
}
`;

const RAIN_VERT = `
attribute vec3 aSeed;
uniform float uTime;
uniform vec3 uBox;
uniform float uSpeed;
uniform float uLength;
uniform float uPixelAngle;
uniform vec2 uWind;
varying float vA;
void main() {
  vec3 p = aSeed * uBox;
  p.y -= uTime * uSpeed * (0.85 + 0.3 * aSeed.x);
  p.xz += uWind * uTime;
  p = mod(p - cameraPosition, uBox) - uBox * 0.5 + cameraPosition;
  vec3 fall = normalize(vec3(uWind.x, -uSpeed, uWind.y));
  vec3 toCam = cameraPosition - p;
  vec3 side = normalize(cross(fall, toCam));
  float dist = length(toCam);
  float w = max(0.012, dist * uPixelAngle * 0.7);
  vec3 q = p - fall * position.y * uLength * (0.7 + 0.6 * aSeed.z) + side * position.x * w;
  vA = (1.0 - smoothstep(uBox.x * 0.3, uBox.x * 0.5, dist)) * (0.5 + 0.5 * aSeed.y) * smoothstep(0.8, 3.5, dist);
  gl_Position = projectionMatrix * viewMatrix * vec4(q, 1.0);
}
`;

const RAIN_FRAG = `
varying float vA;
uniform vec3 uTint;
uniform float uGain;
void main() {
  gl_FragColor = vec4(uTint, vA * uGain);
}
`;

export class Water {
  constructor(world, quality) {
    this.group = new THREE.Group();
    const falls = world.meta.waterfalls.list.filter((w) => w.path);
    this.fallIds = falls.map((f) => f.id);
    this.flow = new Float32Array(12);

    /* Waterfalls. */
    {
      const pos = [];
      const tan = [];
      const info = [];
      const layer = [];
      const drop = [];
      const idx = [];
      let base = 0;
      const terrain = world.terrain;
      const hq = terrain.hq;
      /* Highest of the bilinear field and the two finest meshes: what can hide a ribbon. */
      const surf = (x, z) => {
        let fx = (x - X0) / H_STEP;
        let fz = (z - Z0) / H_STEP;
        if (fx < 0) fx = 0;
        else if (fx > H_W - 1.0001) fx = H_W - 1.0001;
        if (fz < 0) fz = 0;
        else if (fz > H_H - 1.0001) fz = H_H - 1.0001;
        return Math.max(terrain.heightAt(x, z), meshHeight(hq, fx, fz, 1), meshHeight(hq, fx, fz, 2));
      };
      falls.forEach((f, fi) => {
        const pts = f.path.map((p) => new THREE.Vector3(p[0], p[1], p[2]));
        /* Sub-sample the path, remembering which way is "out of the cliff" at every sample. */
        const raw = [];
        const out = [];
        for (let i = 0; i < pts.length - 1; i++) {
          const a = pts[i];
          const b = pts[i + 1];
          const t = new THREE.Vector3().subVectors(b, a);
          const n = Math.max(1, Math.ceil(t.length() / FALL_STEP));
          t.normalize();
          let ox = t.x;
          let oz = t.z;
          const hl = Math.hypot(ox, oz);
          if (hl > 0.12) {
            ox /= hl;
            oz /= hl;
          } else if (out.length) {
            ox = out[out.length - 1][0];
            oz = out[out.length - 1][1];
          } else {
            ox = 0;
            oz = 1;
          }
          for (let k = 0; k < n; k++) {
            raw.push(new THREE.Vector3().lerpVectors(a, b, k / n));
            out.push([ox, oz]);
          }
        }
        raw.push(pts[pts.length - 1].clone());
        out.push(out[out.length - 1]);
        const N = raw.length;
        /* Push every sample out of the cliff (and, on gentle ground, up) until it clears the rock. */
        const needD = new Float32Array(N);
        const needL = new Float32Array(N);
        for (let j = 0; j < N; j++) {
          const p = raw[j];
          const ox = out[j][0];
          const oz = out[j][1];
          let d = 3.5;
          let gap = 0;
          let ny = 1;
          let prev = -Infinity;
          for (;;) {
            const x = p.x + ox * d;
            const z = p.z + oz * d;
            ny = Math.max(0.25, terrain.normalAt(x, z, 6)[1]);
            gap = Infinity;
            for (let k = 0; k <= 8; k += 4) gap = Math.min(gap, p.y + 2.5 - surf(x + ox * k, z + oz * k));
            if (gap * ny >= FALL_CLEAR || d >= 14 || gap - prev < 0.4) break;
            prev = gap;
            d += 1;
          }
          needD[j] = d;
          needL[j] = gap * ny >= FALL_CLEAR ? 2.5 : Math.max(2.5, FALL_CLEAR / ny + 2.5 - gap);
        }
        const dS = smoothMax(needD, 3, 2);
        const lS = smoothMax(needL, 3, 2);
        const P = raw.map((p, j) => new THREE.Vector3(p.x + out[j][0] * dS[j], p.y + lS[j], p.z + out[j][1] * dS[j]));
        const arc = new Float32Array(N);
        for (let j = 1; j < N; j++) arc[j] = arc[j - 1] + P[j].distanceTo(P[j - 1]);
        /* Progress and distance within the drop that each sample belongs to. */
        const drops = [];
        if (f.brink && f.base) drops.push([new THREE.Vector3(f.brink.x, f.brink.y, f.brink.z), new THREE.Vector3(f.base.x, f.base.y, f.base.z)]);
        for (const st of f.lowerSteps || []) drops.push([new THREE.Vector3(st.brink.x, st.brink.y, st.brink.z), new THREE.Vector3(st.base.x, st.base.y, st.base.z)]);
        if (f.foot) drops.push([pts[Math.max(0, pts.length - 4)], new THREE.Vector3(f.foot.x, f.foot.y, f.foot.z)]);
        const nearest = (q) => {
          let b = 0;
          let bd = Infinity;
          for (let j = 0; j < N; j++) {
            const dd = P[j].distanceTo(q);
            if (dd < bd) {
              bd = dd;
              b = j;
            }
          }
          return b;
        };
        const prog = new Float32Array(N);
        const since = new Float32Array(N);
        let prevEnd = -1;
        for (const [a, b] of drops) {
          const ia = nearest(a);
          const ib = Math.min(N - 1, Math.max(ia + 1, nearest(b)));
          for (let j = Math.max(0, prevEnd + 1); j < ia; j++) {
            const before = prevEnd >= 0 && j <= (prevEnd + ia) / 2;
            prog[j] = before ? 1 : 0;
            since[j] = before ? arc[j] - arc[prevEnd] : 0;
          }
          for (let j = ia; j <= ib; j++) {
            prog[j] = (j - ia) / (ib - ia);
            since[j] = arc[j] - arc[ia];
          }
          prevEnd = ib;
        }
        for (let j = Math.max(0, prevEnd + 1); j < N; j++) {
          prog[j] = 1;
          since[j] = arc[j] - arc[prevEnd];
        }
        const progS = smoothMax(prog, 0, 2);
        const T = new THREE.Vector3();
        for (let j = 0; j < N; j++) {
          T.subVectors(P[Math.min(N - 1, j + 1)], P[Math.max(0, j - 1)]).normalize();
          for (let L = 0; L < 3; L++) {
            for (const s of [-1, 1]) {
              pos.push(P[j].x, P[j].y, P[j].z);
              tan.push(T.x, T.y, T.z);
              info.push(s, arc[j], j / (N - 1), fi);
              layer.push(L);
              drop.push(progS[j], since[j]);
            }
            if (j < N - 1) {
              const k = base + (j * 3 + L) * 2;
              idx.push(k, k + 1, k + 6, k + 6, k + 1, k + 7);
            }
          }
        }
        base += N * 6;
      });
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute('aTangent', new THREE.Float32BufferAttribute(tan, 3));
      g.setAttribute('aInfo', new THREE.Float32BufferAttribute(info, 4));
      g.setAttribute('aLayer', new THREE.Float32BufferAttribute(layer, 1));
      g.setAttribute('aDrop', new THREE.Float32BufferAttribute(drop, 2));
      g.setIndex(idx);
      this.fallMesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
        vertexShader: FALL_VERT, fragmentShader: FALL_FRAG, transparent: true, depthWrite: false, side: THREE.DoubleSide,
        uniforms: Object.assign({ uFlow: { value: this.flow }, uTankRect: U.uTankRect, uNoiseTex: U.uNoiseTex }, lightUniforms()),
      }));
      this.fallMesh.frustumCulled = false;
      this.fallMesh.renderOrder = 1;
      this.fallMesh.layers.set(2);
      this.group.add(this.fallMesh);
    }

    /* Mist where a fall lands. */
    {
      const base = [];
      const seed = [];
      const fall = [];
      const scale = [];
      let s = 987654321;
      const rnd = () => {
        s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
        return s / 4294967296;
      };
      const spots = [];
      falls.forEach((f, fi) => {
        const pts = f.path.map((p) => new THREE.Vector3(p[0], p[1], p[2]));
        const out = (a, b) => {
          const d = new THREE.Vector3(b.x - a.x, 0, b.z - a.z);
          return d.lengthSq() > 1 ? d.normalize() : new THREE.Vector3(0, 0, 1);
        };
        const drops = [];
        if (f.brink && f.base) drops.push([new THREE.Vector3(f.brink.x, f.brink.y, f.brink.z), new THREE.Vector3(f.base.x, f.base.y, f.base.z)]);
        for (const st of f.lowerSteps || []) drops.push([new THREE.Vector3(st.brink.x, st.brink.y, st.brink.z), new THREE.Vector3(st.base.x, st.base.y, st.base.z)]);
        if (f.foot) drops.push([pts[Math.max(0, pts.length - 4)], new THREE.Vector3(f.foot.x, f.foot.y, f.foot.z)]);
        for (const [a, b] of drops) {
          // A 420 m drop throws up a plume several times the size of a 60 m step's.
          const sc = Math.min(3, Math.max(0.6, (a.y - b.y) / 150));
          const c = b.clone().addScaledVector(out(a, b), 7 + 4 * sc);
          c.y += 2;
          for (let k = 0; k < Math.round(5 * sc); k++) {
            base.push(c.x, c.y, c.z);
            seed.push(rnd(), rnd(), rnd(), rnd());
            fall.push(fi);
            scale.push(sc);
          }
          spots.push({ fi, p: c.clone() });
        }
      });
      this.mistSpots = spots;
      const g = new THREE.InstancedBufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
      g.setIndex([0, 1, 2, 0, 2, 3]);
      g.setAttribute('aBase', new THREE.InstancedBufferAttribute(new Float32Array(base), 3));
      g.setAttribute('aSeed', new THREE.InstancedBufferAttribute(new Float32Array(seed), 4));
      g.setAttribute('aFall', new THREE.InstancedBufferAttribute(new Float32Array(fall), 1));
      g.setAttribute('aScale', new THREE.InstancedBufferAttribute(new Float32Array(scale), 1));
      g.instanceCount = fall.length;
      this.mist = new THREE.Mesh(g, new THREE.ShaderMaterial({
        vertexShader: MIST_VERT, fragmentShader: MIST_FRAG, transparent: true, depthWrite: false,
        uniforms: Object.assign({ uFlow: { value: this.flow }, uTankRect: U.uTankRect, uNoiseTex: U.uNoiseTex }, lightUniforms()),
      }));
      this.mist.frustumCulled = false;
      this.mist.renderOrder = 2;
      this.mist.layers.set(2);
      this.group.add(this.mist);
    }

    /* River ribbons along the D8 channels (upstream area >= 0.2 km2). */
    {
      const d8 = world.d8;
      const acc = world.acc;
      const terrain = world.terrain;
      const N = SIM_W * SIM_H;
      const chan = new Uint8Array(N);
      const upCount = new Uint8Array(N);
      const up = new Int32Array(N).fill(-1);
      const down = new Int32Array(N).fill(-1);
      const D8X = [1, 1, 0, -1, -1, -1, 0, 1];
      const D8Z = [0, 1, 1, 1, 0, -1, -1, -1];
      for (let k = 0; k < N; k++) {
        if (acc[k] < 0.2e6) continue;
        chan[k] = 1;
        const code = d8[k];
        if (code >= 1 && code <= 8) {
          const i = k % SIM_W;
          const j = (k - i) / SIM_W;
          const d = (j + D8Z[code - 1]) * SIM_W + i + D8X[code - 1];
          if (d >= 0 && d < N && chan[d]) {
            down[k] = d;
            up[d] = k;
            upCount[d]++;
          }
        }
      }
      const px = new Float32Array(N);
      const pz = new Float32Array(N);
      const cx = (k) => X0 + ((k % SIM_W) + 0.5) * SIM_CELL;
      const cz = (k) => Z0 + (Math.floor(k / SIM_W) + 0.5) * SIM_CELL;
      for (let k = 0; k < N; k++) {
        px[k] = cx(k);
        pz[k] = cz(k);
      }
      for (let pass = 0; pass < 3; pass++) {
        const qx = px.slice();
        const qz = pz.slice();
        for (let k = 0; k < N; k++) {
          if (!chan[k]) continue;
          const u = upCount[k] === 1 ? up[k] : -1;
          const d = down[k];
          if (u < 0 && d < 0) continue;
          let sx = 0;
          let sz = 0;
          let n = 0;
          if (u >= 0) { sx += qx[u]; sz += qz[u]; n++; }
          if (d >= 0) { sx += qx[d]; sz += qz[d]; n++; }
          px[k] = qx[k] * 0.5 + (sx / n) * 0.5;
          pz[k] = qz[k] * 0.5 + (sz / n) * 0.5;
        }
      }
      const pos = [];
      const cen = [];
      const dir = [];
      const side = [];
      const slope = [];
      const idx = [];
      let v = 0;
      const meander = (x, z) => {
        const sl = Math.hypot(terrain.heightAt(x + 6, z) - terrain.heightAt(x - 6, z), terrain.heightAt(x, z + 6) - terrain.heightAt(x, z - 6)) / 12;
        const a = 13 * Math.max(0, 1 - Math.min(1, Math.max(0, (sl - 0.03) / 0.12)));
        return [x + a * Math.sin(z / 43 + x / 71), z + a * Math.sin(x / 37 - z / 59)];
      };
      for (let k = 0; k < N; k++) {
        const d = down[k];
        if (!chan[k] || d < 0) continue;
        const u = upCount[k] === 1 ? up[k] : -1;
        const ax = u >= 0 ? px[u] : px[k];
        const az = u >= 0 ? pz[u] : pz[k];
        const bx = down[d] >= 0 ? px[d] : cx(d);
        const bz = down[d] >= 0 ? pz[d] : cz(d);
        const dx = bx - ax;
        const dz = bz - az;
        const l = Math.hypot(dx, dz) || 1;
        const ux = dx / l;
        const uz = dz / l;
        const uvx = ((k % SIM_W) + 0.5) / SIM_W;
        const uvz = (Math.floor(k / SIM_W) + 0.5) / SIM_H;
        const p0 = meander(px[k], pz[k]);
        const p1 = meander(cx(d), cz(d));
        const p2 = meander(bx, bz);
        const y0 = Math.min(terrain.heightAt(p0[0], p0[1]), terrain.heightAt(p1[0], p1[1]));
        const y1 = Math.min(terrain.heightAt(p1[0], p1[1]), terrain.heightAt(p2[0], p2[1]));
        const sl = Math.max(0, (y0 - y1) / (Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) || 1));
        for (const [x, y, z, s] of [[p0[0], y0, p0[1], -1], [p0[0], y0, p0[1], 1], [p1[0], y1, p1[1], -1], [p1[0], y1, p1[1], 1]]) {
          pos.push(x, y, z);
          cen.push(x, y, z);
          dir.push(ux, 0, uz);
          side.push(s, uvx, uvz);
          slope.push(sl);
        }
        idx.push(v, v + 1, v + 2, v + 2, v + 1, v + 3);
        v += 4;
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute('aCenter', new THREE.Float32BufferAttribute(cen, 3));
      g.setAttribute('aDir', new THREE.Float32BufferAttribute(dir, 3));
      g.setAttribute('aSide', new THREE.Float32BufferAttribute(side, 3));
      g.setAttribute('aSlope', new THREE.Float32BufferAttribute(slope, 1));
      g.setIndex(idx);
      const p = DEFAULT_PARAMS;
      this.rivers = new THREE.Mesh(g, new THREE.ShaderMaterial({
        vertexShader: RIVER_VERT, fragmentShader: RIVER_FRAG, transparent: true, depthWrite: false, side: THREE.DoubleSide,
        polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4,
        uniforms: Object.assign({
          uSimA: U.uSimA, uSimB: U.uSimB, uTankRect: U.uTankRect, uNoiseTex: U.uNoiseTex,
          uLogMax: { value: Math.log(1 + p.qMax / p.qRef) }, uQRef: { value: p.qRef },
          uSkyZenith: U.uSkyZenith, uSkyHorizon: U.uSkyHorizon,
        }, lightUniforms()),
      }));
      this.rivers.frustumCulled = false;
      this.rivers.renderOrder = 0;
      this.rivers.layers.set(2);
      this.rivers.visible = false;
      this.group.add(this.rivers);
    }

    /* Rain / snow streaks around the camera. */
    {
      const n = quality.rainStreaks;
      const g = new THREE.InstancedBufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3));
      g.setIndex([0, 1, 2, 0, 2, 3]);
      const seed = new Float32Array(n * 3);
      let s = 12345;
      for (let i = 0; i < seed.length; i++) {
        s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
        seed[i] = s / 4294967296;
      }
      g.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seed, 3));
      g.instanceCount = n;
      this.rainU = {
        uTime: U.uTime, uBox: { value: new THREE.Vector3(60, 40, 60) }, uSpeed: { value: 9 }, uLength: { value: 1.3 },
        uPixelAngle: U.uPixelAngle, uWind: U.uWind, uTint: { value: new THREE.Vector3(0.5, 0.53, 0.58) }, uGain: { value: 0 },
      };
      this.rain = new THREE.Mesh(g, new THREE.ShaderMaterial({
        vertexShader: RAIN_VERT, fragmentShader: RAIN_FRAG, transparent: true, depthWrite: false, side: THREE.DoubleSide,
        uniforms: this.rainU,
      }));
      this.rain.frustumCulled = false;
      this.rain.renderOrder = 4;
      this.rain.layers.set(2);
      this.rain.visible = false;
      this.group.add(this.rain);
    }
  }

  /* probes: { id: { q } }; micro: 0..1; rainHere / snowHere: 0..1 at the camera. */
  update(probes, dt, micro, rainHere, snowHere, camera) {
    const a = 1 - Math.exp(-dt * 2.5);
    for (let i = 0; i < this.fallIds.length && i < 12; i++) {
      const p = probes[this.fallIds[i]];
      const q = p ? p.q : 0;
      this.flow[i] += (q - this.flow[i]) * a;
      U.uFallFlow.value[i] = Math.min(1, this.flow[i] / 2.0);
    }
    let mist = 0;
    if (camera) {
      for (const m of this.mistSpots) {
        const q = this.flow[m.fi];
        if (q < 0.05) continue;
        const d = camera.position.distanceTo(m.p);
        mist = Math.max(mist, Math.min(1, q / 1.5) * Math.max(0, 1 - d / (70 + 30 * Math.sqrt(q))));
      }
    }
    this.mistHere = mist;
    this.rivers.visible = micro > 0.5;
    const g = Math.max(rainHere, snowHere);
    this.rain.visible = micro > 0.5 && g > 0.02;
    if (this.rain.visible) {
      const snow = snowHere > rainHere;
      this.rainU.uSpeed.value = snow ? 1.6 : 9;
      this.rainU.uLength.value = snow ? 0.12 : 1.3;
      this.rainU.uTint.value.set(snow ? 0.85 : 0.5, snow ? 0.87 : 0.53, snow ? 0.9 : 0.58);
      this.rainU.uGain.value = Math.min(1, g) * (snow ? 0.8 : 0.32);
    }
  }
}

export { X1, Z1, SCALE };
