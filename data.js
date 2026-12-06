/* =========================================================
   Kai Eder · datos de ejemplo del prototipo
   (en la app real vendrían del sistema del club)
   ========================================================= */
let SOCIO = { id: 'yo', nombre: 'Andoni Basterra', ini: 'AB', num: '1482', tipo: 'Familiar', tel: '··· ·· ·· 76' };

/* Familia de la cuota, tal y como la tiene registrada el club */
let FAMILIA = [
  { id: 'yo', nombre: 'Andoni Basterra', ini: 'AB', rel: 'Titular', num: '1482', edad: 44, color: '#0C3A6D', adulto: true },
  { id: 'nerea', nombre: 'Nerea Aguirre', ini: 'NA', rel: 'Cónyuge', num: '1482-1', edad: 42, color: '#F05A28', adulto: true, app: true },
  { id: 'unai', nombre: 'Unai Basterra', ini: 'UB', rel: 'Hijo', num: '1482-2', edad: 9, nac: '22/05/2017', color: '#2FB36B', gestionan: ['yo', 'nerea'] },
  { id: 'lucia', nombre: 'Lucía Basterra', ini: 'LB', rel: 'Hija', num: '1482-3', edad: 5, nac: '14/03/2021', color: '#7A5AF8', gestionan: ['yo', 'nerea'] }
];
const persona = id => FAMILIA.find(f => f.id === id) || FAMILIA[0];

const SOCIOS = [
  ['Ane Etxeberria', '0377'], ['Jon Uriarte', '0912'], ['Itziar Goikoetxea', '1105'], ['Iñigo Zubiaur', '0264'],
  ['Maite Larrabeiti', '0731'], ['Aitor Basterretxea', '1320'], ['Leire Madariaga', '0588'], ['Koldo Arana', '0149'],
  ['Amaia Vicinay', '1203'], ['Gorka Mota', '0456']
];

const PISTAS = [
  { id: 'padel', n: 'Pádel', s: 'Pista con cristal' },
  { id: 'tenis_abajo', n: 'Tenis abajo', s: 'Tierra batida' },
  { id: 'tenis_arriba', n: 'Tenis arriba', s: 'Pista rápida' },
  { id: 'fronton_peq', n: 'Frontón pequeño', s: 'Exterior' },
  { id: 'fronton_gr', n: 'Frontón grande', s: 'Exterior' },
  { id: 'fronton_cub', n: 'Frontón cubierto', s: 'Interior' }
];
/* Turnos de 1 hora, de 9:00 a 22:00 */
const HORAS_PISTA = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00'];
const finHora = h => String(+h.slice(0, 2) + 1).padStart(2, '0') + ':00';

/* Torneos con inscripción abierta (Próximos) */
const EVENTOS = [
  { id: 'navidad-padel', dep: 'Pádel', img: 'img/07-padel-27042023.jpg', n: 'Torneo de Navidad de pádel', fecha: '2026-12-13', fechaTxt: 'Sáb 13 y dom 14 de diciembre', corto: 'Sáb 13 y dom 14 · parejas',
    desc: 'Solo socios · parejas mixtas · todos los niveles · con merienda y premios', hasta: 'Jueves 10 dic', precio: '20 €', precioTxt: 'Por pareja · cargo en tu cuota', plazas: 16, ocupadas: 12, pareja: true, edad: [16, 99],
    incluye: ['Mínimo 3 partidos por pareja', 'Cuadro publicado el viernes 11 en la app', 'Te avisamos de cada partido en el móvil'] },
  { id: 'paleta', dep: 'Frontón', img: 'img/frontenis1.jpg', n: 'Campeonato social de paleta', fecha: '2027-01-17', fechaTxt: 'Del 17 al 31 de enero', corto: 'Frontón cubierto · individual',
    desc: 'Solo socios · individual · categorías por nivel', hasta: 'Lunes 12 ene', precio: '10 €', precioTxt: 'Por persona · cargo en tu cuota', plazas: 32, ocupadas: 9, pareja: false, edad: [12, 99],
    incluye: ['Fase de grupos y eliminatorias', 'Partidos entre semana por la tarde', 'Final con entrega de txapelas'] },
  { id: 'tenis-social', dep: 'Tenis', img: 'img/pistas-tenis.jpg', n: 'Torneo social de tenis', fecha: '2027-01-24', fechaTxt: 'Fines de semana de febrero', corto: 'Infantil, absoluto y veteranos',
    desc: 'Solo socios · individual · infantil, absoluto y veteranos', hasta: 'Viernes 22 ene', precio: '12 €', precioTxt: 'Por persona · cargo en tu cuota', plazas: 24, ocupadas: 20, pareja: false, edad: [6, 99],
    cats: [['Infantil', 6, 15], ['Absoluto', 16, 44], ['Veteranos', 45, 99]],
    incluye: ['Categorías infantil, absoluto y veteranos', 'Pistas de tenis abajo y arriba', 'Trofeo para finalistas'] }
];

