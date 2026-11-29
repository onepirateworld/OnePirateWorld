// Momentos clave con decisiones y maestros en las islas.
// Los momentos aparecen mientras el personaje vive (también con el juego cerrado). Si el jugador
// no decide en 12 horas, el personaje decide solo según su carácter.
import type { PersonajeGuardado } from '../cuenta';
import { arsenalDe } from '../cuenta';
import { CATALOGO_HABILIDADES, habilidadUsable } from '../datos/arsenal';
import { islaDePersonaje, type IslaMundo } from './habitantes';
import { tripulacionDe } from './tripulaciones';

const HORA = 3_600_000;
export const HORAS_PARA_DECIDIR = 12;
export const MAX_MOMENTOS_DIA = 3;
const diaDe = (t: number) => new Date(t).toISOString().slice(0, 10);
const tiene = (p: PersonajeGuardado, r: string) => p.rasgos.includes(r);
const nota = (p: PersonajeGuardado, t: number, texto: string): PersonajeGuardado => ({ ...p, registro: [...(p.registro ?? []), [t, texto] as [number, string]].slice(-40) });
const oro = (p: PersonajeGuardado, n: number) => (p.creador ? p : { ...p, doblones: Math.max(0, p.doblones + n) });
const xp = (p: PersonajeGuardado, n: number): PersonajeGuardado => {
  let nivel = p.nivel, x = (p.xp ?? 0) + n;
  while (x >= 50 * nivel * nivel && nivel < 80) { x -= 50 * nivel * nivel; nivel++; }
  return { ...p, nivel, xp: x };
};

export interface Momento { id: string; desde: number; caduca: number }
interface Opcion { id: string; texto: string; efecto: (p: PersonajeGuardado, t: number) => { p: PersonajeGuardado; texto: string } }
interface DefMomento {
  id: string; titulo: string; texto: string;
  puede: (p: PersonajeGuardado) => boolean;
  opciones: Opcion[];
  /** Qué elegiría él solo, según su carácter. */
  porCaracter: (p: PersonajeGuardado) => string;
}

