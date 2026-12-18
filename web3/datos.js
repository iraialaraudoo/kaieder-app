/* =========================================================
   Web del Club Kai Eder · contenidos
   TODO lo que hay hoy en kaieder.com: noticias (35), deportes,
   servicios, espacio social, historia, calendario 2026, horarios,
   cursillos, contacto y localización. Las cuotas y la carta son
   de ejemplo para la propuesta.
   ========================================================= */
const CLUB = {
  nombre: 'Club Kai Eder', dir: 'Txurrua s/n', cp: '48620', pueblo: 'Plentzia', prov: 'Bizkaia',
  tel1: '94 677 08 76', tel2: '94 677 08 77', telRest: '94 439 94 75', email: 'club@kaieder.net',
  mapa: 'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d4099.04262088138!2d-2.946574576685367!3d43.40919754055028!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd4e5d29b2681029%3A0xf4b3be185539711b!2sClub%20Kai%20Eder!5e0!3m2!1ses!2ses!4v1721377863773!5m2!1ses!2ses',
  mapsLink: 'https://maps.google.com/?q=Club+Kai+Eder+Plentzia',
  app: 'https://iraialaraudoo.github.io/kaieder-app/'
};
const PDF = {
  calendario: 'https://kaieder.com/descargas/calendar/CALENDARIO%202026%20-3.pdf',
  horarios: 'https://kaieder.com/descargas/horarios/Horarios_club.pdf',
  verano: 'https://kaieder.com/descargas/cursos/Cursillos%20verano%202026.pdf',
  invierno: 'https://kaieder.com/descargas/cursos/CURSILLOS%20INVIERNO%202026-2027.pdf',
  solicitud: 'https://kaieder.com/descargas/cursos/Solicitud%20cursillos%20verano%202026.pdf'
};

/* ---------- Noticias: las 35 publicadas en kaieder.com ----------
   cat: Aviso · Piscinas · Restaurante · Eventos · Campeonatos · Cursillos · Infantil · Club
   cartel: en la web original el contenido es un cartel en imagen */
