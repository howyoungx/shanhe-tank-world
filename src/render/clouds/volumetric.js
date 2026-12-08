// The cloud layer as one volume. A full-screen pass at a fraction of the
// scene resolution marches the view ray through every cloud it meets, nearest
// first, lighting each sample with the sun's transmittance through the same
// cloud. The result is composited back over the scene with a depth-aware
// upsample, so a ridge in front of a cloud hides it and a cloud in front of a
// far slope draws over it.

import * as THREE from 'three';
import { U } from '../uniforms.js';
import { buildCloudNoise } from './noise3d.js';

export const MAX_CLOUDS = 12;
export const MAX_LOBES = 8;

const VERT = `
precision highp float;
in vec3 position;
in vec2 uv;
out vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

const QUAD_VERT = `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

// Ray distance along the view ray for a depth-buffer value; the camera rays
// are built from the camera basis so the three passes agree on them.
const RAY = `
uniform vec4 uProj;
uniform vec3 uCamPos;
uniform vec3 uCamFwd;
uniform vec3 uCamRight;
uniform vec3 uCamUp;
float viewZ(float d) { float z = d * 2.0 - 1.0; return 2.0 * uProj.z * uProj.w / (uProj.w + uProj.z - z * (uProj.w - uProj.z)); }
vec3 viewRay(vec2 ndc) { return normalize(uCamFwd + uCamRight * ndc.x + uCamUp * ndc.y); }
`;

