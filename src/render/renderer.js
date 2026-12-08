// WebGL2 renderer: three quality presets, dynamic resolution, HDR post chain.

import * as THREE from 'three';
import { PostFX } from './post/post.js';
import { U } from './uniforms.js';
import { SunShadows } from './shadows.js';

export const QUALITY = {
  low: { id: 'low', macroStep: 8, treeSpacing: 22, treeRange: 1500, normalDiv: 2, farStep: 4, bloom: false, fxaa: false, lobes: 5, maxDpr: 1.25, rainStreaks: 500, simHz: 10, lodPx: 4, shadowCascades: 0, shadowRes: 0, ao: false, aoSamples: 0, dof: false, motion: false, cloudVol: 0, detail: false },
  medium: { id: 'medium', macroStep: 4, treeSpacing: 16, treeRange: 2400, normalDiv: 1, farStep: 4, bloom: true, fxaa: true, lobes: 7, maxDpr: 1.75, rainStreaks: 1200, simHz: 12, lodPx: 3, shadowCascades: 2, shadowRes: 768, ao: true, aoSamples: 8, dof: false, motion: false, cloudVol: 1, detail: false },
  high: { id: 'high', macroStep: 2, treeSpacing: 13, treeRange: 3200, normalDiv: 1, farStep: 2, bloom: true, fxaa: true, lobes: 9, maxDpr: 2, rainStreaks: 2000, simHz: 15, lodPx: 3, shadowCascades: 3, shadowRes: 1024, ao: true, aoSamples: 12, dof: true, motion: true, cloudVol: 2, detail: true },
};

/* Pick a preset from what the device tells us about itself. */
export function autoQuality() {
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
  const mobile = /Android|iPhone|iPad|iPod|Mobile/i.test(ua);
  const cores = (typeof navigator !== 'undefined' && navigator.hardwareConcurrency) || 4;
  const mem = (typeof navigator !== 'undefined' && navigator.deviceMemory) || 4;
  let gpu = '';
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2');
    const ext = gl && gl.getExtension('WEBGL_debug_renderer_info');
    if (ext) gpu = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL));
    const lose = gl && gl.getExtension('WEBGL_lose_context');
    if (lose) lose.loseContext();
  } catch (e) {
    gpu = '';
  }
  const weak = /Intel|Mali|Adreno|PowerVR|Apple GPU|SwiftShader|llvmpipe/i.test(gpu) && !/Arc|Iris Xe/i.test(gpu);
  // Phones start on the low tier: medium now carries shadows and ambient occlusion, and that cost has not been measured on a real device.
  if (mobile) return 'low';
  if (/RTX|GTX|Radeon RX|Arc|Apple M/i.test(gpu)) return 'high';
  if (weak || cores <= 4) return 'low';
  return 'medium';
}

export class Renderer {
  constructor(canvas, qualityId) {
    this.canvas = canvas;
    this.quality = QUALITY[qualityId] || QUALITY.medium;
    this.gl = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance' });
    this.gl.autoClear = false;
    this.gl.info.autoReset = false;
    this.gl.setPixelRatio(1);
    const ctx = this.gl.getContext();
    this.hdr = !!(ctx.getExtension('EXT_color_buffer_float') || ctx.getExtension('EXT_color_buffer_half_float'));
    this.post = new PostFX(this.gl, { hdr: this.hdr, bloom: this.quality.bloom, fxaa: this.quality.fxaa, ao: this.quality.ao, aoSamples: this.quality.aoSamples });
    this.post.lensOn = !!(this.quality.dof || this.quality.motion);
    this._vp = new THREE.Matrix4();
    this._lastPos = new THREE.Vector3();
    this._lastQuat = new THREE.Quaternion();
    this._lastMacro = -1;
    this.shadows = new SunShadows(this.gl, this.quality);
    this.casters = { terrain: [], trees: [] };
    this.clouds = null;
    this.treeRange = 3000;
    this.renderScale = 1;
    this.dynamic = true;
    this.targetFps = 60;
    this.cssW = 1;
    this.cssH = 1;
    this.dpr = 1;
    this.stats = { fps: 0, frameMs: 0, drawCalls: 0, triangles: 0, renderScale: 1, quality: this.quality.id };
    this._acc = 0;
    this._frames = 0;
    this._slow = 0;
    this._fast = 0;
    this._lastScaleChange = 0;
    this._now = 0;
    this._lastRender = 0;
    this.resize();
  }

