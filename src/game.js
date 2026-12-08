// The game: owns the world, the simulation, the scene, the two views, the
// input, the interface and the frame loop.

import * as THREE from 'three';
import { SCALE, X0, X1, Z0, Z1, TANK_RIM_Y } from './core/config.js';
import { I18n, detectLang } from './core/i18n.js';
import { loadWorld } from './world/data.js';
import { airTemp1200, autumnPhase, snowLineState } from './world/climate.js';
import { Renderer, autoQuality, QUALITY } from './render/renderer.js';
import { U } from './render/uniforms.js';
import { updateLighting } from './render/lighting.js';
import { Terrain } from './render/terrain/terrain.js';
import { bakeDetail } from './render/terrain/detail.js';
import { FarTerrain } from './render/terrain/far.js';
import { Hall } from './render/hall/hall.js';
import { Tank } from './render/tank/tank.js';
import { Clouds } from './render/clouds/clouds.js';
import { Sky } from './render/sky/sky.js';
import { Water } from './render/water/water.js';
import { Trees } from './render/veg/trees.js';
import { Cover } from './render/veg/cover.js';
import { MacroRig } from './view/macro.js';
import { MicroRig } from './view/micro.js';
import { Transition } from './view/transition.js';
import { ROUTES, buildRoute } from './view/routes.js';
import { SimClient, DT } from './sim/client.js';
import { inflowFactor, DEFAULT_PARAMS } from './sim/kernel.js';
import { Weather, squeezeLevel } from './weather/weather.js';
import { footWeight } from './sim/footprint.js';
import { GodTools, TOOLS } from './god/tools.js';
import { Hud } from './ui/hud.js';
import { Story } from './story/story.js';
import { Sound } from './audio/audio.js';

const SETTINGS_KEY = 'shanhe.settings.v1';
const RATES = [1, 10, 60, 240];

export class Game {
  constructor(canvas) {
    this.canvas = canvas;
    this.params = new URLSearchParams(window.location.search);
    this.settings = { lang: null, quality: 'auto', fps: 60, mute: 0, narrative: 1, motion: 0 };
    try {
      Object.assign(this.settings, JSON.parse(window.localStorage.getItem(SETTINGS_KEY) || '{}') || {});
    } catch (e) {
      /* defaults */
    }
    this.i18n = new I18n(this.params.get('lang') || this.settings.lang || detectLang());
    this.ready = false;
    this.error = null;
    this.doy = Number(this.params.get('season') || 288);
    this.hour = Number(this.params.get('t') || 14);
    this.previewDoy = null;
    this.timeScale = 60;
    this.macroScale = 60;
    this.paused = false;
    this.boost = false;
    this.slow = false;
    this.fastForward = false;
    this.reduceMotion = !!this.settings.motion;
    this.worldTime = 0;
    this.accum = 0;
    this.realTime = 0;
    this.stepMs = Number(this.params.get('step') || 0);
    this.frame = 0;
    this.view = 'macro';
    this.last = 0;
    this.flash = 0;
    this.lensWet = 0;
    this.autumnVis = autumnPhase(this.doy);
    this.rainHere = 0;
    this.snowHere = 0;
    this.inputX = 0;
    this.inputY = 0;
    this.heldCloud = null;
    this.looking = false;
    this._flushBusy = false;
    this._lastFlush = 0;
    this._advancing = false;
    this._frameWaiters = [];
    this._frameBound = (t) => this._frame(t);
    this.listeners = [];
  }

  on(fn) {
    this.listeners.push(fn);
  }

  emit(type, data) {
    for (const fn of this.listeners) fn(type, data);
  }

