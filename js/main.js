/**
 * main.js — Application orchestrator for Año Nuevo 2027 (Cabra de Fuego · 丁未).
 */

import { CeremonialAudio } from './audio.js';
import { SkyCanvasEngine } from './fireworks.js';
import { DualCountdown } from './countdown.js';
import { ZodiacExplorer } from './zodiac.js';
import { HongbaoGallery } from './hongbao.js';
import { WishLanternWall } from './lanterns.js';

const ELEMENTS_DATA = {
  madera: {
    badge: 'Fase Generadora · 甲 / 乙',
    title: 'Madera (Mù)',
    hanzi: '木',
    copy: 'Nutre directamente al Fuego de 2027. Simboliza crecimiento orgánico, visión a futuro, flexibilidad ética y el ímpetu de la primavera que alimenta proyectos nuevos.',
    season: 'Primavera',
    relation: 'Alimenta al Fuego Yin',
    color: 'Verde jade y bambú'
  },
  fuego: {
    badge: 'Fase Regente de 2027 · 丁',
    title: 'Fuego Yin (Huǒ)',
    hanzi: '火',
    copy: 'Representa el calor interior, la inspiración estética, la lucidez y el afecto sincero. En 2027 alimenta la energía de la Tierra de la Cabra, creando un puente fértil entre imaginación y proyectos reales.',
    season: 'Verano',
    relation: 'Núcleo del año',
    color: 'Cinabrio y oro'
  },
  tierra: {
    badge: 'Base de la Cabra · 未',
    title: 'Tierra (Tǔ)',
    hanzi: '土',
    copy: 'La Cabra guarda Tierra en su rama terrestre. Recibe la luz del Fuego Yin para volverse fértil, estable y acogedora: ideal para cimentar acuerdos, hogares y vocaciones duraderas.',
    season: 'Fin de verano',
    relation: 'Recibe luz del Fuego',
    color: 'Ámbar y crema'
  },
  metal: {
    badge: 'Fase de Precisión · 庚 / 辛',
    title: 'Metal (Jīn)',
    hanzi: '金',
    copy: 'En 2027 el Fuego Yin templa y pule al Metal con delicadeza. Favorece la maestría artesanal, el criterio riguroso y la transformación de ideas en resultados medibles.',
    season: 'Otoño',
    relation: 'Templado por el Fuego',
    color: 'Oro pálido y marfil'
  },
  agua: {
    badge: 'Fase de Sabiduría · 壬 / 癸',
    title: 'Agua (Shuǐ)',
    hanzi: '水',
    copy: 'Equilibra la calidez del año con serenidad, reflexión y fluidez emocional. Invita a escuchar con atención para convertir la pasión en decisiones sabias y equilibradas.',
    season: 'Invierno',
    relation: 'Equilibra al Fuego',
    color: 'Obsidiana y azul profundo'
  }
};

function setupFiveElements(audio) {
  const buttons = Array.from(document.querySelectorAll('.element-btn'));
  const badgeEl = document.getElementById('el-badge');
  const titleEl = document.getElementById('el-title');
  const hanziEl = document.getElementById('el-hanzi');
  const copyEl = document.getElementById('el-copy');
  const seasonEl = document.getElementById('el-season');
  const relationEl = document.getElementById('el-relation');
  const colorEl = document.getElementById('el-color');

  const select = (key, withSound = true) => {
    const info = ELEMENTS_DATA[key];
    if (!info) return;

    buttons.forEach((btn, idx) => {
      const active = btn.dataset.element === key;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
      if (active && withSound) audio.playChime(idx + 1);
    });

    if (badgeEl) badgeEl.textContent = info.badge;
    if (titleEl) titleEl.textContent = info.title;
    if (hanziEl) hanziEl.textContent = info.hanzi;
    if (copyEl) copyEl.textContent = info.copy;
    if (seasonEl) seasonEl.textContent = info.season;
    if (relationEl) relationEl.textContent = info.relation;
    if (colorEl) colorEl.textContent = info.color;
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => select(btn.dataset.element, true));
  });
}

