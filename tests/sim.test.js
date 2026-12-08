// Simulation kernel: grid, mass balance, tracer, and the 60-second proof.

import test from 'node:test';
import assert from 'node:assert/strict';
import zlib from 'node:zlib';
import { data, makeKernel, makeEnv, sha256, readFile, root } from './helpers.js';
import { DT, inflowFactor, DEFAULT_PARAMS } from '../src/sim/kernel.js';
import { decodeGridPayload } from '../src/core/codec.js';
import { SIM_W, SIM_N } from '../src/core/config.js';
import { runScenario, summarise } from '../tools/calibrate.mjs';

const BRINK = 171 * SIM_W + 462;

test('the shipped rasters are a 1024 x 640 grid of 12 m cells', () => {
  const d = data();
  assert.equal(d.d8.length, SIM_N);
  assert.equal(d.acc.length, SIM_N);
  const k = makeKernel();
  /* meta.json: 735.31 km2 of outside catchment is injected at the walls. */
  assert.ok(Math.abs(k.extTotalArea / 1e6 - 735.31) < 0.05, 'injected area ' + k.extTotalArea / 1e6);
  /* Upper Yosemite Fall drains 105.16 km2, 96.69 of it from outside. */
  assert.ok(Math.abs(d.acc[BRINK] / 1e6 - 105.16) < 0.05);
  assert.ok(Math.abs(k.q[BRINK] - 0.04) < 0.004, 'baseflow ' + k.q[BRINK]);
});

test('water is conserved through a storm', () => {
  const k = makeKernel();
  const env = makeEnv();
  const before = k.totals();
  const stamps = [{ x: -1750, z: -2850, r: 1275, rate: 2.3e-5, god: 1 }];
  for (let i = 0; i < 400; i++) k.step(i < 240 ? stamps : null, env);
  const after = k.totals();
  const stored = after.snow + after.soil + after.surf;
  const expected = before.snow + before.soil + before.surf + (after.rain - before.rain) + (after.inflow - before.inflow);
  const err = Math.abs(stored + (after.outflow - before.outflow) - expected) / expected;
  assert.ok(err < 1e-4, 'relative error ' + err);
  assert.ok(after.rain > 1e4, 'the storm delivered rain');
});

test('god water is traced, and traced rain routes exactly like natural rain', () => {
  const run = (god) => {
    const k = makeKernel();
    const env = makeEnv();
    const stamps = [{ x: -1750, z: -2850, r: 1275, rate: 2.3e-5, god }];
    let peakShare = 0;
    let peak = 0;
    for (let i = 0; i < 1500; i++) {
      k.step(i < 240 ? stamps : null, env);
      if (k.q[BRINK] > peak) {
        peak = k.q[BRINK];
        peakShare = k.gout[BRINK] / k.out[BRINK];
      }
    }
    return { peak, peakShare, godSurf: k.totals().godSurf, godRain: k.godRainVolume, rain: k.rainVolume };
  };
  const a = run(1);
  const b = run(0);
  assert.ok(a.peak > 3, 'peak ' + a.peak);
  assert.ok(a.peakShare > 0.9, 'god share at the peak ' + a.peakShare);
  assert.ok(Math.abs(a.godRain - a.rain) < 1, 'all of the storm is god water');
  assert.ok(a.godSurf > 0);
  assert.equal(b.peakShare, 0);
  assert.ok(Math.abs(a.peak - b.peak) < 1e-6, 'same discharge with or without the tracer');
});

test('the same constants serve god rain and natural rain (no special scaling)', () => {
  const k = makeKernel();
  void k;
  assert.ok(!Object.keys(DEFAULT_PARAMS).some((key) => /god/i.test(key)), 'no god-specific parameter');
  assert.ok(DEFAULT_PARAMS.quickFrac > 0 && DEFAULT_PARAMS.quickFrac < 1);
});

test('60-second proof: a full 8 s squeeze on the hero cloud', { timeout: 180000 }, () => {
  const { series } = runScenario({ data: data(), squeeze: 8, secs: 260 });
  const s = summarise(series, 8);
  assert.ok(Math.abs(s.base - 0.04) < 0.005, 'baseflow ' + s.base);
  assert.ok(s.tRise > 0 && s.tRise <= 23, 'reaches 0.5 m3/s at ' + s.tRise + ' s (rain lands at about 3 s)');
  assert.ok(s.tPeak >= 30 && s.tPeak <= 45, 'peak at ' + s.tPeak + ' s');
  assert.ok(s.peak >= 3, 'peak ' + s.peak);
  assert.ok(s.godPeak >= 0.6, 'god share at the peak ' + s.godPeak);
  assert.ok(s.tBelow1 >= 150 && s.tBelow1 <= 240, 'back below 1 m3/s at ' + s.tBelow1 + ' s');
});

test('60-second proof: a 3 s squeeze only brightens the falls', { timeout: 180000 }, () => {
  const { series } = runScenario({ data: data(), squeeze: 3, secs: 200 });
  const s = summarise(series, 3);
  assert.ok(s.peak >= 0.5 && s.peak <= 1.0, 'peak ' + s.peak);
});

test('without a squeeze the falls stay at baseflow', { timeout: 120000 }, () => {
  const { series } = runScenario({ data: data(), squeeze: 0, secs: 120 });
  const max = Math.max(...series.map((r) => r.q));
  assert.ok(max < 0.08, 'max ' + max);
});

test('the simulation is deterministic', { timeout: 180000 }, () => {
  const a = runScenario({ data: data(), squeeze: 4, secs: 60 }).series;
  const b = runScenario({ data: data(), squeeze: 4, secs: 60 }).series;
  assert.equal(a.length, b.length);
  for (let i = 0; i < a.length; i += 7) assert.equal(a[i].q, b[i].q);
});

test('runtime rasters decode to exactly the source data', async () => {
  const manifest = JSON.parse(readFile('public/data/yosemite/manifest.json').toString('utf8'));
  const d = data();
  const files = { 'height.shc': d.height, 'far.shc': d.far, 'acc.shc': d.acc, 'd8.shc': d.d8 };
  for (const [name, arr] of Object.entries(files)) {
    const bytes = new Uint8Array(readFile('public/data/yosemite/' + name));
    const out = decodeGridPayload(new Uint8Array(zlib.gunzipSync(bytes)));
    assert.equal(out.data.length, arr.length, name);
    assert.equal(sha256(new Uint8Array(out.data.buffer, out.data.byteOffset, out.data.byteLength)), manifest.files[name].sha256, name);
  }
  const total = Object.values(manifest.files).reduce((s, f) => s + f.bytes, 0);
  assert.ok(total < 8e6, 'runtime data is ' + total + ' bytes');
  void root;
  void DT;
});
