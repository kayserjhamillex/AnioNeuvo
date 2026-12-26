/**
 * ZodiacExplorer — Rotating 12-animal wheel (upright counter-rotated glyphs),
 * 2027 Fire Goat forecasts, and exact Hong Kong Observatory Lunar New Year
 * birthdate calculator covering 1924–2030.
 */

// Exact Lunar New Year start dates [month (1-12), day] — Hong Kong Observatory
export const CNY_START_DATES = {
  1924: [2, 5], 1925: [1, 24], 1926: [2, 13], 1927: [2, 2], 1928: [1, 23], 1929: [2, 10],
  1930: [1, 30], 1931: [2, 17], 1932: [2, 6], 1933: [1, 26], 1934: [2, 14], 1935: [2, 4],
  1936: [1, 24], 1937: [2, 11], 1938: [1, 31], 1939: [2, 19],
  1940: [2, 8], 1941: [1, 27], 1942: [2, 15], 1943: [2, 5], 1944: [1, 25], 1945: [2, 13],
  1946: [2, 2], 1947: [1, 22], 1948: [2, 10], 1949: [1, 29],
  1950: [2, 17], 1951: [2, 6], 1952: [1, 27], 1953: [2, 14], 1954: [2, 3], 1955: [1, 24],
  1956: [2, 12], 1957: [1, 31], 1958: [2, 18], 1959: [2, 8],
  1960: [1, 28], 1961: [2, 15], 1962: [2, 5], 1963: [1, 25], 1964: [2, 13], 1965: [2, 2],
  1966: [1, 21], 1967: [2, 9], 1968: [1, 30], 1969: [2, 17],
  1970: [2, 6], 1971: [1, 27], 1972: [2, 15], 1973: [2, 3], 1974: [1, 23], 1975: [2, 11],
  1976: [1, 31], 1977: [2, 18], 1978: [2, 7], 1979: [1, 28],
  1980: [2, 16], 1981: [2, 5], 1982: [1, 25], 1983: [2, 13], 1984: [2, 2], 1985: [2, 20],
  1986: [2, 9], 1987: [1, 29], 1988: [2, 17], 1989: [2, 6],
  1990: [1, 27], 1991: [2, 15], 1992: [2, 4], 1993: [1, 23], 1994: [2, 10], 1995: [1, 31],
  1996: [2, 19], 1997: [2, 7], 1998: [1, 28], 1999: [2, 16],
  2000: [2, 5], 2001: [1, 24], 2002: [2, 12], 2003: [2, 1], 2004: [1, 22], 2005: [2, 9],
  2006: [1, 29], 2007: [2, 18], 2008: [2, 7], 2009: [1, 26],
  2010: [2, 14], 2011: [2, 3], 2012: [1, 23], 2013: [2, 10], 2014: [1, 31], 2015: [2, 19],
  2016: [2, 8], 2017: [1, 28], 2018: [2, 16], 2019: [2, 5],
  2020: [1, 25], 2021: [2, 12], 2022: [2, 1], 2023: [1, 22], 2024: [2, 10], 2025: [1, 29],
  2026: [2, 17], 2027: [2, 6], 2028: [1, 26], 2029: [2, 13], 2030: [2, 3]
};

const HEAVENLY_STEMS = [
  { char: '甲', element: 'Madera', polarity: 'Yang', pinyin: 'Jiǎ' },
  { char: '乙', element: 'Madera', polarity: 'Yin', pinyin: 'Yǐ' },
  { char: '丙', element: 'Fuego', polarity: 'Yang', pinyin: 'Bǐng' },
  { char: '丁', element: 'Fuego', polarity: 'Yin', pinyin: 'Dīng' },
  { char: '戊', element: 'Tierra', polarity: 'Yang', pinyin: 'Wù' },
  { char: '己', element: 'Tierra', polarity: 'Yin', pinyin: 'Jǐ' },
  { char: '庚', element: 'Metal', polarity: 'Yang', pinyin: 'Gēng' },
  { char: '辛', element: 'Metal', polarity: 'Yin', pinyin: 'Xīn' },
  { char: '壬', element: 'Agua', polarity: 'Yang', pinyin: 'Rén' },
  { char: '癸', element: 'Agua', polarity: 'Yin', pinyin: 'Guǐ' }
];

const MONTHS_ES = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'
];