const NOTICIAS = [
  { id: 'navidad-2026', fecha: '2026-12-17', cat: 'Aviso', t: 'Fiestas navideñas', d: 'Con motivo de las fiestas navideñas, los días 24 y 31 de diciembre, el Club se cerrará a las 14:00 horas.\nEl día 25 de diciembre el club permanecerá cerrado excepto el servicio de hostelería.\nEl día 1 de enero el Club permanecerá cerrado en su totalidad.' },
  { id: 'lunes-7-dic', fecha: '2026-12-01', cat: 'Aviso', t: 'Lunes 7 de diciembre', d: 'El lunes 7 de diciembre, el Club permanecerá abierto por ser festivo el día 8 y se cerrará los días 14 y 15 de diciembre, lunes y martes.' },
  { id: 'txoko-zaharra', fecha: '2026-11-11', cat: 'Club', img: 'img/serviciosclub_txokos_Txoko_bielo.jpg', t: 'Apertura del Txoko Zaharra', d: 'A partir del viernes 20 de noviembre ya estará disponible la reserva del Txoko Zaharra para comida o cena, cerrándose el asador hasta la nueva temporada de verano.' },
  { id: 'piscinas-cierre', fecha: '2026-10-20', cat: 'Piscinas', img: 'img/deportes_pista_pasarela.jpg', t: 'Cierre de las piscinas', d: 'A partir del lunes día 26 de octubre las piscinas del Club se cerrarán hasta la próxima temporada.\nLa Junta Directiva' },
  { id: 'lunes-12-oct', fecha: '2026-10-06', cat: 'Aviso', t: 'Lunes 12 de octubre', d: 'El lunes 12 de octubre, día del Pilar, el Club permanecerá abierto.' },
  { id: 'piscinas-octubre', fecha: '2026-09-24', cat: 'Piscinas', img: 'img/piscina3.jpg', cartel: 1, t: 'Piscinas en octubre 2026', d: 'Horario de las piscinas del Club durante el mes de octubre.' },
  { id: 'ranking-veteranas', fecha: '2026-09-09', cat: 'Campeonatos', img: 'img/deportes_tenis_tenis3.jpg', t: 'Ranking de tenis veteranas 2026', d: 'Una vez más nuestro equipo de veteranas de tenis celebraron su tradicional cóctel el lunes 7 de septiembre como despedida del verano y comienzo del nuevo ranking.\nNuestra bienvenida a Mary Emy Vidal que, tras su larga temporada ausente, ha vuelto a ocupar su lugar preferente.' },
  { id: 'lunes-septiembre', fecha: '2026-09-07', cat: 'Aviso', cartel: 1, t: 'Lunes de septiembre 2026', d: 'Horario del Club los lunes de septiembre.' },
  { id: 'tenis-invierno', fecha: '2026-09-05', cat: 'Cursillos', img: 'img/tenis1.jpg', t: 'Tenis otoño – invierno 2026/2027', d: 'Estamos organizando cursos de tenis trimestrales (octubre a diciembre, enero a marzo y abril a junio) para niños y adultos los fines de semana, sábados y/o domingos entre las 9:00 y las 14:00. Si interesa, también entre semana.\nSerán grupos reducidos y lo más homogéneos posible, teniendo en cuenta la edad, la maduración y el nivel de juego.\nLos socios interesados pueden inscribirse en Administración o enviando un correo a club@kaieder.net indicando la preferencia de días y horas.' },
  { id: 'menu-coctel', fecha: '2026-09-04', cat: 'Restaurante', img: 'img/serviciosclub_restaurante_Cocktail.png', cartel: 1, t: 'Menú cóctel 12 de septiembre 2026', d: 'Menú del cóctel de despedida del verano del sábado 12 de septiembre.' },
  { id: 'concierto-12-sep', fecha: '2026-09-04', cat: 'Eventos', img: 'img/serviciosclub_cafeteria_Tucson.jpg', cartel: 1, t: 'Concierto acústico 12 de septiembre 2026', d: 'Concierto en el cóctel de despedida del verano: Los Barriles.' },
  { id: 'coctel-despedida', fecha: '2026-09-03', cat: 'Eventos', img: 'img/Copa_de_vino.jpg', cartel: 1, t: 'Cóctel despedida verano 2026', d: 'Sábado 12 de septiembre: cóctel de despedida del verano con concierto de Los Barriles.' },
  { id: 'guarderia-sep', fecha: '2026-09-01', cat: 'Infantil', img: 'img/Guarderia_1.jpg', cartel: 1, t: 'Guardería septiembre 2026', d: 'Horario de la guardería durante el mes de septiembre.' },
  { id: 'cursillos-sep', fecha: '2026-08-28', cat: 'Cursillos', img: 'img/horizontal-image-1.jpg', cartel: 1, t: 'Cursillos septiembre', d: 'Cursillos que continúan durante el mes de septiembre.' },
  { id: 'despedida-cursillos', fecha: '2026-08-25', cat: 'Cursillos', img: 'img/deportes_pista_10_pista.jpg', cartel: 1, t: 'Despedida de cursillos', d: 'Fiesta de despedida de los cursillos de verano.' },
  { id: 'comida-63', fecha: '2026-08-21', cat: 'Club', img: 'img/historiaclub_50-ANIVERSARIO-CLUB.jpg', t: 'Comida 63 aniversario de la fundación del Club', d: 'El 27 de agosto celebraremos la comida homenaje de la fundación del Club en el restaurante a las 14:00 horas.\nLas inscripciones se realizarán en la Administración. Se puede pagar en efectivo o con tarjeta.\nPrecio del menú: 32 €. Socios mayores de 65 años: 16 €.' },
  { id: 'festival-danza', fecha: '2026-08-21', cat: 'Eventos', img: 'img/espaciosocial_04_club.jpg', cartel: 1, t: 'Festival de danza moderna verano 2026', d: 'Miércoles 26 de agosto: festival de danza moderna de los cursillos de verano.' },
  { id: 'padel-americano', fecha: '2026-08-21', cat: 'Campeonatos', img: 'img/07-padel-27042023.jpg', cartel: 1, t: 'III Campeonato social femenino de pádel americano', d: 'Tercera edición del campeonato social femenino de pádel en formato americano.' },
  { id: 'natacion', fecha: '2026-08-20', cat: 'Campeonatos', img: 'img/piscina2.jpg', t: 'Campeonato social de natación verano 2026', d: 'Categorías: Veteranos 1.ª (1975 y anteriores) · Veteranos 2.ª (1976 a 1990) · Absolutos (1991 a 2009) · A (2010 y 2011) · B (2012 y 2013) · C (2014 y 2015) · D (2016 y 2017) · E (2018 y 2019) · F (2020) · Pre-benjamines (2021 y posteriores).\nPruebas: Veteranos 1.ª y 2.ª: 25 libres, 25 braza y 25 espalda · Absolutos, A, B y C: 50 libres, 50 braza y 25 espalda · D y E: 25 libres, 25 braza y 25 espalda · F y pre-benjamines: 25 libres.\nPrueba especial, relevos familiares: categoría A (familiares mayores de 16 años), B (menores de 16) y C (combinado: 2 mayores y 2 menores de 16).' },
  { id: 'frontenis', fecha: '2026-08-11', cat: 'Campeonatos', img: 'img/deportes_frontenis_frontenis2.jpg', cartel: 1, t: 'Inscripciones campeonato social de frontenis 2026', d: 'Abiertas las inscripciones: frontenis infantil del 17 al 23 de agosto y mayores de 16 años del 24 al 30.' },
  { id: 'combinada', fecha: '2026-08-10', cat: 'Eventos', img: 'img/Txoko_asador.jpg', cartel: 1, t: 'Combinada gastronómica verano 2026', d: 'La combinada gastronómica del verano: concursos de paellas, sukalki y marmitako.' },
  { id: 'chiquiteca-8-12', fecha: '2026-08-06', cat: 'Infantil', img: 'img/historiaclub_08_fiesta_infantiil.jpg', cartel: 1, t: 'Chiquiteca de 8 a 12 años', d: 'Chiquiteca en el Kai Eder para niños y niñas de 8 a 12 años.' },
  { id: 'chiquiteca-boite', fecha: '2026-08-06', cat: 'Infantil', img: 'img/espaciosocial_20140605_101229.jpg', cartel: 1, t: 'Chiquiteca en la Boîte a partir de 13 años', d: 'Chiquiteca en la Boîte para jóvenes a partir de los 13 años.' },
  { id: 'marmitako', fecha: '2026-08-03', cat: 'Eventos', img: 'img/Terraza-toldo.jpg', cartel: 1, t: 'Combinada gastronómica «Marmitako» 2026', d: 'Sábado 8 de agosto: concurso de marmitako, puntuable para la combinada.' },
  { id: 'concierto-8-ago', fecha: '2026-08-03', cat: 'Eventos', img: 'img/serviciosclub_restaurante_Petit_Comite.png', cartel: 1, t: 'Concierto 8 de agosto', d: 'Concierto en la terraza del Club el sábado 8 de agosto.' },
  { id: 'pintura', fecha: '2026-08-03', cat: 'Infantil', img: 'img/Guarderia_2.jpg', cartel: 1, t: 'Concurso de pintura', d: 'Concurso de pintura del verano 2026.' },
  { id: 'menu-19-mayo', fecha: '2026-05-19', cat: 'Restaurante', img: 'img/Comedor.jpg', cartel: 1, t: 'Menú semanal del 19 al 22 de mayo 2026', d: 'Menú de la semana de reapertura del comedor. Teléfono de reservas: 94 439 94 75.' },
  { id: 'menu-infantil', fecha: '2026-05-19', cat: 'Restaurante', img: 'img/Barra.jpg', cartel: 1, t: 'Menú infantil', d: 'Menú infantil del restaurante del Club.' },
  { id: 'junio-lunes', fecha: '2026-05-16', cat: 'Aviso', cartel: 1, t: 'Junio: lunes servicios mínimos', d: 'Durante el mes de junio, los lunes el Club funciona con servicios mínimos.' },
  { id: 'apertura-piscinas', fecha: '2026-05-15', cat: 'Piscinas', img: 'img/piscina1.jpg', t: 'Apertura de piscinas', d: 'A partir del sábado 30 de mayo se abrirán las piscinas del Club desde las 10:00 hasta las 21:00 horas.' },
  { id: 'hosteleria', fecha: '2026-05-06', cat: 'Restaurante', img: 'img/Cafeteria_1.jpg', t: 'Apertura de la hostelería del Club', d: 'Estimadas socias y socios:\nTras una larga temporada con la hostelería del Club cerrada, que hemos aprovechado para realizar importantes obras ya previstas (mansarda de la fachada, ventanas del comedor, toldos, pintura, etc.), nos complace informaros de que se ha firmado contrato con un nuevo concesionario, compuesto por profesionales con experiencia e ilusión en su nuevo proyecto.\nA partir del miércoles 13 de mayo se reabre la cafetería; con ese motivo celebraremos su inauguración entre las 19:00 y las 21:00 horas y, por supuesto, estáis todos invitados.\nPara utilizar el comedor debemos esperar una semana más, hasta el martes 19 de mayo. Teléfono para reservas: 944 399 475.\nAgradecemos vuestra comprensión durante el tiempo que el servicio de hostelería ha permanecido cerrado, y confiamos en que esta nueva etapa sea de vuestro agrado.\nUn cordial saludo,\nLa Junta Directiva' },
  { id: 'semana-santa', fecha: '2026-03-26', cat: 'Aviso', t: 'Semana Santa', d: 'El lunes 6 de abril el Club permanecerá abierto por ser festivo y se cerrará el lunes y martes 13 y 14 de abril.' },
  { id: 'asador', fecha: '2026-03-19', cat: 'Club', img: 'img/Txoko_asador.jpg', t: 'Apertura del asador', d: 'A partir del viernes 27 de marzo ya se pueden realizar reservas para el asador, mientras que el Txoko Zaharra se cerrará.' },
  { id: 'reyes', fecha: '2025-12-30', cat: 'Aviso', t: 'Fiesta de Reyes', d: 'El lunes 5 de enero el Club estará abierto y se cerrará el lunes y martes 12 y 13 de enero.' },
  { id: 'nota-dic-2025', fecha: '2025-12-23', cat: 'Club', t: 'Nota informativa diciembre 2025', d: 'En la zona de socios de la web del Club pueden consultar la nota informativa de diciembre 2025 con sus claves. Si no disponen de ellas, pueden contactar con la oficina del Club (94 677 08 76) o escribir a club@kaieder.net.\nAprovechamos la ocasión para desearles muchas felicidades y nuestros mejores deseos para el año próximo.\nAdministración' },
  { id: 'navidad-2025', fecha: '2025-12-18', cat: 'Aviso', t: 'Fiestas navideñas', d: 'Con motivo de las fiestas navideñas, los días 24 y 31 de diciembre el Club se cerrará a las 14:00 horas.\nLos días 25 de diciembre y 1 de enero el Club permanecerá cerrado.' }
];

