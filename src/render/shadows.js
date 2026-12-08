// Cascaded sun shadows for the flight inside the tank: two or three
// orthographic cascades in one depth atlas, rendered with depth-only
// materials. Casters live on layer 1 and keep their own materials; the
// depth materials are swapped in for the shadow pass only.

import * as THREE from 'three';
import { U } from './uniforms.js';

const DEPTH_VERT = `
void main() { gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }
`;

export const TREE_DEPTH_VERT = `
attribute vec4 aPos;
attribute vec4 aVar;
attribute float aAo;
attribute float aCid;
uniform float uRange;
uniform vec3 uCamPos;
uniform float uAutumn;
varying vec2 vUv;
varying float vAo;
varying float vCid;
void main() {
  float dist = length(uCamPos - aPos.xyz);
  float fade = 1.0 - smoothstep(uRange * 0.82, uRange, dist);
  float c = cos(aVar.x);
  float s = sin(aVar.x);
  float wScale = mix(0.85, 1.25, aVar.z) * (aVar.y > 0.5 ? 1.1 : 1.0);
  vec3 lp = vec3(position.x * wScale, position.y, position.z * wScale);
  vec3 p = vec3(lp.x * c - lp.z * s, lp.y, lp.x * s + lp.z * c) * aPos.w * fade;
  vUv = uv;
  vAo = aAo;
  vCid = fract(aCid * 0.6180339 + aVar.w * 7.31);
  gl_Position = projectionMatrix * viewMatrix * vec4(aPos.xyz + p, 1.0);
}
`;

/* Foliage cards are cut out here too, so a bough casts a bough's shadow. */
export const TREE_DEPTH_FRAG = `
uniform sampler2D uCard;
uniform float uAutumn;
varying vec2 vUv;
varying float vAo;
varying float vCid;
void main() {
  float bare = clamp(uAutumn - 1.0, 0.0, 1.0);
  if (vAo > 0.0 && (vCid < bare * 0.72 || texture2D(uCard, vUv).a < 0.4)) discard;
  gl_FragColor = vec4(1.0);
}
`;

const DEPTH_FRAG = `
void main() { gl_FragColor = vec4(1.0); }
`;

