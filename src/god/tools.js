// The six god tools. Turns pointer input into gestures (Gestures) and
// gestures into actions on the weather, the simulation and the camera.
// Picking needs the scene, so it lives here rather than in the recogniser.

import * as THREE from 'three';
import { SCALE, X0, X1, Z0, Z1, TANK_RIM_Y } from '../core/config.js';
import { Gestures, CONDENSE_FROM, CONDENSE_S, CONDENSE_MAX_S } from './gestures.js';
import { U } from '../render/uniforms.js';
import { RING_R, RING_Y0, RING_Y1 } from '../render/tank/tank.js';

export const TOOLS = ['hand', 'bolt', 'fog', 'wipe', 'sun', 'season'];

export class GodTools {
  constructor(game) {
    this.g = game;
    this.tool = 'hand';
    this.arc = { kind: null, value: 0, x: 0, y: 0 };
    this.pausedTold = false;
    this.preview = null;
    this.gustA = new THREE.Vector2();
    this.gustB = new THREE.Vector2();
    this.gustK = 0;
    this.lastGust = null;
    this.lastFog = null;
    this.lastPaint = 0;
    this.condensed = null;
    this.dragPrev = null;
    this.slideStart = null;
    this._o = new THREE.Vector3();
    this._d = new THREE.Vector3();
    this.gest = new Gestures({
      orbit: (dx, dy) => this.g.macro.orbit(dx, dy),
      camera2: (dx, dy, scale) => {
        this.g.macro.orbit(dx, dy);
        this.g.macro.zoom(1 / scale, null);
      },
      grab: (c) => this._grab(c),
      drag: (c, x, y, p) => this._drag(c, x, y, p),
      release: (c, vx, vy, quick) => this._release(c, vx, vy, quick),
      squeeze: (c, level) => this._squeeze(c, level),
      shake: (c) => this._shake(c),
      engage: (pick, x, y) => this._engage(pick, x, y),
      holding: (pick, x, y, dt) => this._holding(pick, x, y, dt),
      holdEnd: (ok) => this._holdEnd(ok),
      stroke: (x, y, first) => this._stroke(x, y, first),
      strokeEnd: () => {
        this.lastGust = null;
      },
      paint: (pick, x, y) => this._paint(pick, x, y),
      paintEnd: () => {
        this.lastFog = null;
      },
      strike: (pick) => this._strike(pick),
      bead: (x, y) => this._bead(x, y),
      ring: (dx) => this._ring(dx),
      ringEnd: (commit) => this._ringEnd(commit),
      slide: (dx, tool) => this._slide(dx, tool),
      slideEnd: (tool) => this._slideEnd(tool),
      doubleTap: (x, y, pick) => this._doubleTap(x, y, pick),
    });
  }

  setTool(id) {
    if (!TOOLS.includes(id)) return;
    this.tool = id;
    this.gest.setTool(id);
    this.g.emit('tool', id);
  }

  /* --- picking -------------------------------------------------------- */

  ray(x, y) {
    const cam = this.g.camera;
    const r = this.g.canvas.getBoundingClientRect();
    this._o.copy(cam.position);
    this._d.set(((x - r.left) / r.width) * 2 - 1, (1 - (y - r.top) / r.height) * 2 - 1, 0.5).unproject(cam).sub(cam.position).normalize();
    return { o: this._o, d: this._d };
  }

  _rayBox(o, d) {
    let t0 = 0;
    let t1 = Infinity;
    const lo = [X0, 1000, Z0];
    const hi = [X1, 2900, Z1];
    const oo = [o.x, o.y, o.z];
    const dd = [d.x, d.y, d.z];
    for (let i = 0; i < 3; i++) {
      if (Math.abs(dd[i]) < 1e-9) {
        if (oo[i] < lo[i] || oo[i] > hi[i]) return null;
        continue;
      }
      let a = (lo[i] - oo[i]) / dd[i];
      let b = (hi[i] - oo[i]) / dd[i];
      if (a > b) [a, b] = [b, a];
      if (a > t0) t0 = a;
      if (b < t1) t1 = b;
      if (t0 > t1) return null;
    }
    return [t0, t1];
  }

