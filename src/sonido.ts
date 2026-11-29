// Sonido y música hechos con código (Web Audio): sin archivos, todo original.
// El navegador no deja sonar nada hasta el primer toque, así que el audio arranca entonces.

type Onda = OscillatorType;
const leer = (k: string, def: boolean) => { try { const v = localStorage.getItem(k); return v === null ? def : v === '1'; } catch { return def; } };
const guardar = (k: string, v: boolean) => { try { localStorage.setItem(k, v ? '1' : '0'); } catch { /* nada */ } };

let ctx: AudioContext | null = null;
let maestro: GainNode | null = null;
let busMusica: GainNode | null = null;
let busOlas: GainNode | null = null;
let busBatalla: GainNode | null = null;
let enCombate = false;
let efectosOn = leer('opw.sonido', true);
let musicaOn = leer('opw.musica', true);

function iniciar() {
  if (ctx) { if (ctx.state === 'suspended') void ctx.resume(); return; }
  const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return;
  ctx = new AC();
  maestro = ctx.createGain(); maestro.gain.value = 0.55; maestro.connect(ctx.destination);
  busMusica = ctx.createGain(); busMusica.gain.value = musicaOn && !enCombate ? 0.22 : 0; busMusica.connect(maestro);
  busOlas = ctx.createGain(); busOlas.gain.value = musicaOn && !enCombate ? 0.18 : 0; busOlas.connect(maestro);
  busBatalla = ctx.createGain(); busBatalla.gain.value = 0; busBatalla.connect(maestro);
  if (enCombate) { busMusica.gain.value = 0; empezarBatalla(); }
  olas();
  musica();
}
// El primer toque en cualquier sitio enciende el audio
for (const ev of ['pointerdown', 'keydown'] as const) window.addEventListener(ev, iniciar, { once: false, passive: true });
// Al ocultar la pestaña, silencio (y al volver, sigue)
document.addEventListener('visibilitychange', () => { if (!ctx) return; if (document.hidden) void ctx.suspend(); else void ctx.resume(); });

