// Post-processing: HDR scene target with a depth texture, ambient occlusion
// from depth (half resolution, depth-aware blur), a small bloom for the few
// things that may reach pure white (sun bead, lightning core, sun glints),
// AgX tone mapping, then FXAA with the glass-crossing ripple and rain drops
// on the lens.

import * as THREE from 'three';
import { NOISE, AGX } from '../glsl.js';

const VERT = `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

function pass(fragmentShader, uniforms) {
  return new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader, uniforms, depthTest: false, depthWrite: false });
}

const DOWN = `
precision highp float;
varying vec2 vUv;
uniform sampler2D tSrc;
uniform vec2 uTexel;
uniform float uThreshold;
void main() {
  vec3 c = texture2D(tSrc, vUv).rgb * 0.5;
  c += texture2D(tSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb * 0.125;
  c += texture2D(tSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb * 0.125;
  c += texture2D(tSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb * 0.125;
  c += texture2D(tSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb * 0.125;
  float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
  if (uThreshold > 0.0) {
    float l = max(c.r, max(c.g, c.b));
    c *= max(l - uThreshold, 0.0) / max(l, 1e-4);
    c = min(c, vec3(40.0));
  }
  // Alpha carries the log-luminance of the scene for the exposure adaptation.
  gl_FragColor = vec4(c, clamp((log2(max(lum, 1e-4)) + 12.0) / 14.0, 0.0, 1.0));
}
`;

const LUM = `
precision highp float;
varying vec2 vUv;
uniform sampler2D tSrc;
void main() {
  vec3 c = vec3(0.0);
  for (int y = 0; y < 4; y++) {
    for (int x = 0; x < 4; x++) c += texture2D(tSrc, vUv + (vec2(float(x), float(y)) - 1.5) * vec2(0.2, 0.2) / vec2(64.0, 36.0)).rgb;
  }
  c /= 16.0;
  gl_FragColor = vec4(c, clamp((log2(max(dot(c, vec3(0.2126, 0.7152, 0.0722)), 1e-4)) + 12.0) / 14.0, 0.0, 1.0));
}
`;

const ADAPT = `
precision highp float;
varying vec2 vUv;
uniform sampler2D tLow;
uniform sampler2D tPrev;
uniform float uRate;
void main() {
  float s = 0.0;
  for (int y = 0; y < 4; y++) {
    for (int x = 0; x < 4; x++) s += texture2D(tLow, (vec2(float(x), float(y)) + 0.5) / 4.0).a;
  }
  s /= 16.0;
  float prev = texture2D(tPrev, vec2(0.5)).r;
  gl_FragColor = vec4(vec3(mix(prev, s, uRate)), 1.0);
}
`;

const UP = `
precision highp float;
varying vec2 vUv;
uniform sampler2D tLow;
uniform sampler2D tHigh;
uniform vec2 uTexel;
void main() {
  vec3 c = texture2D(tLow, vUv + uTexel * vec2(-1.0, -1.0)).rgb;
  c += texture2D(tLow, vUv + uTexel * vec2(1.0, -1.0)).rgb;
  c += texture2D(tLow, vUv + uTexel * vec2(-1.0, 1.0)).rgb;
  c += texture2D(tLow, vUv + uTexel * vec2(1.0, 1.0)).rgb;
  gl_FragColor = vec4(c * 0.25 + texture2D(tHigh, vUv).rgb, 1.0);
}
`;

const DEPTH_FN = `
uniform vec4 uProj;
float viewZ(float d) { float z = d * 2.0 - 1.0; return 2.0 * uProj.z * uProj.w / (uProj.w + uProj.z - z * (uProj.w - uProj.z)); }
`;

const AO = (samples) => `
precision highp float;
varying vec2 vUv;
uniform sampler2D tDepth;
uniform vec4 uAO;
uniform vec2 uProjScale;
uniform vec2 uTexel;
${DEPTH_FN}
// The lookup sits in a loop after an early return: take it at level 0, not through derivatives.
vec3 vpos(vec2 uv) { float z = viewZ(textureLod(tDepth, uv, 0.0).r); return vec3((uv * 2.0 - 1.0) * uProj.xy * z, -z); }
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
void main() {
  float d0 = texture2D(tDepth, vUv).r;
  if (d0 >= 0.99999) { gl_FragColor = vec4(1.0); return; }
  vec2 uvc = (floor(vUv / uTexel) + 0.5) * uTexel;
  vec3 P = vpos(uvc);
  vec3 Pr = vpos(uvc + vec2(uTexel.x, 0.0));
  vec3 Pl = vpos(uvc - vec2(uTexel.x, 0.0));
  vec3 Pu = vpos(uvc + vec2(0.0, uTexel.y));
  vec3 Pd = vpos(uvc - vec2(0.0, uTexel.y));
  vec3 dx = abs(Pr.z - P.z) < abs(P.z - Pl.z) ? Pr - P : P - Pl;
  vec3 dy = abs(Pu.z - P.z) < abs(P.z - Pd.z) ? Pu - P : P - Pd;
  vec3 N = normalize(cross(dx, dy));
  float z = -P.z;
  vec2 rUv = min(uAO.x * uProjScale / z, vec2(uAO.z));
  float ang = ign(gl_FragCoord.xy) * 6.2831853;
  float R2 = uAO.x * uAO.x;
  float occ = 0.0;
  for (int i = 0; i < ${samples}; i++) {
    float t = (float(i) + 0.5) / float(${samples});
    float a = ang + t * 15.08;
    vec2 o = vec2(cos(a), sin(a)) * rUv * sqrt(t);
    vec3 v = vpos((floor((vUv + o) / uTexel) + 0.5) * uTexel) - P;
    float dd = dot(v, v);
    float vn = dot(v, N) - uAO.w * z;
    occ += max(vn, 0.0) / (sqrt(dd) + 1e-3) * max(1.0 - dd / R2, 0.0);
  }
  float ao = clamp(1.0 - occ / float(${samples}) * uAO.y, 0.0, 1.0);
  gl_FragColor = vec4(ao, 0.0, 0.0, 1.0);
}
`;

const AOBLUR = `
precision highp float;
varying vec2 vUv;
uniform sampler2D tAO;
uniform sampler2D tDepth;
uniform vec2 uDir;
${DEPTH_FN}
void main() {
  float z0 = viewZ(texture2D(tDepth, vUv).r);
  float sum = texture2D(tAO, vUv).r * 0.2;
  float w = 0.2;
  for (int i = 1; i <= 4; i++) {
    for (int s = -1; s <= 1; s += 2) {
      vec2 uv = vUv + uDir * float(i * s);
      float z = viewZ(texture2D(tDepth, uv).r);
      float wt = (1.0 - float(i) * 0.18) * max(0.0, 1.0 - abs(z - z0) / (0.03 * z0 + 0.5));
      sum += texture2D(tAO, uv).r * wt;
      w += wt;
    }
  }
  gl_FragColor = vec4(sum / w, 0.0, 0.0, 1.0);
}
`;

const LENS = `
precision highp float;
varying vec2 vUv;
uniform sampler2D tSrc;
uniform sampler2D tDepth;
uniform vec4 uDof;
uniform vec2 uTexel;
uniform mat4 uInvVP;
uniform mat4 uPrevVP;
uniform float uMotionK;
${DEPTH_FN}
float coc(float z) { return clamp(uDof.y * abs(1.0 - uDof.x / max(z, 1e-3)), 0.0, uDof.z); }
void main() {
  float d = texture2D(tDepth, vUv).r;
  float z = viewZ(d);
  vec3 c = texture2D(tSrc, vUv).rgb;
  if (uDof.y > 0.0) {
    float c0 = coc(z);
    float tot = 1.0;
    float radius = 0.9;
    for (int i = 0; i < 44; i++) {
      float a = float(i) * 2.39996323;
      vec2 tc = vUv + vec2(cos(a), sin(a)) * uTexel * radius;
      float zs = viewZ(texture2D(tDepth, tc).r);
      float cs = coc(zs);
      if (zs > z) cs = clamp(cs, 0.0, c0 * 2.0);
      float m = smoothstep(radius - 0.5, radius + 0.5, cs);
      c += mix(c / tot, texture2D(tSrc, tc).rgb, m);
      tot += 1.0;
      radius += uDof.w / radius;
    }
    c /= tot;
  }
  if (uMotionK > 0.0) {
    vec4 wp = uInvVP * vec4(vUv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
    vec4 pc = uPrevVP * vec4(wp.xyz / wp.w, 1.0);
    vec2 vel = (vUv - (pc.xy / pc.w * 0.5 + 0.5)) * uMotionK;
    vel = clamp(vel, vec2(-0.02), vec2(0.02));
    float len = length(vel / uTexel);
    if (len > 1.0) {
      vec3 acc = c;
      float wsum = 1.0;
      for (int i = 0; i < 8; i++) {
        float t = (float(i) + 0.5) / 8.0 - 0.5;
        float wgt = 1.0 - abs(t) * 1.2;
        acc += texture2D(tSrc, vUv + vel * t).rgb * wgt;
        wsum += wgt;
      }
      c = mix(c, acc / wsum, clamp(len / 3.0, 0.0, 1.0));
    }
  }
  gl_FragColor = vec4(c, 1.0);
}
`;

const SHAFT = `
precision highp float;
varying vec2 vUv;
uniform sampler2D tScene;
uniform sampler2D tDepth;
uniform vec2 uSun;
void main() {
  // Light shafts: march from the pixel towards the sun, gathering the bright sky around it.
  vec2 d = uSun - vUv;
  float len = length(d);
  vec2 stp = d / 28.0 * min(1.0, 0.85 / max(len, 1e-3));
  float jit = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  vec2 p = vUv + stp * jit;
  float acc = 0.0;
  float w = 1.0;
  for (int i = 0; i < 28; i++) {
    float sky = step(0.99999, texture2D(tDepth, p).r);
    float l = dot(texture2D(tScene, p).rgb, vec3(0.3333));
    acc += sky * clamp(l - 0.7, 0.0, 3.0) * w;
    w *= 0.94;
    p += stp;
  }
  gl_FragColor = vec4(vec3(acc / 112.0), 1.0);
}
`;

const SHAFTBLUR = `
precision highp float;
varying vec2 vUv;
uniform sampler2D tSrc;
uniform vec2 uTexel;
void main() {
  float s = 0.0;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) s += texture2D(tSrc, vUv + vec2(float(x), float(y)) * uTexel).r;
  }
  gl_FragColor = vec4(vec3(s / 9.0), 1.0);
}
`;

const COMPOSITE = `
precision highp float;
varying vec2 vUv;
uniform sampler2D tScene;
uniform sampler2D tBloom;
uniform sampler2D tAO;
uniform float uBloom;
uniform float uAOK;
uniform sampler2D tAdapt;
uniform vec4 uAuto;
uniform sampler2D tShaft;
uniform float uShaftK;
uniform float uVignette;
uniform float uGrain;
uniform float uSeed;
${NOISE}
${AGX}
void main() {
  vec3 c = texture2D(tScene, vUv).rgb;
  if (uAOK > 0.0) {
    float ao = texture2D(tAO, vUv).r;
    float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
    c *= mix(1.0, ao, uAOK * (1.0 - 0.75 * smoothstep(0.25, 1.1, l)));
  }
  if (uAuto.y > 0.5) {
    float avg = exp2(texture2D(tAdapt, vec2(0.5)).r * 14.0 - 12.0);
    c *= clamp(pow(uAuto.x / max(avg, 1e-3), 0.5), uAuto.z, uAuto.w);
  }
  c += texture2D(tShaft, vUv).r * 4.0 * uShaftK;
  c += texture2D(tBloom, vUv).rgb * uBloom;
  c = agx(c);
  vec2 q = vUv - 0.5;
  c *= 1.0 - uVignette * dot(q, q);
  c += (hash12(gl_FragCoord.xy + uSeed) - 0.5) * uGrain;
  gl_FragColor = vec4(c, 1.0);
}
`;

const FINAL = `
precision highp float;
varying vec2 vUv;
uniform sampler2D tSrc;
uniform vec2 uTexel;
uniform vec4 uRipple;
uniform float uLensWet;
uniform float uFlash;
uniform float uFxaa;
uniform float uSeed;
uniform float uAspect;
${NOISE}
vec3 fxaa(vec2 uv) {
  vec2 px = uTexel;
  vec3 nw = texture2D(tSrc, uv + vec2(-1.0, -1.0) * px).rgb;
  vec3 ne = texture2D(tSrc, uv + vec2(1.0, -1.0) * px).rgb;
  vec3 sw = texture2D(tSrc, uv + vec2(-1.0, 1.0) * px).rgb;
  vec3 se = texture2D(tSrc, uv + vec2(1.0, 1.0) * px).rgb;
  vec3 m = texture2D(tSrc, uv).rgb;
  const vec3 L = vec3(0.299, 0.587, 0.114);
  float lnw = dot(nw, L); float lne = dot(ne, L); float lsw = dot(sw, L); float lse = dot(se, L); float lm = dot(m, L);
  float lmin = min(lm, min(min(lnw, lne), min(lsw, lse)));
  float lmax = max(lm, max(max(lnw, lne), max(lsw, lse)));
  vec2 dir = vec2(-((lnw + lne) - (lsw + lse)), (lnw + lsw) - (lne + lse));
  float red = max((lnw + lne + lsw + lse) * 0.03125, 0.0078125);
  float rcp = 1.0 / (min(abs(dir.x), abs(dir.y)) + red);
  dir = clamp(dir * rcp, vec2(-8.0), vec2(8.0)) * px;
  vec3 a = 0.5 * (texture2D(tSrc, uv + dir * (1.0 / 3.0 - 0.5)).rgb + texture2D(tSrc, uv + dir * (2.0 / 3.0 - 0.5)).rgb);
  vec3 b = a * 0.5 + 0.25 * (texture2D(tSrc, uv - dir * 0.5).rgb + texture2D(tSrc, uv + dir * 0.5).rgb);
  float lb = dot(b, L);
  return (lb < lmin || lb > lmax) ? a : b;
}
void main() {
  vec2 uv = vUv;
  if (uRipple.w > 0.0) {
    vec2 d = (uv - uRipple.xy) * vec2(uAspect, 1.0);
    float r = length(d);
    float w = sin((r - uRipple.z) * 52.0) * exp(-abs(r - uRipple.z) * 8.0);
    uv += (d / max(r, 1e-4)) * w * uRipple.w;
  }
  float dropMask = 0.0;
  float dropDark = 0.0;
  float dropGlint = 0.0;
  if (uLensWet > 0.001) {
    // Beads of spray on the lens. Each is a tiny wide-angle lens that shows the scene upside down,
    // dark on the side away from the light and bright on the side towards it.
    vec2 p = uv * vec2(uAspect, 1.0) * 9.0;
    p.y -= uSeed * 0.004;
    vec2 id = floor(p);
    vec2 f = fract(p) - 0.5;
    float h = hash12(id);
    float life = fract(uSeed * 0.07 + h);
    float r = 0.05 + 0.13 * hash12(id + 7.0);
    vec2 c = vec2((hash12(id + 3.0) - 0.5) * 0.5, 0.3 - life * 0.6 + (hash12(id + 5.0) - 0.5) * 0.3);
    vec2 q = (f - c) / r;
    float ql = length(q);
    // The beads dry off one by one as uLensWet falls.
    dropMask = smoothstep(1.0, 0.8, ql) * step(1.0 - 0.3 * uLensWet, h);
    vec2 cuv = (id + 0.5 + c) / vec2(9.0 * uAspect, 9.0) + vec2(0.0, uSeed * 0.004 / 9.0);
    uv = mix(uv, cuv - (uv - cuv) * 0.5, dropMask);
    float edge = smoothstep(0.5, 0.98, ql) * dropMask;
    float lit = dot(q, vec2(-0.5, 0.87));
    dropDark = edge * clamp(0.55 - 0.75 * lit, 0.0, 1.0);
    dropGlint = edge * clamp(lit, 0.0, 1.0);
  }
  vec3 c = uFxaa > 0.5 ? fxaa(uv) : texture2D(tSrc, uv).rgb;
  c *= 1.0 - 0.45 * dropDark;
  c += vec3(0.62, 0.67, 0.72) * 0.16 * dropGlint;
  c += uFlash * vec3(0.72, 0.78, 1.0);
  gl_FragColor = vec4(c, 1.0);
}
`;

export class PostFX {
  constructor(renderer, opts) {
    this.renderer = renderer;
    this.hdr = opts.hdr;
    this.bloomOn = opts.bloom;
    this.fxaaOn = opts.fxaa;
    this.aoOn = !!opts.ao;
    const type = this.hdr ? THREE.HalfFloatType : THREE.UnsignedByteType;
    const mk = (t, depth) =>
      new THREE.WebGLRenderTarget(4, 4, {
        type: t, format: THREE.RGBAFormat, depthBuffer: !!depth, stencilBuffer: false,
        minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false,
      });
    this.rtScene = mk(type, true);
    this.depth = new THREE.DepthTexture(4, 4);
    this.depth.type = THREE.UnsignedIntType;
    this.depth.minFilter = THREE.NearestFilter;
    this.depth.magFilter = THREE.NearestFilter;
    this.rtScene.depthTexture = this.depth;
    this.rtLdr = mk(THREE.UnsignedByteType, false);
    this.rtLdr2 = mk(THREE.UnsignedByteType, false);
    this.rtShaft = mk(THREE.UnsignedByteType, false);
    this.rtShaft2 = mk(THREE.UnsignedByteType, false);
    this.mShaftBlur = pass(SHAFTBLUR, { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() } });
    this.mShaft = pass(SHAFT, { tScene: { value: this.rtScene.texture }, tDepth: { value: this.depth }, uSun: { value: new THREE.Vector2(0.5, 0.5) } });
    this.rtLum = mk(type, false);
    this.rtLum.setSize(64, 36);
    this.rtAdapt = [mk(type, false), mk(type, false)];
    this.rtAdapt[0].setSize(1, 1);
    this.rtAdapt[1].setSize(1, 1);
    this.adaptIdx = 0;
    this.adapted = false;
    this.lensOn = false;
    this.motionCut = false;
    this.invVP = new THREE.Matrix4();
    this.prevVP = new THREE.Matrix4();
    this.rtAO = mk(THREE.UnsignedByteType, false);
    this.rtAO2 = mk(THREE.UnsignedByteType, false);
    this.down = [];
    this.up = [];
    for (let i = 0; i < 4; i++) {
      this.down.push(mk(type, false));
      if (i < 3) this.up.push(mk(type, false));
    }
    const tri = new THREE.BufferGeometry();
    tri.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
    tri.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 0, 2, 0, 0, 2]), 2));
    this.quad = new THREE.Mesh(tri, null);
    this.quad.frustumCulled = false;
    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.scene = new THREE.Scene();
    this.scene.add(this.quad);

    this.mDown = pass(DOWN, { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() }, uThreshold: { value: 0 } });
    this.mUp = pass(UP, { tLow: { value: null }, tHigh: { value: null }, uTexel: { value: new THREE.Vector2() } });
    const proj = { value: new THREE.Vector4(1, 1, 1, 1000) };
    this.mAO = pass(AO(opts.aoSamples || 8), {
      tDepth: { value: this.depth }, uProj: proj, uProjScale: { value: new THREE.Vector2(1, 1) },
      uAO: { value: new THREE.Vector4(6, 2.2, 0.08, 0.004) }, uTexel: { value: new THREE.Vector2() },
    });
    this.mAOBlur = pass(AOBLUR, { tAO: { value: null }, tDepth: { value: this.depth }, uProj: proj, uDir: { value: new THREE.Vector2() } });
    this.mComp = pass(COMPOSITE, {
      tScene: { value: null }, tBloom: { value: null }, tAO: { value: this.rtAO.texture }, uBloom: { value: 0.55 },
      tAdapt: { value: null }, uAuto: { value: new THREE.Vector4(0.16, 0, 0.7, 1.9) },
      tShaft: { value: this.rtShaft2.texture }, uShaftK: { value: 0 },
      uAOK: { value: 0 }, uVignette: { value: 0.5 }, uGrain: { value: 0.012 }, uSeed: { value: 0 },
    });
    this.mLum = pass(LUM, { tSrc: { value: null } });
    this.mAdapt = pass(ADAPT, { tLow: { value: null }, tPrev: { value: null }, uRate: { value: 1 } });
    this.mLens = pass(LENS, {
      tSrc: { value: null }, tDepth: { value: this.depth }, uProj: { value: new THREE.Vector4(1, 1, 1, 1000) },
      uDof: { value: new THREE.Vector4(1, 0, 9, 0.9) }, uTexel: { value: new THREE.Vector2() },
      uInvVP: { value: this.invVP }, uPrevVP: { value: this.prevVP }, uMotionK: { value: 0 },
    });
    this.mFinal = pass(FINAL, {
      tSrc: { value: null }, uTexel: { value: new THREE.Vector2() }, uRipple: { value: new THREE.Vector4(0.5, 0.5, 0, 0) },
      uLensWet: { value: 0 }, uFlash: { value: 0 }, uFxaa: { value: 1 }, uSeed: { value: 0 }, uAspect: { value: 1 },
    });
    this.black = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1);
    this.black.needsUpdate = true;
    this.white = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1);
    this.white.needsUpdate = true;
  }

  setSize(w, h) {
    this.w = w;
    this.h = h;
    this.rtScene.setSize(w, h);
    this.depth.image.width = w;
    this.depth.image.height = h;
    this.depth.needsUpdate = true;
    this.rtLdr.setSize(w, h);
    this.rtLdr2.setSize(w, h);
    this.rtShaft.setSize(Math.max(2, w >> 2), Math.max(2, h >> 2));
    this.rtShaft2.setSize(Math.max(2, w >> 2), Math.max(2, h >> 2));
    this.rtAO.setSize(Math.max(2, w >> 1), Math.max(2, h >> 1));
    this.rtAO2.setSize(Math.max(2, w >> 1), Math.max(2, h >> 1));
    let bw = w;
    let bh = h;
    for (let i = 0; i < 4; i++) {
      bw = Math.max(2, bw >> 1);
      bh = Math.max(2, bh >> 1);
      this.down[i].setSize(bw, bh);
      if (i < 3) this.up[i].setSize(bw, bh);
    }
  }

  _draw(mat, target) {
    this.quad.material = mat;
    this.renderer.setRenderTarget(target);
    this.renderer.render(this.scene, this.cam);
  }

  /* Renders the post chain; the scene must already be in rtScene. */
  render(params, camera) {
    const r = this.renderer;
    const seed = params.seed || 0;
    this.mComp.uniforms.uSeed.value = seed;
    this.mFinal.uniforms.uSeed.value = seed;
    this.mFinal.uniforms.uAspect.value = this.w / this.h;
    this.mFinal.uniforms.uFxaa.value = this.fxaaOn ? 1 : 0;
    this.mFinal.uniforms.uRipple.value.set(params.rippleX, params.rippleY, params.rippleR, params.rippleA);
    this.mFinal.uniforms.uLensWet.value = params.lensWet || 0;
    this.mFinal.uniforms.uFlash.value = params.flash || 0;

    let aoTex = this.white;
    const aoK = this.aoOn && camera ? params.aoK || 0 : 0;
    if (aoK > 0) {
      const pe = camera.projectionMatrix.elements;
      const p = this.mAO.uniforms.uProj.value.set(1 / pe[0], 1 / pe[5], camera.near, camera.far);
      this.mAOBlur.uniforms.uProj.value.copy(p);
      this.mAO.uniforms.uProjScale.value.set(0.5 * pe[0], 0.5 * pe[5]);
      this.mAO.uniforms.uAO.value.set(params.aoRadius || 6, params.aoStrength || 2.0, 0.09, 0.012);
      this.mAO.uniforms.uTexel.value.set(1 / this.w, 1 / this.h);
      this._draw(this.mAO, this.rtAO);
      this.mAOBlur.uniforms.tAO.value = this.rtAO.texture;
      this.mAOBlur.uniforms.uDir.value.set(1 / this.rtAO.width, 0);
      this._draw(this.mAOBlur, this.rtAO2);
      this.mAOBlur.uniforms.tAO.value = this.rtAO2.texture;
      this.mAOBlur.uniforms.uDir.value.set(0, 1 / this.rtAO.height);
      this._draw(this.mAOBlur, this.rtAO);
      aoTex = this.rtAO.texture;
    }

    let bloomTex = this.black;
    if (this.bloomOn && this.hdr) {
      let src = this.rtScene;
      for (let i = 0; i < 4; i++) {
        this.mDown.uniforms.tSrc.value = src.texture;
        this.mDown.uniforms.uTexel.value.set(1 / src.width, 1 / src.height);
        this.mDown.uniforms.uThreshold.value = i === 0 ? 1.6 : 0;
        this._draw(this.mDown, this.down[i]);
        src = this.down[i];
      }
      let low = this.down[3];
      for (let i = 2; i >= 0; i--) {
        this.mUp.uniforms.tLow.value = low.texture;
        this.mUp.uniforms.tHigh.value = this.down[i].texture;
        this.mUp.uniforms.uTexel.value.set(1 / low.width, 1 / low.height);
        this._draw(this.mUp, this.up[i]);
        low = this.up[i];
      }
      bloomTex = this.up[0].texture;
    }
    // Exposure adaptation from a 64 x 36 log-luminance map of the scene (every tier with an HDR target).
    if (this.hdr && params.autoExposure !== false && params.day !== undefined) {
      this.mLum.uniforms.tSrc.value = this.rtScene.texture;
      this._draw(this.mLum, this.rtLum);
      const a = this.rtAdapt[this.adaptIdx];
      const b = this.rtAdapt[1 - this.adaptIdx];
      this.mAdapt.uniforms.tLow.value = this.rtLum.texture;
      this.mAdapt.uniforms.tPrev.value = a.texture;
      this.mAdapt.uniforms.uRate.value = this.adapted ? 1 - Math.exp(-Math.min(0.1, params.dt || 0.016) * 1.4) : 1;
      this._draw(this.mAdapt, b);
      this.adaptIdx = 1 - this.adaptIdx;
      this.adapted = true;
      this.mComp.uniforms.tAdapt.value = b.texture;
      // Inside the tank the exposure may swing widely; in the dark hall it barely moves, or the
      // bright tank would burn out against the black room.
      const m = Math.min(1, Math.max(0, params.macro || 0));
      this.mComp.uniforms.uAuto.value.set(0.045 + 0.115 * params.day, 1, 0.7 + 0.15 * m, 1.9 - 0.65 * m);
    } else {
      this.mComp.uniforms.uAuto.value.set(0.16, 0, 0.7, 1.9);
    }
    const shaftK = this.lensOn && camera ? params.shaftK || 0 : 0;
    if (shaftK > 0) {
      this.mShaft.uniforms.uSun.value.set(params.sunX, params.sunY);
      this._draw(this.mShaft, this.rtShaft);
      // The 3x3 mean hides the per-pixel jitter of the march.
      this.mShaftBlur.uniforms.tSrc.value = this.rtShaft.texture;
      this.mShaftBlur.uniforms.uTexel.value.set(1 / this.rtShaft.width, 1 / this.rtShaft.height);
      this._draw(this.mShaftBlur, this.rtShaft2);
    }
    this.mComp.uniforms.uShaftK.value = shaftK;
    this.mComp.uniforms.tScene.value = this.rtScene.texture;
    this.mComp.uniforms.tBloom.value = bloomTex;
    this.mComp.uniforms.tAO.value = aoTex;
    this.mComp.uniforms.uAOK.value = aoK;
    this.mComp.uniforms.uBloom.value = this.bloomOn && this.hdr ? 0.5 : 0;
    this._draw(this.mComp, this.rtLdr);
    let src = this.rtLdr;
    const dofK = this.lensOn && camera ? params.dofK || 0 : 0;
    const motK = this.lensOn && camera && !this.motionCut ? params.motionK || 0 : 0;
    if (dofK > 0 || motK > 0) {
      const pe = camera.projectionMatrix.elements;
      const lu = this.mLens.uniforms;
      lu.tSrc.value = this.rtLdr.texture;
      lu.uProj.value.set(1 / pe[0], 1 / pe[5], camera.near, camera.far);
      const k = this.h / 900;
      const maxCoc = 7 * k;
      lu.uDof.value.set(params.dofFocus || 1000, 10 * k * dofK, maxCoc, (maxCoc * maxCoc) / 88);
      lu.uTexel.value.set(1 / this.w, 1 / this.h);
      lu.uMotionK.value = motK;
      this._draw(this.mLens, this.rtLdr2);
      src = this.rtLdr2;
    }
    this.mFinal.uniforms.tSrc.value = src.texture;
    this.mFinal.uniforms.uTexel.value.set(1 / this.w, 1 / this.h);
    this._draw(this.mFinal, null);
    r.setRenderTarget(null);
  }
}