  /* Where a ray meets the tank's terrain, by marching and bisecting. */
  groundHit(o, d) {
    const box = this._rayBox(o, d);
    if (!box) return null;
    const terrain = this.g.world.terrain;
    const step = Math.max(2, (box[1] - box[0]) / 900);
    let prev = box[0];
    for (let t = box[0]; t <= box[1] + step; t += step) {
      const x = o.x + d.x * t;
      const y = o.y + d.y * t;
      const z = o.z + d.z * t;
      if (y < terrain.heightAt(x, z)) {
        let a = prev;
        let b = t;
        for (let i = 0; i < 12; i++) {
          const m = (a + b) / 2;
          if (o.y + d.y * m < terrain.heightAt(o.x + d.x * m, o.z + d.z * m)) b = m;
          else a = m;
        }
        const hx = o.x + d.x * b;
        const hz = o.z + d.z * b;
        return { t: b, x: hx, y: terrain.heightAt(hx, hz), z: hz };
      }
      prev = t;
    }
    return null;
  }

  /* Point on the horizontal plane at height py under the pointer. */
  planePoint(x, y, py) {
    const { o, d } = this.ray(x, y);
    if (Math.abs(d.y) < 1e-5) return null;
    const t = (py - o.y) / d.y;
    if (t <= 0) return null;
    return { x: o.x + d.x * t, z: o.z + d.z * t, t };
  }

  pick(x, y) {
    const { o, d } = this.ray(x, y);
    /* Sun bead: nearest approach of the ray to the bead. */
    const bp = this.g.tank.beadPos;
    const tb = (bp.x - o.x) * d.x + (bp.y - o.y) * d.y + (bp.z - o.z) * d.z;
    if (tb > 0 && this.g.tank.bead.visible) {
      const px = o.x + d.x * tb - bp.x;
      const py = o.y + d.y * tb - bp.y;
      const pz = o.z + d.z * tb - bp.z;
      if (Math.sqrt(px * px + py * py + pz * pz) < 0.05 * SCALE) return { kind: 'bead' };
    }
    /* Season ring: the cylinder band. */
    const a = d.x * d.x + d.z * d.z;
    if (a > 1e-9) {
      const b = o.x * d.x + o.z * d.z;
      const c = o.x * o.x + o.z * o.z - RING_R * RING_R;
      const disc = b * b - a * c;
      if (disc > 0) {
        const t = (-b - Math.sqrt(disc)) / a;
        const yy = o.y + d.y * t;
        if (t > 0 && yy > RING_Y0 - 60 && yy < RING_Y1 + 60) return { kind: 'ring' };
      }
    }
    const cl = this.g.clouds.pick(o, d, this.g.weather);
    if (cl) return { kind: 'cloud', cloud: cl.cloud };
    const wall = this.g.tank.wallHit(o, d);
    const ground = this.groundHit(o, d);
    if (ground && (!wall || ground.t < wall.t)) return { kind: 'ground', x: ground.x, y: ground.y, z: ground.z };
    if (wall) return { kind: 'glass', wall };
    return { kind: 'none' };
  }

  /* --- hand: clouds ---------------------------------------------------- */

  _blocked() {
    if (!this.g.paused) {
      this.pausedTold = false;
      return false;
    }
    if (!this.pausedTold) {
      this.pausedTold = true;
      this.g.emit('toast', 'pauseToast');
    }
    return true;
  }

  _grab(c) {
    c.held = true;
    c.grab = 1;
    this.dragPrev = null;
    this.g.heldCloud = c;
    this.g.vibrate(8);
    this.g.emit('grab', c);
  }

  _drag(c, x, y, p) {
    const pt = this.planePoint(x, y, c.base);
    if (!pt) return;
    const now = performance.now() / 1000;
    let vx = 0;
    let vz = 0;
    if (this.dragPrev && now > this.dragPrev.t) {
      const dt = now - this.dragPrev.t;
      vx = (pt.x - this.dragPrev.x) / dt;
      vz = (pt.z - this.dragPrev.z) / dt;
    }
    this.dragPrev = { x: pt.x, z: pt.z, t: now };
    this.g.weather.moveTo(c, pt.x, pt.z, vx, vz);
    this.arc.kind = null;
    void p;
  }

