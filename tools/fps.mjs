// Frame-rate probe: real-time requestAnimationFrame, no fixed step.
//   node tools/fps.mjs                      low / medium / high, exhibit view and inside the tank
//   node tools/fps.mjs --throttle=4         same, with the main thread slowed 4x (a mid-range phone proxy)
//   node tools/fps.mjs --size=390x844 --mobile   phone-sized touch viewport
//   node tools/fps.mjs --dist               serve the built dist/ instead of the dev server
//   node tools/fps.mjs --swiftshader        render on the CPU (no GPU at all): a pessimistic floor, not a phone
// Numbers come from this machine's GPU and CPU; they say nothing about a phone's GPU.

import fs from 'node:fs';
import path from 'node:path';
import { createServer, preview } from 'vite';
import puppeteer from 'puppeteer-core';

const root = path.resolve(import.meta.dirname, '..');
const args = process.argv.slice(2);
const opt = Object.fromEntries(
  args
    .filter((a) => a.startsWith('--'))
    .map((a) => {
      const i = a.indexOf('=');
      return i < 0 ? [a.slice(2), '1'] : [a.slice(2, i), a.slice(i + 1)];
    }),
);
const filters = args.filter((a) => !a.startsWith('--'));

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

const [vw, vh] = (opt.size || '1600x900').split('x').map(Number);
const throttle = Number(opt.throttle || 1);
const scenarios = [];
for (const q of ['low', 'medium', 'high']) {
  const base = `?nointro&lang=zh&q=${q}&t=14&season=288`;
  scenarios.push({ name: q + ' exhibit', query: base, settle: 6000 });
  scenarios.push({
    name: q + ' exhibit + rain', query: base, settle: 3500,
    run: async (page) => { await page.evaluate(async () => { await window.__game.god.squeeze(0, 6); }); },
  });
  scenarios.push({
    name: q + ' in the tank', query: base, settle: 6000,
    run: async (page) => { await page.evaluate(async () => { await window.__game.enterMicro('falls', { instant: true }); }); },
  });
}

const port = Number(opt.port || 5195);
const server = opt.dist
  ? await preview({ root, logLevel: 'error', preview: { host: '127.0.0.1', port, strictPort: false } })
  : await createServer({ root, logLevel: 'error', server: { host: '127.0.0.1', port, strictPort: false } });
if (!opt.dist) await server.listen();
const base = server.resolvedUrls.local[0];
const browser = await puppeteer.launch({
  executablePath: findChrome(),
  headless: true,
  args: ['--no-sandbox', '--hide-scrollbars', '--mute-audio', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', ...(opt.swiftshader ? ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] : ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'])],
});
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const rows = [];
try {
  for (const s of scenarios) {
    if (filters.length && !filters.some((f) => s.name.includes(f))) continue;
    const page = await browser.newPage();
    const errors = [];
    // Puppeteer reports console.warn as 'warn'; 'warning' never matches, so both are listed.
    page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warn' || m.type() === 'warning') errors.push(m.type() + ': ' + m.text()); });
    page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
    await page.setViewport({ width: vw, height: vh, deviceScaleFactor: opt.mobile ? 2 : 1, isMobile: !!opt.mobile, hasTouch: !!opt.mobile });
    if (throttle > 1) {
      const cdp = await page.createCDPSession();
      await cdp.send('Emulation.setCPUThrottlingRate', { rate: throttle });
    }
    const t0 = Date.now();
    await page.goto(base + s.query, { waitUntil: 'load' });
    await page.waitForFunction('window.__game && window.__game.ready === true', { timeout: 120000, polling: 100 });
    const readyMs = Date.now() - t0;
    if (s.run) await s.run(page);
    await sleep(s.settle);
    const st = await page.evaluate(() => Object.assign({}, window.__game.stats));
    rows.push({ name: s.name, readyMs, fps: +st.fps.toFixed(1), frameMs: +st.frameMs.toFixed(2), drawCalls: st.drawCalls, triangles: st.triangles, renderScale: st.renderScale, quality: st.quality, errors: errors.length });
    if (errors.length) console.log('   errors/warnings:', errors.slice(0, 3));
    await page.close();
  }
} finally {
  await browser.close();
  await server.close();
}
console.log(`viewport ${vw}x${vh}${opt.mobile ? ' touch' : ''}, CPU throttle x${throttle}${opt.swiftshader ? ', software rendering (no GPU)' : ''}${opt.dist ? ', dist' : ''}`);
console.log('scenario\tready(ms)\tfps\tframeMs\tdrawCalls\ttriangles\trenderScale');
for (const r of rows) console.log([r.name, r.readyMs, r.fps, r.frameMs, r.drawCalls, r.triangles, r.renderScale].join('\t'));
console.log(JSON.stringify(rows));
