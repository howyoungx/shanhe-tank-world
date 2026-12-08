// Terrain outside the tank (far.u16, 49 km square). In the exhibit view it is a
// low, dark, hazy relief on the plinth; inside the tank it is the distant
// Sierra with aerial perspective.

import * as THREE from 'three';
import { F_W, F_H, F_STEP, F_QUANT, F_X0, F_Z0, SCALE, TANK_BASE_Y } from '../../core/config.js';
import { U, lightUniforms, dataTexture } from '../uniforms.js';
import { NOISE, LIGHT } from '../glsl.js';
import { buildNormalMap, buildHorizonMaps } from './maps.js';

const VERT = `
uniform float uMacro;
uniform float uFlat;
uniform float uPlinthY;
uniform float uRingR;
varying vec3 vWorld;
varying vec3 vTrue;
void main() {
  vTrue = position;
  float r = length(position.xz);
  float fadeIn = smoothstep(uRingR, uRingR * 1.6, r);
  float yFlat = uPlinthY + max(position.y - 447.0, 0.0) * uFlat * fadeIn;
  vec3 p = vec3(position.x, mix(position.y, yFlat, uMacro), position.z);
  vWorld = p;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
`;

const FRAG = `
varying vec3 vWorld;
varying vec3 vTrue;
uniform sampler2D uFarNormalTex;
uniform sampler2D uFarH0;
uniform sampler2D uFarH1;
uniform vec4 uFarRect;
uniform vec3 uHallColor;
uniform vec3 uPlinthCol;
uniform vec3 uHazeCol;
uniform float uFlat;
uniform float uRingR;
uniform sampler2D uNoiseTex;
uniform float uSnowLine;
uniform float uSnowAmt;
uniform float uAutumn;
${NOISE}
${LIGHT}

float farHorizon(vec2 uv, float az) {
  float a = mod(az, 8.0);
  float i0 = floor(a);
  float t = a - i0;
  float i1 = mod(i0 + 1.0, 8.0);
  vec4 h0 = texture2D(uFarH0, uv);
  vec4 h1 = texture2D(uFarH1, uv);
  float s0 = i0 < 4.0 ? dot(h0, vec4(equal(vec4(i0), vec4(0.0, 1.0, 2.0, 3.0)))) : dot(h1, vec4(equal(vec4(i0 - 4.0), vec4(0.0, 1.0, 2.0, 3.0))));
  float s1 = i1 < 4.0 ? dot(h0, vec4(equal(vec4(i1), vec4(0.0, 1.0, 2.0, 3.0)))) : dot(h1, vec4(equal(vec4(i1 - 4.0), vec4(0.0, 1.0, 2.0, 3.0))));
  return mix(s0, s1, t) * 1.25 - 0.25;
}

void main() {
  vec2 uv = (vTrue.xz - uFarRect.xy) * uFarRect.zw;
  vec3 N = normalize(texture2D(uFarNormalTex, uv).xyz * 2.0 - 1.0);
  float slope = 1.0 - N.y;
  float elev = vTrue.y;
  float px = max(fwidth(vTrue.x), fwidth(vTrue.z));
  float lod = smoothstep(25.0, 140.0, px);
  float n1 = mix(texture2D(uNoiseTex, vTrue.xz / 5760.0).r, 0.5, lod);
  float n2 = mix(texture2D(uNoiseTex, vTrue.xz / 896.0).g, 0.5, lod);

  vec3 rock = mix(vec3(0.205, 0.20, 0.19), vec3(0.31, 0.30, 0.285), n1);
  float tree = (1.0 - smoothstep(0.5, 0.8, slope)) * (1.0 - smoothstep(2300.0, 2600.0, elev)) * smoothstep(0.25, 0.6, n2 + 0.25);
  vec3 conifer = vec3(0.027, 0.042, 0.026);
  vec3 alpine = mix(vec3(0.13, 0.14, 0.085), vec3(0.175, 0.145, 0.095), clamp(uAutumn, 0.0, 1.0));
  vec3 veg = mix(alpine, conifer, tree);
  float rockW = clamp(smoothstep(0.5, 0.8, slope) + smoothstep(2350.0, 2700.0, elev) * 0.7, 0.0, 1.0);
  vec3 albedo = mix(veg, rock, rockW);
  float snow = smoothstep(uSnowLine, uSnowLine + 450.0, elev) * uSnowAmt * (1.0 - smoothstep(0.45, 0.8, slope)) * (1.0 - 0.5 * tree);
  albedo = mix(albedo, vec3(0.86, 0.88, 0.92), snow);

  /* Inside the tank: the real world. */
  float az = atan(uSunDir.z, uSunDir.x) * 1.27323954;
  float sh = smoothstep(-0.02, 0.06, uSunDir.y) * smoothstep(-0.02, 0.04, uSunDir.y - farHorizon(uv, az));
  float cs = cloudShadow(vWorld);
  vec3 col = albedo * (uSunColor * max(dot(N, uSunDir), 0.0) * sh * cs + ambientLight(N) + uMoonColor * max(dot(N, uMoonDir), 0.0));
  col = aerial(col, vWorld) * uExposure;

  /* In the hall: a dim relief under the warm pool, fading into the dark. */
  float rr = length(vWorld.xz) / ${SCALE.toFixed(1)};
  vec3 pool = uHallColor * (0.55 * exp(-rr * rr / 2.2) + 0.035);
  vec3 ha = mix(vec3(dot(albedo, vec3(0.3333))), albedo, 0.6);
  vec3 hall = ha * pool * 0.26;
  hall = mix(hall, uHazeCol, smoothstep(0.75, 1.9, rr) * 0.9);
  hall = mix(uPlinthCol * pool, hall, smoothstep(0.86, 1.0, rr));
  hall = mix(uPlinthCol * pool, hall, smoothstep(uRingR / ${SCALE.toFixed(1)}, uRingR / ${SCALE.toFixed(1)} + 0.25, rr));
  gl_FragColor = vec4(mix(col, hall, uMacro), 1.0);
}
`;

