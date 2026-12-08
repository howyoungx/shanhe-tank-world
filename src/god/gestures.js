// Gesture recognition for the exhibit view. Pure logic (no DOM, no three.js)
// so the rules can be unit-tested:
//
//   one finger / left button on empty ground, dragged  -> orbit the camera
//   held still on the ground for 0.3 s                 -> a tool gesture
//   pressed on a cloud                                 -> grabbed at once
//   cloud held still for 0.25 s                        -> squeezing
//   cloud shaken (6 direction reversals within 2 s)    -> lightning charge
//   a second finger                                    -> cancels the tool,
//                                                         two-finger camera
//   a press starting within 20 px of a screen edge     -> ignored

import { squeezeLevel } from '../weather/weather.js';

export const EDGE = 20;
export const MOVE_PX = 6;
export const HOLD_S = 0.3;
export const SQUEEZE_S = 0.25;
export const SHAKE_WINDOW = 2;
export const SHAKE_REVERSALS = 6;
export const DOUBLE_S = 0.32;
export const DOUBLE_PX = 30;
export const CONDENSE_FROM = 0.6;
export const CONDENSE_S = 3;
export const CONDENSE_MAX_S = 6;

export class Gestures {
  constructor(handlers) {
    this.h = handlers || {};
    this.tool = 'hand';
    this.w = 1e9;
    this.hgt = 1e9;
    this.pointers = new Map();
    this.mode = 'none';
    this.mainId = null;
    this.ignore = null;
    this.pick = null;
    this.tDown = 0;
    this.engageT = 0;
    this.stillT = 0;
    this.squeezeT = null;
    this.anchor = { x: 0, y: 0 };
    this.shakeDir = 0;
    this.shakeTimes = [];
    this.lastShake = -9;
    this.lastTap = null;
    this.pinch = null;
  }

  setViewport(w, h) {
    this.w = w;
    this.hgt = h;
  }

  setTool(id) {
    this.tool = id;
  }

  _call(name, a, b, c, d) {
    const f = this.h[name];
    if (f) f(a, b, c, d);
  }

  _p() {
    return this.pointers.get(this.mainId);
  }

  down(id, x, y, t, pick, button) {
    if (this.pointers.size === 0 && (x < EDGE || y < EDGE || x > this.w - EDGE || y > this.hgt - EDGE)) {
      this.ignore = id;
      return;
    }
    this.pointers.set(id, { x, y, x0: x, y0: y, t0: t, prevX: x, vx: 0, vy: 0, lastT: t });
    if (this.pointers.size === 2) {
      this._cancelTool();
      const [a, b] = Array.from(this.pointers.values());
      this.pinch = { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, cx: (a.x + b.x) / 2, cy: (a.y + b.y) / 2 };
      this.mode = 'pinch';
      this.mainId = null;
      return;
    }
    if (this.pointers.size > 2) return;
    this.mainId = id;
    this.pick = pick || { kind: 'none' };
    this.tDown = t;
    this.stillT = t;
    this.squeezeT = null;
    this.anchor = { x, y };
    this.shakeDir = 0;
    this.shakeTimes.length = 0;
    const kind = this.pick.kind;
    if (button === 2 || button === 1) this.mode = 'orbit';
    else if (kind === 'bead') this.mode = 'bead';
    else if (kind === 'ring') this.mode = 'ring';
    else if (this.tool === 'sun' || this.tool === 'season') this.mode = 'slide';
    else if (this.tool === 'bolt') this.mode = 'tap';
    else if (this.tool === 'fog' && kind === 'ground') {
      this.mode = 'paint';
      this._call('paint', this.pick, x, y);
    } else if (this.tool === 'wipe' && kind === 'glass') {
      this.mode = 'paint';
      this._call('paint', this.pick, x, y);
    } else if (this.tool === 'hand' && kind === 'cloud') {
      this.mode = 'cloud';
      this._call('grab', this.pick.cloud, x, y);
    } else {
      this.mode = 'pending';
    }
  }

