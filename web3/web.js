/* =========================================================
   Web del Club Kai Eder · tercera propuesta
   Contenidos en datos.js, estilos en web.css
   ========================================================= */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = $('#root');
const QUIETO = matchMedia('(prefers-reduced-motion: reduce)').matches;
let LANG = localStorage.getItem('kaieder_web_lang') || 'es';
const L = (es, eu) => LANG === 'eu' ? eu : es;

/* ---------- fechas ---------- */
const MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const DIA = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const NOW = new Date(), HOY = new Date(); HOY.setHours(0, 0, 0, 0);
const addD = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const isoD = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const ABRE = ['2026-12-07'], CIERRA = ['2026-12-14', '2026-12-15', '2027-01-01'], CORTA = ['2026-12-24', '2026-12-31'], HOSTEL = ['2026-12-25']; /* días especiales anunciados en Noticias */
const esVerano = d => { const m = d.getMonth() + 1, dd = d.getDate(); return (m === 6 && dd >= 20) || m === 7 || m === 8 || (m === 9 && dd <= 15); };
const cerrado = d => CIERRA.includes(isoD(d)) || CORTA.includes(isoD(d)) || (!esVerano(d) && d.getDay() === 1 && !ABRE.includes(isoD(d)));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const plano = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const tel = t => 'tel:+34' + t.replace(/\s/g, '');
const FL = { i: '<path d="M15 5l-7 7 7 7"/>', d: '<path d="M9 5l7 7-7 7"/>', b: '<path d="M6 9l6 6 6-6"/>' };
const fl = k => '<svg viewBox="0 0 24 24" width="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + FL[k] + '</svg>';

/* ---------- estado ---------- */
const st = {
  ctemp: esVerano(HOY) ? 'Verano 2026' : 'Invierno 2026–27', cedad: 'Todos', cun: null, cfoto: null,
  hs: esVerano(HOY) ? 'ver' : 'inv', hd: HOY.getDay(), mes: 1, ncat: 'Todas', nq: '', nmax: 10, rec: 0, tg: 0, ti: 2, cuota: 'Familiar', ok: {},
  res: { day: cerrado(HOY) ? 1 : 0, hora: null, pax: 2, zona: 'Comedor' }
};
{ const k = Object.keys(CALENDARIO).indexOf(cap(MES[HOY.getMonth()])); if (k >= 0) st.mes = k; }

/* ---------- cabecera y pie ---------- */
const MENU = () => [
  [L('Instalaciones', 'Instalazioak'), '#/instalaciones', ['instalaciones', 'todas', 'espacios', 'horarios'], [['#/todas', L('Ver todas', 'Ikusi denak')], ['#/instalaciones', L('Deporte', 'Kirola')], ['#/espacios', L('Social', 'Soziala')], ['#/horarios', L('Horarios', 'Ordutegiak')]]],
  [L('Cursillos', 'Ikastaroak'), '#/cursillos', ['cursillos']],
  [L('Agenda', 'Agenda'), '#/calendario', ['calendario', 'noticias'], [['#/calendario', L('Calendario', 'Egutegia')], ['#/noticias', L('Noticias', 'Albisteak')]]],
  [L('El club', 'Kluba'), '#/club', ['club', 'contacto'], [['#/club', L('Historia y vida social', 'Historia eta bizitza soziala')], ['#/contacto', L('Contacto', 'Harremana')]]],
  [L('Restaurante', 'Jatetxea'), '#/restaurante', ['restaurante']]
];
const idioma = () => '<div class="idi">' + ['es', 'eu'].map(x => '<button data-lang="' + x + '" class="' + (LANG === x ? 'on' : '') + '">' + x.toUpperCase() + '</button>').join('') + '</div>';
const marca = '<a class="marca" href="#/inicio"><img src="img/logo.png" alt=""><span>Kai Eder</span></a>';
const cabecera = p => '<header class="cab" id="cab">' + marca + '<nav>' + MENU().map(([n, u, ps, sub]) => '<div class="' + (sub ? 'dsp' : '') + '"><a href="' + u + '" class="' + (ps.includes(p) ? 'on' : '') + '">' + n + '</a>' + (sub ? '<div class="sub">' + sub.map(([a, b]) => '<a href="' + a + '">' + b + '</a>').join('') + '</div>' : '') + '</div>').join('') + '</nav>'
  + '<div class="cab-d"><a href="' + CLUB.app + '" target="_blank" rel="noopener">' + L('Acceso socios', 'Bazkideak') + '</a><a class="hs" href="#/socio">' + L('Hazte socio', 'Egin bazkide') + BOLA + '</a>' + idioma() + '<button class="bm" data-menu aria-label="Abrir menú"><i></i><i></i></button></div></header>'
  + '<div class="mm" id="mm"><div class="mm-c">' + marca + '<button data-menu>Cerrar</button></div><nav>' + MENU().map(([n, u, , sub]) => '<a href="' + u + '">' + n + '</a>' + (sub ? '<p>' + sub.filter(([a]) => a !== u).map(([a, b]) => '<a href="' + a + '">' + b + '</a>').join('') + '</p>' : '')).join('') + '</nav><div class="mm-p"><a href="#/socio">' + L('Hazte socio', 'Egin bazkide') + '</a><a href="' + CLUB.app + '" target="_blank" rel="noopener">' + L('Acceso socios', 'Bazkideak') + '</a>' + idioma() + '</div></div>';
const pie = () => '<footer class="pie"><div class="w pie-g"><div><p>' + CLUB.dir + '<br>' + CLUB.cp + ' ' + CLUB.pueblo + ', ' + CLUB.prov + '</p><p><a href="' + tel(CLUB.tel1) + '">' + CLUB.tel1 + '</a><br><a href="mailto:' + CLUB.email + '">' + CLUB.email + '</a></p></div>'
  + '<div>' + [['#/instalaciones', 'Instalaciones'], ['#/todas', 'Todas las instalaciones'], ['#/horarios', 'Horarios'], ['#/cursillos', 'Cursillos'], ['#/calendario', 'Calendario'], ['#/noticias', 'Noticias']].map(([u, n]) => '<a href="' + u + '">' + n + '</a>').join('') + '</div>'
  + '<div>' + [['#/club', 'Historia'], ['#/restaurante', 'Restaurante'], ['#/contacto', 'Contacto'], ['#/socio', 'Hazte socio']].map(([u, n]) => '<a href="' + u + '">' + n + '</a>').join('') + '<a href="' + CLUB.app + '" target="_blank" rel="noopener">Acceso socios</a></div>'
  + '<div>' + [[PDF.calendario, 'Calendario 2026'], [PDF.horarios, 'Horarios del club'], [PDF.verano, 'Cursillos de verano'], [PDF.invierno, 'Cursillos de invierno']].map(([u, n]) => '<a href="' + u + '" target="_blank" rel="noopener">' + n + ' (PDF)</a>').join('') + '</div></div>'
  + '<div class="w pie-n" aria-hidden="true"><img src="img/logo.png" alt="">Kai Eder</div><p class="pie-l">Propuesta de web para el Club Kai Eder, 2026. Fotos de Plentzia: Zarateman (CC0) y Pmk58 (CC BY-SA 4.0), Wikimedia Commons. Fotos de cursillos: Unsplash. Vista aérea: PNOA © Instituto Geográfico Nacional.</p></footer>';

const P = {};

/* ---------- inicio: solo el vuelo ---------- */
const XY = [-2.9450, 43.40955];
const PNOA = { type: 'raster', tileSize: 256, maxzoom: 19, tiles: ['https://www.ign.es/wmts/pnoa-ma?service=WMTS&request=GetTile&version=1.0.0&Format=image/jpeg&layer=OI.OrthoimageCoverage&style=default&tilematrixset=GoogleMapsCompatible&TileMatrix={z}&TileRow={y}&TileCol={x}'] };
const CAPAS = [{ id: 'bg', type: 'background', paint: { 'background-color': '#1f5574' } }, { id: 'pnoa', type: 'raster', source: 'pnoa', paint: { 'raster-saturation': .12, 'raster-contrast': .1 } }];
let MAPA = null, MT = 0;
P.inicio = () => '<section class="ini" id="ini"><div id="mapa"></div><div class="ini-t"><h1>Frente a la ría,<br>desde 1963</h1><p><a class="bt" href="#/instalaciones">Conocer el club</a><a class="lk" href="#/restaurante/reservar">Reservar mesa</a></p></div></section>';
function vuelo() {
  const el = $('#mapa'), fija = () => $('#ini')?.classList.add('fija');
  if (!window.maplibregl || QUIETO) return fija();
  setTimeout(() => { if (!$('#ini')?.classList.contains('viva')) fija(); }, 7000);
  try {
    const m = MAPA = new maplibregl.Map({ container: el, interactive: false, attributionControl: false, fadeDuration: 0, center: XY, zoom: 14.4, style: { version: 8, sources: { pnoa: PNOA }, layers: CAPAS } });
    const pin = document.createElement('div'); pin.className = 'pin'; pin.innerHTML = '<img src="img/logo.png" alt="Club Kai Eder">';
    new maplibregl.Marker({ element: pin }).setLngLat([-2.9451, 43.4097]).addTo(m);
    m.on('load', () => { $('#ini')?.classList.add('viva'); MT = setTimeout(() => m.easeTo({ zoom: 17.9, duration: 26000, easing: x => -(Math.cos(Math.PI * x) - 1) / 2 }), 1200); });
  } catch (e) { fija(); }
}

