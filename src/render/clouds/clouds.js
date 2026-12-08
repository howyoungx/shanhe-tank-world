// Clouds: every cumulus is a handful of ellipsoid impostors cut by a flat
// base, lit by the sun and sky (never pure white, base clearly darker than
// the top). Rain shafts are dark grey curtains hanging from raining clouds.
// Lightning is a thin forked channel.

import * as THREE from 'three';
import { X0, Z0 } from '../../core/config.js';
import { U, lightUniforms } from '../uniforms.js';
import { NOISE, LIGHT, BUMP } from '../glsl.js';
import { CloudVolume, MAX_CLOUDS, MAX_LOBES } from './volumetric.js';

const PUFF_VERT = `
attribute vec3 aCenter;
attribute vec3 aRadii;
attribute vec4 aParams;
attribute vec4 aMisc;
varying vec3 vCenter;
varying vec3 vRadii;
varying vec4 vParams;
varying vec4 vMisc;
varying vec3 vView;
void main() {
  vCenter = aCenter;
  vRadii = aRadii;
  vParams = aParams;
  vMisc = aMisc;
  float rmax = max(aRadii.x, max(aRadii.y, aRadii.z));
  vec4 mv = viewMatrix * vec4(aCenter, 1.0);
  mv.xy += position.xy * rmax * 1.04;
  vView = mv.xyz;
  gl_Position = projectionMatrix * mv;
}
`;

const PUFF_FRAG = `
varying vec3 vCenter;
varying vec3 vRadii;
varying vec4 vParams;
varying vec4 vMisc;
varying vec3 vView;
${NOISE}
${LIGHT}
${BUMP}
float vnoise3(vec3 p) {
  vec3 i = floor(p); vec3 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  float a = mix(mix(hash13(i), hash13(i + vec3(1.0, 0.0, 0.0)), f.x), mix(hash13(i + vec3(0.0, 1.0, 0.0)), hash13(i + vec3(1.0, 1.0, 0.0)), f.x), f.y);
  float b = mix(mix(hash13(i + vec3(0.0, 0.0, 1.0)), hash13(i + vec3(1.0, 0.0, 1.0)), f.x), mix(hash13(i + vec3(0.0, 1.0, 1.0)), hash13(i + vec3(1.0, 1.0, 1.0)), f.x), f.y);
  return mix(a, b, f.z);
}
void main() {
  vec3 ro = cameraPosition - vCenter;
  vec3 rd = normalize((vec4(vView, 0.0) * viewMatrix).xyz);
  vec3 inv = 1.0 / vRadii;
  vec3 o = ro * inv;
  vec3 d = rd * inv;
  float a = dot(d, d);
  float b = dot(o, d);
  /* A bumpy silhouette: the ellipsoid swells and shrinks with a 3D noise. */
  vec3 q = (o - d * (b / a)) * 3.1 + vMisc.y * 13.0;
  float nz = vnoise3(q) * 0.6 + vnoise3(q * 2.7) * 0.4;
  float c = dot(o, o) - 1.0 + (nz - 0.5) * 0.85;
  float disc = b * b - a * c;
  if (disc < 0.0) discard;
  float sq = sqrt(disc);
  float t0 = (-b - sq) / a;
  float t1 = (-b + sq) / a;
  if (t1 < 0.0) discard;
  vec3 p0 = ro + rd * t0;
  /* Base and top are relative to the lobe centre. */
  float base = vParams.x;
  float top = vParams.y;
  vec3 p;
  vec3 n;
  float flatBase = 0.0;
  if (p0.y >= base) {
    p = p0;
    n = normalize(p0 * inv * inv);
  } else {
    float tb = (base - ro.y) / rd.y;
    if (rd.y > 0.0 && tb > t0 && tb < t1) {
      p = ro + rd * tb;
      n = vec3(0.0, -1.0, 0.0);
      flatBase = 1.0;
    } else {
      discard;
    }
  }
  float h = clamp((p.y - base) / max(top - base, 1.0), 0.0, 1.0);
  float ndl = dot(n, uSunDir);
  float wrap = clamp((ndl + 0.45) / 1.45, 0.0, 1.0) * (0.82 + 0.36 * nz);
  float under = mix(0.3, 1.0, smoothstep(0.0, 0.55, h));
  float rainDark = 1.0 - 0.5 * vParams.w * (1.0 - h);
  vec3 lit = uSunColor * wrap * vParams.z * under * rainDark;
  float rimF = 0.0;
  if (flatBase > 0.5) {
    float cut = clamp(base * inv.y, -0.98, 0.98);
    rimF = clamp(length(p.xz * inv.xz) / max(sqrt(1.0 - cut * cut), 0.2), 0.0, 1.0);
  }
  float rag = vnoise3(vec3(p.xz / 260.0, vMisc.y * 9.0));
  float lowK = (1.0 - smoothstep(0.0, 0.6, h)) * (1.0 - uMacro);
  vec3 amb = mix(uGroundAmb * 1.4 + uSkyAmb * 0.3, uSkyAmb * 1.35, n.y * 0.5 + 0.5) * mix(0.5, 1.0, h) * mix(1.0, 0.2, uNight);
  amb *= 1.0 + lowK * (0.3 + 0.6 * rag);
  lit += uSunColor * vParams.z * 0.06 * lowK * (0.6 + 0.8 * rag);
  vec3 col = vec3(0.8, 0.805, 0.81) * (lit + amb + uMoonColor * max(ndl, 0.0) * 0.55);
  col += vec3(0.7, 0.78, 1.0) * vMisc.z * (0.5 + nz) * 3.0;
  float edge = 1.0 - abs(dot(n, -rd));
  float alpha = (1.0 - smoothstep(0.7, 1.0, edge)) * vMisc.x;
  if (flatBase > 0.5) alpha = vMisc.x * (0.82 + 0.18 * nz) * (1.0 - smoothstep(0.3, 0.96, rimF + (rag - 0.5) * 0.5));
  if (alpha < 0.004) discard;
  if (uMacro < 0.5) col = aerial(col, p + vCenter);
  gl_FragColor = vec4(col * uExposure * alpha, alpha);
}
`;

