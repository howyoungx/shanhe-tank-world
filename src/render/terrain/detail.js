// Detail textures for the ground inside the tank, baked on the GPU once at
// start-up (no download, no licence): one tileable set for rock, one for
// vegetated ground. Each texel holds the surface gradient (RG), the height
// (B) and a cavity term (A); mipmaps are generated for the baked target.

import * as THREE from 'three';

const VERT = `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
varying vec2 vUv;
uniform float uKind;
uniform float uTexel;

float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float hashP(vec2 i, float per) { return hash12(mod(i, per) + 0.5); }
float vnoiseP(vec2 p, float per) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hashP(i, per), hashP(i + vec2(1.0, 0.0), per), f.x), mix(hashP(i + vec2(0.0, 1.0), per), hashP(i + vec2(1.0, 1.0), per), f.x), f.y);
}
float fbmP(vec2 p, float per, int oct) {
  float a = 0.5; float s = 0.0;
  for (int i = 0; i < 8; i++) {
    if (i >= oct) break;
    s += a * vnoiseP(p, per); p *= 2.0; per *= 2.0; a *= 0.5;
  }
  return s;
}
vec2 worleyP(vec2 p, float per) {
  vec2 i = floor(p); vec2 f = fract(p);
  float f1 = 9.0; float f2 = 9.0;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 g = vec2(float(x), float(y));
      vec2 c = mod(i + g, per) + 0.5;
      vec2 o = vec2(hash12(c + 0.13), hash12(c + 7.31));
      vec2 r = g + o - f;
      float d = dot(r, r);
      if (d < f1) { f2 = f1; f1 = d; } else if (d < f2) { f2 = d; }
    }
  }
  return sqrt(vec2(f1, f2));
}
float height(vec2 uv) {
  // One return: an early return in the branch leaves the result 'potentially uninitialized' (fxc X4000).
  float h;
  if (uKind < 0.5) {
    // Fractured granite: warped blocks, ridged veins, grain.
    vec2 warp = 0.16 * vec2(fbmP(uv * 8.0, 8.0, 3), fbmP(uv * 8.0 + 4.7, 8.0, 3));
    vec2 w = worleyP(uv * 5.0 + warp, 5.0);
    float crack = smoothstep(0.0, 0.085, w.y - w.x);
    float blocks = 1.0 - w.x * 0.55;
    float ridge = 1.0 - abs(2.0 * fbmP(uv * 12.0 + 2.3, 12.0, 5) - 1.0);
    float grain = fbmP(uv * 64.0, 64.0, 3);
    h = (blocks * 0.5 + ridge * 0.22 + grain * 0.14) * mix(0.3, 1.0, crack) + 0.12 * fbmP(uv * 3.0, 3.0, 4);
  }
  // Ground: clumps of grass and litter over broad patches.
  vec2 w = worleyP(uv * 22.0, 22.0);
  float tuft = 1.0 - smoothstep(0.0, 0.75, w.x);
  float fine = fbmP(uv * 48.0, 48.0, 4);
  float broad = fbmP(uv * 4.0, 4.0, 4);
  h = tuft * 0.45 + fine * 0.3 + broad * 0.25;
  return h;
}
void main() {
  float e = uTexel;
  float h0 = height(vUv);
  float hx = height(vUv + vec2(e, 0.0));
  float hy = height(vUv + vec2(0.0, e));
  float k = uKind < 0.5 ? 0.16 : 0.1;
  vec2 n = clamp(vec2(h0 - hx, h0 - hy) / e * k, -1.0, 1.0);
  float wd = 6.0 * e;
  float hb = 0.25 * (height(vUv + vec2(wd, 0.0)) + height(vUv - vec2(wd, 0.0)) + height(vUv + vec2(0.0, wd)) + height(vUv - vec2(0.0, wd)));
  float cav = clamp(0.5 + (h0 - hb) * 3.5, 0.0, 1.0);
  gl_FragColor = vec4(n * 0.5 + 0.5, clamp(h0, 0.0, 1.0), cav);
}
`;

export function bakeDetail(renderer, size = 1024) {
  const tri = new THREE.BufferGeometry();
  tri.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
  tri.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 0, 2, 0, 0, 2]), 2));
  const quad = new THREE.Mesh(tri, null);
  quad.frustumCulled = false;
  const scene = new THREE.Scene();
  scene.add(quad);
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const mat = new THREE.ShaderMaterial({
    vertexShader: VERT, fragmentShader: FRAG, depthTest: false, depthWrite: false,
    uniforms: { uKind: { value: 0 }, uTexel: { value: 1 / size } },
  });
  const out = {};
  for (const [name, kind] of [['rock', 0], ['ground', 1]]) {
    const rt = new THREE.WebGLRenderTarget(size, size, {
      type: THREE.UnsignedByteType, format: THREE.RGBAFormat, depthBuffer: false, stencilBuffer: false,
      minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: true,
      wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping,
    });
    rt.texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    mat.uniforms.uKind.value = kind;
    quad.material = mat;
    renderer.setRenderTarget(rt);
    renderer.render(scene, cam);
    out[name] = rt.texture;
  }
  renderer.setRenderTarget(null);
  mat.dispose();
  tri.dispose();
  return out;
}
