// Shared GLSL chunks. Plain strings; no template interpolation inside the
// shader bodies so they can be concatenated freely.

export const NOISE = `
float hash11(float p) { p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float hash13(vec3 p3) { p3 = fract(p3 * 0.1031); p3 += dot(p3, p3.zyx + 31.32); return fract((p3.x + p3.y) * p3.z); }
float vnoise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash12(i), hash12(i + vec2(1.0, 0.0)), f.x), mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm2(vec2 p) { float a = 0.5; float s = 0.0; for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + 17.1; a *= 0.5; } return s; }
`;

export const AGX = `
/* Minimal AgX tone mapping (Benjamin Wrensch, MIT). Returns display-encoded
   colour; the caller writes it straight to the canvas. */
vec3 agxContrast(vec3 x) {
  vec3 x2 = x * x; vec3 x4 = x2 * x2;
  return 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232;
}
vec3 agx(vec3 c) {
  const mat3 m = mat3(0.842479062253094, 0.0423282422610123, 0.0423756549057051,
                      0.0784335999999992, 0.878468636469772, 0.0784336,
                      0.0792237451477643, 0.0791661274605434, 0.879142973793104);
  const mat3 mi = mat3(1.19687900512017, -0.0528968517574562, -0.0529716355144438,
                       -0.0980208811401368, 1.15190312990417, -0.0980434501171241,
                       -0.0990297440797205, -0.0989611768448433, 1.15107367264116);
  const float minEv = -12.47393; const float maxEv = 4.026069;
  c = m * max(c, vec3(1e-10));
  c = clamp(log2(c), minEv, maxEv);
  c = (c - minEv) / (maxEv - minEv);
  c = agxContrast(c);
  /* "Punchy" look: more contrast and saturation than the flat base. */
  float luma = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = pow(max(c, vec3(0.0)), vec3(1.32));
  c = luma + 1.3 * (c - luma);
  c = mi * c;
  return clamp(c, 0.0, 1.0);
}
`;

