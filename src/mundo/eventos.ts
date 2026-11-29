// Eventos del mundo: cosas que pasan a la vez a todo un mar durante unas horas.
// Se calculan a partir de la hora y del mar (sin servidor), así todos los jugadores, los bots
// y la vida del servidor ven exactamente el mismo evento.
import { azar } from '../arte/lienzo';
import type { PersonajeGuardado } from '../cuenta';
import { islasDelMundo, type IslaMundo } from './habitantes';
import { ZONAS } from './geografia';

const HORA = 3_600_000;
const VENTANA = 4 * HORA;

export type TipoEvento = 'tormenta' | 'viento' | 'flota' | 'tesoro' | 'fantasma' | 'fiesta';
export const EVENTOS: Record<TipoEvento, { nombre: string; icono: string; texto: string; efecto: string; conIsla?: boolean }> = {
  tormenta: { nombre: 'Gran tormenta', icono: '⛈', texto: 'Una tormenta enorme cubre el mar. Las olas son altas como casas.', efecto: 'Los viajes tardan un 30% más, pero entrenar bajo la lluvia da +50% de experiencia.' },
  viento: { nombre: 'Viento a favor', icono: '🌬', texto: 'Sopla un viento fuerte y constante. Las velas van llenas.', efecto: 'Los viajes son un 30% más rápidos.' },
  flota: { nombre: 'La Flota de la Marina', icono: '⚓', texto: 'Una gran flota de la Marina patrulla el mar buscando criminales.', efecto: 'Vencer a marines da un 50% más de recompensa. Los marines ganan un 50% más de méritos.' },
  tesoro: { nombre: 'Tesoro a la vista', icono: '💰', texto: 'Una tormenta ha desenterrado un viejo tesoro en una isla.', efecto: 'Explora esa isla para llevarte tu parte del tesoro (una vez por evento).', conIsla: true },
  fantasma: { nombre: 'El Barco Fantasma', icono: '👻', texto: 'Un barco fantasma ha anclado junto a una isla. Su capitán desafía a todo el que se acerque.', efecto: 'Pelea en esa isla contra el Capitán Fantasma. Si lo vences: mucha experiencia y doblones (una vez por evento).', conIsla: true },
  fiesta: { nombre: 'Fiesta en los puertos', icono: '🎉', texto: 'Todas las tabernas del mar están de fiesta. Música, grog y cuentos.', efecto: 'Descansar da experiencia (+50% más en islas con taberna).' },
};

export interface EventoMundo { id: string; tipo: TipoEvento; mar: number; desde: number; hasta: number; isla?: IslaMundo }

function eventoDeVentana(mar: number, w: number): EventoMundo | null {
  const r = azar((mar * 7919 + w * 104729) >>> 0);
  if (r() < 0.2) return null;   // 1 de cada 5 ventanas, calma
  const tipos = Object.keys(EVENTOS) as TipoEvento[];
  const tipo = tipos[Math.floor(r() * tipos.length)];
  const desde = w * VENTANA + Math.floor(r() * HORA);
  const hasta = desde + 2 * HORA + Math.floor(r() * HORA);
  let isla: IslaMundo | undefined;
  if (EVENTOS[tipo].conIsla) {
    const islas = islasDelMundo().filter((i) => i.bioma !== 'flotante' && ZONAS[i.zona].nivelMinimo <= 10);
    isla = islas[Math.floor(r() * islas.length)];
  }
  return { id: `${mar}-${w}`, tipo, mar, desde, hasta, isla };
}

/** El evento que hay ahora en ese mar (o null si hay calma). */
export function eventoActual(mar: number, t = Date.now()): EventoMundo | null {
  const w = Math.floor(t / VENTANA);
  for (const x of [w, w - 1]) { const e = eventoDeVentana(mar, x); if (e && t >= e.desde && t < e.hasta) return e; }
  return null;
}
/** El siguiente evento que empezará en ese mar. */
export function proximoEvento(mar: number, t = Date.now()): EventoMundo | null {
  const w = Math.floor(t / VENTANA);
  for (let x = w; x < w + 6; x++) { const e = eventoDeVentana(mar, x); if (e && e.desde > t) return e; }
  return null;
}

export const eventoDe = (p: PersonajeGuardado, t = Date.now()) => eventoActual(p.mar ?? 1, t);
export const hayEvento = (p: PersonajeGuardado, tipo: TipoEvento, t = Date.now()) => eventoDe(p, t)?.tipo === tipo;
export const yaCobrado = (p: PersonajeGuardado, e: EventoMundo) => (p.eventos ?? []).includes(e.id);
export const marcarCobrado = (p: PersonajeGuardado, e: EventoMundo): PersonajeGuardado => ({ ...p, eventos: [...(p.eventos ?? []), e.id].slice(-20) });

/** Multiplicador de la duración de un viaje. */
export function multViaje(p: PersonajeGuardado, t = Date.now()) {
  const e = eventoDe(p, t);
  return e?.tipo === 'tormenta' ? 1.3 : e?.tipo === 'viento' ? 0.7 : 1;
}
/** Premio del tesoro (tope por debajo de lo que el servidor deja ganar de golpe). */
export const oroTesoro = (nivel: number) => Math.min(1200, 300 + 30 * nivel);
/** Premio por vencer al Capitán Fantasma. */
export const premioFantasma = (nivel: number) => ({ xp: 30 * nivel * nivel, oro: Math.min(1000, 400 + 25 * nivel) });