/* ---------- instalaciones ---------- */
/* puntos en píxeles sobre la ortofoto centrada en el club (1200x800, zoom 18) */
const INS = [
  ['Piscina de adultos', 'piscina', 'Para nadar, abierta en verano', [[550, 395]]],
  ['Piscina infantil', 'infantil', 'Para los pequeños, abierta en verano', [[600, 605]]],
  ['Tenis', 'tenis', 'Dos pistas junto a la ría, con escuela y torneo social', [[363, 523], [457, 484]]],
  ['Pádel', 'padel', 'Pista de cristal, al lado de la piscina', [[318, 415]]],
  ['Polideportiva', 'poli', 'Futbito, baloncesto y patines', [[425, 632]]],
  ['Frontón cubierto', 'cubierto', 'Para jugar llueva o no', [[690, 355]]],
  ['Frontón descubierto', 'fronton', 'Paleta, pelota y frontenis al aire libre', [[650, 455]]],
  ['Gimnasio', 'gimnasio', 'Musculación, abierto todo el año', [[492, 572]], ['gimnasio', 'gimnasio2', 'gimnasio3']] /* el último dato, si está, son todas sus fotos */
];
const punto = ([px, py]) => { const W = 512 * Math.pow(2, 18), rad = Math.PI / 180, x = (XY[0] + 180) / 360 * W + (px - 600), y = (1 - Math.log(Math.tan(XY[1] * rad) + 1 / Math.cos(XY[1] * rad)) / Math.PI) / 2 * W + (py - 400);
  return [x / W * 360 - 180, Math.atan(Math.sinh(Math.PI * (1 - 2 * y / W))) / rad]; };
const ESTAR = [['Terraza', 'terraza', 'Con la ría delante'], ['Restaurante', 'comedor', 'Abierto a todo el público', '#/restaurante'], ['Cafetería', 'cafeteria', 'Barra, salones y terrazas'], ['Salón', 'salon', 'Sofás y deporte en directo'], ['Juegos de mesa', 'mesas', 'Mus, cartas y tertulia'], ['Txokos y asador', 'txoko', 'Para comer en cuadrilla, con reserva'], ['Zona infantil', 'guarde', 'Jardín y piscina pequeña, hasta 7 años']];
const LADO = window.NUEVA ? 'c' : (location.search.match(/[?&]mapa=([abc])/) || [])[1]; /* versiones de prueba: la foto en un lateral */
P.instalaciones = () => '<section class="ins' + (LADO === 'c' ? ' la lc' : LADO ? ' la la-' + LADO : '') + '" id="ins"><div id="mapa"></div><h1>Instalaciones</h1>'
  + '<div class="ins-f" id="ins-f"><div>' + INS.map(([n, f], i) => (LADO === 'c' ? '<div class="fo" data-in="' + i + '">' : '') + '<img src="img/o/' + f + '.jpg" alt="' + n + '">' + (LADO === 'c' ? '</div>' : '')).join('') + '</div><div class="ins-x"><h2></h2><p></p></div><button data-in="-1">Cerrar</button></div>' + (LADO === 'c' ? '<div class="lc-g">' + INS.map(([n], i) => '<button data-in="' + i + '" aria-label="' + n + '"></button>').join('') + '</div>' : '')
  + '<div class="ins-b">' + INS.map(([n], i) => '<button data-in="' + i + '"><i>' + (i + 1) + '</i>' + n + '</button>').join('') + '<a class="lk" href="#/todas">Ver todas las instalaciones</a></div></section>';
const TODAS = [[...INS.map(([n, f, d], i) => [n, f, d, '#/instalaciones/' + i, 'Ver en el mapa']), ['Zona de hamacas', 'hamacas', 'Para tomar el sol junto a la piscina']], ESTAR.map(([n, f, d, u]) => [n, f, d, u, 'Ver el restaurante'])];
const toTx = ([n, , d, u, t]) => '<h2>' + n + '</h2><p>' + d + '</p>' + (u ? '<a class="lk" href="' + u + '">' + t + '</a>' : '');
P.todas = () => { const l = TODAS[st.tg];
  return '<section class="to"><header class="to-h"><img src="img/o/tenis.jpg" alt=""><div><h1>Instalaciones</h1><p>Deporte y vida social frente a la ría</p></div></header>'
    + '<div class="to-o" id="to-o"><div class="to-i"><div class="temp">' + ['Deporte', 'Social'].map((n, i) => '<button data-tg="' + i + '" class="' + (i === st.tg ? 'on' : '') + '">' + n + '</button>').join('') + '</div><div id="to-t" aria-live="polite">' + toTx(l[st.ti]) + '</div><div class="to-f"><button data-tp="-1" aria-label="Anterior">' + fl('i') + '</button><button data-tp="1" aria-label="Siguiente">' + fl('d') + '</button><span id="to-n">' + (st.ti + 1) + ' de ' + l.length + '</span></div></div><div class="to-p">' + l.map(([n, f], i) => '<img src="img/o/' + f + '.jpg" alt="' + n + '" class="' + (i === st.ti ? 'on' : '') + '">').join('') + '</div></div>'
    + '<div class="to-g g' + st.tg + '">' + l.map(([n, f, d], i) => '<button data-ti="' + i + '" class="ver"><span><img src="img/o/' + f + '.jpg" alt=""><i>' + fl('d') + '</i></span><b>' + n + '</b><small>' + d + '</small></button>').join('') + '</div>'
    + '<div class="to-b"><img src="img/cur/raqueta.jpg" alt=""><div><h2>Reserva tu pista<br>desde la app</h2><p>Solo para socios. Entras con tu número de socio y tu contraseña, eliges día y hora, y listo.</p><a class="bola" href="' + CLUB.app + '#/entrar" target="_blank" rel="noopener">Reservar pista' + BOLA + '</a><p class="to-s">¿Aún no eres socio? <a href="#/socio">Hazte socio</a></p></div></div>'
    + '<div class="to-m"><h2>Y además</h2><p>Tatami, sauna, biblioteca, sala para jóvenes, pimpón, bar de verano, la Boîte y vestuarios accesibles.</p><a class="lk" href="#/horarios">Ver los horarios</a></div></section>'; };
function toIr(i, sube) {
  const l = TODAS[st.tg], t = $('#to-t'); st.ti = (i + l.length) % l.length;
  $$('.to-p img').forEach((x, k) => x.classList.toggle('on', k === st.ti)); t.classList.add('sale');
  setTimeout(() => { t.innerHTML = toTx(l[st.ti]); t.classList.remove('sale'); }, QUIETO ? 0 : 200); $('#to-n').textContent = (st.ti + 1) + ' de ' + l.length;
  if (sube) scrollTo({ top: $('#to-o').getBoundingClientRect().top + scrollY - 92, behavior: QUIETO ? 'auto' : 'smooth' });
}
P.espacios = () => '<section class="cur esp"><div class="cur-f">' + ESTAR.map(([n, f], i) => '<img data-k="' + i + '" class="' + (i ? '' : 'on') + '" src="img/o/' + f + '.jpg" alt="">').join('') + '</div><div class="w cur-w"><h1>¿Dónde quedamos?</h1><div class="cur-l">' + ESTAR.map(([n, f, d, u], i) => '<button data-cu="' + i + '" class="' + (i ? '' : 'on') + '"><b>' + n + '</b><em>' + d + '</em></button>').join('') + '</div>'
  + '<p class="esp-p">También hay gimnasio, tatami, sauna, biblioteca, sala para jóvenes, pimpón, vestuarios accesibles y wifi. <a class="lk" href="#/todas">Ver todas las instalaciones</a></p></div></section>';
