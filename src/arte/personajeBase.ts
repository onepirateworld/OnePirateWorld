// Personaje sobre el MODELO BASE fijo (de lado, mirando a la derecha). La pose y el cuerpo no cambian:
// solo se recolorea cada zona según la ropa, y encima van el pelo, el sombrero y los accesorios.
import { Lienzo } from './lienzo';
import { C, SOMBRA, LUZ } from './paleta';
import type { AspectoPersonaje, Piel } from './personajes';

// Zonas del modelo (22×32): H cabeza, E oreja, B ojos/cejas, W blanco del ojo, A brazo de delante,
// M mano de delante, T torso, G brazo de atrás, m mano de atrás, S cadera, L pierna de delante,
// l pierna de atrás, P pie de delante, p pie de atrás.
const MODELO = [
  '.....HHHHHHHHHHHH.....',
  '....HHHHHHHHHHHHHH....',
  '....HHHHHHHHHHHHHH....',
  '....HHHHHHHHHHHHHH....',
  '....HHHHHHHBHHHHBH....',
  '....HHHHHHHHBHHBHH....',
  '...HHHHHBBBBHHHBBB....',
  '...HEEHHBWWBHHHBWB....',
  '...HEEHHHWWBHHHBWH....',
  '...HHEHHHWWBHHHBWH....',
  '...HHHHHHHHHHHHHHH....',
  '......HHHHHHHHHHH.....',
  '....AAATTTTTTTTTTG....',
  '...AAAAATTTTTTTTTG....',
  '...AAAAATTTTTTTTTG....',
  '..AAAAATTTTTTTTTTGG...',
  '..AAAATTTTTTTTTTTGG...',
  '.AAAAATTTTTTTTTTTGG...',
  '.AAAA.TTTTTTTTTTGGGG..',
  '.AAAA..TTTTTTTTTGGGG..',
  'AAAA..SSSSSSSSSSSGGGG.',
  'MMMMM.LLLLSSSSSSSmmmm.',
  'MMMMM.LLLLLSSSSSlmmmm.',
  '.MMM.LLLLLLSSSSllmmm..',
  '.....LLLLLL..llll.....',
  '.....LLLLLL..llll.....',
  '.....LLLLL..llll......',
  '.....LLLL...llll......',
  '....LLLL....lll.......',
  '....LLLL....lll.......',
  '...PPPP.....ppppp.....',
  '...PPPP.....ppppp.....',
];
export const ANCHO_MODELO = 22, ALTO_MODELO = 32;
/** Lienzo final (con margen para el contorno): el modelo va desplazado (OX, OY). */
const LADO = 34, OX = 6, OY = 1;

const PIEL: Record<Piel, [number, number]> = {
  base: [C.niebla, C.piedra], muyClara: [C.pergamino, C.pielClara], clara: [C.pielClara, C.pielMedia],
  media: [C.pielMedia, C.pielOscura], oscura: [C.pielOscura, C.corteza], muyOscura: [C.corteza, C.noche],
};
const zona = (x: number, y: number) => MODELO[y]?.[x] ?? '.';