const VOL_FRAG = `
precision highp float;
precision highp sampler3D;
in vec2 vUv;
layout(location = 0) out vec4 oColor;
layout(location = 1) out vec4 oAux;
uniform sampler2D tDepth;
uniform sampler3D uNoise3D;
uniform vec4 uLobeA[96];
uniform vec4 uLobeB[96];
uniform vec4 uCloudS[12];
uniform vec4 uCloudP[12];
uniform vec4 uCloudQ[12];
uniform vec4 uCloudR[12];
uniform float uTime;
uniform float uMacro;
uniform float uNight;
uniform float uExposure;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uSkyAmb;
uniform vec3 uGroundAmb;
uniform vec3 uMoonColor;
uniform vec3 uFogSun;
uniform vec3 uFogAnti;
uniform vec3 uHazeSun;
uniform vec3 uHazeAnti;
uniform float uFogDensity;
${RAY}

const float SIGMA = 0.016;
const float FAR = 5.0e4;

float hg(float mu, float g) { return (1.0 - g * g) / pow(1.0 + g * g - 2.0 * g * mu, 1.5); }
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }

// The cloud's coarse shape at a point: the largest lobe falloff there, 1 at a
// lobe centre and 0 at its surface, cut by the flat base. hf is the height in
// the cloud, 0 at the base and 1 at the top.
float shape(vec3 p, int row0, int cnt, float baseY, float topY, out float hf) {
  float f = 0.0;
  hf = clamp((p.y - baseY) / max(topY - baseY, 1.0), 0.0, 1.0);
  for (int j = 0; j < cnt; j++) {
    vec4 a = uLobeA[row0 + j];
    vec4 b = uLobeB[row0 + j];
    vec3 q = (p - a.xyz) * b.xyz;
    // The whole ellipsoid, cut by the flat base: the walls lean in below the equator.
    float r2 = dot(q, q);
    if (r2 < 1.0 && q.y > a.w) {
      float h = (q.y - a.w) / max(b.w - a.w, 0.05);
      f = max(f, (1.0 - r2) * smoothstep(0.0, 0.1, h) * (1.0 - smoothstep(0.7, 1.0, h)));
    }
  }
  return f;
}

// Billows: the shape eroded by large Perlin-Worley lumps and small Worley cells.
float density(float f, float hf, vec3 p, float seed) {
  vec3 w = p + vec3(uTime * 3.0, uTime * 0.8, uTime * 1.6) + seed * 977.0;
  vec4 n = texture(uNoise3D, w / 1500.0);
  vec4 m = texture(uNoise3D, w / 420.0 + 0.37);
  float det = m.g * 0.6 + m.b * 0.4;
  float e = (1.0 - smoothstep(0.15, 0.85, n.g)) * 0.45 + (1.0 - n.r) * 0.3 + (1.0 - det) * 0.22 * (0.4 + 0.6 * hf);
  return clamp((f - e) / max(1.0 - e, 0.05) * 1.6, 0.0, 1.0);
}

// Rain under a cloud: a soft-edged column down to the ground, streaked by a noise stretched
// along the fall, with its leading edge at 'fall' of the way down.
float rainDensity(vec3 p, vec2 cxz, vec4 cr, float baseY, float seed) {
  float radial = 1.0 - smoothstep(0.5, 1.0, length(p.xz - cxz) / cr.y);
  if (radial <= 0.0) return 0.0;
  float hf = clamp((p.y - cr.x) / max(baseY - cr.x, 1.0), 0.0, 1.0);
  float front = 1.0 - smoothstep(cr.z - 0.08, cr.z + 0.02, 1.0 - hf);
  float n = texture(uNoise3D, vec3(p.x / 420.0, p.y / 2400.0 + uTime * 0.2, p.z / 420.0) + seed * 13.0).g;
  float n2 = texture(uNoise3D, vec3(p.x / 150.0, p.y / 1500.0 + uTime * 0.3, p.z / 150.0) + seed * 7.0).b;
  float streak = smoothstep(0.2, 0.8, n * 0.65 + n2 * 0.35);
  return radial * front * (0.3 + 0.7 * streak) * cr.w;
}

// Marches one ray segment through a rain column.
void marchRain(vec3 ro, vec3 rd, float t0, float t1, float jitter, vec2 cxz, vec4 cr, float baseY, float seed, inout vec3 acc, inout float Tf, inout float front) {
  float dt = (t1 - t0) / 14.0;
  float t = t0 + dt * jitter;
  for (int i = 0; i < 14; i++) {
    vec3 p = ro + rd * t;
    float dn = rainDensity(p, cxz, cr, baseY, seed);
    if (dn > 0.002) {
      if (t < front) front = t;
      float hf = clamp((p.y - cr.x) / max(baseY - cr.x, 1.0), 0.0, 1.0);
      vec3 rc = (uSkyAmb * 1.5 + uSunColor * 0.16 * (0.35 + 0.65 * hf) + uMoonColor * 0.6) * vec3(0.46, 0.48, 0.52);
      float al = 1.0 - exp(-dn * dt * 5.5e-4);
      acc += Tf * al * rc;
      Tf *= 1.0 - al;
    }
    t += dt;
  }
}

// Distance haze for a cloud of opacity 'cover' and colour 'col' (not premultiplied).
vec3 aerial(vec3 col, vec3 wp, float cover) {
  vec3 d = wp - uCamPos;
  float dist = length(d);
  float hAvg = (wp.y + uCamPos.y) * 0.5;
  float dens = uFogDensity * exp(-max(hAvg - 1200.0, 0.0) / 1500.0);
  float t = exp(-dist * dens);
  vec2 dh = d.xz / max(length(d.xz), 1e-3);
  vec2 sh = uSunDir.xz / max(length(uSunDir.xz), 1e-3);
  float s = max(dot(dh, sh), 0.0);
  return mix(mix(uHazeAnti, uHazeSun, s * s), col, t) * cover;
}

void main() {
  vec3 rd = viewRay(vUv * 2.0 - 1.0);
  vec3 ro = uCamPos;
  float d = texture(tDepth, vUv).r;
  float tMax = d >= 0.99999 ? FAR : viewZ(d) / max(dot(rd, uCamFwd), 0.05);
  float invY = 1.0 / (abs(rd.y) < 1e-4 ? 1e-4 : rd.y);

  // The clouds this ray meets, nearest first (at most four).
  float tA[4];
  float tB[4];
  int idx[4];
  int n = 0;
  for (int i = 0; i < 12; i++) {
    vec4 s = uCloudS[i];
    if (s.z <= 0.0) continue;
    vec2 oc = ro.xz - s.xy;
    float a = max(dot(rd.xz, rd.xz), 1e-6);
    float b = dot(oc, rd.xz);
    float c = dot(oc, oc) - s.z * s.z;
    float disc = b * b - a * c;
    if (disc <= 0.0) continue;
    float sq = sqrt(disc);
    float ta = max((-b - sq) / a, 0.0);
    float tb = (-b + sq) / a;
    // A raining cloud's column reaches down to the ground.
    float yb = uCloudR[i].w > 0.001 ? min(s.w, uCloudR[i].x) : s.w;
    float y0 = (yb - ro.y) * invY;
    float y1 = (uCloudP[i].x - ro.y) * invY;
    ta = max(ta, min(y0, y1));
    tb = min(min(tb, max(y0, y1)), tMax);
    if (tb <= ta) continue;
    int m = n;
    if (n < 4) n++;
    else if (ta >= tA[3]) continue;
    else m = 3;
    int k = m;
    while (k > 0 && tA[k - 1] > ta) {
      tA[k] = tA[k - 1];
      tB[k] = tB[k - 1];
      idx[k] = idx[k - 1];
      k--;
    }
    tA[k] = ta;
    tB[k] = tb;
    idx[k] = i;
  }

  vec3 col = vec3(0.0);
  float T = 1.0;
  float front = FAR;
  float jitter = ign(gl_FragCoord.xy);
  float mu = dot(rd, uSunDir);
  float phase = min(mix(hg(mu, 0.72), hg(mu, -0.2), 0.55), 3.0);
  for (int ci = 0; ci < 4; ci++) {
    if (ci >= n) break;
    int c = idx[ci];
    vec4 cp = uCloudP[c];
    vec4 cq = uCloudQ[c];
    vec4 cr = uCloudR[c];
    int row0 = int(cp.y + 0.5);
    int cnt = int(cp.z + 0.5);
    float baseY = uCloudS[c].w;
    float topY = cp.x;
    float R = uCloudS[c].z;
    // The ray is in the rain column below the base and in the cloud above it.
    float tBase = (baseY - ro.y) * invY;
    float tc0 = rd.y > 0.0 ? max(tA[ci], tBase) : tA[ci];
    float tc1 = rd.y > 0.0 ? tB[ci] : min(tB[ci], tBase);
    float tr0 = rd.y > 0.0 ? tA[ci] : max(tA[ci], tBase);
    float tr1 = rd.y > 0.0 ? min(tB[ci], tBase) : tB[ci];
    vec3 acc = vec3(0.0);
    float Tf = 1.0;
    // Looking up, the rain is in front of the cloud.
    if (rd.y > 0.0 && cr.w > 0.001 && tr1 > tr0) marchRain(ro, rd, tr0, tr1, jitter, uCloudS[c].xy, cr, baseY, cq.z, acc, Tf, front);
    if (tc1 > tc0) {
    float dt = (tc1 - tc0) / float(STEPS);
    float t = tc0 + dt * jitter;
    for (int i = 0; i < STEPS; i++) {
      vec3 p = ro + rd * t;
      float hf;
      float f = shape(p, row0, cnt, baseY, topY, hf);
      if (f > 0.0) {
        float dn = density(f, hf, p, cq.z) * cp.w;
        if (dn > 0.004) {
          if (t < front) front = t;
          // Sun: optical depth through the same cloud towards the sun.
          float tau = 0.0;
          float hl;
          for (int k = 1; k <= 3; k++) {
            float s = float(k) * 0.2 * R;
            tau += shape(p + uSunDir * s, row0, cnt, baseY, topY, hl) * s;
          }
          tau *= SIGMA * 0.5;
          float sunT = 0.4 * exp(-tau) + 0.4 * exp(-tau * 0.2) + 0.2 * exp(-tau * 0.04);
          float under = mix(0.35, 1.0, smoothstep(0.0, 0.5, hf));
          vec3 amb = mix(uGroundAmb * 1.5 + uSkyAmb * 0.4, uSkyAmb * 1.55, hf) * (0.55 + 0.45 * hf) * mix(1.0, 0.2, uNight);
          float load = cq.x;
          vec3 lit = uSunColor * sunT * phase * 0.8 * under * (1.0 - 0.45 * load * (1.0 - hf));
          // At night the top of a cloud catches the moon; its base stays dark.
          vec3 c0 = vec3(0.9, 0.905, 0.91) * (lit + amb * (1.0 - 0.35 * load * (1.0 - hf)) + uMoonColor * 0.35 * (0.15 + 0.85 * hf * hf));
          c0 += vec3(0.7, 0.78, 1.0) * cq.y * (0.6 + hf) * 3.0;
          float al = 1.0 - exp(-dn * SIGMA * dt * 2.4);
          acc += Tf * al * c0;
          Tf *= 1.0 - al;
          if (Tf < 0.03) break;
        }
      }
      t += dt;
    }
    }
    // Looking down, the rain is behind the cloud.
    if (rd.y <= 0.0 && cr.w > 0.001 && tr1 > tr0) marchRain(ro, rd, tr0, tr1, jitter, uCloudS[c].xy, cr, baseY, cq.z, acc, Tf, front);
    if (uMacro < 0.5 && Tf < 0.999) acc = aerial(acc / (1.0 - Tf), vec3(uCloudS[c].x, baseY + 0.5 * (topY - baseY), uCloudS[c].y), 1.0 - Tf);
    col += T * acc;
    T *= Tf;
    if (T < 0.03) break;
  }
  oColor = vec4(col * uExposure, T);
  oAux = vec4(tMax, front, 0.0, 1.0);
}
`;

