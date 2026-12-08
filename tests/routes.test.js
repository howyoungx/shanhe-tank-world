// Flight routes: safe above ground and trees, limited slopes, inside the tank.

import test from 'node:test';
import assert from 'node:assert/strict';
import { data, root } from './helpers.js';
import { Terrain } from '../src/world/terrain.js';
import { ROUTES, buildRoute, routeAt, TREE_ALLOWANCE } from '../src/view/routes.js';
import { buildMaterialMap } from '../src/render/terrain/maps.js';
import { X0, X1, Z0, Z1, H_STEP } from '../src/core/config.js';
import * as THREE from 'three';

const d = data();
const terrain = new Terrain(d.height, d.far);
const mm = buildMaterialMap(d.height, d.acc, d.meta.waterfalls.list.filter((w) => w.path));
const forestAt = (x, z) => {
  const i = Math.max(0, Math.min(mm.width - 1, Math.round((x - X0) / (H_STEP * 2))));
  const j = Math.max(0, Math.min(mm.height - 1, Math.round((z - Z0) / (H_STEP * 2))));
  return mm.data[(j * mm.width + i) * 4] / 255;
};
const routes = ROUTES.map((def) => buildRoute(def, terrain, forestAt));

test('there are five routes', () => {
  assert.equal(routes.length, 5);
  assert.deepEqual(routes.map((r) => r.id), ['falls', 'mirror', 'glacier', 'corridor', 'elcap']);
});

for (const r of routes) {
  test('route ' + r.id + ' stays clear of the ground and the trees', () => {
    assert.ok(r.len > 2500 && r.len < 12000, 'length ' + r.len);
    for (let i = 0; i < r.n; i++) {
      assert.ok(r.x[i] > X0 + 50 && r.x[i] < X1 - 50 && r.z[i] > Z0 + 50 && r.z[i] < Z1 - 50, 'inside the tank');
      const ground = terrain.heightAt(r.x[i], r.z[i]);
      assert.ok(r.y[i] - ground >= 18, 'clearance ' + (r.y[i] - ground) + ' at sample ' + i);
      const top = terrain.extremeInDisc(r.x[i], r.z[i], 20, true, 10);
      assert.ok(r.y[i] - top >= 18, 'clearance over nearby ground');
      if (forestAt(r.x[i], r.z[i]) > 0.5) assert.ok(r.y[i] - ground >= TREE_ALLOWANCE, 'above the tree tops');
    }
    assert.ok(r.maxSlope <= 1.02, 'slope limit exceeded by ' + (r.maxSlope - 1));
    assert.ok(r.minClear >= 18);
  });
}

test('the waterfall route passes the brink and the foot of Yosemite Falls', () => {
  const r = routes[0];
  const p = new THREE.Vector3();
  let minBrink = Infinity;
  let minFoot = Infinity;
  for (let s = 0; s < r.len; s += 20) {
    routeAt(r, s, p);
    minBrink = Math.min(minBrink, Math.hypot(p.x + 594, p.z + 1782));
    minFoot = Math.min(minFoot, Math.hypot(p.x + 558, p.z + 1014));
  }
  assert.ok(minBrink < 60, 'brink ' + minBrink);
  assert.ok(minFoot < 60, 'foot ' + minFoot);
});

test('routeAt interpolates along the route', () => {
  const r = routes[3];
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  routeAt(r, 0, a);
  routeAt(r, r.len * 0.5, b);
  assert.ok(Math.hypot(a.x - r.x[0], a.z - r.z[0]) < 1e-6);
  assert.ok(b.distanceTo(a) > 300);
  void root;
});