  async start() {
    const sq = this.settings.quality;
    const q = this.params.get('q') || (sq && sq !== 'auto' ? sq : autoQuality());
    this.renderer = new Renderer(this.canvas, QUALITY[q] ? q : 'medium');
    this.renderer.targetFps = Number(this.settings.fps) || 0;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(35, this.renderer.cssW / this.renderer.cssH, 1, 1e6);
    this.world = await loadWorld();
    const quality = this.renderer.quality;
    if (quality.detail) {
      const d = bakeDetail(this.renderer.gl, 1024);
      U.uRockDetail.value = d.rock;
      U.uGroundDetail.value = d.ground;
    }
    this.terrain = new Terrain(this.world, quality);
    this.far = new FarTerrain(this.world, quality);
    this.hall = new Hall();
    this.tank = new Tank(this.world);
    this.tank.setRingRows(this.i18n.lang === 'zh');
    this.clouds = new Clouds(quality, this.renderer.post, this.renderer.hdr);
    this.renderer.clouds = this.clouds;
    this.sky = new Sky();
    this.sky.mesh.visible = false;
    this.water = new Water(this.world, quality);
    this.trees = new Trees(this.world, this.terrain, quality);
    this.trees.group.visible = false;
    this.cover = new Cover(this.world, this.terrain, quality);
    this.cover.group.visible = false;
    this.renderer.casters = { terrain: this.terrain.casters(), trees: this.trees.casters() };
    this.renderer.treeRange = quality.treeRange;
    if (this.params.get('shadow') === '0') this.renderer.shadows.disable();
    this.scene.add(this.far.mesh, this.hall.group, this.tank.group, this.terrain.group, this.trees.group, this.cover.group, this.sky.mesh, this.clouds.group, this.water.group);

    this.macro = new MacroRig(this.camera);
    this.micro = new MicroRig(this.camera);
    this.trans = new Transition(this.camera);
    const falls = this.world.meta.waterfalls.list.filter((w) => w.path);
    this.routes = ROUTES.map((def) => buildRoute(def, this.world.terrain, (x, z) => this.terrain.forestAt(x, z), falls));
    this.micro.rumble = falls.map((f, i) => ({ x: f.base.x, y: f.base.y + 80, z: f.base.z, i, k: 0 }));

    this.sim = new SimClient();
    this.sim.onFrame = (A, B, probes) => {
      this.terrain.setSimTextures(A, B);
      this.probes = probes;
    };
    await this.sim.init({
      d8: this.world.d8, acc: this.world.acc, height: this.world.height,
      inflows: this.world.meta.hydrology.inflows, falls: this.world.meta.waterfalls.list.filter((w) => w.brink),
      doy: this.doy, forceLocal: this.params.get('sim') === 'local',
    });
    this.weather = new Weather({ terrain: this.world.terrain, seed: Number(this.params.get('seed') || 20261017) });

    this.tools = new GodTools(this);
    this.hud = new Hud(this);
    this.story = new Story(this);
    this.sound = new Sound();
    this.sound.muted = !!this.settings.mute;
    this.story.narrative = !!this.settings.narrative;
    this.hud.setTool(this.tools.tool);
    this._bindInput();

    window.addEventListener('resize', () => this._resize());
    this._resize();
    // Compile every shader before the first frame: with KHR_parallel_shader_compile this runs off the main thread.
    // Without the extension three.js warns and gains nothing, so it is checked first.
    try {
      const gl = this.renderer.gl.getContext();
      if (gl.getExtension('KHR_parallel_shader_compile')) await this.renderer.gl.compileAsync(this.scene, this.camera);
      else this.renderer.gl.compile(this.scene, this.camera);
    } catch (err) {
      /* the first frame compiles on demand instead */
    }
    this.ready = true;
    const b = document.getElementById('boot');
    if (b) {
      if (this.params.has('nointro')) b.remove();
      else b.classList.add('done');
    }
    const v = this.params.get('view');
    if (v && v.startsWith('micro:')) this.enterMicro(v.slice(6), { instant: true });
    else if (v) this.macro.setPreset(v, true);
    this.hud.intro(() => {
      if (this.params.has('nointro') || v) this.hud.showTray();
      else this.macro.flyTo('overview', 10);
      this._introEnd = this.realTime + 10;
    });
    if (!this.params.has('nointro') && !v) {
      this.macro.setPreset('hall', true);
    }
    this.last = performance.now();
    requestAnimationFrame(this._frameBound);
  }

  _resize() {
    this.renderer.resize();
    this.camera.aspect = this.renderer.cssW / this.renderer.cssH;
    this.camera.updateProjectionMatrix();
    if (this.tools) this.tools.gest.setViewport(window.innerWidth, window.innerHeight);
  }

  /* --- input ---------------------------------------------------------- */

