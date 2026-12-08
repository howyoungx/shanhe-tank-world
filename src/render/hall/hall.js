// The exhibit hall: a dark room, a plinth, and one warm spotlight. Nothing in
// here may out-shine the world inside the tank.

import * as THREE from 'three';
import { SCALE, TANK_BASE_Y, PLINTH_HALF } from '../../core/config.js';
import { U } from '../uniforms.js';

export const PLINTH_TOP = TANK_BASE_Y - 40;
export const PLINTH_H = 0.86 * SCALE;
export const FLOOR_Y = PLINTH_TOP - PLINTH_H;

const VERT = `
varying vec3 vWorld;
varying vec3 vN;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;

const frag = (kind) => `
varying vec3 vWorld;
varying vec3 vN;
uniform vec3 uHallColor;
uniform vec3 uPlinthCol;
uniform vec3 uHazeCol;
uniform float uHallFlash;
uniform float uMacro;
void main() {
  float rr = length(vWorld.xz) / ${SCALE.toFixed(1)};
  vec3 pool = uHallColor * (0.55 * exp(-rr * rr / 2.2) + 0.035);
  vec3 col;
#if KIND == 0
  /* Plinth: dark walnut, top catches the pool. */
  float top = smoothstep(0.3, 0.8, vN.y);
  float fw = max(fwidth(vWorld.x), fwidth(vWorld.z));
  float grainFade = 1.0 - smoothstep(180.0, 700.0, fw);
  float grain = 0.9 + 0.2 * grainFade * sin(vWorld.x / 2600.0 + 3.0 * sin(vWorld.z / 9000.0)) * sin(vWorld.z / 340.0);
  col = uPlinthCol * grain * pool * mix(0.25, 1.0, top);
#elif KIND == 1
  /* Floor: nearly black, a faint spill of the pool around the plinth. */
  float d = max(rr - 2.25, 0.0);
  col = vec3(0.022, 0.021, 0.02) * uHallColor * (0.5 * exp(-d * 0.9) + 0.01);
#else
  /* Walls: a dark cylinder, slightly lighter near the floor. */
  float h = clamp((vWorld.y - (${FLOOR_Y.toFixed(1)})) / (${(6 * SCALE).toFixed(1)}), 0.0, 1.0);
  col = uHazeCol * (0.9 - 0.7 * h);
#endif
  col *= 1.0 + uHallFlash * 5.0;
  gl_FragColor = vec4(col * uMacro, 1.0);
}
`;

const CONE_VERT = `
varying vec3 vWorld;
varying vec3 vN;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;

const CONE_FRAG = `
varying vec3 vWorld;
varying vec3 vN;
uniform vec3 uHallColor;
uniform float uHallFlash;
uniform float uMacro;
uniform float uConeTop;
uniform float uConeBottom;
void main() {
  vec3 V = normalize(cameraPosition - vWorld);
  float rim = pow(abs(dot(normalize(vN), V)), 1.6);
  float h = clamp((vWorld.y - uConeBottom) / (uConeTop - uConeBottom), 0.0, 1.0);
  float a = rim * (0.02 + 0.05 * h) * (1.0 - smoothstep(0.92, 1.0, h));
  gl_FragColor = vec4(uHallColor * a * (1.0 + uHallFlash * 8.0) * uMacro, 1.0);
}
`;

export class Hall {
  constructor() {
    this.group = new THREE.Group();
    const mk = (kind) =>
      new THREE.ShaderMaterial({
        vertexShader: VERT,
        fragmentShader: frag(kind),
        defines: { KIND: kind },
        uniforms: { uHallColor: U.uHallColor, uPlinthCol: U.uPlinthCol, uHazeCol: U.uHazeCol, uHallFlash: U.uHallFlash, uMacro: U.uMacro },
      });
    const half = PLINTH_HALF;
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(half * 2, PLINTH_H, half * 2), mk(0));
    plinth.position.set(0, PLINTH_TOP - PLINTH_H / 2, 0);
    this.group.add(plinth);

    const floor = new THREE.Mesh(new THREE.CircleGeometry(16 * SCALE, 48), mk(1));
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = FLOOR_Y;
    this.group.add(floor);

    const walls = new THREE.Mesh(new THREE.CylinderGeometry(11 * SCALE, 11 * SCALE, 7 * SCALE, 48, 1, true), mk(2));
    walls.material.side = THREE.BackSide;
    walls.position.y = FLOOR_Y + 3.5 * SCALE;
    this.group.add(walls);

    const top = PLINTH_TOP + 3.7 * SCALE;
    const cone = new THREE.Mesh(new THREE.ConeGeometry(1.3 * SCALE, top - PLINTH_TOP, 40, 1, true), new THREE.ShaderMaterial({
      vertexShader: CONE_VERT,
      fragmentShader: CONE_FRAG,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: { uHallColor: U.uHallColor, uHallFlash: U.uHallFlash, uMacro: U.uMacro, uConeTop: { value: top }, uConeBottom: { value: PLINTH_TOP } },
    }));
    cone.position.set(0, (top + PLINTH_TOP) / 2, 0);
    cone.renderOrder = 6;
    cone.layers.set(2);
    this.group.add(cone);

    for (const m of this.group.children) m.frustumCulled = false;
  }
}
