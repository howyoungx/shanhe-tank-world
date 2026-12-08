// Weather: clouds, wind, squeezing.

import test from 'node:test';
import assert from 'node:assert/strict';
import { data } from './helpers.js';
import { Terrain } from '../src/world/terrain.js';
import { Weather, squeezeLevel, MAX_CLOUDS } from '../src/weather/weather.js';
import { Z0 } from '../src/core/config.js';
import { footAreaEff, footWeight } from '../src/sim/footprint.js';

const terrain = new Terrain(data().height, null);

test('the hero cloud opens over the Upper Yosemite Fall catchment', () => {
  const w = new Weather({ terrain, seed: 7 });
  const hero = w.clouds.find((c) => c.hero);
  assert.ok(hero);
  /* Catchment centroid inside the tank: about (-1683, -2672). */
  assert.ok(Math.hypot(hero.x + 1683, hero.z + 2672) < 500, 'hero at ' + hero.x + ',' + hero.z);
  assert.ok(hero.water === hero.cap);
  assert.ok(hero.base > 2400 && hero.base < 3200);
});

test('a squeeze rains, uses up the cloud, and a wrung-out cloud rains no more', () => {
  const w = new Weather({ terrain, seed: 7 });
  const hero = w.clouds.find((c) => c.hero);
  let rained = 0;
  for (let i = 0; i < 480; i++) {
    w.setSqueeze(hero, squeezeLevel(i / 60));
    w.step(2, 60);
    rained += w.rainStamps().reduce((s, st) => s + st.rate * st.god, 0);
  }
  w.setSqueeze(hero, 0);
  assert.ok(rained > 0);
  assert.ok(hero.water < hero.cap * 0.7, 'water ' + hero.water / hero.cap);
  for (let i = 0; i < 3000; i++) {
    w.setSqueeze(hero, 1);
    w.step(2, 60);
  }
  assert.ok(hero.water < hero.cap * 1e-3, 'water left ' + hero.water / hero.cap);
  assert.equal(w.rainStamps().length, 0);
  assert.ok(w.events.some((e) => e.type === 'dry'));
  w.setSqueeze(hero, 0);
  for (let i = 0; i < 6000; i++) w.step(2, 60);
  assert.ok(hero.water > hero.cap * 0.9, 'refilled after about 3 minutes at x60');
});

test('no rain reaches the ground until the shaft has fallen', () => {
  const w = new Weather({ terrain, seed: 7 });
  const hero = w.clouds.find((c) => c.hero);
  w.setSqueeze(hero, 1);
  w.step(2, 60);
  assert.ok(hero.fall < 0.05);
  assert.ok(w.totalRainRate() < 0.5, 'nothing measurable has landed yet: ' + w.totalRainRate());
  for (let i = 0; i < 80; i++) w.step(2, 60);
  assert.ok(hero.fall > 0.99);
  assert.equal(w.rainStamps().length, 1);
});

test('clouds drift on the wind and never exceed the tank', () => {
  const w = new Weather({ terrain, seed: 7 });
  const x0 = w.clouds.map((c) => c.x);
  for (let i = 0; i < 3000; i++) w.step(2, 60);
  assert.ok(w.clouds.length <= MAX_CLOUDS);
  assert.ok(w.clouds.every((c) => Math.abs(c.x) < 6144 && Math.abs(c.z) < 3840));
  assert.ok(w.clouds.some((c, i) => Math.abs(c.x - x0[i]) > 300));
});

test('a cloud the player drags stops at the tank wall instead of fading out', () => {
  const w = new Weather({ terrain, seed: 7 });
  const hero = w.clouds.find((c) => c.hero);
  hero.held = true;
  for (let i = 0; i < 600; i++) {
    w.moveTo(hero, -1750, Z0 - 5000, 0, -400);
    w.step(2, 60);
  }
  assert.equal(hero.dying, false);
  assert.ok(hero.z >= Z0 + hero.r * 0.55 - 1e-3, 'z ' + hero.z);
  assert.ok(w.clouds.includes(hero));
  hero.held = false;
  for (let i = 0; i < 360; i++) w.step(2, 60);
  assert.equal(hero.dying, false, 'still alive 12 s after the throw');
  assert.ok(w.clouds.includes(hero));
});

test('a gust pushes clouds and fades', () => {
  const w = new Weather({ terrain, seed: 7 });
  const hero = w.clouds.find((c) => c.hero);
  const x0 = hero.x;
  w.addGust(hero.x - 2000, hero.z, hero.x + 2000, hero.z, 60);
  for (let i = 0; i < 300; i++) w.step(2, 60);
  assert.ok(hero.x - x0 > 500, 'moved ' + (hero.x - x0));
  for (let i = 0; i < 600; i++) w.step(2, 60);
  assert.equal(w.gusts.length, 0);
});

test('the rain footprint integral matches a numeric integral', () => {
  const r = 1000;
  let s = 0;
  const n = 2000;
  for (let i = 0; i < n; i++) {
    const d = (i + 0.5) / n;
    s += footWeight(d * d) * 2 * Math.PI * d * r * r * (1 / n);
  }
  assert.ok(Math.abs(s - footAreaEff(r)) / s < 1e-3, s + ' vs ' + footAreaEff(r));
});
