/**
 * WishLanternWall — Interactive Wish Lanterns (孔明灯) persisted in localStorage.
 * Pre-seeds 5 poetic Spanish wishes and lets users release new glowing lanterns.
 */

const STORAGE_KEY = 'anio_nuevo_2027_wishes';

const DEFAULT_WISHES = [
  {
    id: 'seed-1',
    author: 'Camila R.',
    text: 'Que el Fuego Yin de 2027 ilumine nuevos comienzos y llene de calma nuestro hogar.',
    theme: 'gold',
    isSeed: true,
    x: 20, y: 34, scale: 0.96, dur: 9.2, delay: -1.2
  },
  {
    id: 'seed-2',
    author: 'Mateo L.',
    text: 'Salud para mi familia, proyectos valientes y muchas risas alrededor de la mesa.',
    theme: 'crimson',
    isSeed: true,
    x: 50, y: 24, scale: 1.08, dur: 10.6, delay: -3.5
  },
  {
    id: 'seed-3',
    author: 'Sofía V.',
    text: 'Paciencia para aprender, claridad para decidir y corazón abierto para crear belleza.',
    theme: 'jade',
    isSeed: true,
    x: 78, y: 36, scale: 0.94, dur: 8.8, delay: -2.1
  },
  {
    id: 'seed-4',
    author: 'Diego P.',
    text: 'Que nunca nos falte luz en la noche ni amigos sinceros con quienes celebrar el alba.',
    theme: 'gold',
    isSeed: true,
    x: 34, y: 58, scale: 0.88, dur: 11.4, delay: -5.0
  },
  {
    id: 'seed-5',
    author: 'Elena S.',
    text: '三阳开泰: que este Año de la Cabra de Fuego nos encuentre unidos, fuertes y en paz.',
    theme: 'crimson',
    isSeed: true,
    x: 66, y: 60, scale: 0.9, dur: 9.8, delay: -0.7
  }
];

const THEME_COLORS = {
  gold: 'hsl(38, 86%, 62%)',
  crimson: 'hsl(12, 82%, 54%)',
  jade: 'hsl(166, 56%, 48%)'
};

export class WishLanternWall {
  constructor({ audio, skyEngine }) {
    this.audio = audio;
    this.skyEngine = skyEngine;

    this.stage = document.getElementById('lantern-stage');
    this.itemsWrap = document.getElementById('lantern-sky-items');
    this.countLabel = document.getElementById('lantern-count');

    this.popover = document.getElementById('lantern-popover');
    this.popAuthor = document.getElementById('popover-author');
    this.popText = document.getElementById('popover-text');
    this.btnDelete = document.getElementById('btn-delete-lantern');
    this.btnClosePop = document.getElementById('btn-close-popover');

    this.form = document.getElementById('wish-form');
    this.authorInput = document.getElementById('wish-author');
    this.textInput = document.getElementById('wish-text');
    this.counterEl = document.getElementById('wish-counter');
    this.feedbackEl = document.getElementById('wish-feedback');

    this.wishes = this._loadWishes();
    this.activeWishId = null;

    this._init();
  }

