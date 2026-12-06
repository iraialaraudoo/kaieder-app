/* =========================================================
   Web del Club Kai Eder · contenidos
   Datos reales sacados de kaieder.com (noticias, horarios,
   cursillos, calendario e historia). Las cuotas y la carta
   son de ejemplo para la propuesta.
   ========================================================= */
const CLUB = {
  nombre: 'Club Kai Eder', dir: 'Txurrua s/n', cp: '48620', pueblo: 'Plentzia', prov: 'Bizkaia',
  tel1: '94 677 08 76', tel2: '94 677 08 77', email: 'club@kaieder.net',
  mapa: 'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d4099.04262088138!2d-2.946574576685367!3d43.40919754055028!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd4e5d29b2681029%3A0xf4b3be185539711b!2sClub%20Kai%20Eder!5e0!3m2!1ses!2ses!4v1721377863773!5m2!1ses!2ses',
  mapsLink: 'https://maps.google.com/?q=Club+Kai+Eder+Plentzia'
};

const NOTICIAS = [
  { id: 'lunes-7-dic', fecha: '2026-12-01', cat: 'Aviso', fija: true, t: 'El lunes 7 de diciembre, el club abre', d: 'El lunes 7 de diciembre el Club permanecerá abierto por ser festivo el día 8, y se cerrará los días 14 y 15 de diciembre, lunes y martes.' },
  { id: 'txoko-zaharra', fecha: '2026-11-11', cat: 'Txokos', img: 'img/serviciosclub_txokos_Txoko_bielo.jpg', t: 'Apertura del Txoko Zaharra', d: 'A partir del viernes 20 de noviembre ya estará disponible la reserva del Txoko Zaharra para comida o cena, cerrándose el asador hasta la nueva temporada de verano.' },
  { id: 'piscinas-cierre', fecha: '2026-10-20', cat: 'Piscinas', img: 'img/deportes_pista_pasarela.jpg', t: 'Cierre de las piscinas', d: 'A partir del lunes 26 de octubre las piscinas del Club se cerrarán hasta la próxima temporada. — La Junta Directiva' },
  { id: 'lunes-12-oct', fecha: '2026-10-06', cat: 'Horarios', t: 'Lunes 12 de octubre', d: 'El lunes 12 de octubre, día del Pilar, el Club permanecerá abierto.' },
  { id: 'piscinas-octubre', fecha: '2026-09-24', cat: 'Piscinas', img: 'img/piscina3.jpg', t: 'Piscinas en octubre 2026', d: 'Horarios de las piscinas del Club durante el mes de octubre.' }
];

