/**
 * HongbaoGallery — Interactive 3D Red Envelopes (红包) revealing classical
 * Chinese idioms (chéngyǔ), pinyin, Spanish meaning, and 2027 Fire Goat blessings.
 */

const FORTUNES = [
  {
    idiom: '三阳开泰',
    pinyin: 'Sān yáng kāi tài',
    meaning: 'Tres cabras abren la primavera',
    blessing: 'Símbolo clásico de 2027: el invierno se disipa y una etapa de serenidad, luz y renovación florece en tu hogar.'
  },
  {
    idiom: '喜气洋洋',
    pinyin: 'Xǐ qì yáng yáng',
    meaning: 'Alegría desbordante',
    blessing: 'El carácter 洋 juega con el sonido de la Cabra (羊): tu 2027 estará lleno de encuentros cálidos y risas genuinas.'
  },
  {
    idiom: '万事如意',
    pinyin: 'Wàn shì rú yì',
    meaning: 'Que todo resulte según tu deseo',
    blessing: 'Que cada intención trazada con paciencia encuentre caminos abiertos, claridad y resultados fecundos este año.'
  },
  {
    idiom: '心想事成',
    pinyin: 'Xīn xiǎng shì chéng',
    meaning: 'Lo que el corazón sueña, se cumple',
    blessing: 'El Fuego Yin ilumina tus metas más auténticas. Da el primer paso con calma y verás tomar forma aquello que imaginas.'
  },
  {
    idiom: '吉祥如意',
    pinyin: 'Jí xiáng rú yì',
    meaning: 'Buena fortuna y armonía',
    blessing: 'Que la suerte serena proteja tus decisiones importantes y la armonía acompañe tus vínculos todo el año.'
  },
  {
    idiom: '岁岁平安',
    pinyin: 'Suì suì píng ān',
    meaning: 'Paz año tras año',
    blessing: 'Más allá de los grandes logros, que tengas salud constante, descanso profundo y un corazón tranquilo en 2027.'
  },
  {
    idiom: '步步高升',
    pinyin: 'Bù bù gāo shēng',
    meaning: 'Ascenso firme paso a paso',
    blessing: 'Tu esfuerzo sostenido dará frutos visibles en estudios, oficio y vocación. Avanza sin prisa, pero sin detenerte.'
  },
  {
    idiom: '花开富贵',
    pinyin: 'Huā kāi fù guì',
    meaning: 'Las flores abren prosperidad',
    blessing: 'Como la peonía en primavera, tu creatividad abrirá nuevas oportunidades y prosperidad duradera en 2027.'
  },
  {
    idiom: '前程似锦',
    pinyin: 'Qián chéng sì jǐn',
    meaning: 'Un porvenir bordado en seda',
    blessing: 'Tienes frente a ti un horizonte luminoso y lleno de matices. Confía en tu criterio para elegir el hilo que te representa.'
  },
  {
    idiom: '阖家欢乐',
    pinyin: 'Hé jiā huān lè',
    meaning: 'Alegría para toda la familia',
    blessing: 'Que la mesa compartida, el apoyo mutuo y las conversaciones honestas sean el mayor tesoro de tu hogar en 2027.'
  },
  {
    idiom: '福星高照',
    pinyin: 'Fú xīng gāo zhào',
    meaning: 'La estrella de la fortuna brilla en lo alto',
    blessing: 'Cuando más lo necesites aparecerán coincidencias favorables y personas dispuestas a caminar contigo.'
  },
  {
    idiom: '年年有余',
    pinyin: 'Nián nián yǒu yú',
    meaning: 'Abundancia año tras año',
    blessing: 'Que nunca falten ideas fértiles, tiempo de calidad ni recursos para celebrar y compartir con quienes quieres.'
  }
];

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export class HongbaoGallery {
  constructor({ audio }) {
    this.audio = audio;
    this.envelopes = Array.from(document.querySelectorAll('.hongbao'));
    this.idiomEl = document.getElementById('fortune-idiom');
    this.pinyinEl = document.getElementById('fortune-pinyin');
    this.meaningEl = document.getElementById('fortune-meaning');
    this.blessingEl = document.getElementById('fortune-blessing');
    this.copyBtn = document.getElementById('btn-copy-fortune');
    this.shuffleBtn = document.getElementById('btn-shuffle-hongbao');
    this.statusEl = document.getElementById('fortune-status');

    this.deck = [];
    this.activeFortune = null;

    this._init();
  }

  _init() {
    this._dealFortunes();

    this.envelopes.forEach((btn, idx) => {
      btn.addEventListener('click', () => this.openEnvelope(idx));
    });

    this.copyBtn?.addEventListener('click', () => this.copyFortune());
    this.shuffleBtn?.addEventListener('click', () => this.resetAndShuffle());
  }

  _dealFortunes() {
    this.deck = shuffle(FORTUNES).slice(0, this.envelopes.length);
    this.envelopes.forEach((btn, idx) => {
      const f = this.deck[idx];
      const cardIdiom = btn.querySelector('.hongbao-card-idiom');
      const cardPinyin = btn.querySelector('.hongbao-card-pinyin');
      const cardMeaning = btn.querySelector('.hongbao-card-meaning');
      if (cardIdiom) cardIdiom.textContent = f.idiom;
      if (cardPinyin) cardPinyin.textContent = f.pinyin;
      if (cardMeaning) cardMeaning.textContent = f.meaning;
      btn.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
    });
  }

  openEnvelope(index) {
    const btn = this.envelopes[index];
    const fortune = this.deck[index];
    if (!btn || !fortune) return;

    const alreadyOpen = btn.classList.contains('is-open');
    if (!alreadyOpen) {
      this.audio?.playPaperSlide();
      setTimeout(() => this.audio?.playChime(4 + index * 2), 140);
      btn.classList.add('is-open');
      btn.setAttribute('aria-expanded', 'true');
      this._spawnSparks(btn);
    } else {
      this.audio?.playChime(6);
    }

    this.activeFortune = fortune;
    if (this.idiomEl) this.idiomEl.textContent = fortune.idiom;
    if (this.pinyinEl) this.pinyinEl.textContent = fortune.pinyin;
    if (this.meaningEl) this.meaningEl.textContent = fortune.meaning;
    if (this.blessingEl) this.blessingEl.textContent = fortune.blessing;
    if (this.copyBtn) this.copyBtn.disabled = false;
    if (this.statusEl) this.statusEl.textContent = '';
  }

  _spawnSparks(btn) {
    const slot = btn.closest('.hongbao-slot');
    if (!slot) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const count = 16;
    for (let i = 0; i < count; i += 1) {
      const spark = document.createElement('span');
      spark.className = 'hongbao-spark';
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.3;
      const dist = 58 + Math.random() * 72;
      spark.style.setProperty('--sx', `${Math.cos(angle) * dist}px`);
      spark.style.setProperty('--sy', `${Math.sin(angle) * dist - 22}px`);
      slot.appendChild(spark);
      spark.addEventListener('animationend', () => spark.remove());
    }
  }

  async copyFortune() {
    if (!this.activeFortune) return;
    const text = `${this.activeFortune.idiom} (${this.activeFortune.pinyin}) — "${this.activeFortune.meaning}". ${this.activeFortune.blessing} · Año Nuevo 2027 (丁未)`;
    try {
      await navigator.clipboard.writeText(text);
      if (this.statusEl) this.statusEl.textContent = 'Augurio copiado al portapapeles.';
    } catch {
      if (this.statusEl) this.statusEl.textContent = 'Selecciona y copia el mensaje manualmente.';
    }
    this.audio?.playChime(7);
  }

  resetAndShuffle() {
    this._dealFortunes();
    this.activeFortune = null;
    if (this.idiomEl) this.idiomEl.textContent = '三阳开泰';
    if (this.pinyinEl) this.pinyinEl.textContent = 'Sān yáng kāi tài';
    if (this.meaningEl) this.meaningEl.textContent = 'Nuevos sobres sellados';
    if (this.blessingEl) {
      this.blessingEl.textContent = 'Los sobres fueron barajados. Elige uno para descubrir un nuevo proverbio para tu 2027.';
    }
    if (this.copyBtn) this.copyBtn.disabled = true;
    if (this.statusEl) this.statusEl.textContent = 'Sobres renovados.';
    this.audio?.playPaperSlide();
  }
}
