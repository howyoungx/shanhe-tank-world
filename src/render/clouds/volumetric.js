// Volumetric cloud lobe: the same instanced ellipsoid as the impostor, but
// the fragment shader marches the view ray through it. Density is the
// ellipsoid falloff eroded by a tileable 3D noise, cut by the flat base;
// light is the sun's transmittance through three more samples, a forward
// scattering lobe for the silver lining, and sky light from above.

import { NOISE, LIGHT } from '../glsl.js';

export const PUFF_VOL_FRAG = `
varying vec3 vCenter;
varying vec3 vRadii;
varying vec4 vParams;
varying vec4 vMisc;
varying vec3 vView;
uniform highp sampler3D uNoise3D;
${NOISE}
${LIGHT}

const float SIGMA = 0.011;

float hg(float mu, float g) { return (1.0 - g * g) / pow(1.0 + g * g - 2.0 * g * mu, 1.5); }
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }

/* Density at a point of the lobe, in unit-ellipsoid space. */
float density(vec3 q, float by, float ty, vec3 pw, out float hf) {
  float r2 = dot(q, q);
  hf = clamp((q.y - by) / max(ty - by, 0.05), 0.0, 1.0);
  if (r2 >= 1.0 || q.y < by) return 0.0;
  float f = 1.0 - r2;
  vec3 p = pw / 900.0 + vec3(uTime * 0.0035, 0.0, uTime * 0.002);
  float n1 = texture(uNoise3D, p).r;
  float n2 = texture(uNoise3D, p * 3.3 + 0.37).r;
  float e = (1.0 - n1) * 0.5 + (1.0 - n2) * 0.16;
  float d = clamp((f - e) / max(1.0 - e, 0.05), 0.0, 1.0);
  return d * smoothstep(0.0, 0.1, hf) * (1.0 - smoothstep(0.72, 1.0, hf));
}

void main() {
  vec3 ro = cameraPosition - vCenter;
  vec3 rd = normalize((vec4(vView, 0.0) * viewMatrix).xyz);
  vec3 inv = 1.0 / vRadii;
  vec3 o = ro * inv;
  vec3 d = rd * inv;
  float a = dot(d, d);
  float b = dot(o, d);
  float c = dot(o, o) - 1.0;
  float disc = b * b - a * c;
  if (disc < 0.0) discard;
  float sq = sqrt(disc);
  float t0 = (-b - sq) / a;
  float t1 = (-b + sq) / a;
  if (t1 < 0.0) discard;
  t0 = max(t0, 0.0);
  float by = vParams.x / vRadii.y;
  float ty = vParams.y / vRadii.y;
  float rmax = max(vRadii.x, max(vRadii.y, vRadii.z));
  float mu = dot(rd, uSunDir);
  float phase = mix(hg(mu, 0.72), hg(mu, -0.2), 0.55);
  float jitter = ign(gl_FragCoord.xy);
  const int STEPS = 10;
  float dt = (t1 - t0) / float(STEPS);
  vec3 acc = vec3(0.0);
  float T = 1.0;
  float load = vParams.w;
  for (int i = 0; i < STEPS; i++) {
    float t = t0 + (float(i) + jitter) * dt;
    vec3 p = ro + rd * t;
    vec3 q = p * inv;
    float hf;
    float dn = density(q, by, ty, p + vCenter, hf);
    if (dn > 0.002) {
      // Sun transmittance: three samples towards the sun, without the fine noise.
      float tau = 0.0;
      for (int k = 1; k <= 3; k++) {
        vec3 pl = p + uSunDir * (float(k) * 0.3 * rmax);
        vec3 ql = pl * inv;
        float fl = 1.0 - dot(ql, ql);
        tau += max(fl - 0.12, 0.0) * step(by, ql.y) * 0.3 * rmax;
      }
      float sunT = 0.62 * exp(-tau * SIGMA) + 0.3 * exp(-tau * SIGMA * 0.22) + 0.08 * exp(-tau * SIGMA * 0.05);
      float powder = 1.0 - 0.55 * exp(-dn * 6.0);
      vec3 amb = mix(uGroundAmb * 1.5 + uSkyAmb * 0.4, uSkyAmb * 1.55, hf) * (0.55 + 0.45 * hf);
      vec3 lit = uSunColor * vParams.z * sunT * phase * 0.42 * powder * (1.0 - 0.45 * load * (1.0 - hf));
      vec3 col = vec3(0.9, 0.905, 0.91) * (lit + amb * (1.0 - 0.35 * load * (1.0 - hf)));
      col += vec3(0.7, 0.78, 1.0) * vMisc.z * (0.6 + hf) * 3.0;
      float al = 1.0 - exp(-dn * dt * SIGMA * 2.4);
      acc += T * al * col;
      T *= 1.0 - al;
      if (T < 0.02) break;
    }
  }
  float alpha = (1.0 - T) * vMisc.x;
  if (alpha < 0.004) discard;
  vec3 col = acc / max(1.0 - T, 1e-4);
  if (uMacro < 0.5) col = aerial(col, vCenter + ro + rd * (t0 + 0.5 * (t1 - t0)));
  gl_FragColor = vec4(col * uExposure * alpha, alpha);
}
`;