// --- Piezas básicas ----------------------------------------------------------------
function tono(f: number, dur: number, o: { onda?: Onda; vol?: number; hasta?: number; en?: number; destino?: AudioNode } = {}) {
  if (!ctx || !maestro) return;
  const t = ctx.currentTime + (o.en ?? 0);
  const osc = ctx.createOscillator(), g = ctx.createGain();
  osc.type = o.onda ?? 'square';
  osc.frequency.setValueAtTime(f, t);
  if (o.hasta) osc.frequency.exponentialRampToValueAtTime(o.hasta, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(o.vol ?? 0.2, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(o.destino ?? maestro);
  osc.start(t); osc.stop(t + dur + 0.02);
}
let bufRuido: AudioBuffer | null = null;
function ruido(dur: number, o: { vol?: number; filtro?: number; tipoFiltro?: BiquadFilterType; en?: number } = {}) {
  if (!ctx || !maestro) return;
  if (!bufRuido) { bufRuido = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = bufRuido.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const t = ctx.currentTime + (o.en ?? 0);
  const src = ctx.createBufferSource(); src.buffer = bufRuido;
  const f = ctx.createBiquadFilter(); f.type = o.tipoFiltro ?? 'lowpass'; f.frequency.value = o.filtro ?? 1200;
  const g = ctx.createGain();
  g.gain.setValueAtTime(o.vol ?? 0.3, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f).connect(g).connect(maestro);
  src.start(t); src.stop(t + dur + 0.02);
}

// --- Efectos ---------------------------------------------------------------------
const nota = (n: number) => 440 * 2 ** ((n - 69) / 12);   // número MIDI → Hz
export const sonido = {
  clic() { if (!efectosOn) return; tono(880, 0.04, { onda: 'square', vol: 0.05 }); },
  golpe(fuerte = false) { if (!efectosOn) return; ruido(fuerte ? 0.25 : 0.14, { vol: fuerte ? 0.5 : 0.35, filtro: fuerte ? 900 : 1600 }); tono(fuerte ? 110 : 160, 0.12, { onda: 'square', vol: 0.15, hasta: 60 }); },
  critico() { if (!efectosOn) return; this.golpe(true); tono(nota(84), 0.12, { onda: 'square', vol: 0.12, en: 0.05 }); },
  fallo() { if (!efectosOn) return; ruido(0.18, { vol: 0.15, filtro: 3000, tipoFiltro: 'highpass' }); },
  cura() { if (!efectosOn) return; [72, 76, 79, 84].forEach((n, i) => tono(nota(n), 0.12, { onda: 'triangle', vol: 0.18, en: i * 0.06 })); },
  moneda() { if (!efectosOn) return; tono(nota(83), 0.07, { onda: 'square', vol: 0.12 }); tono(nota(88), 0.18, { onda: 'square', vol: 0.12, en: 0.07 }); },
  nivel() { if (!efectosOn) return; [60, 64, 67, 72, 76, 79].forEach((n, i) => tono(nota(n), 0.16, { onda: 'square', vol: 0.12, en: i * 0.08 })); },
  victoria() { if (!efectosOn) return; [[67, 0], [67, 0.12], [67, 0.24], [72, 0.4]].forEach(([n, en]) => tono(nota(n), en === 0.4 ? 0.6 : 0.1, { onda: 'square', vol: 0.14, en })); tono(nota(48), 0.8, { onda: 'triangle', vol: 0.2, en: 0.4 }); },
  derrota() { if (!efectosOn) return; [[67, 0], [66, 0.25], [65, 0.5], [64, 0.75]].forEach(([n, en]) => tono(nota(n), 0.3, { onda: 'triangle', vol: 0.16, en })); },
  evento() { if (!efectosOn) return; [69, 74, 78].forEach((n, i) => tono(nota(n), 0.25, { onda: 'triangle', vol: 0.15, en: i * 0.12 })); },
  // --- Batalla ---
  /** Sonido del ataque según cómo se anima (corte, disparo, golpe, magia...). */
  ataque(forma: string) {
    if (!efectosOn) return;
    if (['corte', 'estocada', 'arco', 'garras'].includes(forma)) { ruido(0.16, { vol: 0.3, filtro: 2500, tipoFiltro: 'highpass' }); tono(1400, 0.12, { onda: 'sawtooth', vol: 0.05, hasta: 500 }); }
    else if (forma === 'proyectil' || forma === 'rayo') { ruido(0.22, { vol: 0.45, filtro: 1800 }); tono(220, 0.15, { onda: 'square', vol: 0.12, hasta: 70 }); }
    else if (forma === 'impacto' || forma === 'salto') { tono(300, 0.12, { onda: 'square', vol: 0.1, hasta: 900, en: 0 }); }
    else if (forma === 'escudo') { tono(nota(88), 0.25, { onda: 'square', vol: 0.08 }); tono(nota(93), 0.25, { onda: 'square', vol: 0.06, en: 0.02 }); }
    else if (forma === 'cura') { /* suena al curar */ }
    else { [0, 1, 2, 3, 4].forEach((i) => tono(nota(72 + i * 3), 0.08, { onda: 'triangle', vol: 0.1, en: i * 0.04 })); ruido(0.3, { vol: 0.08, filtro: 4000, tipoFiltro: 'highpass', en: 0.05 }); }
  },
  mejora() { if (!efectosOn) return; [60, 64, 67, 72].forEach((n, i) => tono(nota(n), 0.09, { onda: 'square', vol: 0.09, en: i * 0.05 })); },
  bajada() { if (!efectosOn) return; [72, 67, 64, 60].forEach((n, i) => tono(nota(n), 0.09, { onda: 'square', vol: 0.08, en: i * 0.05 })); },
  bloqueo() { if (!efectosOn) return; tono(nota(91), 0.3, { onda: 'square', vol: 0.09 }); tono(nota(86), 0.3, { onda: 'triangle', vol: 0.09, en: 0.03 }); ruido(0.08, { vol: 0.2, filtro: 3000, tipoFiltro: 'highpass' }); },
  esquiva() { if (!efectosOn) return; ruido(0.2, { vol: 0.18, filtro: 1200, tipoFiltro: 'bandpass' }); tono(600, 0.15, { onda: 'sine', vol: 0.06, hasta: 1500 }); },
  cambioArma() { if (!efectosOn) return; tono(nota(76), 0.05, { onda: 'square', vol: 0.08 }); ruido(0.06, { vol: 0.25, filtro: 4000, tipoFiltro: 'highpass', en: 0.06 }); tono(nota(83), 0.08, { onda: 'square', vol: 0.08, en: 0.1 }); },
  huir() { if (!efectosOn) return; for (let i = 0; i < 5; i++) ruido(0.05, { vol: 0.2, filtro: 700, en: i * 0.1 }); },
  menu() { if (!efectosOn) return; tono(nota(84), 0.035, { onda: 'square', vol: 0.06 }); },
  letra() { if (!efectosOn) return; tono(nota(79 + Math.floor(Math.random() * 3)), 0.02, { onda: 'square', vol: 0.025 }); },
  vidaBaja() { if (!efectosOn) return; tono(nota(88), 0.09, { onda: 'square', vol: 0.06 }); tono(nota(88), 0.09, { onda: 'square', vol: 0.06, en: 0.16 }); },
  aviso() { if (!efectosOn) return; tono(nota(79), 0.08, { onda: 'triangle', vol: 0.1 }); tono(nota(84), 0.14, { onda: 'triangle', vol: 0.1, en: 0.08 }); },
};

// --- Olas de fondo: ruido suave que sube y baja --------------------------------------
function olas() {
  if (!ctx || !busOlas) return;
  const largo = ctx.sampleRate * 4;
  const buf = ctx.createBuffer(1, largo, ctx.sampleRate);
  const d = buf.getChannelData(0);
  let ult = 0;
  for (let i = 0; i < largo; i++) { ult = ult * 0.97 + (Math.random() * 2 - 1) * 0.03; d[i] = ult * 6; }  // ruido marrón
  const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
  const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 500;
  const g = ctx.createGain(); g.gain.value = 0.5;
  const lfo = ctx.createOscillator(); lfo.frequency.value = 0.12;              // una ola cada ~8 segundos
  const lfoG = ctx.createGain(); lfoG.gain.value = 0.45;
  lfo.connect(lfoG).connect(g.gain);
  src.connect(f).connect(g).connect(busOlas);
  src.start(); lfo.start();
}

// --- Música: una tonada marinera propia, en bucle, muy suave ---------------------------
// Re menor, 6/8. Melodía y bajo inventados para el juego.
const MELODIA: [number, number][] = [
  [62, 1], [65, 0.5], [69, 1], [67, 0.5], [65, 1], [64, 0.5], [62, 1.5],
  [60, 1], [64, 0.5], [67, 1], [65, 0.5], [64, 1], [62, 0.5], [60, 1.5],
  [62, 1], [65, 0.5], [69, 1], [72, 0.5], [70, 1], [69, 0.5], [67, 1.5],
  [65, 1], [64, 0.5], [62, 1], [61, 0.5], [62, 3],
];
const BAJO = [38, 38, 36, 36, 38, 38, 33, 38];
function musica() {
  if (!ctx || !busMusica) return;
  const negra = 0.42;                       // segundos por pulso
  const vuelta = MELODIA.reduce((s, [, d]) => s + d, 0) * negra;
  const tocar = (inicio: number) => {
    if (!ctx || !busMusica) return;
    let t = 0;
    for (const [n, d] of MELODIA) { tono(nota(n), d * negra * 0.9, { onda: 'triangle', vol: 0.5, en: inicio + t, destino: busMusica! }); t += d * negra; }
    BAJO.forEach((n, i) => tono(nota(n), vuelta / BAJO.length * 0.95, { onda: 'sine', vol: 0.6, en: inicio + i * (vuelta / BAJO.length), destino: busMusica! }));
  };
  tocar(0.2);
  // Programa la siguiente vuelta un poco antes de que acabe (con un respiro entre vueltas)
  window.setInterval(() => { if (ctx && ctx.state === 'running') tocar(0.3); }, (vuelta + 6) * 1000);
}

// --- Música de batalla: chiptune rápido compuesto para el juego (La menor, 150 pulsos/min) ---
// Lead en corcheas (8 compases), bajo en corcheas alternando la fundamental y su octava, y batería.
const LEAD = [
  [57, 60, 64, 69, 67, 64, 60, 64], [65, 69, 72, 69, 65, 69, 67, 65], [67, 71, 74, 71, 67, 62, 67, 71], [68, 71, 76, 74, 71, 68, 64, 68],
  [69, -1, 64, 69, 72, 71, 69, 67], [65, 69, 72, 74, 72, 69, 65, 69], [74, 72, 69, 65, 62, 65, 69, 72], [71, 68, 64, 59, 64, 68, 71, 74],
];
const RAIZ = [33, 29, 31, 28, 33, 29, 26, 28];
let reloj: number | undefined, siguiente = 0, paso = 0;
const CORCHEA = 60 / 150 / 2;
function programarBatalla() {
  if (!ctx || !busBatalla) return;
  while (siguiente < ctx.currentTime + 0.25) {
    const compas = Math.floor(paso / 8) % 8, i = paso % 8, en = siguiente - ctx.currentTime;
    const n = LEAD[compas][i];
    if (n > 0) tono(nota(n + 12), CORCHEA * 0.85, { onda: 'square', vol: 0.32, en, destino: busBatalla });
    if (i % 2 === 0 && n > 0) tono(nota(n), CORCHEA * 0.6, { onda: 'square', vol: 0.12, en: en + 0.01, destino: busBatalla });  // eco
    const raiz = RAIZ[compas] + (i % 2 ? 12 : 0);
    tono(nota(raiz + 12), CORCHEA * 0.9, { onda: 'triangle', vol: 0.55, en, destino: busBatalla });
    // Batería: bombo en 1 y 3, caja en 2 y 4, charles en cada corchea
    if (i === 0 || i === 4) tono(150, 0.12, { onda: 'sine', vol: 0.7, hasta: 45, en, destino: busBatalla });
    if (i === 2 || i === 6) ruidoEn(0.1, 0.35, 1800, 'bandpass', en);
    ruidoEn(0.03, 0.12, 7000, 'highpass', en);
    siguiente += CORCHEA; paso++;
  }
}
function ruidoEn(dur: number, vol: number, filtro: number, tipo: BiquadFilterType, en: number) {
  if (!ctx || !busBatalla) return;
  if (!bufRuido) { bufRuido = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = bufRuido.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const t = ctx.currentTime + en;
  const src = ctx.createBufferSource(); src.buffer = bufRuido;
  const f = ctx.createBiquadFilter(); f.type = tipo; f.frequency.value = filtro;
  const g = ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f).connect(g).connect(busBatalla);
  src.start(t, Math.random() * 0.5); src.stop(t + dur + 0.02);
}
function empezarBatalla() {
  if (!ctx || !busBatalla || reloj !== undefined) return;
  // Entrada: un barrido rápido antes de la música
  if (efectosOn) { [57, 60, 64, 69, 72, 76, 81].forEach((n, i) => tono(nota(n), 0.06, { onda: 'square', vol: 0.1, en: i * 0.035 })); ruido(0.4, { vol: 0.2, filtro: 3000, tipoFiltro: 'highpass' }); }
  siguiente = ctx.currentTime + 0.45; paso = 0;
  busBatalla.gain.cancelScheduledValues(ctx.currentTime);
  busBatalla.gain.setValueAtTime(musicaOn ? 0.2 : 0, ctx.currentTime);
  reloj = window.setInterval(programarBatalla, 60);
}
function pararBatalla() {
  if (reloj !== undefined) { clearInterval(reloj); reloj = undefined; }
  if (ctx && busBatalla) busBatalla.gain.setTargetAtTime(0, ctx.currentTime, 0.08);
}
/** Al empezar un combate (real o de entrenamiento): fuera olas y tonada, entra la música de batalla. */
export function empezarCombate() {
  enCombate = true;
  if (!ctx || !busMusica || !busOlas) return;
  const t = ctx.currentTime;
  busMusica.gain.setTargetAtTime(0, t, 0.15); busOlas.gain.setTargetAtTime(0, t, 0.15);
  empezarBatalla();
}
/** Al salir del combate vuelven las olas y la tonada. */
export function terminarCombate() {
  enCombate = false;
  pararBatalla();
  if (!ctx || !busMusica || !busOlas) return;
  const t = ctx.currentTime;
  busMusica.gain.setTargetAtTime(musicaOn ? 0.22 : 0, t + 0.3, 0.6); busOlas.gain.setTargetAtTime(musicaOn ? 0.18 : 0, t + 0.3, 0.6);
}

// --- Ajustes -----------------------------------------------------------------------
export const ajustesSonido = {
  get efectos() { return efectosOn; },
  get musica() { return musicaOn; },
  ponerEfectos(v: boolean) { efectosOn = v; guardar('opw.sonido', v); if (v) { iniciar(); sonido.clic(); } },
  ponerMusica(v: boolean) {
    musicaOn = v; guardar('opw.musica', v); iniciar();
    if (ctx && busMusica && busOlas && busBatalla) {
      const t = ctx.currentTime;
      if (enCombate) busBatalla.gain.setTargetAtTime(v ? 0.2 : 0, t, 0.1);
      else { busMusica.gain.setTargetAtTime(v ? 0.22 : 0, t, 0.3); busOlas.gain.setTargetAtTime(v ? 0.18 : 0, t, 0.3); }
    }
  },
};