/* ---------- Instalaciones (textos de Deportes, Espacio social y Servicios) ---------- */
const INSTALACIONES = {
  Deportes: { intro: 'El Club cuenta con las siguientes instalaciones deportivas:', grupos: [['', [
    { n: 'Frontón cubierto', s: 'Para jugar llueva o no', img: 'img/frontenis1.jpg' },
    { n: 'Frontón descubierto', s: 'Paleta, pelota y frontenis', img: 'img/deportes_frontenis_frontenis2.jpg' },
    { n: 'Dos pistas de tenis', s: 'Escuela de tenis y torneo social', img: 'img/tenis2.jpg', big: 1 },
    { n: 'Pista de pádel', s: 'Con cristal, junto a las piscinas', img: 'img/07-padel-27042023.jpg' },
    { n: 'Dos piscinas descubiertas', s: 'Adultos e infantil · temporada de verano', img: 'img/piscina2.jpg', big: 1 },
    { n: 'Pista polideportiva', s: 'Futbito, baloncesto y patines', img: 'img/deportes_pista_10_pista.jpg' },
    { n: 'Gimnasio de musculación', s: 'Todo el año', ic: 'gym' },
    { n: 'Tatami para artes marciales', s: 'También danza y pilates', ic: 'dance' },
    { n: 'Sauna', s: 'De 11:00 a 21:00', ic: 'sauna' },
    { n: 'Vestuarios masculinos y femeninos', s: 'Con duchas', ic: 'locker' },
    { n: 'Vestuarios para personas con movilidad reducida', s: 'Accesibles', ic: 'access' }
  ]]] },
  'Espacio social': { intro: 'Además de las instalaciones deportivas, el espacio social del Club cuenta con los siguientes equipamientos:', grupos: [
    ['Sociales', [
      { n: 'Restaurante', s: 'Abierto a todo el público', img: 'img/Comedor.jpg', big: 1 },
      { n: 'Cafetería', s: 'Barra, terrazas y salones', img: 'img/Cafeteria_1.jpg' },
      { n: 'Terraza principal', s: 'Sobre la ría', img: 'img/Terraza-ria.jpg' },
      { n: 'Terraza de juegos de mesa', s: 'Mus, cartas y tertulia', img: 'img/espaciosocial_TOLDO.jpg' },
      { n: 'Sala de juegos', s: 'Mesas de juego', img: 'img/espaciosocial_20140604_144840.jpg' },
      { n: 'Salón de TV', s: 'Sofás y deporte en directo', img: 'img/serviciosclub_cafeteria_Sofa.jpg' },
      { n: 'Bar de verano', s: 'Junto a las piscinas', img: 'img/deportes_pista_12_vgen.jpg' },
      { n: 'Dos txokos', s: 'Txoko Zaharra y Txoko Berri', img: 'img/serviciosclub_txokos_Txoko_bielo.jpg' },
      { n: 'Un asador', s: 'Utilizable en época veraniega', img: 'img/Txoko_asador.jpg' }]],
    ['Culturales', [{ n: 'Biblioteca', s: 'De 11:00 a 21:00', ic: 'book' }]],
    ['Recreativos', [
      { n: 'Zona de recreo infantil', s: 'Niños de 0 a 7 años, en verano', img: 'img/Guarderia_1.jpg' },
      { n: 'Sala para jóvenes', s: 'De 12 a 15 años', ic: 'teen' },
      { n: 'Kutxi', s: 'Pimpón y juegos', ic: 'pingpong' },
      { n: 'Discoteca · la Boîte', s: 'Desde las 17:00', ic: 'music' }]],
    ['Otros servicios', [
      { n: 'Oficinas de Administración', s: 'Inscripciones y gestiones', ic: 'office' },
      { n: 'Conserjería', s: 'En el edificio social', ic: 'key' },
      { n: 'Vestuarios y duchas', s: 'Zona deportiva', ic: 'locker' },
      { n: 'Zona de taquillas y hamacas', s: 'En las piscinas', ic: 'sun' },
      { n: 'Sala botiquín', s: 'Primeros auxilios', ic: 'plus' }]]
  ] },
  Servicios: { intro: 'Los principales servicios que presta el Club a sus asociados, complemento indispensable de las actividades deportivas:', grupos: [['', [
    { n: 'Restaurante', s: 'Servicio diario de menú y carta. Por la noche, carta y menús especiales. El acceso es libre para el público en general, sin necesidad de invitaciones, durante todo el año.', img: 'img/Comedor.jpg', big: 1, link: '#/restaurante' },
    { n: 'Cafetería', s: 'Destacan sus terrazas, la principal y la dedicada a los juegos de mesa. Amplia barra con banderillas, bocadillos, platos combinados, aperitivos…', img: 'img/Barra.jpg', big: 1 },
    { n: 'Sala infantil', s: 'Abierta en la temporada de verano, atendida por personal cualificado, para niños de hasta 7 años.', img: 'img/serviciosclub_guarderia_Guarderia_3.jpg' },
    { n: 'Txokos', s: 'Utilizables bajo previa reserva.', img: 'img/Txoko_asador.jpg' },
    { n: 'Zona WiFi', s: 'En la cafetería, salones, terrazas, biblioteca y piscinas.', ic: 'wifi' }
  ]]] }
};
/* Galería: "Nuestras instalaciones en imágenes" de la web actual */
const GALERIA = ['01_club', 'Terraza-ria', '06_terraza', 'piscina2', 'piscina3', 'piscina1', '07-padel-27042023', 'pistas-tenis', 'tenis1', 'tenis2', 'deportes_tenis_tenis5', 'frontenis1', 'deportes_frontenis_frontenis2', 'deportes_pista_10_pista', 'horizontal-image-4', 'deportes_pista_12_vgen', 'deportes_pista_11_guarde', 'Guarderia_1', 'Guarderia_2', 'serviciosclub_guarderia_Guarderia_3', 'Comedor', 'Cafeteria_1', 'serviciosclub_cafeteria_Cafeteria_2', 'Barra', 'serviciosclub_cafeteria_Mimbre', 'serviciosclub_cafeteria_Sofa', 'espaciosocial_20140604_144556', 'espaciosocial_20140604_144840', 'espaciosocial_20140605_101657', 'espaciosocial_TOLDO', 'Terraza-toldo', 'Txoko_asador', 'serviciosclub_txokos_Txoko_bielo', 'espaciosocial_03_club', 'espaciosocial_04_club', 'espaciosocial_05_club', 'horizontal-image-kaieder', '02_club', 'deportes_pista_1-kiniela-palita', 'deportes_pista_final-paleta', 'deportes_pista_txapeldunes-paleta', 'serviciosclub_cafeteria_Mus', 'deportes_pista_pasarela', 'deportes_pista_piscina-33-a-'].map(n => 'img/' + n + '.jpg');

