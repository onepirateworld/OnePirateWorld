// Mapa 2D de cerca: aparece al acercar el planeta. Funciona como un mapa web:
// arrastrar para moverse, rueda o pellizco para acercar. Cuanto más cerca, más detalle.
import { Lienzo } from '../arte/lienzo';
import { PALETA, C, hexARgb } from '../arte/paleta';
import { dibujarPersonaje, type AspectoPersonaje } from '../arte/personajes';
import { BARCOS_PRUEBA, dibujarBarco, type AspectoBarco } from '../arte/barcos';
import { dibujarBarcoFantasma } from '../arte/fantasma';
import { FRACCION_TIERRA, canvasGrueso, lienzoACanvas, spriteIsla } from '../arte/islaDetalle';
import { diametroEscena, escenario, sueloEscena } from '../arte/escena';

/** A partir de esta escala la isla se dibuja como escena (casas y árboles de verdad). */
const UMBRAL_ESCENA = 0.42;
const suelos = new Map<number, HTMLCanvasElement>();
function sueloCanvas(isla: IslaMundo) {
  let cv = suelos.get(isla.id);
  if (!cv) {
    cv = lienzoACanvas(sueloEscena(isla).grueso(null));   // a media resolución: orillas en escalones de píxel
    suelos.set(isla.id, cv);
    if (suelos.size > 10) suelos.delete(suelos.keys().next().value!);
  }
  return cv;
}
import { ANCHO_CONTINENTE, LAT_CALMA, LAT_RUTA, ZONAS, distanciaContinente } from './geografia';
import type { Bando } from '../cuenta';
import type { IslaMundo, Posicion, TipoBarco } from './habitantes';

export interface Marcador {
  id: string;
  nombre: string;
  bando: Bando;
  aspecto: AspectoPersonaje;
  posicion: Posicion;
  barco: TipoBarco;
  /** Colores propios del barco (si el jugador lo ha personalizado). */
  navio?: Partial<AspectoBarco>;
  esMio: boolean;
  /** Si está quieto haciendo algo (entrenando, descansando...), no pasea. */
  quieto?: boolean;
  /** Texto de lo que hace, para la etiqueta del jugador. */
  actividad?: string;
}

export interface Mapa {
  visible: boolean;
  mostrar(lat: number, lon: number, zoom?: number): void;
  ocultar(): void;
  centrarEn(lat: number, lon: number, zoom?: number): void;
  /** Zoom en el que la isla se ve a tamaño real del personaje. */
  zoomIsla(isla: IslaMundo): number;
  /** La cámara sigue a ese personaje hasta que el jugador mueva el mapa. */
  seguir(id: string | null): void;
  /** Punto exacto del mapa donde está un personaje (en su sitio de la isla). */
  posicionDe(m: Marcador): { lat: number; lon: number };
}

const envolver = (g: number) => ((((g + 180) % 360) + 360) % 360) - 180;
const RGB = PALETA.map((p) => hexARgb(p.hex));
const COLOR_BANDO: Record<Bando, string> = { pirata: '#e88ba0', marine: '#5cc3d8', revolucionario: '#8cc85a' };