/* Instalaciones: deportivas y espacio social (según kaieder.com) */
const INSTALACIONES = {
  Deporte: [
    { n: 'Dos piscinas descubiertas', s: 'Piscina de adultos e infantil · junio a septiembre', img: 'img/piscina3.jpg', big: 1 },
    { n: 'Frontón descubierto', s: 'Paleta, pelota y frontenis', img: 'img/deportes_frontenis_frontenis2.jpg' },
    { n: 'Frontón cubierto', s: 'Para jugar llueva o no', img: 'img/frontenis1.jpg' },
    { n: 'Dos pistas de tenis', s: 'Escuela de tenis y torneo social', img: 'img/deportes_tenis_tenis3.jpg' },
    { n: 'Pista de pádel', s: 'Con cristal e iluminación', img: 'img/deportes_tenis_tenis5.jpg' },
    { n: 'Pista polideportiva', s: 'Futbito, baloncesto y patines', img: 'img/deportes_pista_10_pista.jpg', big: 1 },
    { n: 'Gimnasio de musculación', s: 'Todos los días', ic: 'gym' },
    { n: 'Tatami', s: 'Artes marciales, danza y pilates', ic: 'dance' },
    { n: 'Sauna', s: '11:00 – 21:00', ic: 'sauna' },
    { n: 'Vestuarios', s: 'Masculinos, femeninos y adaptados', ic: 'locker' }
  ],
  'Espacio social': [
    { n: 'Restaurante', s: 'Abierto a todo el público', img: 'img/Comedor.jpg', big: 1 },
    { n: 'Cafetería', s: 'Banderillas, bocadillos y platos combinados', img: 'img/Barra.jpg' },
    { n: 'Terraza principal', s: 'Con vistas a la ría', img: 'img/Terraza-toldo.jpg' },
    { n: 'Terraza de juegos de mesa', s: 'Mus, cartas y tertulia', img: 'img/serviciosclub_cafeteria_Mimbre.jpg' },
    { n: 'Sala de juegos', s: 'Para todas las edades', img: 'img/espaciosocial_20140604_144556.jpg' },
    { n: 'Salón de TV', s: 'Deporte en directo', img: 'img/serviciosclub_cafeteria_Sofa.jpg' },
    { n: 'Dos txokos y asador', s: 'Txoko Zaharra, Txoko Berri y asador', img: 'img/Txoko_asador.jpg' },
    { n: 'Bar de verano', s: 'Junto a las piscinas', img: 'img/deportes_pista_12_vgen.jpg' },
    { n: 'Biblioteca', s: '11:00 – 21:00', ic: 'book' },
    { n: 'Kutxi', s: 'Pimpón y juegos', ic: 'pingpong' },
    { n: 'La Boîte', s: 'Discoteca del club', ic: 'music' }
  ],
  Familias: [
    { n: 'Zona de recreo infantil', s: 'Niños de 0 a 7 años · en verano', img: 'img/Guarderia_1.jpg', big: 1 },
    { n: 'Sala infantil', s: 'Personal cualificado · hasta 7 años', img: 'img/deportes_pista_11_guarde.jpg' },
    { n: 'Sala de jóvenes', s: 'De 12 a 15 años', ic: 'teen' },
    { n: 'Zona WiFi', s: 'Cafetería, salones, terrazas, biblioteca y piscinas', ic: 'wifi' },
    { n: 'Taquillas y hamacas', s: 'Zona de piscinas', ic: 'locker' },
    { n: 'Botiquín', s: 'Sala de primeros auxilios', ic: 'plus' }
  ]
};

/* Horarios generales (PDF oficial del club) */
const HORARIOS = [
  ['Edificio social · conserjería', ['Martes a jueves, domingos y festivos: 10:00 – 22:00', 'Viernes: 10:00 – 24:00', 'Sábados y vísperas: 10:00 – 02:00'], ['Lunes a viernes, domingos y festivos: 10:00 – 01:00', 'Sábados y vísperas: 10:00 – 02:00']],
  ['Administración', ['Martes a viernes: 10:00 – 13:30 y 15:30 – 18:30', 'Sábados: 10:00 – 13:30 y 15:30 – 18:00'], ['Lunes a viernes: 10:00 – 13:30 y 15:30 – 18:30', 'Sábados: 10:00 – 13:00']],
  ['Cafetería', ['Martes a jueves: 12:00 – 20:00', 'Viernes, sábados y vísperas: 12:00 – 24:00', 'Domingos y festivos: 12:00 – 21:00'], ['Lunes a jueves, domingos y festivos: 12:00 – 24:00', 'Viernes, sábados y vísperas: 12:00 – 01:00']],
  ['Restaurante', ['Comidas martes a viernes: 13:30 – 16:00', 'Fines de semana y festivos: 14:00 – 16:00', 'Cenas: 21:00 – 23:00 (reserva previa)'], ['Comidas lunes a viernes: 13:30 – 16:00', 'Fines de semana y festivos: 14:00 – 16:00', 'Cenas: 21:00 – 23:00 (reserva previa)']],
  ['Bar de verano', ['Sin servicio'], ['Lunes a jueves y domingos: 10:00 – 22:00', 'Viernes, sábados y vísperas: 10:00 – 24:00']],
  ['Frontones, pádel y tenis', ['09:00 – 21:00'], ['De 09:00 hasta el cierre del club']],
  ['Vestuarios e instalaciones', ['09:00 – 22:00'], ['09:00 – 23:00']],
  ['Gimnasio', ['09:00 – 22:00'], ['09:00 – 23:00']],
  ['Piscinas', ['Sin servicio'], ['10:00 – 21:00']],
  ['Biblioteca y sauna', ['11:00 – 21:00'], ['11:00 – 21:00']],
  ['Kutxi', ['Desde las 11:00 hasta el cierre'], ['Desde las 11:00 hasta el cierre']],
  ['Boîte', ['Desde las 17:00 hasta el cierre'], ['Desde las 17:00 hasta el cierre']],
  ['Guardería', ['Sin servicio'], ['10:30 – 21:30']],
  ['Txokos y asador (dos turnos)', ['Txoko Zaharra y Txoko Berri', '1.º 10:30 – 17:00 · 2.º desde las 19:00'], ['Txoko Berri y asador', '1.º 10:30 – 17:00 · 2.º desde las 19:00']]
];
const NOTAS_HORARIO = ['En invierno el club permanece cerrado los lunes.', 'El horario de verano va desde el fin de semana igual o posterior al 20 de junio hasta el 15 de septiembre, y desde Jueves Santo hasta la semana de Pascua.', 'Si el club está vacío a las 22:00 (23:00 en verano), se cerrará.'];