/* ---------- Horarios (PDF oficial) ----------
   Estructurados por día para dibujarlos. Horas decimales; 26 = 02:00; 'C' = hasta el cierre.
   dias: 0 dom … 6 sáb. Cada entrada: [días, [[desde, hasta], ...]] */
const HORARIO_VIS = [
  { n: 'Edificio social', s: 'Conserjería', c: '#0C3A6D',
    inv: [[[2, 3, 4, 0], [[10, 22]]], [[5], [[10, 24]]], [[6], [[10, 26]]]],
    ver: [[[1, 2, 3, 4, 0], [[10, 25]]], [[5, 6], [[10, 26]]]] },
  { n: 'Administración', s: 'Oficinas', c: '#5B6B80',
    inv: [[[2, 3, 4, 5], [[10, 13.5], [15.5, 18.5]]], [[6], [[10, 13.5], [15.5, 18]]]],
    ver: [[[1, 2, 3, 4, 5], [[10, 13.5], [15.5, 18.5]]], [[6], [[10, 13]]]] },
  { n: 'Restaurante', s: 'Comidas y cenas', c: '#F05A28',
    inv: [[[2, 3, 4, 5], [[13.5, 16], [21, 23]]], [[6, 0], [[14, 16], [21, 23]]]],
    ver: [[[1, 2, 3, 4, 5], [[13.5, 16], [21, 23]]], [[6, 0], [[14, 16], [21, 23]]]] },
  { n: 'Cafetería', s: 'Barra y terrazas', c: '#C2461C',
    inv: [[[2, 3, 4], [[12, 20]]], [[5, 6], [[12, 24]]], [[0], [[12, 21]]]],
    ver: [[[1, 2, 3, 4, 0], [[12, 24]]], [[5, 6], [[12, 25]]]] },
  { n: 'Bar de verano', s: 'Piscinas', c: '#E8A33D',
    inv: [], ver: [[[1, 2, 3, 4, 0], [[10, 22]]], [[5, 6], [[10, 24]]]] },
  { n: 'Piscinas', s: 'Adultos e infantil', c: '#2B8FD6',
    inv: [], ver: [[[0, 1, 2, 3, 4, 5, 6], [[10, 21]]]] },
  { n: 'Guardería', s: 'Hasta 7 años', c: '#E26FA0',
    inv: [], ver: [[[0, 1, 2, 3, 4, 5, 6], [[10.5, 21.5]]]] },
  { n: 'Frontones, pádel y tenis', s: 'Pistas', c: '#1F7A48',
    inv: [[[0, 2, 3, 4, 5, 6], [[9, 21]]]], ver: [[[0, 1, 2, 3, 4, 5, 6], [[9, 'C']]]] },
  { n: 'Gimnasio', s: 'Musculación', c: '#3A7D7A',
    inv: [[[0, 2, 3, 4, 5, 6], [[9, 22]]]], ver: [[[0, 1, 2, 3, 4, 5, 6], [[9, 23]]]] },
  { n: 'Vestuarios', s: 'E instalaciones', c: '#7D8CA3',
    inv: [[[0, 2, 3, 4, 5, 6], [[9, 22]]]], ver: [[[0, 1, 2, 3, 4, 5, 6], [[9, 23]]]] },
  { n: 'Biblioteca y sauna', s: '', c: '#7A3FB0',
    inv: [[[0, 2, 3, 4, 5, 6], [[11, 21]]]], ver: [[[0, 1, 2, 3, 4, 5, 6], [[11, 21]]]] },
  { n: 'Kutxi', s: 'Pimpón', c: '#9A6A00',
    inv: [[[0, 2, 3, 4, 5, 6], [[11, 'C']]]], ver: [[[0, 1, 2, 3, 4, 5, 6], [[11, 'C']]]] },
  { n: 'Boîte', s: 'Discoteca', c: '#4B2A86',
    inv: [[[0, 2, 3, 4, 5, 6], [[17, 'C']]]], ver: [[[0, 1, 2, 3, 4, 5, 6], [[17, 'C']]]] },
  { n: 'Txokos y asador', s: 'Dos turnos', c: '#8a5a00',
    inv: [[[0, 2, 3, 4, 5, 6], [[10.5, 17], [19, 'C']]]], ver: [[[0, 1, 2, 3, 4, 5, 6], [[10.5, 17], [19, 'C']]]] }
];
/* Texto íntegro del PDF de horarios */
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

