/**
 * DualCountdown — Live countdown switcher between Gregorian New Year (1 Ene 2027)
 * and Chinese Lunar New Year of the Fire Goat (6 Feb 2027), plus Midnight Simulation.
 */

const MODES = {
  gregorian: {
    target: () => new Date(2027, 0, 1, 0, 0, 0),
    caption: 'Cuenta regresiva hacia el 1 de enero de 2027 · Medianoche local',
    reachedText: '¡El 2027 ya llegó! Celebra el nuevo ciclo con fuegos artificiales.'
  },
  lunar: {
    target: () => new Date(2027, 1, 6, 0, 0, 0),
    caption: 'Año de la Cabra de Fuego (丁未) · 6 de febrero de 2027 (Beijing UTC+8: 5 feb en América)',
    reachedText: '¡Feliz Año de la Cabra de Fuego (丁未 · 新年快乐)!'
  }
};

function pad(n) {
  return String(Math.max(0, Math.floor(n))).padStart(2, '0');
}

export class DualCountdown {
  constructor({ audio, skyEngine }) {
    this.audio = audio;
    this.skyEngine = skyEngine;
    this.mode = 'gregorian';
    this.prev = { days: null, hours: null, minutes: null, seconds: null };
    this.intervalId = null;
    this.simTimers = [];

    this.btnGregorian = document.getElementById('mode-gregorian');
    this.btnLunar = document.getElementById('mode-lunar');
    this.tzEl = document.getElementById('countdown-tz');
    this.captionEl = document.getElementById('countdown-caption');

    this.els = {
      days: document.getElementById('cd-days'),
      hours: document.getElementById('cd-hours'),
      minutes: document.getElementById('cd-minutes'),
      seconds: document.getElementById('cd-seconds')
    };

    this.overlay = document.getElementById('midnight-overlay');
    this.flashWrap = document.getElementById('midnight-flash-wrap');
    this.flashNum = document.getElementById('midnight-flash-num');
    this.messageWrap = document.getElementById('midnight-message');
    this.btnSimulate = document.getElementById('btn-simulate-midnight');
    this.btnCloseMidnight = document.getElementById('btn-close-midnight');

    this._init();
  }

  _init() {
    if (this.tzEl) {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Hora local';
      this.tzEl.textContent = tz.replace(/_/g, ' ');
    }

    this.btnGregorian?.addEventListener('click', () => this.setMode('gregorian'));
    this.btnLunar?.addEventListener('click', () => this.setMode('lunar'));
    this.btnSimulate?.addEventListener('click', () => this.simulateMidnight());
    this.btnCloseMidnight?.addEventListener('click', () => this.closeMidnightOverlay());

    this.overlay?.addEventListener('click', (e) => {
      if (e.target === this.overlay) this.closeMidnightOverlay();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.overlay && !this.overlay.hidden) {
        this.closeMidnightOverlay();
      }
    });

    this._update();
    this.intervalId = setInterval(() => this._update(), 1000);
  }

  setMode(mode) {
    if (!MODES[mode] || this.mode === mode) return;
    this.mode = mode;

    const isGreg = mode === 'gregorian';
    this.btnGregorian?.classList.toggle('is-active', isGreg);
    this.btnGregorian?.setAttribute('aria-selected', String(isGreg));
    this.btnLunar?.classList.toggle('is-active', !isGreg);
    this.btnLunar?.setAttribute('aria-selected', String(!isGreg));

    this.prev = { days: null, hours: null, minutes: null, seconds: null };
    this.audio?.playChime(isGreg ? 2 : 6);
    this._update();
  }

  _setDigit(key, value) {
    const el = this.els[key];
    if (!el) return;
    const str = pad(value);
    if (this.prev[key] !== str) {
      el.textContent = str;
      if (this.prev[key] !== null) {
        el.classList.remove('is-ticking');
        void el.offsetWidth; // trigger reflow for replay
        el.classList.add('is-ticking');
      }
      this.prev[key] = str;
    }
  }

  _update() {
    const config = MODES[this.mode];
    const target = config.target().getTime();
    const diff = target - Date.now();

    if (diff <= 0) {
      this._setDigit('days', 0);
      this._setDigit('hours', 0);
      this._setDigit('minutes', 0);
      this._setDigit('seconds', 0);
      if (this.captionEl) this.captionEl.textContent = config.reachedText;
      return;
    }

    const totalSec = Math.floor(diff / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const minutes = Math.floor((totalSec % 3600) / 60);
    const seconds = totalSec % 60;

    this._setDigit('days', days);
    this._setDigit('hours', hours);
    this._setDigit('minutes', minutes);
    this._setDigit('seconds', seconds);

    if (this.captionEl) this.captionEl.textContent = config.caption;
  }

  simulateMidnight() {
    if (!this.overlay) return;
    this._clearSimTimers();

    this.overlay.hidden = false;
    document.body.style.overflow = 'hidden';

    if (this.flashWrap) this.flashWrap.hidden = false;
    if (this.messageWrap) this.messageWrap.hidden = true;

    const showFlash = (num) => {
      if (!this.flashNum) return;
      this.flashNum.textContent = String(num);
      this.flashNum.style.animation = 'none';
      void this.flashNum.offsetWidth;
      this.flashNum.style.animation = '';
      this.audio?.playTick();
    };

    showFlash(3);

    this.simTimers.push(setTimeout(() => showFlash(2), 900));
    this.simTimers.push(setTimeout(() => showFlash(1), 1800));
    this.simTimers.push(setTimeout(() => {
      if (this.flashWrap) this.flashWrap.hidden = true;
      if (this.messageWrap) this.messageWrap.hidden = false;

      this.audio?.playGong();
      this.skyEngine?.triggerGrandFinale(7000);
      for (let i = 0; i < 4; i += 1) {
        this.skyEngine?.spawnCelebrationLantern(i % 2 === 0 ? 'hsl(40, 88%, 64%)' : 'hsl(12, 82%, 54%)');
      }
      this.btnCloseMidnight?.focus();
    }, 2700));
  }

  closeMidnightOverlay() {
    this._clearSimTimers();
    if (this.overlay) this.overlay.hidden = true;
    document.body.style.overflow = '';
    this._update();
  }

  _clearSimTimers() {
    for (const id of this.simTimers) clearTimeout(id);
    this.simTimers = [];
  }
}