const SHAFT_VERT = `
attribute vec4 aBase;
attribute vec4 aTop;
varying vec3 vWorld;
varying vec3 vN;
varying float vH;
varying float vAng;
varying vec4 vTop;
void main() {
  float ang = atan(position.z, position.x);
  float wob = 1.0 + 0.06 * sin(ang * 3.0 + aTop.w * 40.0) + 0.04 * sin(ang * 7.0 + aTop.w * 17.0);
  float r = aBase.w * (1.0 + 0.12 * (1.0 - position.y)) * wob;
  vWorld = vec3(aBase.x + cos(ang) * r, mix(aBase.y, aTop.x, position.y), aBase.z + sin(ang) * r);
  vN = normalize(vec3(cos(ang), 0.0, sin(ang)));
  vH = position.y;
  vAng = ang / 6.2831853;
  vTop = aTop;
  gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
}
`;

const SHAFT_FRAG = `
varying vec3 vWorld;
varying vec3 vN;
varying float vH;
varying float vAng;
varying vec4 vTop;
uniform sampler2D uNoiseTex;
${NOISE}
${LIGHT}
void main() {
  vec3 V = normalize(cameraPosition - vWorld);
  float rim = abs(dot(normalize(vN), V));
  float soft = smoothstep(0.0, mix(0.75, 0.95, 1.0 - uMacro), rim);
  float fall = vTop.z;
  float vis = smoothstep(1.0 - fall - 0.06, 1.0 - fall + 0.04, vH);
  float streak = texture2D(uNoiseTex, vec2(vAng * 2.0 + vTop.w, vH * 0.03 + uTime * 0.02)).r;
  float fine = texture2D(uNoiseTex, vec2(vAng * 5.0 + vTop.w * 3.0, vH * 0.08 + uTime * 0.04)).g;
  float a = vTop.y * soft * vis * (0.16 + 0.6 * streak + 0.24 * fine) * smoothstep(0.0, 0.22, vH) * (1.0 - smoothstep(0.7, 1.0, vH));
  a *= mix(0.6, 1.0, smoothstep(1200.0, 4500.0, length(cameraPosition - vWorld)));
  vec3 col = (uSkyAmb * 1.8 + uSunColor * 0.2 + uMoonColor) * vec3(0.5, 0.52, 0.56);
  if (uMacro < 0.5) col = aerial(col, vWorld);
  gl_FragColor = vec4(col * uExposure, a);
}
`;

