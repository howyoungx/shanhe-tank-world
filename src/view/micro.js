// FPV flight along a route inside the tank. The camera is spring-damped:
// it banks into turns, widens its field of view with speed, eases towards the
// route's gaze targets, and carries a light hand-held sway and the low rumble
// of nearby waterfalls. All of the motion is switched off by `motion = false`.

import * as THREE from 'three';
import { routeAt } from './routes.js';

const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
const sstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

export class MicroRig {
  constructor(camera) {
    this.camera = camera;
    this.route = null;
    this.s = 0;
    this.speed = 32;
    this.yaw = 0;
    this.pitch = 0;
    this.yawGoal = 0;
    this.pitchGoal = 0;
    this.roll = 0;
    this.fov = 62;
    this.gazeW = 0;
    this.userHold = 0;
    this.time = 0;
    this.motion = true;
    this.rumble = [];
    this.thunder = 0;
    this.pos = new THREE.Vector3();
    this.look = new THREE.Vector3();
    this._m = new THREE.Matrix4();
    this._q = new THREE.Quaternion();
    this._qr = new THREE.Quaternion();
    this._up = new THREE.Vector3(0, 1, 0);
    this._e = new THREE.Euler(0, 0, 0, 'YXZ');
    this._dir = new THREE.Vector3();
    this._v = new THREE.Vector3();
    this._a = new THREE.Vector3();
    this._b = new THREE.Vector3();
    this._hx = 0;
    this._hz = 1;
    this._pitch0 = 0;
    this.entry = null;
    this.freeze = false;
    this.faceHold = 0;
    this.snap = true;
  }

  setRoute(route, s) {
    this.route = route;
    this.s = s || 0;
    this.snap = true;
    this.entry = null;
  }

  land(x, y, z, secs) {
    this.entry = { pos: new THREE.Vector3(x, y, z), t: 0, dur: secs || 3 };
  }

  lookAround(dx, dy) {
    this.yawGoal = clamp(this.yawGoal - dx * 0.0045, -2.6, 2.6);
    this.pitchGoal = clamp(this.pitchGoal - dy * 0.004, -1.1, 1.1);
    this.userHold = 3;
  }

  /* Turn to look at a point. Yaw and pitch are measured in the frame of the route's own heading
     and slope, so the camera takes the short way round whatever the route is doing there. */
  face(x, y, z, hold) {
    const dx = x - this.pos.x;
    const dy = y - this.pos.y;
    const dz = z - this.pos.z;
    const l = Math.hypot(dx, dy, dz) || 1;
    const sp = Math.sin(this._pitch0);
    const cp = Math.cos(this._pitch0);
    const hx = this._hx;
    const hz = this._hz;
    const up = (-hx * sp * dx + cp * dy - hz * sp * dz) / l;
    const fwd = (hx * cp * dx + sp * dy + hz * cp * dz) / l;
    const right = (-hz * dx + hx * dz) / l;
    this.yaw = this.yawGoal = clamp(-Math.atan2(right, fwd), -3.0, 3.0);
    this.pitch = this.pitchGoal = clamp(Math.asin(clamp(up, -1, 1)), -1.1, 1.1);
    this.faceHold = hold || 0;
    this.gazeW = 0;
  }

  /* Distance along the route of the point nearest to (x, z). */
  nearest(x, z) {
    let best = 0;
    let bd = Infinity;
    let acc = 0;
    const r = this.route;
    for (let i = 0; i < r.n; i++) {
      if (i > 0) acc += Math.hypot(r.x[i] - r.x[i - 1], r.y[i] - r.y[i - 1], r.z[i] - r.z[i - 1]);
      const d = Math.hypot(r.x[i] - x, r.z[i] - z);
      if (d < bd) {
        bd = d;
        best = acc;
      }
    }
    return best;
  }

  /* Direction of the strongest gaze target from here, weighted by distance
     and by how far ahead of the flight path it lies. */
  _gaze(out) {
    const r = this.route;
    if (!r.gaze || this.faceHold > 0 || this.entry) return 0;
    let best = 0;
    for (const g of r.gaze) {
      const dx = g.x - this.pos.x;
      const dy = g.y - this.pos.y;
      const dz = g.z - this.pos.z;
      const d = Math.hypot(dx, dy, dz) || 1;
      const ahead = (dx * this._hx + dz * this._hz) / (Math.hypot(dx, dz) || 1);
      const w = g.w * (1 - sstep(g.range * 0.35, g.range, d)) * sstep(-0.25, 0.55, ahead);
      if (w > best) {
        best = w;
        out.set(dx / d, clamp(dy / d, -0.62, 0.62), dz / d).normalize();
      }
    }
    return best;
  }

