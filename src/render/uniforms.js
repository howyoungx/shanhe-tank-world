// Uniforms shared by every material that draws the world inside the tank.
// Materials reference these objects directly, so one update per frame reaches
// all of them.

import * as THREE from 'three';
import { X0, Z0, X1, Z1 } from '../core/config.js';

const v3 = () => ({ value: new THREE.Vector3() });

export const U = {
  uTime: { value: 0 },
  uSunDir: v3(),
  uSunColor: v3(),
  uMoonDir: v3(),
  uMoonColor: v3(),
  uSkyAmb: v3(),
  uGroundAmb: v3(),
  uBounce: v3(),
  uFogColor: v3(),
  uFogSun: v3(),
  uFogAnti: v3(),
  /* What the haze in front of a slope scatters: dimmer than the sky at the horizon. */
  uHazeSun: v3(),
  uHazeAnti: v3(),
  uRockDetail: { value: null },
  uGroundDetail: { value: null },
  uFogDensity: { value: 1.0e-4 },
  uExposure: { value: 1 },
  uMacro: { value: 1 },
  uNight: { value: 0 },
  uPixelAngle: { value: 0.001 },
  uClouds: { value: Array.from({ length: 12 }, () => new THREE.Vector4(0, 0, 1, 0)) },
  uHorizon0: { value: null },
  uHorizon1: { value: null },
  uHoriRect: { value: new THREE.Vector4(X0, Z0, 1 / (X1 - X0), 1 / (Z1 - Z0)) },
  uHallFill: { value: new THREE.Vector3(0.014, 0.012, 0.01) },
  uNormalTex: { value: null },
  uMatTex: { value: null },
  uFallTex: { value: null },
  uSimA: { value: null },
  uSimB: { value: null },
  uAccTex: { value: null },
  uNoiseTex: { value: null },
  uTankRect: { value: new THREE.Vector4(X0, Z0, 1 / (X1 - X0), 1 / (Z1 - Z0)) },
  uLanding: { value: new THREE.Vector4(0, 0, 1, 0) },
  uFallFlow: { value: new Float32Array(12) },
  uAutumn: { value: 1 },
  uHallFlash: { value: 0 },
  uSkyZenith: v3(),
  uSkyHorizon: v3(),
  uWind: { value: new THREE.Vector2(0, 0) },
  uGust: { value: new THREE.Vector4(0, 0, 0, 0) },
  uGustK: { value: 0 },
  /* Exhibit (hall) */
  uHallColor: { value: new THREE.Vector3(1.0, 0.78, 0.52) },
  uPlinthCol: { value: new THREE.Vector3(0.034, 0.03, 0.027) },
  uHazeCol: { value: new THREE.Vector3(0.012, 0.014, 0.019) },
  uRingR: { value: 0.86 * 12800 },
  uFlat: { value: 0.18 },
  uPlinthY: { value: 900 },
  uSnowLine: { value: 4000 },
  uSnowAmt: { value: 0 },
  uAirTemp: { value: 15 },
  uShadowMap: { value: null },
  uShadowMat: { value: [new THREE.Matrix4(), new THREE.Matrix4(), new THREE.Matrix4()] },
  uShadowSplit: { value: new THREE.Vector3(1e9, 1e9, 1e9) },
  uShadowTexel: { value: new THREE.Vector3(1, 1, 1) },
  uShadowBias: { value: new THREE.Vector3(0, 0, 0) },
  uShadowInfo: { value: new THREE.Vector4(0, 0, 0, 0) },
  uSkySH: { value: Array.from({ length: 9 }, () => new THREE.Vector3()) },
};

/* Subset used by the lit world materials (terrain, water, trees, clouds). */
export function lightUniforms() {
  return {
    uSunDir: U.uSunDir, uSunColor: U.uSunColor, uMoonDir: U.uMoonDir, uMoonColor: U.uMoonColor,
    uSkyAmb: U.uSkyAmb, uGroundAmb: U.uGroundAmb, uBounce: U.uBounce, uFogColor: U.uFogColor, uFogDensity: U.uFogDensity, uFogSun: U.uFogSun, uFogAnti: U.uFogAnti, uHazeSun: U.uHazeSun, uHazeAnti: U.uHazeAnti,
    uExposure: U.uExposure, uMacro: U.uMacro, uNight: U.uNight, uTime: U.uTime, uPixelAngle: U.uPixelAngle, uAirTemp: U.uAirTemp,
    uClouds: U.uClouds, uHorizon0: U.uHorizon0, uHorizon1: U.uHorizon1, uHoriRect: U.uHoriRect, uHallFill: U.uHallFill,
    uShadowMap: U.uShadowMap, uShadowMat: U.uShadowMat, uShadowSplit: U.uShadowSplit, uShadowTexel: U.uShadowTexel,
    uShadowBias: U.uShadowBias, uShadowInfo: U.uShadowInfo, uSkySH: U.uSkySH,
  };
}

export function dataTexture(data, w, h, format, filter) {
  const t = new THREE.DataTexture(data, w, h, format || THREE.RGBAFormat, THREE.UnsignedByteType);
  t.minFilter = filter || THREE.LinearFilter;
  t.magFilter = filter || THREE.LinearFilter;
  t.wrapS = THREE.ClampToEdgeWrapping;
  t.wrapT = THREE.ClampToEdgeWrapping;
  t.generateMipmaps = false;
  t.needsUpdate = true;
  return t;
}
