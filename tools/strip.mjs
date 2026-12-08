// Contact sheets of consecutive frames, for judging motion from still images.
//   node tools/strip.mjs                 every clip
//   node tools/strip.mjs falls rain      clips whose name contains one of the filters
//   node tools/strip.mjs --list          print the clip names
//   node tools/strip.mjs --dist          serve the built dist/ instead of the dev server
//   node tools/strip.mjs --out=dir       where to write the sheets (default scratch/strips)
//   node tools/strip.mjs --lod           also print every tree-level switch: frame, chunk, distance, screen position
//   node tools/strip.mjs --series        also print the mean difference of every frame against the one before
//   node tools/strip.mjs --chrome=a,b     extra Chrome flags, comma separated (e.g. --disable-gpu-program-cache)
//   node tools/strip.mjs spec.json       ad-hoc clips: [{ name, query, run, frames, every, cols, thumb, crop }]
// Each clip: page size, query string, how many frames to grab and every how many frames, the grid,
// the thumbnail width and an optional source crop [x, y, w, h]; and three optional pieces of code:
// run (async setup in the page), each (run in the page before every frame) and pre (run before
// the page's own scripts, e.g. to rewrite a shader as it is compiled).
// A crop is drawn at native resolution, so a one-pixel shimmer stays one pixel wide.
// The frames are read back from the canvas, and the game is held still in between: reading, sending
// and drawing a frame takes most of a second, and the game would run on meanwhile.
// The flicker numbers mean something only when the camera is still: under a moving camera any
// texture sliding past the lens changes sign from one frame to the next.
// The game runs with a fixed step (?step=33), so a clip is the same every time.
//
// Three images per clip and one line of numbers:
//   <name>.png          the frames
//   <name>.diff.png     each frame minus the one before it (0..32 levels: black, blue, white)
//   <name>.flicker.png  where brightness reverses direction, counted per pixel (0..4 times)
//
// The numbers: diff mean, 99th percentile, share of pixels changing by more than 4 and by more
// than 12 levels (of 255); flicker: share of pixels that reverse direction three times or more
// in the clip, each move over 3 levels. A tree swaying in the wind reverses once or twice and
// does not count; grain, shimmer and popping do.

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
const fileArg = args.find((a) => a.endsWith('.json'));
const filters = args.filter((a) => !a.startsWith('--') && !a.endsWith('.json'));

function findChrome() {
  const env = process.env.CHROME_PATH || process.env.PUPPETEER_EXECUTABLE_PATH;
  if (env && fs.existsSync(env)) return env;
  const list = [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
  ];
  for (const p of list) if (fs.existsSync(p)) return p;
  throw new Error('No Chrome found. Set CHROME_PATH.');
}

const Q = (extra) => '?nointro&step=33&lang=zh&' + extra;
const DESK = { w: 1600, h: 900, dpr: 1 };
const fly = (route, opts) => async (page) => {
  await page.evaluate((r, o) => window.__game.enterMicro(r, o), route, opts || { instant: true });
};
/* A camera parked in the El Cap meadow, looking across it at the forest. */
const PARK = `
  const g = window.__game._game;
  await window.__game.enterMicro('corridor', { instant: true });
  g.micro.freeze = true;
  Object.defineProperty(g.micro, 'motion', { get: () => false, set: () => {} });
  g.micro.land(-3300, g.world.terrain.heightAt(-3300, 1870) + 40, 1870, 1e9);
  g.micro.snap = true;
  await window.__game.waitFrames(3);
  g.micro.snap = true; g.micro.roll = 0;
  g.micro.face(-1500, 1500, 2300, 1e9);
  await window.__game.waitFrames(30);
`;