/* ---------- Cursillos (PDF oficiales) ----------
   dias: L M X J V S D · fr: mañana / tarde · ed: edad corta */
const CURSILLOS = {
  'Verano 2026': [
    { n: 'Natación niños', tipo: 'Agua', edad: 'Niños', ed: 'Desde 4 años', dias: 'LMXJV', fr: 'Mañana y tarde', h: 'Media hora de lunes a viernes', det: ['Piscina infantil · iniciación y perfeccionamiento I: 10:30 a 13:00 (cada media hora)', 'Piscina de adultos · perfeccionamiento II: 10:30, 11:00 y 17:30', 'Entrenamiento: 18:00 a 19:00'], p: '70 €', pu: 'todo el verano', p2: '50 € al mes · entrenamiento 80 € el verano' },
    { n: 'Waterpolo', tipo: 'Agua', edad: 'Niños', ed: 'Niños', dias: 'LMXJV', fr: 'Mañana', h: '10:00 a 10:30', p: '70 €', pu: 'todo el verano', p2: '50 € al mes' },
    { n: 'Natación adultos', tipo: 'Agua', edad: 'Adultos', ed: 'Adultos', dias: 'LMXJ', fr: 'Tarde', h: 'Iniciación lunes y miércoles · perfeccionamiento martes y jueves', det: ['19:00 a 19:45 o 19:45 a 20:30'], p: '70 €', pu: 'todo el verano', p2: '50 € al mes' },
    { n: 'Aquagym', tipo: 'Agua', edad: 'Adultos', ed: 'Adultos', dias: 'LMXJ', fr: 'Mañana', h: 'Piscina infantil · Lunes y miércoles o martes y jueves · 12:30 a 13:30', p: '60 €', pu: 'al mes' },
    { n: 'Tenis niños', tipo: 'Raqueta', edad: 'Niños', ed: 'Desde 5 años', dias: 'LMXJ', fr: 'Mañana', h: 'Grupos por nivel y edad', det: ['Perfeccionamiento I (7–10 años): lunes y miércoles 10:00 a 13:00', 'Perfeccionamiento II (11+): martes y jueves 10:00 a 13:00', 'Iniciación (5–7 años), frontón descubierto: 12:00 y 13:00'], p: '60 €', pu: 'al mes' },
    { n: 'Tenis adultos', tipo: 'Raqueta', edad: 'Adultos', ed: 'Adultos', dias: 'LMXJ', fr: 'Tarde', h: 'Perfeccionamiento I y II', det: ['P. I: lunes y miércoles 17:00 · Martes y jueves 17:00 y 18:00', 'P. II: lunes y miércoles 18:00 y 19:00 · Martes y jueves 19:00'], p: '60 €', pu: 'al mes' },
    { n: 'Pelota', tipo: 'Pelota', edad: 'Niños', ed: 'Desde 4 años', dias: 'XV', fr: 'Mañana', h: 'Tres grupos por edad', det: ['4–6 años: miércoles y viernes 13:00', '7–9 años: miércoles y viernes 12:00', '10 años o más: viernes 10:00 a 12:00'], p: '60 €', pu: 'al mes' },
    { n: 'Futbito', tipo: 'Equipo', edad: 'Niños', ed: '5 a 11 años', dias: 'LXV', fr: 'Mañana', h: 'Lunes, miércoles y viernes', det: ['8–11 años: 10:15 a 11:00', '5–7 años: 11:00 o 11:45'], p: '70 €', pu: 'todo el verano', p2: '50 € al mes' },
    { n: 'Baloncesto', tipo: 'Equipo', edad: 'Niños', ed: '5 a 11 años', dias: 'MJ', fr: 'Mañana', h: 'Martes y jueves', det: ['8–11 años: 10:00 a 11:00', '5–7 años: 11:00 a 12:00'], p: '70 €', pu: 'todo el verano', p2: '50 € al mes' },
    { n: 'Patines en línea', tipo: 'Equipo', edad: 'Niños', ed: 'Desde 5 años', dias: 'LMXJV', fr: 'Tarde', h: 'Del 6 al 17 de julio · 17:00 a 18:00 · frontón cubierto', p: '60 €', pu: 'el cursillo' },
    { n: 'Danzas modernas', tipo: 'Baile', edad: 'Niños', ed: 'Desde 5 años', dias: 'LX', fr: 'Mañana', h: 'Lunes y miércoles', det: ['5–8 años: 11:00 o 13:00', '9 años o más: 12:00'], p: '60 €', pu: 'todo el verano', p2: '50 € al mes' },
    { n: 'Gimnasia rítmica', tipo: 'Baile', edad: 'Niños', ed: 'Niñas y niños', dias: 'MJ', fr: 'Mañana', h: '12:00 y 13:00', p: '60 €', pu: 'todo el verano', p2: '50 € al mes' },
    { n: 'Bailes en pareja', tipo: 'Baile', edad: 'Adultos', ed: 'Adultos', dias: 'V', fr: 'Mañana', h: 'Salsa, bachata y kizomba · 11:00 a 13:00', p: '60 €', pu: 'al mes' },
    { n: 'Zumba', tipo: 'Baile', edad: 'Adultos', ed: 'Desde 16 años', dias: 'MJ', fr: 'Tarde', h: '18:00', p: '60 €', pu: 'al mes' },
    { n: 'Pilates', tipo: 'Bienestar', edad: 'Adultos', ed: 'Adultos', dias: 'LMXJ', fr: 'Mañana y tarde', h: 'Sesiones de 50 minutos', det: ['Lunes y miércoles 10:00 · Martes y jueves 11:00', 'Lunes y miércoles 18:30 y 19:30'], p: '60 €', pu: 'al mes' },
    { n: 'Hipopresivos + pilates', tipo: 'Bienestar', edad: 'Adultos', ed: 'Adultos', dias: 'MJ', fr: 'Mañana', h: '10:00 a 11:00', p: '60 €', pu: 'al mes' },
    { n: 'GAP', tipo: 'Bienestar', edad: 'Adultos', ed: 'Adultos', dias: 'MJ', fr: 'Tarde', h: 'Glúteos, abdominales y piernas · 19:00 y 20:00', p: '60 €', pu: 'al mes' },
    { n: 'Yoga', tipo: 'Bienestar', edad: 'Adultos', ed: 'Adultos', dias: 'MJ', fr: 'Mañana', h: '9:00 a 10:00', p: '60 €', pu: 'al mes' }
  ],
  'Invierno 2026–27': [
    { n: 'Ballet', tipo: 'Baile', edad: 'Niños', ed: '4 a 6 años', dias: 'M', fr: 'Tarde', h: '17:30 a 18:30', p: '30 €', pu: 'al mes · socio' },
    { n: 'Ballet', tipo: 'Baile', edad: 'Niños', ed: '7 a 11 años', dias: 'J', fr: 'Tarde', h: '17:30 a 18:30', p: '30 €', pu: 'al mes · socio' },
    { n: 'Danza urbana', tipo: 'Baile', edad: 'Niños', ed: 'Desde 11 años', dias: 'MJ', fr: 'Tarde', h: '18:30 y 19:30', p: '35 €', pu: 'al mes · socio' },
    { n: 'Gimnasia de mantenimiento', tipo: 'Bienestar', edad: 'Adultos', ed: 'Adultos', dias: 'MJ', fr: 'Mañana y tarde', h: '11:00 a 12:00 y 19:30 a 20:30', p: '35 €', pu: 'al mes' },
    { n: 'Tenis por trimestres', tipo: 'Raqueta', edad: 'Todos', ed: 'Niños y adultos', dias: 'SD', fr: 'Mañana', h: 'Fines de semana 9:00 a 14:00 · grupos reducidos', det: ['Octubre–diciembre · enero–marzo · abril–junio', '1 h/semana 41 € · 1,5 h 61 € · 2 h 81 € · 3 h 119 € al mes'], p: 'desde 41 €', pu: 'al mes' }
  ]
};
const NOTA_CURSILLOS = 'Inscripciones de invierno: socios desde el 17 de septiembre de 2026 y no socios desde el 25. Más información en Administración. El programa puede sufrir variaciones.';
/* Procedimiento de la solicitud de verano (PDF) */
const SOLICITUD = ['Únicamente por correo electrónico a club@kaieder.net, a partir de las 10:00 del 10 de junio.', 'Cada socio solo puede inscribir a familiares directos.', 'Los correos enviados antes de esa hora se consideran nulos. Las plazas se adjudican por estricto orden de llegada.', 'Si la actividad está completa, el club te llama para buscar otra alternativa.', 'Indica: nombre y teléfono del solicitante y, por cursillista, apellidos y nombre, edad, actividad, horario y si es julio, agosto o todo el verano.'];