const VISTA = { center: XY, zoom: 17.9, pitch: 52, bearing: -28, padding: { left: 0, right: 0, top: 0, bottom: 0 } };
let insN = -1;
function mapaIns() {
  insN = -1;
  if (!window.maplibregl) return;
  try {
    const m = MAPA = new maplibregl.Map({ container: $('#mapa'), interactive: false, attributionControl: false, fadeDuration: 0, ...VISTA, zoom: innerWidth < 760 ? 16.9 : 17.9, style: { version: 8, sources: { pnoa: PNOA }, layers: CAPAS } });
    INS.forEach(([n, , , ps], i) => ps.forEach(p => { const b = document.createElement('button'); b.className = 'mk'; b.dataset.in = i; b.setAttribute('aria-label', n); b.innerHTML = '<span><i>' + (i + 1) + '</i><em>' + n + '</em></span>'; new maplibregl.Marker({ element: b }).setLngLat(punto(p)).addTo(m); }));
    m.on('load', () => { $('#ins')?.classList.add('viva'); const [p, s] = ruta(); if (p === 'instalaciones' && INS[s]) insIr(+s); });
  } catch (e) { MAPA = null; }
}
let insT = 0;
/* columna sin fin: cada foto se coloca a -3..2 pasos de la elegida; la que da la vuelta salta antes, fuera de la vista */
const vuelta = x => ((x + 3) % 6 + 6) % 6 - 3;
function insColumna(i, ya) {
  const s = $('#ins'), l = $$('.fo'), p = ya ? vuelta(i - insN) : 0, pon = (x, d) => x.style.setProperty('--d', d);
  l.forEach((x, k) => { const d = vuelta(k - i); if (!ya || +x.style.getPropertyValue('--d') !== d + p) { x.classList.add('ya'); pon(x, d + p); } });
  s.offsetWidth; l.forEach(x => x.classList.remove('ya')); s.classList.toggle('nace', !ya); s.offsetWidth;
  l.forEach((x, k) => { pon(x, vuelta(k - i)); x.classList.toggle('on', k === i); });
}
let insR = 0, insY = null;
const insPaso = d => { if (LADO !== 'c' || insN < 0 || !$('#ins') || Date.now() - insR < 650) return; insR = Date.now(); insIr((insN + d + INS.length) % INS.length); };
if (LADO === 'c') {
  document.addEventListener('wheel', e => { if (insN < 0 || !e.target.closest('.lc .ins-f')) return; e.preventDefault(); if (Math.abs(e.deltaY) > 8) insPaso(Math.sign(e.deltaY)); }, { passive: false });
  document.addEventListener('touchstart', e => { insY = e.target.closest('.lc .ins-f') ? e.touches[0].clientY : null; }, { passive: true });
  document.addEventListener('touchend', e => { if (insY === null) return; const d = insY - e.changedTouches[0].clientY; insY = null; if (Math.abs(d) > 40) insPaso(Math.sign(d)); });
  document.addEventListener('keydown', e => { if (insN < 0 || !$('#ins')) return; if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); insPaso(e.key === 'ArrowDown' ? 1 : -1); } if (e.key === 'Escape') insIr(-1); });
}
function insLado(i) {
  const f = $('#ins-f'), s = $('#ins'); if (!f) return; const ya = s.classList.contains('foto'), im = $$('img', f), mov = innerWidth < 760, t = QUIETO ? 0 : 1300;
  if (ya && i === insN) return; clearTimeout(insT); s.classList.remove('tx');
  $$('[data-in]').forEach(b => b.classList.toggle('on', i >= 0 && +b.dataset.in === i));
  if (i < 0) { insN = i; s.classList.remove('foto'); MAPA?.easeTo({ ...VISTA, zoom: mov ? 16.9 : 17.9, duration: t }); return; }
  const ps = INS.map(x => punto(x[3][0])), q = ps[i], c = [0, 1].map(k => ps.reduce((a, p) => a + p[k], 0) / ps.length * .7 + q[k] * .3);
  MAPA?.easeTo({ center: c, offset: mov ? [-innerWidth * .25, -innerHeight * .12] : [-innerWidth * .2, 0], zoom: mov ? 16.7 : 17.85, bearing: VISTA.bearing + (LADO === 'c' ? (i - 2.5) * 2.2 : 0), duration: LADO === 'c' && t ? 1700 : t });
  if (LADO === 'c') insColumna(i, ya); else {
  if (!ya) { im.forEach(x => x.classList.remove('on', 'antes')); f.offsetWidth; }
  im.forEach((x, k) => { x.style.setProperty('--k', k); x.classList.toggle('antes', ya && k === insN); x.classList.toggle('on', k === i); }); } s.classList.add('foto'); insN = i;
  insT = setTimeout(() => { $('h2', f).textContent = INS[i][0]; $('p', f).textContent = INS[i][2]; s.classList.add('tx'); }, QUIETO ? 0 : ya ? 260 : 450);
}
function insIr(i) {
  if (LADO) return insLado(i);
  const f = $('#ins-f'); if (!f) return; insN = i; clearTimeout(insT);
  $$('[data-in]').forEach(b => b.classList.toggle('on', i >= 0 && +b.dataset.in === i));
  const mov = innerWidth < 760, t = QUIETO ? 0 : 1300; $('#ins').classList.remove('foto');
  if (i < 0) { MAPA?.easeTo({ ...VISTA, zoom: mov ? 16.9 : 17.9, duration: t }); return; }
  MAPA?.easeTo({ center: punto(INS[i][3][0]), offset: mov ? [0, -innerHeight * .16] : [-innerWidth * .22, 0], zoom: mov ? 17.5 : 18.4, duration: t });
  insT = setTimeout(() => {
    $$('img', f).forEach((x, k) => x.classList.toggle('on', k === i));
    $('h2', f).textContent = INS[i][0]; $('p', f).textContent = INS[i][2]; $('#ins').classList.add('foto');
  }, MAPA ? t * .75 : 0);
}

/* ---------- horarios ---------- */
const tramos = (r, s, d) => { const e = r[s].find(([ds]) => ds.includes(d)); return e ? e[1] : []; };
const cierre = (s, d) => { const t = tramos(HORARIO_VIS[0], s, d); return t.length ? t[t.length - 1][1] : 22; };
const abre = (r, s, d) => tramos(r, s, s === 'inv' && d === 1 ? -1 : d).map(([a, b]) => [a, b === 'C' ? cierre(s, d) : b]);
const hhmm = x => { if (x > 24) x -= 24; return String(Math.floor(x)).padStart(2, '0') + ':' + String(Math.round(x % 1 * 60)).padStart(2, '0'); };
const HG = [['Deporte', [7, 8, 5, 9, 10]], ['Comer y estar', [2, 3, 4, 13, 11, 12]], ['El club', [0, 1, 6]]];
P.horarios = () => {
  const s = st.hs, d = st.hd, actual = s === (esVerano(HOY) ? 'ver' : 'inv'), hoy = actual && d === HOY.getDay(), especial = hoy && CIERRA.includes(isoD(HOY)), corta = hoy && CORTA.includes(isoD(HOY)), host = hoy && HOSTEL.includes(isoD(HOY));
  const ab = k => especial || (host && ![2, 3].includes(k)) ? [] : abre(HORARIO_VIS[k], s, d).filter(([a]) => !corta || a < 14).map(([a, b]) => [a, corta ? Math.min(b, 14) : b]), t0 = ab(0);
  const h = NOW.getHours() + NOW.getMinutes() / 60, nd = hoy ? 'Hoy, ' + DIA[d] : cap(DIA[d]);
  const g = HG.map(([g, ids]) => [g, ids.map(k => [HORARIO_VIS[k].n, ab(k)]).filter(x => x[1].length)]).filter(x => x[1].length);
  return '<section class="cal ho"><div class="cal-f"><img src="img/o/cesped.jpg" alt=""></div><div class="w cal-w"><div class="cal-l"><h1>Horarios</h1>' + (g.length ? g.map(([g, l]) => '<h2>' + g + '</h2><ul>' + l.map(([n, t]) => '<li><b>' + n + (hoy && t.some(([a, b]) => h >= a && h < b) ? '<i>Abierto ahora</i>' : '') + '</b><span>' + t.map(([a, b]) => '<time>' + hhmm(a) + ' – ' + hhmm(b) + '</time>').join('') + '</span></li>').join('') + '</ul>').join('') : '<p class="ho-n">' + (hoy ? 'Hoy el club está cerrado.' : 'Los lunes de invierno el club cierra, salvo los festivos que se anuncian en Noticias.') + '</p>') + '</div>'
    + '<aside class="cal-m ho-m"><div class="temp">' + [['inv', 'Invierno'], ['ver', 'Verano']].map(([k, n]) => '<button data-hs="' + k + '" class="' + (s === k ? 'on' : '') + '">' + n + '</button>').join('') + '</div><p class="ho-d">' + nd + '</p><p class="ho-h">' + (t0.length ? hhmm(t0[0][0]) + '<span>a</span>' + hhmm(t0[0][1]) : host ? 'Solo hostelería' : 'Cerrado') + '</p><div class="ho-s">' + [1, 2, 3, 4, 5, 6, 0].map(x => '<button data-hd="' + x + '" class="' + (x === d ? 'on' : '') + '" aria-label="' + cap(DIA[x]) + '">' + cap(DIA[x]).slice(0, 3) + '</button>').join('') + '</div><p>' + NOTAS_HORARIO[1] + '</p><a class="lk" href="' + PDF.horarios + '" target="_blank" rel="noopener">Horarios en PDF</a></aside></div></section>';
};