export const ANIMALS = [
  {
    name: 'Rata', char: '鼠', branch: '子 (Zǐ)', pinyin: 'Shǔ', element: 'Agua',
    years: '1972 · 1984 · 1996 · 2008 · 2020',
    affinity: 'Tensión Constructiva', affinityType: 'challenge',
    forecast: 'El 2027 te invita a escuchar antes de actuar. Evita suposiciones rápidas en proyectos compartidos y usa tu astucia natural para negociar acuerdos claros.',
    advice: 'Ordena tus finanzas y cultiva descansos breves.',
    allies: 'Dragón y Mono',
    color: 'Azul noche y oro suave'
  },
  {
    name: 'Buey', char: '牛', branch: '丑 (Chǒu)', pinyin: 'Niú', element: 'Tierra',
    years: '1973 · 1985 · 1997 · 2009 · 2021',
    affinity: 'Desafío de Transformación', affinityType: 'challenge',
    forecast: 'Frente opuesto en la rueda de la Cabra: año de ajustes valientes y cambio de hábitos. Si sueltas la rigidez, construirás bases mucho más sólidas.',
    advice: 'Abraza la flexibilidad y delega con confianza.',
    allies: 'Serpiente y Gallo',
    color: 'Verde jade y marfil'
  },
  {
    name: 'Tigre', char: '虎', branch: '寅 (Yín)', pinyin: 'Hǔ', element: 'Madera',
    years: '1974 · 1986 · 1998 · 2010 · 2022',
    affinity: 'Impulso Favorable', affinityType: 'good',
    forecast: 'La energía cálida del Fuego Yin alimenta tu coraje sin desgastarte. Excelente momento para iniciar estudios, emprendimientos creativos y viajes significativos.',
    advice: 'Mide tu energía para sostener lo que comienzas.',
    allies: 'Caballo y Perro',
    color: 'Ámbar dorado y verde bosque'
  },
  {
    name: 'Conejo', char: '兔', branch: '卯 (Mǎo)', pinyin: 'Tù', element: 'Madera',
    years: '1975 · 1987 · 1999 · 2011 · 2023',
    affinity: 'Trino Armonioso · Sānhé', affinityType: 'good',
    forecast: 'Uno de los signos más favorecidos en 2027. La alianza con la Cabra suaviza tensiones, potencia el arte, los estudios y abre puertas inesperadas en lo profesional.',
    advice: 'Confía en tu sensibilidad para liderar sin imponerte.',
    allies: 'Cabra y Cerdo',
    color: 'Jade claro y carmesí'
  },
  {
    name: 'Dragón', char: '龙', branch: '辰 (Chén)', pinyin: 'Lóng', element: 'Tierra',
    years: '1976 · 1988 · 2000 · 2012 · 2024',
    affinity: 'Brillo Estratégico', affinityType: 'good',
    forecast: 'El Fuego Yin te nutre con claridad mental. Un año excelente para consolidar tu reputación, afinar alianzas y transformar ambición en legado tangible.',
    advice: 'Escucha perspectivas distintas antes de decidir.',
    allies: 'Rata y Mono',
    color: 'Oro bruñido y ocre'
  },
  {
    name: 'Serpiente', char: '蛇', branch: '巳 (Sì)', pinyin: 'Shé', element: 'Fuego',
    years: '1977 · 1989 · 2001 · 2013 · 2025',
    affinity: 'Afinidad Luminosa', affinityType: 'good',
    forecast: 'Tras dejar atrás tu ciclo reciente, el 2027 trae calma productiva. Tu intuición aguda brillará en investigaciones, estrategia y proyectos a largo plazo.',
    advice: 'Comparte tus ideas con aliados de confianza.',
    allies: 'Buey y Gallo',
    color: 'Bermellón y carbón'
  },
  {
    name: 'Caballo', char: '马', branch: '午 (Wǔ)', pinyin: 'Mǎ', element: 'Fuego',
    years: '1978 · 1990 · 2002 · 2014 · 2026',
    affinity: 'Aliado Secreto · Liùhé', affinityType: 'good',
    forecast: '¡Tu compañera natural te toma el relevo! Al cerrar tu propio año (2026), la Cabra equilibra tu ritmo veloz con estabilidad afectiva y cosechas reales.',
    advice: 'Consolida los avances conquistados en 2026.',
    allies: 'Cabra y Tigre',
    color: 'Oro cálido y marfil'
  },
  {
    name: 'Cabra', char: '羊', branch: '未 (Wèi)', pinyin: 'Yáng', element: 'Tierra',
    years: '1967 · 1979 · 1991 · 2003 · 2015',
    affinity: 'Año Propio · Běnmìngnián', affinityType: 'own',
    forecast: 'Tu signo rige el 2027. Es un año de renacimiento personal e intensidad emocional: honra tus ritmos, viste detalles en rojo como protección y atrévete a brillar.',
    advice: 'Prioriza tu bienestar y crea desde tu verdad.',
    allies: 'Conejo, Cerdo y Caballo',
    color: 'Rojo cinabrio y oro imperial'
  },
  {
    name: 'Mono', char: '猴', branch: '申 (Shēn)', pinyin: 'Hóu', element: 'Metal',
    years: '1968 · 1980 · 1992 · 2004 · 2016',
    affinity: 'Agudeza y Pulido', affinityType: 'good',
    forecast: 'El Fuego Yin templa el Metal: un 2027 ideal para perfeccionar habilidades técnicas, resolver problemas complejos y abrir nuevas vías de ingreso.',
    advice: 'Evita dispersarte en demasiados frentes a la vez.',
    allies: 'Rata y Dragón',
    color: 'Dorado pálido y marfil'
  },
  {
    name: 'Gallo', char: '鸡', branch: '酉 (Yǒu)', pinyin: 'Jī', element: 'Metal',
    years: '1969 · 1981 · 1993 · 2005 · 2017',
    affinity: 'Brillo y Disciplina', affinityType: 'good',
    forecast: 'Tu precisión se complementa con la calidez creativa del año. Momento propicio para presentar obras al público, enseñar o dar forma a un proyecto exigente.',
    advice: 'Suaviza la autocrítica y celebra los avances.',
    allies: 'Buey y Serpiente',
    color: 'Ámbar y blanco crema'
  },
  {
    name: 'Perro', char: '狗', branch: '戌 (Xū)', pinyin: 'Gǒu', element: 'Tierra',
    years: '1970 · 1982 · 1994 · 2006 · 2018',
    affinity: 'Prueba de Paciencia', affinityType: 'challenge',
    forecast: 'Año para cuidar las palabras y fortalecer los lazos que realmente importan. El diálogo honesto resolverá malentendidos y afirmará tu lealtad.',
    advice: 'Invierte energía en tu círculo más cercano.',
    allies: 'Tigre y Caballo',
    color: 'Verde jade y terracota'
  },
  {
    name: 'Cerdo', char: '猪', branch: '亥 (Hài)', pinyin: 'Zhū', element: 'Agua',
    years: '1971 · 1983 · 1995 · 2007 · 2019',
    affinity: 'Trino Armonioso · Sānhé', affinityType: 'good',
    forecast: 'Gran afinidad con la Cabra de Fuego: el 2027 favorece la serenidad en el hogar, las alianzas generosas y la prosperidad que nace de ayudar con autenticidad.',
    advice: 'Disfruta los frutos y cuida el equilibrio diario.',
    allies: 'Conejo y Cabra',
    color: 'Oro suave y verde oliva'
  }
];

