// Guidance and narrative. Hints appear once each (remembered in
// localStorage, wrapped in try/catch), one at a time, anchored to the thing
// they are about. Narrative lines are rate-limited so they never pile up.

const KEY = 'shanhe.seen.v1';

export class Story {
  constructor(game) {
    this.g = game;
    this.seen = {};
    try {
      this.seen = JSON.parse(window.localStorage.getItem(KEY) || '{}') || {};
    } catch (e) {
      this.seen = {};
    }
    this.enabled = !game.params.has('nointro');
    this.narrative = true;
    this.start = 0;
    this.idle = 0;
    this.lastLine = -99;
    this.lineTimes = [];
    this.hintBusy = 0;
    this.grabbed = false;
    this.grabT = 0;
    this.squeezed = false;
    this.squeezeT = 0;
    this.releasedAt = -99;
    this.orbited = false;
    this.everEntered = false;
    this.microT = 0;
    this.peakQ = 0;
    this.peakDone = false;
    this.peakPending = false;
    this.squeezeInfo = null;
    this.cloud = null;
    this.rainTold = false;
    game.on((type, data) => this._on(type, data));
  }

  _save() {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(this.seen));
    } catch (e) {
      /* private mode: hints simply come back next time */
    }
  }

  resetHints() {
    this.seen = {};
    this._save();
    this.enabled = true;
    this.idle = 0;
    this.start = this.g.realTime;
  }

  _screen(p) {
    const v = this.g.hud._project(p);
    return { x: Math.min(this.g.renderer.cssW - 90, Math.max(90, v.x)), y: Math.min(this.g.renderer.cssH - 60, Math.max(110, v.y - 46)) };
  }

  _hint(key, pos, secs, urgent) {
    const now = this.g.realTime;
    if (!this.enabled || this.seen[key] || (!urgent && now < this.hintBusy)) return false;
    this.seen[key] = 1;
    this._save();
    this.hintBusy = now + (secs || 5) + 1;
    const s = pos ? this._screen(pos) : { x: this.g.renderer.cssW / 2, y: this.g.renderer.cssH * 0.4 };
    this.g.hud.hint(key, s.x, s.y, secs);
    return true;
  }

  _line(key, vars, action) {
    if (!this.narrative) return false;
    const now = this.g.realTime;
    if (now - this.lastLine < 5) return false;
    this.lineTimes = this.lineTimes.filter((t) => now - t < 30);
    if (this.lineTimes.length >= 3) return false;
    this.lastLine = now;
    this.lineTimes.push(now);
    this.g.hud.line(key, vars, action);
    return true;
  }

  _ago(sec) {
    const a = this.g.i18n.s.story.ago;
    if (sec < 5) return a.now;
    if (sec < 90) return a.sec.replace('{n}', String(Math.round(sec)));
    return a.min.replace('{n}', String(Math.round(sec / 60)));
  }

  _on(type, data) {
    const g = this.g;
    if (type === 'input') {
      this.idle = 0;
      if (data === 'orbit') this.orbited = true;
    } else if (type === 'grab') {
      this.grabbed = true;
      this.grabT = g.realTime;
      this.squeezed = false;
      this.cloud = data;
      this.idle = 0;
    } else if (type === 'squeeze') {
      if (data.level > 0.02 && !this.squeezed) {
        this.squeezed = true;
        this.squeezeT = g.realTime;
        this.peakQ = 0;
        this.peakDone = false;
        this.rainTold = false;
        this.squeezeInfo = { t: g.realTime, z: data.cloud.z };
      }
    } else if (type === 'squeezeEnd') {
      const dur = g.realTime - this.squeezeT;
      if (this.squeezed && dur > 0.4 && dur < 8 && data) this._hint('squeezeLonger', { x: data.x, y: data.base + data.thick, z: data.z }, 5);
      this.squeezed = false;
      this.grabbed = false;
      this.releasedAt = g.realTime;
    } else if (type === 'release') {
      this.grabbed = false;
      this.releasedAt = g.realTime;
    } else if (type === 'bolt') {
      this._line('story.bolt');
    } else if (type === 'season') {
      this._line('story.season');
    } else if (type === 'regime') {
      this._line('story.weather');
    } else if (type === 'dry') {
      this._hint('cloudDry', null, 5);
    } else if (type === 'view') {
      if (data === 'micro') {
        this.microT = 0;
        this.everEntered = true;
        this._hint('micro', null, 7, true);
      }
    } else if (type === 'exit') {
      this._hint('here', data, 6, true);
    }
  }

  update(dt) {
    const g = this.g;
    const now = g.realTime;
    if (!this.start) this.start = now;
    this.idle += dt;

    if (g.view === 'macro') {
      if (this.idle > 6 && !this.grabbed) {
        const hero = g.weather.clouds.find((c) => c.hero) || g.weather.clouds[0];
        if (hero) this._hint('dragCloud', { x: hero.x, y: hero.base + hero.thick * 0.5, z: hero.z }, 5);
        if (this.seen.dragCloud) this.idle = 0;
      }
      if (this.grabbed && !this.squeezed && now - this.grabT > 4) {
        const c = this.cloud;
        if (c) this._hint('holdStill', { x: c.x, y: c.base + c.thick * 0.6, z: c.z }, 5);
        this.grabT = now + 8;
      }
      if (!this.orbited && now - this.releasedAt > 3 && now - this.releasedAt < 6) this._hint('orbit', null, 5);
      if (!this.everEntered && now - this.start > 150 && this.idle > 2) this._hint('enter', { x: 0, y: 1900, z: 0 }, 7);
    }

    /* The causal chain, told as it happens. */
    const probe = g.probes && g.probes['yosemite-falls'];
    const c = this.cloud;
    if (c && this.squeezed && !this.rainTold && c.fall >= 0.98) {
      this.rainTold = true;
      this._line('story.rain');
    }
    if (probe && this.squeezeInfo && now - this.squeezeInfo.t < 400) {
      const q = probe.q;
      if (q > this.peakQ) this.peakQ = q;
      if (!this.seen.flow && q > 0.25 && q < 1 && this._line('story.flow', null, () => g.macro.setPreset('falls', false))) {
        this.seen.flow = 1;
        this._save();
      }
      if (!this.seen.woke && q >= 1 && this._line('story.woke')) {
        this.seen.woke = 1;
        this._save();
      }
      if (!this.peakDone && this.peakQ >= 2.5 && q < this.peakQ * 0.97) {
        this.peakDone = true;
        this.peakQ = -1;
        const foot = g.world.meta.waterfalls.list.find((w) => w.id === 'yosemite-falls').foot;
        g.hud.showEnter({ x: foot.x, y: foot.y + 30, z: foot.z });
        this.peakPending = true;
      }
    }
    if (this.peakPending && this._line('story.peak')) this.peakPending = false;

    /* Provenance: in the tank, once the water has had a few seconds to arrive. */
    if (g.view === 'micro') {
      this.microT += dt;
      if (this.microT > 5 && !this.seen.prov && probe && this.squeezeInfo) {
        const share = probe.godShareFoot;
        if (share > 0.15) {
          const where = this.squeezeInfo.z < -1200 ? 'n' : this.squeezeInfo.z > 1200 ? 's' : 'v';
          const w = g.i18n.s.story.where[where];
          const said = this._line('story.prov', { p: Math.round(share * 100), t: this._ago(now - this.squeezeInfo.t), where: w });
          if (said) {
            this.seen.prov = 1;
            this._save();
          }
        }
      }
    }
  }
}
