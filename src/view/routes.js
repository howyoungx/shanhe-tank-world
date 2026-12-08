// The five flight routes inside the tank. A route is a Catmull-Rom spline
// through hand-placed waypoints, lifted to a safe height above the real
// terrain and the trees, with limited climb and dive slopes.

/* Waypoint: [x, z, clearance (m), slope limit (rise/run, optional)]. */
export const ROUTES = [
  {
    id: 'falls', zh: '瀑布俯冲', en: 'Waterfall dive',
    gaze: ['yosemite-falls'],
    pts: [
      [-1380, -3350, 90], [-1150, -2950, 80], [-900, -2500, 70], [-680, -2100, 55], [-600, -1840, 38, 1.6],
      [-594, -1700, 30, 1.6], [-596, -1560, 28, 1.6], [-600, -1400, 30, 1.6], [-604, -1230, 30, 1.6], [-590, -1090, 24, 1.6],
      [-578, -1004, 22], [-300, -960, 40], [150, -880, 45], [700, -760, 50], [1300, -640, 55], [1900, -560, 60],
    ],
  },
  {
    id: 'mirror', zh: '镜湖与半穹顶', en: 'Mirror Lake and Half Dome',
    gaze: [[5022, -570, 90, 1, 1700]],
    pts: [
      [2500, 1000, 70], [2900, 800, 60], [3250, 400, 45], [3450, -100, 35], [3560, -520, 18], [3620, -800, 12],
      [3760, -900, 14], [4050, -860, 40], [4400, -760, 70, 3.6], [4700, -680, 90, 3.6], [4900, -610, 70, 3.6],
      [5022, -570, 45, 3.6], [5180, -470, 60], [5400, -330, 80],
    ],
  },
  {
    id: 'glacier', zh: '冰川点跳崖', en: 'Glacier Point drop',
    gaze: ['vernal-fall', 'nevada-fall', [1500, 700, 60, 0.8, 1500]],
    pts: [
      [1476, 1236, 30], [1460, 1180, 24, 6], [1470, 1060, 30, 6], [1500, 900, 60, 6], [1560, 760, 90],
      [1750, 760, 80], [2150, 830, 60], [2560, 900, 45], [2900, 1000, 50], [3250, 1260, 55], [3650, 1440, 45],
      [3950, 1490, 35], [4098, 1494, 22, 1.6], [4250, 1560, 30], [4500, 1680, 40], [4800, 1760, 40], [4998, 1782, 22, 1.6],
      [5150, 1840, 40], [5350, 1950, 70],
    ],
  },
  {
    id: 'corridor', zh: '山谷长廊', en: 'Valley corridor',
    gaze: ['bridalveil-fall', 'sentinel-fall'],
    pts: [
      [-5850, 1750, 60, 2.2], [-5500, 1850, 60, 2.2], [-5100, 1950, 70, 2.2], [-4700, 2000, 90], [-4300, 1950, 70],
      [-3800, 1900, 55], [-3200, 1850, 45], [-2500, 1700, 40], [-1800, 1500, 40], [-1100, 1250, 45], [-400, 1000, 45],
      [300, 800, 45], [1000, 650, 50], [1700, 650, 55], [2400, 800, 60], [2900, 950, 70],
    ],
  },
  {
    id: 'elcap', zh: '酋长岩贴壁', en: 'Up the face of El Capitan',
    gaze: ['ribbon-fall'],
    pts: [
      [-3377, 1908, 40], [-3550, 1700, 45], [-3750, 1450, 40], [-3900, 1250, 30, 2.8], [-4000, 1050, 26, 2.8],
      [-4100, 900, 24, 2.8], [-4180, 800, 22, 2.8], [-4212, 768, 30, 2.8], [-4400, 700, 50], [-4700, 620, 50],
      [-4950, 560, 40], [-5082, 522, 24, 2.8], [-5120, 580, 26, 2.8], [-5150, 660, 30, 2.8], [-5100, 850, 45, 2.8],
      [-4900, 1100, 60], [-4600, 1350, 60],
    ],
  },
];

function cr(p0, p1, p2, p3, t) {
  const t2 = t * t;
  const t3 = t2 * t;
  return 0.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3);
}

export const TREE_ALLOWANCE = 46; // m, tallest trees
const NEIGHBOUR = 26; // m, look-ahead radius for terrain under the flight path

/* forestAt(x, z) -> 0..1; falls: the waterfall list, for gaze targets named by id.
   Returns { id, n, len, x, y, z, minClear, maxSlope, gaze }. */