// Ray distance of the scene at every pixel, for the depth-aware upsample.
const LIN_FRAG = `
precision highp float;
varying vec2 vUv;
uniform sampler2D tDepth;
${RAY}
void main() {
  vec3 rd = viewRay(vUv * 2.0 - 1.0);
  float d = texture2D(tDepth, vUv).r;
  gl_FragColor = vec4(d >= 0.99999 ? 5.0e4 : viewZ(d) / max(dot(rd, uCamFwd), 0.05), 0.0, 0.0, 1.0);
}
`;

// Depth-aware upsample of the cloud buffer. A low-resolution texel is trusted
// when the cloud it holds starts in front of this pixel's surface, or when it
// was marched to about the same depth as this pixel's surface.
const COMP_FRAG = `
precision highp float;
varying vec2 vUv;
uniform sampler2D tCloud;
uniform sampler2D tAux;
uniform sampler2D tLin;
uniform vec2 uTexel;
void main() {
  float zs = texture2D(tLin, vUv).r;
  vec2 st = vUv / uTexel - 0.5;
  vec2 f = fract(st);
  vec2 base = (floor(st) + 0.5) * uTexel;
  vec4 acc = vec4(0.0);
  float w = 0.0;
  for (int j = 0; j < 2; j++) {
    for (int i = 0; i < 2; i++) {
      vec2 uv = base + vec2(float(i), float(j)) * uTexel;
      vec4 a = texture2D(tAux, uv);
      float bw = (i == 0 ? 1.0 - f.x : f.x) * (j == 0 ? 1.0 - f.y : f.y);
      float rel = abs(zs - a.r) / max(min(zs, a.r), 1.0);
      float wt = bw * (a.g < zs ? 1.0 : 1.0 / (1.0 + 64.0 * rel * rel));
      acc += texture2D(tCloud, uv) * wt;
      w += wt;
    }
  }
  if (w > 1e-4) acc /= w;
  gl_FragColor = vec4(acc.rgb, 1.0 - acc.a);
}
`;