/* ---------- cursillos ---------- */
const CU = { Raqueta: ['Raqueta', 'raqueta'], Agua: ['Natación', 'agua'], Equipo: ['Equipo', 'equipo2'], Pelota: ['Pelota', 'pelota'], Bienestar: ['Bienestar', 'bienestar'], Baile: ['Baile', 'baile'] };
const DL = { L: 'lunes', M: 'martes', X: 'miércoles', J: 'jueves', V: 'viernes', S: 'sábados', D: 'domingos' };
const dias = d => cap(d === 'LMXJV' ? 'lunes a viernes' : d === 'LMXJ' ? 'lunes a jueves' : [...d].map(x => DL[x]).join(', ').replace(/, ([^,]+)$/, ' y $1'));
const grupos = () => { const g = {}; Object.keys(CU).forEach(k => { const c = CURSILLOS[st.ctemp].filter(c => c.tipo === k && (st.cedad === 'Todos' || c.edad === st.cedad || c.edad === 'Todos')); if (c.length) g[k] = c; }); return g; };
const curso = c => '<li><div><h4>' + c.n + '</h4><small>' + c.ed + '</small></div><div><b>' + dias(c.dias) + '</b>' + (c.h === dias(c.dias) ? '' : '<span>' + c.h + '</span>') + (c.det || []).map(x => '<span>' + x + '</span>').join('') + '</div><div>' + c.p + ' <small>' + c.pu.replace(' · socio', '') + '</small></div></li>';
P.cursillos = () => {
  const g = grupos(), ks = Object.keys(g), sel = ks.includes(st.cfoto) ? st.cfoto : ks[0], inv = st.ctemp.startsWith('Inv');
  const sw = '<div class="temp">' + ['Invierno 2026–27', 'Verano 2026'].map(x => '<button data-ct="' + x + '" class="' + (x === st.ctemp ? 'on' : '') + '">' + x + '</button>').join('') + '</div><div class="tb cl">' + ['Todos', 'Niños', 'Adultos'].map(x => '<button data-ce="' + x + '" class="' + (x === st.cedad ? 'on' : '') + '">' + (x === 'Todos' ? 'Todas las edades' : x) + '</button>').join('') + '</div>';
  return '<section class="cur"><div class="cur-f">' + ks.map(k => '<img data-k="' + k + '" class="' + (k === sel ? 'on' : '') + '" src="img/cur/' + CU[k][1] + '.jpg" alt="">').join('') + '</div><div class="w cur-w"><h1>¿A qué te apuntas?</h1><div class="cur-s">' + sw + '</div><div class="cur-l">' + ks.map(k => '<button data-cu="' + k + '" class="' + (k === sel ? 'on' : '') + '">' + CU[k][0] + '</button>').join('') + '</div></div></section>'
    + '<section class="w cu2">' + ks.map(k => { const n = g[k].length, e = new Set(g[k].map(c => c.edad)); return '<article id="cu-' + k + '" class="' + (st.cun === k ? 'on' : '') + '"><button data-cun="' + k + '" aria-expanded="' + (st.cun === k) + '"><img src="img/cur/' + CU[k][1] + '.jpg" alt="" loading="lazy"><h2>' + CU[k][0] + '</h2><span>' + n + (n === 1 ? ' cursillo' : ' cursillos') + ', ' + (e.size > 1 || e.has('Todos') ? 'niños y adultos' : [...e][0].toLowerCase()) + '</span>' + fl('b') + '</button><div class="cu2-b"><div><ul>' + g[k].map(curso).join('') + '</ul></div></div></article>'; }).join('')
    + '<div class="notas"><h3>Cómo apuntarse</h3>' + (inv ? '<p>' + NOTA_CURSILLOS + '</p>' : '<p>' + SOLICITUD[0] + ' ' + SOLICITUD[2] + '</p><p>' + SOLICITUD[4] + '</p>') + '<p>Los precios son de socio. Para no socios, consulta en Administración, ' + CLUB.tel1 + '.</p><a class="lk" href="' + (inv ? PDF.invierno : PDF.verano) + '" target="_blank" rel="noopener">Programa completo en PDF</a></div></section>';
};
function cuFoto(k) { st.cfoto = k; $$('.cur-f img').forEach(x => x.classList.toggle('on', x.dataset.k === k)); $$('.cur-l [data-cu]').forEach(x => x.classList.toggle('on', x.dataset.cu === k)); }
function cuAbre(k, baja) {
  st.cun = !baja && st.cun === k ? null : k;
  $$('.cu2 article').forEach(a => { const o = a.id === 'cu-' + st.cun; a.classList.toggle('on', o); $('button', a).setAttribute('aria-expanded', o); });
  if (baja) setTimeout(() => { const e = $('#cu-' + k); scrollTo({ top: e.getBoundingClientRect().top + scrollY - 84, behavior: QUIETO ? 'auto' : 'smooth' }); }, 420);
}

/* ---------- calendario ---------- */
const MESN = Object.keys(CALENDARIO);
const rango = d => { if (!d) return null; const m = d.match(/(\d+)\D+(\d+)/); return m ? [+m[1], +m[2]] : [+d, +d]; };
P.calendario = () => {
  const m = MESN[st.mes], mn = MESNUM[m], ev = CALENDARIO[m].map(([d, n, ty, x]) => ({ r: rango(d), n, ty, x })), off = (new Date(2026, mn - 1, 1).getDay() + 6) % 7, N = new Date(2026, mn, 0).getDate();
  let c = '<span></span>'.repeat(off);
  for (let d = 1; d <= N; d++) { const i = ev.findIndex(e => e.r && e.r[0] === d), dentro = ev.some(e => e.r && e.r[0] < d && d <= e.r[1]); c += i >= 0 ? '<button data-ev="' + i + '">' + d + '</button>' : '<span class="' + (dentro ? 'en' : '') + '">' + d + '</span>'; }
  return '<section class="cal"><div class="cal-f"><img src="img/o/paseo.jpg" alt=""></div><div class="w cal-w"><div class="cal-l"><h1>Calendario 2026</h1><ol>' + ev.map((e, i) => '<li id="ev-' + i + '"><time>' + (e.r ? (e.r[0] === e.r[1] ? e.r[0] : e.r[0] + '–' + e.r[1]) + ' ' + m.slice(0, 3).toLowerCase() : 'Por fijar') + '</time><div><h3>' + e.n + '</h3><p>' + e.ty + (e.x ? ', ' + e.x : '') + '</p></div></li>').join('') + '</ol></div>'
    + '<aside class="cal-m"><div><button data-mes="-1" ' + (st.mes ? '' : 'disabled') + ' aria-label="Mes anterior">' + fl('i') + '</button><h2>' + m + '</h2><button data-mes="1" ' + (st.mes < MESN.length - 1 ? '' : 'disabled') + ' aria-label="Mes siguiente">' + fl('d') + '</button></div><div class="cal-g">' + ['L', 'M', 'X', 'J', 'V', 'S', 'D'].map(x => '<b>' + x + '</b>').join('') + c + '</div><a class="lk" href="' + PDF.calendario + '" target="_blank" rel="noopener">Calendario anual en PDF</a><p>El programa puede sufrir variaciones. Se anunciarán con la antelación posible.</p></aside></div></section>';
};