  move(id, x, y, t) {
    const p = this.pointers.get(id);
    if (!p) return;
    const dx = x - p.x;
    const dy = y - p.y;
    const dt = Math.max(1e-3, t - p.lastT);
    p.vx = p.vx * 0.6 + (dx / dt) * 0.4;
    p.vy = p.vy * 0.6 + (dy / dt) * 0.4;
    p.x = x;
    p.y = y;
    p.lastT = t;
    if (this.mode === 'pinch') {
      if (this.pointers.size < 2) return;
      const [a, b] = Array.from(this.pointers.values());
      const d = Math.hypot(a.x - b.x, a.y - b.y) || 1;
      const cx = (a.x + b.x) / 2;
      const cy = (a.y + b.y) / 2;
      this._call('camera2', cx - this.pinch.cx, cy - this.pinch.cy, d / this.pinch.d);
      this.pinch = { d, cx, cy };
      return;
    }
    if (id !== this.mainId) return;
    switch (this.mode) {
      case 'pending':
        if (Math.hypot(x - p.x0, y - p.y0) > MOVE_PX) {
          this.mode = 'orbit';
          this._call('orbit', dx, dy);
        }
        break;
      case 'orbit':
        this._call('orbit', dx, dy);
        break;
      case 'cloud': {
        if (this.squeezeT !== null) {
          if (Math.hypot(x - this.anchor.x, y - this.anchor.y) > 12) {
            this.squeezeT = null;
            this._call('squeeze', this.pick.cloud, 0);
            this.stillT = t;
            this.anchor = { x, y };
          } else {
            break;
          }
        } else if (Math.hypot(x - this.anchor.x, y - this.anchor.y) > 8) {
          this.stillT = t;
          this.anchor = { x, y };
        }
        this._call('drag', this.pick.cloud, x, y, p);
        const ddx = x - p.prevX;
        if (Math.abs(ddx) > 3) {
          const dir = Math.sign(ddx);
          if (this.shakeDir !== 0 && dir !== this.shakeDir) this.shakeTimes.push(t);
          this.shakeDir = dir;
        }
        while (this.shakeTimes.length && t - this.shakeTimes[0] > SHAKE_WINDOW) this.shakeTimes.shift();
        if (this.shakeTimes.length >= SHAKE_REVERSALS && t - this.lastShake > 0.5) {
          this.lastShake = t;
          this.shakeTimes.length = 0;
          this._call('shake', this.pick.cloud);
        }
        break;
      }
      case 'hold':
        if (Math.hypot(x - p.x0, y - p.y0) > 10) {
          this.mode = 'stroke';
          this._call('stroke', x, y, true);
        }
        break;
      case 'stroke':
        this._call('stroke', x, y, false);
        break;
      case 'paint':
        this._call('paint', this.pick, x, y);
        break;
      case 'bead':
        this._call('bead', x, y);
        break;
      case 'ring':
        this._call('ring', dx);
        break;
      case 'slide':
        this._call('slide', dx, this.tool);
        break;
      default:
        break;
    }
    p.prevX = x;
  }

  up(id, x, y, t) {
    if (this.ignore === id) {
      this.ignore = null;
      return;
    }
    const p = this.pointers.get(id);
    if (!p) return;
    this.pointers.delete(id);
    if (this.mode === 'pinch') {
      if (this.pointers.size < 2) {
        this.mode = 'none';
        this.mainId = null;
      }
      return;
    }
    if (id !== this.mainId) return;
    const moved = Math.hypot(x - p.x0, y - p.y0);
    const quick = t - p.t0 < 0.3;
    switch (this.mode) {
      case 'cloud':
        this._call('squeeze', this.pick.cloud, 0);
        this._call('release', this.pick.cloud, p.vx, p.vy, moved < 8 && quick);
        if (moved < 8 && quick) this._tap(x, y, t, this.pick);
        break;
      case 'hold':
        this._call('holdEnd', true);
        break;
      case 'stroke':
        this._call('strokeEnd');
        break;
      case 'paint':
        this._call('paintEnd');
        break;
      case 'ring':
        this._call('ringEnd', true);
        break;
      case 'slide':
        this._call('slideEnd', this.tool);
        break;
      case 'tap':
        if (moved < 8) this._call('strike', this.pick);
        break;
      case 'pending':
      case 'orbit':
        if (moved < 8 && t - p.t0 < 0.35) this._tap(x, y, t, this.pick);
        break;
      default:
        break;
    }
    this.mode = 'none';
    this.mainId = null;
    this.pick = null;
    this.squeezeT = null;
  }

  _tap(x, y, t, pick) {
    const l = this.lastTap;
    if (l && t - l.t < DOUBLE_S && Math.hypot(x - l.x, y - l.y) < DOUBLE_PX) {
      this.lastTap = null;
      this._call('doubleTap', x, y, pick && pick.kind !== 'none' ? pick : l.pick);
    } else {
      this.lastTap = { x, y, t, pick };
    }
  }

  /* A second finger, or a cancelled pointer, abandons the tool gesture. */
  _cancelTool() {
    switch (this.mode) {
      case 'cloud':
        this._call('squeeze', this.pick.cloud, 0);
        this._call('release', this.pick.cloud, 0, 0, false);
        break;
      case 'hold':
        this._call('holdEnd', false);
        break;
      case 'stroke':
        this._call('strokeEnd');
        break;
      case 'paint':
        this._call('paintEnd');
        break;
      case 'ring':
        this._call('ringEnd', false);
        break;
      case 'slide':
        this._call('slideEnd', null);
        break;
      default:
        break;
    }
    this.squeezeT = null;
  }

  cancel() {
    this._cancelTool();
    this.pointers.clear();
    this.mode = 'none';
    this.mainId = null;
    this.ignore = null;
    this.pick = null;
  }

  update(t) {
    const p = this._p();
    if (!p) return;
    if (this.mode === 'pending' && t - this.tDown >= HOLD_S) {
      this.mode = 'hold';
      this.engageT = t;
      this._call('engage', this.pick, p.x, p.y);
    }
    if (this.mode === 'hold') this._call('holding', this.pick, p.x, p.y, t - this.engageT);
    if (this.mode === 'cloud') {
      if (this.squeezeT === null && t - this.stillT >= SQUEEZE_S) this.squeezeT = this.stillT;
      if (this.squeezeT !== null) this._call('squeeze', this.pick.cloud, squeezeLevel(t - this.squeezeT));
    }
  }
}
