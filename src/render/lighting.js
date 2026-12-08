// Turns date and hour into the lighting uniforms shared by the world shaders.

import { U } from './uniforms.js';
import { sunDirection, moonDirection } from '../world/sun.js';

function sstep(a, b, x) {
  let t = (x - a) / (b - a);
  if (t < 0) t = 0;
  else if (t > 1) t = 1;
  return t * t * (3 - 2 * t);
}
const mix = (a, b, t) => a + (b - a) * t;

const SH_A = [3.141593, 2.094395, 2.094395, 2.094395, 0.785398, 0.785398, 0.785398, 0.785398, 0.785398];
const PROBE = [];
for (let i = 0; i < 96; i++) {
  const z = 1 - (2 * (i + 0.5)) / 96;
  const r = Math.sqrt(1 - z * z);
  const a = i * 2.399963229728653;
  const x = Math.cos(a) * r;
  const y = Math.sin(a) * r;
  PROBE.push([x, y, z, 0.282095, 0.488603 * y, 0.488603 * z, 0.488603 * x, 1.092548 * x * y, 1.092548 * y * z, 0.315392 * (3 * z * z - 1), 1.092548 * x * z, 0.546274 * (x * x - y * y)]);
}

function skyProbe() {
  const sky = U.uSkyAmb.value;
  const fog = U.uFogColor.value;
  const gnd = U.uGroundAmb.value;
  const sunC = U.uSunColor.value;
  const sun = U.uSunDir.value;
  const acc = new Float64Array(27);
  for (const p of PROBE) {
    let r;
    let g;
    let b;
    if (p[1] > 0) {
      const k = 1 - Math.sqrt(p[1]);
      const hx = (sky.x * 0.6 + fog.x * 0.12) * 0.394;
      const hy = (sky.y * 0.6 + fog.y * 0.12) * 0.394;
      const hz = (sky.z * 0.6 + fog.z * 0.12) * 0.394;
      const cs = Math.max(0, p[0] * sun.x + p[1] * sun.y + p[2] * sun.z);
      const glow = 0.02 * Math.pow(cs, 6);
      r = sky.x * 0.303 + (hx - sky.x * 0.303) * k + sunC.x * glow;
      g = sky.y * 0.303 + (hy - sky.y * 0.303) * k + sunC.y * glow;
      b = sky.z * 0.303 + (hz - sky.z * 0.303) * k + sunC.z * glow;
    } else {
      r = gnd.x / 3.141593;
      g = gnd.y / 3.141593;
      b = gnd.z / 3.141593;
    }
    for (let j = 0; j < 9; j++) {
      const w = p[3 + j] * SH_A[j] * (4 * 3.141593 / 96);
      acc[j * 3] += r * w;
      acc[j * 3 + 1] += g * w;
      acc[j * 3 + 2] += b * w;
    }
  }
  const c = U.uSkySH.value;
  for (let j = 0; j < 9; j++) c[j].set(acc[j * 3], acc[j * 3 + 1], acc[j * 3 + 2]);
}
export function updateLighting(doy, hour) {
  const s = sunDirection(doy, hour);
  const m = moonDirection(doy, hour);
  U.uSunDir.value.set(s[0], s[1], s[2]);
  U.uMoonDir.value.set(m[0], m[1], m[2]);
  const sy = s[1];
  const day = sstep(-0.06, 0.14, sy);
  const high = sstep(0.0, 0.45, sy);
  const sunUp = sstep(-0.03, 0.1, sy);
  /* Noon sun puts a white Lambert surface at about 1.0; shade is 1/7 - 1/10. */
  U.uSunColor.value.set(1.0, mix(0.48, 0.955, high), mix(0.22, 0.89, high)).multiplyScalar(1.15 * sunUp);
  /* Rock and leaf throw a few percent of the sunlight back into the shade. */
  U.uBounce.value.copy(U.uSunColor.value).multiplyScalar(0.04);
  const moonUp = sstep(-0.02, 0.1, m[1]) * (1 - day);
  U.uMoonColor.value.set(0.5, 0.62, 0.95).multiplyScalar(0.03 * moonUp);
  const dusk = sstep(-0.12, 0.02, sy) * (1 - sstep(0.02, 0.3, sy));
  const low = (1 - sstep(0.05, 0.35, sy)) * sstep(-0.1, 0.05, sy);
  /* The sky and its haze dim as the sun sinks, faster than the exposure opens up. */
  const dim = 1 - 0.5 * low;
  U.uSkyAmb.value.set(mix(0.018, 0.105, day) + 0.045 * dusk, mix(0.025, 0.119, day) + 0.04 * dusk, mix(0.042, 0.14, day) + 0.035 * dusk).multiplyScalar(1 - 0.25 * low);
  U.uGroundAmb.value.set(mix(0.003, 0.035, day), mix(0.004, 0.03, day), mix(0.006, 0.024, day));
  const night = 1 - sstep(-0.14, 0.04, sy);
  U.uNight.value = night;
  /* Open the exposure up while the sun is low and the valley sits in shade. */
  U.uExposure.value = mix(1.0, 8.0, night) + 2.8 * low;
  /* The haze takes the colour of the horizon, so far mountains melt into the sky. */
  U.uFogColor.value.set((mix(0.012, 0.5, day) + 0.05 * dusk) * dim, (mix(0.016, 0.6, day) + 0.04 * dusk) * dim, mix(0.028, 0.74, day) * dim);
  U.uSkyHorizon.value.copy(U.uFogColor.value);
  // The haze is brighter and warmer on the sun's side of the sky, deeper blue opposite.
  const sc = U.uSunColor.value;
  const f = U.uFogColor.value;
  U.uFogSun.value.set(f.x * 1.3 + sc.x * 0.13, f.y * 1.24 + sc.y * 0.11, f.z * 1.12 + sc.z * 0.07);
  U.uFogAnti.value.set(f.x * 0.8, f.y * 0.84, f.z * 0.92);
  // Haze in front of a slope scatters less than the sky at the horizon does: without this a shaded
  // wall five kilometres away is all haze and no rock.
  const hazeK = 0.6 * (1 - 0.25 * low);
  U.uHazeSun.value.copy(U.uFogSun.value).multiplyScalar(hazeK);
  U.uHazeAnti.value.copy(U.uFogAnti.value).multiplyScalar(hazeK);
  U.uSkyZenith.value.set((mix(0.004, 0.17, day) + 0.03 * dusk) * dim, mix(0.006, 0.34, day) * dim, (mix(0.014, 0.68, day) - 0.1 * dusk) * dim);
  skyProbe();
  return { sun: s, moon: m, day, night };
}