export function buildRoute(def, terrain, forestAt, falls) {
  const P = def.pts;
  const gaze = [];
  for (const g of def.gaze || []) {
    if (typeof g === 'string') {
      const f = (falls || []).find((w) => w.id === g);
      if (f && f.base) gaze.push({ x: f.base.x, y: f.base.y + (f.drop_m || 300) * 0.5, z: f.base.z, w: 1, range: 1500 });
    } else {
      gaze.push({ x: g[0], y: terrain.heightAt(g[0], g[1]) + g[2], z: g[1], w: g[3] || 1, range: g[4] || 1500 });
    }
  }
  const xs = [];
  const zs = [];
  const cl = [];
  const sl = [];
  for (let i = 0; i < P.length - 1; i++) {
    const p0 = P[Math.max(0, i - 1)];
    const p1 = P[i];
    const p2 = P[i + 1];
    const p3 = P[Math.min(P.length - 1, i + 2)];
    const n = Math.max(2, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / 18));
    for (let k = 0; k < n; k++) {
      const t = k / n;
      xs.push(cr(p0[0], p1[0], p2[0], p3[0], t));
      zs.push(cr(p0[1], p1[1], p2[1], p3[1], t));
      cl.push(p1[2] + (p2[2] - p1[2]) * t);
      sl.push(Math.max(p1[3] || 0.7, p2[3] || 0.7));
    }
  }
  const last = P[P.length - 1];
  xs.push(last[0]);
  zs.push(last[1]);
  cl.push(last[2]);
  sl.push(last[3] || 0.7);
  const n = xs.length;
  const minY = new Float32Array(n);
  const y = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const top = terrain.extremeInDisc(xs[i], zs[i], NEIGHBOUR, true, 13);
    const trees = forestAt ? Math.max(0.6, forestAt(xs[i], zs[i])) * TREE_ALLOWANCE : TREE_ALLOWANCE;
    minY[i] = top + cl[i] + trees;
    y[i] = minY[i];
  }
  const ds = new Float32Array(n);
  for (let i = 1; i < n; i++) ds[i] = Math.hypot(xs[i] - xs[i - 1], zs[i] - zs[i - 1]) || 1;
  /* Effective slope limit: the waypoint's own value, or the steepness of the
     ground itself over about 90 m either side (a path that hugs a cliff cannot
     be gentler than the cliff), capped at 20. */
  const lim = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    let ts = 0;
    let dist = 0;
    for (let k = i + 1; k <= Math.min(n - 1, i + 5); k++) {
      dist += ds[k];
      ts = Math.max(ts, Math.abs(minY[k] - minY[i]) / dist);
    }
    dist = 0;
    for (let k = i - 1; k >= Math.max(0, i - 5); k--) {
      dist += ds[k + 1];
      ts = Math.max(ts, Math.abs(minY[k] - minY[i]) / dist);
    }
    lim[i] = Math.min(20, Math.max(sl[i], ts * 1.05 + 0.03));
  }
  for (let i = 0; i < n; i++) {
    const a = i > 0 ? lim[i - 1] : 0;
    const b = i < n - 1 ? lim[i + 1] : 0;
    lim[i] = Math.max(lim[i], a, b);
  }
  const limit = () => {
    /* dives: never steeper than the limit; climbs: lift the earlier point. */
    /* The lowest profile that clears the ground and keeps every step within
       the slope limit; forward and backward sweeps to a fixed point. */
    for (let it = 0; it < 80; it++) {
      let changed = false;
      for (let i = 1; i < n; i++) {
        const v = Math.max(minY[i], y[i - 1] - lim[i] * ds[i]);
        if (v > y[i] + 1e-4) {
          y[i] = v;
          changed = true;
        }
      }
      for (let i = n - 2; i >= 0; i--) {
        const v = Math.max(y[i], y[i + 1] - lim[i + 1] * ds[i]);
        if (v > y[i] + 1e-4) {
          y[i] = v;
          changed = true;
        }
      }
      if (!changed) break;
    }
  };
  limit();
  for (let pass = 0; pass < 4; pass++) {
    const t = y.slice();
    for (let i = 1; i < n - 1; i++) y[i] = Math.max(minY[i], (t[i - 1] + 2 * t[i] + t[i + 1]) / 4);
    limit();
  }
  let len = 0;
  for (let i = 1; i < n; i++) len += Math.hypot(xs[i] - xs[i - 1], y[i] - y[i - 1], zs[i] - zs[i - 1]);
  let minClear = Infinity;
  let maxSlope = 0;
  let worst = null;
  for (let i = 0; i < n; i++) {
    const top = terrain.extremeInDisc(xs[i], zs[i], NEIGHBOUR, true, 13);
    if (y[i] - top < minClear) minClear = y[i] - top;
    if (i > 0) {
      const s = Math.abs(y[i] - y[i - 1]) / ds[i];
      if (s / lim[i] > maxSlope) {
        maxSlope = s / lim[i];
        worst = { i, s, lim: lim[i], x: xs[i], z: zs[i], y: y[i] };
      }
    }
  }
  return { id: def.id, zh: def.zh, en: def.en, n, len, x: Float32Array.from(xs), y, z: Float32Array.from(zs), minClear, maxSlope, worst, gaze };
}

/* Position at distance s along the route (clamped). */
export function routeAt(route, s, out) {
  const n = route.n;
  if (s <= 0) {
    out.set(route.x[0], route.y[0], route.z[0]);
    return out;
  }
  let acc = 0;
  for (let i = 1; i < n; i++) {
    const d = Math.hypot(route.x[i] - route.x[i - 1], route.y[i] - route.y[i - 1], route.z[i] - route.z[i - 1]);
    if (acc + d >= s || i === n - 1) {
      const t = d > 0 ? Math.min(1, (s - acc) / d) : 0;
      out.set(
        route.x[i - 1] + (route.x[i] - route.x[i - 1]) * t,
        route.y[i - 1] + (route.y[i] - route.y[i - 1]) * t,
        route.z[i - 1] + (route.z[i] - route.z[i - 1]) * t,
      );
      return out;
    }
    acc += d;
  }
  return out;
}