  _release(c, vx, vy, quick) {
    c.held = false;
    c.grab = 0;
    /* A quick flick throws the cloud; otherwise it just lets go. */
    if (quick || Math.hypot(vx, vy) < 250) {
      c.vx *= 0.3;
      c.vz *= 0.3;
    }
    this.arc.kind = null;
    this.g.heldCloud = null;
    this.g.emit('release', c);
  }

  _squeeze(c, level) {
    if (level > 0 && this._blocked()) {
      this.g.weather.setSqueeze(c, 0);
      return;
    }
    this.g.weather.setSqueeze(c, level);
    if (level > 0) {
      this.arc.kind = 'squeeze';
      this.arc.value = level;
      this.arc.x = this.g.inputX;
      this.arc.y = this.g.inputY;
      this.g.emit('squeeze', { cloud: c, level });
    } else if (this.arc.kind === 'squeeze') {
      this.arc.kind = null;
      this.g.emit('squeezeEnd', c);
    }
  }

  _shake(c) {
    if (this._blocked()) return;
    this.g.weather.shake(c, 0.55);
    this.g.vibrate(12);
    this.g.emit('shake', c);
  }

  /* --- hand: ground ---------------------------------------------------- */

  _engage(pick, x, y) {
    if (pick.kind !== 'ground' || this._blocked()) return;
    this.condensed = null;
    this.arc.kind = 'condense';
    this.arc.value = 0;
    this.arc.x = x;
    this.arc.y = y;
    this.g.emit('engage', pick);
  }

  _holding(pick, x, y, dt) {
    if (pick.kind !== 'ground' || this._blocked()) return;
    this.arc.x = x;
    this.arc.y = y;
    this.arc.value = Math.min(1, Math.max(0, (dt - CONDENSE_FROM) / (CONDENSE_S - CONDENSE_FROM)));
    if (dt >= CONDENSE_S) {
      const size = Math.min(1, (dt - CONDENSE_S) / (CONDENSE_MAX_S - CONDENSE_S));
      const c = this.g.weather.condense(pick.x, pick.z, size);
      this.condensed = c;
      this.g.emit('condense', c);
    }
  }

  _holdEnd() {
    this.arc.kind = null;
    this.condensed = null;
  }

  _stroke(x, y, first) {
    if (this._blocked()) return;
    const hit = this.pick(x, y);
    if (hit.kind !== 'ground') return;
    if (first || !this.lastGust) {
      this.lastGust = { x: hit.x, z: hit.z };
      return;
    }
    const d = Math.hypot(hit.x - this.lastGust.x, hit.z - this.lastGust.z);
    if (d < 140) return;
    this.g.weather.addGust(this.lastGust.x, this.lastGust.z, hit.x, hit.z, this.g.timeScale);
    this.gustA.set(this.lastGust.x, this.lastGust.z);
    this.gustB.set(hit.x, hit.z);
    this.gustK = 1;
    this.lastGust = { x: hit.x, z: hit.z };
    this.g.emit('gust', { x: hit.x, z: hit.z });
  }

  /* --- fog / wipe ------------------------------------------------------ */

  _paint(pick, x, y) {
    const now = performance.now() / 1000;
    if (this.tool === 'fog') {
      if (this._blocked()) return;
      const hit = pick.kind === 'ground' ? pick : this.pick(x, y);
      if (hit.kind !== 'ground') return;
      if (this.lastFog && Math.hypot(hit.x - this.lastFog.x, hit.z - this.lastFog.z) < 110 && now - this.lastPaint < 0.12) return;
      this.g.sim.addFog(hit.x, hit.z, 400, 0.3);
      this.lastFog = { x: hit.x, z: hit.z };
      this.lastPaint = now;
      this.g.emit('fog', hit);
    } else if (this.tool === 'wipe') {
      const { o, d } = this.ray(x, y);
      const w = this.g.tank.wallHit(o, d);
      if (!w) return;
      this.g.tank.wipe(w.u, w.v, 420 / 39936, 420 / (TANK_RIM_Y - 900));
      this.g.emit('wipe', w);
    }
  }