  _bindInput() {
    const c = this.canvas;
    const now = () => performance.now() / 1000;
    c.addEventListener('pointerdown', (e) => {
      this.sound.unlock();
      this.emit('input', 'down');
      this.inputX = e.clientX;
      this.inputY = e.clientY;
      try {
        c.setPointerCapture(e.pointerId);
      } catch (err) {
        /* synthetic events have no capture */
      }
      if (this.view === 'micro') {
        this.looking = true;
        this.lookId = e.pointerId;
        this.lookX = e.clientX;
        this.lookY = e.clientY;
        return;
      }
      if (this.view !== 'macro') return;
      this.tools.gest.down(e.pointerId, e.clientX, e.clientY, now(), this.tools.pick(e.clientX, e.clientY), e.button);
    });
    c.addEventListener('pointermove', (e) => {
      this.inputX = e.clientX;
      this.inputY = e.clientY;
      if (this.view === 'micro') {
        if (this.looking && e.pointerId === this.lookId) {
          this.micro.lookAround(e.clientX - this.lookX, e.clientY - this.lookY);
          this.lookX = e.clientX;
          this.lookY = e.clientY;
        }
        return;
      }
      if (this.view === 'macro') {
        if (e.buttons) this.emit('input', this.tools.gest.mode === 'orbit' ? 'orbit' : 'move');
        this.tools.gest.move(e.pointerId, e.clientX, e.clientY, now());
      }
    });
    const up = (e, cancelled) => {
      if (this.view === 'micro') {
        this.looking = false;
        return;
      }
      if (cancelled) this.tools.gest.cancel();
      else this.tools.gest.up(e.pointerId, e.clientX, e.clientY, now());
    };
    c.addEventListener('pointerup', (e) => up(e, false));
    c.addEventListener('pointercancel', (e) => up(e, true));
    c.addEventListener('contextmenu', (e) => e.preventDefault());
    c.addEventListener('wheel', (e) => {
      e.preventDefault();
      if (this.view !== 'macro') return;
      const p = this.tools.pick(e.clientX, e.clientY);
      this.macro.zoom(Math.exp(Math.max(-120, Math.min(120, e.deltaY)) * 0.0014), p.kind === 'ground' ? new THREE.Vector3(p.x, p.y, p.z) : null);
    }, { passive: false });
    for (const ev of ['gesturestart', 'gesturechange', 'dblclick']) document.addEventListener(ev, (e) => e.preventDefault(), { passive: false });

    window.addEventListener('keydown', (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      this.sound.unlock();
      this.emit('input', 'key');
      const k = e.key;
      if (k >= '1' && k <= '6') {
        this.tools.setTool(TOOLS[Number(k) - 1]);
        this.hud.showTray();
      } else if (k === ' ') {
        e.preventDefault();
        this.togglePause();
      } else if (k === '[' || k === ']') {
        if (this.view !== 'macro') return;
        const i = RATES.indexOf(this.timeScale);
        this.setTimeScale(RATES[Math.max(0, Math.min(RATES.length - 1, i + (k === ']' ? 1 : -1)))]);
      } else if (k === 'Enter') {
        if (this.view === 'macro') this.emit('wantEnter', { x: -558, z: -1014 });
      } else if (k === 'Escape' || k === 'Tab') {
        e.preventDefault();
        if (this.hud.panelKind) this.hud.closePanel();
        else if (this.view === 'micro') this.exitMicro();
      } else if (k === 'w' || k === 'W' || k === 'ArrowUp') this.boost = true;
      else if (k === 's' || k === 'S' || k === 'ArrowDown') this.slow = true;
      else if (k === 'n' || k === 'N') this.nextRoute();
      else if (k === 't' || k === 'T') this.fastForward = true;
      else if (k === '?') this.hud.panel('help');
    });
    window.addEventListener('keyup', (e) => {
      const k = e.key;
      if (k === 'w' || k === 'W' || k === 'ArrowUp') this.boost = false;
      else if (k === 's' || k === 'S' || k === 'ArrowDown') this.slow = false;
      else if (k === 't' || k === 'T') this.fastForward = false;
    });
    this.on((type, data) => {
      if (type === 'wantEnter') this._enterNear(data);
      else if (type === 'toast') this.hud.toast(data);
      else if (type === 'tool') this.hud.setTool(data);
      else if (type === 'dateTip') this.hud.dateTip(data);
      else if (type === 'exit') this.hud.showHere(data);
      else if (type === 'squeezeEnd' || type === 'condense') this.hud.showTray();
      else if (type === 'grab') this.sound.whoosh();
    });
  }

  /* Enter the tank at the route that passes closest to a point. */
  _enterNear(p) {
    if (this.view !== 'macro') return;
    let best = this.routes[0];
    let bd = Infinity;
    for (const r of this.routes) {
      for (let i = 0; i < r.n; i += 4) {
        const d = Math.hypot(r.x[i] - p.x, r.z[i] - p.z);
        if (d < bd) {
          bd = d;
          best = r;
        }
      }
    }
    const foot = this.world.meta.waterfalls.list.find((w) => w.id === 'yosemite-falls').foot;
    const atFalls = Math.hypot(p.x - foot.x, p.z - foot.z) < 160;
    this.enterMicro(best.id, atFalls ? { near: [p.x, p.z], at: [-585, -880], clear: 24, face: [-594, 1570, -1730], hold: 7 } : { near: [p.x, p.z] });
  }