/* name, page, query, setup, frames, every, grid columns, thumbnail width, source crop. */
export const CLIPS = [
  {
    name: 'falls', ...DESK, query: Q('q=high&t=14&season=288'), frames: 30, every: 6, cols: 5, thumb: 320,
    run: async (page) => {
      await page.evaluate(async () => {
        await window.__game.god.squeeze(0, 8);
        await window.__game.advance(30 * 60);
        await window.__game.enterMicro('falls', { instant: true });
      });
    },
  },
  { name: 'corridor', ...DESK, query: Q('q=high&t=14&season=288'), frames: 30, every: 6, cols: 5, thumb: 320, run: fly('corridor') },
  { name: 'glacier', ...DESK, query: Q('q=high&t=17.1&season=288'), frames: 30, every: 6, cols: 5, thumb: 320, run: fly('glacier') },
  { name: 'elcap', ...DESK, query: Q('q=high&t=14&season=288'), frames: 30, every: 6, cols: 5, thumb: 320, run: fly('elcap') },
  { name: 'mirror', ...DESK, query: Q('q=high&t=14&season=288'), frames: 30, every: 6, cols: 5, thumb: 320, run: fly('mirror') },
  {
    name: 'rain', ...DESK, query: Q('q=high&t=14&season=288'), frames: 24, every: 2, cols: 4, thumb: 400,
    run: async (page) => {
      await page.evaluate(async () => {
        await window.__game.god.squeeze(0, 6.2);
        window.__game.god.hold(0, 0.95);
        window.__game.macro({ target: [-1750, 2300, -2850], az: 0.5, el: 0.12, dist: 0.55, snap: true });
      });
    },
  },
  {
    name: 'rain-pixels', ...DESK, query: Q('q=high&t=14&season=288'), frames: 16, every: 1, cols: 4, crop: [600, 380, 400, 225],
    run: async (page) => {
      await page.evaluate(async () => {
        await window.__game.god.squeeze(0, 6.2);
        window.__game.god.hold(0, 0.95);
        window.__game.macro({ target: [-1750, 2300, -2850], az: 0.5, el: 0.12, dist: 0.55, snap: true });
        await window.__game.waitFrames(14);
      });
    },
  },
  { name: 'overview', ...DESK, query: Q('q=high&t=14&season=288'), frames: 24, every: 4, cols: 4, thumb: 400 },
  { name: 'enter', ...DESK, query: Q('q=high&t=14&season=288'), frames: 24, every: 2, cols: 4, thumb: 400, run: fly('falls', {}) },
  { name: 'still', ...DESK, query: Q('q=high&t=14&season=288'), frames: 16, every: 1, cols: 4, thumb: 400, run: async (page) => { await page.evaluate('(async () => {' + PARK + '})()'); } },
  { name: 'still-pixels', ...DESK, query: Q('q=high&t=14&season=288'), frames: 16, every: 1, cols: 4, crop: [600, 300, 400, 225], run: async (page) => { await page.evaluate('(async () => {' + PARK + '})()'); } },
  { name: 'low', ...DESK, query: Q('q=low&t=14&season=288'), frames: 24, every: 6, cols: 4, thumb: 400, run: fly('falls') },
  {
    // A slow dolly from the El Cap meadow: trees cross the level boundaries a chunk at a time.
    name: 'dolly', ...DESK, query: Q('q=high&t=14&season=288'), frames: 30, every: 2, cols: 5, thumb: 320,
    run: async (page) => {
      await page.evaluate('(async () => {' + PARK + '})()');
      await page.evaluate(async () => {
        const m = window.__game._game.micro;
        m.entry = null;
        m.s = m.nearest(-3300, 1870);
        m.snap = true;
        await window.__game.waitFrames(2);
        // face() is measured in the route's own frame, so it has to be taken again from here.
        m.snap = true;
        m.roll = 0;
        m.face(-1500, 1500, 2300, 1e9);
      });
    },
    each: async (page) => { await page.evaluate(() => { window.__game._game.micro.s += 4; }); },
  },
  {
    // Under the hero cloud, on the waterfall route: streaks, wet lens, rain on the river.
    name: 'rain-micro', ...DESK, query: Q('q=high&t=14&season=288'), frames: 16, every: 1, cols: 4, thumb: 400, settle: 40,
    run: async (page) => {
      await page.evaluate(async () => {
        await window.__game.god.squeeze(0, 6.2);
        window.__game.god.hold(0, 0.95);
        await window.__game.enterMicro('falls', { instant: true });
      });
    },
  },
  { name: 'night', ...DESK, query: Q('q=high&t=23&season=288'), frames: 16, every: 1, cols: 4, thumb: 400 },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// Which terrain chunks changed tree level since the last frame, how far away they are and where
// they are on screen. Returns [] on the first call.
const lodLog = (page) => page.evaluate(() => {
  const g = window.__game._game;
  const lv = g.trees.chunks.map((ch) => ch.lv);
  const prev = window.__lodPrev || null;
  window.__lodPrev = lv;
  if (!prev) return [];
  const cam = g.camera;
  const W = g.canvas.width;
  const H = g.canvas.height;
  const out = [];
  for (let i = 0; i < lv.length; i++) {
    if (lv[i] === prev[i]) continue;
    const c = g.trees.chunks[i].c;
    const v = c.center.clone().project(cam);
    out.push({
      i, x: Math.round(c.center.x), z: Math.round(c.center.z), d: Math.round(cam.position.distanceTo(c.center) - c.radius),
      from: prev[i], to: lv[i], sx: Math.round((v.x * 0.5 + 0.5) * W), sy: Math.round((1 - (v.y * 0.5 + 0.5)) * H), r: Math.round(c.radius),
    });
  }
  return out;
});
// The canvas is read back in the same task that drew it, and the game's loop is then held until
// the frame has been drawn into the sheet: reading, sending and drawing a frame takes the best part
// of a second, and without the hold some fifty frames would pass between two grabs. So frame i is
// exactly 'every' frames after frame i - 1, and the HUD is not over it.
const HOLD = () => {
  const g = window.__game._game;
  const run = g._frameBound;
  let held = false;
  const queue = [];
  g._frameBound = (t) => {
    if (!held) return run(t);
    queue.push(t);
  };
  window.__hold = (v) => {
    held = v;
    if (!v && queue.length) requestAnimationFrame(g._frameBound);
  };
};
// Releasing and waiting happen in one call: a frame let loose between two calls would run before
// the wait was registered, and the grabs would be two frames apart.
const grab = (page, n) => page.evaluate(async (k) => {
  window.__hold(false);
  await window.__game.waitFrames(k);
  window.__hold(true);
  return document.getElementById('stage').toDataURL('image/png').slice(22);
}, n);
const release = (page) => page.evaluate(() => window.__hold(false));

async function main() {
  const custom = fileArg ? JSON.parse(fs.readFileSync(fileArg, 'utf8')) : null;
  const asFn = (src) => async (page) => { await page.evaluate('(async () => {' + src + '})()'); };
  const all = custom ? (Array.isArray(custom) ? custom : custom.shots) : CLIPS;
  const clips = all.map((c) => {
    const o = Object.assign({}, c);
    if (typeof o.run === 'string') o.run = asFn(o.run);
    if (typeof o.each === 'string') o.each = asFn(o.each);
    return o;
  });
  if (opt.list) {
    for (const c of clips) console.log(c.name);
    return;
  }
  const outDir = path.resolve(root, opt.out || 'scratch/strips');
  fs.mkdirSync(outDir, { recursive: true });
  const port = Number(opt.port || 5196);
  const server = opt.dist
    ? await preview({ root, logLevel: 'error', preview: { host: '127.0.0.1', port, strictPort: false } })
    : await createServer({ root, logLevel: 'error', server: { host: '127.0.0.1', port, strictPort: false } });
  if (!opt.dist) await server.listen();
  const base = server.resolvedUrls.local[0];
  // One browser per clip: the GPU process keeps compiled programs, and a program's warnings are
  // only reported the first time it is linked.
  const launch = () => puppeteer.launch({
    executablePath: findChrome(),
    headless: true,
    args: ['--no-sandbox', '--hide-scrollbars', '--mute-audio', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', ...(opt.chrome ? opt.chrome.split(',') : [])],
  });
  // A blank page with two canvases receives the frames: one for the frames, one for their differences.
  // In the sheet page: decode one frame, keep the last three, draw the frame and its difference
  // from the one before, and return the numbers. The PNGs come back with the last frame.
  const draw = (b64, i, label, cols, tw, th, crop, last, total) => {
    const c = document.getElementById('c');
    const d = document.getElementById('d');
    const g = c.getContext('2d');
    const gd = d.getContext('2d');
    const put = (data, p, t) => {
      data[p] = 255 * (t < 0.3 ? 0 : t > 0.8 ? 1 : 2 * t - 0.6);
      data[p + 1] = 255 * (t < 0.6 ? 0 : t > 0.9 ? 1 : 2 * t - 1.2);
      data[p + 2] = 255 * (t > 0.3333 ? 1 : 3 * t);
      data[p + 3] = 255;
    };
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const W = img.width;
        const H = img.height;
        if (i === 0) {
          c.width = d.width = cols * tw;
          c.height = d.height = Math.ceil(total / cols) * th;
          g.fillStyle = gd.fillStyle = '#000';
          g.fillRect(0, 0, c.width, c.height);
          gd.fillRect(0, 0, d.width, d.height);
          window.__s = document.createElement('canvas');
          window.__t = document.createElement('canvas');
          window.__prev = null;
          window.__lum = [null, null];
          window.__alt = new Float32Array(W * H);
        }
        const s = window.__s;
        const t = window.__t;
        if (s.width !== W || s.height !== H) {
          s.width = t.width = W;
          s.height = t.height = H;
        }
        const sg = s.getContext('2d', { willReadFrequently: true });
        const tg = t.getContext('2d');
        sg.drawImage(img, 0, 0);
        const px = sg.getImageData(0, 0, W, H).data;
        const prev = window.__prev;
        const l0 = window.__lum[0];
        const l1 = window.__lum[1];
        const altMap = window.__alt;
        const lum = new Float32Array(W * H);
        const diff = tg.createImageData(W, H);
        const dd = diff.data;
        const hist = new Uint32Array(256);
        const src = crop ? [crop[0], crop[1], crop[2], crop[3]] : [0, 0, W, H];
        let sum = 0;
        let n = 0;
        for (let y = src[1]; y < src[1] + src[3]; y++) {
          for (let x = src[0]; x < src[0] + src[2]; x++) {
            const k = y * W + x;
            const p = k * 4;
            const l = 0.2126 * px[p] + 0.7152 * px[p + 1] + 0.0722 * px[p + 2];
            lum[k] = l;
            const a = prev ? (Math.abs(px[p] - prev[p]) + Math.abs(px[p + 1] - prev[p + 1]) + Math.abs(px[p + 2] - prev[p + 2])) / 3 : 0;
            hist[Math.min(255, Math.round(a))]++;
            sum += a;
            n++;
            put(dd, p, a > 32 ? 1 : a / 32);
            if (l0) {
              const d1 = l1[k] - l0[k];
              const d2 = l - l1[k];
              // A reversal only counts when both moves are over 3 levels: film grain is not a flicker.
              if (d1 * d2 < 0 && Math.abs(d1) > 3 && Math.abs(d2) > 3) altMap[k] += 1;
            }
          }
        }
        window.__prev = px;
        window.__lum = [l1, lum];
        tg.putImageData(diff, 0, 0);
        const x = (i % cols) * tw;
        const y = Math.floor(i / cols) * th;
        g.drawImage(img, src[0], src[1], src[2], src[3], x, y, tw, th);
        gd.drawImage(t, src[0], src[1], src[2], src[3], x, y, tw, th);
        for (const ctx of [g, gd]) {
          ctx.fillStyle = 'rgba(0,0,0,0.55)';
          ctx.fillRect(x, y, 62, 15);
          ctx.fillStyle = '#fff';
          ctx.font = '11px monospace';
          ctx.fillText(label, x + 3, y + 11);
        }
        let acc = 0;
        let p99 = 0;
        for (let v = 0; v < 256; v++) {
          acc += hist[v];
          if (acc >= 0.99 * n) {
            p99 = v;
            break;
          }
        }
        const out = {
          mean: sum / n,
          p99,
          over4: hist.slice(5).reduce((s2, v) => s2 + v, 0) / n,
          over12: hist.slice(13).reduce((s2, v) => s2 + v, 0) / n,
        };
        if (last) {
          const fa = tg.createImageData(W, H);
          let f3 = 0;
          for (let y = src[1]; y < src[1] + src[3]; y++) {
            for (let x = src[0]; x < src[0] + src[2]; x++) {
              const m = altMap[y * W + x];
              if (m >= 3) f3++;
              put(fa.data, (y * W + x) * 4, m > 4 ? 1 : m / 4);
            }
          }
          tg.putImageData(fa, 0, 0);
          const f = document.createElement('canvas');
          f.width = tw;
          f.height = th;
          const fg = f.getContext('2d');
          fg.fillStyle = '#000';
          fg.fillRect(0, 0, tw, th);
          fg.drawImage(t, src[0], src[1], src[2], src[3], 0, 0, tw, th);
          out.flip = f3 / n;
          out.sheet = c.toDataURL('image/png');
          out.diff = d.toDataURL('image/png');
          out.flick = f.toDataURL('image/png');
        }
        resolve(out);
      };
      img.src = 'data:image/png;base64,' + b64;
    });
  };
  let failed = 0;
  let errors = 0;
  let warnings = 0;
  const list = clips.filter((c) => !filters.length || filters.some((f) => c.name.includes(f)));
  for (const s of list) {
    const browser = await launch();
    const sheet = await browser.newPage();
    await sheet.setContent('<!doctype html><body style="margin:0;background:#000"><canvas id="c"></canvas><canvas id="d"></canvas></body>');
    try {
      const page = await browser.newPage();
      const logs = [];
      page.on('console', (m) => {
        // Puppeteer reports console.warn as 'warn'; 'warning' never matches, so both are listed.
        if (m.type() === 'error' || m.type() === 'warn' || m.type() === 'warning') logs.push(m.type() + ': ' + m.text());
      });
      page.on('pageerror', (e) => logs.push('pageerror: ' + e.message));
      await page.setViewport({ width: s.w || 1600, height: s.h || 900, deviceScaleFactor: s.dpr || 1 });
      const frames = s.frames || 24;
      const every = s.every || 1;
      const cols = s.cols || 4;
      const crop = s.crop || null;
      const tw = crop ? crop[2] : s.thumb || 400;
      const th = crop ? crop[3] : Math.round((tw * (s.h || 900)) / (s.w || 1600));
      try {
        if (s.pre) await page.evaluateOnNewDocument(s.pre);
        await page.goto(base + s.query, { waitUntil: 'load' });
        await page.waitForFunction('window.__game && window.__game.ready === true', { timeout: 120000, polling: 250 });
        await page.evaluate(() => { window.__game._game.story.seen = {}; });
        await page.evaluate(HOLD);
        if (s.run) await s.run(page);
        await page.evaluate((n) => window.__game.waitFrames(n), s.settle || 4);
        let res = null;
        const series = [];
        // 'from' lets that many frames pass before the first one is grabbed; 'each' still runs for them.
        for (let i = -(s.from || 0); i < frames; i++) {
          if (s.each) await s.each(page);
          const b64 = await grab(page, i <= 0 ? 1 : every);
          if (i < 0) continue;
          if (opt.lod) {
            for (const w of await lodLog(page)) {
              console.log('    lod #' + i + ' chunk ' + w.i + ' at ' + w.x + ',' + w.z + ' d=' + w.d + ' lv ' + w.from + '->' + w.to + ' screen ' + w.sx + ',' + w.sy + ' r=' + w.r);
            }
          }
          res = await sheet.evaluate(draw, b64, i, '#' + i + ' ' + ((i * every * 33) / 1000).toFixed(2) + 's', cols, tw, th, crop, i === frames - 1, frames);
          series.push(res.mean);
        }
        await release(page);
        const file = path.join(outDir, s.name + '.png');
        const png = (u) => Buffer.from(u.split(',')[1], 'base64');
        fs.writeFileSync(file, png(res.sheet));
        fs.writeFileSync(file.replace(/\.png$/, '.diff.png'), png(res.diff));
        fs.writeFileSync(file.replace(/\.png$/, '.flicker.png'), png(res.flick));
        const pc = (v) => (100 * v).toFixed(2) + '%';
        console.log(s.name, '->', file, frames + ' frames', cols + ' cols', tw + 'x' + th);
        console.log('    diff mean ' + res.mean.toFixed(2) + ' p99 ' + res.p99 + ' >4 ' + pc(res.over4) + ' >12 ' + pc(res.over12) + ' | flicker ' + pc(res.flip));
        if (opt.series) console.log('    per frame ' + series.map((v) => v.toFixed(1)).join(' '));
      } catch (e) {
        failed++;
        console.log(s.name, 'FAILED', e.message);
      }
      for (const l of logs.slice(0, 12)) console.log('   ', l);
      for (const l of logs) {
        if (l.startsWith('error') || l.startsWith('pageerror')) errors++;
        else warnings++;
      }
      await page.close();
    } finally {
      await browser.close();
    }
    await sleep(150);
  }
  await server.close();
  console.log(list.length + ' clips: ' + errors + ' errors, ' + warnings + ' warnings' + (failed ? ', ' + failed + ' failed' : ''));
  if (failed || errors) process.exitCode = 1;
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
