# Año Nuevo 2027 — Año de la Cabra de Fuego (`丁未`)

<p align="center">
  <img src="assets/fire-goat-emblem.png" alt="Emblema de la Cabra de Fuego 2027" width="260" />
</p>

<p align="center">
  Sitio web interactivo conmemorativo del <strong>Año Nuevo 2027</strong> y del <strong>Año Nuevo Chino de la Cabra de Fuego (<code>丁未</code>, <em>Dīng Wèi</em>)</strong>, construido con HTML5 semántico, CSS3 modular y JavaScript ES6 puro.
</p>

---

## ¿De qué trata el proyecto?

Esta experiencia web celebra la llegada del **2027** bajo una estética de *laca imperial, seda carmesí y luz de linterna*.

Según el calendario lunisolar chino, el **2027** será el **Año de la Cabra de Fuego** (también llamada Oveja o Carnero de Fuego, `羊` *yáng*):

- **Inicio oficial:** sábado **6 de febrero de 2027** (vigente hasta el **25 de enero de 2028**).
- **Cierre del Festival de la Primavera:** Festival de los Faroles (*Yuánxiāojié*) el **20 de febrero de 2027**.
- **Ciclo sexagenario de 60 años:** aunque la Cabra regresa cada 12 años, la combinación **Fuego Yin (`丁`) + Cabra (`未`)** solo ocurre una vez cada 60 años (`1967 → 2027 → 2087`).
- **Simbolismo:** el Fuego Yin evoca la luz serena de una vela o un farol; junto con la naturaleza creativa y resiliente de la Cabra, representa calidez humana, inspiración, intuición y fortaleza interior.

---

## Características principales

- **Pirotecnia física interactiva (`js/fireworks.js`):** motor en Canvas 2D con gravedad, fricción y 4 patrones (`chrysanthemum`, `willow`, `ring` y `sparkle`), acompañado de brasas y faroles flotantes en segundo plano. Permite hacer clic en el cielo del hero para lanzar fuegos donde pulses y disparar una salva coreografiada con el botón **Gran Final**.
- **Cuenta regresiva dual + Simulador de medianoche (`js/countdown.js`):** alterna entre el **Año Nuevo gregoriano (1 de enero de 2027)** y el **Año Nuevo Chino (6 de febrero de 2027)** usando la zona horaria del navegador, con dígitos tabulares animados y el botón **Simular Medianoche** (secuencia `3 · 2 · 1`, gong ceremonial y salva masiva).
- **Crónica imperial y las Cinco Fases (`五行`):** repaso por el ciclo `1967 → 2027 → 2087`, los hitos del Festival de la Primavera y un selector interactivo de los cinco elementos (*Madera*, *Fuego*, *Tierra*, *Metal* y *Agua*).
- **Brújula zodiacal giratoria y calculadora lunar exacta (`js/zodiac.js`):** rueda interactiva de los 12 animales cuyos caracteres permanecen derechos al girar, pronósticos 2027 por signo y calculadora por fecha de nacimiento con los inicios exactos del Año Nuevo Chino de **1924 a 2030** (datos del Observatorio de Hong Kong), para asignar correctamente el signo en nacimientos de enero y febrero.
- **Sobres rojos 3D (`红包`, `js/hongbao.js`):** tres sobres sellados en oro (`福` Fortuna, `禄` Prosperidad y `寿` Longevidad) con apertura 3D, estallido de chispas doradas, tarjeta caligráfica con 12 proverbios chinos (*chéngyǔ*), pinyin, traducción, copiado al portapapeles y opción de barajar.
- **Cielo de faroles de los deseos (`孔明灯`, `js/lanterns.js`):** permite escribir un propósito para 2027, elegir el color de la llama (*Oro*, *Carmesí* o *Jade*) y elevar el farol al cielo nocturno. Incluye 5 deseos iniciales, lectura emergente al pulsar cada farol, opción de retirar deseos propios y persistencia en `localStorage`.
- **Sonido ceremonial opcional (`js/audio.js`):** síntesis en tiempo real con Web Audio API (silenciada por defecto, sin archivos MP3 externos): escala pentatónica, deslizamiento de papel, estallidos y gong de bronce.
- **Diseño responsivo y accesible:** adaptado desde móvil hasta pantalla panorámica, navegación por teclado, estados `:focus-visible`, etiquetas ARIA y respeto a `prefers-reduced-motion`.