/* Cursillos (PDF oficiales). edad: niños / adultos / todos ; tipo para filtro */
const CURSILLOS = {
  'Verano 2026': [
    { n: 'Natación niños', tipo: 'Agua', edad: 'Niños', h: 'Desde 4 años · ½ hora de lunes a viernes', det: ['Piscina infantil · iniciación y perfeccionamiento I: 10:30 a 13:00 (cada media hora)', 'Piscina de adultos · perfeccionamiento II: 10:30, 11:00 y 17:30', 'Entrenamiento: 18:00 a 19:00'], p: '70 €', pu: 'verano', p2: '50 € / mes · entrenamiento 80 € verano' },
    { n: 'Waterpolo niños', tipo: 'Agua', edad: 'Niños', h: 'Lunes a viernes · 10:00 a 10:30', p: '70 €', pu: 'verano', p2: '50 € / mes' },
    { n: 'Natación adultos', tipo: 'Agua', edad: 'Adultos', h: 'Iniciación: lunes y miércoles · Perfeccionamiento: martes y jueves', det: ['19:00 a 19:45 o 19:45 a 20:30'], p: '70 €', pu: 'verano', p2: '50 € / mes' },
    { n: 'Aquagym', tipo: 'Agua', edad: 'Adultos', h: 'Piscina infantil · L y X o M y J · 12:30 a 13:30', p: '60 €', pu: 'al mes' },
    { n: 'Tenis niños', tipo: 'Raqueta', edad: 'Niños', h: 'Desde 5 años · grupos por nivel', det: ['Perfeccionamiento I (7–10 años): L y X 10:00 a 13:00', 'Perfeccionamiento II (11+): M y J 10:00 a 13:00', 'Iniciación (5–7 años) en el frontón descubierto: 12:00 y 13:00'], p: '60 €', pu: 'al mes' },
    { n: 'Tenis adultos', tipo: 'Raqueta', edad: 'Adultos', h: 'Perfeccionamiento I y II · tardes de lunes a jueves', det: ['P. I: L y X 17:00 · M y J 17:00 y 18:00', 'P. II: L y X 18:00 y 19:00 · M y J 19:00'], p: '60 €', pu: 'al mes' },
    { n: 'Pelota niños', tipo: 'Pelota', edad: 'Niños', h: 'X y V 12:00 (7–9 años) y 13:00 (4–6 años) · V 10:00 a 12:00 (10+)', p: '60 €', pu: 'al mes' },
    { n: 'Futbito', tipo: 'Equipo', edad: 'Niños', h: '8–11 años: L, X y V 10:15 a 11:00 · 5–7 años: 11:00 o 11:45', p: '70 €', pu: 'verano', p2: '50 € / mes' },
    { n: 'Baloncesto', tipo: 'Equipo', edad: 'Niños', h: '8–11 años: M y J 10:00 a 11:00 · 5–7 años: 11:00 a 12:00', p: '70 €', pu: 'verano', p2: '50 € / mes' },
    { n: 'Danzas modernas', tipo: 'Baile', edad: 'Niños', h: '9+ años: L y X 12:00 · 5–8 años: L y X 11:00 o 13:00', p: '60 €', pu: 'verano', p2: '50 € / mes' },
    { n: 'Gimnasia rítmica', tipo: 'Baile', edad: 'Niños', h: 'Martes y jueves · 12:00 y 13:00', p: '60 €', pu: 'verano', p2: '50 € / mes' },
    { n: 'Patines en línea', tipo: 'Equipo', edad: 'Niños', h: 'Desde 5 años · del 6 al 17 de julio · L a V 17:00 a 18:00 · frontón cubierto', p: '60 €', pu: 'cursillo' },
    { n: 'Bailes adultos', tipo: 'Baile', edad: 'Adultos', h: 'Salsa, bachata y kizomba · viernes 11:00 a 13:00', p: '60 €', pu: 'al mes' },
    { n: 'Pilates', tipo: 'Bienestar', edad: 'Adultos', h: 'L y X 10:00 · M y J 11:00 · L y X 18:30 y 19:30 (50 min)', p: '60 €', pu: 'al mes' },
    { n: 'Hipopresivos + pilates', tipo: 'Bienestar', edad: 'Adultos', h: 'Martes y jueves · 10:00 a 11:00', p: '60 €', pu: 'al mes' },
    { n: 'GAP', tipo: 'Bienestar', edad: 'Adultos', h: 'Martes y jueves · 19:00 y 20:00', p: '60 €', pu: 'al mes' },
    { n: 'Zumba', tipo: 'Baile', edad: 'Adultos', h: 'Desde 16 años · martes y jueves 18:00', p: '60 €', pu: 'al mes' },
    { n: 'Yoga', tipo: 'Bienestar', edad: 'Adultos', h: 'Martes y jueves · 9:00 a 10:00', p: '60 €', pu: 'al mes' }
  ],
  'Invierno 2026–27': [
    { n: 'Ballet (4 a 6 años)', tipo: 'Baile', edad: 'Niños', h: 'Martes · 17:30 a 18:30', p: '30 €', pu: 'socio' },
    { n: 'Ballet (7 a 11 años)', tipo: 'Baile', edad: 'Niños', h: 'Jueves · 17:30 a 18:30', p: '30 €', pu: 'socio' },
    { n: 'Ballet · danza urbana', tipo: 'Baile', edad: 'Niños', h: 'Desde 11 años · martes y jueves 18:30 y 19:30', p: '35 €', pu: 'socio' },
    { n: 'Gimnasia de mantenimiento', tipo: 'Bienestar', edad: 'Adultos', h: 'Martes y jueves · 11:00 a 12:00 y 19:30 a 20:30', p: '35 €', pu: 'al mes' },
    { n: 'Tenis por trimestres', tipo: 'Raqueta', edad: 'Todos', h: 'Niños y adultos · fines de semana 9:00 a 14:00 · grupos reducidos por edad y nivel', det: ['Octubre–diciembre · enero–marzo · abril–junio', '1 h/semana 41 € · 1,5 h 61 € · 2 h 81 € · 3 h 119 € al mes'], p: 'desde 41 €', pu: 'al mes' }
  ]
};
const NOTA_CURSILLOS = 'Inscripciones de invierno: socios desde el 17 de septiembre de 2026 y no socios desde el 25. Más información en Administración. El programa puede sufrir variaciones.';