export const MOMENTOS: DefMomento[] = [
  {
    id: 'naufrago', titulo: 'Un náufrago', texto: 'Flotando agarrado a un tablón, un náufrago pide ayuda a gritos. Subirlo a bordo cuesta comida y tiempo.',
    puede: () => true,
    opciones: [
      { id: 'salvar', texto: '🛟 Salvarlo (−50 doblones)', efecto: (p, t) => { const x = xp(oro(p, -50), 20 + p.nivel * 4); return { p: nota(x, t, 'Salvó a un náufrago. Le contó historias de islas lejanas.'), texto: 'Lo salvas. Agradecido, te cuenta secretos del mar (+experiencia).' }; } },
      { id: 'ignorar', texto: '⛵ Seguir de largo', efecto: (p, t) => ({ p: nota(p, t, 'Dejó atrás a un náufrago. Los gritos se perdieron en el viento.'), texto: 'Sigues tu rumbo. Los gritos se pierden en el viento.' }) },
    ],
    porCaracter: (p) => (tiene(p, 'honrado') || tiene(p, 'leal') || tiene(p, 'valiente') ? 'salvar' : 'ignorar'),
  },
  {
    id: 'cofre', titulo: 'Un cofre sospechoso', texto: 'Entre las rocas aparece un cofre cerrado. Tiene marcas extrañas en la cerradura... podría tener trampa.',
    puede: () => true,
    opciones: [
      { id: 'abrir', texto: '🗝 Abrirlo', efecto: (p, t) => {
        const suerte = ((t / 1000) | 0) % 3 !== 0;   // 2 de cada 3 veces sale bien
        return suerte
          ? { p: nota(oro(p, 400), t, 'Abrió un cofre misterioso: ¡400 doblones dentro!'), texto: '¡Clic! Dentro hay 400 doblones.' }
          : { p: nota(oro(p, -150), t, 'Abrió un cofre con trampa y tuvo que pagar 150 doblones en curas.'), texto: '¡Era una trampa! Las curas te cuestan 150 doblones.' };
      } },
      { id: 'dejar', texto: '🚶 Dejarlo donde está', efecto: (p, t) => ({ p: nota(p, t, 'Dejó un cofre sospechoso sin tocar. Nunca sabrá qué había dentro.'), texto: 'Más vale prevenir. Nunca sabrás qué había dentro.' }) },
    ],
    porCaracter: (p) => (tiene(p, 'prudente') ? 'dejar' : 'abrir'),
  },
  {
    id: 'soborno', titulo: 'Un soborno', texto: 'Un pirata acorralado te ofrece 500 doblones a cambio de dejarlo escapar.',
    puede: (p) => p.bando === 'marine',
    opciones: [
      { id: 'aceptar', texto: '💰 Aceptar los 500 doblones', efecto: (p, t) => ({ p: nota({ ...oro(p, 500), meritos: Math.max(0, (p.meritos ?? 0) - 20) }, t, 'Aceptó un soborno. La Marina sospecha algo (−20 méritos).'), texto: 'Cobras 500 doblones... pero la Marina sospecha (−20 méritos).' }) },
      { id: 'capturar', texto: '⚓ Rechazarlo y capturarlo', efecto: (p, t) => { const c = p.capturas ?? { pirata: 0, revolucionario: 0 }; return { p: nota({ ...p, meritos: (p.meritos ?? 0) + 15, capturas: { ...c, pirata: c.pirata + 1 } }, t, 'Rechazó un soborno y capturó al pirata (+15 méritos).'), texto: 'La justicia no se vende: lo capturas (+15 méritos).' }; } },
    ],
    porCaracter: (p) => (tiene(p, 'avaricioso') && !tiene(p, 'honrado') ? 'aceptar' : 'capturar'),
  },
  {
    id: 'traicion', titulo: 'Una propuesta de traición', texto: 'Un tripulante te susurra un plan: robar parte del botín al capitán esta noche y desaparecer.',
    puede: (p) => !!tripulacionDe(p) && tripulacionDe(p)!.capitan !== p.id,
    opciones: [
      { id: 'traicionar', texto: '🗡 Robar el botín y marcharse', efecto: (p, t) => ({ p: nota({ ...oro(p, 600), tripulacion: undefined, separado: undefined }, t, 'Traicionó a su tripulación: robó parte del botín y se marchó.'), texto: 'Robas 600 doblones y te largas. Ya no tienes tripulación.' }) },
      { id: 'leal', texto: '🤝 Avisar al capitán', efecto: (p, t) => ({ p: nota(xp(p, 30 + p.nivel * 5), t, 'Descubrió una traición y avisó al capitán. La tripulación confía más en él.'), texto: 'Avisas al capitán. La tripulación confía más en ti (+experiencia).' }) },
    ],
    porCaracter: (p) => (tiene(p, 'leal') || tiene(p, 'honrado') ? 'leal' : tiene(p, 'avaricioso') ? 'traicionar' : 'leal'),
  },
  {
    id: 'reto', titulo: 'Un reto de honor', texto: 'Un viejo espadachín te desafía: «Demuestra lo que vales». Si ganas, aprenderás de él; si pierdes, te dolerá el orgullo.',
    puede: () => true,
    opciones: [
      { id: 'aceptar', texto: '⚔ Aceptar el reto', efecto: (p, t) => {
        const gana = tiene(p, 'valiente') || tiene(p, 'rudo') || ((t / 1000) | 0) % 2 === 0;
        return gana
          ? { p: nota(xp(p, 40 + p.nivel * 6), t, 'Ganó un reto de honor contra un viejo espadachín.'), texto: '¡Ganas! El viejo sonríe y te enseña un par de trucos (+experiencia).' }
          : { p: nota(xp(p, 10), t, 'Perdió un reto de honor, pero aprendió la lección.'), texto: 'Pierdes, pero aprendes la lección (+un poco de experiencia).' };
      } },
      { id: 'rechazar', texto: '🙇 Rechazarlo con respeto', efecto: (p, t) => ({ p: nota(p, t, 'Rechazó con respeto un reto de honor.'), texto: 'Rechazas el reto con una reverencia.' }) },
    ],
    porCaracter: (p) => (tiene(p, 'valiente') || tiene(p, 'orgulloso') || tiene(p, 'rudo') ? 'aceptar' : 'rechazar'),
  },
  {
    id: 'mapa', titulo: 'Un mapa a la venta', texto: 'En el puerto, un tipo con un solo ojo vende «el mapa de un tesoro» por 200 doblones.',
    puede: (p) => p.doblones >= 200,
    opciones: [
      { id: 'comprar', texto: '🗺 Comprarlo (−200 doblones)', efecto: (p, t) => {
        const bueno = ((t / 1000) | 0) % 2 === 0;
        return bueno
          ? { p: nota(oro(p, 300), t, 'Compró un mapa del tesoro... ¡y era de verdad! Sacó 500 doblones (300 de ganancia).'), texto: '¡Era verdadero! Encuentras 500 doblones (+300 de ganancia).' }
          : { p: nota(oro(p, -200), t, 'Le vendieron un mapa falso por 200 doblones.'), texto: 'El mapa era falso. Adiós a 200 doblones.' };
      } },
      { id: 'pasar', texto: '🙅 No fiarse', efecto: (p, t) => ({ p: nota(p, t, 'No se fió de un vendedor de mapas tuerto.'), texto: 'No te fías. El tuerto se va refunfuñando.' }) },
    ],
    porCaracter: (p) => (tiene(p, 'curioso') || tiene(p, 'avaricioso') ? 'comprar' : 'pasar'),
  },
  {
    id: 'denuncia', titulo: 'La Marina ofrece perdón', texto: 'Un oficial de la Marina te ofrece 400 doblones y olvidar tus delitos si delatas a otros rebeldes.',
    puede: (p) => p.bando === 'revolucionario',
    opciones: [
      { id: 'delatar', texto: '📜 Delatar (+400 doblones)', efecto: (p, t) => ({ p: nota({ ...oro(p, 400), recompensa: Math.floor((p.recompensa ?? 0) * 0.9) }, t, 'Delató a otros rebeldes a cambio de dinero. Su recompensa baja un 10%.'), texto: 'Cobras 400 doblones y tu recompensa baja un 10%... pero los tuyos no lo olvidarán.' }) },
      { id: 'negarse', texto: '✊ Negarse', efecto: (p, t) => ({ p: nota(xp(p, 25 + p.nivel * 5), t, 'Se negó a delatar a sus compañeros. La revolución sigue en pie.'), texto: 'Te niegas. La causa es más fuerte que el oro (+experiencia).' }) },
    ],
    porCaracter: (p) => (tiene(p, 'avaricioso') && !tiene(p, 'leal') ? 'delatar' : 'negarse'),
  },
  // --- Más momentos ---------------------------------------------------------------
  {
    id: 'motin', titulo: 'Motín a bordo', texto: 'La tripulación protesta: dicen que la comida es mala y la paga peor. Algunos hablan de cambiar de capitán.',
    puede: (p) => tripulacionDe(p)?.capitan === p.id,
    opciones: [
      { id: 'pagar', texto: '💰 Subir la paga (−300 doblones)', efecto: (p, t) => ({ p: nota(xp(oro(p, -300), 30 + p.nivel * 5), t, 'Calmó un motín subiendo la paga. La tripulación brindó por su capitán.'), texto: 'Pagas y la tripulación brinda por ti (+experiencia).' }) },
      { id: 'mano-dura', texto: '✊ Mano dura', efecto: (p, t) => {
        const respeta = tiene(p, 'rudo') || tiene(p, 'carismatico') || tiene(p, 'valiente');
        return respeta
          ? { p: nota(xp(p, 40 + p.nivel * 6), t, 'Aplastó un motín con un solo grito. Nadie volvió a protestar.'), texto: 'Un grito tuyo y todos vuelven a su puesto (+experiencia).' }
          : { p: nota(oro(p, -200), t, 'Intentó aplastar un motín y los amotinados le robaron 200 doblones antes de calmarse.'), texto: 'No te hacen caso: te roban 200 doblones antes de calmarse.' };
      } },
    ],
    porCaracter: (p) => (tiene(p, 'rudo') || tiene(p, 'orgulloso') ? 'mano-dura' : 'pagar'),
  },
  {
    id: 'cueva', titulo: 'Gritos en una cueva', texto: 'La marea está subiendo y desde una cueva se oyen gritos: unos pescadores se han quedado atrapados.',
    puede: () => true,
    opciones: [
      { id: 'rescatar', texto: '🛟 Entrar a rescatarlos', efecto: (p, t) => ({ p: nota(xp(p, 35 + p.nivel * 6), t, 'Rescató a unos pescadores atrapados en una cueva. En el pueblo cuentan su historia.'), texto: '¡Los sacas a todos! El pueblo entero te aplaude (+experiencia).' }) },
      { id: 'avisar', texto: '🔔 Avisar al pueblo y seguir', efecto: (p, t) => ({ p: nota(xp(p, 10), t, 'Avisó al pueblo de unos pescadores atrapados y siguió su camino.'), texto: 'Avisas al pueblo y sigues tu camino.' }) },
    ],
    porCaracter: (p) => (tiene(p, 'valiente') || tiene(p, 'honrado') || tiene(p, 'leal') ? 'rescatar' : 'avisar'),
  },
  {
    id: 'hombre-agua', titulo: '¡Hombre al agua!', texto: 'Una ola enorme barre la cubierta y un marinero cae al mar embravecido.',
    puede: () => true,
    opciones: [
      { id: 'saltar', texto: '🏊 Saltar a por él', efecto: (p, t) => ({ p: nota(xp(p, 40 + p.nivel * 5), t, 'Saltó al mar embravecido para salvar a un marinero. Lo consiguió.'), texto: 'Saltas sin pensarlo y lo sacas del agua (+experiencia).' }) },
      { id: 'cabo', texto: '🪢 Lanzarle un cabo', efecto: (p, t) => ({ p: nota(xp(p, 15 + p.nivel * 2), t, 'Lanzó un cabo a un marinero caído al mar y lo subió a bordo.'), texto: 'Le lanzas un cabo y lo subes a bordo (+un poco de experiencia).' }) },
    ],
    porCaracter: (p) => (tiene(p, 'valiente') ? 'saltar' : 'cabo'),
  },
  {
    id: 'dados', titulo: 'Partida de dados', texto: 'En la taberna, un viejo lobo de mar te invita a una partida de dados: 200 doblones a doble o nada.',
    puede: (p) => p.doblones >= 200,
    opciones: [
      { id: 'jugar', texto: '🎲 Jugar (200 doblones)', efecto: (p, t) => {
        const gana = ((t / 1000) | 0) % 2 === 0 || tiene(p, 'astuto') && ((t / 1000) | 0) % 3 !== 0;
        return gana
          ? { p: nota(oro(p, 200), t, 'Ganó 200 doblones a los dados en la taberna.'), texto: '¡Seis y seis! Ganas 200 doblones.' }
          : { p: nota(oro(p, -200), t, 'Perdió 200 doblones a los dados en la taberna.'), texto: 'Uno y dos... pierdes 200 doblones.' };
      } },
      { id: 'no', texto: '🍺 Solo tomar algo', efecto: (p, t) => ({ p: nota(p, t, 'Rechazó una partida de dados y se tomó un grog tranquilo.'), texto: 'Te tomas un grog tranquilo y escuchas historias.' }) },
    ],
    porCaracter: (p) => (tiene(p, 'avaricioso') || tiene(p, 'astuto') ? 'jugar' : 'no'),
  },
  {
    id: 'grumete', titulo: 'Un niño quiere embarcar', texto: 'En el puerto, un niño te ruega que lo lleves contigo: «¡Quiero ser como tú!».',
    puede: () => true,
    opciones: [
      { id: 'llevar', texto: '🧒 Llevarlo de grumete (−50 doblones)', efecto: (p, t) => ({ p: nota(xp(oro(p, -50), 25 + p.nivel * 4), t, 'Aceptó a un niño como grumete. Enseñarle le hizo aprender a él también.'), texto: 'Lo aceptas. Enseñarle te hace aprender a ti (+experiencia).' }) },
      { id: 'casa', texto: '🏠 Mandarlo a casa', efecto: (p, t) => ({ p: nota(p, t, 'Mandó a casa a un niño que quería embarcar. «Vuelve cuando seas mayor».'), texto: '«Vuelve cuando seas mayor», le dices.' }) },
    ],
    porCaracter: (p) => (tiene(p, 'carismatico') || tiene(p, 'leal') ? 'llevar' : 'casa'),
  },
  {
    id: 'prisionero', titulo: 'Un prisionero inocente', texto: 'Un prisionero jura que es inocente y que lo encerraron por error. Sus ojos parecen sinceros.',
    puede: (p) => p.bando === 'marine',
    opciones: [
      { id: 'liberar', texto: '🔓 Investigar y liberarlo', efecto: (p, t) => ({ p: nota(xp({ ...p, meritos: Math.max(0, (p.meritos ?? 0) - 5) }, 30 + p.nivel * 5), t, 'Liberó a un prisionero inocente. A sus jefes no les gustó (−5 méritos), pero durmió tranquilo.'), texto: 'Era inocente. Lo liberas; tus jefes protestan (−5 méritos, +experiencia).' }) },
      { id: 'mantener', texto: '⚖ Las órdenes son las órdenes', efecto: (p, t) => ({ p: nota({ ...p, meritos: (p.meritos ?? 0) + 10 }, t, 'Mantuvo encerrado a un prisionero que decía ser inocente (+10 méritos).'), texto: 'Cumples las órdenes (+10 méritos).' }) },
    ],
    porCaracter: (p) => (tiene(p, 'honrado') ? 'liberar' : 'mantener'),
  },
  {
    id: 'espia', titulo: 'Un espía entre los tuyos', texto: 'Descubres que un nuevo compañero de la célula manda cartas a la Marina.',
    puede: (p) => p.bando === 'revolucionario',
    opciones: [
      { id: 'desenmascarar', texto: '🕵 Desenmascararlo', efecto: (p, t) => ({ p: nota(xp(p, 30 + p.nivel * 5), t, 'Desenmascaró a un espía de la Marina dentro de la revolución.'), texto: 'Lo desenmascaras delante de todos (+experiencia).' }) },
      { id: 'enganar', texto: '📜 Usarlo para engañar a la Marina', efecto: (p, t) => {
        const sale = tiene(p, 'astuto') || tiene(p, 'inteligente') || ((t / 1000) | 0) % 2 === 0;
        return sale
          ? { p: nota(oro(p, 350), t, 'Usó a un espía para mandar pistas falsas a la Marina y robó 350 doblones de un convoy.'), texto: '¡La Marina cae en la trampa! Robas 350 doblones de un convoy.' }
          : { p: nota(p, t, 'Intentó engañar a la Marina con un espía, pero el espía huyó.'), texto: 'El espía se da cuenta y huye. Nada que hacer.' };
      } },
    ],
    porCaracter: (p) => (tiene(p, 'astuto') || tiene(p, 'inteligente') ? 'enganar' : 'desenmascarar'),
  },
  {
    id: 'reparto', titulo: 'El reparto del botín', texto: 'Tras un buen golpe, toca repartir el botín. Todos te miran.',
    puede: (p) => p.bando === 'pirata',
    opciones: [
      { id: 'iguales', texto: '🤝 A partes iguales', efecto: (p, t) => ({ p: nota(xp(oro(p, 100), 25 + p.nivel * 4), t, 'Repartió el botín a partes iguales. Su gente le sería fiel hasta el fin del mundo.'), texto: 'Partes iguales: +100 doblones y la lealtad de todos (+experiencia).' }) },
      { id: 'mayor', texto: '💰 Quedarse la mayor parte', efecto: (p, t) => ({ p: nota({ ...oro(p, 400), recompensa: (p.recompensa ?? 0) + 5000 * p.nivel }, t, 'Se quedó la mayor parte del botín. Su fama de codicioso hizo subir su recompensa.'), texto: 'Te quedas 400 doblones. Tu fama de codicioso sube tu recompensa.' }) },
    ],
    porCaracter: (p) => (tiene(p, 'avaricioso') && !tiene(p, 'leal') ? 'mayor' : 'iguales'),
  },
  {
    id: 'pulpo', titulo: 'Un pulpo gigante', texto: 'Unos tentáculos enormes salen del agua y rodean el barco. ¡Un pulpo gigante bloquea el paso!',
    puede: (p) => p.nivel >= 5,
    opciones: [
      { id: 'luchar', texto: '⚔ Luchar contra él', efecto: (p, t) => {
        const gana = tiene(p, 'valiente') || tiene(p, 'rudo') || p.nivel >= 15 || ((t / 1000) | 0) % 2 === 0;
        return gana
          ? { p: nota(xp(p, 50 + p.nivel * 8), t, 'Venció a un pulpo gigante que bloqueaba el paso. Los marineros lo cuentan en todas las tabernas.'), texto: '¡El pulpo huye al fondo del mar! (+mucha experiencia)' }
          : { p: nota(oro(p, -150), t, 'Un pulpo gigante destrozó parte del barco. Las reparaciones costaron 150 doblones.'), texto: 'El pulpo destroza la borda. Las reparaciones cuestan 150 doblones.' };
      } },
      { id: 'rodear', texto: '🧭 Dar un largo rodeo', efecto: (p, t) => ({ p: nota(p, t, 'Dio un largo rodeo para evitar a un pulpo gigante.'), texto: 'Das un largo rodeo. Mejor así.' }) },
    ],
    porCaracter: (p) => (tiene(p, 'valiente') || tiene(p, 'orgulloso') ? 'luchar' : 'rodear'),
  },
  {
    id: 'cancion', titulo: 'Una canción en la niebla', texto: 'Entre la niebla se oye una canción preciosa que parece llamarte hacia unas rocas.',
    puede: () => true,
    opciones: [
      { id: 'seguir', texto: '🎶 Seguir la canción', efecto: (p, t) => {
        const bien = tiene(p, 'curioso') || ((t / 1000) | 0) % 2 === 0;
        return bien
          ? { p: nota(oro(p, 350), t, 'Siguió una canción en la niebla y encontró un barco hundido con 350 doblones.'), texto: 'Detrás de las rocas hay un barco hundido: ¡350 doblones!' }
          : { p: nota(oro(p, -100), t, 'Siguió una canción en la niebla y encalló en unas rocas (−100 doblones).'), texto: '¡Encallas en las rocas! Reparar cuesta 100 doblones.' };
      } },
      { id: 'tapar', texto: '🙉 Taparse los oídos', efecto: (p, t) => ({ p: nota(p, t, 'Se tapó los oídos ante una canción en la niebla. Nunca supo de dónde venía.'), texto: 'Te tapas los oídos hasta que la niebla pasa.' }) },
    ],
    porCaracter: (p) => (tiene(p, 'curioso') ? 'seguir' : 'tapar'),
  },
  {
    id: 'mercader', titulo: 'Un mercader de grog', texto: 'Un barco mercante se acerca: venden grog del bueno, 3 jarras por 90 doblones.',
    puede: (p) => p.doblones >= 90,
    opciones: [
      { id: 'comprar', texto: '🍺 Comprar 3 grogs (−90 doblones)', efecto: (p, t) => { const b = p.bolsa ?? { grog: 0, botiquin: 0 }; return { p: nota({ ...oro(p, -90), bolsa: { ...b, grog: b.grog + 3 } }, t, 'Compró 3 jarras de grog a un mercader.'), texto: 'Compras 3 grogs para la bolsa. Te curarán en combate.' }; } },
      { id: 'no', texto: '🙅 No, gracias', efecto: (p, t) => ({ p: nota(p, t, 'Rechazó el grog de un mercader.'), texto: 'El mercader se aleja buscando otro cliente.' }) },
    ],
    porCaracter: (p) => (tiene(p, 'gloton') ? 'comprar' : 'no'),
  },
  {
    id: 'rival', titulo: 'Un rival del pasado', texto: 'En el muelle reconoces a alguien: el que se burló de ti cuando eras un don nadie. Te mira con desprecio.',
    puede: (p) => p.nivel >= 3,
    opciones: [
      { id: 'enfrentar', texto: '⚔ Darle una lección', efecto: (p, t) => {
        const extra = p.bando === 'marine' ? { meritos: (p.meritos ?? 0) + 5 } : { recompensa: (p.recompensa ?? 0) + 3000 * p.nivel };
        return { p: nota(xp({ ...p, ...extra }, 30 + p.nivel * 5), t, 'Le dio una lección a un viejo rival en el muelle. Ya nadie se ríe de él.'), texto: `Le das una lección que no olvidará (+experiencia${p.bando === 'marine' ? ', +5 méritos' : ', tu recompensa sube'}).` };
      } },
      { id: 'ignorar', texto: '😌 Ignorarlo', efecto: (p, t) => ({ p: nota(xp(p, 10), t, 'Ignoró a un viejo rival. «No vale la pena».'), texto: '«No vale la pena». Sigues tu camino con la cabeza alta.' }) },
    ],
    porCaracter: (p) => (tiene(p, 'orgulloso') || tiene(p, 'rudo') ? 'enfrentar' : 'ignorar'),
  },
  {
    id: 'carta', titulo: 'Una carta de casa', texto: 'Llega una carta de tu familia: necesitan dinero para arreglar el tejado antes del invierno.',
    puede: (p) => p.doblones >= 250,
    opciones: [
      { id: 'enviar', texto: '✉ Enviarles 250 doblones', efecto: (p, t) => ({ p: nota(xp(oro(p, -250), 30 + p.nivel * 5), t, 'Envió 250 doblones a su familia. La carta de respuesta le dio fuerzas.'), texto: 'Les envías el dinero. Su carta de respuesta te da fuerzas (+experiencia).' }) },
      { id: 'luego', texto: '⏳ Ya les mandaré más adelante', efecto: (p, t) => ({ p: nota(p, t, 'Guardó una carta de su familia sin contestar.'), texto: 'Guardas la carta en el bolsillo... ya les escribirás.' }) },
    ],
    porCaracter: (p) => (tiene(p, 'leal') || tiene(p, 'honrado') || p.sueno === 'familia' ? 'enviar' : 'luego'),
  },
];

