// Exhibit camera: orbit around the tank, zoom towards the pointed spot.
// A preset change can be a timed eased move (the opening push-in), and the
// camera drifts slowly around the tank when nobody has touched it for a while.

import * as THREE from 'three';
import { SCALE, X0, X1, Z0, Z1 } from '../core/config.js';

const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
const easeIO = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export const MACRO_PRESETS = {
  overview: { target: [0, 1750, 150], az: 0.36, el: 0.5, dist: 1.75 },
  falls: { target: [-594, 1520, -1480], az: 0.16, el: 0.3, dist: 0.34 },
  low: { target: [0, 1650, 0], az: -0.5, el: 0.13, dist: 1.55 },
  hall: { target: [0, 1500, 0], az: 0.7, el: 0.34, dist: 3.3 },
};

export class MacroRig {
  constructor(camera) {
    this.camera = camera;
    this.target = new THREE.Vector3();
    this.az = 0;
    this.el = 0.5;
    this.dist = 1.75 * SCALE;
    this.goal = { target: new THREE.Vector3(), az: 0, el: 0.5, dist: 1.75 * SCALE };
    this.minDist = 0.42 * SCALE;
    this.maxDist = 3.6 * SCALE;
    this.tween = null;
    this.idle = 0;
    this.autoOrbit = true;
    this.setPreset('overview', true);
  }

  setPreset(name, snap) {
    const p = MACRO_PRESETS[name] || MACRO_PRESETS.overview;
    this.goal.target.set(p.target[0], p.target[1], p.target[2]);
    this.goal.az = p.az;
    this.goal.el = p.el;
    this.goal.dist = p.dist * SCALE;
    this.tween = null;
    if (snap) {
      this.target.copy(this.goal.target);
      this.az = this.goal.az;
      this.el = this.goal.el;
      this.dist = this.goal.dist;
    }
  }

  /* A timed, eased move to a preset (the opening push-in). */
  flyTo(name, secs) {
    const p = MACRO_PRESETS[name] || MACRO_PRESETS.overview;
    let az = p.az;
    while (az - this.az > Math.PI) az -= 2 * Math.PI;
    while (az - this.az < -Math.PI) az += 2 * Math.PI;
    this.tween = {
      t: 0,
      dur: secs,
      from: { target: this.target.clone(), az: this.az, el: this.el, dist: this.dist },
      to: { target: new THREE.Vector3(p.target[0], p.target[1], p.target[2]), az, el: p.el, dist: p.dist * SCALE },
    };
  }

  /* Any input hands the camera back to the player. */
  note() {
    this.idle = 0;
    const tw = this.tween;
    if (tw) {
      this.goal.target.copy(tw.to.target);
      this.goal.az = tw.to.az;
      this.goal.el = tw.to.el;
      this.goal.dist = tw.to.dist;
      this.tween = null;
    }
  }

  orbit(dxPx, dyPx) {
    this.note();
    this.goal.az -= dxPx * 0.0052;
    this.goal.el = clamp(this.goal.el + dyPx * 0.0045, 0.1, 1.45);
  }

  /* factor < 1 zooms in. hit: world point under the pointer, if any. */
  zoom(factor, hit) {
    this.note();
    const next = clamp(this.goal.dist * factor, this.minDist, this.maxDist);
    const k = 1 - next / this.goal.dist;
    if (hit && k > 0) {
      this.goal.target.lerp(hit, Math.min(0.6, k * 2.2));
      this.goal.target.x = clamp(this.goal.target.x, X0, X1);
      this.goal.target.z = clamp(this.goal.target.z, Z0, Z1);
      this.goal.target.y = clamp(this.goal.target.y, 900, 3000);
    }
    this.goal.dist = next;
  }

  update(dt) {
    const tw = this.tween;
    if (tw) {
      tw.t = Math.min(1, tw.t + dt / tw.dur);
      const e = easeIO(tw.t);
      this.target.lerpVectors(tw.from.target, tw.to.target, e);
      this.az = tw.from.az + (tw.to.az - tw.from.az) * e;
      this.el = tw.from.el + (tw.to.el - tw.from.el) * e;
      this.dist = tw.from.dist + (tw.to.dist - tw.from.dist) * e;
      this.goal.target.copy(tw.to.target);
      this.goal.az = tw.to.az;
      this.goal.el = tw.to.el;
      this.goal.dist = tw.to.dist;
      if (tw.t >= 1) this.tween = null;
      this.idle = 0;
    } else {
      const a = 1 - Math.exp(-dt * (this.rate || 9));
      this.target.lerp(this.goal.target, a);
      this.az += (this.goal.az - this.az) * a;
      this.el += (this.goal.el - this.el) * a;
      this.dist += (this.goal.dist - this.dist) * a;
      this.idle += dt;
      if (this.autoOrbit && this.idle > 14) {
        const k = Math.min(1, (this.idle - 14) / 6) * 0.016 * dt;
        this.goal.az += k;
        this.az += k;
      }
    }
    const ce = Math.cos(this.el);
    /* Back off on tall screens so the whole tank stays in view. */
    const dist = this.dist * Math.max(1, 1.3 / this.camera.aspect);
    this.camera.position.set(
      this.target.x + dist * Math.sin(this.az) * ce,
      this.target.y + dist * Math.sin(this.el),
      this.target.z + dist * Math.cos(this.az) * ce,
    );
    this.camera.lookAt(this.target);
    this.camera.near = 0.1 * SCALE;
    this.camera.far = 14 * SCALE;
    this.camera.fov = 35;
    this.camera.updateProjectionMatrix();
  }

  /* Keep az within a turn of the goal so long orbits do not unwind. */
  normalise() {
    while (this.az - this.goal.az > Math.PI) this.az -= 2 * Math.PI;
    while (this.az - this.goal.az < -Math.PI) this.az += 2 * Math.PI;
  }
}