const BOLT_VERT = `
attribute vec3 aNext;
attribute vec2 aSide;
uniform float uPixelAngle;
varying float vSide;
void main() {
  vec3 p = position;
  vec3 dir = normalize(aNext - position);
  vec3 toCam = normalize(cameraPosition - position);
  vec3 side = normalize(cross(dir, toCam));
  float dist = length(cameraPosition - position);
  float w = max(aSide.y, dist * uPixelAngle * 1.3);
  p += side * aSide.x * w;
  vSide = aSide.x;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
`;

const BOLT_FRAG = `
varying float vSide;
uniform float uGain;
void main() {
  float core = 1.0 - abs(vSide);
  gl_FragColor = vec4(vec3(0.75, 0.82, 1.0) * uGain * (0.35 + 0.65 * core), 1.0);
}
`;

// Horizontal squeeze and vertical stretch of the lobes for the volume pass.
const HX = 0.6;
const VY = 1.45;

export class Clouds {
  constructor(quality, post, hdr) {
    this.post = post;
    this.hdr = !!hdr;
    this.maxLobes = quality.lobes;
    this.max = 12 * quality.lobes;
    const quad = new THREE.InstancedBufferGeometry();
    quad.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
    quad.setIndex([0, 1, 2, 0, 2, 3]);
    this.aCenter = new THREE.InstancedBufferAttribute(new Float32Array(this.max * 3), 3);
    this.aRadii = new THREE.InstancedBufferAttribute(new Float32Array(this.max * 3), 3);
    this.aParams = new THREE.InstancedBufferAttribute(new Float32Array(this.max * 4), 4);
    this.aMisc = new THREE.InstancedBufferAttribute(new Float32Array(this.max * 4), 4);
    for (const a of [this.aCenter, this.aRadii, this.aParams, this.aMisc]) a.setUsage(THREE.DynamicDrawUsage);
    quad.setAttribute('aCenter', this.aCenter);
    quad.setAttribute('aRadii', this.aRadii);
    quad.setAttribute('aParams', this.aParams);
    quad.setAttribute('aMisc', this.aMisc);
    quad.instanceCount = 0;
    // The medium and high tiers draw the whole layer as one volume (volumetric.js);
    // the low tier keeps the cheap impostor.
    this.volumetric = false;
    this.volume = null;
    this.volumeActive = false;
    this._lobes = [];
    this.mesh = new THREE.Mesh(quad, new THREE.ShaderMaterial({
      vertexShader: PUFF_VERT, fragmentShader: PUFF_FRAG, transparent: true, depthWrite: false, premultipliedAlpha: true,
      uniforms: Object.assign({ uNoiseTex: U.uNoiseTex }, lightUniforms()),
    }));
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 3;
    this.items = [];

    /* Rain shafts. */
    const cyl = new THREE.InstancedBufferGeometry();
    const seg = 24;
    const cp = [];
    const ci = [];
    for (let s = 0; s <= seg; s++) {
      const a = (s / seg) * Math.PI * 2;
      cp.push(Math.cos(a), 0, Math.sin(a), Math.cos(a), 1, Math.sin(a));
      if (s < seg) {
        const k = s * 2;
        ci.push(k, k + 1, k + 2, k + 2, k + 1, k + 3);
      }
    }
    cyl.setAttribute('position', new THREE.Float32BufferAttribute(cp, 3));
    cyl.setIndex(ci);
    this.sBase = new THREE.InstancedBufferAttribute(new Float32Array(12 * 4), 4);
    this.sTop = new THREE.InstancedBufferAttribute(new Float32Array(12 * 4), 4);
    this.sBase.setUsage(THREE.DynamicDrawUsage);
    this.sTop.setUsage(THREE.DynamicDrawUsage);
    cyl.setAttribute('aBase', this.sBase);
    cyl.setAttribute('aTop', this.sTop);
    cyl.instanceCount = 0;
    this.shafts = new THREE.Mesh(cyl, new THREE.ShaderMaterial({
      vertexShader: SHAFT_VERT, fragmentShader: SHAFT_FRAG, transparent: true, depthWrite: false, side: THREE.DoubleSide,
      uniforms: Object.assign({ uNoiseTex: U.uNoiseTex }, lightUniforms()),
    }));
    this.shafts.frustumCulled = false;
    this.shafts.renderOrder = 2;
    this.shafts.layers.set(2);

    /* Lightning. */
    this.boltMax = 96;
    const bg = new THREE.BufferGeometry();
    this.bPos = new THREE.BufferAttribute(new Float32Array(this.boltMax * 4 * 3), 3);
    this.bNext = new THREE.BufferAttribute(new Float32Array(this.boltMax * 4 * 3), 3);
    this.bSide = new THREE.BufferAttribute(new Float32Array(this.boltMax * 4 * 2), 2);
    this.bPos.setUsage(THREE.DynamicDrawUsage);
    this.bNext.setUsage(THREE.DynamicDrawUsage);
    this.bSide.setUsage(THREE.DynamicDrawUsage);
    bg.setAttribute('position', this.bPos);
    bg.setAttribute('aNext', this.bNext);
    bg.setAttribute('aSide', this.bSide);
    const bi = [];
    for (let s = 0; s < this.boltMax; s++) bi.push(s * 4, s * 4 + 1, s * 4 + 2, s * 4 + 2, s * 4 + 1, s * 4 + 3);
    bg.setIndex(bi);
    bg.setDrawRange(0, 0);
    this.boltGain = { value: 0 };
    this.bolt = new THREE.Mesh(bg, new THREE.ShaderMaterial({
      vertexShader: BOLT_VERT, fragmentShader: BOLT_FRAG, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      uniforms: { uGain: this.boltGain, uPixelAngle: U.uPixelAngle },
    }));
    this.bolt.frustumCulled = false;
    this.bolt.renderOrder = 7;
    this.bolt.layers.set(2);
    this.boltAge = 99;

    this.group = new THREE.Group();
    this.group.add(this.shafts, this.mesh, this.bolt);
    this._fwd = new THREE.Vector3();
    this.setQuality(quality);
  }

