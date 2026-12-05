// El Capitán Fantasma: dibujo propio (no usa el creador de personajes). Espectral, de frente,
// con tricornio raído, ojos que brillan, sable de niebla y una cola de bruma en vez de piernas.
import { Lienzo } from './lienzo';
import { C } from './paleta';
import { dibujarBarco } from './barcos';

export function dibujarFantasma(): Lienzo {
  const L = new Lienzo(32, 32);
  const piel = C.espuma, pielS = C.bajio, ropa = C.mar, ropaS = C.marHondo, bruma = C.bajio;
  // Cola de bruma (sin piernas): se estrecha y se deshace hacia abajo
  for (let y = 23; y <= 30; y++) {
    const ancho = Math.max(1, 9 - (y - 23));
    const ondula = Math.round(Math.sin(y * 0.9) * 1.5);
    for (let x = 16 - ancho + ondula; x <= 15 + ancho + ondula; x++) if (y < 27 || (x + y) % 2 === 0) L.px(x, y, y < 26 ? ropaS : bruma);
  }
  // Casaca larga y rota
  L.rect(9, 14, 14, 10, ropa);
  L.rect(9, 14, 3, 10, ropaS); L.rect(20, 14, 3, 10, ropaS);
  for (const x of [9, 12, 15, 18, 21]) L.px(x, 23, 0);                     // bajo deshilachado
  L.rect(14, 14, 4, 7, C.niebla);                                           // camisa
  for (let y = 15; y <= 19; y += 2) L.px(13, y, C.limon);                   // botones que brillan
  L.rect(9, 20, 14, 1, C.abismo); L.px(16, 20, C.limon);                    // cinturón con hebilla
  // Brazos: uno abierto (con garra) y el otro con el sable de niebla
  L.rect(6, 15, 3, 6, ropaS); L.rect(5, 21, 3, 2, piel); L.px(4, 22, piel); // mano huesuda
  L.rect(23, 15, 3, 5, ropaS); L.rect(24, 20, 3, 2, piel);
  L.linea(26, 19, 30, 6, C.hueso); L.linea(27, 19, 31, 7, C.espuma);       // hoja
  L.rect(24, 19, 4, 1, C.limon);                                            // guarda
  // Cabeza: calavera pálida con barba de niebla
  L.rect(11, 6, 10, 8, piel); L.rect(19, 6, 2, 8, pielS);
  L.rect(12, 9, 3, 2, C.abismo); L.rect(17, 9, 3, 2, C.abismo);             // cuencas
  L.px(13, 9, C.limon); L.px(18, 9, C.limon);                               // ojos encendidos
  L.px(15, 11, pielS); L.px(16, 11, pielS);                                 // nariz
  for (let x = 12; x <= 19; x++) L.px(x, 12 + (x % 2), C.niebla);           // barba rota
  L.rect(13, 13, 6, 2, C.niebla); L.px(14, 15, C.niebla); L.px(17, 15, C.niebla);
  // Tricornio raído con calavera
  L.rect(8, 4, 16, 2, C.abismo); L.rect(10, 2, 12, 2, C.abismo); L.rect(12, 1, 8, 1, C.abismo);
  L.px(8, 3, C.abismo); L.px(23, 3, C.abismo);
  for (const x of [9, 14, 20]) L.px(x, 5, 0);                               // rotos
  L.px(15, 2, C.hueso); L.px(16, 2, C.hueso); L.px(15, 3, C.hueso); L.px(16, 3, C.hueso);
  // Pluma desflecada
  L.linea(21, 1, 25, 0, C.niebla);
  L.contorno(C.abismo);
  // Bruma suelta alrededor
  for (const [x, y] of [[3, 12], [28, 24], [5, 27], [26, 29], [2, 18]]) L.px(x, y, bruma);
  return L;
}

/** El barco fantasma que aparece en el mapa durante el evento: un galeón gris y roto. */
export function dibujarBarcoFantasma(): Lienzo {
  return dibujarBarco('galeon', { colorCasco: C.piedra, colorVela: C.niebla, colorBandera: C.abismo, colorInsignia: C.espuma });
}