---

## Estructura del proyecto

```text
AnioNeuvo/
├── index.html                  # Estructura semántica, SEO, fuentes y secciones
├── assets/
│   ├── fire-goat-emblem.png    # Ilustración original (no se incluye en la imagen Docker)
│   └── fire-goat-emblem.webp   # Versión ligera que usa la web
├── css/
│   ├── tokens.css              # Variables de diseño (paleta HSL, tipografía, textura)
│   ├── base.css                # Reset, textura washi, animaciones reveal y accesibilidad
│   ├── layout.css              # Header, grillas editoriales, footer y responsive
│   └── components.css          # Reloj dual, rueda zodiacal, sobres 3D, faroles y overlay
├── js/
│   ├── main.js                 # Orquestador, Cinco Fases, scroll reveals y cursor de brasas
│   ├── fireworks.js            # Motor Canvas 2D de pirotecnia física y cielo de faroles
│   ├── countdown.js            # Cuenta regresiva dual y simulación de medianoche
│   ├── zodiac.js               # Tabla lunar 1924–2030, rueda giratoria y calculadora
│   ├── hongbao.js              # Sobres rojos 3D y proverbios chinos (chéngyǔ)
│   ├── lanterns.js             # Faroles de deseos con persistencia en localStorage
│   └── audio.js                # Sintetizador ceremonial con Web Audio API
├── docker/
│   └── nginx.conf              # Servidor web: gzip, caché, cabeceras y /healthz
├── Dockerfile                  # Imagen nginx sin privilegios (puerto 28427)
├── docker-compose.yml          # Servicio `web` para Dokploy
└── README.md
```

---

## Tecnologías utilizadas

- **HTML5** semántico y accesible
- **CSS3** puro (tokens HSL, `clamp()`, animaciones 3D, textura SVG `feTurbulence` y Google Fonts: *Cinzel*, *Cormorant Garamond*, *Noto Serif SC*, *Ma Shan Zheng* y *Plus Jakarta Sans*)
- **JavaScript ES6** modular (sin frameworks ni paso de compilación)
- **Canvas 2D**, **Web Audio API** y **`localStorage`**

---

## Cómo ejecutar localmente

Al usar módulos ES (`<script type="module">`), es necesario servir los archivos desde un servidor HTTP local en lugar de abrir `index.html` directamente con `file://`.

Con **Python 3**:

```bash
python3 -m http.server 8080
```

O con **Node.js**:

```bash
npx serve .
```

Luego abre `http://localhost:8080` en tu navegador.

---

## Desplegar en Dokploy (servicio Compose)

1. En tu proyecto de Dokploy: **Create Service → Compose**, con tipo **Docker Compose** (no *Stack*, que no construye imágenes).
2. En **General**, elige el repositorio y la rama, y deja **Compose Path** en `./docker-compose.yml`.
3. En **Domains**, añade tu dominio con:
   - **Service Name:** `web`
   - **Container Port:** `28427`
   - **HTTPS:** activado, con certificado *Let's Encrypt* (el registro DNS `A` del dominio debe apuntar al servidor).
4. Pulsa **Deploy**. Si cambias el dominio más adelante, vuelve a desplegar para que se aplique.

El sitio también queda accesible en `http://IP-DEL-VPS:28427`. Si ese puerto está ocupado en el servidor, define `WEB_PORT=otro_puerto` en **Environment** y vuelve a desplegar; el **Container Port** del dominio sigue siendo `28427`.

No hacen falta volúmenes: los deseos se guardan en el `localStorage` de cada visitante.

**Consumo:** el contenedor está limitado a **1 CPU** y **64 MB de RAM** en `docker-compose.yml`. Si cambias el PNG original, regenera el WebP: `cwebp -q 80 -m 6 -sharp_yuv assets/fire-goat-emblem.png -o assets/fire-goat-emblem.webp`.