export class SunShadows {
  constructor(renderer, quality) {
    this.gl = renderer;
    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 100);
    this.cam.layers.set(1);
    this.matTerrain = new THREE.ShaderMaterial({ vertexShader: DEPTH_VERT, fragmentShader: DEPTH_FRAG, side: THREE.DoubleSide, colorWrite: false });
    this.matTrees = new THREE.ShaderMaterial({
      vertexShader: TREE_DEPTH_VERT, fragmentShader: DEPTH_FRAG, side: THREE.DoubleSide, colorWrite: false,
      uniforms: { uRange: { value: 3000 }, uCamPos: { value: new THREE.Vector3() }, uCard: { value: null }, uAutumn: U.uAutumn },
    });
    this.matrices = [new THREE.Matrix4(), new THREE.Matrix4(), new THREE.Matrix4()];
    U.uShadowMat.value = this.matrices;
    this.rt = null;
    this.n = 0;
    this.res = 0;
    this.splits = [];
    this._c = new THREE.Vector3();
    this._lx = new THREE.Vector3();
    this._ly = new THREE.Vector3();
    this._lz = new THREE.Vector3();
    this._t = new THREE.Matrix4();
    this.setQuality(quality);
  }

  disable() {
    this.setQuality({ shadowCascades: 0, shadowRes: 0 });
  }

  setQuality(q) {
    this.n = q.shadowCascades || 0;
    this.res = q.shadowRes || 0;
    if (this.rt) {
      this.rt.depthTexture.dispose();
      this.rt.dispose();
      this.rt = null;
    }
    U.uShadowInfo.value.set(0, 0, 0, 0);
    if (!this.n) {
      const d = new THREE.DepthTexture(1, 1);
      d.type = THREE.UnsignedIntType;
      d.compareFunction = THREE.LessEqualCompare;
      d.needsUpdate = true;
      U.uShadowMap.value = d;
      return;
    }
    const S = this.res;
    const depth = new THREE.DepthTexture(S * 2, S * 2);
    depth.type = THREE.UnsignedIntType;
    depth.minFilter = THREE.LinearFilter;
    depth.magFilter = THREE.LinearFilter;
    depth.compareFunction = THREE.LessEqualCompare;
    this.rt = new THREE.WebGLRenderTarget(S * 2, S * 2, {
      depthBuffer: true, depthTexture: depth, stencilBuffer: false, generateMipmaps: false,
      minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter,
    });
    U.uShadowMap.value = depth;
    U.uShadowInfo.value.set(0.5 / S, 0, 0, this.n);
    // Allocate the depth texture now. A shadow sampler with no depth texture behind it makes WebGL2 skip the whole draw, and the exhibit view never runs a shadow pass.
    this.gl.setRenderTarget(this.rt);
    this.gl.clear(true, true, false);
    this.gl.setRenderTarget(null);
    this.splits = this.n === 3 ? [42, 170, 320] : [70, 260];
    // A level that does not exist gets split 0, so it is never sampled.
    U.uShadowSplit.value.set(this.splits[0], this.splits[1], this.n === 3 ? this.splits[2] : 0);
    U.uShadowTexel.value.set(1, 1, 1);
    U.uShadowBias.value.set(0, 0, 0);
  }

  /* Renders the cascades for this frame. Casters are the live child lists of
     the terrain chunk group and the tree group. */
  update(scene, camera, sun, terrainCasters, treeCasters, treeRange) {
    if (!this.n) return;
    if (sun.y < 0.1) {
      U.uShadowInfo.value.z = 0;
      return;
    }
    U.uShadowInfo.value.z = Math.min(1, (sun.y - 0.1) / 0.08);
    const S = this.res;
    const cam = this.cam;
    const e = camera.matrixWorld.elements;
    const fx = -e[8];
    const fy = -e[9];
    const fz = -e[10];
    const tanH = Math.tan((camera.fov * Math.PI) / 360);
    const tanW = tanH * camera.aspect;
    const lz = this._lz.copy(sun).normalize();
    const lx = this._lx.set(0, 1, 0).cross(lz).normalize();
    const ly = this._ly.copy(lz).cross(lx).normalize();
    const gl = this.gl;
    this.matTrees.uniforms.uRange.value = treeRange;
    this.matTrees.uniforms.uCamPos.value.copy(camera.position);
    // Each tree mesh brings its own depth material, so its cards can be cut out.
    for (const m of treeCasters) {
      const d = m.userData.depth;
      if (!d) continue;
      d.uniforms.uRange.value = treeRange;
      d.uniforms.uCamPos.value.copy(camera.position);
    }
    for (const m of terrainCasters) m.userData.lit = m.material;
    for (const m of treeCasters) m.userData.lit = m.material;
    const rt = this.rt;
    rt.scissorTest = false;
    rt.viewport.set(0, 0, S * 2, S * 2);
    gl.setRenderTarget(rt);
    gl.clear(true, true, false);
    rt.scissorTest = true;
    let near = camera.near;
    for (let i = 0; i < this.n; i++) {
      const far = this.splits[i];
      const zc = (near + far) / 2;
      const c = this._c.set(camera.position.x + fx * zc, camera.position.y + fy * zc, camera.position.z + fz * zc);
      const hh = far * tanH;
      const hw = far * tanW;
      const r = Math.ceil(Math.sqrt((far - near) * (far - near) * 0.25 + hh * hh + hw * hw) * 1.05);
      const texel = (2 * r) / S;
      const cx = c.dot(lx);
      const cy = c.dot(ly);
      c.addScaledVector(lx, Math.round(cx / texel) * texel - cx);
      c.addScaledVector(ly, Math.round(cy / texel) * texel - cy);
      const D = Math.max(r + 700, (2900 - c.y) / sun.y);
      cam.position.copy(c).addScaledVector(lz, D);
      cam.up.copy(ly);
      cam.lookAt(c);
      cam.left = -r;
      cam.right = r;
      cam.top = r;
      cam.bottom = -r;
      cam.near = Math.max(1, D - r - 600);
      cam.far = D + r + 50;
      cam.updateProjectionMatrix();
      cam.updateMatrixWorld(true);
      // Trees cast from the middle level near the camera (layer 3) and from the far level beyond (layer 4).
      cam.layers.set(1);
      cam.layers.enable(i === 0 ? 3 : 4);
      const tx = i % 2;
      const ty = (i / 2) | 0;
      rt.viewport.set(tx * S, ty * S, S, S);
      rt.scissor.set(tx * S, ty * S, S, S);
      for (const m of terrainCasters) m.material = this.matTerrain;
      for (const m of treeCasters) m.material = m.userData.depth || this.matTrees;
      gl.setRenderTarget(rt);
      gl.render(scene, cam);
      // One tile is half the atlas wide, so NDC -1..1 covers 0.25 of the atlas.
      const T = this._t.set(0.25, 0, 0, 0.25 + 0.5 * tx, 0, 0.25, 0, 0.25 + 0.5 * ty, 0, 0, 0.5, 0.5, 0, 0, 0, 1);
      this.matrices[i].copy(T).multiply(cam.projectionMatrix).multiply(cam.matrixWorldInverse);
      U.uShadowTexel.value.setComponent(i, texel);
      U.uShadowBias.value.setComponent(i, (texel * 1.4 + 0.04) / (cam.far - cam.near));
      U.uShadowSplit.value.setComponent(i, far);
      near = far;
    }
    for (const m of terrainCasters) m.material = m.userData.lit;
    for (const m of treeCasters) m.material = m.userData.lit;
    rt.scissorTest = false;
    rt.viewport.set(0, 0, S * 2, S * 2);
  }
}