export class FarTerrain {
  constructor(world, quality) {
    const step = quality.farStep;
    const n = (F_W - 1) / step + 1;
    const pos = new Float32Array(n * n * 3);
    const holeI0 = 384 / step;
    const holeI1 = 640 / step;
    const holeJ0 = 432 / step;
    const holeJ1 = 592 / step;
    let p = 0;
    for (let j = 0; j < n; j++) {
      for (let i = 0; i < n; i++) {
        let y = world.far[j * step * F_W + i * step] * F_QUANT;
        /* Tuck the hole's rim under the tank edge so no seam shows. */
        const onRim = i >= holeI0 && i <= holeI1 && j >= holeJ0 && j <= holeJ1 && (i === holeI0 || i === holeI1 || j === holeJ0 || j === holeJ1);
        if (onRim) y -= 5;
        pos[p++] = F_X0 + i * step * F_STEP;
        pos[p++] = y;
        pos[p++] = F_Z0 + j * step * F_STEP;
      }
    }
    const idx = [];
    for (let j = 0; j < n - 1; j++) {
      for (let i = 0; i < n - 1; i++) {
        if (i >= holeI0 + 1 && i < holeI1 - 1 && j >= holeJ0 + 1 && j < holeJ1 - 1) continue;
        const a = j * n + i;
        const b = a + 1;
        const c = a + n;
        const d = c + 1;
        idx.push(a, c, b, b, c, d);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setIndex(new THREE.BufferAttribute(new Uint32Array(idx), 1));
    g.computeBoundingSphere();

    const nm = buildNormalMap(world.far, step);
    const nodes = new Float32Array(513 * 513);
    for (let j = 0; j < 513; j++) for (let i = 0; i < 513; i++) nodes[j * 513 + i] = world.far[j * 2 * F_W + i * 2] * F_QUANT;
    const hz = buildHorizonMaps(nodes, 513, 513, F_STEP * 2);
    const h0 = new Uint8Array(513 * 513 * 4);
    const h1 = new Uint8Array(513 * 513 * 4);
    for (let k = 0; k < 513 * 513; k++) {
      for (let c = 0; c < 4; c++) {
        h0[k * 4 + c] = hz[c][k];
        h1[k * 4 + c] = hz[c + 4][k];
      }
    }
    const farRect = new THREE.Vector4(F_X0, F_Z0, 1 / (F_STEP * (F_W - 1)), 1 / (F_STEP * (F_H - 1)));
    this.material = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      uniforms: Object.assign(
        {
          uMacro: U.uMacro, uFlat: U.uFlat, uPlinthY: U.uPlinthY, uRingR: U.uRingR,
          uFarNormalTex: { value: dataTexture(nm.data, nm.width, nm.height) },
          uFarH0: { value: dataTexture(h0, 513, 513) },
          uFarH1: { value: dataTexture(h1, 513, 513) },
          uFarRect: { value: farRect },
          uHallColor: U.uHallColor, uPlinthCol: U.uPlinthCol, uHazeCol: U.uHazeCol,
          uSnowLine: U.uSnowLine, uSnowAmt: U.uSnowAmt, uAutumn: U.uAutumn, uNoiseTex: U.uNoiseTex,
        },
        lightUniforms(),
      ),
    });
    this.mesh = new THREE.Mesh(g, this.material);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = -5;
    void TANK_BASE_Y;
  }
}
