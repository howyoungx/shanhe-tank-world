// The interface: exhibit label, tool tray, narrative line, hints, markers,
// the in-tank controls, settings, help and about.

import * as THREE from 'three';
import { ICONS } from './icons.js';
import { TOOLS } from '../god/tools.js';
import { SCALE } from '../core/config.js';
import { solarTerm, SOLAR_TERMS, dayToDate, MONTHS_EN } from '../world/sun.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export class Hud {
  constructor(game) {
    this.g = game;
    this.i18n = game.i18n;
    this.cache = {};
    this.trayShown = false;
    this.lineTimer = 0;
    this.hintTimer = 0;
    this.toastTimer = 0;
    this.tipOn = false;
    this.enterPos = null;
    this.herePos = null;
    this.hereTimer = 0;
    this.qHist = [];
    this._v = new THREE.Vector3();
    const root = $('ui');
    root.innerHTML =
      '<div id="label" class="card fade"><div class="date" id="l-date"></div><div class="row"><span id="l-time"></span><span id="l-rate"></span></div>' +
      '<div class="flow"><span class="name" id="l-fall"></span><span class="q" id="l-q"></span><span class="unit">m³/s</span><span id="l-trend"></span></div></div>' +
      '<div id="corner" class="fade"><button id="b-help">' + ICONS.help + '</button><button id="b-gear">' + ICONS.gear + '</button></div>' +
      '<div id="tray" class="card fade">' + TOOLS.map((t) => '<button data-tool="' + t + '">' + ICONS[t] + '<span></span></button>').join('') + '</div>' +
      '<div id="line" class="fade"></div><div id="hint" class="card fade"></div><div id="scale" class="fade"></div>' +
      '<div id="tip" class="card fade"></div><div id="toast" class="card fade"></div>' +
      '<div id="marker-enter" class="marker hidden"><span></span><i class="dot"></i></div>' +
      '<div id="marker-here" class="marker hidden">' + ICONS.person + '<span></span></div>' +
      '<div id="micro" class="card hidden"><span class="route" id="m-route"></span>' +
      '<button id="m-boost">' + ICONS.fast + '<span></span></button><button id="m-ff">' + ICONS.next + '<span></span></button>' +
      '<button id="m-next">' + ICONS.next + '<span></span></button><button id="m-exit">' + ICONS.exit + '<span></span></button></div>' +
      '<svg id="arc" class="hidden" viewBox="0 0 46 46"><circle class="bg" cx="23" cy="23" r="19"/><circle class="fg" cx="23" cy="23" r="19" stroke-dasharray="119.4" stroke-dashoffset="119.4"/></svg>' +
      '<div id="panel" class="hidden"><div class="box card"><button class="close" id="p-close">' + ICONS.close + '</button><div id="p-body"></div></div></div>' +
      '<div id="debug" class="hidden"></div><div id="intro" class="hidden"></div>';

    $('b-help').addEventListener('click', () => this.panel('help'));
    $('b-gear').addEventListener('click', () => this.panel('settings'));
    $('p-close').addEventListener('click', () => this.closePanel());
    $('panel').addEventListener('click', (e) => {
      if (e.target === $('panel')) this.closePanel();
    });
    for (const b of root.querySelectorAll('#tray button')) b.addEventListener('click', () => this.g.tools.setTool(b.dataset.tool));
    $('marker-enter').addEventListener('click', () => {
      if (this.enterPos) this.g.emit('wantEnter', this.enterPos);
    });
    const hold = (id, on, off) => {
      const el = $(id);
      const a = (e) => {
        e.preventDefault();
        on();
      };
      const b = () => off();
      el.addEventListener('pointerdown', a);
      el.addEventListener('pointerup', b);
      el.addEventListener('pointerleave', b);
      el.addEventListener('pointercancel', b);
    };
    hold('m-boost', () => (this.g.boost = true), () => (this.g.boost = false));
    hold('m-ff', () => (this.g.fastForward = true), () => (this.g.fastForward = false));
    $('m-next').addEventListener('click', () => this.g.nextRoute());
    $('m-exit').addEventListener('click', () => this.g.exitMicro());
    $('line').addEventListener('click', () => {
      if (this.lineAction) this.lineAction();
    });
    this.relabel();
    this._show('label', true);
    if (this.g.params.has('debug')) $('debug').classList.remove('hidden');
  }

  _set(id, html) {
    if (this.cache[id] === html) return;
    this.cache[id] = html;
    $(id).innerHTML = html;
  }

  _show(id, on) {
    const el = $(id);
    if (el.classList.contains('on') !== on) el.classList.toggle('on', on);
  }

  dateText(doy) {
    const d = dayToDate(doy);
    const term = SOLAR_TERMS[solarTerm(doy)];
    if (this.i18n.lang === 'zh') return d.month + 1 + '月' + d.day + '日 · ' + term[1];
    return MONTHS_EN[d.month] + ' ' + d.day + ' · ' + term[2];
  }

  /* All static text, re-applied when the language changes. */
  relabel() {
    const t = (k) => this.i18n.t(k);
    document.documentElement.lang = this.i18n.lang === 'zh' ? 'zh-CN' : 'en';
    document.title = t('title');
    $('l-fall').textContent = t('fall');
    for (const b of $('tray').querySelectorAll('button')) {
      b.querySelector('span').textContent = t('tools.' + b.dataset.tool);
      b.setAttribute('aria-label', t('tools.' + b.dataset.tool));
    }
    $('b-help').setAttribute('aria-label', t('help.title'));
    $('b-gear').setAttribute('aria-label', t('settings.title'));
    $('marker-enter').querySelector('span').textContent = t('marker.enter');
    $('marker-here').querySelector('span').textContent = t('hint.here');
    $('m-boost').querySelector('span').textContent = t('micro.boost');
    $('m-ff').querySelector('span').textContent = t('micro.ff');
    $('m-next').querySelector('span').textContent = t('micro.next');
    $('m-exit').querySelector('span').textContent = t('micro.exit');
    this.cache = {};
    if (this.panelKind) this.panel(this.panelKind);
    if (this.hintKey) $('hint').textContent = t('hint.' + this.hintKey);
    if (this.lineKey) this.line(this.lineKey, this.lineVars, this.lineAction);
    if (this.toastKey) $('toast').textContent = t(this.toastKey);
  }

  showTray() {
    if (this.trayShown) return;
    this.trayShown = true;
    this._show('tray', true);
    this._show('corner', true);
  }

  setTool(id) {
    for (const b of $('tray').querySelectorAll('button')) b.classList.toggle('on', b.dataset.tool === id);
  }

  /* A narrative line at the bottom; action makes it clickable. */
  line(key, vars, action) {
    this.lineKey = key;
    this.lineVars = vars;
    this.lineAction = action || null;
    const el = $('line');
    el.textContent = this.i18n.t(key, vars);
    el.style.pointerEvents = action ? 'auto' : 'none';
    el.style.cursor = action ? 'pointer' : 'default';
    this._show('line', true);
    this.lineTimer = key === 'story.prov' ? 9 : 6;
  }

  hint(key, x, y, secs) {
    this.hintKey = key;
    const el = $('hint');
    el.textContent = this.i18n.t('hint.' + key);
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    this._show('hint', true);
    this.hintTimer = secs || 5;
  }

  toast(key) {
    this.toastKey = key;
    $('toast').textContent = this.i18n.t(key);
    this._show('toast', true);
    this.toastTimer = 3.5;
  }

  dateTip(tip) {
    const el = $('tip');
    if (!tip) {
      this.tipOn = false;
      this._show('tip', false);
      return;
    }
    this.tipOn = true;
    el.textContent = this.dateText(tip.doy);
    el.style.left = tip.x + 'px';
    el.style.top = Math.max(70, tip.y) + 'px';
    this._show('tip', true);
  }

  showEnter(pos) {
    this.enterPos = pos;
    $('marker-enter').classList.remove('hidden');
  }

  hideEnter() {
    this.enterPos = null;
    $('marker-enter').classList.add('hidden');
  }

  showHere(pos) {
    this.herePos = pos;
    this.hereTimer = 18;
    $('marker-here').classList.remove('hidden');
  }

  _project(p) {
    const v = this._v.set(p.x, p.y, p.z).project(this.g.camera);
    const w = this.g.renderer.cssW;
    const h = this.g.renderer.cssH;
    return { x: (v.x * 0.5 + 0.5) * w, y: (1 - (v.y * 0.5 + 0.5)) * h, ok: v.z < 1 && v.z > -1 };
  }

  update(dt) {
    const g = this.g;
    const t = (k) => this.i18n.t(k);
    const doy = g.previewDoy || g.doy;
    this._set('l-date', esc(this.dateText(doy)));
    const hh = Math.floor(g.hour);
    const mm = Math.floor((g.hour - hh) * 60);
    this._set('l-time', (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm);
    this._set('l-rate', g.paused ? t('paused') : '×' + g.timeScale);
    $('label').classList.toggle('paused', g.paused);
    const probe = g.probes && g.probes['yosemite-falls'];
    const q = probe ? probe.q : 0;
    this._set('l-q', q >= 10 ? q.toFixed(1) : q.toFixed(2));
    this.qHist.push({ t: g.realTime, q });
    while (this.qHist.length && g.realTime - this.qHist[0].t > 2) this.qHist.shift();
    const old = this.qHist[0].q;
    const trend = q > old * 1.08 + 0.01 ? 'up' : q < old * 0.92 - 0.01 ? 'down' : 'flat';
    this._set('l-trend', ICONS[trend]);

    if (this.lineTimer > 0 && (this.lineTimer -= dt) <= 0) this._show('line', false);
    if (this.hintTimer > 0 && (this.hintTimer -= dt) <= 0) {
      this._show('hint', false);
      this.hintKey = null;
    }
    if (this.toastTimer > 0 && (this.toastTimer -= dt) <= 0) this._show('toast', false);

    /* Markers follow their world positions. */
    for (const [id, pos] of [['marker-enter', this.enterPos], ['marker-here', this.herePos]]) {
      if (!pos) continue;
      const s = this._project(pos);
      const el = $(id);
      el.style.left = s.x + 'px';
      el.style.top = s.y + 'px';
      el.style.visibility = s.ok && g.view === 'macro' ? 'visible' : 'hidden';
    }
    if (this.hereTimer > 0 && (this.hereTimer -= dt) <= 0) {
      this.herePos = null;
      $('marker-here').classList.add('hidden');
    }

    /* Progress arc, kept clear of the fingertip. */
    const arc = g.tools.arc;
    const el = $('arc');
    if (arc.kind && arc.value > 0.01) {
      el.classList.remove('hidden');
      el.style.left = arc.x + 'px';
      el.style.top = arc.y - 79 + 'px';
      el.querySelector('.fg').setAttribute('stroke-dashoffset', (119.4 * (1 - arc.value)).toFixed(1));
    } else if (!el.classList.contains('hidden')) {
      el.classList.add('hidden');
    }

    const sc = $('scale');
    if (g.trans.active) {
      const n = Math.max(1, Math.round(g.trans.scale));
      this._set('scale', '1 : ' + (n >= 1000 ? Math.floor(n / 1000) + ' ' + String(n % 1000).padStart(3, '0') : String(n)));
      this._show('scale', true);
    } else {
      this._show('scale', false);
    }

    const micro = g.view === 'micro';
    $('micro').classList.toggle('hidden', !micro);
    if (micro) {
      const r = g.routes.find((x) => x.id === g.routeId);
      this._set('m-route', esc(this.i18n.lang === 'zh' ? r.zh : r.en));
    }
    if (this.trayShown) $('tray').style.visibility = micro ? 'hidden' : 'visible';

    if (g.params.has('debug')) {
      const s = g.renderer.stats;
      this._set('debug', s.fps.toFixed(0) + ' fps  ' + s.frameMs.toFixed(1) + ' ms\n' + s.drawCalls + ' calls  ' + (s.triangles / 1000).toFixed(0) + 'k tris\nscale ' + s.renderScale.toFixed(2) + '  ' + s.quality + '\nsim ' + g.sim.pending + ' pending');
    }
  }

  /* --- panels ---------------------------------------------------------- */

  closePanel() {
    this.panelKind = null;
    $('panel').classList.add('hidden');
  }

  panel(kind) {
    this.panelKind = kind;
    const t = (k) => this.i18n.t(k);
    const s = this.g.settings;
    let h = '';
    if (kind === 'settings') {
      const seg = (key, opts) => '<div class="seg" data-key="' + key + '">' + opts.map((o) => '<button data-v="' + o[0] + '"' + (String(s[key]) === String(o[0]) ? ' class="on"' : '') + '>' + esc(o[1]) + '</button>').join('') + '</div>';
      h = '<h2>' + esc(t('settings.title')) + '</h2>' +
        '<div class="opt"><span>' + esc(t('settings.lang')) + '</span>' + seg('lang', [['zh', '中文'], ['en', 'English']]) + '</div>' +
        '<div class="opt"><span>' + esc(t('settings.quality')) + '</span>' + seg('quality', [['auto', t('settings.qauto')], ['low', t('settings.qlow')], ['medium', t('settings.qmedium')], ['high', t('settings.qhigh')]]) + '</div>' +
        '<div class="opt"><span>' + esc(t('settings.fps')) + '</span>' + seg('fps', [[0, t('settings.fpsoff')], [30, '30'], [60, '60']]) + '</div>' +
        '<div class="opt"><span>' + esc(t('settings.mute')) + '</span>' + seg('mute', [[0, t('settings.narrativeOff')], [1, t('settings.narrativeOn')]]) + '</div>' +
        '<div class="opt"><span>' + esc(t('settings.narrative')) + '</span>' + seg('narrative', [[1, t('settings.narrativeOn')], [0, t('settings.narrativeOff')]]) + '</div>' +
        '<div class="opt"><span>' + esc(t('settings.motion')) + '</span>' + seg('motion', [[0, t('settings.motionOff')], [1, t('settings.motionOn')]]) + '</div>' +
        '<div class="opt"><span></span><div class="seg"><button class="act" data-act="hints">' + esc(t('settings.hints')) + '</button><button class="act" data-act="about">' + esc(t('settings.about')) + '</button></div></div>';
    } else if (kind === 'help') {
      const rows = this.i18n.s.help.rows;
      h = '<h2>' + esc(t('help.title')) + '</h2><table><tr><th>' + this.i18n.s.help.head.map(esc).join('</th><th>') + '</th></tr>' +
        rows.map((r) => '<tr><td>' + r.map(esc).join('</td><td>') + '</td></tr>').join('') + '</table>';
    } else {
      const meta = this.g.world.meta;
      const lang = this.i18n.lang;
      const attr = meta.attribution[lang] || meta.attribution.en;
      h = '<h2>' + esc(t('about.title')) + '</h2>' +
        '<p><b>' + esc(t('about.data')) + '</b><br>' + esc(attr) + '</p>' +
        '<p><b>' + esc(t('about.sim')) + '</b><br>' + esc(lang === 'zh'
          ? '降水、积雪、下渗与汇流在 Web Worker 里按真实高程和 D8 流向计算；同一套常数用于所有降雨。'
          : 'Rain, snow, infiltration and runoff are computed in a Web Worker on the real elevations and D8 flow directions; every rain uses the same constants.') + '</p>' +
        '<p><b>' + esc(t('about.tech')) + '</b><br>' + esc(lang === 'zh' ? 'Vite · three.js · WebGL2 · Web Audio。运行时不请求任何外部资源。' : 'Vite, three.js, WebGL2, Web Audio. No external requests at run time.') + '</p>';
    }
    $('p-body').innerHTML = h;
    $('panel').classList.remove('hidden');
    for (const b of $('p-body').querySelectorAll('.seg[data-key] button')) {
      b.addEventListener('click', () => {
        const key = b.parentElement.dataset.key;
        let v = b.dataset.v;
        if (key === 'fps' || key === 'mute' || key === 'narrative' || key === 'motion') v = Number(v);
        this.g.setSetting(key, v);
        this.panel(kind);
      });
    }
    for (const b of $('p-body').querySelectorAll('button[data-act]')) {
      b.addEventListener('click', () => {
        if (b.dataset.act === 'about') this.panel('about');
        else {
          this.g.story.resetHints();
          this.closePanel();
        }
      });
    }
  }

  /* The opening: black, then the spotlight comes up. Tap to skip. */
  intro(onDone) {
    const el = $('intro');
    if (this.g.params.has('nointro')) {
      onDone();
      return;
    }
    el.classList.remove('hidden');
    el.addEventListener('pointerdown', () => finish(), { once: true });
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      el.classList.add('lift');
      setTimeout(() => el.classList.add('hidden'), 2600);
      onDone();
    };
    setTimeout(() => el.classList.add('lift'), 1400);
    setTimeout(finish, 3200);
  }
}

export { SCALE };
