// Calibration harness for the 60-second proof. Runs the real weather + kernel
// chain headlessly at x60 and prints the hydrograph at the Upper Yosemite Fall
// brink. Usage: node tools/calibrate.mjs [squeeze=8] [secs=300] [key=value ...]

import { loadRawData } from './lib/raw-data.js';
import { Kernel, DT, inflowFactor, DEFAULT_PARAMS } from '../src/sim/kernel.js';
import { Terrain } from '../src/world/terrain.js';
import { Weather, squeezeLevel, WEATHER_DEFAULTS } from '../src/weather/weather.js';
import { airTemp1200 } from '../src/world/climate.js';
import { SIM_W, SIM_N } from '../src/core/config.js';

export function runScenario(opts) {
  const data = opts.data || loadRawData();
  const squeeze = opts.squeeze === undefined ? 8 : opts.squeeze;
  const secs = opts.secs || 300;
  const TS = opts.timeScale || 60;
  const doy = opts.doy || 288;
  const hour = opts.hour === undefined ? 14 : opts.hour;
  const kp = Object.assign({}, DEFAULT_PARAMS, opts.kernel || {});
  const wp = Object.assign({}, WEATHER_DEFAULTS, opts.weather || {});
  const terrain = opts.terrain || new Terrain(data.height);
  const kernel = new Kernel({ d8: data.d8, acc: data.acc, height: data.height, inflows: data.meta.hydrology.inflows, params: kp });
  kernel.setFalls(data.meta.waterfalls.list.filter((w) => w.brink));
  kernel.setSeason(doy, 0);
  const env = { t1200: airTemp1200(doy, hour), qFactor: inflowFactor(doy, kp.qBase), sun: 0.6, windX: 0.8, windZ: 0.2, gusts: [] };
  const weather = new Weather({ terrain, seed: opts.seed || 7, params: wp });
  const hero = weather.clouds.find((c) => c.hero);
  const fall = kernel.falls.find((f) => f.id === 'yosemite-falls');
  const dtReal = DT / TS;
  const steps = Math.round(secs / dtReal);
  const series = [];
  let t = 0;
  for (let s = 0; s < steps; s++) {
    t = s * dtReal;
    if (t < squeeze) weather.setSqueeze(hero, squeezeLevel(t, wp));
    else weather.setSqueeze(hero, 0);
    weather.step(DT, TS);
    kernel.step(weather.rainStamps(), env);
    series.push({ t, q: fall.qRaw, qs: fall.q, god: fall.god, qf: fall.qFootRaw, x: hero.x, z: hero.z, rain: hero.rain, water: hero.water / hero.cap });
  }
  return { series, kernel, weather, hero, fall };
}

export function summarise(series, squeeze) {
  const base = series[0].q;
  let peak = 0;
  let tPeak = 0;
  let godPeak = 0;
  let tRise = -1;
  let tFall = -1;
  for (const r of series) {
    if (r.q > peak) {
      peak = r.q;
      tPeak = r.t;
      godPeak = r.god;
    }
    if (tRise < 0 && r.q >= 0.5) tRise = r.t;
  }
  for (let i = series.length - 1; i >= 0; i--) {
    if (series[i].q >= 1) {
      tFall = series[i].t;
      break;
    }
  }
  return { squeeze, base, tRise, tPeak, peak, godPeak, tBelow1: tFall, tAbove1Last: tFall };
}

if (process.argv[1] && process.argv[1].endsWith('calibrate.mjs')) {
  const args = Object.fromEntries(process.argv.slice(2).map((a) => a.split('=')));
  const squeeze = Number(args.squeeze || 8);
  const secs = Number(args.secs || 300);
  const kernel = {};
  const weather = {};
  for (const k of Object.keys(args)) {
    if (k.startsWith('k.')) kernel[k.slice(2)] = Number(args[k]);
    if (k.startsWith('w.')) weather[k.slice(2)] = Number(args[k]);
  }
  if (args['w.heroX'] !== undefined || args['w.heroZ'] !== undefined) {
    weather.hero = { x: Number(args['w.heroX'] || -1750), z: Number(args['w.heroZ'] || -2850), r: Number(args['w.heroR'] || 1500) };
  }
  const t0 = Date.now();
  const { series, kernel: ker } = runScenario({ squeeze, secs, kernel, weather });
  const ms = Date.now() - t0;
  const every = Number(args.every || 2);
  const dtReal = DT / 60;
  console.log('squeeze', squeeze, 's  kernel', JSON.stringify(kernel), 'weather', JSON.stringify(weather));
  if (!args.brief) console.log('  t(s)   q_raw   q_smooth  god   q_foot  heroX  heroZ  rain(mm/h) water');
  for (let i = 0; i < series.length && !args.brief; i++) {
    const r = series[i];
    if (r.t <= 70 ? Math.abs(r.t / every - Math.round(r.t / every)) < 1e-6 : Math.abs(r.t / 10 - Math.round(r.t / 10)) < 1e-6) {
      console.log(
        r.t.toFixed(1).padStart(7), r.q.toFixed(3).padStart(7), r.qs.toFixed(3).padStart(8), r.god.toFixed(2).padStart(6),
        r.qf.toFixed(3).padStart(8), r.x.toFixed(0).padStart(7), r.z.toFixed(0).padStart(6), (r.rain * 3.6e6).toFixed(0).padStart(6), r.water.toFixed(2).padStart(6),
      );
    }
  }
  if (args.brief) {
    const marks = [10, 15, 20, 25, 30, 35, 40, 45, 50, 60, 70, 80, 100, 120, 150, 180, 210, 240];
    console.log(marks.filter((m) => m < secs).map((m) => m + 's:' + series[Math.round(m / dtReal)].q.toFixed(2)).join('  '));
  }
  console.log(JSON.stringify(summarise(series, squeeze)));
  const tot = ker.totals();
  console.log('ext km2', (ker.extTotalArea / 1e6).toFixed(2), 'rain m3', tot.rain.toFixed(0), 'godRain m3', tot.godRain.toFixed(0), 'inflow m3', tot.inflow.toFixed(0), 'outflow m3', tot.outflow.toFixed(0), 'ms', ms, 'steps', ker.stepCount, 'ms/step', (ms / ker.stepCount).toFixed(3));
  void SIM_W;
  void SIM_N;
}