  resize() {
    const w = Math.max(1, this.canvas.clientWidth || window.innerWidth);
    const h = Math.max(1, this.canvas.clientHeight || window.innerHeight);
    this.cssW = w;
    this.cssH = h;
    this.dpr = Math.min(window.devicePixelRatio || 1, this.quality.maxDpr);
    this.gl.setSize(Math.round(w * this.dpr), Math.round(h * this.dpr), false);
    this._applyScale();
  }

  _applyScale() {
    const w = Math.max(2, Math.round(this.cssW * this.dpr * this.renderScale));
    const h = Math.max(2, Math.round(this.cssH * this.dpr * this.renderScale));
    this.post.setSize(w, h);
    this.stats.renderScale = this.renderScale;
  }

  setQuality(id) {
    this.quality = QUALITY[id] || this.quality;
    this.stats.quality = this.quality.id;
    this.post.bloomOn = this.quality.bloom;
    this.post.fxaaOn = this.quality.fxaa;
    this.post.aoOn = this.quality.ao;
    this.post.lensOn = !!(this.quality.dof || this.quality.motion);
    this.shadows.setQuality(this.quality);
    this.renderScale = 1;
    this.resize();
  }

  /* Returns false when the frame is skipped by the frame-rate cap. */
  tick(now) {
    this._now = now;
    if (this.targetFps > 0 && this._lastRender && now - this._lastRender < 1000 / this.targetFps - 1.5) return false;
    this._lastRender = now;
    return true;
  }

  render(scene, camera, postParams) {
    const t0 = performance.now();
    this.gl.info.reset();
    if (U.uMacro.value < 0.5) this.shadows.update(scene, camera, U.uSunDir.value, this.casters.terrain, this.casters.trees, this.treeRange);
    this.gl.setRenderTarget(this.post.rtScene);
    this.gl.setClearColor(0x000000, 1);
    this.gl.clear(true, true, false);
    // Layer 0 is the solid world. Layer 2 holds the see-through things that must draw over the
    // clouds (water, rain, glass); with the cloud volume they follow the cloud composite.
    const L = camera.layers;
    if (this.clouds && this.clouds.volumetric) {
      L.set(0);
      this.gl.render(scene, camera);
      this.clouds.renderVolume(this.gl, camera);
      L.set(2);
      this.gl.render(scene, camera);
    } else {
      L.enable(2);
      this.gl.render(scene, camera);
    }
    L.set(0);
    // Camera reprojection for motion blur; a cut (view change, jump) has no history.
    const vp = this._vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    const macro = U.uMacro.value;
    const turned = 2 * Math.acos(Math.min(1, Math.abs(this._lastQuat.dot(camera.quaternion))));
    const cut = macro !== this._lastMacro || turned > 0.35 || (macro < 0.5 && camera.position.distanceTo(this._lastPos) > 30);
    this.post.invVP.copy(vp).invert();
    if (cut) this.post.prevVP.copy(vp);
    this.post.motionCut = cut;
    this._lastMacro = macro;
    this._lastPos.copy(camera.position);
    this._lastQuat.copy(camera.quaternion);
    const w = this.post.w;
    const h = this.post.h;
    U.uPixelAngle.value = (2 * Math.tan((camera.fov * Math.PI) / 360)) / h;
    this.post.render(postParams || {}, camera);
    this.post.prevVP.copy(vp);
    const ms = performance.now() - t0;
    this.stats.frameMs = ms;
    this.stats.drawCalls = this.gl.info.render.calls;
    this.stats.triangles = this.gl.info.render.triangles;
    this._frames++;
    if (this._now - this._acc >= 500) {
      this.stats.fps = (this._frames * 1000) / (this._now - this._acc);
      this._acc = this._now;
      this._frames = 0;
      this._adapt();
    }
  }

  /* Dynamic resolution: drop the render scale first when frames run long. */
  _adapt() {
    if (!this.dynamic) return;
    const budget = 1000 / Math.max(30, this.targetFps || 60);
    const fps = this.stats.fps;
    if (fps < budget * 0.82) {
      this._slow++;
      this._fast = 0;
    } else if (fps > budget * 0.97) {
      this._fast++;
      this._slow = 0;
    } else {
      this._slow = 0;
      this._fast = 0;
    }
    if (this._slow >= 2 && this.renderScale > 0.5) {
      this.renderScale = Math.max(0.5, this.renderScale - 0.1);
      this._slow = 0;
      this._applyScale();
    } else if (this._fast >= 6 && this.renderScale < 1) {
      this.renderScale = Math.min(1, this.renderScale + 0.05);
      this._fast = 0;
      this._applyScale();
    }
  }
}