  setQuality(q) {
    const steps = q.cloudVol > 1 ? 40 : 24;
    const div = q.cloudVol > 1 ? 2 : 3;
    this.volumetric = !!q.cloudVol && this.hdr;
    if (this.volumetric && !this.volume) this.volume = new CloudVolume(this.post, steps, div);
    else if (this.volume) this.volume.configure(steps, div);
    this.mesh.visible = !this.volumetric;
    // With the volume pass the rain is marched in the same buffer; the mesh curtain is the low tier's.
    this.shafts.visible = !this.volumetric;
  }

  // Draws the cloud layer over the solid world; the see-through things follow.
  renderVolume(gl, camera) {
    if (this.volume && this.volumeActive) this.volume.render(gl, camera);
  }

  // Per-cloud and per-lobe data for the volume pass.
  _fillVolume(weather) {
    const v = this.volume;
    const A = v.lobeA;
    const B = v.lobeB;
    const S = v.cloudS;
    const P = v.cloudP;
    const Q = v.cloudQ;
    const R = v.cloudR;
    let active = 0;
    for (let ci = 0; ci < weather.clouds.length && ci < MAX_CLOUDS; ci++) {
      const c = weather.clouds[ci];
      const lobes = this.lobesOf(c, this._lobes);
      const cnt = Math.min(lobes.length, MAX_LOBES);
      let rad = 0;
      let base = Infinity;
      let top = -Infinity;
      for (let j = 0; j < cnt; j++) {
        const l = lobes[j];
        const o = (ci * MAX_LOBES + j) * 4;
        // The volume is drawn narrower and taller than the impostor's lobes: a cumulus with a
        // flat base, not a lens. Lobes out towards the rim are lower, so the top is a dome.
        // (Picking, rain and shadows keep using the wider lobes.)
        const out = Math.min(1, Math.hypot(l.x - c.x, l.z - c.z) / (c.r * 0.7));
        const x = c.x + (l.x - c.x) * HX;
        const z = c.z + (l.z - c.z) * HX;
        const rx = l.rx * HX;
        const rz = l.rz * HX;
        const ry = Math.max(l.ry * VY * (1 - 0.5 * out), 0.42 * rx);
        // Base and top are in the lobe's own units (height above its centre over its vertical radius).
        A[o] = x; A[o + 1] = l.y; A[o + 2] = z; A[o + 3] = l.base / ry;
        B[o] = 1 / rx; B[o + 1] = 1 / ry; B[o + 2] = 1 / rz; B[o + 3] = 1;
        rad = Math.max(rad, Math.hypot(x - c.x, z - c.z) + Math.max(rx, rz));
        base = Math.min(base, l.y + l.base);
        top = Math.max(top, l.y + ry);
      }
      const load = Math.min(1, c.rain / 1.2e-5 + 0.35 * c.squeeze);
      const flick = c.charge > 0.15 || c.shake > 0.2 ? Math.min(1, c.charge * 0.6 + c.shake * 0.5) * (0.5 + 0.5 * Math.sin(U.uTime.value * 31.0 + c.seed)) : 0;
      const fade = c.fade > 0.02 ? c.fade : 0;
      // Rain: the column under a raining cloud, down to the lowest ground it covers.
      const rainK = c.rain > 1e-7 && fade > 0.05 ? Math.min(1, Math.pow(c.rain / 2.3e-5, 0.6)) * fade : 0;
      const ground = rainK > 0 ? Math.min(base - 60, weather.terrain.extremeInDisc(c.x, c.z, c.foot, false, 96) - 30) : base;
      R[ci * 4] = ground; R[ci * 4 + 1] = c.foot; R[ci * 4 + 2] = c.fall; R[ci * 4 + 3] = rainK;
      S[ci * 4] = c.x; S[ci * 4 + 1] = c.z; S[ci * 4 + 2] = fade > 0 ? Math.max(rad, rainK > 0 ? c.foot : 0) : 0; S[ci * 4 + 3] = base;
      P[ci * 4] = Math.min(top, 3530); P[ci * 4 + 1] = ci * MAX_LOBES; P[ci * 4 + 2] = cnt; P[ci * 4 + 3] = fade;
      Q[ci * 4] = load; Q[ci * 4 + 1] = flick; Q[ci * 4 + 2] = (c.seed % 1000) / 1000; Q[ci * 4 + 3] = 0;
      if (fade > 0) active++;
    }
    for (let ci = weather.clouds.length; ci < MAX_CLOUDS; ci++) {
      S[ci * 4 + 2] = 0;
      R[ci * 4 + 3] = 0;
    }
    this.volumeActive = active > 0;
  }