/* ---------- noticias: sin fotos ---------- */
const nf = n => { const [y, m, d] = n.fecha.split('-').map(Number); return d + ' ' + MES[m - 1].slice(0, 3) + ' ' + y; };
const nfl = n => { const [y, m, d] = n.fecha.split('-').map(Number); return d + ' de ' + MES[m - 1] + ' de ' + y; };
const RO = c => c === 'Aviso' ? ' class="rojo"' : '';
const prox = () => PROXIMAS.filter(p => p[1] >= isoD(HOY)).sort((a, b) => a[0].padEnd(10, '~') < b[0].padEnd(10, '~') ? -1 : 1);
const pf = p => { const [y, m, d] = p[0].split('-').map(Number); return { d, m: MES[m - 1], y, sem: d ? cap(DIA[new Date(y, m - 1, d).getDay()]) : 'Todo el mes', en: d ? Math.round((new Date(y, m - 1, d) - HOY) / 864e5) : null }; };
const falta = n => n === null ? '' : n <= 0 ? 'hoy' : n === 1 ? 'mañana' : 'dentro de ' + n + ' días';
function nLista() {
  const q = plano(st.nq.trim()), todo = NOTICIAS.filter(n => !prox().some(p => p[5] === n.id && p[4] === 'Aviso') && (st.ncat === 'Todas' || n.cat === st.ncat) && (!q || plano(n.t + ' ' + n.d).includes(q))), l = todo.slice(0, st.nmax);
  return l.length ? '<ol class="not-l">' + l.map(n => '<li><a href="#/noticias/' + n.id + '"><time datetime="' + n.fecha + '">' + nf(n) + '</time><div><h3>' + n.t + '</h3><p>' + n.d.split('\n')[0] + '</p></div><span' + RO(n.cat) + '>' + n.cat + '</span></a></li>').join('') + '</ol>' + (todo.length > l.length ? '<button class="lk" data-nmas>Ver más noticias</button>' : '') : '<p class="vac">No hay noticias con esa búsqueda. Prueba con otra palabra o elige «Todas».</p>';
}
P.noticias = id => {
  const n = id && NOTICIAS.find(x => x.id === id);
  if (n) { const i = NOTICIAS.indexOf(n), a = NOTICIAS[i - 1], b = NOTICIAS[i + 1];
    return '<article class="w nota"><a class="lk" href="#/noticias">Noticias</a><p class="nota-f"><span' + RO(n.cat) + '>' + n.cat + '</span> ' + nfl(n) + '</p><h1>' + n.t + '</h1>' + n.d.split('\n').map(p => '<p>' + p + '</p>').join('') + '<nav>' + (a ? '<a href="#/noticias/' + a.id + '"><small>Más reciente</small>' + a.t + '</a>' : '<span></span>') + (b ? '<a href="#/noticias/' + b.id + '"><small>Anterior</small>' + b.t + '</a>' : '') + '</nav></article>'; }
  const [p, ...l] = prox(), x = p && pf(p);
  return '<section class="np"><img src="img/o/ria.jpg" alt="La ría de Plentzia"><div class="w"><h1>Noticias</h1>' + (p ? '<a href="#/noticias/' + p[5] + '"><p class="np-k"><span' + RO(p[4]) + '>' + p[4] + '</span>' + cuando(x) + (x.d ? ', ' + falta(x.en) : '') + '</p><h2>' + p[2] + '</h2><p>' + p[3] + '</p></a>' : '<p>Ahora mismo no hay nada previsto. Lo próximo aparecerá aquí.</p>') + '</div></section>'
    + (l.length ? '<section class="npl"><div class="w"><h2>Próximamente</h2><ol class="not-l">' + l.map(p => { const x = pf(p); return '<li class="ver"><a href="#/noticias/' + p[5] + '"><time datetime="' + p[0] + '">' + (x.d ? '<b>' + x.d + ' ' + x.m.slice(0, 3) + '</b>' + x.sem : '<b>' + cap(x.m) + '</b>' + x.y) + '</time><div><h3>' + p[2] + '</h3><p>' + p[3] + '</p></div><span' + RO(p[4]) + '>' + p[4] + '</span></a></li>'; }).join('') + '</ol></div></section>' : '') + pasadas();
};
const pasadas = () => '<section class="w not"><button class="not-v" data-npas aria-expanded="' + !!st.pas + '"><h2>Noticias pasadas</h2>' + fl('b') + '</button><div id="pas"' + (st.pas ? '' : ' hidden') + '><div class="not-c"><select id="nsel" aria-label="Tipo de noticia">' + ['Todas', ...new Set(NOTICIAS.map(x => x.cat))].map(c => '<option value="' + c + '"' + (c === st.ncat ? ' selected' : '') + '>' + (c === 'Todas' ? 'Todas las noticias' : c) + '</option>').join('') + '</select><input id="nq" type="search" placeholder="Buscar" aria-label="Buscar noticias" value="' + esc(st.nq) + '"></div><div id="nres">' + nLista() + '</div></div></section>';
const cuando = x => x.sem + (x.d ? ' ' + x.d : '') + ' de ' + x.m;

/* ---------- historia ---------- */
const PERSONA = '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="32"/><circle cx="32" cy="25" r="10.5"/><path d="M11.5 54.5C13 43 21.5 39.5 32 39.5S51 43 52.5 54.500A32 32 0 0 1 11.500 54.500z"/></svg>';
const HI = ['01_primer_club', '02_txurrua', '03_apertura', '05_piscina', '50-ANIVERSARIO-CLUB', '11_club_aire'];
const REC = HISTORIA.fotos.slice(3).map(([s, c]) => ['img/h/' + s.replace(/^img\/(historiaclub_)?/, ''), c]);
P.club = () => '<section class="his-h"><img src="img/club1963.jpg" alt="El Club Kai Eder en 1963"><h1>Historia y vida social</h1></section>'
  + '<section class="w his-i"><p>En 1961, 275 personas pusieron en marcha un club frente a la ría. Abrió en agosto de 1963 y sigue siendo de sus socios.</p></section>'
  + '<section class="w his-t" id="his-t"><span class="his-r"></span><img class="his-b" src="img/logo.png" alt="">' + HISTORIA.hitos.map((h, i) => '<article class="ver"><i></i><figure><img src="img/h/' + HI[i] + '.jpg" alt="' + h.t + '" loading="lazy"></figure><div><b>' + h.a + '</b><h3>' + h.t + '</h3><p>' + h.d + '</p></div></article>').join('') + '</section>'
  + '<section class="rec" id="rec"><div class="w"><h2>Recuerdos</h2><div class="rec-g"><button class="rec-f" data-rp="1" aria-label="Siguiente foto"><img src="' + REC[st.rec][0] + '" alt="' + REC[st.rec][1] + '"></button><div class="rec-d"><p id="rec-t">' + REC[st.rec][1] + '</p><span id="rec-n">' + (st.rec + 1) + ' de ' + REC.length + '</span><div><button data-rp="-1" aria-label="Foto anterior">' + fl('i') + '</button><button data-rp="1" aria-label="Foto siguiente">' + fl('d') + '</button></div></div></div><div class="rec-m">' + REC.map(([s, c], i) => '<button data-re="' + i + '" class="' + (i === st.rec ? 'on' : '') + '" aria-label="' + c + '"><img src="' + s + '" alt="" loading="lazy"></button>').join('') + '</div></div></section>'
  + '<section class="w his-p"><h2>Presidentes</h2><ol>' + HISTORIA.presidentes.map(([a, b]) => '<li class="ver">' + PERSONA + '<b>' + b + '</b><span>' + a.replace(/–\s*$/, '– hoy') + '</span></li>').join('') + '</ol><details><summary>La historia del club, texto íntegro</summary><p>' + HISTORIA.texto + '</p></details><details><summary>Primer consejo de administración, 1962</summary>' + HISTORIA.consejo.map(x => '<p>' + x + '</p>').join('') + '</details><details><summary>Primera junta directiva</summary>' + HISTORIA.junta.map(x => '<p>' + x + '</p>').join('') + '</details></section>';
function recIr(i) {
  st.rec = (i + REC.length) % REC.length; const im = $('.rec-f img'), [s, c] = REC[st.rec]; im.style.opacity = 0;
  setTimeout(() => { im.onload = () => im.style.opacity = 1; im.src = s; im.alt = c; if (im.complete) im.style.opacity = 1; }, 160);
  $('#rec-t').textContent = c; $('#rec-n').textContent = (st.rec + 1) + ' de ' + REC.length;
  $$('[data-re]').forEach((b, k) => { b.classList.toggle('on', k === st.rec); if (k === st.rec) { const t = b.parentNode; t.scrollTo({ left: b.offsetLeft - t.clientWidth / 2, behavior: 'smooth' }); } });
}