/* Torneos en juego y terminados (con cuadro, partidos y parejas) */
const P = (a, b) => a + ' · ' + b;
let TORNEOS = [
  { id: 'navidad-live', estado: 'juego', dep: 'Pádel', img: 'img/07-padel-27042023.jpg', n: 'Torneo de Navidad de pádel', corto: '16 parejas · semifinales', fechas: 'PÁDEL · 13–14 DIC', tipo: 'cuadro',
    parejas: [
      { s: 1, n: P('Andoni Basterra', 'Ane Etxeberria'), c: 'Basterra', pj: 3, pg: 3, pp: 0, sf: 6, sc: 1, st: 'Semis', mia: true },
      { s: 2, n: P('Jon Uriarte', 'Itziar Goikoetxea'), c: 'Uriarte', pj: 3, pg: 3, pp: 0, sf: 6, sc: 2, st: 'Semis' },
      { s: 3, n: P('Maite Larrabeiti', 'Leire Madariaga'), c: 'Larrabeiti', pj: 3, pg: 2, pp: 1, sf: 5, sc: 2, st: 'Semis' },
      { s: 4, n: P('José Arce', 'Lorenzo Sarmiento'), c: 'Arce', pj: 3, pg: 2, pp: 1, sf: 5, sc: 3, st: 'Semis' },
      { s: 5, n: P('Koldo Arana', 'Gorka Mota'), c: 'Arana', pj: 3, pg: 2, pp: 1, sf: 4, sc: 3, st: 'Fuera' },
      { s: 6, n: P('Iñigo Zubiaur', 'Amaia Vicinay'), c: 'Zubiaur', pj: 2, pg: 1, pp: 1, sf: 2, sc: 3, st: 'Fuera' },
      { s: 7, n: P('Félix Ruiz', 'Ana Pinedo'), c: 'Ruiz', pj: 2, pg: 0, pp: 2, sf: 1, sc: 4, st: 'Fuera' },
      { s: 8, n: P('Aitor Basterretxea', 'Edurne Aguirre'), c: 'Basterretxea', pj: 2, pg: 0, pp: 2, sf: 0, sc: 4, st: 'Fuera' }
    ],
    rondas: [
      ['Cuartos', [['Basterra', 'Arana', '6 6', '3 4', 1], ['Uriarte', 'Zubiaur', '6 7', '4 5', 1], ['Larrabeiti', 'Basterretxea', '6 6', '2 1', 1], ['Ruiz', 'Arce', '4 6 5', '6 3 7', 2]]],
      ['Semis', [['Basterra', 'Uriarte', '', '', 0, 'Sáb 11:00'], ['Larrabeiti', 'Arce', '', '', 0, 'Sáb 12:00']]],
      ['Final', [['Ganador semi 1', 'Ganador semi 2', '', '', 0, 'Dom 12:00']]]
    ],
    partidos: [
      ['SÁBADO 13 · SEMIFINALES', [['11:00 · Pista de pádel', 'Basterra / Etxeberria', 'Uriarte / Goikoetxea', null, null, 0, true], ['12:00 · Pista de pádel', 'Larrabeiti / Madariaga', 'Arce / Sarmiento', null, null, 0]]],
      ['VIERNES 12 · CUARTOS', [['18:00 · Pista de pádel', 'Basterra / Etxeberria', 'Arana / Mota', [6, 6], [3, 4], 1, true], ['19:00 · Pista de pádel', 'Uriarte / Goikoetxea', 'Zubiaur / Vicinay', [6, 7], [4, 5], 1], ['20:00 · Pista de pádel', 'Ruiz / Pinedo', 'Arce / Sarmiento', [4, 6, 5], [6, 3, 7], 2]]]
    ],
    proximo: { ronda: 'Semifinal', cuando: 'Sábado 13 dic · 11:00 · Pista de pádel', a: 'Andoni B.<br>Ane E.', b: 'Jon U.<br>Itziar G.' } },
  { id: 'paleta-liga', estado: 'juego', dep: 'Frontón', img: 'img/frontenis1.jpg', n: 'Liga social de paleta', corto: 'Jornada 4 de 7', fechas: 'FRONTÓN · OCT – DIC', tipo: 'liga',
    parejas: [
      { s: 1, n: P('Koldo Arana', 'Gorka Mota'), pj: 4, pg: 4, pp: 0, sf: 8, sc: 1, st: '12 pts' },
      { s: 2, n: P('Iñigo Zubiaur', 'Jon Uriarte'), pj: 4, pg: 3, pp: 1, sf: 7, sc: 3, st: '9 pts' },
      { s: 3, n: P('Félix Ruiz', 'José Arce'), pj: 4, pg: 2, pp: 2, sf: 5, sc: 5, st: '6 pts' },
      { s: 4, n: P('Aitor Basterretxea', 'Lorenzo Sarmiento'), pj: 4, pg: 1, pp: 3, sf: 3, sc: 6, st: '3 pts' },
      { s: 5, n: P('Andoni Basterra', 'Iñaki Larrea'), pj: 4, pg: 0, pp: 4, sf: 1, sc: 8, st: '0 pts', mia: true }
    ],
    partidos: [
      ['JORNADA 5 · JUEVES 11', [['19:00 · Frontón cubierto', 'Basterra / Larrea', 'Ruiz / Arce', null, null, 0, true], ['20:00 · Frontón cubierto', 'Arana / Mota', 'Zubiaur / Uriarte', null, null, 0]]],
      ['JORNADA 4 · JUEVES 4', [['19:00 · Frontón cubierto', 'Arana / Mota', 'Basterra / Larrea', [2, 2], [0, 1], 1, true], ['20:00 · Frontón cubierto', 'Zubiaur / Uriarte', 'Basterretxea / Sarmiento', [2, 1, 2], [1, 2, 0], 1]]]
    ] },
  { id: 'verano-tenis', estado: 'fin', dep: 'Tenis', img: 'img/tenis1.jpg', n: 'Open de verano de tenis', corto: 'Campeón: Jon Uriarte', fechas: 'TENIS · AGOSTO 2026', tipo: 'liga',
    parejas: [
      { s: 1, n: 'Jon Uriarte', pj: 5, pg: 5, pp: 0, sf: 10, sc: 2, st: 'Campeón' },
      { s: 2, n: 'Iñigo Zubiaur', pj: 5, pg: 4, pp: 1, sf: 8, sc: 4, st: 'Finalista' },
      { s: 3, n: 'Andoni Basterra', pj: 4, pg: 2, pp: 2, sf: 5, sc: 5, st: 'Semis', mia: true }
    ],
    partidos: [['FINAL · 30 AGO', [['18:00 · Tenis abajo', 'Jon Uriarte', 'Iñigo Zubiaur', [6, 6], [4, 3], 1]]]] }
];