  update(dt, boost, slow) {
    if (!this.route) return;
    const r = this.route;
    const snap = this.snap;
    if (this.userHold > 0) this.userHold -= dt;

    /* Where the route is heading, and how steeply. */
    routeAt(r, this.s, this.pos);
    routeAt(r, this.s + 250, this._a);
    routeAt(r, this.s - 150, this._b);
    const hx = this._a.x - this._b.x;
    const hz = this._a.z - this._b.z;
    const hl = Math.hypot(hx, hz);
    if (hl > 5) {
      this._hx = hx / hl;
      this._hz = hz / hl;
    }
    routeAt(r, this.s + 110, this._a);
    const dl = Math.hypot(this._a.x - this.pos.x, this._a.y - this.pos.y, this._a.z - this.pos.z) || 1;
    const pitch = clamp(Math.asin(clamp((this._a.y - this.pos.y) / dl, -1, 1)), -1.0, 0.8);
    this._pitch0 = pitch;

    /* Gaze: ease towards a point of interest unless the player is steering the view. */
    const gw = this._gaze(this._dir) * (1 - sstep(0, 3, this.userHold));
    this.gazeW += (gw - this.gazeW) * (snap ? 1 : 1 - Math.exp(-dt * 1.8));

    /* Pace: slow down to look, speed up in a dive. */
    const dive = clamp(-pitch * 1.5, 0, 1);
    const goal = (this.freeze ? 0 : slow ? 12 : boost ? 74 : 32) * (1 - 0.5 * this.gazeW) * (1 + 0.45 * dive);
    this.speed += (goal - this.speed) * (1 - Math.exp(-dt * 2.5));
    if (!this.freeze) this.s += this.speed * dt;
    if (this.s > r.len - 60) this.s = 0;
    routeAt(r, this.s, this.pos);
    if (this.entry) {
      this.entry.t += dt;
      const k = Math.min(1, this.entry.t / this.entry.dur);
      this.pos.lerpVectors(this.entry.pos, this.pos, k * k * (3 - 2 * k));
      if (k >= 1) this.entry = null;
    }

    /* Base direction: along the route, bent towards the gaze target. */
    const cp = Math.cos(pitch);
    const gk = this.gazeW * 0.85;
    const lx = this._hx * cp + (this._dir.x - this._hx * cp) * gk;
    const ly = Math.sin(pitch) + (this._dir.y - Math.sin(pitch)) * gk;
    const lz = this._hz * cp + (this._dir.z - this._hz * cp) * gk;
    const ll = Math.hypot(lx, ly, lz) || 1;
    this.look.set(this.pos.x + (lx / ll) * 100, this.pos.y + (ly / ll) * 100, this.pos.z + (lz / ll) * 100);

    /* Bank into turns: heading change per second, from two look-ahead points. */
    routeAt(r, this.s + 40, this._a);
    routeAt(r, this.s + 120, this._b);
    let dh = Math.atan2(this._b.x - this._a.x, this._b.z - this._a.z) - Math.atan2(this._a.x - this.pos.x, this._a.z - this.pos.z);
    while (dh > Math.PI) dh -= 2 * Math.PI;
    while (dh < -Math.PI) dh += 2 * Math.PI;
    const rollGoal = this.motion ? clamp(((dh / 80) * this.speed) * 0.6, -0.36, 0.36) : 0;
    this.roll += (rollGoal - this.roll) * (snap ? 1 : 1 - Math.exp(-dt * 2.0));

    /* Field of view opens up with speed and narrows for a held gaze. */
    const fovGoal = this.motion ? 62 + 13 * sstep(34, 80, this.speed) - 5 * this.gazeW : 62;
    this.fov += (fovGoal - this.fov) * (snap ? 1 : 1 - Math.exp(-dt * 2.2));

    /* Hand-held sway and the rumble of the falls. */
    let nY = 0;
    let nP = 0;
    let nR = 0;
    let bob = 0;
    if (this.motion) {
      this.time += dt;
      const t = this.time;
      const amp = 0.6 + 0.9 * clamp(this.speed / 74, 0, 1);
      nY = (Math.sin(t * 0.83) + 0.6 * Math.sin(t * 1.37 + 1.3)) * 0.0022 * amp;
      nP = (Math.sin(t * 0.97 + 2.1) + 0.5 * Math.sin(t * 1.71)) * 0.0018 * amp;
      nR = Math.sin(t * 0.61 + 0.7) * 0.003 * amp;
      bob = Math.sin(t * 1.13) * 0.07 * amp;
      this.thunder *= Math.exp(-dt * 2.4);
      let rum = this.thunder;
      for (const q of this.rumble) {
        const d = Math.hypot(q.x - this.pos.x, q.y - this.pos.y, q.z - this.pos.z);
        rum = Math.max(rum, q.k * (1 - sstep(90, 900, d)));
      }
      if (rum > 0.002) {
        nP += rum * 0.0035 * Math.sin(t * 23.0);
        nY += rum * 0.003 * Math.sin(t * 31.7 + 0.5);
        nR += rum * 0.002 * Math.sin(t * 27.3);
      }
    }

    const a = snap ? 1 : 1 - Math.exp(-dt * 5);
    this.yaw += (this.yawGoal - this.yaw) * (snap ? 1 : 1 - Math.exp(-dt * 4));
    this.pitch += (this.pitchGoal - this.pitch) * (snap ? 1 : 1 - Math.exp(-dt * 4));
    this._m.lookAt(this.pos, this.look, this._up);
    this._q.setFromRotationMatrix(this._m);
    this._e.set(this.pitch + nP, this.yaw + nY, this.roll + nR);
    this._q.multiply(this._qr.setFromEuler(this._e));
    this.camera.position.copy(this.pos);
    this.camera.position.y += bob;
    if (snap) this.camera.quaternion.copy(this._q);
    else this.camera.quaternion.slerp(this._q, a);
    this.camera.fov = this.fov;
    this.camera.near = 1.5;
    this.camera.far = 95000;
    this.camera.updateProjectionMatrix();
    this.snap = false;
    void this._v;
  }
}