function aCanvas(L: Lienzo) {
  const cv = document.createElement('canvas');
  cv.width = L.w; cv.height = L.h;
  cv.getContext('2d')!.putImageData(new ImageData(L.aRGBA(), L.w, L.h), 0, 0);
  return cv;
}
const hash = (x: number, y: number) => {
  let h = (x * 374761393 + y * 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};

/** Avisa (una vez por tipo de fallo) para poder arreglarlo; el mapa sigue funcionando. */
const fallosVistos = new Set<string>();
function avisarFallo(donde: string, e: unknown) {
  const msg = e instanceof Error ? e.message : String(e);
  const clave = donde.replace(/ .*/, '') + msg;
  if (fallosVistos.has(clave)) return;
  fallosVistos.add(clave);
  console.error('[mapa]', donde, e);
  window.dispatchEvent(new CustomEvent('opw-fallo', { detail: { donde, mensaje: msg, pila: e instanceof Error ? e.stack ?? '' : '' } }));
}

export function crearMapa(
  contenedor: HTMLElement,
  islas: IslaMundo[],
  opciones: {
    marcadores: () => Marcador[];
    alAlejar: (lat: number, lon: number) => void;
    alTocar: (m: Marcador | null, isla: IslaMundo | null) => void;
    /** Dónde está anclado el barco fantasma (durante su evento), o null. */
    barcoFantasma?: () => { lat: number; lon: number } | null;
  },
): Mapa {
  const lienzo = document.createElement('canvas');
  lienzo.className = 'mapa-lienzo';
  const capa = document.createElement('div');
  capa.className = 'mapa-etiquetas';
  contenedor.append(lienzo, capa);
  const ctx = lienzo.getContext('2d')!;

  const P = window.innerWidth < 700 ? 2 : 3;        // píxeles de pantalla por píxel del mapa
  let W = 0, H = 0;
  let lat0 = 0, lon0 = 0, k = 10;                   // k: píxeles del mapa por grado
  let kMin = 6;
  const kMax = 420;
  let fondo: ImageData | null = null;
  let fondoClave = '';
  let vivo = false;

  // Sprites de barcos (y su versión mirando a la izquierda) y de personajes
  const barcos = Object.fromEntries(BARCOS_PRUEBA.map((b) => {
    const L = b.dibujar();
    return [b.id, { der: aCanvas(L), izq: aCanvas(L.voltear()) }];
  })) as Record<TipoBarco, { der: HTMLCanvasElement; izq: HTMLCanvasElement }>;
  const barcosPropios = new Map<string, { der: HTMLCanvasElement; izq: HTMLCanvasElement }>();
  const barcoPropio = (tipo: TipoBarco, navio: Partial<AspectoBarco>) => {
    const clave = tipo + JSON.stringify(navio);
    let b = barcosPropios.get(clave);
    if (!b) { const L = dibujarBarco(tipo, navio); b = { der: aCanvas(L), izq: aCanvas(L.voltear()) }; barcosPropios.set(clave, b); }
    return b;
  };
  const barcoFantasma = aCanvas(dibujarBarcoFantasma().voltear());
  const spritesPersonaje = new Map<string, HTMLCanvasElement>();
  const spritePersonaje = (m: Marcador, izq = false) => {
    const clave = `${m.id}:${izq ? 'i' : 'd'}:${JSON.stringify(m.aspecto).length}`;
    let s = spritesPersonaje.get(clave);
    if (!s) { const L = dibujarPersonaje(m.aspecto); s = aCanvas(izq ? L.voltear() : L); spritesPersonaje.set(clave, s); }
    return s;
  };

  function redimensionar() {
    W = Math.ceil(contenedor.clientWidth / P);
    H = Math.ceil(contenedor.clientHeight / P);
    lienzo.width = W; lienzo.height = H;
    kMin = Math.max(3, W / 55);
    fondoClave = '';
  }
  window.addEventListener('resize', redimensionar);

  const cosLat = () => Math.cos(lat0 * Math.PI / 180);
  const aPantalla = (lat: number, lon: number): [number, number] => [W / 2 + envolver(lon - lon0) * cosLat() * k, H / 2 - (lat - lat0) * k];
  const aMundo = (x: number, y: number): [number, number] => [lat0 - (y - H / 2) / k, envolver(lon0 + (x - W / 2) / (k * cosLat()))];

  // --- Fondo: mar, franjas en calma, ruta central, continente y polos
  function pintarFondo() {
    // Estilo limpio: azul liso con un degradado muy suave y pocas olitas largas
    const img = ctx.createImageData(W, H);
    const d = img.data;
    const cl = cosLat();
    const MAR: [number, number, number] = [43, 124, 192], MAR2: [number, number, number] = [39, 113, 180];
    const OLA: [number, number, number] = [86, 158, 216], CALMA: [number, number, number] = [74, 150, 208], CALMA_OLA: [number, number, number] = [120, 184, 228];
    const HIELO: [number, number, number] = [226, 236, 242], ROCA: [number, number, number] = [112, 106, 136], ROCA2: [number, number, number] = [92, 86, 116];
    const NIEVE: [number, number, number] = [236, 240, 244], VERDE: [number, number, number] = [86, 160, 82], ORILLA: [number, number, number] = [132, 200, 232];
    for (let y = 0; y < H; y++) {
      const lat = lat0 - (y - H / 2) / k;
      const al = Math.abs(lat);
      for (let x = 0; x < W; x++) {
        const lon = lon0 + (x - W / 2) / (k * cl);
        // Olas: trazos finos y largos en celdas fijas al mundo (no «bailan» al moverse)
        const fx = lon * cl * k, fy = lat * k;
        const gx = Math.floor(fx / 26), gy = Math.floor(fy / 14);
        const lx = fx - gx * 26, ly = Math.floor(fy - gy * 14);
        const h = hash(gx, gy);
        const ola = h < 0.16 && ly === 7 && lx > 3 + h * 30 && lx < 12 + h * 60;
        // Degradado suave (sin tramas): dos tonos de azul mezclados
        const t = 0.5 + 0.5 * Math.sin(lat * 0.11 + 1.3) * Math.sin(lon * 0.08);
        let c: [number, number, number] = [MAR[0] + (MAR2[0] - MAR[0]) * t, MAR[1] + (MAR2[1] - MAR[1]) * t, MAR[2] + (MAR2[2] - MAR[2]) * t];
        if (ola) c = OLA;
        if (al >= LAT_RUTA && al < LAT_CALMA) c = ola ? CALMA_OLA : CALMA;
        if (al > 79) c = HIELO;
        const dc = distanciaContinente(lon, lat);
        const ancho = ANCHO_CONTINENTE + Math.sin(lat * 0.7) * 0.6;
        if (dc < ancho) {
          const u = dc / ancho;
          c = u < 0.25 ? NIEVE : u < 0.7 ? ROCA : u < 0.93 ? VERDE : ROCA2;
        } else if (dc < ancho + 0.35) c = ORILLA;
        const i = (y * W + x) * 4;
        d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = 255;
      }
    }
    fondo = img;
  }

  // --- Etiquetas HTML (nombres de islas, zonas, "Tú")
  const pool = new Map<string, HTMLElement>();
  let usadas = new Set<string>();
  function etiqueta(id: string, html: string, x: number, y: number, clase: string) {
    let el = pool.get(id);
    if (!el) { el = document.createElement('div'); pool.set(id, el); capa.append(el); }
    if (el.dataset.html !== html) { el.innerHTML = html; el.dataset.html = html; }
    el.className = `mapa-etq ${clase}`;
    el.style.transform = `translate(${Math.round(x * P)}px, ${Math.round(y * P)}px) translate(-50%, -50%)`;
    usadas.add(id);
  }

  let tocables: { m: Marcador; x: number; y: number; r: number }[] = [];
  let islasEnPantalla: { isla: IslaMundo; x: number; y: number; r: number }[] = [];

  /** Sitio (en px de escena) que ocupa un personaje en su isla. */
  /** Vecinos de cada sitio libre (para pasear de uno a otro sin cruzar la isla entera). */
  const vecinosCache = new WeakMap<object, number[][]>();
  function vecinos(sitios: [number, number][]) {
    let v = vecinosCache.get(sitios);
    if (!v) {
      v = sitios.map(([x, y], i) => sitios.map((q, j) => [j, Math.hypot(q[0] - x, q[1] - y)] as const)
        .filter(([j]) => j !== i).sort((a, b) => a[1] - b[1]).slice(0, 4).map(([j]) => j));
      vecinosCache.set(sitios, v);
    }
    return v;
  }
  const hashN = (a: number, b: number) => { let h = (a * 374761393 + b * 668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return (h ^ (h >>> 16)) >>> 0; };

  /**
   * Dónde está un personaje dentro de su isla AHORA: camina de un sitio a otro cercano
   * (con el reloj real, así todos lo ven en el mismo sitio). Devuelve [x, y, mira a la izquierda, andando].
   */
  function sitioEn(m: Marcador, isla: IslaMundo, t = Date.now()): [number, number, boolean, boolean] {
    const sitios = escenario(isla).sitios;
    let h = 0; for (const ch of m.id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const n = sitios.length;
    if (n < 2) return [sitios[0][0], sitios[0][1], false, false];
    if (m.quieto) { const q = sitios[m.esMio ? 0 : 1 + (h % (n - 1))]; return [q[0], q[1], false, false]; }
    const v = vecinos(sitios);
    const SEG = 9000;                       // 9 s por tramo: ~5 s andando y ~4 s parado
    const s = (t + (h % SEG)) / SEG;
    const seg = Math.floor(s), u = s - seg;
    const bloque = Math.floor(seg / 40);
    let idx = (h + bloque * 7919) % n;
    for (let k = bloque * 40; k < seg; k++) idx = v[idx][hashN(h, k) % v[idx].length];
    const sig = v[idx][hashN(h, seg) % v[idx].length];
    const [ax, ay] = sitios[idx], [bx, by] = sitios[sig];
    if (u < 0.6) {
      const f = u / 0.6, e = f * f * (3 - 2 * f);
      return [ax + (bx - ax) * e, ay + (by - ay) * e, bx < ax, true];
    }
    return [bx, by, bx < ax, false];
  }
  /** Escala de escena de una isla con el zoom actual (1 = tamaño real del personaje). */
  const escalaIsla = (isla: IslaMundo) => (2 * isla.radio * k) / diametroEscena(isla.radio);

  function dibujar(ahora: number) {
    const clave = `${W}x${H}:${lat0.toFixed(4)}:${lon0.toFixed(4)}:${k.toFixed(3)}`;
    if (clave !== fondoClave) { pintarFondo(); fondoClave = clave; }
    ctx.putImageData(fondo!, 0, 0);
    ctx.imageSmoothingEnabled = false;
    usadas = new Set();
    islasEnPantalla = [];
    tocables = [];

    // Cosas que se ordenan por profundidad (su base): objetos de las islas cercanas y personajes en ellas
    const capas: { y: number; pintar: () => void }[] = [];
    const sombras: [number, number, number][] = [];
    const enEscena = new Map<number, { x: number; y: number; s: number }>();

    // Halo de agua clara alrededor de cada isla (suave, sin tramas)
    for (const isla of islas) {
      if (isla.bioma === 'flotante') continue;
      const [x, y] = aPantalla(isla.lat, isla.lon);
      const rad = (isla.radio / FRACCION_TIERRA) * k * 1.15;
      if (rad < 2.5 || x + rad < 0 || x - rad > W || y + rad < 0 || y - rad > H) continue;
      const g = ctx.createRadialGradient(x, y, rad * 0.45, x, y, rad);
      g.addColorStop(0, 'rgba(150,222,244,0.95)');
      g.addColorStop(0.55, 'rgba(110,196,236,0.6)');
      g.addColorStop(1, 'rgba(70,150,212,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill();
    }
    // Islas
    for (const isla of islas) {
      const [x, y] = aPantalla(isla.lat, isla.lon);
      const tam = (2 * isla.radio / FRACCION_TIERRA) * k;
      if (x + tam < 0 || x - tam > W || y + tam < 0 || y - tam > H) continue;
      if (tam < 3) { ctx.fillStyle = PALETA[C.arena - 1].hex; ctx.fillRect(Math.round(x), Math.round(y), 1, 1); continue; }
      const s = escalaIsla(isla);
      const t = Math.round(tam);
      if (s >= UMBRAL_ESCENA) {
        // De cerca: suelo grande y objetos de verdad
        const suelo = sueloCanvas(isla);
        const ts = Math.round(suelo.width * 2 * s);
        ctx.drawImage(suelo, Math.round(x - ts / 2), Math.round(y - ts / 2), ts, ts);
        enEscena.set(isla.id, { x, y, s });
        for (const o of escenario(isla).objetos) {
          if (o.sprite.w < 2) continue;
          const sp = canvasGrueso(o.sprite);          // píxeles el doble de grandes y contorno grueso
          const ox = x + o.x * s, oy = y + o.y * s;
          const w = Math.round(sp.width * 2 * s), h = Math.round(sp.height * 2 * s);
          if (ox + w < 0 || ox - w > W || oy - h > H || oy + 10 < 0) continue;
          if (o.sombra) sombras.push([ox, oy, o.sombra * s]);
          capas.push({ y: oy, pintar: () => ctx.drawImage(sp, Math.round(ox - w / 2), Math.round(oy - h + 4 * s), w, h) });
        }
      } else {
        ctx.drawImage(spriteIsla(isla, tam), Math.round(x - t / 2), Math.round(y - t / 2), t, t);
      }
      islasEnPantalla.push({ isla, x, y, r: (t / 2) * FRACCION_TIERRA });
      if (t * P > 90) {
        const extra = isla.especial === 'base' ? '<small>Base de la marina</small>' : isla.especial === 'taberna' ? '<small>Taberna</small>'
          : isla.especial === 'maestro' ? '<small>Maestro</small>' : '';
        const yE = Math.max(14, y - (t / 2) * FRACCION_TIERRA - 6);
        etiqueta(`i${isla.id}`, `${isla.nombre}${t * P > 260 ? extra : ''}`, x, yE, 'etq-isla');
      }
    }

    // Zonas (de lejos)
    if (k < kMin * 3) {
      for (const z of Object.values(ZONAS)) {
        if (!z.etiqueta) continue;
        const [x, y] = aPantalla(z.etiqueta.lat, z.etiqueta.lon);
        if (x > -50 && x < W + 50 && y > -20 && y < H + 20) etiqueta(`z${z.id}`, z.nombre, x, y, `etq-zona etq-${z.id}`);
      }
    }

    // Barco fantasma anclado junto a su isla (translúcido y parpadeando)
    try {
      const bf = opciones.barcoFantasma?.();
      if (bf) {
        const [x, y] = aPantalla(bf.lat, bf.lon);
        const esc = Math.min(2, Math.max(0.34, k / 230));
        const w = Math.max(8, Math.round(barcoFantasma.width * esc)), h = Math.max(6, Math.round(barcoFantasma.height * esc));
        if (x > -w && x < W + w && y > -h && y < H + h) {
          const balanceo = Math.round(Math.sin(ahora / 700) * 2 * esc);
          const alfa = 0.55 + 0.2 * Math.sin(ahora / 350);
          capas.push({ y, pintar: () => { ctx.globalAlpha = alfa; ctx.drawImage(barcoFantasma, Math.round(x - w / 2), Math.round(y - h + balanceo), w, h); ctx.globalAlpha = 1; } });
        }
      }
    } catch (e) { avisarFallo('barco fantasma', e); }

    // Personajes y barcos
    const escGlobal = Math.min(2, Math.max(0.34, k / 230));
    let marcadores: Marcador[] = [];
    try { marcadores = opciones.marcadores(); } catch (e) { avisarFallo('marcadores', e); }
    let yo: { x: number; y: number; alto: number } | null = null;
    for (const m of marcadores) try {
      const pos = m.posicion;
      let [x, y] = aPantalla(pos.lat, pos.lon);
      const isla = pos.islaId !== undefined && !pos.navegando ? islas[pos.islaId] : null;
      const escena = isla ? enEscena.get(isla.id) : undefined;
      let izq = false, andando = false;
      if (isla) {
        const [sx, sy, iz, an] = sitioEn(m, isla);
        izq = iz; andando = an;
        const f = escena ? escena.s : (2 * isla.radio * k) / diametroEscena(isla.radio);
        x += sx * f; y += sy * f;
      }
      if (x < -60 || x > W + 60 || y < -60 || y > H + 80) continue;
      if (pos.navegando) {
        const b = m.navio ? barcoPropio(m.barco, m.navio) : barcos[m.barco];
        const sp = pos.rumbo > 0 ? b.der : b.izq;
        const w = Math.max(6, Math.round(sp.width * escGlobal)), h = Math.max(4, Math.round(sp.height * escGlobal));
        const balanceo = Math.round(Math.sin(ahora / 400 + x) * escGlobal);
        capas.push({ y, pintar: () => {
          ctx.drawImage(sp, Math.round(x - w / 2), Math.round(y - h + 2 + balanceo), w, h);
          ctx.fillStyle = PALETA[C.espuma - 1].hex;
          for (let i = 1; i <= 3; i++) ctx.fillRect(Math.round(x - pos.rumbo * (w / 2 + i * 3 * escGlobal)), Math.round(y + 1), Math.max(1, Math.round(2 * escGlobal)), 1);
        } });
        tocables.push({ m, x, y: y - h / 2, r: Math.max(6, w / 2) });
        if (m.esMio) yo = { x, y, alto: h };
      } else if (escena) {
        const s = escena.s;
        const sp = spritePersonaje(m, izq);
        const w = Math.round(32 * s);
        // Al andar da saltitos; quieto, respira; entrenando, se mueve deprisa
        const respira = andando ? -Math.round(Math.abs(Math.sin(ahora / 110)) * 1.5 * s)
          : m.actividad === 'Entrenando' ? -Math.round(Math.abs(Math.sin(ahora / 90)) * 2 * s)
          : Math.round(Math.sin(ahora / 600 + x * 0.1) * 0.6 * s);
        sombras.push([x, y, 7 * s]);
        capas.push({ y, pintar: () => ctx.drawImage(sp, Math.round(x - w / 2), Math.round(y - w + 2 * s + respira), w, w) });
        tocables.push({ m, x, y: y - w / 2, r: Math.max(8, w / 2.5) });
        if (m.esMio) yo = { x, y, alto: w };
      } else {
        capas.push({ y, pintar: () => {
          ctx.fillStyle = '#1a1423'; ctx.fillRect(Math.round(x) - 2, Math.round(y) - 2, 4, 4);
          ctx.fillStyle = m.esMio ? '#f2b63d' : COLOR_BANDO[m.bando]; ctx.fillRect(Math.round(x) - 1, Math.round(y) - 1, 2, 2);
        } });
        tocables.push({ m, x, y, r: 5 });
        if (m.esMio) yo = { x, y, alto: 4 };
      }
      if (m.id === siguiendo) yoPantalla = { x, y: y - 16 };
      if (m.esMio && yo) etiqueta('yo', `<span class="pin-yo">Tú · ${m.nombre}${m.actividad ? ` · ${m.actividad}` : ''}</span>`, yo.x, yo.y - yo.alto - 6, 'etq-yo');
    } catch (e) { avisarFallo(`personaje ${m.id}`, e); }   // uno que falle no rompe a los demás

    // Sombras suaves y luego todo ordenado de atrás hacia delante
    ctx.fillStyle = 'rgba(18, 20, 40, 0.28)';
    for (const [x, y, rx] of sombras) { ctx.beginPath(); ctx.ellipse(x, y, rx, rx * 0.35, 0, 0, Math.PI * 2); ctx.fill(); }
    capas.sort((a, b) => a.y - b.y);
    for (const c of capas) { try { c.pintar(); } catch (e) { avisarFallo('capa', e); } }

    for (const [id, el] of pool) if (!usadas.has(id)) { el.remove(); pool.delete(id); }
    // Seguir al personaje: la cámara se acerca poco a poco a su posición
    if (siguiendo && yoPantalla) {
      const dx = yoPantalla.x - W / 2, dy = yoPantalla.y - H / 2;
      if (Math.abs(dx) + Math.abs(dy) > 0.5) { lon0 = envolver(lon0 + (dx * 0.12) / (k * cosLat())); lat0 -= (dy * 0.12) / k; }
    }
  }
  let siguiendo: string | null = null;
  let yoPantalla: { x: number; y: number } | null = null;

  function bucle() {
    if (!vivo) return;
    // Primero se pide el siguiente cuadro: si algo falla al dibujar este, el mapa NO se queda pegado
    requestAnimationFrame(bucle);
    try { dibujar(performance.now()); } catch (e) { avisarFallo('mapa', e); }
  }

  // --- Interacción: arrastrar, rueda y pellizco
  const punteros = new Map<number, { x: number; y: number }>();
  let pellizco = 0;
  let movido = 0;
  const limitar = () => { lat0 = Math.max(-82, Math.min(82, lat0)); lon0 = envolver(lon0); };
  function zoomEn(factor: number, sx: number, sy: number) {
    const [la, lo] = aMundo(sx, sy);
    const kNuevo = Math.min(kMax, k * factor);
    k = kNuevo;
    const [la2, lo2] = aMundo(sx, sy);
    lat0 += la - la2; lon0 += envolver(lo - lo2);
    limitar();
    if (k < kMin * 0.8) { vivo = false; opciones.alAlejar(lat0, lon0); }
  }
  lienzo.addEventListener('pointerdown', (e) => {
    lienzo.setPointerCapture(e.pointerId);
    punteros.set(e.pointerId, { x: e.clientX, y: e.clientY });
    movido = 0;
    if (punteros.size === 2) { const [a, b] = [...punteros.values()]; pellizco = Math.hypot(a.x - b.x, a.y - b.y); }
  });
  lienzo.addEventListener('pointermove', (e) => {
    const ant = punteros.get(e.pointerId);
    if (!ant) return;
    const act = { x: e.clientX, y: e.clientY };
    punteros.set(e.pointerId, act);
    if (punteros.size === 1) {
      const dx = (act.x - ant.x) / P, dy = (act.y - ant.y) / P;
      movido += Math.abs(dx) + Math.abs(dy);
      lat0 += dy / k; lon0 -= dx / (k * cosLat());
      if (movido > 4) siguiendo = null;   // si el jugador mueve el mapa, deja de seguir
      limitar();
    } else if (punteros.size === 2) {
      const [a, b] = [...punteros.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (pellizco > 0) {
        const r = lienzo.getBoundingClientRect();
        zoomEn(dist / pellizco, ((a.x + b.x) / 2 - r.left) / P, ((a.y + b.y) / 2 - r.top) / P);
      }
      pellizco = dist;
      movido += 10;
    }
  });
  const soltar = (e: PointerEvent) => {
    const estaba = punteros.has(e.pointerId);
    punteros.delete(e.pointerId);
    if (punteros.size < 2) pellizco = 0;
    if (estaba && punteros.size === 0 && movido < 6) {
      const r = lienzo.getBoundingClientRect();
      const x = (e.clientX - r.left) / P, y = (e.clientY - r.top) / P;
      const toque = tocables.filter((t) => Math.hypot(t.x - x, t.y - y) < t.r + 4).sort((a, b) => Number(b.m.esMio) - Number(a.m.esMio))[0];
      const isla = islasEnPantalla.find((i) => Math.hypot(i.x - x, i.y - y) < i.r);
      opciones.alTocar(toque?.m ?? null, toque ? null : isla?.isla ?? null);
    }
  };
  lienzo.addEventListener('pointerup', soltar);
  lienzo.addEventListener('pointercancel', soltar);
  let abiertoEn = 0;
  lienzo.addEventListener('wheel', (e) => {
    e.preventDefault();
    if (performance.now() - abiertoEn < 500) return;   // la rueda que venía del planeta no cuenta
    const r = lienzo.getBoundingClientRect();
    const f = Math.min(1.25, Math.max(0.8, Math.exp(-e.deltaY * 0.0015)));
    zoomEn(f, (e.clientX - r.left) / P, (e.clientY - r.top) / P);
  }, { passive: false });

  const mapa: Mapa = {
    visible: false,
    mostrar(lat, lon, zoom) {
      redimensionar();
      lat0 = lat; lon0 = lon; k = zoom ?? kMin * 1.4;
      limitar();
      contenedor.classList.add('activo');
      mapa.visible = true;
      abiertoEn = performance.now();
      if (!vivo) { vivo = true; bucle(); }
    },
    ocultar() {
      vivo = false;
      mapa.visible = false;
      contenedor.classList.remove('activo');
    },
    centrarEn(lat, lon, zoom) {
      // Animación suave hasta el destino
      const de = { lat: lat0, lon: lon0, k }, a = { lat, lon, k: zoom ?? k };
      const dlon = envolver(a.lon - de.lon);
      const t0 = performance.now(), dur = 700;
      const paso = (t: number) => {
        const f = Math.min(1, (t - t0) / dur), s = f * f * (3 - 2 * f);
        lat0 = de.lat + (a.lat - de.lat) * s; lon0 = envolver(de.lon + dlon * s);
        k = Math.exp(Math.log(de.k) + (Math.log(a.k) - Math.log(de.k)) * s);
        if (f < 1 && vivo) requestAnimationFrame(paso);
      };
      requestAnimationFrame(paso);
    },
    zoomIsla(isla) {
      redimensionar();
      return Math.min(kMax, diametroEscena(isla.radio) / (2 * isla.radio));   // escala 1: tamaño real
    },
    seguir(id) { siguiendo = id; yoPantalla = null; },
    posicionDe(m) {
      const pos = m.posicion;
      if (pos.navegando || pos.islaId === undefined) return { lat: pos.lat, lon: pos.lon };
      const isla = islas[pos.islaId];
      const [sx, sy] = sitioEn(m, isla);
      const gradosPorPx = (2 * isla.radio) / diametroEscena(isla.radio);
      return { lat: isla.lat - sy * gradosPorPx, lon: envolver(isla.lon + (sx * gradosPorPx) / Math.cos(isla.lat * Math.PI / 180)) };
    },
  };
  return mapa;
}
