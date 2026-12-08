// The tank's terrain: one merged mesh for the exhibit view, a chunked
// level-of-detail set for flying inside, and the shader that draws both.

import * as THREE from 'three';
import { H_W, H_H, H_STEP, H_QUANT, X0, Z0, X1, Z1, SIM_W, SIM_H, SIM_CELL, SIM_CELL_AREA } from '../../core/config.js';
import { U, lightUniforms, dataTexture } from '../uniforms.js';
import { NOISE, LIGHT, BUMP } from '../glsl.js';
import { buildNormalMap, buildMaterialMap, buildHorizonMaps, tankNodes12, buildNoiseTexture } from './maps.js';

const VERT = `
varying vec3 vWorld;
void main() {
  vWorld = position;
  gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);
}
`;

const FRAG = `
varying vec3 vWorld;
uniform sampler2D uNormalTex;
uniform sampler2D uMatTex;
uniform sampler2D uFallTex;
uniform sampler2D uSimA;
uniform sampler2D uSimB;
uniform sampler2D uAccTex;
uniform sampler2D uNoiseTex;
uniform sampler2D uRockDetail;
uniform sampler2D uGroundDetail;
uniform vec4 uTankRect;
uniform vec4 uLanding;
uniform float uFallFlow[12];
uniform float uAutumn;
uniform vec4 uGust;
uniform float uGustK;
uniform float uAirTemp;
uniform vec3 uSkyZenith;
${NOISE}
${LIGHT}
${BUMP}

vec4 cliffTex(vec2 spX, vec2 spZ, vec2 w, vec2 scale) {
  return texture2D(uNoiseTex, spX / scale) * w.x + texture2D(uNoiseTex, spZ / scale) * w.y;
}

void main() {
  vec2 uv = (vWorld.xz - uTankRect.xy) * uTankRect.zw;
  vec4 nt = texture2D(uNormalTex, uv);
  vec3 N = normalize(nt.xyz * 2.0 - 1.0);
  float cavity = nt.a * 2.0;
  vec4 mt = texture2D(uMatTex, uv);
  vec4 sA = texture2D(uSimA, uv);
  vec4 sB = texture2D(uSimB, uv);
  float acc = texture2D(uAccTex, uv).r;
  float px = max(fwidth(vWorld.x), fwidth(vWorld.z));
  float slope = 1.0 - N.y;

  /* Band limits: no detail finer than a pixel. */
  float fine = 1.0 - smoothstep(1.2, 3.0, px);
  float mid = 1.0 - smoothstep(7.0, 17.0, px);
  float big = 1.0 - smoothstep(45.0, 110.0, px);
  vec4 nA = texture2D(uNoiseTex, vWorld.xz / 5760.0);
  vec4 nB = texture2D(uNoiseTex, vWorld.xz / 896.0);
  vec4 nC = texture2D(uNoiseTex, vWorld.xz / 160.0);

  /* Weathered granite, albedo 0.20 - 0.36. */
  vec3 rock = mix(vec3(0.165, 0.158, 0.148), vec3(0.285, 0.272, 0.252), nA.r * 0.55 + nB.g * 0.45);
  rock *= 1.0 + (nC.b - 0.5) * 0.2 * fine;
  float cliff = smoothstep(0.3, 0.58, slope);
  vec2 cw = abs(N.xz);
  cw = cw * cw;
  cw /= max(cw.x + cw.y, 1e-5);
  vec2 spX = vec2(vWorld.z, vWorld.y);
  vec2 spZ = vec2(vWorld.x, vWorld.y);
  float streak = cliffTex(spX, spZ, cw, vec2(300.0, 12000.0)).b;
  float streak2 = cliffTex(spX, spZ, cw, vec2(900.0, 30000.0)).g;
  float joints = abs(cliffTex(spX, spZ, cw, vec2(1600.0, 5200.0)).r - 0.5) * 2.0;
  float joints2 = abs(cliffTex(spX, spZ, cw, vec2(520.0, 1900.0)).a - 0.5) * 2.0;
  float crack = (1.0 - smoothstep(0.0, 0.06, joints)) + 0.6 * (1.0 - smoothstep(0.0, 0.05, joints2));
  float stain = smoothstep(0.6, 0.78, streak) * 0.75 + smoothstep(0.5, 0.8, streak2) * 0.5;
  float structure = cliff * (1.0 - smoothstep(1.0, 4.0, px));
  float patchA = cliffTex(spX, spZ, cw, vec2(430.0, 310.0)).g;
  float patchB = cliffTex(spX, spZ, cw, vec2(150.0, 96.0)).a;
  float gap = smoothstep(0.42, 0.62, patchA) * smoothstep(0.3, 0.7, nC.g);
  vec4 nD = texture2D(uNoiseTex, vWorld.xz / 23.0);
  float grain = 1.0 - smoothstep(0.35, 0.9, px);
  rock *= 1.0 - structure * min(0.7, 0.5 * stain + 0.3 * crack * gap);
  rock *= 1.0 + structure * (0.26 * (patchA - 0.5) + 0.18 * (patchB - 0.5));
  rock *= 1.0 + (nD.r - 0.5) * 0.18 * grain;
  float relief = structure * (streak * 0.9 + streak2 * 1.4 - crack * gap * 1.0 + (patchB - 0.5) * 1.4 + (patchA - 0.5) * 4.5) + fine * (nC.r - 0.5) * 0.5 + grain * (nD.g - 0.5) * 0.3 + mid * (nB.a - 0.5) * 1.6 * (1.0 - cliff);
  float nearE = (1.0 - smoothstep(1.0, 2.6, px)) * (1.0 - uMacro);
  float nearF = (1.0 - smoothstep(0.18, 0.5, px)) * (1.0 - uMacro);
  vec4 nE = texture2D(uNoiseTex, vec2(vWorld.x * 0.8 + vWorld.z * 0.6, vWorld.z * 0.8 - vWorld.x * 0.6) / 96.0);
  vec4 nF = texture2D(uNoiseTex, vWorld.xz / 14.0);
  relief += nearE * (nE.g - 0.5) * 0.34 + nearF * (nF.r - 0.5) * 0.045;
  N = bumpNormal(N, vWorld, relief, 1.0);

  /* Vegetation. */
  float forest = mt.r;
  float meadow = mt.g;
  float rockM = mt.b;
  float rockW = clamp(rockM + smoothstep(0.52, 0.78, slope), 0.0, 1.0);
  float autumn = clamp(uAutumn, 0.0, 1.0);
  float winter = clamp(uAutumn - 1.0, 0.0, 1.0);
  float crown = texture2D(uNoiseTex, vWorld.xz / 192.0).a;
  float crownVis = 1.0 - smoothstep(1.5, 5.0, px);
  vec3 conifer = vec3(0.022, 0.038, 0.022) * (0.7 + 0.55 * crown * crownVis + 0.35 * (1.0 - crownVis) * nB.r);
  vec3 grass = mix(vec3(0.085, 0.115, 0.045), vec3(0.27, 0.215, 0.10), autumn);
  grass = mix(grass, vec3(0.19, 0.165, 0.11), winter);
  grass *= 0.88 + 0.24 * nB.b * mid + 0.2 * (nC.g - 0.5) * fine;
  vec3 alpine = mix(vec3(0.13, 0.14, 0.085), vec3(0.175, 0.145, 0.095), autumn);
  vec3 litter = vec3(0.085, 0.066, 0.046);
  vec3 veg = mix(litter, conifer, smoothstep(0.06, 0.42, forest));
  veg = mix(veg, grass, meadow * (1.0 - forest));
  veg = mix(veg, alpine, smoothstep(0.25, 0.6, rockM) * (1.0 - cliff));
  /* Dry stream beds: pale gravel where a channel runs. The bed is wider than the water and broken
     into bars, so the stream sits inside it rather than beside it. */
  vec2 bx = vec2(1.0 / 1024.0, 1.0 / 640.0) * mix(0.9, 2.2, smoothstep(0.93, 0.985, normalize(nt.xyz * 2.0 - 1.0).y));
  float accW = max(acc, max(max(texture2D(uAccTex, uv + bx).r, texture2D(uAccTex, uv - bx).r), max(texture2D(uAccTex, uv + vec2(bx.x, -bx.y)).r, texture2D(uAccTex, uv + vec2(-bx.x, bx.y)).r)));
  float bed = smoothstep(0.5, 0.68, accW + (nB.a - 0.5) * 0.14 + (nC.r - 0.5) * 0.1) * (1.0 - uMacro);
  bed *= 1.0 - 0.5 * smoothstep(0.55, 0.8, nE.g);
  vec3 gravel = mix(vec3(0.19, 0.175, 0.15), vec3(0.27, 0.25, 0.21), smoothstep(0.35, 0.75, nC.g)) * (0.82 + 0.36 * nD.r);
  veg = mix(veg, gravel, bed * 0.75 * (1.0 - forest));
  if (nearE > 0.001) {
    float tuft = smoothstep(0.3, 0.75, nE.r * 0.4 + nF.g * 0.3 + nC.g * 0.3);
    vec3 ground = mix(grass * 0.72, grass * 1.22, tuft);
    ground = mix(ground, litter * (0.55 + 0.9 * nE.b), forest * 0.85);
    veg = mix(veg, ground, nearE * (1.0 - rockW));
    rock *= 1.0 + nearE * (nE.r - 0.5) * 0.55 + nearF * (nF.b - 0.5) * 0.35;
  }
  vec3 albedo = mix(veg, rock, rockW);
#ifdef DETAIL
  {
    // Baked detail: gradient (RG), height (B), cavity (A). Rock is triplanar at two scales, ground top-down.
    vec3 an = abs(normalize(nt.xyz * 2.0 - 1.0));
    vec3 tw = an * an;
    tw /= tw.x + tw.y + tw.z;
    vec4 ra = texture2D(uRockDetail, vWorld.zy / 26.0) * tw.x + texture2D(uRockDetail, vWorld.xz / 26.0) * tw.y + texture2D(uRockDetail, vWorld.xy / 26.0) * tw.z;
    vec4 rb = texture2D(uRockDetail, vWorld.zy / 170.0 + 0.31) * tw.x + texture2D(uRockDetail, vWorld.xz / 170.0 + 0.31) * tw.y + texture2D(uRockDetail, vWorld.xy / 170.0 + 0.31) * tw.z;
    vec2 rg = (ra.xy * 2.0 - 1.0) + (rb.xy * 2.0 - 1.0) * 0.9;
    vec3 rpert = vec3(0.0, rg.y, rg.x) * tw.x + vec3(rg.x, 0.0, rg.y) * tw.y + vec3(rg.x, rg.y, 0.0) * tw.z;
    float rh = ra.z * 0.6 + rb.z * 0.4;
    vec4 ga = texture2D(uGroundDetail, vWorld.xz / 8.0);
    vec4 gb = texture2D(uGroundDetail, vWorld.xz / 61.0 + 0.5);
    vec2 gg = (ga.xy * 2.0 - 1.0) + (gb.xy * 2.0 - 1.0) * 0.7;
    float gh = ga.z * 0.6 + gb.z * 0.4;
    float nearK = 1.0 - smoothstep(0.35, 1.6, px);
    N = normalize(N + rpert * rockW * 1.15 + vec3(gg.x, 0.0, gg.y) * (1.0 - rockW) * 0.55 * nearK);
    albedo *= mix(1.0, (0.58 + 0.84 * rh) * (0.72 + 0.56 * ra.w), rockW);
    albedo *= mix(1.0, 0.8 + 0.4 * gh, (1.0 - rockW) * (0.45 + 0.55 * nearK));
    cavity *= mix(1.0, 0.55 + 0.9 * ra.w, rockW);
  }
#endif

  /* A gust stroke: grass and dust flatten into a bright band along it. */
  if (uGustK > 0.001) {
    vec2 ga = uGust.xy - vWorld.xz;
    vec2 gd = uGust.zw - uGust.xy;
    float gt = clamp(dot(-ga, gd) / max(dot(gd, gd), 1.0), 0.0, 1.0);
    float gk = (1.0 - smoothstep(60.0, 420.0, length(ga + gd * gt))) * uGustK;
    albedo = mix(albedo, albedo * 1.55 + 0.03, gk * 0.6);
  }

  /* Snow: plateaus and gentle ground, never the cliffs, half hidden by canopy. */
  float snow = sB.r * (1.0 - 0.55 * forest) * (1.0 - 0.8 * cliff);
  albedo = mix(albedo, vec3(0.86, 0.88, 0.92), snow);

  /* Wet ground and the dark band behind a running waterfall. */
  float wet = sA.b * (1.0 - snow);
  float fi = texture2D(uFallTex, uv).r * 255.0;
  float band = 0.0;
  if (fi > 0.5) band = mt.a * smoothstep(0.02, 0.45, uFallFlow[int(fi + 0.5) - 1]);
  albedo *= mix(1.0, 0.5, max(wet * 0.85, band));

  /* Rain on the ground: water stands in the hollows of flat ground, drops
     ring the surface, and each impact throws up a fleck of spray. Snow does
     none of this: the same field is read as snowfall when the air is cold. */
  float rainK = sB.g * smoothstep(0.0, 1.5, uAirTemp - 0.0065 * (vWorld.y - 1200.0)) * (1.0 - uMacro);
  float pud = 0.0;
  float splash = 0.0;
  float flatK = smoothstep(0.93, 0.985, normalize(nt.xyz * 2.0 - 1.0).y) * (1.0 - snow);
  if (flatK > 0.001 && wet > 0.02 && px < 14.0) {
    float hollow = nE.g * 0.55 + nC.r * 0.45;
    pud = smoothstep(0.0, 0.04, 0.06 + 0.3 * wet - hollow) * flatK * (1.0 - smoothstep(3.0, 14.0, px));
    N = normalize(mix(N, vec3(0.0, 1.0, 0.0), pud));
    if (rainK > 0.01 && px < 0.6) {
      vec2 g = vWorld.xz / 1.7;
      vec2 id = floor(g);
      vec2 f = fract(g) - 0.5;
      float h = hash12(id);
      float ph = fract(uTime * (1.2 + 0.8 * h) + h * 9.0);
      float d = length(f);
      float ring = smoothstep(0.07, 0.0, abs(d - ph * 0.46)) * (1.0 - ph) * rainK * (1.0 - smoothstep(0.12, 0.6, px));
      N = normalize(N + vec3(f.x, 0.0, f.y) / max(d, 1e-3) * ring * 0.5);
      vec2 g2 = vWorld.xz / 0.9 + 0.37;
      vec2 id2 = floor(g2);
      float h2 = hash12(id2 + 19.7);
      float ph2 = fract(uTime * (2.0 + 1.5 * h2) + h2 * 5.0);
      vec2 f2 = fract(g2) - 0.5 - (vec2(hash12(id2 + 3.1), hash12(id2 + 7.7)) - 0.5) * 0.6;
      splash = (1.0 - smoothstep(0.03, 0.1, length(f2))) * (1.0 - ph2) * (1.0 - ph2) * step(h2, rainK) * (1.0 - smoothstep(0.05, 0.22, px));
    }
    albedo = mix(albedo, albedo * 0.42 + vec3(0.004, 0.005, 0.006), pud * 0.85);
  }

  /* Running water. In the exhibit view it reads as a bright line (cool white
     for the player's own rain); inside the tank it is a wet sheen. */
  vec2 tx = vec2(1.0 / 1024.0, 1.0 / 640.0) * mix(0.85, 1.5, sA.g);
  float dmax = max(sA.a, max(max(texture2D(uSimA, uv + tx).a, texture2D(uSimA, uv - tx).a), max(texture2D(uSimA, uv + vec2(tx.x, -tx.y)).a, texture2D(uSimA, uv + vec2(-tx.x, tx.y)).a)));
  float chan = mix(sA.a, dmax, uMacro);
  float line = smoothstep(0.035, 0.12, chan) * (1.0 - snow) * (1.0 - bed * (1.0 - uMacro));
  float film = smoothstep(0.02, 0.1, sA.r) * (1.0 - snow);
  // From outside the tank the water is a bright line; inside it is the dark wet thread the ribbon runs on.
  vec3 lineCol = mix(mix(vec3(0.20, 0.235, 0.26), vec3(0.075, 0.08, 0.082), 1.0 - uMacro), vec3(0.72, 0.82, 0.96), smoothstep(0.12, 0.5, sA.g));
  // Inside the tank the sheen is for the river beds; on a cliff it only speckles behind the falling water.
  float lineK = line * mix(0.5 * (1.0 - 0.7 * cliff), 0.95, uMacro);
  albedo = mix(albedo, albedo * 0.72 + vec3(0.012, 0.014, 0.018), film * 0.7);
  albedo = mix(albedo, lineCol, lineK);

  /* Lighting. */
  float sh = sunShadow(vWorld, uv, normalize(nt.xyz * 2.0 - 1.0));
  float cs = cloudShadow(vWorld);
  float ndl = max(dot(N, uSunDir), 0.0);
  vec3 direct = uSunColor * ndl * sh * cs;
  float msh = moonShadow(vWorld, uv);
  vec3 moon = uMoonColor * max(dot(N, uMoonDir), 0.0) * msh * (1.0 - 0.6 * cs);
  vec3 amb = ambientLight(N) * mix(1.0, cavity, 0.8);
  vec3 col = albedo * (direct + amb + moon);

  /* Specular: wet rock, water films. */
  vec3 V = normalize(cameraPosition - vWorld);
  float gloss = max(max(wet * 0.3, film * 0.22), max(line * 0.8, band * 0.08)) * (1.0 - snow);
  vec3 Hh = normalize(V + uSunDir);
  col += uSunColor * sh * cs * pow(max(dot(N, Hh), 0.0), 48.0) * gloss * 1.1;
  float fres = pow(1.0 - max(dot(N, V), 0.0), 4.0);
  col += uSkyAmb * fres * gloss * 0.5;
  /* Standing water is a mirror: a tight sun glint and the sky at grazing angles. */
  if (pud > 0.001) {
    col += uSunColor * sh * cs * pow(max(dot(N, Hh), 0.0), 500.0) * pud * 2.5;
    vec3 R = reflect(-V, N);
    float sa = max(dot(normalize(R.xz + vec2(1e-4)), normalize(uSunDir.xz + vec2(1e-4))), 0.0);
    vec3 skyRefl = mix(mix(uFogAnti, uFogSun, sa * sa), uSkyZenith, pow(clamp(R.y, 0.0, 1.0), 0.6));
    col = mix(col, skyRefl * 0.85, pud * (0.03 + 0.97 * pow(1.0 - max(dot(N, V), 0.0), 5.0)));
  }
  col += vec3(0.5, 0.55, 0.6) * splash * (uSunColor * sh * cs * 0.5 + ambientLight(vec3(0.0, 1.0, 0.0)) * 1.3) * 0.6;

  /* Ground fog (the fog tool and night drainage). */
  float fog = sB.b;
  vec3 fogCol = (uSunColor * (0.25 + 0.45 * sh) + uSkyAmb * 1.4 + uMoonColor * 0.6) * 0.72;
  col = mix(col, fogCol, fog * 0.86);

  /* Where a held cloud will drop its rain. */
  float dl = length(vWorld.xz - uLanding.xy);
  float ring = (1.0 - smoothstep(0.0, uLanding.z * 0.05, abs(dl - uLanding.z))) * uLanding.w;
  col += vec3(1.0, 0.93, 0.8) * ring * 0.24;

  col += albedo * uHallFill * uMacro;
  if (uMacro < 0.5) col = aerial(col, vWorld);
  gl_FragColor = vec4(col * uExposure, 1.0);
}
`;