  /* --- bolt ------------------------------------------------------------ */

  _strike(pick) {
    if (this._blocked()) return;
    let x;
    let z;
    if (pick.kind === 'ground') {
      x = pick.x;
      z = pick.z;
    } else if (pick.kind === 'cloud') {
      x = pick.cloud.x;
      z = pick.cloud.z;
      this.g.weather.shake(pick.cloud, 0.55);
    } else {
      return;
    }
    this.g.weather.strike(x, z);
  }

  /* --- sun / season ---------------------------------------------------- */

  _bead(x, y) {
    const { o, d } = this.ray(x, y);
    let best = this.g.hour;
    let bd = Infinity;
    const p = new THREE.Vector3();
    for (let h = 0; h < 24; h += 0.1) {
      this.g.tank.beadFor(h, p);
      const t = (p.x - o.x) * d.x + (p.y - o.y) * d.y + (p.z - o.z) * d.z;
      if (t <= 0) continue;
      const dist = Math.hypot(o.x + d.x * t - p.x, o.y + d.y * t - p.y, o.z + d.z * t - p.z);
      if (dist < bd) {
        bd = dist;
        best = h;
      }
    }
    this.g.setHour(best);
  }

  _ring(dx) {
    if (this.preview === null) this.preview = this.g.doy;
    this.preview = ((this.preview + dx * 0.25 - 1 + 365) % 365) + 1;
    this.g.setPreview(this.preview);
    this.g.emit('dateTip', { doy: this.preview, x: this.g.inputX, y: this.g.inputY });
  }

  _ringEnd(commit) {
    if (this.preview !== null && commit) this.g.setSeason(this.preview);
    this.preview = null;
    this.g.setPreview(null);
    this.g.emit('dateTip', null);
  }

  _slide(dx, tool) {
    if (!this.slideStart) this.slideStart = { hour: this.g.hour, doy: this.g.doy, sum: 0 };
    this.slideStart.sum += dx;
    if (tool === 'sun') this.g.setHour(this.slideStart.hour - this.slideStart.sum * 0.02);
    else {
      this.preview = ((this.slideStart.doy + this.slideStart.sum * 0.25 - 1 + 365) % 365) + 1;
      this.g.setPreview(this.preview);
      this.g.emit('dateTip', { doy: this.preview, x: this.g.inputX, y: this.g.inputY });
    }
  }

  _slideEnd(tool) {
    if (tool === 'season' && this.preview !== null) this.g.setSeason(this.preview);
    this.preview = null;
    this.slideStart = null;
    this.g.setPreview(null);
    this.g.emit('dateTip', null);
  }

  _doubleTap(x, y, pick) {
    if (pick.kind === 'ground') this.g.emit('wantEnter', pick);
    else if (pick.kind === 'none') this.g.macro.setPreset('overview', false);
  }

  /* --- frame ----------------------------------------------------------- */

  update(dt, t) {
    this.gest.update(t);
    if (this.gustK > 0) {
      this.gustK = Math.max(0, this.gustK - dt / 3);
      U.uGust.value.set(this.gustA.x, this.gustA.y, this.gustB.x, this.gustB.y);
    }
    U.uGustK.value = this.gustK;
    const c = this.arc.kind === 'squeeze' || this.arc.kind === 'condense' ? this._arcCloud() : this.g.heldCloud;
    if (c) U.uLanding.value.set(c.x, c.z, c.foot, Math.min(1, Math.max(0.6, this.arc.value * 2)));
    else if (this.debugHold) U.uLanding.value.set(this.debugHold.x, this.debugHold.z, this.debugHold.foot, 1);
    else U.uLanding.value.w = 0;
  }

  _arcCloud() {
    const p = this.gest.pick;
    if (p && p.kind === 'cloud') return p.cloud;
    return this.condensed;
  }
}
