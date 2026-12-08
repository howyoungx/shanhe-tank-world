// Gesture rules of the exhibit view.

import test from 'node:test';
import assert from 'node:assert/strict';
import { Gestures } from '../src/god/gestures.js';
import { squeezeLevel } from '../src/weather/weather.js';

function rig() {
  const log = [];
  const names = ['orbit', 'camera2', 'grab', 'drag', 'release', 'squeeze', 'shake', 'engage', 'holding', 'holdEnd', 'stroke', 'strokeEnd', 'paint', 'paintEnd', 'strike', 'bead', 'ring', 'ringEnd', 'slide', 'slideEnd', 'doubleTap'];
  const h = {};
  for (const n of names) h[n] = (...a) => log.push([n, ...a]);
  const g = new Gestures(h);
  g.setViewport(1000, 800);
  return { g, log, has: (n) => log.some((e) => e[0] === n), count: (n) => log.filter((e) => e[0] === n).length };
}

const GROUND = { kind: 'ground', x: 0, y: 1300, z: 0 };
const CLOUD = { kind: 'cloud', cloud: { id: 1 } };

test('dragging empty ground orbits the camera and starts no tool', () => {
  const { g, log, has } = rig();
  g.down(1, 400, 400, 0, GROUND, 0);
  g.move(1, 430, 400, 0.05);
  g.move(1, 480, 410, 0.1);
  g.update(1);
  g.up(1, 480, 410, 0.2);
  assert.ok(has('orbit'));
  assert.ok(!has('engage') && !has('stroke') && !has('holding'));
  assert.equal(log.filter((e) => e[0] === 'orbit').length, 2);
});

test('holding the ground for 0.3 s engages a tool; dragging after that is a gust stroke', () => {
  const { g, has } = rig();
  g.down(1, 400, 400, 0, GROUND, 0);
  g.update(0.2);
  assert.ok(!has('engage'));
  g.update(0.31);
  assert.ok(has('engage'));
  g.update(0.9);
  assert.ok(has('holding'));
  g.move(1, 440, 420, 1.0);
  g.move(1, 500, 440, 1.1);
  assert.ok(has('stroke'));
  assert.ok(!has('orbit'), 'the camera must not turn once the tool has engaged');
  g.up(1, 500, 440, 1.2);
  assert.ok(has('strokeEnd'));
});

test('a cloud is grabbed at once; holding it still squeezes with the specified curve', () => {
  const { g, log, has } = rig();
  g.down(1, 500, 300, 0, CLOUD, 0);
  assert.ok(has('grab'));
  g.update(0.2);
  assert.ok(!log.some((e) => e[0] === 'squeeze' && e[2] > 0), 'no squeeze before 0.25 s');
  g.update(0.26);
  g.update(1.0);
  const at1 = log.filter((e) => e[0] === 'squeeze').pop()[2];
  assert.ok(Math.abs(at1 - 0.5) < 0.03, 'about 50 % after 1 s, got ' + at1);
  g.update(3.0);
  const at3 = log.filter((e) => e[0] === 'squeeze').pop()[2];
  assert.ok(Math.abs(at3 - 0.87) < 0.03, 'about 85 % after 3 s, got ' + at3);
  g.update(5.0);
  const at5 = log.filter((e) => e[0] === 'squeeze').pop()[2];
  assert.ok(at5 > 0.93 && at5 < 0.99, 'about 95 % after 5 s, got ' + at5);
  g.up(1, 500, 300, 6);
  assert.equal(log.filter((e) => e[0] === 'squeeze').pop()[2], 0);
  assert.ok(has('release'));
});

test('shaking a cloud six times in two seconds charges lightning', () => {
  const { g, has } = rig();
  g.down(1, 500, 300, 0, CLOUD, 0);
  let x = 500;
  let t = 0;
  for (let i = 0; i < 14; i++) {
    x += i % 2 === 0 ? 40 : -40;
    t += 0.08;
    g.move(1, x, 300, t);
  }
  assert.ok(has('shake'));
});

test('a second finger cancels the tool and takes over the camera', () => {
  const { g, log, has } = rig();
  g.down(1, 500, 300, 0, CLOUD, 0);
  g.update(1);
  assert.ok(log.some((e) => e[0] === 'squeeze' && e[2] > 0));
  g.down(2, 600, 400, 1.1, GROUND, 0);
  assert.equal(log.filter((e) => e[0] === 'release').length, 1);
  assert.equal(log.filter((e) => e[0] === 'squeeze').pop()[2], 0);
  g.move(2, 640, 420, 1.2);
  assert.ok(has('camera2'));
  g.up(2, 640, 420, 1.3);
  g.up(1, 500, 300, 1.4);
  assert.ok(!has('orbit'));
});

test('a press within 20 px of a screen edge is ignored', () => {
  const { g, log } = rig();
  g.down(1, 8, 400, 0, GROUND, 0);
  g.move(1, 200, 400, 0.1);
  g.up(1, 200, 400, 0.2);
  assert.equal(log.length, 0);
});

test('a double tap is reported once', () => {
  const { g, count } = rig();
  g.down(1, 400, 400, 0, GROUND, 0);
  g.up(1, 400, 400, 0.05);
  g.down(1, 402, 401, 0.2, GROUND, 0);
  g.up(1, 402, 401, 0.25);
  assert.equal(count('doubleTap'), 1);
});

test('the sun and season tools slide; the season commits on release', () => {
  const { g, log } = rig();
  g.setTool('season');
  g.down(1, 400, 400, 0, GROUND, 0);
  g.move(1, 460, 400, 0.1);
  g.up(1, 460, 400, 0.2);
  assert.deepEqual(log.map((e) => e[0]), ['slide', 'slideEnd']);
  assert.equal(log[1][1], 'season');
  g.setTool('sun');
  g.down(1, 400, 400, 0, GROUND, 0);
  g.move(1, 300, 400, 0.1);
  assert.equal(log[2][0], 'slide');
  assert.equal(log[2][2], 'sun');
});

test('the fog tool paints on the ground; the bolt tool strikes on a tap', () => {
  const { g, has } = rig();
  g.setTool('fog');
  g.down(1, 400, 400, 0, GROUND, 0);
  g.move(1, 430, 410, 0.1);
  g.up(1, 430, 410, 0.2);
  assert.ok(has('paint') && has('paintEnd'));
  g.setTool('bolt');
  g.down(1, 400, 400, 0, GROUND, 0);
  g.up(1, 400, 400, 0.1);
  assert.ok(has('strike'));
});

test('the squeeze curve matches the brief', () => {
  assert.ok(Math.abs(squeezeLevel(1) - 0.5) < 0.01);
  assert.ok(Math.abs(squeezeLevel(3) - 0.87) < 0.03);
  assert.ok(Math.abs(squeezeLevel(5) - 0.97) < 0.03);
  assert.equal(squeezeLevel(0.2), 0);
});
