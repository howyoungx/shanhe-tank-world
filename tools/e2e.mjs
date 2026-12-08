// End-to-end checks in headless Chrome with real pointer and keyboard input.
//   A  press on the hero cloud, hold 8 s, release, watch the falls respond;
//      dive into the tank and back; debug hooks
//   B  the six god tools, each driven by a real gesture
//   C  hints and narrative lines on a normal (non-skipped) start
//   node tools/e2e.mjs            (needs Chrome; set CHROME_PATH to override)

import fs from 'node:fs';
import path from 'node:path';
import { createServer } from 'vite';
import puppeteer from 'puppeteer-core';

const root = path.resolve(import.meta.dirname, '..');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let failed = 0;
function check(name, ok, detail) {
  if (!ok) failed++;
  console.log((ok ? 'PASS  ' : 'FAIL  ') + name + (detail !== undefined ? '  [' + detail + ']' : ''));
}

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

const server = await createServer({ root, logLevel: 'error', server: { host: '127.0.0.1', port: 5198, strictPort: false } });
await server.listen();
const base = server.resolvedUrls.local[0];
// One browser per page: the GPU process keeps compiled programs, and a program's warnings are
// only reported the first time it is linked.
const launch = () => puppeteer.launch({ executablePath: findChrome(), headless: true, args: ['--no-sandbox', '--mute-audio', '--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
const browser = await launch();
const errors = [];
const watch = (page, tag) => {
  // Puppeteer reports console.warn as 'warn'; 'warning' never matches, so both are listed.
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warn' || m.type() === 'warning') errors.push(tag + ' ' + m.type() + ': ' + m.text()); });
  page.on('pageerror', (e) => errors.push(tag + ' pageerror: ' + e.message));
};

/* ---------- A: squeeze, hydrograph, dive, hooks ---------- */
const page = await browser.newPage();
watch(page, 'A');
await page.setViewport({ width: 1280, height: 720, deviceScaleFactor: 1 });
await page.goto(base + '?nointro&q=low&lang=zh', { waitUntil: 'load' });
await page.waitForFunction('window.__game && window.__game.ready === true', { timeout: 90000 });
await page.evaluate(() => {
  const G = window.__game._game;
  window.__lines = [];
  const hud = G.hud;
  const ol = hud.line.bind(hud);
  hud.line = (key, vars, action) => { window.__lines.push([G.realTime, key]); return ol(key, vars, action); };
});
const probe = () => page.evaluate(() => {
  const p = window.__game.probes['yosemite-falls'] || {};
  return { q: p.q || 0, god: p.godShare || 0, t: window.__game._game.realTime };
});
const t0 = (await probe()).t;
console.log('baseflow', (await probe()).q.toFixed(3));

const pos = await page.evaluate(() => {
  const g = window.__game._game;
  const c = g.weather.clouds.find((x) => x.hero);
  return g.hud._project({ x: c.x, y: c.base + c.thick * 0.4, z: c.z });
});
await page.mouse.move(pos.x, pos.y);
await page.mouse.down();
const held = await page.evaluate(() => window.__game._game.weather.clouds.find((x) => x.hero).held);
check('press on the hero cloud grabs it', held === true);
await sleep(8000);
const level = await page.evaluate(() => window.__game._game.weather.clouds.find((x) => x.hero).squeeze);
await page.mouse.up();
check('8 s hold squeezes to about 1.00', level > 0.98, level.toFixed(3) + ' at t=' + ((await probe()).t - t0).toFixed(1));

let peak = 0;
let tPeak = 0;
let tRise = -1;
let tBelow1 = -1;
let godPeak = 0;
for (let i = 0; i < 125; i++) {
  await sleep(2000);
  const p = await probe();
  const t = p.t - t0;
  if (tRise < 0 && p.q >= 0.5) tRise = t;
  if (p.q > peak) {
    peak = p.q;
    tPeak = t;
    godPeak = p.god;
  }
  if (tBelow1 < 0 && peak >= 1 && t > tPeak && p.q < 1) tBelow1 = t;
  if (i % 3 === 0) console.log(t.toFixed(0).padStart(4) + ' s  q=' + p.q.toFixed(2) + '  god=' + p.god.toFixed(2));
  if (tBelow1 > 0) break;
}
console.log(JSON.stringify({ tRise, tPeak, peak, godPeak, tBelow1 }));
check('falls rise above 0.5 within 20 s of the rain landing', tRise > 0 && tRise < 30, 'tRise ' + tRise.toFixed(1));
check('peak above 3 m3/s between 30 and 45 s', peak >= 3 && tPeak >= 30 && tPeak <= 45, 'peak ' + peak.toFixed(2) + ' at ' + tPeak.toFixed(1));
check('god water share at the peak is at least 0.6', godPeak >= 0.6, godPeak.toFixed(2));
check('falls fall back below 1 m3/s between 150 and 240 s', tBelow1 >= 150 && tBelow1 <= 240, 'below 1 at ' + tBelow1.toFixed(0));
const linesA = await page.evaluate(() => window.__lines);
const gapsA = linesA.slice(1).map((l, i) => l[0] - linesA[i][0]);
const wantLines = ['story.rain', 'story.flow', 'story.woke', 'story.peak'];
check('narrative: rain, flow, woke and peak lines appear once each, never closer than 5 s', wantLines.every((k) => linesA.some((l) => l[1] === k)) && linesA.length === wantLines.length && gapsA.every((g) => g >= 4.95), linesA.map((l) => l[1].slice(6) + '@' + l[0].toFixed(0)).join(' '));

await page.evaluate(() => window.__game.enterMicro('falls'));
await page.waitForFunction('window.__game.view === "micro"', { timeout: 20000 });
const sIn = await page.evaluate(() => window.__game.scale);
check('dive ends at scale 1', sIn === 1, 'scale ' + sIn);
await sleep(1500);
await page.evaluate(() => window.__game.exitMicro());
await page.waitForFunction('window.__game.view === "macro"', { timeout: 20000 });
const sOut = await page.evaluate(() => window.__game.scale);
check('back in the hall at scale 12800', sOut === 12800, 'scale ' + sOut);

const cloudsBefore = await page.evaluate(() => window.__game._game.weather.clouds.length);
await page.evaluate(() => {
  const g = window.__game.god;
  g.bolt(-1500, -2500);
  g.gust(-3000, 500, -2000, 900);
  g.fog(1000, 600);
  g.condense(0, 300);
});
await sleep(1500);
const cloudsAfter = await page.evaluate(() => window.__game._game.weather.clouds.length);
check('debug hooks bolt / gust / fog / condense', cloudsAfter === cloudsBefore + 1, cloudsBefore + ' -> ' + cloudsAfter);

/* ---------- B: the six tools with real gestures ---------- */
await page.evaluate(() => {
  const G = window.__game._game;
  G.macro.setPreset('overview', true);
  window.__ev = {};
  G.on((type) => { window.__ev[type] = (window.__ev[type] || 0) + 1; });
});
await page.evaluate(() => window.__game.waitFrames(4));
const findGround = () => page.evaluate(() => {
  const G = window.__game._game;
  for (let y = 360; y <= 640; y += 20) {
    for (let x = 400; x <= 880; x += 20) {
      const p = G.tools.pick(x, y);
      if (p.kind !== 'ground') continue;
      if (!G.weather.clouds.every((c) => Math.hypot(p.x - c.x, p.z - c.z) > c.r * 1.6)) continue;
      return { x, y, wx: p.x, wz: p.z };
    }
  }
  return null;
});
const findKind = (kind) => page.evaluate((k) => {
  const G = window.__game._game;
  for (let y = 60; y <= 700; y += 12) {
    for (let x = 40; x <= 1240; x += 12) {
      if (G.tools.pick(x, y).kind === k) return { x, y };
    }
  }
  return null;
}, kind);
const state = () => page.evaluate(() => {
  const G = window.__game._game;
  return {
    az: G.macro.az, hour: G.hour, doy: G.doy, preview: G.previewDoy, tool: G.tools.tool,
    clouds: G.weather.clouds.length, gusts: G.weather.gusts.length,
    cond: Array.prototype.reduce.call(G.tank.cond, (a, b) => a + b, 0),
    ev: Object.assign({}, window.__ev),
  };
});
const drag = async (x, y, dx, dy, steps, hold) => {
  await page.mouse.move(x, y);
  await page.mouse.down();
  if (hold) await sleep(hold);
  for (let i = 1; i <= steps; i++) {
    await page.mouse.move(x + (dx * i) / steps, y + (dy * i) / steps);
    await sleep(30);
  }
};

let s0 = await state();
let gp = await findGround();
await drag(gp.x, gp.y, 130, 20, 4);
await page.mouse.up();
let s1 = await state();
check('hand: drag on empty ground orbits and starts no tool', Math.abs(s1.az - s0.az) > 0.01 && s1.gusts === s0.gusts && s1.clouds === s0.clouds, 'az ' + s0.az.toFixed(3) + ' -> ' + s1.az.toFixed(3));

gp = await findGround();
await page.mouse.move(gp.x, gp.y);
await page.mouse.down();
await sleep(3700);
await page.mouse.up();
await sleep(300);
s1 = await state();
const grown = await page.evaluate((p) => { const c = window.__game._game.weather.cloudAt(p.wx, p.wz, 0.2); return c ? Math.round(c.r) : 0; }, gp);
check('hand: hold the ground still condenses a cloud', grown > 0, grown ? 'new cloud r=' + grown + ' m' : 'no cloud at the spot');

gp = await findGround();
await drag(gp.x, gp.y, 170, 30, 8, 450);
await page.mouse.up();
s1 = await state();
check('hand: hold then drag blows a gust', s1.gusts >= 1, s1.gusts + ' gust(s)');

await page.keyboard.press('2');
gp = await findGround();
await page.mouse.click(gp.x, gp.y);
await sleep(200);
s1 = await state();
check('bolt: a tap strikes', s1.tool === 'bolt' && s1.ev.bolt >= 1, 'bolt events ' + (s1.ev.bolt || 0));

await page.keyboard.press('3');
gp = await findGround();
await drag(gp.x, gp.y, 220, 40, 10);
await page.mouse.up();
s1 = await state();
check('fog: painting the ground lays fog', s1.tool === 'fog' && s1.ev.fog >= 1, 'fog stamps ' + (s1.ev.fog || 0));

await page.keyboard.press('4');
const wp = await page.evaluate(() => window.__game._game.hud._project({ x: 0, y: 1500, z: 3840 }));
s0 = await state();
await drag(wp.x, wp.y, 160, 10, 8);
await page.mouse.up();
s1 = await state();
check('wipe: rubbing the glass clears condensation', s1.tool === 'wipe' && s1.ev.wipe >= 1 && s1.cond < s0.cond, 'mask sum ' + s0.cond.toFixed(0) + ' -> ' + s1.cond.toFixed(0));

await page.keyboard.press('5');
gp = await findGround();
s0 = await state();
await drag(gp.x, gp.y, 200, 0, 10);
await page.mouse.up();
s1 = await state();
check('sun: sliding moves the hour', s1.tool === 'sun' && Math.abs(s1.hour - s0.hour) > 0.5, s0.hour.toFixed(2) + ' -> ' + s1.hour.toFixed(2));

await page.keyboard.press('6');
gp = await findGround();
s0 = await state();
await drag(gp.x, gp.y, 200, 0, 10);
const mid = await state();
await page.mouse.up();
s1 = await state();
check('season: sliding previews, releasing commits', mid.preview !== null && mid.doy === s0.doy && s1.doy !== s0.doy, 'doy ' + s0.doy + ' -> preview ' + mid.preview + ' -> ' + s1.doy);

await page.keyboard.press('1');
const bead = await page.evaluate(() => {
  const G = window.__game._game;
  const b = G.tank.beadPos;
  return Object.assign(G.hud._project({ x: b.x, y: b.y, z: b.z }), { kind: G.tools.pick(G.hud._project({ x: b.x, y: b.y, z: b.z }).x, G.hud._project({ x: b.x, y: b.y, z: b.z }).y).kind });
});
s0 = await state();
await drag(bead.x, bead.y, 140, 30, 8);
await page.mouse.up();
s1 = await state();
check('sun bead: dragging the bead moves the hour', bead.kind === 'bead' && Math.abs(s1.hour - s0.hour) > 0.3, bead.kind + ', ' + s0.hour.toFixed(2) + ' -> ' + s1.hour.toFixed(2));

const ring = await findKind('ring');
s0 = await state();
if (ring) {
  await drag(ring.x, ring.y, 120, 0, 8);
  const rmid = await state();
  await page.mouse.up();
  s1 = await state();
  check('season ring: dragging the ring previews, releasing commits', rmid.preview !== null && rmid.doy === s0.doy && s1.doy !== s0.doy, 'doy ' + s0.doy + ' -> ' + s1.doy);
} else {
  check('season ring: a ring is on screen to drag', false);
}
await page.close();

/* ---------- C: hints and narrative on a normal start ---------- */
const browser2 = await launch();
const p2 = await browser2.newPage();
watch(p2, 'C');
await p2.setViewport({ width: 1280, height: 720, deviceScaleFactor: 1 });
await p2.goto(base + '?q=low&lang=zh', { waitUntil: 'load' });
await p2.waitForFunction('window.__game && window.__game.ready === true', { timeout: 90000 });
await p2.evaluate(() => {
  const G = window.__game._game;
  G.macro.setPreset('overview', true);
  window.__lines = [];
  window.__hints = [];
  const hud = G.hud;
  const ol = hud.line.bind(hud);
  hud.line = (key, vars, action) => { window.__lines.push([G.realTime, key]); return ol(key, vars, action); };
  const oh = hud.hint.bind(hud);
  hud.hint = (key, x, y, s) => { window.__hints.push([G.realTime, key]); return oh(key, x, y, s); };
});
const seen = (k) => p2.evaluate((key) => !!window.__game._game.story.seen[key], k);
const waitSeen = (k, ms) => p2.waitForFunction((key) => !!window.__game._game.story.seen[key], { timeout: ms, polling: 100 }, k).then(() => true, () => false);
const cloudPos = () => p2.evaluate(() => {
  const G = window.__game._game;
  const c = G.weather.clouds.find((x) => x.hero);
  return G.hud._project({ x: c.x, y: c.base + c.thick * 0.4, z: c.z });
});

const hintGap = async () => {
  const ms = await p2.evaluate(() => Math.max(0, window.__game._game.story.hintBusy - window.__game._game.realTime) * 1000);
  await sleep(ms + 250);
};
check('no tray in the first 30 s', (await p2.evaluate(() => window.__game._game.hud.trayShown)) === false);
check('6 s idle: hint to drag a cloud', await waitSeen('dragCloud', 14000));
await hintGap();
let cp = await cloudPos();
await p2.mouse.move(cp.x, cp.y);
await p2.mouse.down();
await sleep(1600);
await p2.mouse.up();
check('letting go before 8 s: hint to squeeze longer', await waitSeen('squeezeLonger', 2500));
await hintGap();
cp = await cloudPos();
await p2.mouse.move(cp.x, cp.y);
await p2.mouse.down();
for (let i = 1; i <= 16; i++) { await p2.mouse.move(cp.x + i * 18, cp.y + 4); await sleep(150); }
for (let i = 15; i >= 0; i--) { await p2.mouse.move(cp.x + i * 18, cp.y + 4); await sleep(150); }
check('dragging a cloud for 4 s without squeezing: hint to hold still', await waitSeen('holdStill', 600));
await p2.mouse.up();
const heroAlive = await p2.evaluate(() => { const G = window.__game._game; const c = G.weather.clouds.find((x) => x.hero); return c ? { x: Math.round(c.x), z: Math.round(c.z), dying: c.dying } : null; });
check('the dragged hero cloud is still in the tank', !!heroAlive && !heroAlive.dying, JSON.stringify(heroAlive));
await hintGap();
cp = await cloudPos();
await p2.mouse.move(cp.x, cp.y);
await p2.mouse.down();
for (let i = 1; i <= 4; i++) { await p2.mouse.move(cp.x + i * 30, cp.y); await sleep(40); }
await p2.mouse.up();
check('after putting a cloud down without orbiting: hint to orbit', await waitSeen('orbit', 7000));
await hintGap();
await p2.evaluate(() => { const s = window.__game._game.story; s.start = s.g.realTime - 150; });
check('150 s without entering the tank: hint to go in', await waitSeen('enter', 6000));
await p2.evaluate(() => window.__game.enterMicro('falls'));
await p2.waitForFunction('window.__game.view === "micro"', { timeout: 20000 });
check('first time in the tank: controls hint', await waitSeen('micro', 3000));
await p2.evaluate(() => window.__game.exitMicro());
await p2.waitForFunction('window.__game.view === "macro"', { timeout: 20000 });
check('leaving the tank: "you were just here"', (await waitSeen('here', 3000)) && (await p2.evaluate(() => !!window.__game._game.hud.herePos)));
const log = await p2.evaluate(() => ({ lines: window.__lines, hints: window.__hints }));
let minGap = Infinity;
for (let i = 1; i < log.lines.length; i++) minGap = Math.min(minGap, log.lines[i][0] - log.lines[i - 1][0]);
let worst = 0;
for (let i = 0; i < log.lines.length; i++) {
  let n = 0;
  for (let j = i; j < log.lines.length && log.lines[j][0] - log.lines[i][0] < 30; j++) n++;
  worst = Math.max(worst, n);
}
check('narrative lines never closer than 5 s, at most 3 in 30 s', log.lines.length === 0 || (minGap >= 4.95 && worst <= 3), log.lines.length + ' line(s), min gap ' + (log.lines.length > 1 ? minGap.toFixed(1) : '-') + ', max in 30 s ' + worst);
check('each hint appears once', new Set(log.hints.map((h) => h[1])).size === log.hints.length, log.hints.map((h) => h[1]).join(','));
await p2.close();

console.log('console errors and warnings:', errors.length ? errors.slice(0, 8) : 'none');
if (errors.length) failed++;
console.log(failed ? failed + ' check(s) FAILED' : 'all checks passed');
await browser.close();
await browser2.close();
await server.close();
process.exitCode = failed ? 1 : 0;