export function dibujarPersonajeBase(a: AspectoPersonaje): Lienzo {
  const L = new Lienzo(LADO, LADO);
  const P = (x: number, y: number, c: number) => L.px(x + OX, y + OY, c);
  const get = (x: number, y: number) => L.get(x + OX, y + OY);
  const [piel, pielS] = PIEL[a.piel];
  const ropa = a.colorRopa, ropaS = SOMBRA[ropa] ?? ropa;
  const pant = a.colorPantalon, pantS = SOMBRA[pant] ?? pant;
  const sinRopa = a.ropa === 'ninguna', sinPant = a.pantalon === 'ninguno';
  const brazoPiel = sinRopa || a.ropa === 'sinMangas';
  const brazo = a.ropa === 'chaleco' || a.ropa === 'chalecoCuero' || a.ropa === 'tirantes' ? C.hueso : a.ropa === 'capa' ? C.hueso : ropa;

  // ---- 1. Recolorear el modelo
  for (let y = 0; y < ALTO_MODELO; y++) for (let x = 0; x < ANCHO_MODELO; x++) {
    const z = zona(x, y);
    let c = 0;
    switch (z) {
      case 'H': c = piel; break;
      case 'E': c = pielS; break;
      case 'B': c = C.tinta; break;
      case 'W': c = C.hueso; break;
      case 'A': c = brazoPiel ? piel : brazo; break;
      case 'G': c = brazoPiel ? pielS : SOMBRA[brazo] ?? brazo; break;
      case 'M': c = piel; break;
      case 'm': c = pielS; break;
      case 'T': c = sinRopa ? piel : ropa; break;
      case 'S': c = sinPant ? C.hueso : pant; break;
      case 'L': c = sinPant || (a.pantalon === 'corto' && y >= 25) || (a.pantalon === 'rotos' && y >= 28) ? piel : pant; break;
      case 'l': c = sinPant || (a.pantalon === 'corto' && y >= 25) || (a.pantalon === 'rotos' && y >= 28) ? pielS : pantS; break;
      case 'P': c = a.calzado === 'descalzo' ? piel : a.colorCalzado; break;
      case 'p': c = a.calzado === 'descalzo' ? pielS : SOMBRA[a.colorCalzado] ?? a.colorCalzado; break;
    }
    if (c) P(x, y, c);
  }
  const en = (zs: string, f: (x: number, y: number) => void) => { for (let y = 0; y < ALTO_MODELO; y++) for (let x = 0; x < ANCHO_MODELO; x++) if (zs.includes(zona(x, y))) f(x, y); };

  // ---- 2. Detalles de la ropa (solo cambian colores dentro del torso, brazos y piernas)
  const r = a.ropa;
  if (r === 'rayas') en('TAG', (x, y) => { if (y % 2 === 1) P(x, y, C.hueso); });
  if (r === 'chaleco' || r === 'chalecoCuero') en('T', (x, y) => { if (x >= 10 && x <= 13) P(x, y, C.hueso); });
  if (r === 'tirantes') en('T', (x, y) => { P(x, y, C.hueso); if (x === 9 || x === 14) P(x, y, a.colorFaja || C.corteza); });
  if (r === 'sinMangas') en('T', (x, y) => { if (x >= 11 && x <= 13 && y <= 16) P(x, y, piel); });
  if (r === 'camisaAbierta') en('T', (x, y) => { if (y <= 15 && x >= 12 + (y - 12) && x <= 16 - (y - 12)) P(x, y, piel); });
  if (r === 'camisola') en('T', (x, y) => { if (x === 14 && y <= 16 && y % 2 === 0) P(x, y, C.tinta); });
  if (r === 'marinera') en('T', (x, y) => { if (y <= 13) P(x, y, C.azulMarina); if (y === 14 && x >= 12 && x <= 14) P(x, y, C.rojo); });
  if (r === 'cotaMalla') en('TAG', (x, y) => P(x, y, (x + y) % 2 ? C.niebla : C.piedra));
  if (['casaca', 'casacaAlmirante', 'casacaLegendaria', 'abrigo', 'gabardina', 'uniformeMarine', 'jubon'].includes(r)) {
    en('T', (x, y) => {
      if (r !== 'jubon' && r !== 'uniformeMarine' && x >= 14 && x <= 15) P(x, y, C.hueso);               // camisa por la abertura
      if (x === 12 && y % 2 === 1 && y < 19) P(x, y, r === 'casacaLegendaria' ? C.limon : C.oro);         // botones
      if (r === 'uniformeMarine' && y === 12) P(x, y, C.hueso);                                           // cuello
    });
    if (r === 'abrigo' || r === 'gabardina') en('LS', (x, y) => { if (y <= 23) P(x, y, ropa); });       // faldones
    if (r === 'casacaAlmirante' || r === 'casacaLegendaria') { en('A', (x, y) => { if (y === 12 || y === 20) P(x, y, C.oro); }); en('G', (x, y) => { if (y === 12) P(x, y, C.oro); }); }
  }
  if (r === 'capa') {                                    // capa por detrás, del hombro de atrás hacia abajo
    for (let y = 12; y <= 25; y++) for (let x = 16; x <= 21; x++) if (!get(x, y) || zona(x, y) === 'G') P(x, y, y === 25 ? ropaS : ropa);
    en('T', (x, y) => P(x, y, C.hueso));
  }
  if (a.colorFaja) en('S', (x, y) => { if (y === 20) P(x, y, a.colorFaja); });                          // faja / cinturón
  // Pantalón
  if (a.pantalon === 'rayas') en('LlS', (x, y) => { if (x % 2 === 0) P(x, y, C.hueso); });
  if (a.pantalon === 'uniforme') en('L', (x, y) => { if (zona(x + 1, y) !== 'L') P(x, y, C.azulMarina); });
  if (a.pantalon === 'rotos') { P(7, 25, piel); P(8, 24, LUZ[pant] ?? pant); }
  if (a.pantalon === 'corto') en('Ll', (x, y) => { if (y === 24) P(x, y, SOMBRA[pant] ?? pant); });
  // Calzado
  if (a.calzado === 'botasAltas' || a.calzado === 'botasHebilla') en('Ll', (x, y) => { if (y >= 27) P(x, y, zona(x, y) === 'L' ? a.colorCalzado : SOMBRA[a.colorCalzado] ?? a.colorCalzado); });
  if (a.calzado === 'botasHebilla') { P(5, 28, C.oro); P(13, 28, C.oro); }
  if (a.calzado === 'sandalias') en('Pp', (x, y) => { if (y === 30) P(x, y, zona(x, y) === 'P' ? piel : pielS); });
  if (a.calzado === 'zapatos') { P(5, 30, C.oro); }

  // ---- 3. Pelo (la parte de atrás de la cabeza es la izquierda)
  const pc = a.colorPelo, pcS = SOMBRA[pc] ?? pc;
  const cabeza = (x: number, y: number) => 'HEBW'.includes(zona(x, y));
  const pelo = (x: number, y: number, c = pc) => { if (cabeza(x, y) && !'BW'.includes(zona(x, y))) P(x, y, c); };
  const fuera = (x: number, y: number, c = pc) => { if (!get(x, y) || !cabeza(x, y)) P(x, y, c); };
  const p = a.pelo;
  if (p !== 'ninguno') {
    if (p === 'rapado') { for (let x = 4; x <= 17; x++) pelo(x, 0, pcS); for (let x = 4; x <= 8; x++) pelo(x, 1, pcS); }
    else if (p === 'cresta') { for (let y = 0; y <= 2; y++) for (let x = 7; x <= 13; x++) pelo(x, y, y === 2 ? pcS : pc); }
    else {
      for (let y = 0; y <= 2; y++) for (let x = 3; x <= 17; x++) pelo(x, y);
      for (let y = 3; y <= 6; y++) for (let x = 3; x <= 7; x++) pelo(x, y);
      for (let y = 7; y <= 9; y++) pelo(3, y);
      for (let x = 8; x <= 16; x++) if (x % 3 !== 1) pelo(x, 3);                                // flequillo
      if (p === 'rizos' || p === 'ondas') for (let y = 0; y <= 6; y++) for (let x = 3; x <= 17; x++) if ((x + y) % 3 === 0 && y <= 2) pelo(x, y, pcS);
      if (['largoSuelto', 'melena', 'ondas', 'trenza', 'coletas'].includes(p)) {
        for (let y = 7; y <= 15; y++) for (let x = 2; x <= 5; x++) if (!(x === 2 && y < 9)) { const z = zona(x, y); if (z === 'H' || z === 'E' || z === '.' || z === 'A') P(x, y, y > 12 ? pcS : pc); }
      }
      if (p === 'trenza') for (let y = 16; y <= 20; y++) { fuera(1, y, y % 2 ? pc : pcS); fuera(2, y, y % 2 ? pcS : pc); }
      if (p === 'coleta' || p === 'coletas') { for (let y = 4; y <= 10; y++) fuera(1, y, y % 3 === 0 ? pcS : pc); fuera(2, 3, C.rojo); }
      if (p === 'mono') { fuera(1, 1, pc); fuera(2, 1, pc); fuera(1, 2, pcS); fuera(2, 2, pc); fuera(2, 0, pc); }
      if (p === 'despeinado') { pelo(9, 4); pelo(15, 3); }
    }
  }

  // ---- 4. Rasgos y cicatrices de la cara
  const cara = (x: number, y: number, c: number) => { if (zona(x, y) === 'H') P(x, y, c); };
  if (a.rasgo === 'barba') for (let y = 9; y <= 11; y++) for (let x = 6; x <= 17; x++) cara(x, y, y === 11 ? pcS : pc);
  if (a.rasgo === 'bigote') for (let x = 13; x <= 17; x++) cara(x, 10, pc);
  if (a.rasgo === 'perilla') { cara(15, 10, pc); cara(16, 10, pc); cara(15, 11, pc); cara(16, 11, pc); }
  if (a.rasgo === 'labios') { cara(15, 10, C.coral); cara(16, 10, C.coral); }
  if (a.rasgo === 'pecas') { cara(13, 8, pielS); cara(14, 9, pielS); cara(12, 9, pielS); }
  if (a.rasgo === 'lunar') cara(14, 10, C.tinta);
  for (const ci of a.cicatrices ?? []) {
    if (ci === 'mejilla') { cara(13, 9, C.granate); cara(14, 10, C.granate); }
    if (ci === 'ojo') { cara(17, 4, C.granate); cara(17, 5, C.granate); }
    if (ci === 'cruz') { cara(12, 8, C.granate); cara(13, 9, C.granate); cara(13, 8, C.granate); cara(12, 9, C.granate); }
    if (ci === 'frente') for (let x = 11; x <= 14; x++) cara(x, 3, C.granate);
    if (ci === 'barbilla') { cara(15, 11, C.granate); cara(16, 11, C.granate); }
  }

  // ---- 5. Sombrero
  const sc = a.colorSombrero, scS = SOMBRA[sc] ?? sc;
  const fila = (y: number, x0: number, x1: number, c: number) => { for (let x = x0; x <= x1; x++) P(x, y, c); };
  switch (a.sombrero) {
    case 'tricornio': case 'plumas':
      fila(0, 6, 15, sc); fila(1, 4, 17, sc); fila(2, 4, 17, C.oro); fila(3, 2, 19, sc);
      if (a.sombrero === 'plumas') { P(4, -1, C.hueso); P(3, 0, C.hueso); P(5, -1, C.rojo); P(2, 1, C.hueso); }
      break;
    case 'bicornio': fila(0, 5, 16, sc); fila(1, 4, 17, C.oro); fila(2, 3, 18, sc); P(2, 2, sc); P(19, 2, sc); fila(3, 4, 17, scS); break;
    case 'paja': fila(0, 6, 15, C.arena); fila(1, 6, 15, C.arena); fila(2, 6, 15, sc === C.tinta ? C.rojo : sc); fila(3, 1, 20, C.arena); for (let x = 2; x <= 19; x += 3) P(x, 3, C.maderaClara); break;
    case 'panuelo': for (let y = 0; y <= 3; y++) for (let x = 3; x <= 17; x++) if (cabeza(x, y)) P(x, y, (x + y) % 4 === 0 ? LUZ[sc] ?? sc : sc); P(2, 3, sc); P(1, 4, sc); P(2, 5, scS); break;
    case 'gorro': for (let y = 0; y <= 3; y++) for (let x = 3; x <= 17; x++) if (cabeza(x, y)) P(x, y, y === 3 ? scS : sc); P(10, -1, C.hueso); P(11, -1, C.hueso); break;
    case 'gorraMarine': fila(0, 5, 16, sc); fila(1, 4, 17, sc); fila(2, 4, 17, C.azulMarina); fila(3, 13, 19, C.tinta); P(10, 1, C.oro); P(11, 1, C.oro); break;
    case 'boina': fila(0, 4, 15, sc); fila(1, 3, 17, sc); fila(2, 4, 17, scS); P(10, -1, sc); break;
    case 'capucha':
      for (let y = 0; y <= 11; y++) for (let x = 2; x <= 17; x++) { const z = zona(x, y); const enCara = x >= 9 && y >= 4; if ((z === 'H' || z === 'E' || (x === 2 && y >= 2 && y <= 12)) && !enCara) P(x, y, x < 5 ? scS : sc); }
      break;
    case 'corona': fila(1, 6, 15, C.oro); fila(2, 6, 15, C.oro); for (let x = 6; x <= 15; x += 3) P(x, 0, C.oro); P(9, 1, C.rojo); P(12, 1, C.azulMarina); break;
    default: break;
  }

  // ---- 6. Accesorios
  const ac = new Set(a.accesorios ?? []);
  if (ac.has('parche')) { for (let y = 6; y <= 9; y++) for (let x = 15; x <= 17; x++) if (cabeza(x, y)) P(x, y, C.tinta); for (let x = 4; x <= 14; x++) if (cabeza(x, 5) && zona(x, 5) === 'H') P(x, 5, C.tinta); }
  if (ac.has('aro')) P(4, 9, C.oro);
  if (ac.has('garfio')) { en('M', (x, y) => P(x, y, y === 21 ? C.piedra : C.niebla)); P(0, 23, C.niebla); P(0, 24, C.niebla); P(1, 24, C.niebla); P(1, 23, 0); }
  if (ac.has('collar')) for (let x = 8; x <= 15; x++) if (x % 2 === 0) P(x, 12, C.oro);
  if (ac.has('pipa')) { P(18, 9, C.madera); P(19, 9, C.madera); P(19, 8, C.corteza); P(20, 7, C.niebla); }
  if (ac.has('panueloCuello')) { fila(12, 7, 16, C.rojo); P(13, 13, C.rojo); P(14, 13, C.granate); }
  if (ac.has('cinturon')) { fila(19, 7, 15, C.corteza); P(13, 19, C.oro); }
  if (ac.has('bandolera')) for (let i = 0; i <= 7; i++) P(8 + i, 12 + i, C.corteza);
  if (ac.has('charreteras')) { fila(12, 4, 6, C.oro); P(17, 12, C.oro); }
  if (ac.has('medallas')) { P(9, 14, C.oro); P(10, 14, C.rojo); P(9, 15, C.oro); }
  if (ac.has('catalejo')) { P(17, 20, C.oro); P(18, 20, C.oro); P(19, 20, C.maderaClara); }
  if (ac.has('brazalete')) for (let x = 1; x <= 4; x++) if (zona(x, 18) === 'A') P(x, 18, C.oro);
  if (ac.has('loro')) { P(2, 9, C.hoja); P(3, 9, C.oro); P(1, 10, C.hoja); P(2, 10, C.hoja); P(3, 10, C.brote); P(1, 11, C.rojo); P(2, 11, C.hoja); }

  L.contorno(C.tinta);
  return L;
}