export class CloudVolume {
  constructor(post, steps, div) {
    this.post = post;
    this.lobeA = new Float32Array(MAX_CLOUDS * MAX_LOBES * 4);
    this.lobeB = new Float32Array(MAX_CLOUDS * MAX_LOBES * 4);
    this.cloudS = new Float32Array(MAX_CLOUDS * 4);
    this.cloudP = new Float32Array(MAX_CLOUDS * 4);
    this.cloudQ = new Float32Array(MAX_CLOUDS * 4);
    this.cloudR = new Float32Array(MAX_CLOUDS * 4);
    const opt = {
      type: THREE.HalfFloatType, format: THREE.RGBAFormat, depthBuffer: false, stencilBuffer: false,
      minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, generateMipmaps: false,
    };
    this.rt = new THREE.WebGLRenderTarget(4, 4, Object.assign({ count: 2 }, opt));
    this.rtLin = new THREE.WebGLRenderTarget(4, 4, opt);
    this.cam = {
      uProj: { value: new THREE.Vector4(1, 1, 1, 1000) },
      uCamPos: { value: new THREE.Vector3() },
      uCamFwd: { value: new THREE.Vector3(0, 0, -1) },
      uCamRight: { value: new THREE.Vector3(1, 0, 0) },
      uCamUp: { value: new THREE.Vector3(0, 1, 0) },
    };
    this.noise = buildCloudNoise(64);
    this.mLin = new THREE.ShaderMaterial({
      vertexShader: QUAD_VERT, fragmentShader: LIN_FRAG, depthTest: false, depthWrite: false,
      uniforms: Object.assign({ tDepth: { value: post.depth } }, this.cam),
    });
    this.mComp = new THREE.ShaderMaterial({
      vertexShader: QUAD_VERT, fragmentShader: COMP_FRAG, depthTest: false, depthWrite: false, transparent: true, premultipliedAlpha: true,
      uniforms: { tCloud: { value: this.rt.textures[0] }, tAux: { value: this.rt.textures[1] }, tLin: { value: this.rtLin.texture }, uTexel: { value: new THREE.Vector2() } },
    });
    this.mVol = null;
    this.configure(steps, div);
  }