/* ---------- restaurante ---------- */
const plato = x => '<li>' + (Array.isArray(x) ? x[0] + ' <small>infantil</small>' : x) + '</li>';
P.restaurante = sub => {
  if (sub === 'carta') return '<section class="w carta"><a class="lk" href="#/restaurante">Restaurante</a><h1>Carta</h1>' + CARTA.map(([s, l]) => '<div><h2>' + s + '</h2><ul>' + l.map(([n, p, k, x]) => '<li><span>' + n + (x ? ' ' + x : '') + (k ? ' <small>infantil</small>' : '') + '</span><b>' + p + '</b></li>').join('') + '</ul></div>').join('') + '<p class="vac">Carta de ejemplo. Consulta los alérgenos a nuestro personal.</p><a class="bt" href="#/restaurante/reservar">Reservar mesa</a></section>';
  if (sub === 'reservar') return reserva();
  const h = NOW.getHours() + NOW.getMinutes() / 60, d = HOY.getDay(), fs = d === 0 || d === 6, pc = x => ((x - 13) * 10) + '%', abierto = !cerrado(HOY) || HOSTEL.includes(isoD(HOY));
  const tr = (a, b, n, hoy) => '<span class="' + (hoy && h >= a && h < b ? 'ya' : '') + '" style="left:' + pc(a) + ';width:' + ((b - a) * 10) + '%"><b>' + hhmm(a) + '–' + hhmm(b) + '</b>' + n + '</span>';
  const fila = (n, a, hoy) => '<div class="rh-f' + (hoy ? ' hoy' : '') + '"><h3>' + n + (hoy ? '<i>Hoy</i>' : '') + '</h3><div>' + tr(a, 16, 'Comidas', hoy) + tr(21, 23, 'Cenas', hoy) + '</div></div>';
  const hoja = (k, n) => '<figure class="ver"><img id="hoja-' + k + '" alt="' + n + ' del restaurante"><figcaption><button class="bt" data-baja="' + k + '">Descargar</button><button class="lk" data-envia="' + k + '">Enviar</button></figcaption></figure>';
  return '<section class="pico alto"><img src="img/o/terraza.jpg" alt="Terraza del restaurante"><div class="w"><h1>Restaurante</h1><p>Comidas y cenas frente a la ría. Abierto a todo el público.</p><p><a class="bt" href="#/restaurante/reservar">Reservar mesa</a><a class="lk" href="#/restaurante/carta">Ver la carta</a></p></div></section>'
    + '<section class="hojas"><div class="w">' + hoja('menu', 'Menú del ' + DIA[d]) + hoja('carta', 'Carta') + '</div></section>'
    + '<section class="rh"><img src="img/o/comedor.jpg" alt="Comedor" loading="lazy"><div class="w"><h2>Cuándo venir</h2>' + fila((esVerano(HOY) ? 'Lunes' : 'Martes') + ' a viernes', 13.5, abierto && !fs) + fila('Fines de semana y festivos', 14, abierto && fs) + '<p>Las cenas, con reserva.</p><p><a class="bt" href="#/restaurante/reservar">Reservar mesa</a><a class="rh-t" href="' + tel(CLUB.telRest) + '">' + CLUB.telRest + '</a></p></div></section>';
};
/* el menú y la carta como imagen, para verlos, descargarlos o enviarlos */
const HOJA = {}, HURL = {};
async function papel(k) {
  const W = 1080, H = 1527, c = document.createElement('canvas'), x = c.getContext('2d'), n = '#0C3A6D', o = '#F05A28', g = '#5A6B7F'; c.width = W; c.height = H;
  const lg = new Image(); lg.src = 'img/logo.png';
  await Promise.all([lg.decode(), document.fonts.load('600 40px "Inter Tight"'), document.fonts.load('400 30px Inter'), document.fonts.load('500 30px Inter')]);
  const t = (s, X, y, f, col, al = 'center') => { x.font = f; x.fillStyle = col; x.textAlign = al; x.fillText(s, X, y); };
  x.fillStyle = '#fff'; x.fillRect(0, 0, W, H); x.strokeStyle = n; x.lineWidth = 3; x.strokeRect(42, 42, W - 84, H - 84); x.lineWidth = 1; x.strokeRect(54, 54, W - 108, H - 108);
  x.drawImage(lg, W / 2 - 62, 96, 124, 124); let y = 300;
  if (k === 'menu') {
    const d = HOY.getDay(), m = MENUS[d]; t('Menú del ' + DIA[d], W / 2, y + 8, '600 72px "Inter Tight"', n); y += 118;
    for (const [s, l] of [['Primeros', m.p], ['Segundos', m.s], ['Postre', [m.d]]]) {
      t(s, W / 2, y, '600 34px "Inter Tight"', o); y += 62;
      for (const v of l) { const inf = Array.isArray(v); t(inf ? v[0] : v, W / 2, y, '400 36px Inter', n); if (inf) t('infantil', W / 2, y + 38, '400 23px Inter', g); y += inf ? 92 : 60; }
      y += 40;
    }
  } else {
    t('Carta', W / 2, y + 8, '600 72px "Inter Tight"', n); y += 100;
    for (const [s, l] of CARTA) {
      t(s, 130, y, '600 34px "Inter Tight"', o, 'left'); y += 50;
      for (const [v, p, inf, ex] of l) { const T = v + (ex ? ' ' + ex : ''); t(T, 130, y, '400 30px Inter', n, 'left'); if (inf) { const w = x.measureText(T).width; t('infantil', 144 + w, y, '400 21px Inter', g, 'left'); } t(p, W - 130, y, '500 30px Inter', n, 'right'); y += 51; }
      y += 28;
    }
  }
  t(k === 'menu' ? 'Menú de ejemplo' : 'Carta de ejemplo. Consulta los alérgenos a nuestro personal.', W / 2, H - 150, '400 22px Inter', g);
  t('Restaurante Kai Eder, Plentzia · ' + CLUB.telRest, W / 2, H - 106, '500 26px Inter', n);
  return new Promise(ok => c.toBlob(ok, 'image/png'));
}
async function hojas() {
  $$('[data-envia]').forEach(b => { b.hidden = !navigator.canShare?.({ files: [new File(['x'], 'a.png', { type: 'image/png' })] }); });
  for (const k of ['menu', 'carta']) { HOJA[k] = HOJA[k] || await papel(k); HURL[k] = HURL[k] || URL.createObjectURL(HOJA[k]); const i = $('#hoja-' + k); if (i) i.src = HURL[k]; }
}
function papelA(k, envia) {
  const b = HOJA[k], n = (k === 'menu' ? 'menu-' + plano(DIA[HOY.getDay()]) : 'carta') + '-kai-eder.png'; if (!b) return hojas().then(() => HOJA[k] && papelA(k, envia));
  if (envia) return navigator.share({ files: [new File([b], n, { type: 'image/png' })], title: 'Restaurante Kai Eder' }).catch(() => { });
  const a = document.createElement('a'); a.href = HURL[k]; a.download = n; a.click();
}
function reserva() {
  const R = st.res, ds = [...Array(8)].map((_, i) => addD(HOY, i)), d = ds[R.day], fs = d.getDay() === 0 || d.getDay() === 6;
  const hs = [...(fs ? ['14:00', '14:30', '15:00'] : ['13:30', '14:00', '14:30', '15:00']), '21:00', '21:30', '22:00'], pas = h => R.day === 0 && +h.slice(0, 2) <= NOW.getHours();
  const op = (k, v, t, no) => '<button type="button" data-r="' + k + '" data-v="' + v + '" class="' + (String(R[k]) === String(v) ? 'on' : '') + '" ' + (no ? 'disabled' : '') + '>' + t + '</button>';
  return '<section class="w form-p"><div><a class="lk" href="#/restaurante">Restaurante</a><h1>Reservar mesa</h1><p>No hace falta ser socio. Para grupos y celebraciones, llama al <a href="' + tel(CLUB.telRest) + '">' + CLUB.telRest + '</a>.</p></div>'
    + (st.ok.reserva ? aviso(st.ok.reserva) : '<form data-form="reserva" novalidate><fieldset><legend>Día</legend><div class="op">' + ds.map((x, i) => op('day', i, i ? cap(DIA[x.getDay()]).slice(0, 3) + ' ' + x.getDate() : 'Hoy', cerrado(x))).join('') + '</div></fieldset><fieldset><legend>Hora</legend><div class="op">' + hs.map(h => op('hora', h, h, pas(h))).join('') + '</div></fieldset><fieldset><legend>Personas</legend><div class="op">' + [1, 2, 3, 4, 5, 6, 8, 10].map(n => op('pax', n, n)).join('') + '</div></fieldset><fieldset><legend>Zona</legend><div class="op">' + ['Comedor', 'Salita privada'].map(z => op('zona', z, z)).join('') + '</div></fieldset>' + campo('rn', 'Nombre y apellido', 'name') + campo('rt', 'Móvil', 'tel') + '<p class="err" role="alert"></p><button class="bt">Reservar mesa</button></form>') + '</section>';
}
const campo = (id, n, ac, ty) => '<label for="' + id + '">' + n + '<input id="' + id + '" autocomplete="' + ac + '" ' + (ty ? 'type="' + ty + '"' : '') + (ac === 'tel' ? ' inputmode="tel"' : '') + '></label>';
const aviso = t => '<div class="aviso"><h2>Todo correcto</h2><p>' + t + '</p></div>';

