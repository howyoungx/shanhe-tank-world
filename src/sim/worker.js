// Web Worker wrapper around the hydrology kernel. The main thread sends
// batches of steps (rain stamps + environment) and gets back two RGBA8 rasters
// and the gauge readings.

import { Kernel } from './kernel.js';

let kernel = null;
const pool = [];

function takePair() {
  if (pool.length) return pool.pop();
  return { A: new Uint8Array(1024 * 640 * 4), B: new Uint8Array(512 * 320 * 4) };
}

self.onmessage = (ev) => {
  const m = ev.data;
  try {
    if (m.type === 'init') {
      kernel = new Kernel({ d8: m.d8, acc: m.acc, height: m.height, inflows: m.inflows, params: m.params });
      kernel.setFalls(m.falls);
      kernel.setSeason(m.doy, 0);
      self.postMessage({ type: 'ready', extArea: kernel.extTotalArea });
    } else if (m.type === 'step') {
      const steps = m.steps;
      for (let i = 0; i < steps.length; i++) kernel.step(steps[i].stamps, steps[i].env);
      const probes = kernel.probeFalls();
      const pair = takePair();
      kernel.pack(pair.A, pair.B, steps[steps.length - 1].env);
      self.postMessage(
        { type: 'frame', seq: m.seq, A: pair.A, B: pair.B, probes, time: kernel.time, totals: m.wantTotals ? kernel.totals() : null },
        [pair.A.buffer, pair.B.buffer],
      );
    } else if (m.type === 'recycle') {
      pool.push({ A: m.A, B: m.B });
    } else if (m.type === 'fog') {
      kernel.addFog(m.x, m.z, m.r, m.amount);
    } else if (m.type === 'season') {
      kernel.setSeason(m.doy, m.blend);
    } else if (m.type === 'totals') {
      self.postMessage({ type: 'totals', totals: kernel.totals() });
    }
  } catch (err) {
    self.postMessage({ type: 'error', message: String((err && err.stack) || err) });
  }
};