export const defMomento = (id: string) => MOMENTOS.find((m) => m.id === id) ?? null;

/** A veces (como mucho uno al día) aparece un momento clave. */
export function quizaMomento(p: PersonajeGuardado, r: () => number, t: number): { p: PersonajeGuardado; texto: string } | null {
  const [dia, n] = (p.momentoDia ?? '').split('#');
  const hoy = dia === diaDe(t) ? Number(n || 1) : 0;
  if (p.momento || hoy >= MAX_MOMENTOS_DIA || r() > 0.12) return null;
  const posibles = MOMENTOS.filter((m) => m.puede(p));
  if (!posibles.length) return null;
  const m = posibles[Math.floor(r() * posibles.length)];
  return { p: { ...p, momento: { id: m.id, desde: t, caduca: t + HORAS_PARA_DECIDIR * HORA }, momentoDia: `${diaDe(t)}#${hoy + 1}` }, texto: `tiene un momento clave: ${m.titulo.toLowerCase()}` };
}

/** Aplica la decisión (del jugador o, si no contestó a tiempo, la de su carácter). */
export function resolverMomento(p: PersonajeGuardado, opcion: string | null, t: number): { p: PersonajeGuardado; texto: string } | null {
  const m = p.momento && defMomento(p.momento.id);
  if (!m) return null;
  const solo = opcion === null;
  const o = m.opciones.find((x) => x.id === (opcion ?? m.porCaracter(p))) ?? m.opciones[0];
  const r = o.efecto({ ...p, momento: undefined }, t);
  return { p: r.p, texto: solo ? `decidió solo («${o.texto.replace(/^\S+\s/, '')}»): ${r.texto}` : r.texto };
}