/* ---------- Calendario 2026 (PDF completo) ----------
   [día(s), texto, tipo, extra]  · '' = sin fecha fijada en el PDF */
const CALENDARIO = {
  Junio: [['27', 'Asamblea General Ordinaria', 'Club'], ['27', 'Cóctel de bienvenida al verano 2026', 'Fiesta']],
  Julio: [['2', 'Chocolatada infantil', 'Infantil', '19:00'], ['4', 'Concurso de paellas · puntuable combinada', 'Concurso', 'Concierto: Rock You · 20:30'], ['6–24', 'Campeonato social de paleta de cuero · parejas', 'Campeonato'], ['9–30', 'Campeonato de paleta goma · parejas', 'Campeonato'], ['10', 'Actuación en el bar de verano: «Senda Norte»', 'Música', 'Txema Larrea'], ['13–30', 'Campeonato social de tenis', 'Campeonato'], ['18', 'Concurso de sukalki · puntuable combinada', 'Concurso', 'Concierto: Kanaiak · 20:30']],
  Agosto: [['1', 'Sardinada y txistorrada', 'Fiesta', 'Concierto: Petit Comité'], ['1–16', 'Campeonato social de futbito', 'Campeonato', 'Fechas por confirmar'], ['1–16', 'Concurso de fotografía', 'Concurso'], ['5–6', 'Fiesta infantil', 'Infantil'], ['', 'Clinic de pádel', 'Campeonato'], ['8', 'Concurso de marmitako · puntuable combinada', 'Concurso', 'Concierto por anunciar'], ['', 'Campeonato social de pádel', 'Campeonato'], ['', 'Exhibición de pádel', 'Campeonato'], ['', 'Campeonato social de baloncesto', 'Campeonato'], ['17–23', 'Campeonato social de frontenis infantil', 'Campeonato'], ['20', 'Cena de disfraces de 12 a 15 años', 'Infantil'], ['24–30', 'Campeonato social de frontenis · mayores de 16 años', 'Campeonato'], ['26', 'Festival de danza moderna', 'Música'], ['27', 'Comida homenaje a los socios fundadores · 50 años', 'Club'], ['29', 'Campeonato social de natación', 'Campeonato'], ['31', 'Día del deporte infantil y juvenil · entrega de detalle deportivo', 'Infantil', 'Reparto de trofeos · 11:30']],
  Septiembre: [['12', 'Cóctel de despedida del verano', 'Fiesta', 'Concierto: Los Barriles']]
};
const MESNUM = { Junio: 6, Julio: 7, Agosto: 8, Septiembre: 9 };

