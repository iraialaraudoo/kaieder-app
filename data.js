/* =========================================================
   Kai Eder · datos de ejemplo del prototipo
   (en la app real vendrían del sistema del club)
   ========================================================= */
const SOCIO = { nombre: 'Mikel Etxebarria', ini: 'ME', num: '1482', tipo: 'Familiar', tel: '··· ·· ·· 76' };

const FAMILIA = [
  { nombre: 'Mikel Etxebarria', rel: 'Titular', num: '1482' },
  { nombre: 'Nerea Aguirre', rel: 'Cónyuge', num: '1482-1' },
  { nombre: 'Unai Etxebarria', rel: 'Hijo · 9 años', num: '1482-2' },
  { nombre: 'Lucía Etxebarria', rel: 'Hija · 5 años', num: '1482-3' }
];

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
const HORAS_PISTA = ['09:00', '10:30', '12:00', '13:30', '15:00', '16:30', '18:00', '19:30', '21:00'];

const EVENTOS = [
  { id: 'navidad-padel', img: 'img/07-padel-27042023.jpg', n: 'Torneo de Navidad de pádel', fecha: '2026-12-13', fechaTxt: 'Sáb 13 y dom 14 de diciembre', corto: 'Sáb 13 y dom 14 · parejas',
    desc: 'Solo socios · parejas mixtas · todos los niveles · con merienda y premios', hasta: 'Jueves 10 dic', precio: '20 €', precioTxt: 'Por pareja · cargo en tu cuota', plazas: 16, ocupadas: 12, pareja: true,
    incluye: ['Mínimo 3 partidos por pareja', 'Cuadro publicado el viernes 11 en la app', 'Te avisamos de cada partido en el móvil'] },
  { id: 'paleta', img: 'img/frontenis1.jpg', n: 'Campeonato social de paleta', fecha: '2027-01-17', fechaTxt: 'Del 17 al 31 de enero', corto: 'Frontón cubierto · individual',
    desc: 'Solo socios · individual · categorías por nivel', hasta: 'Lunes 12 ene', precio: '10 €', precioTxt: 'Por persona · cargo en tu cuota', plazas: 32, ocupadas: 9, pareja: false,
    incluye: ['Fase de grupos y eliminatorias', 'Partidos entre semana por la tarde', 'Final con entrega de txapelas'] },
  { id: 'tenis-social', img: 'img/pistas-tenis.jpg', n: 'Torneo social de tenis', fecha: '2027-01-24', fechaTxt: 'Fines de semana de febrero', corto: 'Todas las categorías',
    desc: 'Solo socios · individual · infantil, absoluto y veteranos', hasta: 'Viernes 22 ene', precio: '12 €', precioTxt: 'Por persona · cargo en tu cuota', plazas: 24, ocupadas: 20, pareja: false,
    incluye: ['Categorías infantil, absoluto y veteranos', 'Pistas de tenis abajo y arriba', 'Trofeo para finalistas'] }
];

const AVISOS = [
  { t: 'El lunes 7 abrimos', d: 'Por el festivo del día 8' },
  { t: 'Cerrado 14 y 15 de diciembre', d: 'Lunes y martes' }
];

const CURSILLOS = [
  { id: 'nadar', n: 'Aprender a nadar', edad: [4, 7], temp: 'Verano', h: '1–15 julio · L a V · 10:00', precio: '60 €', plazas: 3, img: 'img/piscina2.jpg' },
  { id: 'guarderia', n: 'Guardería de verano', edad: [1, 7], temp: 'Verano', h: 'Junio – septiembre · 10:00 – 14:00', precio: 'Incluida', plazas: 20, img: 'img/Guarderia_1.jpg' },
  { id: 'minitenis', n: 'Mini-tenis', edad: [5, 8], temp: 'Verano', h: 'Julio y agosto · Ma y Ju · 11:00', precio: '45 €/mes', plazas: 12, img: 'img/tenis1.jpg' },
  { id: 'multideporte', n: 'Multideporte', edad: [6, 12], temp: 'Verano', h: 'Julio · L a V · 11:00 – 13:00', precio: '80 €', plazas: 8, img: 'img/horizontal-image-4.jpg' },
  { id: 'padel-esc', n: 'Escuela de pádel', edad: [10, 17], temp: 'Invierno', h: 'Oct – mayo · Mi y Vi · 17:30', precio: '40 €/mes', plazas: 6, img: 'img/07-padel-27042023.jpg' },
  { id: 'tenis-esc', n: 'Escuela de tenis', edad: [6, 16], temp: 'Invierno', h: 'Oct – mayo · Ma y Ju · 17:00', precio: '38 €/mes', plazas: 9, img: 'img/pistas-tenis.jpg' },
  { id: 'pilates', n: 'Pilates', edad: [18, 99], temp: 'Invierno', h: 'Todo el año · L y X · 19:00', precio: '30 €/mes', plazas: 4, img: 'img/Comedor.jpg' }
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