/* Calendario 2026 (deportivo, cultural y recreativo) */
const CALENDARIO = {
  Junio: [['27', 'Asamblea General Ordinaria', 'Club'], ['27', 'Cóctel de bienvenida al verano 2026', 'Fiesta']],
  Julio: [['2', 'Chocolatada infantil · 19:00', 'Infantil'], ['4', 'Concurso de paellas (puntuable combinada) · concierto Rock You 20:30', 'Concurso'], ['6–24', 'Campeonato social de paleta de cuero · parejas', 'Campeonato'], ['9–30', 'Campeonato de paleta goma · parejas', 'Campeonato'], ['10', 'Actuación en el bar de verano: Senda Norte', 'Música'], ['13–30', 'Campeonato social de tenis', 'Campeonato'], ['18', 'Concurso de sukalki (puntuable combinada) · concierto Kanaiak 20:30', 'Concurso']],
  Agosto: [['1', 'Sardinada y txistorrada · concierto Petit Comité', 'Fiesta'], ['1–16', 'Campeonato social de futbito', 'Campeonato'], ['1–16', 'Concurso de fotografía', 'Concurso'], ['5–6', 'Fiesta infantil · clinic de pádel', 'Infantil'], ['8', 'Concurso de marmitako (puntuable combinada)', 'Concurso'], ['—', 'Campeonato social y exhibición de pádel', 'Campeonato'], ['—', 'Campeonato social de baloncesto', 'Campeonato'], ['17–23', 'Campeonato social de frontenis infantil', 'Campeonato'], ['24–30', 'Campeonato social de frontenis (mayores de 16)', 'Campeonato'], ['20', 'Cena de disfraces de 12 a 15 años', 'Infantil'], ['26', 'Festival de danza moderna', 'Música'], ['27', 'Comida homenaje a los socios fundadores', 'Club'], ['29', 'Campeonato social de natación', 'Campeonato'], ['31', 'Día del deporte infantil y juvenil · trofeos 11:30', 'Infantil']],
  Septiembre: [['12', 'Cóctel de despedida del verano · concierto Los Barriles', 'Fiesta']]
};