/* ---------- El club: historia (kaieder.com/Club/HistoriaDelClub) ---------- */
const HISTORIA = {
  hitos: [
    { a: '1961', t: 'Nace la idea', d: 'Se constituye la Inmobiliaria del Puerto de Plencia, S.A., con un capital de 12 millones de pesetas en 480 acciones de 25.000 pesetas. Las suscriben 275 personas que querían una entidad deportiva y social donde convivir.', img: 'img/historiaclub_01_primer_club.jpg' },
    { a: '1962', t: 'Primer consejo', d: 'El 21 de diciembre de 1962 se reúne el primer consejo de administración, presidido por D. José Mª Larrea Urrutia.', img: 'img/historiaclub_02_txurrua.jpg' },
    { a: '1963', t: 'Inauguración', d: 'En agosto de 1963 se inaugura oficialmente el Club Kai Eder: un lugar de esparcimiento, recreo y descanso, y para fomentar la práctica de toda clase de deportes.', img: 'img/historiaclub_03_apertura.jpg' },
    { a: 'Años 60', t: 'La piscina y el solárium', d: 'La piscina frente a la ría, el solárium y las travesías a nado se convierten en el corazón del verano en Plentzia.', img: 'img/historiaclub_05_piscina.jpg' },
    { a: '2013', t: '50 aniversario', d: 'Medio siglo de club, celebrado con los socios de varias generaciones.', img: 'img/historiaclub_50-ANIVERSARIO-CLUB.jpg' },
    { a: '2026', t: '63 años', d: 'Comida homenaje de la fundación del Club el 27 de agosto. Nueva etapa de la hostelería, con restaurante abierto a todo el público.', img: 'img/historiaclub_11_club_aire.jpg' }
  ],
  consejo: ['Presidente: D. José Mª Larrea Urrutia', 'Vicepresidente: D. Martín de Aramburu Salazar', 'Secretario: D. Antonio de Madariaga Zobaran', 'Tesorero: D. Marino Vicinay Burgoa', 'Vocales: D. Manuel Ramírez Escudero Ruiz, D. Félix de Pinedo Ruiz de Gopegui, D. Luis de Basterreche Suárez, D. Francisco de Arana Ormaechea, D. Luis de León Vigiola, D. John de Viar Bilbao y D. José Luis Arce Bartolomé'],
  junta: ['Presidente: D. Martín de Aramburu Salazar (desde 05/09/1963 hasta 27/06/1968)', 'Secretario: D. Antonio de Madariaga Zobaran', 'Tesorero: D. Marino Vicinay Burgoa', 'Vocales: D. José Luis Arce Bartolomé, D. Lorenzo Sarmiento Hueso, D. Félix Pinedo Ruiz de Gopegui, D. José Luis León Vigiola, D. Manuel Ramírez Ruiz, D. Juan Viar Bilbao, D. Luis de Basterreche Suárez, D. Francisco de Arana Ormaechea y D. Enrique Mota Jaureguizar'],
  presidentes: [['1963 – 1968', 'D. Martín de Aramburu Salazar', '05/09/1963 – 27/06/1968'], ['1968 – 1972', 'D. Enrique Mota Jaureguizar', 'Desde 1968'], ['1972 – 1975', 'D. José Luis Larrabeiti Galindo', '30/06/1972 – 03/07/1975'], ['1975 – 2004', 'D. Horacio Fdez. Basterreche', '03/07/1975 – 13/11/2004'], ['2004 – 2005', 'D. Pablo García-Cardenal', '13/11/2004 – 25/06/2005'], ['2005 – 2011', 'D. Horacio Martínez Guillerna', '08/07/2005 – 18/06/2011'], ['2011 –', 'D. Antxon Unibaso Artaza', 'Desde el 18/06/2011']],
  texto: 'En el año 1961 se constituyó la Inmobiliaria del Puerto de Plencia, S.A., con un capital social de 12 millones de pesetas y que estaba representado por 480 acciones de 25.000 pesetas de valor nominal cada una. Dichas acciones fueron suscritas por 275 personas que, dando muestra de su interés por el desarrollo deportivo y social, quisieron integrarse en una entidad que pudiese colmar estas aspiraciones a través de una convivencia basada en la práctica deportiva, haciendo posible la inauguración oficial del Club Kai Eder en el mes de agosto de 1963. El Club Kai Eder nace entonces con el objetivo de facilitar a sus asociados lugar y medio de esparcimiento, recreo y descanso, para mejorar las relaciones de convivencia y atender al mismo tiempo a la educación física, mediante la práctica de toda clase de deportes. Cuando aún el Club no existía como tal, el consejo de administración de la Inmobiliaria, según acta n.º 1 de fecha 21 de diciembre de 1962, estaba formado por los miembros que se indican abajo.',
  fotos: [['img/recuerdos_Desde_Txurrua.jpg', 'El Club Kai Eder en 1963'], ['img/recuerdos_Primer_Club.jpg', 'El primer club'], ['img/historiaclub_02_txurrua.jpg', 'Desde Txurrua'], ['img/historiaclub_01_primer_club.jpg', 'El primer club'], ['img/historiaclub_03_apertura.jpg', 'La inauguración'], ['img/historiaclub_03a_piscina.jpg', 'La primera piscina'], ['img/historiaclub_04_ancla.jpg', 'El ancla'], ['img/historiaclub_04a_perspectiva.jpg', 'Perspectiva'], ['img/historiaclub_05_piscina.jpg', 'La piscina'], ['img/historiaclub_06_solarium.jpg', 'El solárium'], ['img/historiaclub_07_travesa_nado.jpg', 'Travesía a nado'], ['img/historiaclub_08_fiesta_infantiil.jpg', 'Fiesta infantil'], ['img/historiaclub_09_fiesta_infantiil.jpg', 'Fiesta infantil'], ['img/historiaclub_1_pelotari.jpg', 'Pelotari'], ['img/historiaclub_10_revista_club.jpg', 'La revista del club'], ['img/09a_piscina_nevada.jpg', 'La piscina nevada'], ['img/historiaclub_11_club_aire.jpg', 'El club desde el aire'], ['img/historiaclub_50-ANIVERSARIO-CLUB.jpg', '50 aniversario']]
};