/* ---------- socio ---------- */
const BOLA = '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="#F05A28"/><path d="M6 8c9 5 9 19 0 24M34 8c-9 5-9 19 0 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>';
const ESCENAS = [['tenis', 'Juega', 'Tenis, pádel, frontón y polideportiva'], ['piscina', 'Báñate', 'Piscina de adultos e infantil, todo el verano'], ['terraza', 'Quédate', 'Terraza, restaurante y txokos frente a la ría']];
/* el avance sigue al scroll con un poco de inercia */
let soP = 0, soR = 0;
function soPinta() {
  const T = $('#so'); soR = 0; if (!T || QUIETO) return;
  const meta = Math.max(0, Math.min(1, (scrollY - T.offsetTop) / (T.offsetHeight - innerHeight))), c = (a, b) => Math.max(0, Math.min(1, (soP - a) / (b - a))), su = x => x * x * (3 - 2 * x);
  soP += (meta - soP) * .14; if (Math.abs(meta - soP) < .0004) soP = meta;
  const S = $('.so-s', T), a = su(c(0, .26)); S.style.setProperty('--a', a.toFixed(4));
  $('.so-t', T).style.visibility = a > .7 ? 'hidden' : '';
  $$('article', S).forEach((e, i) => {
    const en = i ? su(c(.2 + i * .25, .36 + i * .25)) : a, sig = i < 2 ? su(c(.45 + i * .25, .61 + i * .25)) : 0, tx = su(i ? c(.29 + i * .25, .4 + i * .25) : c(.22, .32));
    e.style.clipPath = i ? 'inset(' + ((1 - en) * 100).toFixed(2) + '% 0 0 0)' : 'inset(' + ((1 - en) * 80).toFixed(2) + '% ' + ((1 - en) * 33).toFixed(2) + '% 0 round ' + ((1 - en) * 22).toFixed(1) + 'px)';
    e.style.setProperty('--z', ((i ? 1.16 - .16 * en : .4 + .6 * en) + .06 * sig).toFixed(4)); e.style.setProperty('--ty', i ? '0' : ((1 - en) * 17).toFixed(2) + '%'); e.style.setProperty('--b', (1 - .55 * sig).toFixed(3)); e.style.setProperty('--x', tx.toFixed(3)); e.style.setProperty('--s', sig.toFixed(3));
    $$('.so-n i', S)[i].style.transform = 'scaleY(' + c(.2 + i * .25, .45 + i * .25).toFixed(3) + ')';
  });
  if (soP !== meta) soR = requestAnimationFrame(soPinta);
}
const PARA = { Individual: 'Para disfrutar del club por tu cuenta, todo el año.', Familiar: 'Para parejas y familias con hijos menores de 18.', 'Joven 18–25': 'Sin cuota de entrada. A los 26 pasas a la individual.' };
P.socio = sub => {
  if (sub !== 'planes') return '<section class="so' + (QUIETO ? ' q' : '') + '" id="so"><div class="so-s"><div class="so-v">' + ['padel', 'comedor', 'poli', 'terraza', 'cubierto', 'mesas'].map((f, i) => '<img class="v' + i + '" src="img/o/' + f + '.jpg" alt="">').join('') + '</div><div class="so-t"><h1>Aquí empieza<br>tu club</h1><a class="bola" href="#/socio/planes">Elige tu plan' + BOLA + '</a></div>'
    + ESCENAS.map(([f, t, d]) => '<article><img src="img/o/' + f + '.jpg" alt=""><div><h2>' + t + '</h2><p>' + d + '</p></div></article>').join('') + '<ol class="so-n">' + ESCENAS.map(() => '<li><i></i></li>').join('') + '</ol></div></section>'
    + '<section class="w pasos"><h2>Cómo funciona</h2><ol><li><b>Elige una cuota</b>Individual, familiar o joven, y mándanos tus datos.</li><li><b>Te llamamos</b>La oficina resuelve tus dudas y te enseña el club.</li><li><b>Ya eres socio</b>Activas la app y reservas tu primera pista.</li></ol><a class="bola az" href="#/socio/planes">Elige tu plan' + BOLA + '</a></section>';
  return '<section class="w planes"><h1>Elige tu plan</h1><div class="pl-g">' + CUOTAS.map(c => '<article class="' + (st.cuota === c.n ? 'on' : '') + '"><h2>' + c.n + '</h2><p>' + PARA[c.n] + '</p><div><b>' + c.a + '</b> al mes<small>' + cap(c.per.replace('al mes · ', '')) + '</small></div><ul>' + c.l.map(x => '<li>' + x + '</li>').join('') + '</ul><button class="bt" data-plan="' + c.n + '">' + (st.cuota === c.n ? 'Plan elegido' : 'Elegir') + '</button></article>').join('') + '</div><p class="vac">Cuotas de ejemplo para la propuesta. El club pondría las suyas.</p></section>'
    + '<section class="w form-p" id="datos"><div><h2>Tus datos</h2><p>Plan ' + st.cuota.toLowerCase() + '. La oficina te llama en 2 o 3 días laborables. También puedes llamar tú al <a href="' + tel(CLUB.tel1) + '">' + CLUB.tel1 + '</a>.</p></div>' + (st.ok.socio ? aviso(st.ok.socio) : '<form data-form="socio" novalidate>' + campo('sn', 'Nombre y apellidos', 'name') + campo('st', 'Móvil', 'tel') + campo('se', 'Email', 'email', 'email') + '<label class="chk"><input type="checkbox" id="sp">Acepto la política de privacidad del club</label><p class="err" role="alert"></p><button class="bt">Enviar solicitud</button></form>') + '</section>';
};

/* ---------- contacto ---------- */
P.contacto = () => '<section class="pico"><img src="img/m/plentzia_ria.jpg" alt="La ría de Plentzia"><div class="w"><h1>Contacto</h1></div></section>'
  + '<section class="w con"><dl><dt>Oficina del club</dt><dd><a href="' + tel(CLUB.tel1) + '">' + CLUB.tel1 + '</a><a href="' + tel(CLUB.tel2) + '">' + CLUB.tel2 + '</a></dd><dt>Restaurante</dt><dd><a href="' + tel(CLUB.telRest) + '">' + CLUB.telRest + '</a></dd><dt>Correo</dt><dd><a href="mailto:' + CLUB.email + '">' + CLUB.email + '</a></dd><dt>Horario de oficina</dt><dd>' + (esVerano(HOY) ? 'Lunes a viernes, 10:00–13:30 y 15:30–18:30<br>Sábados, 10:00–13:00' : 'Martes a viernes, 10:00–13:30 y 15:30–18:30<br>Sábados, 10:00–13:30 y 15:30–18:00') + '</dd></dl>'
  + (st.ok.mensaje ? aviso(st.ok.mensaje) : '<form data-form="mensaje" novalidate><h2>Escríbenos</h2>' + campo('mn', 'Nombre', 'name') + campo('mc', 'Email o teléfono', 'email') + '<label for="mt">Mensaje<textarea id="mt" rows="4"></textarea></label><p class="err" role="alert"></p><button class="bt">Enviar mensaje</button></form>') + '</section>'
  + '<section class="w don"><div><h2>Dónde estamos</h2><p>' + CLUB.dir + ', ' + CLUB.cp + ' ' + CLUB.pueblo + '</p><dl><dt>Metro</dt><dd>Estación de Plentzia, final de la línea 1</dd><dt>Autobús</dt><dd>Bizkaibus A3451, Areeta–Armintza</dd><dt>Coche</dt><dd>A unos 25 km de Bilbao</dd></dl><a class="lk" href="' + CLUB.mapsLink + '" target="_blank" rel="noopener">Cómo llegar</a></div><iframe src="' + CLUB.mapa + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Mapa del Club Kai Eder"></iframe></section>';

/* =========================================================
   Pintado, cambio de página y eventos
   ========================================================= */