/* Historia (kaieder.com/Club/HistoriaDelClub) */
const HISTORIA = {
  resumen: 'En 1961 se constituyó la Inmobiliaria del Puerto de Plencia, S.A., con un capital de 12 millones de pesetas repartido en 480 acciones. Las suscribieron 275 personas que querían una entidad deportiva y social donde convivir. Así nació el Club Kai Eder, inaugurado oficialmente en agosto de 1963, con el objetivo de ofrecer a sus socios un lugar de esparcimiento, recreo y descanso, y de fomentar la práctica de toda clase de deportes.',
  consejo: ['Presidente: D. José Mª Larrea Urrutia', 'Vicepresidente: D. Martín de Aramburu Salazar', 'Secretario: D. Antonio de Madariaga Zobaran', 'Tesorero: D. Marino Vicinay Burgoa', 'Vocales: D. Manuel Ramírez Escudero Ruiz, D. Félix de Pinedo Ruiz de Gopegui, D. Luis de Basterreche Suárez, D. Francisco de Arana Ormaechea, D. Luis de León Vigiola, D. John de Viar Bilbao y D. José Luis Arce Bartolomé'],
  junta: ['Presidente: D. Martín de Aramburu Salazar (1963 – 1968)', 'Secretario: D. Antonio de Madariaga Zobaran', 'Tesorero: D. Marino Vicinay Burgoa', 'Vocales: D. José Luis Arce Bartolomé, D. Lorenzo Sarmiento Hueso, D. Félix Pinedo Ruiz de Gopegui, D. José Luis León Vigiola, D. Manuel Ramírez Ruiz, D. Juan Viar Bilbao, D. Luis de Basterreche Suárez, D. Francisco de Arana Ormaechea y D. Enrique Mota Jaureguizar'],
  presidentes: [['1963 – 1968', 'D. Martín de Aramburu Salazar'], ['Desde 1968', 'D. Enrique Mota Jaureguizar'], ['1972 – 1975', 'D. José Luis Larrabeiti Galindo'], ['1975 – 2004', 'D. Horacio Fdez. Basterreche'], ['2004 – 2005', 'D. Pablo García-Cardenal'], ['2005 – 2011', 'D. Horacio Martínez Guillerna'], ['2011 –', 'D. Antxon Unibaso Artaza']],
  fotos: [['img/historiaclub_02_txurrua.jpg', 'El club en 1963'], ['img/historiaclub_01_primer_club.jpg', 'Plentzia y el primer club'], ['img/historiaclub_03_apertura.jpg', 'La inauguración'], ['img/historiaclub_03a_piscina.jpg', 'La primera piscina'], ['img/historiaclub_04_ancla.jpg', 'El ancla del club'], ['img/historiaclub_04a_perspectiva.jpg', 'Vista del club'], ['img/historiaclub_05_piscina.jpg', 'La piscina'], ['img/historiaclub_06_solarium.jpg', 'El solárium'], ['img/historiaclub_07_travesa_nado.jpg', 'Travesía a nado'], ['img/historiaclub_08_fiesta_infantiil.jpg', 'Fiesta infantil'], ['img/historiaclub_1_pelotari.jpg', 'Pelotari'], ['img/historiaclub_10_revista_club.jpg', 'La revista del club'], ['img/09a_piscina_nevada.jpg', 'La piscina nevada'], ['img/historiaclub_50-ANIVERSARIO-CLUB.jpg', '50 aniversario']]
};