function setupHeaderAndNav() {
  const header = document.getElementById('site-header');
  const nav = document.getElementById('site-nav');
  const toggleBtn = document.getElementById('btn-nav-toggle');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  const updateScroll = () => {
    header?.classList.toggle('is-scrolled', window.scrollY > 36);
  };
  updateScroll();
  window.addEventListener('scroll', updateScroll, { passive: true });

  toggleBtn?.addEventListener('click', () => {
    const isOpen = nav?.classList.toggle('is-open');
    toggleBtn.setAttribute('aria-expanded', String(Boolean(isOpen)));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      nav?.classList.remove('is-open');
      toggleBtn?.setAttribute('aria-expanded', 'false');
    });
  });

  // Highlight active anchor section on scroll
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === id);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }
}

function setupScrollReveals() {
  const targets = document.querySelectorAll('[data-reveal], [data-stroke]');
  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
  );

  targets.forEach((el) => observer.observe(el));
}

function setupEmberCursor() {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let lastSpawn = 0;
  document.addEventListener(
    'pointermove',
    (e) => {
      const now = performance.now();
      if (now - lastSpawn < 55) return;
      lastSpawn = now;

      const ember = document.createElement('span');
      ember.className = 'cursor-ember';
      ember.style.left = `${e.clientX}px`;
      ember.style.top = `${e.clientY}px`;
      ember.style.setProperty('--ex', `${(Math.random() - 0.5) * 24}px`);
      document.body.appendChild(ember);
      ember.addEventListener('animationend', () => ember.remove());
    },
    { passive: true }
  );
}

document.addEventListener('DOMContentLoaded', () => {
  const audio = new CeremonialAudio();
  const canvas = document.getElementById('sky-canvas');

  const skyEngine = new SkyCanvasEngine(canvas, {
    onBurst: (intensity) => audio.playFireworkPop(intensity)
  });

  // Launch a welcoming golden firework shortly after load
  setTimeout(() => {
    skyEngine.launchRocketAt(window.innerWidth * 0.65, window.innerHeight * 0.24, {
      palette: 'gold',
      pattern: 'chrysanthemum',
      intensity: 0.9
    });
  }, 650);

  // Audio toggle control
  const audioBtn = document.getElementById('btn-audio-toggle');
  const iconOff = document.getElementById('icon-audio-off');
  const iconOn = document.getElementById('icon-audio-on');
  audioBtn?.addEventListener('click', () => {
    const enabled = audio.toggle();
    audioBtn.setAttribute('aria-pressed', String(enabled));
    audioBtn.setAttribute('aria-label', enabled ? 'Silenciar sonido ceremonial' : 'Activar sonido ceremonial');
    audioBtn.title = enabled ? 'Sonido ceremonial (activo)' : 'Sonido ceremonial (silenciado)';
    if (iconOff) iconOff.toggleAttribute('hidden', enabled);
    if (iconOn) iconOn.toggleAttribute('hidden', !enabled);
  });

  // Grand Finale button (header) & Salvo button (hero)
  const triggerFinale = () => {
    audio.playGong();
    skyEngine.triggerGrandFinale(5200);
  };
  document.getElementById('btn-grand-finale')?.addEventListener('click', triggerFinale);
  document.getElementById('btn-launch-salvo')?.addEventListener('click', () => {
    skyEngine.launchRocketAt(window.innerWidth * 0.3, window.innerHeight * 0.28, { palette: 'cinnabar', pattern: 'chrysanthemum', intensity: 0.95 });
    skyEngine.launchRocketAt(window.innerWidth * 0.55, window.innerHeight * 0.2, { palette: 'gold', pattern: 'willow', intensity: 1.0 });
    skyEngine.launchRocketAt(window.innerWidth * 0.78, window.innerHeight * 0.3, { palette: 'imperial', pattern: 'ring', intensity: 0.9 });
  });

  // Click on Hero sky area to launch fireworks exactly where clicked
  const hero = document.getElementById('hero');
  hero?.addEventListener('click', (e) => {
    if (e.target.closest('button, a, input, textarea, label, .countdown-module, .emblem-frame')) {
      return;
    }
    skyEngine.launchRocketAt(e.clientX, e.clientY, { intensity: 0.9 });
  });

  // Initialize feature modules
  new DualCountdown({ audio, skyEngine });
  new ZodiacExplorer({ audio });
  new HongbaoGallery({ audio });
  new WishLanternWall({ audio, skyEngine });

  setupFiveElements(audio);
  setupHeaderAndNav();
  setupScrollReveals();
  setupEmberCursor();
});