export class ZodiacExplorer {
  constructor({ audio }) {
    this.audio = audio;
    this.compass = document.getElementById('zodiac-compass');
    this.wheel = document.getElementById('zodiac-wheel');
    this.centerChar = document.getElementById('zodiac-center-char');
    this.centerLabel = document.getElementById('zodiac-center-label');

    this.zdName = document.getElementById('zd-name');
    this.zdPinyin = document.getElementById('zd-pinyin');
    this.zdChar = document.getElementById('zd-char');
    this.zdAffinity = document.getElementById('zd-affinity-badge');
    this.zdYears = document.getElementById('zd-years');
    this.zdForecast = document.getElementById('zd-forecast');
    this.zdAdvice = document.getElementById('zd-advice');
    this.zdAllies = document.getElementById('zd-allies');
    this.zdElement = document.getElementById('zd-element');
    this.zdColor = document.getElementById('zd-color');

    this.form = document.getElementById('zodiac-form');
    this.dateInput = document.getElementById('zodiac-birthdate');
    this.resultEl = document.getElementById('zodiac-calc-result');

    this.selectedIndex = 7; // Default: Cabra (2027)
    this.currentRotation = 0;
    this.buttons = [];

    this._buildWheel();
    this._bindForm();
    this.selectAnimal(7, false);
  }

  _buildWheel() {
    if (!this.wheel) return;
    this.wheel.innerHTML = '';

    this.buttons = ANIMALS.map((animal, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'zodiac-node';
      btn.id = `zodiac-btn-${idx}`;
      btn.style.setProperty('--angle', `${idx * 30}deg`);
      btn.setAttribute('aria-label', `${animal.name} (${animal.char})`);
      btn.setAttribute('aria-pressed', 'false');

      const inner = document.createElement('span');
      inner.className = 'zodiac-node-inner';

      const charSpan = document.createElement('span');
      charSpan.className = 'zodiac-node-char';
      charSpan.textContent = animal.char;

      const nameSpan = document.createElement('span');
      nameSpan.className = 'zodiac-node-name';
      nameSpan.textContent = animal.name;

      inner.append(charSpan, nameSpan);
      btn.appendChild(inner);

      btn.addEventListener('click', () => this.selectAnimal(idx, true));
      this.wheel.appendChild(btn);
      return btn;
    });
  }

