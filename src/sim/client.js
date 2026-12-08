// Main-thread side of the simulation: owns the Worker (or a local kernel when
// workers are unavailable), queues steps, and hands packed frames to the renderer.

import { Kernel, DT } from './kernel.js';

export class SimClient {
  constructor() {
    this.worker = null;
    this.kernel = null;
    this.ready = false;
    this.local = false;
    this.queue = [];
    this.seq = 0;
    this.waiters = [];
    this.onFrame = null;
    this.lastProbes = {};
    this.lastTotals = null;
    this.time = 0;
    this.error = null;
    this.frames = 0;
    this._pair = null;
    this._totalsWaiter = null;
  }

  init(input) {
    const { d8, acc, height, inflows, falls, doy, params } = input;
    return new Promise((resolve) => {
      const useLocal = input.forceLocal || typeof Worker === 'undefined';
      if (!useLocal) {
        try {
          const w = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' });
          w.onmessage = (ev) => this._onMessage(ev.data, resolve);
          w.onerror = (e) => {
            if (!this.ready) {
              /* Worker failed to boot: fall back to a kernel on this thread. */
              w.terminate();
              this.worker = null;
              this._initLocal({ d8, acc, height, inflows, falls, doy, params }, resolve);
            } else {
              this.error = e.message || 'worker error';
            }
          };
          const d8c = d8.slice();
          const accc = acc.slice();
          const hc = height.slice();
          w.postMessage({ type: 'init', d8: d8c, acc: accc, height: hc, inflows, falls, doy, params }, [d8c.buffer, accc.buffer, hc.buffer]);
          this.worker = w;
          return;
        } catch (err) {
          this.error = String(err);
        }
      }
      this._initLocal({ d8, acc, height, inflows, falls, doy, params }, resolve);
    });
  }

  _initLocal(input, resolve) {
    this.local = true;
    this.kernel = new Kernel(input);
    this.kernel.setFalls(input.falls);
    this.kernel.setSeason(input.doy, 0);
    this.ready = true;
    this.lastProbes = this.kernel.probeFalls();
    resolve({ local: true });
  }

  _onMessage(m, resolveInit) {
    if (m.type === 'ready') {
      this.ready = true;
      if (resolveInit) resolveInit({ local: false, extArea: m.extArea });
    } else if (m.type === 'frame') {
      this.time = m.time;
      this.lastProbes = m.probes;
      if (m.totals) this.lastTotals = m.totals;
      this.frames++;
      if (this.onFrame) this.onFrame(m.A, m.B, m.probes, m.time);
      if (this.worker && m.A) this.worker.postMessage({ type: 'recycle', A: m.A, B: m.B }, [m.A.buffer, m.B.buffer]);
      for (let i = this.waiters.length - 1; i >= 0; i--) {
        if (this.waiters[i].seq <= m.seq) {
          this.waiters[i].resolve(m);
          this.waiters.splice(i, 1);
        }
      }
    } else if (m.type === 'totals') {
      this.lastTotals = m.totals;
      if (this._totalsWaiter) {
        const f = this._totalsWaiter;
        this._totalsWaiter = null;
        f(m.totals);
      }
    } else if (m.type === 'error') {
      this.error = m.message;
      console.error('[sim worker]', m.message);
    }
  }

  /* Queue one kernel step. */
  step(stamps, env) {
    this.queue.push({ stamps: stamps ? stamps.map((s) => ({ x: s.x, z: s.z, r: s.r, rate: s.rate, god: s.god })) : null, env });
  }

  get pending() {
    return this.queue.length;
  }

  /* Send every queued step; resolves when the worker has caught up. */
  flush(wantTotals) {
    if (this.local) {
      const k = this.kernel;
      let env = null;
      for (const s of this.queue) {
        k.step(s.stamps, s.env);
        env = s.env;
      }
      this.queue.length = 0;
      this.time = k.time;
      this.lastProbes = k.probeFalls();
      this.frames++;
      if (this.onFrame && env) {
        if (!this._pair) this._pair = { A: new Uint8Array(1024 * 640 * 4), B: new Uint8Array(512 * 320 * 4) };
        k.pack(this._pair.A, this._pair.B, env);
        this.onFrame(this._pair.A, this._pair.B, this.lastProbes, k.time);
      }
      return Promise.resolve();
    }
    if (!this.queue.length) return Promise.resolve();
    const seq = ++this.seq;
    const steps = this.queue;
    this.queue = [];
    return new Promise((resolve) => {
      this.waiters.push({ seq, resolve });
      this.worker.postMessage({ type: 'step', seq, steps, wantTotals: !!wantTotals });
    });
  }

  addFog(x, z, r, amount) {
    if (this.local) this.kernel.addFog(x, z, r, amount);
    else if (this.worker) this.worker.postMessage({ type: 'fog', x, z, r, amount });
  }

  setSeason(doy, blend) {
    if (this.local) this.kernel.setSeason(doy, blend);
    else if (this.worker) this.worker.postMessage({ type: 'season', doy, blend });
  }

  totals() {
    if (this.local) return Promise.resolve(this.kernel.totals());
    return new Promise((resolve) => {
      this._totalsWaiter = resolve;
      this.worker.postMessage({ type: 'totals' });
    });
  }
}

export { DT };
