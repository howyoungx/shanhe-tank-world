// The 60-second proof, measured through the page's own debug hooks: hold the
// hero cloud for N seconds of real time (god.squeeze in one-second slices that
// share one hold clock), then step the world with advance() and log the
// Yosemite Falls probe. SELF-REVIEW.md quotes this curve.
//   node tools/proof.mjs        8 s squeeze (the acceptance case)
//   node tools/proof.mjs 3      3 s squeeze (brightens, does not revive)
//   node tools/proof.mjs 0      no squeeze (baseflow)

import fs from 'node:fs';
import path from 'node:path';
import { createServer } from 'vite';
import puppeteer from 'puppeteer-core';

const root = path.resolve(import.meta.dirname, '..');
const secs = Number(process.argv[2] ?? 8);

function findChrome() {
  const env = process.env.CHROME_PATH || process.env.PUPPETEER_EXECUTABLE_PATH;
  if (env && fs.existsSync(env)) return env;
  const list = [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
  ];
  for (const p of list) if (fs.existsSync(p)) return p;
  throw new Error('No Chrome found. Set CHROME_PATH.');
}

const server = await createServer({ root, logLevel: 'error', server: { host: '127.0.0.1', port: 5197, strictPort: false } });
await server.listen();
const base = server.resolvedUrls.local[0];
const browser = await puppeteer.launch({ executablePath: findChrome(), headless: true, args: ['--no-sandbox', '--mute-audio', '--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
let code = 0;
try {
  const page = await browser.newPage();
  const errors = [];
  page.on('console', (m) => {
    // Puppeteer reports console.warn as 'warn'; 'warning' never matches, so both are listed.
    if (m.type() === 'error' || m.type() === 'warn' || m.type() === 'warning') errors.push(m.type() + ': ' + m.text());
  });
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  await page.setViewport({ width: 1280, height: 720, deviceScaleFactor: 1 });
  await page.goto(base + '?nointro&step=33&lang=zh&q=low&t=14&season=288', { waitUntil: 'load' });
  await page.waitForFunction('window.__game && window.__game.ready === true', { timeout: 90000, polling: 250 });
  const rows = await page.evaluate(async (hold) => {
    const g = window.__game;
    g._game.paused = true;
    const out = [];
    const hero = () => {
      const c = g._game.weather.clouds.find((x) => x.hero);
      return { x: Math.round(c.x), z: Math.round(c.z), r: Math.round(c.r), foot: Math.round(c.foot), water: +(c.water / c.cap).toFixed(3), scale: g._game.timeScale };
    };
    out.push(['hero', JSON.stringify(hero())]);
    const push = (t) => {
      const p = g.probes['yosemite-falls'] || {};
      out.push([t, +(p.q || 0).toFixed(3), +(p.godShare || 0).toFixed(3)]);
    };
    await g.advance(1);
    push(0);
    const whole = Math.floor(hold);
    for (let i = 0; i < whole; i++) {
      await g.god.squeeze(0, 1, i);
      push(i + 1);
    }
    if (hold > whole) {
      await g.god.squeeze(0, hold - whole, whole);
      push(hold);
    }
    for (let t = hold + 2; t <= 60; t += 2) {
      await g.advance(2 * 60);
      push(t);
    }
    for (let t = 70; t <= 240; t += 10) {
      await g.advance(10 * 60);
      push(t);
    }
    const tot = await g._game.sim.totals();
    out.push(['hero', JSON.stringify(hero())]);
    out.push(['totals', JSON.stringify(tot)]);
    return out;
  }, secs);
  console.log('t(s)\tq(m3/s)\tgodShare');
  const nums = rows.filter((r) => typeof r[0] === 'number');
  for (const r of nums) console.log(r.join('\t'));
  for (const r of rows) if (typeof r[0] !== 'number') console.log(r.join(' '));
  const baseQ = nums[0][1];
  const rise = nums.find((r) => r[1] >= 0.5);
  const peak = nums.reduce((a, b) => (b[1] > a[1] ? b : a));
  const below = peak[1] >= 1 ? nums.find((r) => r[0] > peak[0] && r[1] < 1) : null;
  console.log(JSON.stringify({ squeeze: secs, base: baseQ, tRise: rise ? rise[0] : null, tPeak: peak[0], peak: peak[1], godPeak: peak[2], tBelow1: below ? below[0] : null }));
  if (errors.length) {
    console.log('console errors and warnings:', errors.slice(0, 5));
    code = 1;
  }
} finally {
  await browser.close();
  await server.close();
}
process.exitCode = code;