  selectAnimal(index, playSound = true) {
    const safeIdx = ((index % 12) + 12) % 12;
    this.selectedIndex = safeIdx;
    const animal = ANIMALS[safeIdx];

    // Shortest-path rotation so selected node lands at 12 o'clock (top)
    const desired = -safeIdx * 30;
    let delta = (desired - (this.currentRotation % 360)) % 360;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;
    this.currentRotation += delta;

    this.compass?.style.setProperty('--wheel-rotation', `${this.currentRotation}deg`);

    this.buttons.forEach((btn, i) => {
      const isActive = i === safeIdx;
      btn.classList.toggle('is-selected', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    if (this.centerChar) this.centerChar.textContent = animal.char;
    if (this.centerLabel) this.centerLabel.textContent = animal.name;

    if (this.zdName) this.zdName.textContent = animal.name;
    if (this.zdPinyin) this.zdPinyin.textContent = `${animal.pinyin} · Rama terrestre ${animal.branch}`;
    if (this.zdChar) this.zdChar.textContent = animal.char;
    if (this.zdYears) this.zdYears.textContent = animal.years;
    if (this.zdForecast) this.zdForecast.textContent = animal.forecast;
    if (this.zdAdvice) this.zdAdvice.textContent = animal.advice;
    if (this.zdAllies) this.zdAllies.textContent = animal.allies;
    if (this.zdElement) this.zdElement.textContent = animal.element;
    if (this.zdColor) this.zdColor.textContent = animal.color;

    if (this.zdAffinity) {
      this.zdAffinity.textContent = animal.affinity;
      this.zdAffinity.className = 'affinity-label';
      if (animal.affinityType === 'own') {
        this.zdAffinity.classList.add('affinity-label--own');
      } else if (animal.affinityType === 'challenge') {
        this.zdAffinity.classList.add('affinity-label--challenge');
      }
    }

    if (playSound) {
      this.audio?.playChime(safeIdx % 8);
    }
  }

  _bindForm() {
    this.form?.addEventListener('submit', (e) => {
      e.preventDefault();
      this.calculateBirthdate();
    });
  }

  calculateBirthdate() {
    if (!this.dateInput || !this.resultEl) return;
    const raw = this.dateInput.value;
    if (!raw) {
      this.resultEl.textContent = 'Por favor selecciona una fecha de nacimiento válida.';
      return;
    }

    const parts = raw.split('-').map(Number);
    if (parts.length !== 3) return;
    const [y, m, d] = parts;

    const cny = CNY_START_DATES[y];
    if (!cny) {
      this.resultEl.textContent = 'Rango soportado: 5 de febrero de 1924 al 31 de diciembre de 2030.';
      return;
    }

    const [cnyM, cnyD] = cny;
    const isBeforeCny = m < cnyM || (m === cnyM && d < cnyD);
    const lunarYear = isBeforeCny ? y - 1 : y;

    if (lunarYear < 1924) {
      this.resultEl.textContent = 'Tu fecha cae antes del Año Nuevo Chino de 1924 (5 de febrero de 1924).';
      return;
    }

    const animalIdx = ((lunarYear - 1924) % 12 + 12) % 12;
    const stemIdx = ((lunarYear - 1924) % 10 + 10) % 10;

    const animal = ANIMALS[animalIdx];
    const stem = HEAVENLY_STEMS[stemIdx];
    const branchChar = animal.branch.charAt(0);
    const pillar = `${stem.char}${branchChar}`;

    this.selectAnimal(animalIdx, true);

    const cnyFormatted = `${cnyD} de ${MONTHS_ES[cnyM - 1]} de ${y}`;
    let html = `Tu signo lunar exacto es <strong>${animal.name} de ${stem.element} ${stem.polarity} (${pillar})</strong> — año lunar ${lunarYear}.`;

    if (isBeforeCny) {
      html += `<span class="calc-note">Como naciste antes del Año Nuevo Chino de ${y} (${cnyFormatted}), tu signo corresponde al año lunar anterior (${lunarYear}).</span>`;
    } else if (m <= 2) {
      html += `<span class="calc-note">Naciste en o después del Año Nuevo Chino de ${y} (${cnyFormatted}), por lo que ya te rige el ciclo ${lunarYear}.</span>`;
    }

    if (pillar === '丁未') {
      html += `<span class="calc-match-highlight">Coincidencia exacta de 60 años: compartes el mismo pilar celestial 丁未 (Cabra de Fuego Yin) con el año 2027.</span>`;
    }

    this.resultEl.innerHTML = html;
  }
}