  configure(steps, div) {
    this.div = div;
    if (this.mVol) this.mVol.dispose();
    this.mVol = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3, vertexShader: VERT, fragmentShader: VOL_FRAG, defines: { STEPS: steps },
      depthTest: false, depthWrite: false, blending: THREE.NoBlending,
      uniforms: Object.assign({
        tDepth: { value: this.post.depth }, uNoise3D: { value: this.noise },
        uLobeA: { value: this.lobeA }, uLobeB: { value: this.lobeB },
        uCloudS: { value: this.cloudS }, uCloudP: { value: this.cloudP }, uCloudQ: { value: this.cloudQ }, uCloudR: { value: this.cloudR },
        uTime: U.uTime, uMacro: U.uMacro, uNight: U.uNight, uExposure: U.uExposure,
        uSunDir: U.uSunDir, uSunColor: U.uSunColor, uSkyAmb: U.uSkyAmb, uGroundAmb: U.uGroundAmb, uMoonColor: U.uMoonColor,
        uFogSun: U.uFogSun, uFogAnti: U.uFogAnti, uHazeSun: U.uHazeSun, uHazeAnti: U.uHazeAnti, uFogDensity: U.uFogDensity,
      }, this.cam),
    });
  }

  // Between the solid world and the see-through things, with the scene already in post.rtScene.
  render(gl, camera) {
    const post = this.post;
    const w = post.w;
    const h = post.h;
    const cw = Math.max(2, Math.round(w / this.div));
    const ch = Math.max(2, Math.round(h / this.div));
    if (this.rt.width !== cw || this.rt.height !== ch) this.rt.setSize(cw, ch);
    if (this.rtLin.width !== w || this.rtLin.height !== h) this.rtLin.setSize(w, h);
    const e = camera.matrixWorld.elements;
    const pe = camera.projectionMatrix.elements;
    const tanH = Math.tan((camera.fov * Math.PI) / 360);
    this.cam.uProj.value.set(1 / pe[0], 1 / pe[5], camera.near, camera.far);
    this.cam.uCamPos.value.setFromMatrixPosition(camera.matrixWorld);
    this.cam.uCamFwd.value.set(-e[8], -e[9], -e[10]);
    this.cam.uCamRight.value.set(e[0], e[1], e[2]).multiplyScalar(tanH * camera.aspect);
    this.cam.uCamUp.value.set(e[4], e[5], e[6]).multiplyScalar(tanH);
    this.mComp.uniforms.uTexel.value.set(1 / cw, 1 / ch);
    post._draw(this.mLin, this.rtLin);
    post._draw(this.mVol, this.rt);
    post._draw(this.mComp, post.rtScene);
  }
}