  vibrate(ms) {
    try {
      if (navigator.vibrate) navigator.vibrate(ms);
    } catch (e) {
      /* not supported */
    }
  }

  /* --- settings ------------------------------------------------------- */

  setSetting(key, v) {
    this.settings[key] = v;
    try {
      window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(this.settings));
    } catch (e) {
      /* ignore */
    }
    if (key === 'lang') {
      this.i18n.set(v);
      this.hud.relabel();
      this.tank.setRingRows(v === 'zh');
    } else if (key === 'quality') {
      const id = v === 'auto' ? autoQuality() : v;
      this.renderer.setQuality(id);
      if (this.renderer.quality.detail && !U.uRockDetail.value) {
        const d = bakeDetail(this.renderer.gl, 1024);
        U.uRockDetail.value = d.rock;
        U.uGroundDetail.value = d.ground;
      }
      this.terrain.setQuality(this.renderer.quality);
      this.trees.setQuality(this.renderer.quality);
      this.cover.setQuality(this.renderer.quality);
      this.clouds.setQuality(this.renderer.quality);
      this.renderer.treeRange = this.renderer.quality.treeRange;
    } else if (key === 'fps') this.renderer.targetFps = Number(v) || 0;
    else if (key === 'mute') this.sound.setMuted(!!v);
    else if (key === 'narrative') this.story.narrative = !!v;
    else if (key === 'motion') this.reduceMotion = !!v;
  }

  setHour(h) {
    this.hour = ((h % 24) + 24) % 24;
  }

  setPreview(doy) {
    this.previewDoy = doy;
  }

  togglePause() {
    this.paused = !this.paused;
    this.emit('pause', this.paused);
  }

  setTimeScale(s) {
    this.timeScale = s;
    if (this.view === 'macro') this.macroScale = s;
    this.emit('timescale', s);
  }

  /* --- simulation ----------------------------------------------------- */

  env() {
    return {
      t1200: airTemp1200(this.doy, this.hour),
      qFactor: inflowFactor(this.doy, DEFAULT_PARAMS.qBase),
      sun: U.uSunDir.value.y,
      windX: this.weather.wind.x,
      windZ: this.weather.wind.z,
      gusts: this.weather.gusts,
    };
  }

  _stepWorld() {
    this.weather.step(DT, this.timeScale);
    this.sim.step(this.weather.rainStamps(), this.env());
    this.worldTime += DT;
  }

  /* --- views ---------------------------------------------------------- */

  _setMicro(on) {
    this.terrain.setMicro(on);
    this.sky.mesh.visible = on;
    this.hall.group.visible = !on;
    this.tank.setVisible(!on);
    this.trees.group.visible = on;
    this.cover.group.visible = on;
    U.uMacro.value = on ? 0 : 1;
  }

  /* Where the straight line a -> b crosses the glass. */
  _glassPoint(a, b, entering) {
    const p = new THREE.Vector3();
    let hit = null;
    for (let i = 1; i <= 400; i++) {
      const t = i / 400;
      p.lerpVectors(a, b, t);
      const inside = p.x > X0 && p.x < X1 && p.z > Z0 && p.z < Z1 && p.y < TANK_RIM_Y;
      if (entering && inside) {
        hit = t;
        break;
      }
      if (!entering && !inside) {
        hit = t;
        break;
      }
    }
    if (hit === null) return p.lerpVectors(a, b, 0.5);
    return p.lerpVectors(a, b, Math.min(0.995, Math.max(0.005, hit + (entering ? -0.01 : 0.01))));
  }

  enterMicro(routeId, opts) {
    if (this.view !== 'macro') return Promise.resolve();
    const route = this.routes.find((r) => r.id === routeId) || this.routes[0];
    const o = opts || {};
    this.macroState = { target: this.macro.target.clone(), az: this.macro.az, el: this.macro.el, dist: this.macro.dist, goal: { target: this.macro.goal.target.clone(), az: this.macro.goal.az, el: this.macro.goal.el, dist: this.macro.goal.dist } };
    const from = { pos: this.camera.position.clone(), quat: this.camera.quaternion.clone(), fov: this.camera.fov, near: this.camera.near, far: this.camera.far };
    this.trans.focus0 = from.pos.distanceTo(this.macro.target);
    this.micro.setRoute(route, 0);
    if (o.near) this.micro.s = this.micro.nearest(o.near[0], o.near[1]);
    this.micro.update(0, false, false);
    if (o.at) {
      const top = this.world.terrain.extremeInDisc(o.at[0], o.at[1], 26, true, 13);
      this.micro.land(o.at[0], top + (o.clear || 24) + 40, o.at[1], o.glide || 3.5);
      this.micro.snap = true;
      this.micro.update(0, false, false);
    }
    if (o.face) {
      this.micro.snap = true;
      this.micro.face(o.face[0], o.face[1], o.face[2], o.hold === undefined ? 6 : o.hold);
      this.micro.update(0, false, false);
    }
    const to = { pos: this.camera.position.clone(), quat: this.camera.quaternion.clone(), fov: this.camera.fov, near: this.camera.near, far: this.camera.far };
    this.macroScale = this.timeScale;
    this.timeScale = 1;
    this.routeId = route.id;
    this.hud.hideEnter();
    this.tools.gest.cancel();
    if (o.instant) {
      this._setMicro(true);
      this.view = 'micro';
      this.emit('view', 'micro');
      return Promise.resolve();
    }
    this.camera.position.copy(from.pos);
    this.camera.quaternion.copy(from.quat);
    this.view = 'entering';
    this.emit('view', 'entering');
    return new Promise((resolve) => {
      this.trans.start(from, to, this._glassPoint(from.pos, to.pos, true), this.reduceMotion ? 1.5 : 4.0, true, () => {
        this._setMicro(true);
        this.emit('cross', 'in');
      }, () => {
        this.view = 'micro';
        this.emit('view', 'micro');
        resolve();
      });
    });
  }

  exitMicro(opts) {
    if (this.view !== 'micro') return Promise.resolve();
    const from = { pos: this.camera.position.clone(), quat: this.camera.quaternion.clone(), fov: this.camera.fov, near: this.camera.near, far: this.camera.far };
    this.lastMicroPos = this.micro.pos.clone();
    const m = this.macroState;
    const to = { pos: new THREE.Vector3(), quat: new THREE.Quaternion(), fov: 35, near: 0.1 * SCALE, far: 14 * SCALE };
    this.macro.target.copy(m.target);
    this.macro.az = m.az;
    this.macro.el = m.el;
    this.macro.dist = m.dist;
    this.macro.goal.target.copy(m.goal.target);
    this.macro.goal.az = m.goal.az;
    this.macro.goal.el = m.goal.el;
    this.macro.goal.dist = m.goal.dist;
    this.macro.update(0);
    to.pos.copy(this.camera.position);
    to.quat.copy(this.camera.quaternion);
    this.trans.focus0 = to.pos.distanceTo(this.macro.target);
    this.timeScale = this.macroScale;
    this.boost = false;
    this.slow = false;
    this.fastForward = false;
    this.emit('exit', this.lastMicroPos);
    if (opts && opts.instant) {
      this._setMicro(false);
      this.view = 'macro';
      this.emit('view', 'macro');
      return Promise.resolve();
    }
    this.view = 'exiting';
    this.emit('view', 'exiting');
    return new Promise((resolve) => {
      this.trans.start(from, to, this._glassPoint(from.pos, to.pos, false), this.reduceMotion ? 1.2 : 3.2, false, () => {
        this._setMicro(false);
        this.emit('cross', 'out');
      }, () => {
        this.view = 'macro';
        this.emit('view', 'macro');
        resolve();
      });
    });
  }

  nextRoute() {
    if (this.view !== 'micro') return;
    const i = this.routes.findIndex((r) => r.id === this.routeId);
    const r = this.routes[(i + 1) % this.routes.length];
    this.micro.setRoute(r, 0);
    this.routeId = r.id;
    this.emit('route', r);
  }

  setSeason(doy, instant) {
    this.doy = ((Math.round(doy) - 1 + 365) % 365) + 1;
    this.sim.setSeason(this.doy, instant ? 0 : 1.5 * this.timeScale);
    this.emit('season', this.doy);
  }

  /* --- frame ---------------------------------------------------------- */

  _frame(now) {
    requestAnimationFrame(this._frameBound);
    let dt;
    if (this.stepMs) dt = this.stepMs / 1000;
    else {
      dt = Math.min(0.1, (now - this.last) / 1000);
      if (!this.renderer.tick(now)) return;
    }
    this.last = now;
    this.frameDt = dt;
    this.update(dt);
    this.render();
    this.frame++;
    if (this._frameWaiters.length) {
      const w = this._frameWaiters;
      this._frameWaiters = [];
      for (const f of w) f();
    }
  }

  update(dt) {
    this.realTime += dt;
    U.uTime.value = this.realTime;
    const scale = this.view === 'micro' && this.fastForward ? 60 : this.timeScale;
    if (!this.paused && !this._advancing) {
      this.accum += dt * scale;
      let guard = 0;
      while (this.accum >= DT && guard++ < 40) {
        this.accum -= DT;
        this._stepWorld();
      }
      this.hour = (this.hour + (dt * scale) / 3600) % 24;
    }
    if (this.sim.pending && !this._flushBusy && (this.realTime - this._lastFlush >= 1 / this.renderer.quality.simHz || this.sim.pending > 30)) {
      this._flushBusy = true;
      this._lastFlush = this.realTime;
      this.sim.flush().then(() => {
        this._flushBusy = false;
      });
    }
    this.light = updateLighting(this.doy, this.hour);
    this.autumnVis += (autumnPhase(this.doy) - this.autumnVis) * (1 - Math.exp(-dt / 0.45));
    U.uAutumn.value = this.autumnVis;
    const snowState = snowLineState(this.doy);
    U.uSnowLine.value = snowState.line;
    U.uSnowAmt.value = Math.min(1, snowState.amp * 4);
    U.uAirTemp.value = airTemp1200(this.doy, this.hour);

    if (this._introEnd && this.realTime > this._introEnd) {
      this._introEnd = 0;
      this.macro.rate = 9;
    }
    this.trans.rollK = this.reduceMotion ? 0 : 1;
    this.macro.autoOrbit = !this.reduceMotion && !this.params.has('nointro');
    if (this.view === 'macro') {
      this.macro.update(dt);
    } else if (this.view === 'micro') {
      if (this.micro.faceHold > 0) this.micro.faceHold -= dt;
      else if (!this.looking) {
        const k = Math.exp(-dt / 1.4);
        this.micro.yawGoal *= k;
        this.micro.pitchGoal *= k;
      }
      this.micro.motion = !this.reduceMotion;
      const fl = U.uFallFlow.value;
      for (const q of this.micro.rumble) q.k = Math.min(1, (fl[q.i] || 0) / 4);
      this.micro.update(dt, this.boost, this.slow);
      this.terrain.update(this.camera);
      this.trees.update(this.camera);
      this.cover.update(this.camera);
    } else {
      this.trans.update(dt);
      if (U.uMacro.value < 0.5) {
        this.terrain.update(this.camera);
        this.trees.update(this.camera);
        this.cover.update(this.camera);
      }
    }
    this.tools.update(dt, performance.now() / 1000);
    this._weatherEvents();
    this.clouds.update(this.weather, this.camera, dt);
    this._localWeather(dt, U.uMacro.value < 0.5);
    this.water.update(this.probes || {}, dt, U.uMacro.value < 0.5 ? 1 : 0, this.rainHere, this.snowHere, this.camera);
    this.flash = Math.max(0, this.flash - dt * 3.2);
    U.uHallFlash.value = this.reduceMotion ? 0 : this.flash;
    const rainAny = Math.min(1, this.weather.totalRainRate() / 20);
    this.tank.update(this.previewDoy || this.doy, this.hour, this.camera, dt, { rain: rainAny, night: U.uNight.value, fog: 0 });
    U.uWind.value.set(this.weather.wind.x, this.weather.wind.z);
    const probe = this.probes && this.probes['yosemite-falls'];
    this.sound.update({
      macro: U.uMacro.value,
      squeeze: this.tools.arc.kind === 'squeeze' ? this.tools.arc.value : 0,
      flow: probe ? probe.q : 0,
      rain: U.uMacro.value > 0.5 ? rainAny : Math.max(this.rainHere, this.snowHere),
      wind: Math.hypot(this.weather.wind.x, this.weather.wind.z),
    });
    this.story.update(dt);
    this.hud.update(dt);
    if (!this.hud.trayShown && this.realTime > 30) this.hud.showTray();
  }

  /* Rain or snow at the camera, from the clouds overhead. */
  _localWeather(dt, active) {
    let rain = 0;
    if (active) {
      const c = this.camera.position;
      for (const cl of this.weather.clouds) {
        if (!(cl.landed > 0)) continue;
        const d2 = ((c.x - cl.x) ** 2 + (c.z - cl.z) ** 2) / (cl.foot * cl.foot);
        rain = Math.max(rain, Math.min(1, cl.landed / 6e-6) * footWeight(d2));
      }
    }
    const t = airTemp1200(this.doy, this.hour) - 0.0065 * (this.camera.position.y - 1200);
    const snow = t < 0.5 ? rain : 0;
    this.rainHere = rain - snow;
    this.snowHere = snow;
    const wet = Math.max(this.rainHere > 0.05 ? 1 : 0, this.water.mistHere || 0);
    this.lensWet += (wet - this.lensWet) * (1 - Math.exp(-dt * (wet > 0.05 ? 1.2 : 0.12)));
  }

  _weatherEvents() {
    const evs = this.weather.events;
    for (let i = 0; i < evs.length; i++) {
      const ev = evs[i];
      if (ev.type === 'bolt') {
        const c = this.weather.clouds.find((x) => x.id === ev.cloud);
        const y0 = c ? c.base + c.thick * 0.45 : ev.y + 1400;
        this.clouds.strike(c ? c.x : ev.x + 260, y0, c ? c.z : ev.z + 120, ev.x, ev.y, ev.z, Math.round(ev.t * 1000) + 7);
        this.flash = 1;
        const macro = U.uMacro.value > 0.5;
        if (!macro && !this.reduceMotion) this.micro.thunder = Math.max(this.micro.thunder, Math.min(1, 2200 / Math.max(Math.hypot(this.camera.position.x - ev.x, this.camera.position.y - ev.y, this.camera.position.z - ev.z), 300)));
        const dist = Math.hypot(this.camera.position.x - ev.x, this.camera.position.y - ev.y, this.camera.position.z - ev.z);
        this.sound.thunder(macro ? 0.1 + 0.5 * ((Math.round(ev.t) % 7) / 7) : Math.min(6, dist / 340), macro ? 1 : 0);
        this.emit('bolt', ev);
      } else {
        this.emit(ev.type, ev);
      }
    }
    evs.length = 0;
  }

  /* How strongly light shafts should show: the sun's place on screen (uv) and its nearness to the frame. */
  _sunScreen() {
    const s = U.uSunDir.value;
    if (s.y < 0.02) return 0;
    const v = new THREE.Vector3().copy(this.camera.position).addScaledVector(s, 1000).applyMatrix4(this.camera.matrixWorldInverse);
    if (v.z > -1) return 0;
    v.applyMatrix4(this.camera.projectionMatrix);
    this._sunUv = [v.x * 0.5 + 0.5, v.y * 0.5 + 0.5];
    return 1 - Math.min(1, Math.max(0, (Math.hypot(v.x, v.y) - 0.7) / 1.1));
  }

  render() {
    this.renderer.render(this.scene, this.camera, {
      seed: this.frame % 1024,
      flash: this.reduceMotion ? 0 : this.flash * (U.uMacro.value > 0.5 ? 0.5 : 0.9),
      rippleA: this.trans.active ? this.trans.ripple * 0.035 : 0,
      rippleR: this.trans.rippleR,
      rippleX: 0.5,
      rippleY: 0.5,
      lensWet: U.uMacro.value < 0.5 ? this.lensWet : 0,
      aoK: this.params.has('ao') ? Number(this.params.get('ao')) : U.uMacro.value < 0.5 ? 0.85 : 0.6,
      aoRadius: U.uMacro.value < 0.5 ? 7 : 260,
      dofK: this.reduceMotion || this.view === 'micro' ? 0 : this.view === 'macro' ? 1 : this.trans.dof,
      dofFocus: this.view === 'macro' ? this.camera.position.distanceTo(this.macro.target) : Math.max(60, this.trans.focus0 * Math.pow(400 / this.trans.focus0, this.trans.e)),
      motionK: this.reduceMotion || this.view !== 'micro' ? 0 : 0.8,
      dt: this.frameDt || 0.016,
      day: this.light ? this.light.day : 1,
      autoExposure: !this.params.has('noauto'),
      macro: U.uMacro.value,
      shaftK: U.uMacro.value < 0.5 && !this.reduceMotion ? this._sunScreen() * 0.45 : 0,
      sunX: this._sunUv ? this._sunUv[0] : 0.5,
      sunY: this._sunUv ? this._sunUv[1] : 0.5,
    });
  }

  /* Fast-forward the simulation by worldSeconds (weather + kernel in lockstep). */
  async advance(worldSeconds) {
    this._advancing = true;
    try {
      const n = Math.max(0, Math.round(worldSeconds / DT));
      for (let i = 0; i < n; i++) this._stepWorld();
      await this.sim.flush(true);
    } finally {
      this._advancing = false;
      this.accum = 0;
    }
    return this.sim.lastProbes;
  }

  waitFrames(n) {
    return new Promise((resolve) => {
      let left = Math.max(1, n);
      const step = () => {
        if (--left <= 0) resolve(this.frame);
        else this._frameWaiters.push(step);
      };
      this._frameWaiters.push(step);
    });
  }

  debugApi() {
    const g = this;
    return {
      get ready() {
        return g.ready;
      },
      get stats() {
        return g.renderer ? g.renderer.stats : null;
      },
      get probes() {
        return g.sim ? g.sim.lastProbes : {};
      },
      get error() {
        return g.error || (g.sim && g.sim.error) || null;
      },
      get view() {
        return g.view;
      },
      get scale() {
        return g.trans.active ? g.trans.scale : g.view === 'micro' ? 1 : SCALE;
      },
      setView(preset) {
        if (g.view === 'macro') g.macro.setPreset(preset, false);
      },
      macro(o) {
        const m = g.macro;
        if (o.target) m.goal.target.set(o.target[0], o.target[1], o.target[2]);
        if (o.az !== undefined) m.goal.az = o.az;
        if (o.el !== undefined) m.goal.el = o.el;
        if (o.dist !== undefined) m.goal.dist = o.dist * SCALE;
        if (o.snap) {
          m.target.copy(m.goal.target);
          m.az = m.goal.az;
          m.el = m.goal.el;
          m.dist = m.goal.dist;
        }
      },
      setTime(hour) {
        g.setHour(hour);
      },
      setSeason(doy) {
        g.setSeason(doy, true);
      },
      setTool(id) {
        g.tools.setTool(id);
      },
      enterMicro(routeId, opts) {
        return g.enterMicro(routeId, opts);
      },
      exitMicro(opts) {
        return g.exitMicro(opts);
      },
      advance(seconds) {
        return g.advance(seconds);
      },
      god: {
        async squeeze(cloudIndex, seconds, from) {
          const c = g.weather.clouds[cloudIndex];
          if (!c) throw new Error('no cloud ' + cloudIndex);
          const dtReal = DT / g.timeScale;
          const n = Math.round(seconds / dtReal);
          g._advancing = true;
          try {
            const t0 = from || 0;
            let told = false;
            for (let i = 0; i < n; i++) {
              const level = squeezeLevel(t0 + i * dtReal);
              g.weather.setSqueeze(c, level);
              if (!told && level > 0.02) {
                told = true;
                g.emit('squeeze', { cloud: c, level });
              }
              g._stepWorld();
            }
            g.weather.setSqueeze(c, 0);
            g.tools.debugHold = null;
            if (told) g.emit('squeezeEnd', c);
            await g.sim.flush(true);
          } finally {
            g._advancing = false;
            g.accum = 0;
          }
          return g.sim.lastProbes;
        },
        hold(cloudIndex, level) {
          const c = g.weather.clouds[cloudIndex];
          if (!c) return;
          g.weather.setSqueeze(c, level);
          g.tools.debugHold = level > 0 ? c : null;
        },
        bolt(x, z) {
          g.weather.strike(x === undefined ? 0 : x, z === undefined ? 0 : z);
        },
        gust(x0, z0, x1, z1) {
          g.weather.addGust(x0, z0, x1, z1, g.timeScale);
        },
        fog(x, z) {
          g.sim.addFog(x, z, 420, 0.8);
        },
        condense(x, z) {
          g.weather.condense(x, z, 0.6);
        },
      },
      waitFrames(n) {
        return g.waitFrames(n);
      },
      /* Mean value of each channel of the two simulation rasters. */
      debugTex() {
        const u = g.terrain.material.uniforms;
        const avg = (t) => {
          const d = t.image.data;
          const o = [0, 0, 0, 0];
          for (let i = 0; i < d.length; i += 4) for (let c = 0; c < 4; c++) o[c] += d[i + c];
          return o.map((v) => +(v / (d.length / 4)).toFixed(2));
        };
        return { A: avg(u.uSimA.value), B: avg(u.uSimB.value), macro: u.uMacro.value, autumn: u.uAutumn.value };
      },
      _game: g,
    };
  }
}