/* Sun, sky and moon lighting shared by everything that lives inside the tank. */
export const LIGHT = `
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uMoonDir;
uniform vec3 uMoonColor;
uniform vec3 uSkyAmb;
uniform vec3 uGroundAmb;
uniform vec3 uBounce;
uniform vec3 uFogColor;
uniform vec3 uFogSun;
uniform vec3 uFogAnti;
uniform vec3 uHazeSun;
uniform vec3 uHazeAnti;
uniform float uFogDensity;
uniform float uExposure;
uniform float uMacro;
uniform float uNight;
uniform float uTime;
uniform float uPixelAngle;
uniform vec4 uClouds[12];
uniform sampler2D uHorizon0;
uniform sampler2D uHorizon1;
uniform vec4 uHoriRect;
uniform vec3 uHallFill;
uniform vec3 uSkySH[9];
uniform highp sampler2DShadow uShadowMap;
uniform mat4 uShadowMat[3];
uniform vec3 uShadowSplit;
uniform vec3 uShadowTexel;
uniform vec3 uShadowBias;
uniform vec4 uShadowInfo;

// One cascade tile is half the atlas wide; the guard band keeps the 3x3 kernel out of its neighbours.
float csmTap(mat4 m, vec3 p, float bias, float texel, vec2 tile) {
  vec4 sc = m * vec4(p, 1.0);
  vec2 lo = tile - vec2(0.25 - 1.5 * texel);
  vec2 hi = tile + vec2(0.25 - 1.5 * texel);
  // No early return before the loop: a loop that can be skipped is one with a varying number of
  // iterations, and a lookup inside it then has undefined derivatives (fxc X3595).
  float inside = step(lo.x, sc.x) * step(sc.x, hi.x) * step(lo.y, sc.y) * step(sc.y, hi.y) * step(sc.z, 1.0) * step(0.0, sc.z);
  float s = 0.0;
  for (int x = -1; x <= 1; x++) {
    for (int y = -1; y <= 1; y++) {
      s += textureLod(uShadowMap, vec3(sc.xy + vec2(float(x), float(y)) * texel, sc.z - bias), 0.0);
    }
  }
  return mix(1.0, s / 9.0, inside);
}

float csmLevel(int i, vec3 wp, vec3 n, float off) {
  vec3 p = wp + n * (uShadowTexel[i] * 1.8 * off + 0.03);
  if (i == 0) return csmTap(uShadowMat[0], p, uShadowBias.x, uShadowInfo.x, vec2(0.25, 0.25));
  if (i == 1) return csmTap(uShadowMat[1], p, uShadowBias.y, uShadowInfo.x, vec2(0.75, 0.25));
  return csmTap(uShadowMat[2], p, uShadowBias.z, uShadowInfo.x, vec2(0.25, 0.75));
}

float csmShadow(vec3 wp, vec3 n) {
  if (uShadowInfo.z <= 0.0 || uMacro > 0.5) return 1.0;
  float d = length(wp - cameraPosition);
  float off = 1.0 - clamp(dot(n, uSunDir), 0.0, 1.0);
  float s = 1.0;
  if (d < uShadowSplit.x) {
    s = csmLevel(0, wp, n, off);
    s = mix(s, csmLevel(1, wp, n, off), smoothstep(uShadowSplit.x * 0.82, uShadowSplit.x, d));
  } else if (d < uShadowSplit.y) {
    s = csmLevel(1, wp, n, off);
    if (uShadowInfo.w > 2.5) s = mix(s, csmLevel(2, wp, n, off), smoothstep(uShadowSplit.y * 0.82, uShadowSplit.y, d));
    else s = mix(s, 1.0, smoothstep(uShadowSplit.y * 0.82, uShadowSplit.y, d));
  } else if (d < uShadowSplit.z) {
    s = csmLevel(2, wp, n, off);
    s = mix(s, 1.0, smoothstep(uShadowSplit.z * 0.82, uShadowSplit.z, d));
  }
  return mix(1.0, s, uShadowInfo.z);
}

// Foliage lets some light through: a tree inside a neighbour's shadow keeps a share of the sun.
float csmShadowSoft(vec3 wp, vec3 n, float through) {
  return mix(through, 1.0, csmShadow(wp, n));
}

float horizonAt(vec2 uv, float az) {
  float a = mod(az, 8.0);
  float i0 = floor(a);
  float t = a - i0;
  float i1 = mod(i0 + 1.0, 8.0);
  vec4 h0 = texture2D(uHorizon0, uv);
  vec4 h1 = texture2D(uHorizon1, uv);
  float s0 = i0 < 4.0 ? dot(h0, vec4(equal(vec4(i0), vec4(0.0, 1.0, 2.0, 3.0)))) : dot(h1, vec4(equal(vec4(i0 - 4.0), vec4(0.0, 1.0, 2.0, 3.0))));
  float s1 = i1 < 4.0 ? dot(h0, vec4(equal(vec4(i1), vec4(0.0, 1.0, 2.0, 3.0)))) : dot(h1, vec4(equal(vec4(i1 - 4.0), vec4(0.0, 1.0, 2.0, 3.0))));
  return mix(s0, s1, t) * 1.25 - 0.25;
}

/* Terrain self-shadow from the pre-baked horizon angles of eight azimuths. */
float terrainShadow(vec3 wp, vec2 uv) {
  float sun = smoothstep(-0.02, 0.06, uSunDir.y);
  if (sun <= 0.0) return 0.0;
  float az = atan(uSunDir.z, uSunDir.x) * 1.27323954;
  float hz = horizonAt(uv, az);
  float d = uSunDir.y - hz;
  return smoothstep(-0.015, 0.035, d) * sun;
}

float sunShadow(vec3 wp, vec2 uv, vec3 n) {
  float h = terrainShadow(wp, uv);
  return uMacro < 0.5 ? min(h, csmShadow(wp, n)) : h;
}

float moonShadow(vec3 wp, vec2 uv) {
  if (uMoonDir.y <= 0.0) return 0.0;
  float az = atan(uMoonDir.z, uMoonDir.x) * 1.27323954;
  return smoothstep(-0.02, 0.05, uMoonDir.y - horizonAt(uv, az));
}

/* Soft cloud shadows: each cloud is a disc at its own altitude, projected
   along the sun direction onto the ground. */
float cloudShadow(vec3 wp) {
  if (uSunDir.y <= 0.02) return 1.0;
  float s = 1.0;
  for (int i = 0; i < 12; i++) {
    vec4 c = uClouds[i];
    if (c.w <= 0.0) continue;
    float t = (c.y - wp.y) / max(uSunDir.y, 0.08);
    vec2 p = wp.xz + uSunDir.xz * t;
    float d = length(p - c.xz) / c.z;
    float k = (1.0 - smoothstep(0.55, 1.2, d)) * c.w;
    s *= 1.0 - 0.78 * k;
  }
  return s;
}

/* Light bounced off sunlit rock and trees. It reaches the faces that look towards the
   sunlit side of the valley, which are exactly the faces the sun itself cannot reach. */
vec3 bounceLight(vec3 n) {
  float f = max(dot(n.xz, uSunDir.xz / max(length(uSunDir.xz), 1e-3)), 0.0);
  return uBounce * (0.45 + 0.55 * f);
}

vec3 ambientLight(vec3 n) {
  return max(uSkySH[0] * 0.282095 + uSkySH[1] * (0.488603 * n.y) + uSkySH[2] * (0.488603 * n.z) + uSkySH[3] * (0.488603 * n.x)
    + uSkySH[4] * (1.092548 * n.x * n.y) + uSkySH[5] * (1.092548 * n.y * n.z) + uSkySH[6] * (0.315392 * (3.0 * n.z * n.z - 1.0))
    + uSkySH[7] * (1.092548 * n.x * n.z) + uSkySH[8] * (0.546274 * (n.x * n.x - n.y * n.y)), vec3(0.0)) + bounceLight(n);
}

/* Aerial perspective: distance haze that thins with altitude. */
vec3 aerial(vec3 col, vec3 wp) {
  vec3 d = wp - cameraPosition;
  float dist = length(d);
  float hAvg = (wp.y + cameraPosition.y) * 0.5;
  float dens = uFogDensity * exp(-max(hAvg - 1200.0, 0.0) / 1500.0);
  float t = exp(-dist * dens);
  vec2 dh = d.xz / max(length(d.xz), 1e-3);
  vec2 sh = uSunDir.xz / max(length(uSunDir.xz), 1e-3);
  float s = max(dot(dh, sh), 0.0);
  return mix(mix(uHazeAnti, uHazeSun, s * s), col, t);
}
`;

/* Bump mapping on an unparametrised surface (Mikkelsen). */
export const BUMP = `
vec3 bumpNormal(vec3 n, vec3 p, float h, float scale) {
  vec3 dpx = dFdx(p); vec3 dpy = dFdy(p);
  float dhx = dFdx(h) * scale; float dhy = dFdy(h) * scale;
  vec3 r1 = cross(dpy, n); vec3 r2 = cross(n, dpx);
  float det = dot(dpx, r1);
  vec3 g = sign(det) * (dhx * r1 + dhy * r2);
  return normalize(abs(det) * n - g);
}
`;
