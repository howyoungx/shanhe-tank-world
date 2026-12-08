// Headless-Chrome screenshot harness.
//   npm run shot                 every acceptance shot into shots/
//   npm run shot -- 03 09        only shots whose name contains one of the filters
//   npm run shot -- --list       print the shot names
// Needs a Chrome / Edge / Chromium binary; set CHROME_PATH to override.

import fs from 'node:fs';
import path from 'node:path';
import { createServer, preview } from 'vite';
import puppeteer from 'puppeteer-core';

const root = path.resolve(import.meta.dirname, '..');
const outDir = path.join(root, 'shots');
const args = process.argv.slice(2);
const filters = args.filter((a) => !a.startsWith('--'));
const opt = Object.fromEntries(
  args
    .filter((a) => a.startsWith('--'))
    .map((a) => {
      const i = a.indexOf('=');
      return i < 0 ? [a.slice(2), '1'] : [a.slice(2, i), a.slice(i + 1)];
    }),
);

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
    '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium',
    '/usr/bin/chromium-browser', '/usr/bin/microsoft-edge',
  ];
  for (const p of list) if (fs.existsSync(p)) return p;
  throw new Error('No Chrome found. Set CHROME_PATH.');
}

const Q = (extra) => '?nointro&step=33&lang=zh&' + extra;
const DESK = { w: 1600, h: 900, dpr: 1 };