  /* World-space lobe list of a cloud, for drawing and for picking. */
  lobesOf(c, out) {
    out.length = 0;
    const n = Math.min(c.lobes.length, this.maxLobes);
    const squeeze = 1 - 0.03 * c.squeeze - 0.035 * c.grab * (0.5 + 0.5 * Math.sin(U.uTime.value * 5.0));
    const sink = 140 * c.squeeze;
    const base = c.base - sink;
    const thick = c.thick * (1 - 0.12 * c.squeeze) * (1 + 0.12 * c.shake);
    for (let i = 0; i < n; i++) {
      const l = c.lobes[i];
      out.push({
        x: c.x + l.x * c.r * squeeze, y: base + l.y * thick, z: c.z + l.z * c.r * squeeze,
        rx: l.rx * c.r * squeeze, ry: l.ry * thick, rz: l.rz * c.r * squeeze,
        shade: l.shade, base: -l.y * thick, top: thick * 0.95 - l.y * thick,
      });
    }
    return out;
  }

  update(weather, camera, dt) {
    if (this.volumetric) this._fillVolume(weather);
    const items = this.items;
    items.length = 0;
    const fwd = camera.getWorldDirection(this._fwd);
    let ns = 0;
    const sun = U.uSunDir.value;
    for (let ci = 0; ci < weather.clouds.length; ci++) {
      const c = weather.clouds[ci];
      const lobes = this.lobesOf(c, []);
      const load = Math.min(1, c.rain / 1.2e-5 + 0.35 * c.squeeze);
      /* Lobes on the sunny side of the cloud are lit, the far side is in its shadow. */
      for (const l of lobes) {
        const ox = (l.x - c.x) / c.r;
        const oy = (l.y - c.base) / Math.max(c.thick, 1) - 0.3;
        const oz = (l.z - c.z) / c.r;
        const ol = Math.hypot(ox, oy, oz) || 1;
        const facing = (ox * sun.x + oy * sun.y + oz * sun.z) / ol;
        const shade = l.shade * (0.34 + 0.66 * Math.min(1, Math.max(0, facing * 0.9 + 0.5)));
        const depth = (l.x - camera.position.x) * fwd.x + (l.y - camera.position.y) * fwd.y + (l.z - camera.position.z) * fwd.z;
        items.push({ l, depth, shade, load, c });
      }
      const u = U.uClouds.value[ci];
      u.set(c.x, c.base + c.thick * 0.4, c.r * 0.95, c.fade * Math.min(1, 0.55 + load));

      if (c.rain > 1e-7 && c.fade > 0.05) {
        const ground = Math.min(c.base - 60, weather.terrain.extremeInDisc(c.x, c.z, c.foot, false, 96) - 30);
        this.sBase.setXYZW(ns, c.x, ground, c.z, c.foot);
        const k = Math.min(1, Math.pow(c.rain / 2.3e-5, 0.6));
        this.sTop.setXYZW(ns, c.base - 140 * c.squeeze + 30, k * c.fade, c.fall, (c.seed % 97) / 97);
        ns++;
      }
    }
    for (let i = weather.clouds.length; i < 12; i++) U.uClouds.value[i].w = 0;
    this.sBase.needsUpdate = true;
    this.sTop.needsUpdate = true;
    this.shafts.geometry.instanceCount = ns;

    items.sort((a, b) => b.depth - a.depth);
    const n = Math.min(items.length, this.max);
    for (let i = 0; i < n; i++) {
      const it = items[i];
      const l = it.l;
      this.aCenter.setXYZ(i, l.x, l.y, l.z);
      this.aRadii.setXYZ(i, l.rx, l.ry, l.rz);
      this.aParams.setXYZW(i, l.base, l.top, it.shade, it.load);
      const flick = it.c.charge > 0.15 || it.c.shake > 0.2 ? Math.min(1, it.c.charge * 0.6 + it.c.shake * 0.5) * (0.5 + 0.5 * Math.sin(U.uTime.value * 31.0 + it.c.seed)) : 0;
      this.aMisc.setXYZW(i, it.c.fade, (it.c.seed % 1000) / 1000, flick, 0);
    }
    this.aCenter.needsUpdate = true;
    this.aRadii.needsUpdate = true;
    this.aParams.needsUpdate = true;
    this.aMisc.needsUpdate = true;
    this.mesh.geometry.instanceCount = n;

    if (this.boltAge < 0.5) {
      this.boltAge += dt;
      const t = this.boltAge / 0.5;
      this.boltGain.value = 26 * (t < 0.15 ? 1 : Math.max(0, 1 - (t - 0.15) / 0.85)) * (0.6 + 0.4 * Math.sin(this.boltAge * 90));
    } else {
      this.boltGain.value = 0;
      this.bolt.geometry.setDrawRange(0, 0);
    }
  }

