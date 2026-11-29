// Pinta las texturas del planeta (mapa equirectangular) con la paleta del juego.
import { Lienzo } from '../arte/lienzo';
import { C, PALETA } from '../arte/paleta';
import { formaIsla } from '../arte/islaDetalle';
import {
  ANCHO_CONTINENTE, LAT_CALMA, LAT_RUTA, crearRuido, distanciaContinente, type Isla,
} from './geografia';


/** Textura en color directo (RGB), con la misma forma que un Lienzo para el planeta. */
export interface TexturaRGB { w: number; h: number; aRGBA(): Uint8ClampedArray }

/**
 * Textura del planeta con el mismo estilo limpio que el mapa de cerca: azul liso con un degradado suave,
 * franjas en calma más claras, halo celeste alrededor de cada isla y tierra de colores lisos (sin tramas).
 */
export function pintarPlaneta(islas: Isla[], ancho = 1024): TexturaRGB {
  const alto = ancho / 2;
  const d = new Uint8ClampedArray(ancho * alto * 4);
  const MAR = [43, 124, 192], MAR2 = [39, 113, 180], CALMA = [74, 150, 208], HIELO = [226, 236, 242];
  const ROCA = [112, 106, 136], ROCA2 = [92, 86, 116], NIEVE = [236, 240, 244], VERDE = [86, 160, 82], ORILLA = [132, 200, 232];
  const pon = (x: number, y: number, c: number[]) => { const i = (y * ancho + x) * 4; d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = 255; };
  for (let y = 0; y < alto; y++) {
    const lat = 90 - ((y + 0.5) / alto) * 180;
    const al = Math.abs(lat);
    for (let x = 0; x < ancho; x++) {
      const lon = ((x + 0.5) / ancho) * 360 - 180;
      const t = 0.5 + 0.5 * Math.sin(lat * 0.11 + 1.3) * Math.sin(lon * 0.08);
      let c = [MAR[0] + (MAR2[0] - MAR[0]) * t, MAR[1] + (MAR2[1] - MAR[1]) * t, MAR[2] + (MAR2[2] - MAR[2]) * t];
      if (al >= LAT_RUTA && al < LAT_CALMA) c = CALMA;
      if (al > 79) c = HIELO;
      const dc = distanciaContinente(lon, lat);
      const anchoC = ANCHO_CONTINENTE + Math.sin(lat * 0.7) * 0.6;
      if (dc < anchoC) { const u = dc / anchoC; c = u < 0.25 ? NIEVE : u < 0.7 ? ROCA : u < 0.93 ? VERDE : ROCA2; if (al > 76) c = NIEVE; }
      else if (dc < anchoC + 0.35) c = ORILLA;
      pon(x, y, c);
    }
  }
  // Islas: halo de agua clara y tierra lisa (misma forma que en el mapa)
  const hex = (c: number) => { const h = PALETA[c - 1].hex; return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; };
  const COLORES: Record<string, [number, number]> = {
    tropical: [C.arena, C.hoja], nevada: [C.niebla, C.hueso], volcanica: [C.sombraVioleta, C.piedra], desierto: [C.pergamino, C.arena],
    flotante: [C.hueso, C.hoja], ciudad: [C.arena, C.hoja], ruinas: [C.arena, C.hoja],
  };
  const gx = ancho / 360, gy = alto / 180;
  const HALO = 1.55, HALO_C = [150, 222, 244];
  for (const isla of islas) {
    const cx = (isla.lon + 180) * gx, cy = (90 - isla.lat) * gy;
    const esc = 1 / Math.max(0.25, Math.cos(isla.lat * Math.PI / 180));
    const rx = isla.radio * gx * esc, ry = isla.radio * gy;
    const forma = formaIsla(isla.id);
    const [orilla, tierra] = COLORES[isla.bioma].map(hex);
    const anchoOrilla = Math.max(0.12, 1.2 / Math.max(1, ry));
    for (let y = Math.floor(cy - ry * HALO - 1); y <= cy + ry * HALO + 1; y++) {
      if (y < 0 || y >= alto) continue;
      for (let x = Math.floor(cx - rx * HALO - 1); x <= cx + rx * HALO + 1; x++) {
        const dx = (x + 0.5 - cx) / rx, dy = (y + 0.5 - cy) / ry;
        const v = Math.hypot(dx, dy) / forma(Math.atan2(dy, dx));
        if (v >= HALO) continue;
        const xx = ((x % ancho) + ancho) % ancho;
        const i = (y * ancho + xx) * 4;
        if (v < 1) pon(xx, y, v > 1 - anchoOrilla ? orilla : tierra);
        else if (isla.bioma !== 'flotante') {
          const a = Math.min(0.9, ((HALO - v) / (HALO - 1)) * 0.9);
          d[i] = d[i] + (HALO_C[0] - d[i]) * a; d[i + 1] = d[i + 1] + (HALO_C[1] - d[i + 1]) * a; d[i + 2] = d[i + 2] + (HALO_C[2] - d[i + 2]) * a;
        }
      }
    }
  }
  return { w: ancho, h: alto, aRGBA: () => d };
}

/** Nubes: blanco donde el ruido supera un umbral, transparente el resto. */
export function pintarNubes(ancho = 512): Lienzo {
  const alto = ancho / 2;
  const L = new Lienzo(ancho, alto);
  const ruido = crearRuido(99, 22);
  for (let y = 0; y < alto; y++) {
    const lat = 90 - ((y + 0.5) / alto) * 180;
    for (let x = 0; x < ancho; x++) {
      const lon = ((x + 0.5) / ancho) * 360 - 180;
      const n = ruido(lon * 3, lat * 2.5) + 0.35 * ruido(lon, lat) + 0.15 * Math.cos(lat * Math.PI / 30);
      if (n > 0.6) L.px(x, y, C.hueso);   // nubes lisas, sin trama
    }
  }
  return L;
}
