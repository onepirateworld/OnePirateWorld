// Árbol de técnicas de cada estilo de combate. Hay 4 escalones (niveles 5, 12, 20 y 30) y en cada uno
// eliges UNA de las dos ramas, para siempre. Las técnicas salen en el combate en el botón «Estilo».
import { C } from '../arte/paleta';
import type { Tecnica } from '../combate/tecnicas';
import type { TipoArma } from './arsenal';
import type { Estilo } from '../mundo/objetivos';

export const NIVELES_ARBOL = [5, 12, 20, 30] as const;
export interface Rama { t: Tecnica; rama: string }
export interface Escalon { nivel: number; opciones: [Rama, Rama] }
export interface Arbol { requiere?: TipoArma; escalones: Escalon[] }

const T = (t: Tecnica) => t;
const esc = (i: number, a: Rama, b: Rama): Escalon => ({ nivel: NIVELES_ARBOL[i], opciones: [a, b] });

export const ARBOLES: Record<Estilo, Arbol> = {
  espada: { requiere: 'espada', escalones: [
    esc(0, { rama: 'Velocidad', t: T({ id: 'ar-corte-viento', nombre: 'Corte de viento', poder: 70, precision: 1, energia: 15, dano: 'corte', anim: { forma: 'arco', color: C.espuma }, efectos: { prioridad: true }, descripcion: 'Corta antes de que el rival se mueva.' }) },
      { rama: 'Fuerza', t: T({ id: 'ar-tajo-roble', nombre: 'Tajo del roble', poder: 95, precision: 0.8, energia: 20, dano: 'corte', anim: { forma: 'corte', lineas: 1, color: C.madera }, descripcion: 'Un corte que derriba árboles.' }) }),
    esc(1, { rama: 'Velocidad', t: T({ id: 'ar-mil-cortes', nombre: 'Mil cortes', poder: 22, precision: 0.9, energia: 25, golpes: 5, dano: 'corte', anim: { forma: 'corte', lineas: 3, color: C.hueso }, descripcion: 'Cinco cortes en un parpadeo.' }) },
      { rama: 'Defensa', t: T({ id: 'ar-guardia-acero', nombre: 'Guardia de acero', poder: 0, precision: 1, energia: 15, dano: 'corte', mov: 'quieto', anim: { forma: 'escudo', tipo: 'espada', color: C.niebla }, efectos: { bloqueo: 0.7, devuelve: 0.4, prioridad: true }, descripcion: 'Para el golpe y devuelve parte.' }) }),
    esc(2, { rama: 'Precisión', t: T({ id: 'ar-punto-ciego', nombre: 'Punto ciego', poder: 100, precision: 1, energia: 30, dano: 'corte', anim: { forma: 'estocada', veces: 1, color: C.oro }, efectos: { ignoraDefensa: 0.7 }, descripcion: 'Busca el hueco de la armadura.' }) },
      { rama: 'Furia', t: T({ id: 'ar-danza-filos', nombre: 'Danza de filos', poder: 45, precision: 0.85, energia: 30, golpes: 3, dano: 'corte', anim: { forma: 'giro', color: C.coral }, descripcion: 'Gira cortando sin parar.' }) }),
    esc(3, { rama: 'Maestría', t: T({ id: 'ar-corte-horizonte', nombre: 'Corte del horizonte', poder: 160, precision: 0.9, energia: 45, dano: 'corte', anim: { forma: 'arco', color: C.oro }, descripcion: 'Un corte tan largo como el mar.' }) },
      { rama: 'Leyenda', t: T({ id: 'ar-hoja-fantasma', nombre: 'Hoja fantasma', poder: 130, precision: 1, energia: 40, dano: 'corte', anim: { forma: 'estocada', veces: 3, color: C.lila }, efectos: { ignoraDefensa: 0.5, prioridad: true }, descripcion: 'No se ve venir.' }) }),
  ] },
  punos: { requiere: 'punos', escalones: [
    esc(0, { rama: 'Velocidad', t: T({ id: 'ar-rafaga', nombre: 'Ráfaga de puños', poder: 18, precision: 0.9, energia: 15, golpes: 4, dano: 'golpe', anim: { forma: 'impacto', color: C.naranja }, descripcion: 'Cuatro golpes seguidos.' }) },
      { rama: 'Fuerza', t: T({ id: 'ar-gancho', nombre: 'Gancho de muelle', poder: 95, precision: 0.8, energia: 20, dano: 'golpe', anim: { forma: 'impacto', tam: 2 }, descripcion: 'Un gancho que levanta del suelo.' }) }),
    esc(1, { rama: 'Aguante', t: T({ id: 'ar-piel-roca', nombre: 'Piel de roca', poder: 0, precision: 1, energia: 15, dano: 'golpe', mov: 'quieto', anim: { forma: 'aura', color: C.piedra }, efectos: { mejora: { stat: 'resistencia', cantidad: 0.35 } }, descripcion: 'Endurece el cuerpo.' }) },
      { rama: 'Furia', t: T({ id: 'ar-sangre-caliente', nombre: 'Sangre caliente', poder: 0, precision: 1, energia: 15, dano: 'golpe', mov: 'quieto', anim: { forma: 'aura', color: C.rojo }, efectos: { mejora: { stat: 'fuerza', cantidad: 0.4 } }, descripcion: 'Mucha más fuerza.' }) }),
    esc(2, { rama: 'Tierra', t: T({ id: 'ar-terremoto', nombre: 'Puño terremoto', poder: 120, precision: 0.8, energia: 35, dano: 'golpe', mov: 'salto', anim: { forma: 'onda', color: C.arena, haciaRival: true }, descripcion: 'Golpea el suelo y todo tiembla.' }) },
      { rama: 'Viento', t: T({ id: 'ar-puno-viento', nombre: 'Puño de viento', poder: 85, precision: 1, energia: 25, dano: 'golpe', mov: 'quieto', anim: { forma: 'proyectil', n: 1, color: C.espuma, tam: 3 }, efectos: { prioridad: true }, descripcion: 'Un puñetazo que llega desde lejos.' }) }),
    esc(3, { rama: 'Maestría', t: T({ id: 'ar-cien-golpes', nombre: 'Cien golpes', poder: 30, precision: 0.9, energia: 45, golpes: 6, dano: 'golpe', mov: 'embestida', anim: { forma: 'impacto', tam: 2, color: C.oro }, descripcion: 'Una lluvia de puñetazos.' }) },
      { rama: 'Leyenda', t: T({ id: 'ar-golpe-final', nombre: 'Golpe del faro', poder: 170, precision: 0.85, energia: 50, dano: 'golpe', mov: 'embestida', anim: { forma: 'rayo', color: C.limon }, efectos: { sinGuardia: true }, descripcion: 'Brilla como un faro y lo arrasa todo.' }) }),
  ] },
  tirador: { requiere: 'pistola', escalones: [
    esc(0, { rama: 'Rapidez', t: T({ id: 'ar-tiro-rapido', nombre: 'Tiro rápido', poder: 55, precision: 1, energia: 10, dano: 'disparo', mov: 'quieto', anim: { forma: 'proyectil', n: 1, color: C.limon, tam: 2 }, efectos: { prioridad: true }, descripcion: 'Dispara primero.' }) },
      { rama: 'Astucia', t: T({ id: 'ar-polvora-ojos', nombre: 'Pólvora a los ojos', poder: 20, precision: 1, energia: 12, dano: 'disparo', anim: { forma: 'nube', color: C.piedra }, efectos: { cegar: 0.3 }, descripcion: 'El humo ciega al rival.' }) }),
    esc(1, { rama: 'Rapidez', t: T({ id: 'ar-abanico', nombre: 'Abanico de balas', poder: 25, precision: 0.85, energia: 25, golpes: 4, dano: 'disparo', mov: 'quieto', anim: { forma: 'proyectil', n: 4, color: C.oro, tam: 1, abanico: true }, descripcion: 'Cuatro tiros en abanico.' }) },
      { rama: 'Puntería', t: T({ id: 'ar-ojo-halcon', nombre: 'Ojo de halcón', poder: 0, precision: 1, energia: 10, dano: 'disparo', mov: 'quieto', anim: { forma: 'aura', color: C.oro }, efectos: { mejora: { stat: 'velocidad', cantidad: 0.35 } }, descripcion: 'Apunta con calma: más velocidad.' }) }),
    esc(2, { rama: 'Puntería', t: T({ id: 'ar-bala-hueca', nombre: 'Bala perforante', poder: 105, precision: 0.95, energia: 30, dano: 'disparo', mov: 'quieto', anim: { forma: 'rayo', color: C.niebla }, efectos: { ignoraDefensa: 0.6 }, descripcion: 'Atraviesa escudos.' }) },
      { rama: 'Explosivos', t: T({ id: 'ar-granada', nombre: 'Granada de barril', poder: 125, precision: 0.75, energia: 35, dano: 'disparo', anim: { forma: 'impacto', tam: 3, color: C.naranja }, efectos: { retroceso: 0.1 }, descripcion: 'Boom. También salpica un poco.' }) }),
    esc(3, { rama: 'Maestría', t: T({ id: 'ar-lluvia-plomo', nombre: 'Lluvia de plomo', poder: 40, precision: 0.85, energia: 45, golpes: 5, dano: 'disparo', mov: 'quieto', anim: { forma: 'lluvia', color: C.niebla }, descripcion: 'Las balas caen del cielo.' }) },
      { rama: 'Leyenda', t: T({ id: 'ar-ultima-bala', nombre: 'La última bala', poder: 200, precision: 1, energia: 50, dano: 'disparo', mov: 'quieto', anim: { forma: 'rayo', color: C.oro }, efectos: { unaVez: true }, descripcion: 'Solo una vez por combate. No falla.' }) }),
  ] },
  navegante: { escalones: [
    esc(0, { rama: 'Viento', t: T({ id: 'ar-rafaga-viento', nombre: 'Ráfaga de viento', poder: 60, precision: 0.95, energia: 12, dano: 'golpe', mov: 'quieto', anim: { forma: 'onda', color: C.espuma, haciaRival: true }, descripcion: 'Lanza el viento como un golpe.' }) },
      { rama: 'Cuerdas', t: T({ id: 'ar-lazo', nombre: 'Lazo de cabo', poder: 30, precision: 1, energia: 12, dano: 'golpe', anim: { forma: 'enredo', color: C.maderaClara }, efectos: { cegar: 0.2 }, descripcion: 'Lo enreda con un cabo.' }) }),
    esc(1, { rama: 'Viento', t: T({ id: 'ar-viento-cola', nombre: 'Viento de cola', poder: 0, precision: 1, energia: 10, dano: 'golpe', mov: 'quieto', anim: { forma: 'aura', color: C.espuma }, efectos: { mejora: { stat: 'velocidad', cantidad: 0.4 }, esquiva: 0.3 }, descripcion: 'Más velocidad y esquiva.' }) },
      { rama: 'Mar', t: T({ id: 'ar-golpe-ola', nombre: 'Golpe de ola', poder: 90, precision: 0.85, energia: 25, dano: 'golpe', anim: { forma: 'onda', color: C.mar, haciaRival: true }, descripcion: 'Una ola cae sobre el rival.' }) }),
    esc(2, { rama: 'Tormenta', t: T({ id: 'ar-relampago', nombre: 'Relámpago', poder: 110, precision: 0.85, energia: 35, dano: 'golpe', mov: 'quieto', anim: { forma: 'rayo', color: C.limon }, descripcion: 'Llama al rayo de la tormenta.' }) },
      { rama: 'Niebla', t: T({ id: 'ar-niebla', nombre: 'Banco de niebla', poder: 0, precision: 1, energia: 20, dano: 'golpe', mov: 'quieto', anim: { forma: 'nube', color: C.niebla, sobreMi: true }, efectos: { esquiva: 0.6, cegar: 0.25, prioridad: true }, descripcion: 'Desaparece en la niebla.' }) }),
    esc(3, { rama: 'Maestría', t: T({ id: 'ar-remolino-mar', nombre: 'Remolino', poder: 150, precision: 0.85, energia: 45, dano: 'golpe', anim: { forma: 'giro', color: C.bajio }, descripcion: 'El mar se traga al rival.' }) },
      { rama: 'Leyenda', t: T({ id: 'ar-ojo-huracan', nombre: 'Ojo del huracán', poder: 60, precision: 0.9, energia: 45, golpes: 3, dano: 'golpe', mov: 'quieto', anim: { forma: 'lluvia', color: C.espuma }, descripcion: 'Viento, lluvia y rayos a la vez.' }) }),
  ] },
  medico: { escalones: [
    esc(0, { rama: 'Curación', t: T({ id: 'ar-sutura', nombre: 'Sutura rápida', poder: 0, precision: 1, energia: 15, dano: 'golpe', mov: 'quieto', anim: { forma: 'cura', color: C.hueso }, efectos: { cura: 0.18 }, descripcion: 'Cierra las heridas.' }) },
      { rama: 'Venenos', t: T({ id: 'ar-bisturi', nombre: 'Bisturí', poder: 60, precision: 1, energia: 12, dano: 'corte', anim: { forma: 'estocada', veces: 1, color: C.niebla }, efectos: { ignoraDefensa: 0.4 }, descripcion: 'Sabe exactamente dónde cortar.' }) }),
    esc(1, { rama: 'Curación', t: T({ id: 'ar-tonico', nombre: 'Tónico', poder: 0, precision: 1, energia: 0, dano: 'golpe', mov: 'quieto', anim: { forma: 'cura', color: C.brote }, efectos: { cura: 0.1, energia: 35 }, descripcion: 'Recupera mucha energía.' }) },
      { rama: 'Venenos', t: T({ id: 'ar-dardo', nombre: 'Dardo somnífero', poder: 25, precision: 1, energia: 15, dano: 'disparo', mov: 'quieto', anim: { forma: 'proyectil', n: 1, color: C.violeta, tam: 1 }, efectos: { cegar: 0.35 }, descripcion: 'Le entra sueño.' }) }),
    esc(2, { rama: 'Curación', t: T({ id: 'ar-cirugia', nombre: 'Cirugía de campaña', poder: 0, precision: 1, energia: 30, dano: 'golpe', mov: 'quieto', anim: { forma: 'cura', color: C.oro }, efectos: { cura: 0.4, unaVez: true }, descripcion: 'Una vez por combate: cura mucho.' }) },
      { rama: 'Venenos', t: T({ id: 'ar-nube-toxica', nombre: 'Nube tóxica', poder: 80, precision: 0.9, energia: 30, dano: 'golpe', anim: { forma: 'nube', color: C.hoja }, efectos: { cegar: 0.2 }, descripcion: 'Un frasco que no deberías oler.' }) }),
    esc(3, { rama: 'Maestría', t: T({ id: 'ar-segundo-aliento', nombre: 'Segundo aliento', poder: 0, precision: 1, energia: 20, dano: 'golpe', mov: 'quieto', anim: { forma: 'cura', color: C.espuma }, efectos: { cura: 0.25, mejora: { stat: 'fuerza', cantidad: 0.3 } }, descripcion: 'Cura y da fuerzas.' }) },
      { rama: 'Leyenda', t: T({ id: 'ar-punto-vital', nombre: 'Punto vital', poder: 150, precision: 0.95, energia: 45, dano: 'golpe', anim: { forma: 'impacto', tam: 2, color: C.magenta }, efectos: { ignoraDefensa: 0.8 }, descripcion: 'Conoce el cuerpo mejor que nadie.' }) }),
  ] },
  cocinero: { escalones: [
    esc(0, { rama: 'Patadas', t: T({ id: 'ar-patada-sarten', nombre: 'Patada de sartén', poder: 70, precision: 0.95, energia: 12, dano: 'golpe', anim: { forma: 'giro', color: C.piedra }, descripcion: 'Patada con estilo de cocina.' }) },
      { rama: 'Guisos', t: T({ id: 'ar-caldo', nombre: 'Caldo caliente', poder: 0, precision: 1, energia: 10, dano: 'golpe', mov: 'quieto', anim: { forma: 'cura', color: C.naranja }, efectos: { cura: 0.15 }, descripcion: 'Un tazón que levanta a un muerto.' }) }),
    esc(1, { rama: 'Patadas', t: T({ id: 'ar-picadillo', nombre: 'Picadillo', poder: 20, precision: 0.9, energia: 20, golpes: 4, dano: 'corte', anim: { forma: 'corte', lineas: 2, color: C.hueso }, descripcion: 'Lo pica como a una cebolla.' }) },
      { rama: 'Guisos', t: T({ id: 'ar-picante', nombre: 'Salsa picante', poder: 0, precision: 1, energia: 15, dano: 'golpe', mov: 'quieto', anim: { forma: 'aura', color: C.rojo }, efectos: { mejora: { stat: 'fuerza', cantidad: 0.35 } }, descripcion: 'Pica tanto que da fuerza.' }) }),
    esc(2, { rama: 'Fuego', t: T({ id: 'ar-flambeado', nombre: 'Flambeado', poder: 110, precision: 0.85, energia: 30, dano: 'golpe', anim: { forma: 'onda', color: C.naranja, haciaRival: true }, descripcion: 'Una llamarada de cocina.' }) },
      { rama: 'Guisos', t: T({ id: 'ar-festin', nombre: 'Festín', poder: 0, precision: 1, energia: 25, dano: 'golpe', mov: 'quieto', anim: { forma: 'cura', color: C.oro }, efectos: { cura: 0.3, energia: 20, unaVez: true }, descripcion: 'Una vez por combate: comilona.' }) }),
    esc(3, { rama: 'Maestría', t: T({ id: 'ar-patada-volcan', nombre: 'Patada volcán', poder: 160, precision: 0.85, energia: 45, dano: 'golpe', mov: 'salto', anim: { forma: 'salto', color: C.rojo }, descripcion: 'La pierna arde como un horno.' }) },
      { rama: 'Leyenda', t: T({ id: 'ar-menu-completo', nombre: 'Menú del día', poder: 35, precision: 0.95, energia: 45, golpes: 4, dano: 'golpe', mov: 'embestida', anim: { forma: 'garras', color: C.oro }, descripcion: 'Primero, segundo, postre... y café.' }) }),
  ] },
  cientifico: { escalones: [
    esc(0, { rama: 'Química', t: T({ id: 'ar-frasco', nombre: 'Frasco explosivo', poder: 75, precision: 0.85, energia: 15, dano: 'disparo', anim: { forma: 'impacto', color: C.hoja }, descripcion: 'No agitar.' }) },
      { rama: 'Ingenio', t: T({ id: 'ar-analizar', nombre: 'Analizar', poder: 0, precision: 1, energia: 10, dano: 'golpe', mov: 'quieto', anim: { forma: 'aura', color: C.bajio }, efectos: { mejora: { stat: 'velocidad', cantidad: 0.3 } }, descripcion: 'Estudia al rival.' }) }),
    esc(1, { rama: 'Química', t: T({ id: 'ar-humo', nombre: 'Bomba de humo', poder: 0, precision: 1, energia: 15, dano: 'golpe', mov: 'quieto', anim: { forma: 'nube', color: C.piedra, sobreMi: true }, efectos: { esquiva: 0.5, cegar: 0.25 }, descripcion: 'Humo por todas partes.' }) },
      { rama: 'Ingenio', t: T({ id: 'ar-trampa-muelle', nombre: 'Trampa de muelle', poder: 85, precision: 0.95, energia: 20, dano: 'golpe', anim: { forma: 'enredo', color: C.niebla }, descripcion: 'Un artefacto que salta del suelo.' }) }),
    esc(2, { rama: 'Electricidad', t: T({ id: 'ar-descarga', nombre: 'Descarga', poder: 115, precision: 0.85, energia: 30, dano: 'disparo', mov: 'quieto', anim: { forma: 'rayo', color: C.lila }, descripcion: 'Una chispa enorme.' }) },
      { rama: 'Ingenio', t: T({ id: 'ar-armadura', nombre: 'Armadura de latón', poder: 0, precision: 1, energia: 20, dano: 'golpe', mov: 'quieto', anim: { forma: 'escudo', tipo: 'burbuja', color: C.oro }, efectos: { bloqueo: 0.75, prioridad: true }, descripcion: 'Un invento que para casi todo.' }) }),
    esc(3, { rama: 'Maestría', t: T({ id: 'ar-canon-vapor', nombre: 'Cañón de vapor', poder: 165, precision: 0.85, energia: 45, dano: 'disparo', mov: 'quieto', anim: { forma: 'proyectil', n: 1, color: C.niebla, tam: 4 }, descripcion: 'El gran invento de su vida.' }) },
      { rama: 'Leyenda', t: T({ id: 'ar-formula-x', nombre: 'Fórmula X', poder: 0, precision: 1, energia: 30, dano: 'golpe', mov: 'quieto', anim: { forma: 'aura', color: C.magenta }, efectos: { mejora: { stat: 'fuerza', cantidad: 0.6 }, cura: 0.15, unaVez: true }, descripcion: 'Una vez por combate: se convierte en otro.' }) }),
  ] },
};

/** Técnicas que ha elegido en su árbol (las que se pueden usar con el arma que lleva). */
export function tecnicasDeArbol(estilo: string | undefined, elegidas: string[] | undefined, tipoArma?: TipoArma): Tecnica[] {
  const a = estilo ? ARBOLES[estilo as Estilo] : undefined;
  if (!a || !elegidas?.length) return [];
  if (a.requiere && tipoArma && !(a.requiere === tipoArma || (a.requiere === 'punos' && tipoArma === 'escudo'))) return [];
  return a.escalones.flatMap((e) => e.opciones.filter((o) => elegidas.includes(o.t.id)).map((o) => o.t));
}

/** Escalones que ya puede elegir y aún no ha elegido. */
export function escalonesPendientes(estilo: string | undefined, nivel: number, elegidas: string[] | undefined): Escalon[] {
  const a = estilo ? ARBOLES[estilo as Estilo] : undefined;
  if (!a) return [];
  return a.escalones.filter((e) => nivel >= e.nivel && !e.opciones.some((o) => elegidas?.includes(o.t.id)));
}

export const todasLasDeArbol = () => Object.values(ARBOLES).flatMap((a) => a.escalones.flatMap((e) => e.opciones.map((o) => o.t)));