const AVISOS = [
  { t: 'El lunes 7 abrimos', d: 'Por el festivo del día 8' },
  { t: 'Cerrado 14 y 15 de diciembre', d: 'Lunes y martes' }
];

const CURSILLOS = [
  { id: 'nadar', n: 'Aprender a nadar', edad: [4, 7], temp: 'Verano', h: '1–15 julio · L a V · 10:00', fecha: '2027-07-01', hora: '10:00', precio: '60 €', plazas: 3, img: 'img/piscina2.jpg' },
  { id: 'guarderia', n: 'Guardería de verano', edad: [1, 7], temp: 'Verano', h: 'Junio – septiembre · 10:00 – 14:00', fecha: '2027-06-15', hora: '10:00', precio: 'Incluida', plazas: 20, img: 'img/Guarderia_1.jpg' },
  { id: 'minitenis', n: 'Mini-tenis', edad: [5, 8], temp: 'Verano', h: 'Julio y agosto · Ma y Ju · 11:00', fecha: '2027-07-06', hora: '11:00', precio: '45 €/mes', plazas: 12, img: 'img/tenis1.jpg' },
  { id: 'multideporte', n: 'Multideporte', edad: [6, 12], temp: 'Verano', h: 'Julio · L a V · 11:00 – 13:00', fecha: '2027-07-01', hora: '11:00', precio: '80 €', plazas: 8, img: 'img/horizontal-image-4.jpg' },
  { id: 'padel-esc', n: 'Escuela de pádel', edad: [10, 17], temp: 'Invierno', h: 'Oct – mayo · Mi y Vi · 17:30', fecha: '2026-12-09', hora: '17:30', precio: '40 €/mes', plazas: 6, img: 'img/07-padel-27042023.jpg' },
  { id: 'tenis-esc', n: 'Escuela de tenis', edad: [6, 16], temp: 'Invierno', h: 'Oct – mayo · Ma y Ju · 17:00', fecha: '2026-12-08', hora: '17:00', precio: '38 €/mes', plazas: 9, img: 'img/pistas-tenis.jpg' },
  { id: 'pilates', n: 'Pilates', edad: [18, 99], temp: 'Invierno', h: 'Todo el año · L y X · 19:00', fecha: '2026-12-07', hora: '19:00', precio: '30 €/mes', plazas: 4, img: 'img/Comedor.jpg' }
];

