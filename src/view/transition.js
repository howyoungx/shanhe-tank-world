// The dive through the glass (and back). The camera follows a quadratic
// Bezier from one pose to another through a point on the tank wall; the
// moment it crosses, a refraction ripple runs across the screen and the
// world switches between exhibit and inside-the-tank rendering.

import * as THREE from 'three';
import { X0, X1, Z0, Z1, TANK_RIM_Y, SCALE } from '../core/config.js';

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export class Transition {
  constructor(camera) {
    this.camera = camera;
    this._qr = new THREE.Quaternion();
    this._z = new THREE.Vector3(0, 0, 1);
    this.active = false;
    this.t = 0;
    this.dir = 1;
    this.ripple = 0;
    this.rippleR = 0;
    this.scale = SCALE;
    this.crossed = false;
    this.rollK = 1;
    this.e = 0;
    this.dof = 0;
  }

  /* from / to: { pos, quat, fov, near, far }. entering: true for the dive. */
  start(from, to, via, duration, entering, onCross, onDone) {
    this.p0 = from.pos.clone();
    this.p3 = to.pos.clone();
    this.p1 = via.clone();
    this.q0 = from.quat.clone();
    this.q1 = to.quat.clone();
    this.f0 = from.fov;
    this.f1 = to.fov;
    this.n0 = from.near;
    this.n1 = to.near;
    this.r0 = from.far;
    this.r1 = to.far;
    this.duration = duration;
    this.entering = entering;
    this.onCross = onCross;
    this.onDone = onDone;
    this.t = 0;
    this.active = true;
    this.crossed = false;
    /* Parameter at which the path crosses the glass. */
    const p = new THREE.Vector3();
    let tc = entering ? 0.5 : 0.5;
    for (let i = 1; i <= 200; i++) {
      const t = i / 200;
      this.point(t, p);
      const inside = p.x > X0 && p.x < X1 && p.z > Z0 && p.z < Z1 && p.y < TANK_RIM_Y;
      if (entering && inside) {
        tc = t;
        break;
      }
      if (!entering && !inside) {
        tc = t;
        break;
      }
    }
    this.tCross = tc;
  }

  point(t, out) {
    const e = ease(t);
    const a = (1 - e) * (1 - e);
    const b = 2 * (1 - e) * e;
    const c = e * e;
    return out.set(this.p0.x * a + this.p1.x * b + this.p3.x * c, this.p0.y * a + this.p1.y * b + this.p3.y * c, this.p0.z * a + this.p1.z * b + this.p3.z * c);
  }

  update(dt) {
    if (!this.active) return;
    this.t = Math.min(1, this.t + dt / this.duration);
    const e = ease(this.t);
    this.e = e;
    this.point(this.t, this.camera.position);
    this.camera.quaternion.slerpQuaternions(this.q0, this.q1, e);
    // A slow barrel roll through the glass, and the miniature's depth of field letting go.
    const roll = Math.sin(Math.PI * e) * 0.2 * (this.entering ? 1 : -1) * this.rollK;
    if (roll !== 0) this.camera.quaternion.multiply(this._qr.setFromAxisAngle(this._z, roll));
    this.dof = this.entering ? 1 - e : e;
    this.camera.fov = this.f0 + (this.f1 - this.f0) * e;
    this.camera.near = Math.exp(Math.log(this.n0) + (Math.log(this.n1) - Math.log(this.n0)) * e);
    this.camera.far = Math.exp(Math.log(this.r0) + (Math.log(this.r1) - Math.log(this.r0)) * e);
    this.camera.updateProjectionMatrix();
    this.scale = Math.pow(SCALE, this.entering ? 1 - e : e);
    const since = (this.t - this.tCross) * this.duration;
    if (since >= 0) {
      if (!this.crossed) {
        this.crossed = true;
        if (this.onCross) this.onCross();
      }
      this.ripple = Math.exp(-since * 3.2);
      this.rippleR = since * 1.3;
    } else {
      this.ripple = 0;
    }
    if (this.t >= 1) {
      this.active = false;
      this.ripple = 0;
      if (this.onDone) this.onDone();
    }
  }
}