  /* Nearest cloud hit by a ray (ellipsoid test), or null. */
  pick(origin, dir, weather) {
    let best = null;
    let bt = Infinity;
    const lobes = [];
    for (const c of weather.clouds) {
      this.lobesOf(c, lobes);
      for (const l of lobes) {
        const ox = (origin.x - l.x) / l.rx;
        const oy = (origin.y - l.y) / l.ry;
        const oz = (origin.z - l.z) / l.rz;
        const dx = dir.x / l.rx;
        const dy = dir.y / l.ry;
        const dz = dir.z / l.rz;
        const a = dx * dx + dy * dy + dz * dz;
        const b = ox * dx + oy * dy + oz * dz;
        const cc = ox * ox + oy * oy + oz * oz - 1;
        const disc = b * b - a * cc;
        if (disc < 0) continue;
        const t = (-b - Math.sqrt(disc)) / a;
        if (t > 0 && t < bt) {
          bt = t;
          best = c;
        }
      }
    }
    return best ? { cloud: best, t: bt } : null;
  }

  /* A cloud-to-ground stroke from (x0,y0,z0) to (x1,y1,z1). */
  strike(x0, y0, z0, x1, y1, z1, seed) {
    let s = (seed * 2654435761) >>> 0;
    const rnd = () => {
      s = (s + 0x6d2b79f5) >>> 0;
      let t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    let n = 0;
    const P = this.bPos.array;
    const N = this.bNext.array;
    const S = this.bSide.array;
    const seg = (ax, ay, az, bx, by, bz, w0, w1) => {
      if (n >= this.boltMax) return;
      const o = n * 12;
      const so = n * 8;
      P[o] = ax; P[o + 1] = ay; P[o + 2] = az;
      P[o + 3] = ax; P[o + 4] = ay; P[o + 5] = az;
      P[o + 6] = bx; P[o + 7] = by; P[o + 8] = bz;
      P[o + 9] = bx; P[o + 10] = by; P[o + 11] = bz;
      for (let k = 0; k < 4; k++) {
        N[o + k * 3] = k < 2 ? bx : ax + (bx - ax) * 1.001;
        N[o + k * 3 + 1] = k < 2 ? by : ay + (by - ay) * 1.001;
        N[o + k * 3 + 2] = k < 2 ? bz : az + (bz - az) * 1.001;
      }
      S[so] = -1; S[so + 1] = w0; S[so + 2] = 1; S[so + 3] = w0;
      S[so + 4] = -1; S[so + 5] = w1; S[so + 6] = 1; S[so + 7] = w1;
      n++;
    };
    const build = (ax, ay, az, bx, by, bz, depth, w) => {
      const steps = 12;
      let px = ax;
      let py = ay;
      let pz = az;
      const len = Math.hypot(bx - ax, by - ay, bz - az);
      for (let i = 1; i <= steps; i++) {
        const t = i / steps;
        const j = (1 - Math.abs(2 * t - 1)) * len * 0.06;
        const qx = ax + (bx - ax) * t + (rnd() - 0.5) * j;
        const qy = ay + (by - ay) * t + (rnd() - 0.5) * j * 0.4;
        const qz = az + (bz - az) * t + (rnd() - 0.5) * j;
        const ww = w * (1 - 0.5 * t) + 1;
        seg(px, py, pz, qx, qy, qz, ww, ww * 0.96);
        if (depth > 0 && i > 2 && i < steps - 1 && rnd() < 0.22) {
          const fl = len * (0.12 + 0.2 * rnd());
          build(qx, qy, qz, qx + (rnd() - 0.5) * fl, qy - fl * (0.5 + 0.5 * rnd()), qz + (rnd() - 0.5) * fl, depth - 1, ww * 0.5);
        }
        px = qx; py = qy; pz = qz;
      }
    };
    build(x0, y0, z0, x1, y1, z1, 2, 9);
    this.bPos.needsUpdate = true;
    this.bNext.needsUpdate = true;
    this.bSide.needsUpdate = true;
    this.bolt.geometry.setDrawRange(0, n * 6);
    this.boltAge = 0;
  }
}

export { X0, Z0 };