  _loadWishes() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Fallback to defaults if storage unavailable
    }
    return DEFAULT_WISHES.map((w) => ({ ...w }));
  }

  _saveWishes() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.wishes));
    } catch {
      // Ignore quota/storage errors
    }
  }

  _init() {
    this._renderAll();

    this.textInput?.addEventListener('input', () => {
      const len = this.textInput.value.length;
      if (this.counterEl) this.counterEl.textContent = `${len} / 140`;
    });

    this.form?.addEventListener('submit', (e) => {
      e.preventDefault();
      this._handleSubmit();
    });

    this.btnClosePop?.addEventListener('click', () => this._closePopover());
    this.btnDelete?.addEventListener('click', () => this._deleteActiveWish());

    this.stage?.addEventListener('click', (e) => {
      if (e.target === this.stage || e.target === this.itemsWrap) {
        this._closePopover();
      }
    });
  }

  _renderAll(enteringId = null) {
    if (!this.itemsWrap) return;
    this.itemsWrap.innerHTML = '';

    this.wishes.forEach((wish) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'wish-lantern';
      if (wish.id === enteringId) btn.classList.add('is-entering');
      if (wish.id === this.activeWishId) btn.classList.add('is-active');
      btn.dataset.theme = wish.theme || 'gold';
      btn.dataset.id = wish.id;
      btn.setAttribute('aria-label', `Leer deseo de ${wish.author}`);

      btn.style.setProperty('--lx', `${wish.x}%`);
      btn.style.setProperty('--ly', `${wish.y}%`);
      btn.style.setProperty('--ls', String(wish.scale || 0.95));
      btn.style.setProperty('--ldur', `${wish.dur || 9.5}s`);
      btn.style.setProperty('--ldelay', `${wish.delay || 0}s`);

      const paper = document.createElement('span');
      paper.className = 'lantern-paper';
      const flame = document.createElement('span');
      flame.className = 'lantern-flame';
      paper.appendChild(flame);

      const tag = document.createElement('span');
      tag.className = 'lantern-tag';
      tag.textContent = wish.author;

      btn.append(paper, tag);
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this._openPopover(wish.id);
      });

      this.itemsWrap.appendChild(btn);
    });

    if (this.countLabel) {
      const count = this.wishes.length;
      this.countLabel.textContent = `${count} ${count === 1 ? 'farol encendido' : 'faroles encendidos'} · Pulsa uno para leer`;
    }
  }

  _openPopover(id) {
    const wish = this.wishes.find((w) => w.id === id);
    if (!wish || !this.popover) return;

    this.activeWishId = id;
    this.itemsWrap?.querySelectorAll('.wish-lantern').forEach((el) => {
      el.classList.toggle('is-active', el.dataset.id === id);
    });

    if (this.popAuthor) this.popAuthor.textContent = wish.author;
    if (this.popText) this.popText.textContent = `«${wish.text}»`;
    if (this.btnDelete) this.btnDelete.hidden = Boolean(wish.isSeed);
    this.popover.hidden = false;

    this.audio?.playChime(3);
  }

  _closePopover() {
    this.activeWishId = null;
    this.itemsWrap?.querySelectorAll('.wish-lantern').forEach((el) => el.classList.remove('is-active'));
    if (this.popover) this.popover.hidden = true;
  }

  _deleteActiveWish() {
    if (!this.activeWishId) return;
    this.wishes = this.wishes.filter((w) => w.id !== this.activeWishId || w.isSeed);
    this._saveWishes();
    this._closePopover();
    this._renderAll();
    if (this.feedbackEl) this.feedbackEl.textContent = 'Farol retirado del cielo.';
  }

  _handleSubmit() {
    const text = (this.textInput?.value || '').trim();
    const authorRaw = (this.authorInput?.value || '').trim();
    const author = authorRaw || 'Anónimo';
    const checkedTheme = this.form?.querySelector('input[name="lantern-theme"]:checked')?.value || 'gold';

    if (!text) {
      if (this.feedbackEl) this.feedbackEl.textContent = 'Escribe un deseo antes de encender el farol.';
      this.textInput?.focus();
      return;
    }

    // Keep position comfortably inside stage bounds
    const x = Math.round(14 + Math.random() * 72);
    const y = Math.round(20 + Math.random() * 44);

    const wish = {
      id: `wish-${Date.now()}`,
      author: author.slice(0, 28),
      text: text.slice(0, 140),
      theme: checkedTheme,
      isSeed: false,
      x,
      y,
      scale: 0.92 + Math.random() * 0.22,
      dur: 8.5 + Math.random() * 3.5,
      delay: 0
    };

    this.wishes.push(wish);
    // Cap total visible lanterns at 18 keeping user wishes
    if (this.wishes.length > 18) {
      const oldestUserIdx = this.wishes.findIndex((w) => !w.isSeed);
      if (oldestUserIdx >= 0) this.wishes.splice(oldestUserIdx, 1);
    }

    this._saveWishes();
    this._renderAll(wish.id);
    this._openPopover(wish.id);

    this.skyEngine?.spawnCelebrationLantern(THEME_COLORS[checkedTheme] || THEME_COLORS.gold);
    this.audio?.playChime(6);

    if (this.form) this.form.reset();
    if (this.counterEl) this.counterEl.textContent = '0 / 140';
    if (this.feedbackEl) this.feedbackEl.textContent = `¡Tu farol fue encendido y elevado al cielo por ${wish.author}!`;
  }
}