/* ---------- Restaurante (menú y carta de ejemplo) ---------- */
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

/* ---------- Cuotas (de ejemplo) ---------- */
const CUOTAS = [
  { n: 'Individual', a: '45 €', per: 'al mes · entrada 600 €', l: ['Piscinas, pistas y frontones', 'Gimnasio, sauna y Kutxi', 'Torneos y campeonatos sociales', 'App del club para reservar'] },
  { n: 'Familiar', a: '85 €', per: 'al mes · entrada 900 €', hl: 1, l: ['Pareja e hijos menores de 18', 'Todo lo de la cuota individual', 'Precio de socio en cursillos', 'Guardería y sala infantil en verano', 'Cada adulto con su propia app'] },
  { n: 'Joven 18–25', a: '25 €', per: 'al mes · sin entrada', l: ['Todas las instalaciones', 'Torneos sociales', 'App del club', 'Pasa a individual a los 26'] }
];

/* ---------- lo que está por venir ----------
   [día, último día, título, frase, tipo, noticia relacionada]
   La web quita sola lo que ya ha pasado. Para añadir algo, una línea más.
   Si solo se sabe el mes, el día se escribe 'AAAA-MM'. */
const PROXIMAS = [
  ['2026-12-24', '2026-12-24', 'Nochebuena: el club cierra a las 14:00', 'Horario especial de Navidad.', 'Aviso', 'navidad-2026'],
  ['2026-12-25', '2026-12-25', 'Navidad: club cerrado', 'La hostelería sí abre.', 'Aviso', 'navidad-2026'],
  ['2026-12-31', '2026-12-31', 'Nochevieja: el club cierra a las 14:00', 'Horario especial de Navidad.', 'Aviso', 'navidad-2026'],
  ['2027-01-01', '2027-01-01', 'Año Nuevo: club cerrado', 'Cerrado en su totalidad, también la hostelería.', 'Aviso', 'navidad-2026'],
  ['2027-01', '2027-01-31', 'Empieza el trimestre de tenis de enero a marzo', 'Niños y adultos, los fines de semana de 9:00 a 14:00. Inscripción en Administración.', 'Cursillos', 'tenis-invierno']
];
