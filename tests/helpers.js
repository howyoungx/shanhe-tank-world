// Shared fixtures for the tests: the source rasters and a ready kernel.

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { loadRawData } from '../tools/lib/raw-data.js';
import { Kernel, inflowFactor, DEFAULT_PARAMS } from '../src/sim/kernel.js';
import { airTemp1200 } from '../src/world/climate.js';

export const root = path.resolve(import.meta.dirname, '..');
let cached = null;

export function data() {
  if (!cached) cached = loadRawData(root);
  return cached;
}

export function makeKernel(params) {
  const d = data();
  const kernel = new Kernel({ d8: d.d8, acc: d.acc, height: d.height, inflows: d.meta.hydrology.inflows, params });
  kernel.setFalls(d.meta.waterfalls.list.filter((w) => w.brink));
  kernel.setSeason(288, 0);
  return kernel;
}

export function makeEnv(doy, hour, over) {
  return Object.assign({ t1200: airTemp1200(doy || 288, hour === undefined ? 14 : hour), qFactor: inflowFactor(doy || 288, DEFAULT_PARAMS.qBase), sun: 0.6, windX: 0.3, windZ: 0.08, gusts: [] }, over || {});
}

export function sha256(bytes) {
  return crypto.createHash('sha256').update(bytes).digest('hex');
}

export function readFile(rel) {
  return fs.readFileSync(path.join(root, rel));
}