/* Menú del día por día de la semana (0 = domingo) */
const MENUS = {
  2: { p: ['Crema de puerros', 'Alubias de Gernika', ['Macarrones con tomate', 1]], s: ['Bacalao al pil-pil', 'Carrillera al vino tinto', ['Escalope con patatas', 1]], d: 'Tarta de queso de la casa' },
  3: { p: ['Porrusalda con bacalao', 'Pimientos rellenos de txangurro', ['Crema de calabaza', 1]], s: ['Txipirones en su tinta', 'Albóndigas en salsa de setas', ['Pechuga a la plancha', 1]], d: 'Pantxineta' },
  4: { p: ['Garbanzos con langostinos', 'Revuelto de hongos', ['Sopa de fideos', 1]], s: ['Marmitako de bonito', 'Pollo de caserío asado', ['Croquetas caseras', 1]], d: 'Arroz con leche' },
  5: { p: ['Sopa de pescado', 'Pochas con almejas', ['Espaguetis boloñesa', 1]], s: ['Kokotxas de merluza', 'Solomillo de cerdo con manzana', ['Merluza rebozada', 1]], d: 'Goxua' }
};
MENUS[1] = MENUS[2]; MENUS[6] = MENUS[3]; MENUS[0] = MENUS[4];

const CARTA = [
  ['Para compartir', [['Croquetas caseras de jamón', '12 €'], ['Mini croquetas', '7 €', 1], ['Rabas de calamar', '14 €'], ['Anchoas del Cantábrico', '18 €', 0, 'con piparras']]],
  ['Pescados', [['Rodaballo a la brasa', '28 €'], ['Kokotxas en salsa verde', '26 €']]],
  ['Carnes', [['Chuleta de vaca madurada', '58 €/kg'], ['Escalope con patatas', '9 €', 1], ['Solomillo con foie', '27 €']]],
  ['Postres', [['Torrija caramelizada', '7 €'], ['Tarta de queso', '6 €']]]
];

/* Instalaciones del club (img: foto si la hay; si no, icono) */
const INSTALACIONES = [
  ['Deporte', [
    { n: 'Dos piscinas', s: 'Al aire libre · junio a septiembre', img: 'img/piscina3.jpg', grande: true },
    { n: 'Dos pistas de tenis', s: 'Tenis abajo y tenis arriba', img: 'img/tenis1.jpg' },
    { n: 'Pista de pádel', s: 'Con cristal e iluminación', img: 'img/07-padel-27042023.jpg' },
    { n: 'Tres frontones', s: 'Cubierto, grande y pequeño', img: 'img/frontenis1.jpg', grande: true },
    { n: 'Gimnasio', s: 'Musculación y cardio', ic: 'gym' },
    { n: 'Sala de danza', s: 'Tatami, pilates y baile', ic: 'dance' },
    { n: 'Sauna', s: 'Junto a los vestuarios', ic: 'sauna' },
    { n: 'Pista polideportiva', s: 'Fútbol, baloncesto y patines', img: 'img/horizontal-image-4.jpg' }
  ]],
  ['Social', [
    { n: 'Restaurante', s: 'Comedor y salita privada', img: 'img/Comedor.jpg', grande: true },
    { n: 'Cafetería y terrazas', s: 'Con vistas a la ría', img: 'img/Terraza-toldo.jpg' },
    { n: 'Sala de barbacoas', s: 'Asador y txokos para grupos', img: 'img/Txoko_asador.jpg' },
    { n: 'El Cuchi', s: 'Pimpón y juegos de mesa', ic: 'pingpong' },
    { n: 'Biblioteca', s: 'Lectura y prensa', ic: 'book' },
    { n: 'Salón de TV', s: 'Deporte en directo', ic: 'tv' },
    { n: 'La Boîte', s: 'Fiestas y celebraciones', ic: 'music' }
  ]],
  ['Familias', [
    { n: 'Guardería de verano', s: 'De 1 a 7 años', img: 'img/Guarderia_1.jpg' },
    { n: 'Sala de jóvenes', s: 'De 12 a 15 años', ic: 'teen' },
    { n: 'Zona infantil', s: 'Juegos junto a las piscinas', img: 'img/piscina2.jpg' }
  ]]
];
