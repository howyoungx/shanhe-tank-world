// Sky seen from inside the tank: zenith-to-horizon gradient, sun and moon,
// stars at night. Drawn only when the camera is in the tank.

import * as THREE from 'three';
import { U } from '../uniforms.js';
import { NOISE } from '../glsl.js';

const VERT = `
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * viewMatrix * vec4(position + cameraPosition, 1.0);
  gl_Position = p.xyww;
}
`;

const FRAG = `
varying vec3 vDir;
uniform vec3 uSkyZenith;
uniform vec3 uSkyHorizon;
uniform vec3 uFogSun;
uniform vec3 uFogAnti;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uMoonDir;
uniform vec3 uMoonColor;
uniform float uNight;
uniform float uMacro;
uniform float uTime;
uniform float uExposure;
${NOISE}
void main() {
  vec3 d = normalize(vDir);
  float t = pow(1.0 - max(d.y, 0.0), 2.6);
  vec2 dh = d.xz / max(length(d.xz), 1e-3);
  vec2 sh = uSunDir.xz / max(length(uSunDir.xz), 1e-3);
  float sa = max(dot(dh, sh), 0.0);
  vec3 hor = mix(uFogAnti, uFogSun, sa * sa);
  vec3 col = mix(uSkyZenith, hor, t);
  col = mix(col, hor * 0.82, smoothstep(0.0, -0.12, d.y));
  float sd = dot(d, uSunDir);
  col += uSunColor * (smoothstep(0.99965, 0.99985, sd) * 26.0 + pow(max(sd, 0.0), 380.0) * 1.1 + pow(max(sd, 0.0), 22.0) * 0.1);
  float md = dot(d, uMoonDir);
  col += uMoonColor * (smoothstep(0.9994, 0.9997, md) * 240.0 + pow(max(md, 0.0), 300.0) * 5.0);
  vec3 sp = d * 190.0;
  vec3 id = floor(sp);
  vec3 f = fract(sp) - 0.5;
  float h = hash13(id);
  float star = step(0.9962, h) * smoothstep(0.38, 0.0, length(f)) * (0.55 + 0.45 * sin(uTime * 1.7 + h * 120.0));
  col += vec3(0.8, 0.86, 1.0) * star * uNight * 0.45 * smoothstep(-0.02, 0.25, d.y);
  gl_FragColor = vec4(col * uExposure * (1.0 - uMacro), 1.0);
}
`;

export class Sky {
  constructor() {
    this.mesh = new THREE.Mesh(
      new THREE.SphereGeometry(1, 32, 16),
      new THREE.ShaderMaterial({
        vertexShader: VERT, fragmentShader: FRAG, side: THREE.BackSide, depthWrite: false, depthTest: true,
        uniforms: {
          uSkyZenith: U.uSkyZenith, uSkyHorizon: U.uSkyHorizon, uFogSun: U.uFogSun, uFogAnti: U.uFogAnti, uSunDir: U.uSunDir, uSunColor: U.uSunColor,
          uMoonDir: U.uMoonDir, uMoonColor: U.uMoonColor, uNight: U.uNight, uMacro: U.uMacro, uTime: U.uTime, uExposure: U.uExposure,
        },
      }),
    );
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = -10;
  }
}