const CHUNK = 64; // cells per chunk side at full detail
const LOD_STEPS = [1, 2, 4, 8, 16, 32];
const CHUNK_M = CHUNK * H_STEP;

export class Terrain {
  constructor(world, quality) {
    this.quality = quality;
    this.group = new THREE.Group();
    this.micro = false;

    /* Textures shared with every other world material. */
    const nm = buildNormalMap(world.height, quality.normalDiv);
    U.uNormalTex.value = dataTexture(nm.data, nm.width, nm.height);
    const falls = world.meta.waterfalls.list.filter((w) => w.path);
    const mm = buildMaterialMap(world.height, world.acc, falls);
    U.uMatTex.value = dataTexture(mm.data, mm.width, mm.height);
    U.uFallTex.value = dataTexture(mm.fallIdx, mm.width, mm.height, THREE.RedFormat, THREE.NearestFilter);
    this.matData = mm;
    const accTex = new Uint8Array(SIM_W * SIM_H);
    const lmax = Math.log10(8.4e8 / SIM_CELL_AREA);
    for (let k = 0; k < accTex.length; k++) {
      const v = Math.log10(Math.max(world.acc[k], SIM_CELL_AREA) / SIM_CELL_AREA) / lmax;
      accTex[k] = Math.max(0, Math.min(255, Math.round(v * 255)));
    }
    U.uAccTex.value = dataTexture(accTex, SIM_W, SIM_H, THREE.RedFormat);
    U.uSimA.value = dataTexture(new Uint8Array(SIM_W * SIM_H * 4), SIM_W, SIM_H);
    U.uSimB.value = dataTexture(new Uint8Array((SIM_W >> 1) * (SIM_H >> 1) * 4), SIM_W >> 1, SIM_H >> 1);
    const nz = buildNoiseTexture(256);
    const noise = dataTexture(nz.data, nz.width, nz.height);
    noise.wrapS = THREE.RepeatWrapping;
    noise.wrapT = THREE.RepeatWrapping;
    U.uNoiseTex.value = noise;

    const t12 = tankNodes12(world.height);
    const hz = buildHorizonMaps(t12.nodes, t12.w, t12.h, H_STEP * 2);
    const h0 = new Uint8Array(t12.w * t12.h * 4);
    const h1 = new Uint8Array(t12.w * t12.h * 4);
    for (let k = 0; k < t12.w * t12.h; k++) {
      for (let c = 0; c < 4; c++) {
        h0[k * 4 + c] = hz[c][k];
        h1[k * 4 + c] = hz[c + 4][k];
      }
    }
    U.uHorizon0.value = dataTexture(h0, t12.w, t12.h);
    U.uHorizon1.value = dataTexture(h1, t12.w, t12.h);

    this.material = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      side: THREE.DoubleSide,
      uniforms: Object.assign(
        {
          uNormalTex: U.uNormalTex, uMatTex: U.uMatTex, uFallTex: U.uFallTex, uSimA: U.uSimA, uSimB: U.uSimB,
          uAccTex: U.uAccTex, uNoiseTex: U.uNoiseTex, uTankRect: U.uTankRect, uLanding: U.uLanding,
          uRockDetail: U.uRockDetail, uGroundDetail: U.uGroundDetail,
          uFallFlow: U.uFallFlow, uAutumn: U.uAutumn, uGust: U.uGust, uGustK: U.uGustK, uSkyZenith: U.uSkyZenith,
        },
        lightUniforms(),
      ),
      defines: quality.detail ? { DETAIL: 1 } : {},
    });

    this.heightQ = world.height;
    this.macroMesh = new THREE.Mesh(this._buildMacro(quality.macroStep), this.material);
    this.macroMesh.frustumCulled = false;
    this.group.add(this.macroMesh);

    /* Chunked LOD for the flight. */
    this.nx = (H_W - 1) / CHUNK;
    this.nz = (H_H - 1) / CHUNK;
    this.chunks = [];
    for (let cz = 0; cz < this.nz; cz++) {
      for (let cx = 0; cx < this.nx; cx++) {
        const i0 = cx * CHUNK;
        const j0 = cz * CHUNK;
        let lo = Infinity;
        let hi = -Infinity;
        for (let j = j0; j <= j0 + CHUNK; j += 8) {
          for (let i = i0; i <= i0 + CHUNK; i += 8) {
            const h = world.height[j * H_W + i] * H_QUANT;
            if (h < lo) lo = h;
            if (h > hi) hi = h;
          }
        }
        this.chunks.push({
          cx, cz, i0, j0, lo, hi, lod: -1, mesh: null,
          center: new THREE.Vector3(X0 + (cx + 0.5) * CHUNK_M, (lo + hi) / 2, Z0 + (cz + 0.5) * CHUNK_M),
          radius: Math.sqrt(2 * (CHUNK_M / 2) ** 2 + ((hi - lo) / 2) ** 2),
        });
      }
    }
    this.indexCache = new Map();
    this.geoCache = new Map();
    this.geoOrder = [];
    this.chunkGroup = new THREE.Group();
    this.chunkGroup.visible = false;
    this.group.add(this.chunkGroup);
  }

  _buildMacro(step) {
    const nx = (H_W - 1) / step + 1;
    const nz = (H_H - 1) / step + 1;
    const pos = new Float32Array(nx * nz * 3);
    let p = 0;
    for (let j = 0; j < nz; j++) {
      for (let i = 0; i < nx; i++) {
        pos[p++] = X0 + i * step * H_STEP;
        pos[p++] = this.heightQ[j * step * H_W + i * step] * H_QUANT;
        pos[p++] = Z0 + j * step * H_STEP;
      }
    }
    const idx = new Uint32Array((nx - 1) * (nz - 1) * 6);
    let q = 0;
    for (let j = 0; j < nz - 1; j++) {
      for (let i = 0; i < nx - 1; i++) {
        const a = j * nx + i;
        const b = a + 1;
        const c = a + nx;
        const d = c + 1;
        idx[q++] = a; idx[q++] = c; idx[q++] = b;
        idx[q++] = b; idx[q++] = c; idx[q++] = d;
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setIndex(new THREE.BufferAttribute(idx, 1));
    g.computeBoundingSphere();
    return g;
  }

  _indexFor(lod) {
    if (this.indexCache.has(lod)) return this.indexCache.get(lod);
    const s = LOD_STEPS[lod];
    const n = CHUNK / s;
    const v = n + 1;
    const idx = new Uint16Array(n * n * 6 + 4 * n * 6);
    let q = 0;
    for (let j = 0; j < n; j++) {
      for (let i = 0; i < n; i++) {
        const a = j * v + i;
        const b = a + 1;
        const c = a + v;
        const d = c + 1;
        idx[q++] = a; idx[q++] = c; idx[q++] = b;
        idx[q++] = b; idx[q++] = c; idx[q++] = d;
      }
    }
    /* Skirts: four strips hanging from the border, to hide LOD seams. */
    const base = v * v;
    const edge = (e) => {
      for (let t = 0; t < n; t++) {
        const a = e === 0 ? t : e === 1 ? n * v + t : e === 2 ? t * v : t * v + n;
        const b = e === 0 ? t + 1 : e === 1 ? n * v + t + 1 : e === 2 ? (t + 1) * v : (t + 1) * v + n;
        const sa = base + e * v + t;
        const sb = sa + 1;
        idx[q++] = a; idx[q++] = sa; idx[q++] = b;
        idx[q++] = b; idx[q++] = sa; idx[q++] = sb;
      }
    };
    edge(0); edge(1); edge(2); edge(3);
    const attr = new THREE.BufferAttribute(idx, 1);
    this.indexCache.set(lod, attr);
    return attr;
  }

  _geometryFor(chunk, lod) {
    const key = chunk.cz * this.nx + chunk.cx;
    const id = key * 8 + lod;
    let g = this.geoCache.get(id);
    if (g) return g;
    const s = LOD_STEPS[lod];
    const n = CHUNK / s;
    const v = n + 1;
    const pos = new Float32Array((v * v + 4 * v) * 3);
    const drop = s * H_STEP * 1.2 + 6;
    let p = 0;
    const put = (i, j, dy) => {
      pos[p++] = X0 + (chunk.i0 + i * s) * H_STEP;
      pos[p++] = this.heightQ[(chunk.j0 + j * s) * H_W + chunk.i0 + i * s] * H_QUANT + dy;
      pos[p++] = Z0 + (chunk.j0 + j * s) * H_STEP;
    };
    for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) put(i, j, 0);
    for (let t = 0; t <= n; t++) put(t, 0, -drop);
    for (let t = 0; t <= n; t++) put(t, n, -drop);
    for (let t = 0; t <= n; t++) put(0, t, -drop);
    for (let t = 0; t <= n; t++) put(n, t, -drop);
    g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setIndex(this._indexFor(lod));
    g.boundingSphere = new THREE.Sphere(chunk.center.clone(), chunk.radius + drop);
    this.geoCache.set(id, g);
    this.geoOrder.push(id);
    if (this.geoOrder.length > 900) {
      const old = this.geoOrder.shift();
      const og = this.geoCache.get(old);
      if (og) {
        /* A chunk still using it rebuilds on the next update. */
        for (const c of this.chunks) if (c.mesh && c.mesh.geometry === og) c.lod = -1;
        og.dispose();
      }
      this.geoCache.delete(old);
    }
    return g;
  }

  setQuality(q) {
    this.quality = q;
    const had = !!this.material.defines.DETAIL;
    if (had !== !!q.detail) {
      this.material.defines = q.detail ? { DETAIL: 1 } : {};
      this.material.needsUpdate = true;
    }
    const old = this.macroMesh.geometry;
    this.macroMesh.geometry = this._buildMacro(q.macroStep);
    old.dispose();
  }

  casters() {
    return this.chunkGroup.children;
  }

  setMicro(on) {
    this.micro = on;
    this.macroMesh.visible = !on;
    this.chunkGroup.visible = on;
  }

  /* Choose a level of detail for every chunk from its distance to the camera. */
  update(camera) {
    if (!this.micro) return;
    const k = (U.uPixelAngle.value * this.quality.lodPx) / H_STEP;
    const c = camera.position;
    for (const ch of this.chunks) {
      const dx = Math.max(Math.abs(c.x - ch.center.x) - CHUNK_M / 2, 0);
      const dz = Math.max(Math.abs(c.z - ch.center.z) - CHUNK_M / 2, 0);
      const dy = Math.max(c.y - ch.hi, ch.lo - c.y, 0);
      const d = Math.sqrt(dx * dx + dy * dy + dz * dz);
      let lod = Math.round(Math.log2(Math.max(1, d * k)));
      if (lod < 0) lod = 0;
      else if (lod > LOD_STEPS.length - 1) lod = LOD_STEPS.length - 1;
      if (lod !== ch.lod) {
        ch.lod = lod;
        if (!ch.mesh) {
          ch.mesh = new THREE.Mesh(this._geometryFor(ch, lod), this.material);
          ch.mesh.matrixAutoUpdate = false;
          ch.mesh.layers.enable(1);
          this.chunkGroup.add(ch.mesh);
        } else {
          ch.mesh.geometry = this._geometryFor(ch, lod);
        }
      }
    }
  }

  setSimTextures(A, B) {
    if (A) {
      U.uSimA.value.image.data.set(A);
      U.uSimA.value.needsUpdate = true;
    }
    if (B) {
      U.uSimB.value.image.data.set(B);
      U.uSimB.value.needsUpdate = true;
    }
  }

  /* Forest density 0..1 at a world position (used to place trees). */
  forestAt(x, z) {
    const w = this.matData.width;
    const h = this.matData.height;
    const i = Math.max(0, Math.min(w - 1, Math.round((x - X0) / (H_STEP * 2))));
    const j = Math.max(0, Math.min(h - 1, Math.round((z - Z0) / (H_STEP * 2))));
    return this.matData.data[(j * w + i) * 4] / 255;
  }

  materialAt(x, z) {
    const w = this.matData.width;
    const h = this.matData.height;
    const i = Math.max(0, Math.min(w - 1, Math.round((x - X0) / (H_STEP * 2))));
    const j = Math.max(0, Math.min(h - 1, Math.round((z - Z0) / (H_STEP * 2))));
    const o = (j * w + i) * 4;
    const d = this.matData.data;
    return { forest: d[o] / 255, meadow: d[o + 1] / 255, rock: d[o + 2] / 255 };
  }
}

export { X1, Z1 };