/* Restaurante (menú y carta de ejemplo) */
const MENUS = {
  2: { p: ['Crema de puerros', 'Alubias de Gernika', ['Macarrones con tomate', 1]], s: ['Bacalao al pil-pil', 'Carrillera al vino tinto', ['Escalope con patatas', 1]], d: 'Tarta de queso de la casa' },
  3: { p: ['Porrusalda con bacalao', 'Pimientos rellenos de txangurro', ['Crema de calabaza', 1]], s: ['Txipirones en su tinta', 'Albóndigas en salsa de setas', ['Pechuga a la plancha', 1]], d: 'Pantxineta' },
  4: { p: ['Garbanzos con langostinos', 'Revuelto de hongos', ['Sopa de fideos', 1]], s: ['Marmitako de bonito', 'Pollo de caserío asado', ['Croquetas caseras', 1]], d: 'Arroz con leche' },
  5: { p: ['Sopa de pescado', 'Pochas con almejas', ['Espaguetis boloñesa', 1]], s: ['Kokotxas de merluza', 'Solomillo de cerdo con manzana', ['Merluza rebozada', 1]], d: 'Goxua' }
};
MENUS[1] = MENUS[2]; MENUS[6] = MENUS[3]; MENUS[0] = MENUS[4];
const CARTA = [
  ['Para compartir', [['Croquetas caseras de jamón', '12 €'], ['Mini croquetas', '7 €', 1], ['Rabas de calamar', '14 €'], ['Anchoas del Cantábrico', '18 €', 0, 'con piparras']]],
  ['Pescados', [['Rodaballo a la brasa', '28 €'], ['Kokotxas en salsa verde', '26 €'], ['Bacalao al pil-pil', '22 €']]],
  ['Carnes', [['Chuleta de vaca madurada', '58 €/kg'], ['Escalope con patatas', '9 €', 1], ['Solomillo con foie', '27 €']]],
  ['Postres', [['Torrija caramelizada', '7 €'], ['Tarta de queso', '6 €'], ['Pantxineta', '6 €']]]
];

/* Cuotas (de ejemplo) */
const CUOTAS = [
  { n: 'Individual', a: '45 €', per: 'al mes · entrada 600 €', l: ['Piscinas, pistas y frontones', 'Gimnasio, sauna y Kutxi', 'Torneos y campeonatos sociales', 'App del club para reservar'] },
  { n: 'Familiar', a: '85 €', per: 'al mes · entrada 900 €', hl: 1, l: ['Pareja e hijos menores de 18', 'Todo lo de la cuota individual', 'Precio de socio en cursillos', 'Guardería y sala infantil en verano', 'Cada adulto con su propia app'] },
  { n: 'Joven 18–25', a: '25 €', per: 'al mes · sin entrada', l: ['Todas las instalaciones', 'Torneos sociales', 'App del club', 'Pasa a individual a los 26'] }
];