const TIT = { inicio: '', instalaciones: 'Instalaciones', espacios: 'Espacios sociales', todas: 'Todas las instalaciones', horarios: 'Horarios', cursillos: 'Cursillos', calendario: 'Calendario', noticias: 'Noticias', club: 'Historia', restaurante: 'Restaurante', socio: 'Hazte socio', contacto: 'Contacto' };
const ruta = () => { let [, p = 'inicio', s] = (location.hash || '#/inicio').split('/'); return [P[p] ? p : 'inicio', s]; };
let antes = '';
function pinta() {
  const [p, s] = ruta(), clave = p + '/' + (s || ''), igual = clave === antes, y = scrollY;
  clearTimeout(MT); if (MAPA) { try { MAPA.remove(); } catch (e) { } MAPA = null; }
  document.documentElement.lang = LANG; document.title = (TIT[p] ? TIT[p] + ' · ' : '') + 'Club Kai Eder · Plentzia';
  document.body.dataset.p = p; document.body.classList.remove('menu');
  document.body.classList.toggle('claro', ['inicio', 'cursillos', 'calendario', 'club', 'instalaciones', 'espacios', 'horarios'].includes(p) || (['restaurante', 'socio'].includes(p) && !s) || (p === 'noticias' && !s) || p === 'contacto');
  const FT = window.FOTO || (h => h); root.innerHTML = (window.CAB || cabecera)(p) + '<main>' + FT(P[p](s), p) + '</main>' + (p === 'inicio' ? '' : (window.PIE || pie)());
  scrollTo({ top: igual ? y : 0, behavior: 'instant' }); antes = clave; baja(); if (!QUIETO) $$('.ver').forEach(x => { x.classList.add('esp-v'); ojo.observe(x); });
  if (p === 'restaurante' && !s) hojas(); if (p === 'inicio') (window.VUELO || vuelo)(); if (p === 'instalaciones') mapaIns(); if (p === 'espacios' && ESTAR[s]) cuFoto(s);
  window.TRAS?.(p, s);
}
/* pantalla azul con el logo mientras carga la página siguiente */
let enTelon = 0;
const espera = () => Promise.race([Promise.all($$('main img').filter(i => i.loading !== 'lazy' && i.getBoundingClientRect().top < innerHeight && (!i.dataset.k || i.classList.contains('on')) && !i.closest('.ins-f')).map(i => i.decode().catch(() => 0))), new Promise(r => setTimeout(r, 3000))]);
function navega() {
  const [p, s] = ruta(); if (p + '/' + (s || '') === antes) return;
  document.body.classList.remove('menu');
  if (document.hidden) return pinta();
  const t = $('#telon'); clearTimeout(enTelon); t.className = 'sube';
  enTelon = setTimeout(async () => { pinta(); await Promise.all([espera(), new Promise(r => setTimeout(r, QUIETO ? 0 : 450))]); if (t.className === 'sube') t.className = ''; }, QUIETO ? 0 : window.NUEVA ? 600 : 320);
}
function baja() {
  const so = !QUIETO && $('#so'); $('#cab')?.classList.toggle('fijo', scrollY > 30 && !(so && scrollY < so.offsetHeight - 70));
  if (so && !soR) soR = requestAnimationFrame(soPinta);
  const t = $('#his-t'); if (!t || QUIETO) return;
  const r = t.getBoundingClientRect(), y = Math.max(0, Math.min(r.height, innerHeight * .55 - r.top));
  t.style.setProperty('--y', y + 'px');
  $$('article', t).forEach(a => { const b = a.getBoundingClientRect(); a.classList.toggle('paso', a.offsetTop + a.offsetHeight / 2 <= y + 2); $('img', a).style.setProperty('--m', ((b.top + b.height / 2 - innerHeight / 2) * -.07).toFixed(1) + 'px'); });
  if (scrollY < innerHeight) $('.his-h img').style.setProperty('--m', scrollY * .22 + 'px');
}
/* lo que aparece al bajar */
const ojo = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visto'); ojo.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
addEventListener('scroll', baja, { passive: true });
addEventListener('hashchange', () => { st.cun = null; st.ok = {}; st.nmax = 10; navega(); });
document.addEventListener('mouseover', e => {
  const c = e.target.closest('[data-cu]'); if (c) cuFoto(c.dataset.cu);
});
document.addEventListener('focusin', e => { const c = e.target.closest('[data-cu]'); if (c) cuFoto(c.dataset.cu); });
addEventListener('keydown', e => {
  if (e.key === 'Escape') { document.body.classList.remove('menu'); if (insN >= 0) insIr(-1); }
  const k = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (!k || /INPUT|TEXTAREA/.test(e.target.tagName)) return;
  const r = $('#rec')?.getBoundingClientRect(); if (r && r.top < innerHeight / 2 && r.bottom > innerHeight / 2) recIr(st.rec + k);
  if ($('#ins') && insN >= 0) insIr((insN + k + INS.length) % INS.length);
});
document.addEventListener('change', e => { if (e.target.id === 'nsel') { st.ncat = e.target.value; st.nmax = 10; $('#nres').innerHTML = nLista(); } });
document.addEventListener('input', e => { if (e.target.id === 'nq') { st.nq = e.target.value; st.nmax = 10; $('#nres').innerHTML = nLista(); } });
document.addEventListener('click', e => {
  const q = a => e.target.closest('[data-' + a + ']'); let b;
  if (q('menu')) return document.body.classList.toggle('menu');
  if (e.target.closest('.mm a')) document.body.classList.remove('menu');
  if (b = q('lang')) { LANG = b.dataset.lang; localStorage.setItem('kaieder_web_lang', LANG); return pinta(); }
  if (b = q('tg')) { st.tg = +b.dataset.tg; st.ti = 2; return pinta(); }
  if (b = q('tp')) return toIr(st.ti + +b.dataset.tp);
  if (b = q('ti')) return toIr(+b.dataset.ti, true);
  if (b = q('baja')) return papelA(b.dataset.baja, false);
  if (b = q('envia')) return papelA(b.dataset.envia, true);
  if (b = q('in')) return insIr(+b.dataset.in === insN ? -1 : +b.dataset.in);
  if (insN >= 0 && e.target.closest('#mapa')) return insIr(-1);
  if (b = q('hs')) { st.hs = b.dataset.hs; return pinta(); }
  if (b = q('hd')) { st.hd = +b.dataset.hd; return pinta(); }
  if (b = q('ct')) { st.ctemp = b.dataset.ct; st.cun = st.cfoto = null; return pinta(); }
  if (b = q('ce')) { st.cedad = b.dataset.ce; return pinta(); }
  if (b = q('cu')) { cuFoto(b.dataset.cu); if (b.closest('.esp')) return; cuAbre(b.dataset.cu, true); }
  if (b = q('cun')) return cuAbre(b.dataset.cun);
  if (b = q('mes')) { st.mes += +b.dataset.mes; return pinta(); }
  if (b = q('ev')) { const l = $('#ev-' + b.dataset.ev); $$('.cal li').forEach(x => x.classList.toggle('on', x === l)); return l.scrollIntoView({ behavior: QUIETO ? 'auto' : 'smooth', block: 'center' }); }
  if (b = q('npas')) { st.pas = !st.pas; b.setAttribute('aria-expanded', st.pas); $('#pas').hidden = !st.pas; return; }
  if (q('nmas')) { st.nmax += 12; return $('#nres').innerHTML = nLista(); }
  if (b = q('rp')) return recIr(st.rec + +b.dataset.rp);
  if (b = q('re')) return recIr(+b.dataset.re);
  if (b = q('plan')) { st.cuota = b.dataset.plan; pinta(); return $('#datos').scrollIntoView({ behavior: QUIETO ? 'auto' : 'smooth' }); }
  if (b = q('r')) { const k = b.dataset.r, v = b.dataset.v; st.res[k] = k === 'day' || k === 'pax' ? +v : v; if (k === 'day') st.res.hora = null;
    const g = Object.fromEntries(['rn', 'rt'].map(i => [i, $('#' + i).value])); pinta(); for (const i in g) $('#' + i).value = g[i]; }
});
const MOV = v => /^[67]\d{8}$/.test(v.replace(/\s/g, '')), MAIL = v => /^\S+@\S+\.\S+$/.test(v.trim());
document.addEventListener('submit', e => {
  e.preventDefault(); const f = e.target, k = f.dataset.form, v = i => $('#' + i).value.trim(), mal = t => { $('.err', f).textContent = t; };
  const dem = ' En esta propuesta todavía no llega al club.';
  if (k === 'reserva') { const R = st.res, d = addD(HOY, R.day); if (!R.hora) return mal('Elige una hora.'); if (!v('rn')) return mal('Escribe tu nombre.'); if (!MOV(v('rt'))) return mal('Escribe un móvil de 9 cifras.');
    st.ok.reserva = 'Mesa para ' + R.pax + ', ' + DIA[d.getDay()] + ' ' + d.getDate() + ' de ' + MES[d.getMonth()] + ' a las ' + R.hora + ', en ' + R.zona.toLowerCase() + '.' + dem; }
  if (k === 'socio') { if (!v('sn')) return mal('Escribe tu nombre y apellidos.'); if (!MOV(v('st'))) return mal('Escribe un móvil de 9 cifras.'); if (!MAIL(v('se'))) return mal('Escribe un email válido.'); if (!$('#sp').checked) return mal('Acepta la política de privacidad para continuar.'); st.ok.socio = 'Así se vería al enviar la solicitud.' + dem; }
  if (k === 'mensaje') { if (!v('mn')) return mal('Escribe tu nombre.'); if (!MAIL(v('mc')) && !/^[6789]\d{8}$/.test(v('mc').replace(/\s/g, ''))) return mal('Escribe un email o un teléfono válido.'); if (!v('mt')) return mal('Escribe tu mensaje.'); st.ok.mensaje = 'Así se vería al enviar el mensaje.' + dem; }
  pinta();
});
if (window.NUEVA) NUEVA();
pinta();
espera().then(() => setTimeout(() => $('#telon').className = '', 350));