// --- Maestros ----------------------------------------------------------------------
const MAESTROS = ['la Vieja Remedios', 'el Tuerto Anselmo', 'Doña Quiteria', 'el Hermano Celso', 'Maese Gorka', 'la Capitana Iria',
  'el Abuelo Tiburcio', 'Madre Coral', 'el Silencioso Bento', 'Doña Salitre', 'el Gran Faustino', 'Ama Lucía'];
export const esMaestro = (i: IslaMundo) => i.especial === 'maestro';
export const nombreMaestro = (i: IslaMundo) => MAESTROS[i.id % MAESTROS.length];

/** Entrenar con un maestro: doble experiencia y, la primera vez, una habilidad nueva gratis. */
export function entrenarConMaestro(p: PersonajeGuardado, t: number): { p: PersonajeGuardado; multiplicador: number; texto?: string } {
  const isla = islaDePersonaje(p);
  if (!esMaestro(isla)) return { p, multiplicador: 1 };
  if ((p.maestros ?? []).includes(isla.id)) return { p, multiplicador: 2 };
  const a = structuredClone(arsenalDe(p));
  const nuevas = CATALOGO_HABILIDADES.filter((h) => !(h.id in a.habilidades) && h.nivelMin <= Math.max(p.nivel, 3) && habilidadUsable(h, a));
  let texto = `entrenó con ${nombreMaestro(isla)}, que vive en ${isla.nombre}`;
  if (nuevas.length) {
    const h = nuevas[(isla.id + p.nivel) % nuevas.length];
    a.habilidades[h.id] = 1;
    texto += ` y aprendió gratis la habilidad «${h.nombre}»`;
  }
  return { p: nota({ ...p, arsenal: a, maestros: [...(p.maestros ?? []), isla.id] }, t, `${texto[0].toUpperCase()}${texto.slice(1)}.`), multiplicador: 2, texto };
}
