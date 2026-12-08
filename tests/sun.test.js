// Sun, moon and calendar.

import test from 'node:test';
import assert from 'node:assert/strict';
import { sunDirection, moonDirection, declination, solarTerm, SOLAR_TERMS, dayToDate, dateToDay } from '../src/world/sun.js';
import { LATITUDE_DEG } from '../src/core/config.js';

const deg = (r) => (r * 180) / Math.PI;

test('the sun stands in the south at noon, at 90 - latitude - declination', () => {
  const oct = sunDirection(288, 12);
  assert.ok(Math.abs(oct[0]) < 1e-9);
  assert.ok(oct[2] > 0, 'south is +z');
  const alt = 90 - LATITUDE_DEG + declination(288);
  assert.ok(Math.abs(deg(Math.asin(oct[1])) - alt) < 0.01, 'altitude ' + deg(Math.asin(oct[1])) + ' vs ' + alt);
});

test('at 14:00 in mid-October the sun is in the south-west, about 35 degrees up', () => {
  const s = sunDirection(288, 14);
  assert.ok(s[0] < 0 && s[2] > 0 && s[1] > 0);
  const alt = deg(Math.asin(s[1]));
  assert.ok(alt > 33 && alt < 37, 'altitude ' + alt);
  const az = deg(Math.atan2(-s[0], s[2]));
  assert.ok(az > 25 && az < 50, 'west of south by ' + az);
});

test('the sun rises in the east and is below the horizon at midnight', () => {
  const dawn = sunDirection(288, 6.6);
  assert.ok(dawn[0] > 0.9, 'east is +x');
  assert.ok(Math.abs(dawn[1]) < 0.06);
  assert.ok(sunDirection(288, 0)[1] < -0.5);
  assert.ok(sunDirection(172, 12)[1] > Math.sin((75 * Math.PI) / 180), 'summer solstice noon');
  assert.ok(sunDirection(356, 12)[1] < Math.sin((30 * Math.PI) / 180), 'winter solstice noon');
});

test('vectors are unit length for every hour and season', () => {
  for (const doy of [1, 80, 172, 266, 356]) {
    for (let h = 0; h < 24; h += 0.5) {
      const s = sunDirection(doy, h);
      assert.ok(Math.abs(Math.hypot(s[0], s[1], s[2]) - 1) < 1e-9);
    }
  }
});

test('the moon is up at night and down at noon', () => {
  assert.ok(moonDirection(288, 0)[1] > 0.3);
  assert.ok(moonDirection(288, 12)[1] < 0);
});

test('calendar: 15 October is Cold Dew', () => {
  assert.equal(solarTerm(288), 18);
  assert.equal(SOLAR_TERMS[18][1], '寒露');
  assert.deepEqual(dayToDate(288), { month: 9, day: 15 });
  assert.equal(dateToDay(9, 15), 288);
  assert.equal(solarTerm(15), 0);
  assert.equal(solarTerm(356), 23);
});