/* Each shot: page size, query string, optional async setup, frames to settle. */
export const SHOTS = [
  { name: '01-overview-october', ...DESK, query: Q('q=high&t=14&season=288'), frames: 6 },
  {
    name: '04-micro-lower-falls', ...DESK, query: Q('q=high&t=14&season=288'), frames: 176,
    run: async (page) => {
      await page.evaluate(async () => {
        await window.__game.god.squeeze(0, 8);
        await window.__game.advance(30 * 60);
        window.__game._game.micro.freeze = true;
        await window.__game.enterMicro('falls', { near: [-558, -1014], at: [-585, -880], clear: 24, glide: 60, instant: true, face: [-594, 1570, -1730], hold: 30 });
      });
    },
  },
  {
    name: '05-micro-el-cap-meadow', ...DESK, query: Q('q=high&t=14&season=288'), frames: 12,
    run: async (page) => {
      await page.evaluate(async () => {
        await window.__game.enterMicro('corridor', { near: [-3300, 1870], instant: true });
      });
    },
  },
  {
    name: '06-micro-glacier-dusk', ...DESK, query: Q('q=high&t=17.1&season=288'), frames: 12,
    run: async (page) => {
      await page.evaluate(async () => {
        await window.__game.enterMicro('glacier', { near: [1476, 1236], instant: true });
      });
    },
  },
  { name: '07-january', ...DESK, query: Q('q=high&t=14&season=15'), frames: 8 },
  { name: '08-night', ...DESK, query: Q('q=high&t=23&season=288'), frames: 8 },
  { name: '09-mobile-portrait', w: 390, h: 844, dpr: 2, mobile: true, query: Q('q=medium&t=14&season=288&lang=zh'), frames: 8 },
  { name: '10-mobile-landscape', w: 844, h: 390, dpr: 2, mobile: true, query: Q('q=medium&t=14&season=288&lang=zh'), frames: 8 },
  {
    name: '03-falls-peak', ...DESK, query: Q('q=high&t=14&season=288'), frames: 40,
    run: async (page) => {
      await page.evaluate(async () => {
        await window.__game.god.squeeze(0, 8);
        await window.__game.advance(38 * 60);
        window.__game.setView('falls');
        const foot = window.__game._game.world.meta.waterfalls.list.find((w) => w.id === 'yosemite-falls').foot;
        window.__game._game.hud.showEnter({ x: foot.x, y: foot.y + 30, z: foot.z });
      });
    },
  },
  {
    name: '02-squeeze-rain', ...DESK, query: Q('q=high&t=14&season=288'), frames: 14,
    run: async (page) => {
      await page.evaluate(async () => {
        await window.__game.god.squeeze(0, 6.2);
        window.__game.god.hold(0, 0.95);
        window.__game.macro({ target: [-1750, 2300, -2850], az: 0.5, el: 0.12, dist: 0.55, snap: true });
      });
    },
  },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  if (opt.list) {
    for (const s of SHOTS) console.log(s.name);
    return;
  }
  fs.mkdirSync(outDir, { recursive: true });
  /* --dist serves the built dist/ instead of the dev server. */
  const port = Number(opt.port || 5199);
  const server = opt.dist
    ? await preview({ root, logLevel: 'error', preview: { host: '127.0.0.1', port, strictPort: false } })
    : await createServer({ root, logLevel: 'error', server: { host: '127.0.0.1', port, strictPort: false } });
  if (!opt.dist) await server.listen();
  const base = server.resolvedUrls.local[0];
  const exe = findChrome();
  const gpuArgs = opt.swiftshader
    ? ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']
    : ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'];
  let failed = 0;
  let errors = 0;
  let warnings = 0;
  const list = SHOTS.filter((s) => !filters.length || filters.some((f) => s.name.includes(f)));
  for (const s of list) {
    // One browser per shot: the GPU process keeps compiled programs, and a program's warnings
    // are only reported the first time it is linked.
    const browser = await puppeteer.launch({
      executablePath: exe,
      headless: true,
      args: ['--no-sandbox', '--hide-scrollbars', '--mute-audio', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', ...gpuArgs],
    });
    try {
      const page = await browser.newPage();
      const logs = [];
      const external = [];
      const origin = new URL(base).origin;
      page.on('console', (m) => {
        // Puppeteer reports console.warn as 'warn'; 'warning' never matches, so both are listed.
        if (m.type() === 'error' || m.type() === 'warn' || m.type() === 'warning') logs.push(m.type() + ': ' + m.text());
      });
      page.on('pageerror', (e) => logs.push('pageerror: ' + e.message));
      page.on('requestfailed', (r) => logs.push('requestfailed: ' + r.url()));
      page.on('request', (r) => {
        const u = r.url();
        if (!u.startsWith(origin) && !u.startsWith('data:') && !u.startsWith('blob:')) external.push(u);
      });
      await page.setViewport({ width: s.w, height: s.h, deviceScaleFactor: s.dpr || 1, isMobile: !!s.mobile, hasTouch: !!s.mobile });
      const t0 = Date.now();
      try {
        await page.goto(base + s.query, { waitUntil: 'load' });
        await page.waitForFunction('window.__game && window.__game.ready === true', { timeout: 90000, polling: 250 });
        const readyMs = Date.now() - t0;
        /* Shots must not depend on which shots ran before them in this browser. */
        await page.evaluate(() => { window.__game._game.story.seen = {}; });
        if (s.run) await s.run(page);
        await page.evaluate((n) => window.__game.waitFrames(n), s.frames || 4);
        // Let the simulation worker catch up, so the picture does not depend on how busy the machine was.
        await page.evaluate(async () => { await window.__game._game.sim.totals(); await window.__game.waitFrames(2); });
        if (opt.eval) {
          console.log('eval:', await page.evaluate(opt.eval));
          await page.evaluate((n) => window.__game.waitFrames(n), 4);
        }
        await page.screenshot({ path: path.join(outDir, s.name + '.png') });
        const stats = await page.evaluate(() => JSON.stringify(window.__game.stats));
        const err = await page.evaluate(() => window.__game.error || '');
        console.log(s.name, 'ready', readyMs + 'ms', stats, err ? 'ERROR ' + err : '');
      } catch (e) {
        failed++;
        console.log(s.name, 'FAILED', e.message);
        try {
          await page.screenshot({ path: path.join(outDir, s.name + '.failed.png') });
        } catch (e2) {
          /* ignore */
        }
      }
      for (const l of logs.slice(0, 12)) console.log('   ', l);
      for (const l of logs) {
        if (l.startsWith('error') || l.startsWith('pageerror') || l.startsWith('requestfailed')) errors++;
        else warnings++;
      }
      if (external.length) console.log('    EXTERNAL REQUESTS', external.slice(0, 5));
      await page.close();
    } finally {
      await browser.close();
    }
    await sleep(150);
  }
  await server.close();
  console.log(list.length + ' shots: ' + errors + ' errors, ' + warnings + ' warnings' + (failed ? ', ' + failed + ' failed' : ''));
  if (failed || errors || warnings) process.exitCode = 1;
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
