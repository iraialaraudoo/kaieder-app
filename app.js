/* =========================================================
   Kai Eder · App de socios (prototipo funcional)
   Todo funciona en el navegador y se guarda en este móvil.
   ========================================================= */
const $ = (s, r = document) => r.querySelector(s);
const app = $('#app');
const KEY = 'kaieder_app_v2';

/* ---------- estado guardado ---------- */
let MI_AP = 'Basterra';
const S = Object.assign({ logged: false, lang: 'es', reservas: [], inscripciones: [], seeded: false, gestion: {} }, JSON.parse(localStorage.getItem(KEY) || '{}'));
const save = () => localStorage.setItem(KEY, JSON.stringify(S));
/* ?demo en la dirección entra directamente (útil para enseñarla en la reunión) */
if (/[?&]demo\b/.test(location.search)) S.logged = true;
/* ?nuevo en la dirección empieza de cero (borra los datos de este móvil) */
if (/[?&]nuevo\b/.test(location.search)) { localStorage.removeItem(KEY); location.replace(location.pathname + '#/bienvenida'); }

/* ---------- tu cuenta (si te has registrado) ---------- */
const COLORES = ['#0C3A6D', '#F05A28', '#2FB36B', '#7A5AF8', '#C98A00', '#D6457A'];
const iniciales = n => n.trim().split(/\s+/).slice(0, 2).map(w => w[0].toUpperCase()).join('');
const edadDe = nac => { const [d, m, y] = nac.split('/').map(Number); const h = new Date(); let e = h.getFullYear() - y; if (h.getMonth() < m - 1 || (h.getMonth() === m - 1 && h.getDate() < d)) e--; return e; };
const fechaOk = nac => { const mm = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(nac.trim()); if (!mm) return false; const [, d, m, y] = mm.map(Number); const f = new Date(y, m - 1, d); return f.getDate() === d && f.getMonth() === m - 1 && f <= new Date() && y > 1900; };
const dniOk = v => { const m = /^(\d{8})([A-Za-z])$/.exec(v); return !!m && 'TRWAGMYFPDXBNJZSQVHLCKE'[+m[1] % 23] === m[2].toUpperCase(); };
function cargarCuenta() {
  const a = S.account; if (!a) return;
  const nombre = a.nombre + ' ' + a.apellidos, ap1 = a.apellidos.split(' ')[0];
  SOCIO = { id: 'yo', nombre, ini: iniciales(nombre), num: a.socio, tipo: a.hijos.length || a.pareja ? 'Familiar' : 'Individual', tel: a.tel };
  FAMILIA = [{ id: 'yo', nombre, ini: SOCIO.ini, rel: 'Titular', num: a.socio, edad: 40, color: COLORES[0], adulto: true }];
  if (a.pareja) FAMILIA.push({ id: 'pareja', nombre: a.pareja, ini: iniciales(a.pareja), rel: 'Pareja', num: a.socio + '-1', edad: 40, color: COLORES[1], adulto: true, invitada: true, tel: a.parejaTel });
  const adultos = FAMILIA.map(f => f.id);
  a.hijos.forEach((h, i) => FAMILIA.push({ id: 'h' + i, nombre: h.nombre, ini: iniciales(h.nombre), rel: h.sexo === 'a' ? 'Hija' : 'Hijo', num: a.socio + '-' + (i + 2), edad: edadDe(h.nac), nac: h.nac, color: COLORES[(i + 2) % COLORES.length], gestionan: adultos }));
  /* los torneos de ejemplo te muestran a ti en tu pareja de pádel */
  MI_AP = ap1;
  const sw = x => JSON.parse(JSON.stringify(x).split('Andoni Basterra').join(nombre).split('Andoni B.').join(a.nombre + ' ' + ap1[0] + '.').split('Basterra').join(ap1));
  TORNEOS = sw(TORNEOS);
}
cargarCuenta();
if (S.account && S.account.invitar) { const a = S.account; a.invitar = false; localStorage.setItem(KEY, JSON.stringify(S)); setTimeout(() => toast('SMS enviado a ' + a.pareja.split(' ')[0] + ' (··· ' + a.parejaTel.slice(-3) + ') para que active su app'), 1400); }



/* ---------- fechas ---------- */
const TODAY = new Date(); TODAY.setHours(0, 0, 0, 0);
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const fromIso = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const DN = { es: ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'], eu: ['Ig', 'Al', 'Ar', 'Az', 'Og', 'Or', 'La'] };
const DL = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const MON = { es: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'], eu: ['urt', 'ots', 'mar', 'api', 'mai', 'eka', 'uzt', 'abu', 'ira', 'urr', 'aza', 'abe'] };
const MONL = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const dn = d => DN[S.lang][d.getDay()];
const mon = d => MON[S.lang][d.getMonth()];
const rel = d => { const n = Math.round((d - TODAY) / 864e5); return n === 0 ? 'HOY' : n === 1 ? 'MAÑANA' : dn(d).toUpperCase(); };
const cap = s => s.replace(/^./, c => c.toUpperCase());

/* ---------- textos ES / EU ---------- */
const T = {
  inicio: ['Inicio', 'Hasiera'], reservas: ['Reservas', 'Erreserbak'], torneos: ['Torneos', 'Txapelketak'], restaurante: ['Restaurante', 'Jatetxea'], cuenta: ['Mi cuenta', 'Nire kontua'],
  carnet: ['Mi carnet', 'Nire txartela'], verQR: ['toca para ver tu QR', 'sakatu zure QRa ikusteko'],
  pista: ['Reservar pista', 'Pista erreserbatu'], pistaS: ['Pádel · tenis · frontón', 'Padela · tenisa · frontoia'],
  mesa: ['Reservar mesa', 'Mahaia erreserbatu'], mesaS: ['Comedor o salita', 'Jangela edo saleta'],
  heroT: ['Tu club, frente<br>a <em>la ría</em>.', 'Zure kluba,<br><em>itsasadarraren</em> parean.'], heroS: ['Deporte, familia y buena mesa.', 'Kirola, familia eta mahai ona.'],
  prox: ['Próximamente en el club', 'Laster klubean'], avisos: ['Avisos del club', 'Klubaren oharrak'], verTodo: ['Ver todo', 'Dena ikusi'],
  apuntarme: ['Apuntarme', 'Izena eman'], apuntado: ['Apuntado ✓', 'Izena emanda ✓'],
  misRes: ['Mis reservas', 'Nire erreserbak'], nueva: ['+ Nueva', '+ Berria'], proximas: ['Próximas', 'Hurrengoak'], historial: ['Historial', 'Historia'],
  tuProx: ['Próxima', 'Hurrengoa'], despues: ['Próximos días', 'Hurrengo egunak'], guardarCal: ['Guardar en calendario', 'Egutegian gorde'], cancelar: ['Cancelar', 'Ezeztatu'],
  menuDia: ['Menú del día', 'Eguneko menua'], carta: ['Carta', 'Karta'], todos: ['Todos', 'Denak'], yo: ['Yo', 'Ni']
};
const t = k => (T[k] || [k, k])[S.lang === 'eu' ? 1 : 0];

/* ---------- iconos ---------- */
const I = {
  home: '<path d="M3 11 12 4l9 7v9H3z"/>', cal: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  fork: '<path d="M6 3v8a2 2 0 0 0 2 2v8M10 3v8M14 3c2 0 3 2 3 5s-1 4-3 4v9"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M5 21c1-4 4-6 7-6s6 2 7 6"/>',
  qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 20h1M17 20h1"/>',
  court: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M12 4v16M3 12h18"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  house: '<path d="M3 11 12 4l9 7v9H3z"/><path d="M9 20v-6h6v6"/>', trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4"/>'
};
const ic = (n, w = 24) => `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${I[n]}</svg>`;

/* ---------- utilidades ---------- */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const hash = s => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
const go = r => { location.hash = r; };
let toastT;
function toast(m) { let el = $('.toast'); if (!el) { el = document.createElement('div'); el.className = 'toast'; document.body.appendChild(el); } el.textContent = m; el.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 2800); }
const av = (p, size = 40) => `<span class="av" style="width:${size}px;height:${size}px;background:${p.color};font-size:${Math.round(size * .34)}px">${p.ini}</span>`;
const tagFor = id => { const p = persona(id); return `<span class="for" style="background:${p.color}1a;color:${p.color}">${av(p, 18)}${id === 'yo' ? 'Tú' : p.nombre.split(' ')[0]}</span>`; };

/* Reservas de ejemplo la primera vez */
if (!S.seeded && !S.account) {
  S.reservas = [
    { id: 'r1', quien: 'yo', tipo: 'pista', pista: 'padel', fecha: iso(addDays(TODAY, 1)), hora: '18:00' },
    { id: 'r2', quien: 'yo', tipo: 'mesa', fecha: iso(addDays(TODAY, 3)), hora: '14:00', pax: 4, zona: 'Comedor' },
    { id: 'r5', quien: 'unai', tipo: 'clase', nombre: 'Clase de tenis', lugar: 'Tenis abajo', fecha: iso(addDays(TODAY, 4)), hora: '17:00' },
    { id: 'r3', quien: 'yo', tipo: 'pista', pista: 'tenis_abajo', fecha: iso(addDays(TODAY, 6)), hora: '10:00' },
    { id: 'r4', quien: 'yo', tipo: 'txoko', fecha: iso(addDays(TODAY, 14)), hora: '14:00', pax: 12, zona: 'Txoko Zaharra', pendiente: true },
    { id: 'h1', quien: 'yo', tipo: 'pista', pista: 'padel', fecha: iso(addDays(TODAY, -3)), hora: '18:00' },
    { id: 'h2', quien: 'yo', tipo: 'mesa', fecha: iso(addDays(TODAY, -5)), hora: '14:00', pax: 2, zona: 'Comedor' },
    { id: 'h5', quien: 'unai', tipo: 'clase', nombre: 'Clase de tenis', lugar: 'Tenis abajo', fecha: iso(addDays(TODAY, -3)), hora: '17:00' },
    { id: 'h3', quien: 'yo', tipo: 'pista', pista: 'tenis_arriba', fecha: iso(addDays(TODAY, -8)), hora: '10:00' },
    { id: 'h4', quien: 'yo', tipo: 'pista', pista: 'fronton_cub', fecha: iso(addDays(TODAY, -14)), hora: '12:00', cancelada: true }
  ];
  S.inscripciones = [{ id: 'c1', cu: 'nadar', quien: 'lucia' }];
  S.seeded = true; save();
}
const resName = r => r.tipo === 'pista' ? PISTAS.find(p => p.id === r.pista).n : r.tipo === 'mesa' ? 'Mesa · Restaurante' : r.tipo === 'clase' ? r.nombre : 'Txoko Zaharra';
const resSub = r => { const d = fromIso(r.fecha); return cap(DL[d.getDay()]) + ' · ' + r.hora + (r.tipo === 'pista' ? ' – ' + finHora(r.hora) : '') + (r.pax ? ' · ' + r.pax + ' pers.' : '') + (r.tipo === 'mesa' ? ' · ' + r.zona : '') + (r.lugar ? ' · ' + r.lugar : ''); };

/* Todo lo de la familia (reservas + inscripciones) en una lista común */
function agenda() {
  const items = S.reservas.map(r => ({ k: 'res', id: r.id, quien: r.quien || 'yo', fecha: r.fecha, hora: r.hora, n: resName(r), s: resSub(r), pend: r.pendiente, canc: r.cancelada, r }));
  for (const i of S.inscripciones) {
    if (i.ev) { const e = EVENTOS.find(x => x.id === i.ev); items.push({ k: 'ev', id: i.id, quien: i.quien, fecha: e.fecha, hora: '00:00', n: e.n, dep: e.dep, s: e.fechaTxt + (i.pareja ? ' · con ' + i.pareja.split(' ')[0] : '') + (i.cat ? ' · ' + i.cat : ''), ev: e.id }); }
    if (i.cu) { const c = CURSILLOS.find(x => x.id === i.cu); items.push({ k: 'cu', id: i.id, quien: i.quien, fecha: c.fecha, hora: c.hora, n: c.n, s: c.h }); }
  }
  return items;
}

/* ---------- piezas comunes ---------- */
function header(opts = {}) {
  return `<header class="hdr ${opts.clear ? 'clear' : ''}">
    ${opts.back ? `<button class="back" data-act="back" aria-label="Volver">‹</button>` : `<div class="brand"><img src="img/logo.png" alt="Kai Eder"><b>Kai Eder</b></div>`}
    ${opts.title ? `<span class="sub-t">${opts.title}</span>` : ''}
    <span class="ttl"></span>
    <div class="r"><div class="lang"><button data-act="lang" data-l="es" class="${S.lang === 'es' ? 'on' : ''}">ES</button><button data-act="lang" data-l="eu" class="${S.lang === 'eu' ? 'on' : ''}">EU</button></div>
    <button class="icb" data-act="menu" aria-label="Menú">${ic('menu', 20)}</button></div></header>`;
}
function tabbar(active) {
  const tabs = [['inicio', 'home', '#/inicio'], ['reservas', 'cal', '#/reservas'], ['torneos', 'trophy', '#/torneos'], ['restaurante', 'fork', '#/restaurante'], ['cuenta', 'user', '#/cuenta']];
  return `<nav class="tabbar">${tabs.map(([k, i, h]) => `<a href="${h}" class="${active === k ? 'on' : ''}">${ic(i, 23)}${t(k)}</a>`).join('')}</nav>`;
}
const page = (html, tab, cls = '') => `<div class="view ${tab ? '' : 'noTab'} ${cls}">${html}</div>${tab ? tabbar(tab) : ''}`;

/* =========================================================
   VISTAS
   ========================================================= */
const V = {};

/* ---------- acceso ---------- */
V.bienvenida = () => `<div class="welcome">
  <div class="bg"><img class="ph" src="img/Terraza-ria.jpg" style="object-position:35% 50%" alt=""></div>
  <div style="position:absolute;top:18px;right:18px" class="lang"><button data-act="lang" data-l="es" style="${S.lang === 'es' ? 'background:#fff;color:var(--navy)' : 'color:#fff'}">ES</button><button data-act="lang" data-l="eu" style="${S.lang === 'eu' ? 'background:#fff;color:var(--navy)' : 'color:#fff'}">EU</button></div>
  <div class="in">
    <img class="logo" src="img/logo.png" alt="Club Kai Eder">
    <div class="eyebrow" style="margin-top:22px;opacity:.85">Club Kai Eder · Plentzia</div>
    <h1>Bienvenido<br>a tu club</h1>
    <p style="font-size:15px;opacity:.85;margin-bottom:28px">Reserva pistas y mesa, apúntate a torneos y lleva tu carnet en el móvil.</p>
    <button class="btn or" data-go="#/entrar">Ya tengo cuenta</button>
    <button class="btn line" data-act="empezarActivar">Es mi primera vez · Activar cuenta</button>
    <p style="font-size:13px;text-align:center;margin-top:18px"><span style="opacity:.7">¿No eres socio?</span> <a href="https://www.kaieder.com" target="_blank" rel="noopener" style="color:#fff;font-weight:700;text-decoration:underline">Conoce el club en kaieder.com ↗</a></p>
    <p style="font-size:11px;opacity:.5;text-align:center;margin-top:8px;letter-spacing:.06em">PROTOTIPO DE PROPUESTA · DATOS DE EJEMPLO</p>
  </div></div>`;

V.entrar = () => page(`<div style="padding:16px 22px">
  <button class="back" data-go="#/bienvenida">‹</button>
  <img src="img/logo.png" style="width:56px;height:56px;border-radius:50%;box-shadow:0 0 0 1px var(--line);margin-top:22px" alt="">
  <h1 class="pageT" style="font-size:36px;margin:16px 0 6px">Hola de nuevo</h1>
  <p class="muted">Entra con tus datos de socio</p>
  <form data-form="login">
    <div class="field"><label for="u">Nº de socio o DNI</label><input id="u" autocomplete="username" placeholder="1482"></div>
    <div class="field"><label for="p">Contraseña</label><input id="p" type="password" autocomplete="current-password" placeholder="••••••••"></div>
    <div class="err" id="err"></div>
    <p style="text-align:right;font-size:14px;font-weight:600;color:var(--navy)"><a data-act="olvido">¿Has olvidado tu contraseña?</a></p>
    <button class="btn nv" style="margin-top:28px" type="submit">Entrar</button>
  </form>
  <p class="muted" style="text-align:center;font-size:13px;margin-top:22px">Prototipo: escribe cualquier número y contraseña</p>
  <p class="muted" style="text-align:center;font-size:13px;margin-top:22px">¿Es tu primera vez? <a data-act="empezarActivar" style="color:var(--orange);font-weight:700">Activar mi cuenta</a></p>
</div>`);

let act = { step: 1, num: '', code: '', nombre: '', apellidos: '', pass: '', tieneHijos: null, hijos: [], pareja: '', sexo: 'o' };
const pasos = 5;
V.activar = () => {
  const s = act.step;
  const step = `<div class="pill" style="margin-top:18px;background:none;padding:0;letter-spacing:.12em">PASO ${s} DE ${pasos}</div>`;
  let body = '';
  if (s === 1) body = `${step}<h1 class="pageT" style="margin:6px 0 6px">¿Quién eres?</h1><p class="muted">Escribe tu número de socio o tu DNI. Así te encontramos en la lista del club.</p>
      <form data-form="act1"><div class="field"><label for="a1">Nº de socio o DNI</label><input id="a1" value="${esc(act.num)}" placeholder="Ej.: 1482 o 12345678Z" autocomplete="off"></div>
      <p class="muted" style="font-size:12.5px;margin-top:6px">Nº de socio: 4 cifras · DNI: 8 números y la letra</p>
      <div class="field"><label for="a1t">Tu móvil</label><input id="a1t" inputmode="tel" placeholder="600 123 456"></div>
      <div class="err" id="err"></div><p class="muted" style="font-size:13px">Te enviaremos un código por SMS a este número</p><button class="btn nv" style="margin-top:18px">Enviarme el código</button></form>`;
  else if (s === 2) body = `${step}<h1 class="pageT" style="margin:6px 0 6px">Escribe el código</h1><p class="muted">Te lo hemos enviado por SMS al ${act.tel.replace(/\d(?=\d{2})/g, '·')}.</p>
      <form data-form="act2"><div class="field"><label for="a2">Código de 6 cifras</label><input id="a2" inputmode="numeric" maxlength="6" placeholder="······" autocomplete="one-time-code" style="letter-spacing:.4em;font-size:22px;text-align:center"></div><div class="err" id="err"></div><button class="btn nv" style="margin-top:18px">Continuar</button></form>
      <p class="muted" style="font-size:13px;margin-top:16px;text-align:center"><a data-act="reenviar" style="color:var(--navy);font-weight:700">Reenviar el código</a></p>`;
  else if (s === 3) body = `${step}<h1 class="pageT" style="margin:6px 0 6px">Tus datos</h1><p class="muted">Así aparecerás en tu carnet y en los torneos.</p>
      <form data-form="act3"><div class="field"><label for="n1">Nombre</label><input id="n1" value="${esc(act.nombre)}" placeholder="Andoni" autocomplete="given-name"></div>
      <div class="field"><label for="n2">Apellidos</label><input id="n2" value="${esc(act.apellidos)}" placeholder="Basterra Uriarte" autocomplete="family-name"></div><div class="err" id="err"></div><button class="btn nv" style="margin-top:18px">Continuar</button></form>`;
  else if (s === 4) body = `${step}<h1 class="pageT" style="margin:6px 0 6px">Crea tu contraseña</h1><p class="muted">Solo la sabrás tú, ni el club la conoce. La usarás si cambias de móvil.</p>
      <form data-form="act4"><div class="field"><label for="p1">Contraseña</label><input id="p1" type="password" autocomplete="new-password" placeholder="Mínimo 8 caracteres y un número"></div>
      <div class="field"><label for="p2">Repite la contraseña</label><input id="p2" type="password" autocomplete="new-password"></div><div class="err" id="err"></div><button class="btn nv" style="margin-top:18px">Continuar</button></form>`;
  else {
    const hijoForm = `<form data-form="hijo" class="hform"><div class="row" style="margin-bottom:4px">${[['o', 'Hijo'], ['a', 'Hija']].map(([k, n]) => `<button type="button" class="chip sm ${act.sexo === k ? 'on' : ''}" data-act="sexo" data-v="${k}">${n}</button>`).join('')}</div>
      <div class="field" style="margin-top:8px"><label for="h1">Nombre y apellidos</label><input id="h1" placeholder="Unai ${esc(act.apellidos)}"></div>
      <div class="field"><label for="h2">Fecha de nacimiento</label><input id="h2" inputmode="numeric" maxlength="10" data-mask="fecha" placeholder="dd/mm/aaaa"></div><div class="err" id="errh"></div>
      <button class="btn gh" style="margin-top:12px">+ Añadir ${act.sexo === 'a' ? 'hija' : 'hijo'}</button></form>`;
    body = `${step}<h1 class="pageT" style="margin:6px 0 6px">Tu familia en el club</h1><p class="muted">Si tienes hijos, añádelos para poder apuntarlos a cursillos y torneos desde tu app.</p>
      <div class="k nv">¿Tienes hijos que usen el club?</div>
      <div class="row">${[['si', 'Sí'], ['no', 'No']].map(([k, n]) => `<button class="chip ${act.tieneHijos === k ? 'on' : ''}" data-act="tieneHijos" data-v="${k}">${n}</button>`).join('')}</div>
      ${act.tieneHijos === 'si' ? `${act.hijos.map((h, i) => `<div class="person" style="margin-top:10px">${av({ ini: iniciales(h.nombre), color: COLORES[(i + 2) % COLORES.length] })}<div style="flex:1"><b>${esc(h.nombre)}</b><div class="muted" style="font-size:12.5px">${h.sexo === 'a' ? 'Hija' : 'Hijo'} · ${edadDe(h.nac)} años</div></div><button data-act="quitarHijo" data-v="${i}" style="color:var(--muted);font-size:20px" aria-label="Quitar">×</button></div>`).join('')}
        <div class="addbox">${hijoForm}</div>` : ''}
      ${act.tieneHijos === 'si' ? `<div class="k nv">¿Quieres que tu pareja también vea a vuestros hijos? <span style="color:var(--muted);font-weight:600;letter-spacing:0;text-transform:none">· opcional</span></div>
      <div class="pareja-info">Si tu pareja también es socia en tu cuota, puede tener <b>su propia app</b> y ver lo mismo que tú de vuestros hijos: sus cursillos, torneos y reservas. Cualquiera de los dos podrá apuntarlos. Le enviaremos un SMS para que active su cuenta.</div>
      <div class="row" style="margin-top:10px">${[['no', 'No, solo yo'], ['si', 'Sí, añadir a mi pareja']].map(([k, n]) => `<button class="chip ${(act.conPareja || 'no') === k ? 'on' : ''}" data-act="conPareja" data-v="${k}">${n}</button>`).join('')}</div>
      ${act.conPareja === 'si' ? `<div class="field"><label for="pa">Nombre y apellidos de tu pareja</label><input id="pa" value="${esc(act.pareja || '')}" placeholder="Ej.: Nerea Aguirre Larrea" autocomplete="off"></div>
      <div class="field"><label for="pt">Su móvil (para enviarle el SMS)</label><input id="pt" inputmode="tel" value="${esc(act.parejaTel || '')}" placeholder="600 123 456" autocomplete="off"></div>` : ''}` : ''}
      <div class="err" id="err"></div>
      <button class="btn or" style="margin-top:18px" data-act="actFin">Entrar en la app</button>`;
  }
  return page(`<div style="padding:16px 22px 30px"><button class="back" data-act="actBack">‹</button>
    <div style="display:flex;gap:6px;margin-top:20px">${[...Array(pasos)].map((_, i) => `<i style="flex:1;height:4px;border-radius:9px;background:${i < s ? 'var(--navy)' : 'var(--line)'}"></i>`).join('')}</div>${body}</div>`);
};
function keepPareja() { if ($('#pa')) { act.pareja = $('#pa').value; act.parejaTel = $('#pt').value; } }
function smsSimulado(code) {
  $('#sms')?.remove();
  const el = document.createElement('div'); el.id = 'sms'; el.className = 'sms';
  el.innerHTML = `<div style="display:flex;justify-content:space-between;font-size:11.5px;opacity:.7;margin-bottom:3px"><b>MENSAJES</b><span>ahora</span></div><b>Kai Eder</b><div>Tu código para activar la app es <b>${code}</b>. No lo compartas con nadie.</div>`;
  document.body.appendChild(el); setTimeout(() => el.classList.add('show'), 50); setTimeout(() => { el.classList.remove('show'); setTimeout(() => el.remove(), 500); }, 9000);
}

/* ---------- inicio ---------- */
V.inicio = () => page(`
  <div class="hero">
    <div class="bg"><img class="ph" id="heroimg" src="img/Terraza-ria.jpg" alt="Terraza del club sobre la ría"></div>
    ${header({ clear: true })}
    <div class="txt"><div class="eyebrow">Plentzia · desde 1963</div><h1 style="margin:10px 0 10px">${t('heroT')}</h1><p style="opacity:.9">${t('heroS')}</p></div>
  </div>
  <div class="qgrid">
    <button class="q card" data-act="carnet"><div class="ic">${ic('qr')}</div><div style="flex:1"><b>${t('carnet')}</b><span>Socio ${SOCIO.num} · ${t('verQR')}</span></div><span style="font-size:22px;opacity:.7">›</span></button>
    <button class="q" data-go="#/pista"><div class="ic">${ic('court')}</div><b>${t('pista')}</b><span>${t('pistaS')}</span></button>
    <button class="q" data-go="#/mesa"><div class="ic">${ic('fork')}</div><b>${t('mesa')}</b><span>${t('mesaS')}</span></button>
  </div>
  <div class="pad">
    ${EVENTOS.length ? `<div style="display:flex;justify-content:space-between;align-items:center;margin:26px 0 10px"><span class="k" style="margin:0">${t('prox')}</span><a data-go="#/torneos/proximos" style="font-size:13px;font-weight:700;color:var(--navy)">${t('verTodo')}</a></div>
    ${EVENTOS.map(evRow).join('')}` : ''}
    <div class="k">${t('avisos')}</div>
    ${AVISOS.map(a => `<div class="notice"><i></i><div><b>${a.t}</b><div>${a.d}</div></div></div>`).join('')}
  </div>`, 'inicio');

const depTag = d => `<span class="dep dep-${d.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()}">${d.toUpperCase()}</span>`;
function evRow(e) {
  const d = fromIso(e.fecha), ins = S.inscripciones.filter(i => i.ev === e.id);
  return `<button class="evrow" data-go="#/evento/${e.id}"><div class="im"><img class="ph" src="${e.img}" alt=""><div class="d"><b>${d.getDate()}</b><span>${mon(d)}</span></div></div>
    <div class="tx">${depTag(e.dep)}<b>${e.n}</b><span class="muted" style="font-size:12.5px">${e.corto}</span><span class="go ${ins.length ? 'ok' : ''}">${ins.length ? ins.map(i => i.quien === 'yo' ? 'Tú' : persona(i.quien).nombre.split(' ')[0]).join(', ') + ' ✓' : t('apuntarme')}</span></div></button>`;
}

/* ---------- torneos ---------- */
let tz = { tab: 'juego', dep: 'Todos' };
V.torneos = arg => {
  if (arg === 'proximos') { tz.tab = 'prox'; history.replaceState(null, '', '#/torneos'); }
  const deps = ['Todos', 'Pádel', 'Tenis', 'Frontón'];
  const fil = x => tz.dep === 'Todos' || x.dep === tz.dep;
  const mio = TORNEOS.find(x => x.estado === 'juego' && x.proximo);
  let body = '';
  if (tz.tab === 'prox') {
    const mias = S.inscripciones.filter(i => i.ev && fil(EVENTOS.find(e => e.id === i.ev)));
    body = (mias.length ? '<div class="k" style="margin-top:0">Tus inscripciones</div>' + mias.map(i => { const e = EVENTOS.find(x => x.id === i.ev), d = fromIso(e.fecha), p = persona(i.quien);
        return '<button class="insc" data-go="#/evento/' + e.id + '"><div class="dt" style="background:' + p.color + '1a;color:' + p.color + '"><b>' + d.getDate() + '</b><span>' + mon(d) + '</span></div><div>' + depTag(e.dep) + '<b>' + e.n + '</b><div class="s">' + e.fechaTxt + (i.pareja ? ' · con ' + i.pareja.split(' ')[0] : '') + (i.cat ? ' · ' + i.cat : '') + '</div>' + tagFor(i.quien) + '</div><span class="ok">Inscrito ✓</span></button>'; }).join('') + '<div class="k">Abiertos para apuntarse</div>' : '')
      + (EVENTOS.filter(fil).map(evRow).join('') || '<div class="empty">No hay torneos próximos de este deporte</div>');
  }
  else {
    const list = TORNEOS.filter(x => x.estado === (tz.tab === 'juego' ? 'juego' : 'fin') && fil(x));
    body = (tz.tab === 'juego' && mio && fil(mio) ? `<button class="mine" data-go="#/torneo/${mio.id}/partidos"><small>TU PRÓXIMO PARTIDO · ${mio.proximo.ronda.toUpperCase()}</small><div style="font-size:13px;opacity:.85;margin-top:3px">${mio.proximo.cuando}</div><div class="vs"><b>${mio.proximo.a}</b><span class="serif" style="font-size:18px;color:#FFB59A">vs</span><b>${mio.proximo.b}</b></div></button><div class="k">${tz.tab === 'juego' ? 'En juego' : ''}</div>` : '')
      + (list.map(x => `<button class="tc" data-go="#/torneo/${x.id}"><div class="im"><img class="ph" src="${x.img}" alt=""></div><div class="tx">${depTag(x.dep)}<b>${x.n}</b><span class="muted" style="font-size:12px">${x.corto}</span><br><span class="st ${x.estado === 'juego' ? 'live' : 'end'}">${x.estado === 'juego' ? '● EN JUEGO' : 'TERMINADO'}</span></div></button>`).join('') || '<div class="empty">No hay torneos aquí ahora mismo</div>');
  }
  return page(header() + `<div class="pad"><h1 class="pageT" style="margin-top:16px">${t('torneos')}</h1>
    <div class="seg">${[['juego', 'En juego'], ['prox', 'Próximos'], ['fin', 'Terminados']].map(([k, n]) => `<button class="${tz.tab === k ? 'on' : ''}" data-act="tzTab" data-v="${k}">${n}</button>`).join('')}</div>
    <div class="row" style="margin-bottom:14px">${deps.map(d => `<button class="chip sm ${tz.dep === d ? 'on' : ''}" data-act="tzDep" data-v="${d}">${d}</button>`).join('')}</div>${body}</div>`, 'torneos');
};
V.torneo = (id, sub) => {
  const x = TORNEOS.find(z => z.id === id); if (!x) return V.torneos();
  const tabs = x.tipo === 'cuadro' ? [['cuadro', 'Cuadro'], ['partidos', 'Partidos'], ['parejas', 'Parejas']] : [['partidos', 'Partidos'], ['parejas', 'Clasificación']];
  sub = tabs.some(([k]) => k === sub) ? sub : tabs[0][0];
  let body = '';
  if (sub === 'cuadro') {
    body = `<div class="br">${x.rondas.map(([rn, ms]) => `<div><div class="rh">${rn.toUpperCase()}</div><div class="rd">${ms.map(([a, b, sa, sb, w, when]) => {
      const me = a === MI_AP || b === MI_AP;
      const line = (n, sc, win, mine) => `<div class="${mine ? 'mee' : win === true ? 'w' : win === false ? 'l' : ''} ${/Ganador/.test(n) ? 'p' : ''}"><span>${n}</span><span>${sc}</span></div>`;
      return `<div class="m ${me ? 'me' : ''}">${line(a, sa, w ? w === 1 : null, a === MI_AP)}${line(b, sb, w ? w === 2 : null, b === MI_AP)}${when ? `<div class="p" style="font-size:10px;justify-content:center">${when}</div>` : ''}</div>`;
    }).join('')}</div></div>`).join('')}</div><p class="muted" style="font-size:12px;margin-top:6px">● En naranja, tu pareja · cada pareja aparece con el apellido del primer jugador</p>`;
  } else if (sub === 'partidos') {
    body = x.partidos.map(([dia, ms]) => `<div class="dayh">${dia}</div>${ms.map(([h, a, b, sa, sb, w, me]) => `<div class="match ${me ? 'me' : ''}"><div class="t"><span>${h}</span><span style="color:${w ? 'var(--green)' : me ? 'var(--orange)' : 'var(--muted)'}">${w ? 'Final' : me ? 'Tu partido' : 'Pendiente'}</span></div>
      <div class="pl ${w === 1 ? 'win' : w === 2 ? 'lose' : ''}"><span>${a}</span><span class="sc">${sa ? sa.map(n => `<span>${n}</span>`).join('') : '<span>–</span>'}</span></div>
      <div class="pl ${w === 2 ? 'win' : w === 1 ? 'lose' : ''}"><span>${b}</span><span class="sc">${sb ? sb.map(n => `<span>${n}</span>`).join('') : '<span>–</span>'}</span></div></div>`).join('')}`).join('');
  } else {
    const n = x.parejas.length;
    body = `<div class="muted" style="font-size:13px;margin-bottom:8px">${x.tipo === 'cuadro' ? n + ' parejas · eliminatoria' : 'Liga · 3 puntos por victoria'}</div>
      <div class="stt hd"><span>#</span><span>${/·/.test(x.parejas[0].n) ? 'PAREJA' : 'JUGADOR'}</span><span>PJ</span><span>PG</span><span>PP</span></div>
      ${x.parejas.map(p => `<div class="stt ${p.mia ? 'mia' : ''} ${p.st === 'Fuera' ? 'out' : ''}"><span class="sd">${p.s}</span><span><b>${p.n}</b>${p.mia ? '<small>Tu pareja</small>' : ''}</span><span>${p.pj}</span><span class="pg">${p.pg}</span><span>${p.pp}</span></div>`).join('')}
      <p class="muted" style="font-size:11.5px;margin-top:10px">PJ jugados · PG ganados · PP perdidos</p>`;
  }
  return page(`<div style="padding:16px 18px 0"><div style="display:flex;align-items:center;gap:12px"><button class="back" data-act="back">‹</button><span style="font-size:12px;font-weight:700;color:var(--muted);letter-spacing:.1em">${x.fechas}</span></div>
    <h1 class="pageT" style="font-size:27px;margin-top:10px">${x.n}</h1>
    <div class="seg">${tabs.map(([k, nm]) => `<button class="${sub === k ? 'on' : ''}" data-go="#/torneo/${x.id}/${k}">${nm}</button>`).join('')}</div>${body}</div>`, 'torneos');
};

/* ---------- evento (inscripción) ---------- */
V.evento = id => {
  const e = EVENTOS.find(x => x.id === id); if (!e) return V.inicio();
  const ins = S.inscripciones.filter(i => i.ev === e.id);
  return page(`<div class="ehero"><img class="ph" src="${e.img}" alt=""><button class="back" data-act="back" style="position:absolute;top:16px;left:18px;z-index:2;background:#fff">‹</button></div>
  <div class="ebody">
    <span class="pill">${ins.length ? 'YA HAY ALGUIEN DE TU FAMILIA APUNTADO' : 'INSCRIPCIÓN ABIERTA'}</span>
    <h1 class="pageT" style="margin:10px 0 6px">${e.n}</h1>
    <p class="muted" style="font-size:14px">${e.desc}</p>
    <div class="facts">
      <div class="fact"><small>CUÁNDO</small><b>${e.fechaTxt}</b></div>
      <div class="fact"><small>APÚNTATE HASTA</small><b>${e.hasta}</b><span>o hasta llenar plazas</span></div>
      <div class="fact"><small>PRECIO</small><b>${e.precio}</b><span>${e.precioTxt}</span></div>
      <div class="fact"><small>PLAZAS</small><b>${e.ocupadas + ins.length} de ${e.plazas}</b><div class="pbar"><i style="width:${Math.round((e.ocupadas + ins.length) / e.plazas * 100)}%"></i></div></div>
    </div>
    ${ins.length ? `<div class="k">Apuntados de tu familia</div>${ins.map(i => `<div class="person" style="margin-bottom:8px">${av(persona(i.quien))}<div style="flex:1"><b>${persona(i.quien).nombre}</b><div class="muted" style="font-size:12.5px">${i.pareja ? 'Con ' + i.pareja + ' · ' : ''}${i.cat || i.nivel}</div></div><button class="rep" data-act="desapuntar" data-id="${i.id}" style="color:var(--muted)">Cancelar</button></div>`).join('')}` : ''}
    <div style="margin:16px 0 120px;font-size:14px;line-height:1.9">${e.incluye.map(x => `<div>✓ ${x}</div>`).join('')}</div>
  </div>
  <div class="bar low"><button class="btn or" data-act="irApuntar" data-ev="${e.id}">${ins.length ? 'Apuntar a otra persona' : t('apuntarme')}</button></div>`);
};

let ap = { quien: 'yo', pareja: null, nivel: 'Medio', q: '', cat: null };
const puede = (e, p) => p.edad >= e.edad[0] && p.edad <= e.edad[1];
V.apuntarme = id => {
  const e = EVENTOS.find(x => x.id === id);
  const ya = S.inscripciones.filter(i => i.ev === e.id).map(i => i.quien);
  if (!puede(e, persona(ap.quien)) || ya.includes(ap.quien)) ap.quien = (FAMILIA.find(f => puede(e, f) && !ya.includes(f.id)) || FAMILIA[0]).id;
  const yo = persona(ap.quien);
  const cats = e.cats ? e.cats.filter(([, a, b]) => yo.edad >= a && yo.edad <= b).map(c => c[0]) : null;
  if (cats) ap.cat = cats[0];
  const res = ap.q.length ? SOCIOS.filter(([n, num]) => (n + num).toLowerCase().includes(ap.q.toLowerCase())).slice(0, 4) : [];
  const ini = n => n.split(' ').map(w => w[0]).join('');
  return page(header({ back: true, title: e.n }) + `<div class="pad">
    <h1 class="pageT" style="margin:16px 0 4px">${t('apuntarme')}</h1><p class="muted" style="font-size:14px">${e.fechaTxt}</p>
    <div class="k nv">¿A quién apuntas?</div>
    <div class="who">${FAMILIA.map(f => { const ok = puede(e, f) && !ya.includes(f.id); return `<button class="w ${ap.quien === f.id ? 'on' : ''} ${ok ? '' : 'off'}" data-act="apQuien" data-v="${f.id}">${av(f)}<span>${f.id === 'yo' ? t('yo') : f.nombre.split(' ')[0]}</span>${f.adulto ? '' : `<small>${f.edad} años</small>`}</button>`; }).join('')}</div>
    ${FAMILIA.some(f => !puede(e, f)) ? `<p class="muted" style="font-size:12.5px;margin-top:8px">${FAMILIA.filter(f => !puede(e, f)).map(f => f.nombre.split(' ')[0]).join(' y ')} no ${FAMILIA.filter(f => !puede(e, f)).length > 1 ? 'tienen' : 'tiene'} edad para este torneo</p>` : ''}
    ${e.pareja ? `<div class="k nv">Su pareja</div><p class="muted" style="font-size:13px;margin:-4px 0 8px">La pareja también tiene que ser socio</p>
      ${ap.pareja ? `<div class="person on">${av({ ini: ini(ap.pareja[0]), color: '#F05A28' })}<div style="flex:1"><b>${ap.pareja[0]}</b><div class="muted" style="font-size:12.5px">Socio ${ap.pareja[1]}</div></div><button data-act="quitarPareja" style="color:var(--muted);font-size:20px">×</button></div>`
      : `<div class="field" style="margin-top:0"><input id="buscar" placeholder="Buscar por nombre o nº de socio" value="${esc(ap.q)}" autocomplete="off"></div>
      <div>${res.map(([n, num]) => `<button class="person" style="margin-top:8px" data-act="elegirPareja" data-n="${n}" data-num="${num}">${av({ ini: ini(n), color: '#F05A28' })}<div><b>${n}</b><div class="muted" style="font-size:12.5px">Socio ${num}</div></div></button>`).join('')}</div>`}` : ''}
    ${cats ? `<div class="k nv">Categoría</div><div class="row">${e.cats.map(([c]) => `<span class="chip ${c === ap.cat ? 'on' : 'off'}">${c}</span>`).join('')}</div>`
      : `<div class="k nv">Nivel</div><div class="row">${['Iniciación', 'Medio', 'Avanzado'].map(n => `<button class="chip ${ap.nivel === n ? 'on' : ''}" data-act="nivel" data-v="${n}">${n}</button>`).join('')}</div>`}
    <div class="sum"><span>Jugador</span><b>${yo.nombre}</b><span>Cuándo</span><b>${e.fechaTxt}</b><span>Precio</span><b>${e.precio} · cargo en cuota</b></div>
    <div class="err" id="err" style="margin-bottom:120px"></div>
  </div><div class="bar low"><button class="btn nv" data-act="confirmarEvento" data-ev="${e.id}">Confirmar inscripción</button></div>`);
};

/* ---------- reservas (de toda la familia) ---------- */
let resTab = 'prox', resWho = 'todos';
V.reservas = () => {
  const now = iso(TODAY), all = agenda().filter(i => resWho === 'todos' || i.quien === resWho);
  const prox = all.filter(i => i.fecha >= now && !i.canc).sort((a, b) => (a.fecha + a.hora).localeCompare(b.fecha + b.hora));
  const hist = all.filter(i => i.fecha < now || i.canc).sort((a, b) => (b.fecha + b.hora).localeCompare(a.fecha + a.hora));
  const p = resWho !== 'todos' && resWho !== 'yo' ? persona(resWho) : null;
  const dtc = q => { const c = persona(q).color; return q === 'yo' ? '' : `style="background:${c}1a;color:${c}"`; };
  const action = i => i.pend ? '<span class="pill" style="text-align:center;line-height:1.2">Pendiente<br>del club</span>'
    : i.k === 'ev' ? `<button class="rep" data-go="#/evento/${i.ev}">Ver</button>`
    : i.k === 'cu' ? `<button class="rep" style="color:var(--muted)" data-act="cuBaja" data-id="${i.id}">Baja</button>`
    : `<button class="rep" data-act="cancelar" data-id="${i.id}" style="color:var(--muted)">${t('cancelar')}</button>`;
  const row = i => { const d = fromIso(i.fecha); return `<div class="it"><div class="dt" ${dtc(i.quien)}><b>${d.getDate()}</b><span>${mon(d)}</span></div><div>${i.dep ? depTag(i.dep) : ''}<b class="t">${i.n}</b><div class="s">${i.s}</div>${resWho === 'todos' ? tagFor(i.quien) : ''}</div>${action(i)}</div>`; };
  let body = '';
  if (resTab === 'prox') {
    if (!prox.length) body = `<div class="empty">No hay reservas próximas.<br><br><button class="btn or" data-act="nueva">Hacer una reserva</button></div>`;
    else {
      const n = prox[0], d = fromIso(n.fecha);
      body = `<div class="next" ${n.k === 'res' && !n.pend ? `data-act="cancelar" data-id="${n.id}" style="cursor:pointer"` : ''}><div class="bigdate"><small>${rel(d)}</small><b>${d.getDate()}</b><span>${dn(d)} · ${mon(d)}</span></div>
        <div><div class="k" style="margin:0;color:#A9C0DD;font-size:11px">${t('tuProx')}</div><div class="serif" style="font-size:26px;line-height:1.05;margin:4px 0 2px">${n.n}</div><div style="font-size:14px;opacity:.9">${n.k === 'res' && n.r.tipo === 'pista' ? n.hora + ' – ' + finHora(n.hora) : n.k === 'ev' ? n.s.split(' · ')[0] : n.hora}</div>${resWho === 'todos' ? `<span class="for" style="background:rgba(255,255,255,.14);color:#fff">${av(persona(n.quien), 18)}${n.quien === 'yo' ? 'Tú' : persona(n.quien).nombre.split(' ')[0]}</span>` : ''}</div>
        </div>
        ${prox.length > 1 ? `<div class="k">${t('despues')}</div><div class="list">${prox.slice(1).map(row).join('')}</div>` : ''}`;
    }
  } else {
    const jugados = hist.filter(i => i.k === 'res' && i.r.tipo === 'pista' && !i.canc).length;
    body = `<div style="display:flex;gap:10px;margin-bottom:4px"><div style="flex:1;background:var(--cream);border-radius:16px;padding:12px 14px"><div class="serif" style="font-size:28px;color:var(--navy);line-height:1">${jugados}</div><div class="muted" style="font-size:12.5px">partidos jugados</div></div><div style="flex:1;background:var(--cream);border-radius:16px;padding:12px 14px"><div class="serif" style="font-size:28px;color:var(--navy);line-height:1">Pádel</div><div class="muted" style="font-size:12.5px">pista favorita</div></div></div>
      <div class="list past">${hist.map(i => { const d = fromIso(i.fecha); return `<div class="it"><div class="dt"><b>${d.getDate()}</b><span>${mon(d)}</span></div><div><b class="t" style="${i.canc ? 'text-decoration:line-through;color:var(--muted)' : ''}">${i.n}</b><div class="s">${i.s}</div>${resWho === 'todos' ? tagFor(i.quien) : ''}</div>${i.canc ? '<span class="muted" style="font-size:11.5px;font-weight:700">Cancelada</span>' : i.k === 'res' && i.r.tipo !== 'clase' ? `<button class="rep" data-act="repetir" data-id="${i.id}">Repetir</button>` : '<span></span>'}</div>`; }).join('') || '<div class="empty">Aún no hay historial</div>'}</div>`;
  }
  return page(header() + `<div class="pad"><div style="display:flex;justify-content:space-between;align-items:center;margin-top:18px"><h1 class="pageT">${t('misRes')}</h1><button class="chip on" style="background:var(--orange);border-color:var(--orange);font-weight:700" data-act="nueva">${t('nueva')}</button></div>
    <div class="seg"><button class="${resTab === 'prox' ? 'on' : ''}" data-act="resTab" data-v="prox">${t('proximas')}</button><button class="${resTab === 'hist' ? 'on' : ''}" data-act="resTab" data-v="hist">${t('historial')}</button></div>
    <div class="whof"><button class="wc all ${resWho === 'todos' ? 'on' : ''}" data-act="resWho" data-v="todos">${t('todos')}</button>${FAMILIA.filter(f => f.id === 'yo' || !f.adulto).map(f => `<button class="wc ${resWho === f.id ? 'on' : ''}" data-act="resWho" data-v="${f.id}">${av(f, 24)}${f.id === 'yo' ? t('yo') : f.nombre.split(' ')[0]}</button>`).join('')}</div>
    ${p ? `<div class="kidc" style="background:${p.color}1a">${av(p)}<div><b>${p.nombre}</b><div style="font-size:12.5px;color:${p.color}">${p.edad} años · ${FAMILIA.filter(f => f.adulto).length > 1 ? 'lo gestionáis ' + FAMILIA.filter(f => f.adulto).map(f => f.nombre.split(' ')[0]).join(' y ') : 'lo gestionas tú'}</div></div></div>` : ''}
    ${body}${p && FAMILIA.find(f => f.adulto && f.id !== 'yo') ? `<p class="muted" style="font-size:12.5px;margin-top:10px">Si ${FAMILIA.find(f => f.adulto && f.id !== 'yo').nombre.split(' ')[0]} apunta a ${p.nombre.split(' ')[0]} a algo, también te aparece aquí, y al revés.</p>` : ''}</div>`, 'reservas');
};

/* ---------- reservar pista ---------- */
let rp = { pista: 'padel', day: 0, hora: null };
function pistaState(p, f, h) {
  if (S.reservas.some(r => r.tipo === 'pista' && r.pista === p && r.fecha === f && r.hora === h && !r.cancelada)) return 'mine';
  const d = fromIso(f), wk = d.getDay() === 0 || d.getDay() === 6, i = HORAS_PISTA.indexOf(h);
  if (d.getTime() === TODAY.getTime()) { const n = new Date(); if (+h.slice(0, 2) <= n.getHours()) return 'busy'; }
  if (p === 'padel' && !wk && (i === 8 || i === 9)) return 'busy';
  return (hash(p + f + h) % 100) < (wk ? 55 : 33) + (i >= 9 ? 12 : 0) ? 'busy' : 'free';
}
V.pista = () => {
  if (rp.day === 0 && !rp.checked) { rp.checked = true; if (HORAS_PISTA.every(h => pistaState(rp.pista, iso(TODAY), h) !== 'free')) rp.day = 1; }
  const days = [...Array(14)].map((_, i) => addDays(TODAY, i));
  const f = iso(days[rp.day]), P = PISTAS.find(p => p.id === rp.pista);
  return page(header({ back: true, title: t('pista') }) + `
    <div class="pad" style="margin-top:16px"><div class="muted" style="font-size:12px">Reservar pista</div><h1 class="pageT">${P.n}</h1><div class="muted" style="font-size:13px">${P.s} · turnos de 1 hora</div></div>
    <div class="tabs6" style="margin-top:14px">${PISTAS.map(p => `<button class="chip ${p.id === rp.pista ? 'on' : ''}" data-act="rpPista" data-v="${p.id}">${p.n}</button>`).join('')}</div>
    <div class="pad"><div class="k nv">Día</div>
    <div class="days">${days.map((d, i) => `<button class="day ${i === rp.day ? 'on' : ''}" data-act="rpDay" data-v="${i}">${i === 0 ? 'HOY' : dn(d).toUpperCase()}<b>${d.getDate()}</b></button>`).join('')}</div>
    <div class="k nv">Hora</div>
    <div class="slots">${HORAS_PISTA.map(h => { const st = pistaState(rp.pista, f, h); const on = rp.hora === h && st === 'free'; return `<button class="slot ${st === 'busy' ? 'busy' : st === 'mine' ? 'mine' : ''} ${on ? 'on' : ''}" data-act="rpHora" data-v="${h}" ${st !== 'free' ? 'disabled' : ''}>${h}<small>${on ? 'Elegida' : st === 'free' ? 'Libre' : st === 'mine' ? 'Tuya' : 'Reservado'}</small></button>`; }).join('')}</div>
    <div class="legend"><span><i style="background:var(--green-l)"></i>Libre</span><span><i style="background:#F1F2F4"></i>Reservado</span><span><i style="background:var(--navy-l)"></i>Tuya</span></div>
    ${rp.hora ? `<div class="sum"><span>Pista</span><b>${P.n}</b><span>Día</span><b>${dn(days[rp.day])} ${days[rp.day].getDate()} ${mon(days[rp.day])}</b><span>Hora</span><b>${rp.hora} – ${finHora(rp.hora)}</b></div>` : ''}
    <div style="height:110px"></div></div>
    <div class="bar">${rp.hora ? `<button class="btn or" data-act="confirmarPista">Confirmar reserva</button>` : `<div class="btn gh" style="background:#fff;pointer-events:none;color:var(--muted)">Elige una hora libre</div>`}</div>`, 'reservas');
};

/* ---------- restaurante ---------- */
let restTab = 'menu';
const deco = `<svg class="deco" viewBox="0 0 400 700" preserveAspectRatio="xMidYMid slice" fill="none" stroke="rgba(255,255,255,.3)" stroke-width="1.3" stroke-linecap="round" aria-hidden="true"><g transform="translate(14 14)"><path d="M0 8q8-8 16 0t16 0t16 0"/></g><g transform="translate(330 12)"><circle cx="24" cy="24" r="20"/><circle cx="24" cy="24" r="10"/><path d="M24 4v10M24 34v10M4 24h10M34 24h10"/></g><g transform="translate(330 640)"><path d="M0 8q8-8 16 0t16 0t16 0"/></g><g transform="translate(12 630)"><circle cx="18" cy="6" r="4"/><path d="M18 10v40M8 20h20M4 38q14 20 28 0"/></g></svg>`;
function dishes(arr) { return arr.map(x => Array.isArray(x) ? `<div class="pd">${x[0]} <span class="kid">(infantil)</span></div>` : `<div class="pd">${x}</div>`).join(''); }
V.restaurante = () => {
  const m = MENUS[TODAY.getDay()];
  const fecha = cap(DL[TODAY.getDay()]) + ', ' + TODAY.getDate() + ' de ' + MONL[TODAY.getMonth()];
  const menu = `<div class="poster">${deco}<div class="card">
      <div style="font-family:'Playfair Display',serif;font-style:italic;font-size:42px;line-height:.9">Menú</div><div style="font-family:'Playfair Display',serif;font-size:20px">del día</div>
      <div style="font-family:'Cormorant Garamond',serif;font-style:italic;font-size:15px;color:#D85A30;margin-top:4px">${fecha}</div>
      <div class="ps">Primeros</div>${dishes(m.p)}<div class="ps">Segundos</div>${dishes(m.s)}<div class="ps">Postre</div><div class="pd">${m.d}</div>
      <div style="font-family:'Playfair Display',serif;font-style:italic;font-size:32px;margin-top:12px;line-height:1">24 €</div>
      <div style="font-family:'Cormorant Garamond',serif;font-style:italic;font-size:14px;color:#D85A30">menú infantil 14 €</div>
      <div style="font-family:'Cormorant Garamond',serif;font-size:13px;color:#6b7a8f;margin-top:8px">Pan, agua y vino de la casa incluidos</div></div></div>`;
  const carta = `<div class="poster">${deco}<div class="card">
      <div style="font-family:'Playfair Display',serif;font-style:italic;font-size:42px;line-height:.9">Carta</div>
      <div style="font-family:'Cormorant Garamond',serif;font-style:italic;font-size:15px;color:#D85A30;margin-top:4px">Cocina de siempre, vistas a la ría</div>
      ${CARTA.map(([sec, items]) => `<div class="ps">${sec}</div>${items.map(([n, pr, kid, sub]) => `<div class="pd" style="margin-top:4px">${n}${kid ? ' <span class="kid">(infantil)</span>' : ''} <span class="pr">${pr}</span>${sub ? `<div style="font-style:italic;font-size:13px;color:#6b7a8f;line-height:1.1">${sub}</div>` : ''}</div>`).join('')}`).join('')}
      <div style="font-family:'Cormorant Garamond',serif;font-size:13px;color:#6b7a8f;margin-top:12px">Consulta los alérgenos a nuestro personal</div></div></div>`;
  return page(`<div class="rhero"><div class="bg"><img class="ph" src="img/Terraza-ria-1.jpg" alt=""></div>${header({ clear: true })}
    <div class="txt"><div class="eyebrow" style="opacity:.85">Abierto a todo el público</div><h1 class="serif" style="font-size:36px;margin-top:4px">${t('restaurante')}</h1></div></div>
    <div class="tabs6" style="margin-top:14px">${[['menu', t('menuDia')], ['carta', t('carta')]].map(([k, n]) => `<button class="chip ${restTab === k ? 'on' : ''}" data-act="restTab" data-v="${k}">${n}</button>`).join('')}</div>
    ${restTab === 'menu' ? menu : carta}<div style="height:100px"></div>
    <div class="bar"><button class="btn or" data-go="#/mesa">${t('mesa')}</button></div>`, 'restaurante');
};

/* ---------- reservar mesa / txoko ---------- */
let rm = { day: 0, hora: null, pax: 2, zona: 'Comedor', txoko: false };
const salitaOcupada = (f, h) => hash('salita' + f + (h < '17' ? 'c' : 'n')) % 3 === 0;
V.mesa = q => {
  rm.txoko = q === 'txoko';
  const days = [...Array(10)].map((_, i) => addDays(TODAY, i)), f = iso(days[rm.day]);
  const H = { Comida: ['13:30', '14:00', '14:30', '15:00'], Cena: ['20:30', '21:00', '21:30', '22:00'] };
  const llena = h => hash('mesa' + f + h) % 5 === 0;
  const sal = rm.hora ? salitaOcupada(f, rm.hora) : false;
  if (sal && rm.zona === 'Salita privada') rm.zona = 'Comedor';
  return page(header({ back: true, title: rm.txoko ? 'Txoko' : t('mesa') }) + `<div class="pad">
    <h1 class="pageT" style="margin:16px 0 0">${rm.txoko ? 'Reservar txoko' : '¿Cuándo venís?'}</h1>
    ${rm.txoko ? '<p class="muted" style="font-size:13.5px;margin-top:4px">Para grupos · el club confirma la reserva</p>' : ''}
    <div class="k nv">1 · Día</div>
    <div class="days">${days.map((d, i) => `<button class="day ${i === rm.day ? 'on' : ''}" data-act="rmDay" data-v="${i}">${i === 0 ? 'HOY' : dn(d).toUpperCase()}<b>${d.getDate()}</b></button>`).join('')}</div>
    <div class="k nv">2 · Hora</div>
    ${Object.entries(H).map(([k, hs]) => `<div class="muted" style="font-size:12.5px;margin:${k === 'Cena' ? '10px' : '0'} 0 6px">${k}</div><div class="slots" style="grid-template-columns:repeat(4,1fr)">${hs.map(h => `<button class="slot ${llena(h) && !rm.txoko ? 'busy' : ''} ${rm.hora === h ? 'on' : ''}" data-act="rmHora" data-v="${h}">${h}</button>`).join('')}</div>`).join('')}
    <div class="k nv">3 · Personas</div>
    <div class="row">${(rm.txoko ? [6, 8, 10, 12, 15, 20] : [1, 2, 3, 4, 5, 6, 8]).map(n => `<button class="chip ${rm.pax === n ? 'on' : ''}" data-act="rmPax" data-v="${n}">${n}${n === 8 && !rm.txoko ? '+' : ''}</button>`).join('')}</div>
    ${rm.txoko ? '' : `<div class="k nv">4 · Zona</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
      <button class="zone ${rm.zona === 'Comedor' ? 'on' : ''}" data-act="rmZona" data-v="Comedor"><b>Comedor</b><small style="color:var(--green)">Disponible</small></button>
      <button class="zone ${sal ? 'off' : rm.zona === 'Salita privada' ? 'on' : ''}" data-act="rmZona" data-v="Salita privada"><b>Salita privada</b><small style="color:${sal ? 'var(--orange)' : 'var(--green)'}">${!rm.hora ? 'Elige antes la hora' : sal ? 'Ya reservada a esta hora' : 'Disponible'}</small></button>
    </div>`}
    <div class="field"><label for="nota">Algo que debamos saber (opcional)</label><input id="nota" placeholder="Trona, celebración…"></div>
    <div style="height:110px"></div></div>
    <div class="bar">${rm.hora ? `<button class="btn or" data-act="confirmarMesa">Confirmar · ${dn(days[rm.day])} ${days[rm.day].getDate()}, ${rm.hora}, ${rm.pax} pers.</button>` : `<div class="btn gh" style="background:#fff;pointer-events:none;color:var(--muted)">Elige día y hora</div>`}</div>`, rm.txoko ? 'reservas' : 'restaurante');
};

/* ---------- confirmación ---------- */
let done = { t: '', s: '', dest: 'reservas' };
V.hecho = () => page(`<div class="done"><div class="ok">✓</div><h1 class="pageT">${done.t}</h1><p class="muted" style="margin:10px 0 26px;font-size:15px">${done.s}</p>
  ${done.dest === 'torneos' ? '<button class="btn nv" data-act="verTorneos">Ver mis torneos</button>' : '<button class="btn nv" data-act="verReservas">Ver en Reservas</button>'}<button class="btn gh" style="margin-top:10px" data-go="#/inicio">Volver al inicio</button></div>`, 'reservas');

/* ---------- cursillos ---------- */
let cu = { temp: 'Verano' };
V.cursillos = () => page(header({ back: true, title: 'Cursillos y clases' }) + `<div class="pad">
  <h1 class="pageT" style="margin:16px 0 4px">Cursillos y clases</h1><p class="muted" style="font-size:14px">Para ti y tu familia</p>
  <div class="row" style="margin:14px 0">${['Verano', 'Invierno'].map(x => `<button class="chip ${cu.temp === x ? 'on' : ''}" data-act="cuTemp" data-v="${x}">${x}</button>`).join('')}</div>
  ${CURSILLOS.filter(c => c.temp === cu.temp).map(c => { const insc = S.inscripciones.filter(i => i.cu === c.id); return `<div class="evrow" style="cursor:default"><div class="im"><img class="ph" src="${c.img}" alt=""></div><div class="tx"><b>${c.n}</b><span class="muted" style="font-size:12.5px">${c.edad[1] >= 99 ? 'Adultos' : c.edad[0] + '–' + c.edad[1] + ' años'} · ${c.precio}</span><span class="muted" style="font-size:12px">${c.h}</span>
    ${insc.length ? `<span class="go ok">${insc.map(i => i.quien === 'yo' ? 'Tú' : persona(i.quien).nombre.split(' ')[0]).join(', ')} ✓</span>` : `<button class="go" data-act="cuInscribir" data-v="${c.id}">Inscribir</button>`}</div></div>`; }).join('')}
</div>`, 'inicio');

/* ---------- mi cuenta ---------- */
V.cuenta = () => page(header() + `<div class="pad">
  <div style="display:flex;align-items:center;gap:14px;margin-top:18px">${av(persona('yo'), 60)}<div><h1 class="pageT" style="font-size:28px">${SOCIO.nombre}</h1><div class="muted">Socio ${SOCIO.num} · ${SOCIO.tipo}</div></div></div>
  <button class="q card" style="margin-top:16px;width:100%;box-shadow:none" data-act="carnet"><div class="ic">${ic('qr')}</div><div style="flex:1"><b>${t('carnet')}</b><span>${t('verQR')}</span></div><span style="font-size:22px;opacity:.7">›</span></button>
  <div class="k">Mi familia</div>
  <div class="list">${FAMILIA.map(f => `<button class="it" style="grid-template-columns:44px 1fr auto;width:100%;text-align:left" ${f.adulto ? '' : `data-act="fichaHijo" data-v="${f.id}"`}>${av(f, 44)}<div><b class="t">${f.nombre}</b><div class="s">${f.id === 'yo' ? 'Titular · tú' : f.adulto ? f.rel + (f.app ? ' · con app' : f.invitada ? ' · invitación enviada por SMS' : '') : f.rel + ' · ' + f.edad + ' años'}</div></div>${f.adulto ? '<span></span>' : '<span class="muted" style="font-size:20px">›</span>'}</button>`).join('')}</div>
  ${S.account ? '<button class="btn gh" style="margin-top:10px" data-act="addHijoCuenta">+ Añadir hijo o hija</button>' : '<p class="muted" style="font-size:12.5px;margin-top:6px">¿Falta alguien o algo está mal? <a data-act="avisarClub" style="color:var(--navy);font-weight:700">Avisar al club</a></p>'}
  <div class="k">Ajustes</div>
  <div class="list">
    <div class="it" style="grid-template-columns:1fr auto"><div><b class="t">Idioma</b><div class="s">Castellano o euskera</div></div><div class="lang"><button data-act="lang" data-l="es" class="${S.lang === 'es' ? 'on' : ''}">ES</button><button data-act="lang" data-l="eu" class="${S.lang === 'eu' ? 'on' : ''}">EU</button></div></div>
    <div class="it" style="grid-template-columns:1fr auto"><div><b class="t">Avisos en el móvil</b><div class="s">Recordatorios y avisos del club</div></div><span class="pill" style="background:var(--green-l);color:var(--green)">Activados</span></div>
    <div class="it" style="grid-template-columns:1fr auto"><div><b class="t">Entrar con Face ID / huella</b><div class="s">En este móvil</div></div><span class="pill" style="background:var(--green-l);color:var(--green)">Activado</span></div>
  </div>
  <button class="btn gh" style="margin:22px 0 10px;color:#C0392B" data-act="logout">Cerrar sesión</button>
  <button class="btn gh" style="margin-bottom:10px;font-size:13px;color:var(--muted)" data-act="reset">Reiniciar datos del prototipo</button>
  <p class="muted" style="font-size:11.5px;text-align:center;margin-bottom:10px">Prototipo de propuesta · no es la app oficial del club · datos de ejemplo</p>
  </div>`, 'cuenta');

/* =========================================================
   CAPAS: carnet, menú, hojas
   ========================================================= */
let qrTimer;
function qrSvg(seed) {
  const N = 25; let x = seed >>> 0; const rnd = () => (x = (x * 1664525 + 1013904223) >>> 0) / 4294967296;
  const zone = (r, c) => (r < 8 && c < 8) || (r < 8 && c > N - 9) || (r > N - 9 && c < 8);
  let p = '';
  for (const [a, b] of [[0, 0], [0, N - 7], [N - 7, 0]]) p += `<path d="M${b} ${a}h7v7h-7zM${b + 1} ${a + 1}v5h5v-5zM${b + 2} ${a + 2}h3v3h-3z" fill-rule="evenodd"/>`;
  for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) { if (zone(r, c)) continue; if (rnd() < .47) p += `<rect x="${c}" y="${r}" width="1" height="1"/>`; }
  return `<svg viewBox="-1 -1 ${N + 2} ${N + 2}" shape-rendering="crispEdges"><g fill="#0C3A6D">${p}</g></svg>`;
}
function openCarnet() {
  const el = document.createElement('div'); el.className = 'overlay'; el.id = 'carnet';
  el.innerHTML = `<div class="frame"><div class="passbg"><img class="ph" src="img/01_club.jpg" alt=""></div>
    <div class="pass"><div style="display:flex;align-items:center;gap:12px;position:relative;z-index:1"><img src="img/logo.png" style="width:46px;height:46px;border-radius:50%;background:#fff;padding:2px" alt=""><div><div class="serif" style="font-size:20px">Club Kai Eder</div><div style="font-size:11px;letter-spacing:.2em;opacity:.7">PLENTZIA · 1963</div></div></div>
    <div class="qrw"><div id="qr"></div><div class="wave"></div></div>
    <div style="display:flex;justify-content:center;align-items:center;gap:8px;position:relative;z-index:1;font-size:13px;font-weight:600"><span class="ring" id="ring"><i></i></span>Código en directo</div>
    <div style="text-align:center;position:relative;z-index:1;margin-top:14px"><div class="serif" style="font-size:26px">${SOCIO.nombre}</div><div style="font-size:13.5px;opacity:.8;margin-top:2px">Socio nº ${SOCIO.num} · ${SOCIO.tipo}</div></div></div>
    <button class="xbtn" data-act="closeCarnet" aria-label="Cerrar">×</button></div>`;
  document.body.appendChild(el);
  const tick = () => {
    const now = Date.now(), win = Math.floor(now / 30000), left = 30 - Math.floor((now % 30000) / 1000);
    const q = $('#qr'); if (!q) return clearInterval(qrTimer);
    if (q.dataset.win != win) { q.innerHTML = qrSvg(hash(SOCIO.num) ^ win); q.dataset.win = win; }
    $('#ring').style.background = `conic-gradient(var(--orange) 0 ${left / 30 * 100}%, rgba(255,255,255,.2) 0 100%)`;
  };
  tick(); qrTimer = setInterval(tick, 1000);
}
function openMenu() {
  const it = (h, n, s) => `<button class="mi" data-go="${h}"><div><div class="serif">${n}</div>${s ? `<small>${s}</small>` : ''}</div><span style="opacity:.5;font-size:20px">›</span></button>`;
  const el = document.createElement('div'); el.className = 'menuv'; el.id = 'menu';
  el.innerHTML = `<div class="panel"><div style="display:flex;justify-content:space-between;align-items:center"><div class="brand"><img src="img/logo.png" alt=""><b>Kai Eder</b></div><button class="icb" style="background:rgba(255,255,255,.14);color:#fff;font-size:22px" data-act="closeMenu">×</button></div>
    <div style="display:flex;align-items:center;gap:12px;margin:18px 0 4px;background:rgba(255,255,255,.08);border-radius:18px;padding:12px 14px">${av(persona('yo'), 44)}<div><b>${SOCIO.nombre}</b><div style="font-size:12.5px;color:#A9C0DD">Socio ${SOCIO.num} · ${SOCIO.tipo}</div></div></div>
    ${it('#/cursillos', 'Cursillos y clases', 'Para ti y tu familia')}${it('#/torneos', 'Torneos', 'Cuadros, partidos y resultados')}${it('#/instalaciones', 'Instalaciones y horarios')}${it('#/cuenta', 'Mi familia', 'Socios de tu cuota')}${it('#/contacto', 'Contacto', 'Llamar o escribir al club')}
    <div style="margin-top:auto;padding-top:24px;display:flex;justify-content:space-between;align-items:center;font-size:14px"><div class="lang" style="border-color:rgba(255,255,255,.4)"><button data-act="lang" data-l="es" style="${S.lang === 'es' ? 'background:#fff;color:var(--navy)' : ''}">ES</button><button data-act="lang" data-l="eu" style="${S.lang === 'eu' ? 'background:#fff;color:var(--navy)' : ''}">EU</button></div><button data-go="#/cuenta" style="opacity:.75">Ajustes</button><button data-act="logout" style="color:#FFB59A;font-weight:600">Cerrar sesión</button></div></div>`;
  document.body.appendChild(el);
}
function sheet(html) {
  const el = document.createElement('div'); el.className = 'sheetw'; el.id = 'sheet';
  el.innerHTML = `<div class="shade" data-act="closeSheet"></div><div class="sheet"><div class="grab"></div>${html}</div>`;
  document.body.appendChild(el);
}
const closeLayers = () => { ['#carnet', '#menu', '#sheet'].forEach(s => $(s)?.remove()); clearInterval(qrTimer); };

/* ---------- páginas sencillas del menú ---------- */
const ICI = {
  gym: '<path d="M6 7v10M18 7v10M3 9v6M21 9v6M6 12h12"/>',
  dance: '<circle cx="12" cy="4.5" r="2"/><path d="M12 7v6l-4 7M12 13l4 7M7 10l5-2 5 2"/>',
  sauna: '<path d="M8 4c-1 2 1 3 0 5M12 4c-1 2 1 3 0 5M16 4c-1 2 1 3 0 5M4 13h16v7H4z"/>',
  pingpong: '<circle cx="9" cy="10" r="6"/><path d="M13.5 14.5 20 21M19 6a2 2 0 1 0 0 .01"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M8 7h7"/>',
  tv: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M8 21h8M9 3l3 3 3-3"/>',
  music: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
  teen: '<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M11 18h2"/>'
};
const HORARIOS = [['Club', 'Martes a domingo · 9:00 – 23:00'], ['Restaurante', '13:00 – 16:00 · 20:30 – 23:00'], ['Pistas y frontones', '9:00 – 22:00 · turnos de 1 hora'], ['Gimnasio y sauna', '8:00 – 22:00'], ['Piscinas', 'Junio a septiembre · 11:00 – 20:00'], ['Oficina', 'Ma a vi 10:00–13:30 · 15:30–18:30']];
let instTab = 'Deporte';
V.instalaciones = () => {
  const grupo = INSTALACIONES.find(g => g[0] === instTab) || INSTALACIONES[0];
  const tile = x => x.img
    ? `<div class="itile ${x.grande ? 'big' : ''}"><img class="ph" src="${x.img}" alt=""><div class="cap"><b>${x.n}</b><span>${x.s}</span></div></div>`
    : `<div class="itile ico"><span class="ii"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICI[x.ic]}</svg></span><b>${x.n}</b><span>${x.s}</span></div>`;
  const total = INSTALACIONES.reduce((n, g) => n + g[1].length, 0);
  return page(header({ back: true, clear: true }) + `<div class="ihero"><img class="ph" src="img/01_club.jpg" alt=""><div class="txt"><div class="eyebrow">Club Kai Eder</div><h1 class="pageT" style="color:#fff">Instalaciones</h1><span>${total} espacios para disfrutar todo el año</span></div></div>
  <div class="pad"><div class="seg">${INSTALACIONES.map(([g]) => `<button class="${instTab === g ? 'on' : ''}" data-act="instTab" data-v="${g}">${g}</button>`).join('')}<button class="${instTab === 'Horarios' ? 'on' : ''}" data-act="instTab" data-v="Horarios">Horarios</button></div>
  ${instTab === 'Horarios' ? `<div class="list card">${HORARIOS.map(([a, b]) => `<div class="it" style="grid-template-columns:1fr"><div><b class="t">${a}</b><div class="s">${b}</div></div></div>`).join('')}</div><p class="muted" style="font-size:12.5px;margin-top:10px">Horarios de ejemplo para el prototipo.</p>`
    : `<div class="igrid">${grupo[1].map(tile).join('')}</div>`}</div>`, 'inicio');
};
V.contacto = () => page(header({ back: true, title: 'Contacto' }) + `<div class="pad"><h1 class="pageT" style="margin:16px 0 16px">Contacto</h1>
  <a class="btn nv" href="tel:+34946770876">Llamar · 94 677 08 76</a><a class="btn gh" style="margin-top:10px" href="mailto:club@kaieder.net">Escribir un email</a>
  <p class="muted" style="margin-top:18px;font-size:14px">Club Kai Eder · Txurrua s/n · 48620 Plentzia, Bizkaia</p></div>`, 'inicio');

/* =========================================================
   ACCIONES
   ========================================================= */
const A = {
  back: () => history.length > 1 ? history.back() : go('#/inicio'),
  lang: el => { S.lang = el.dataset.l; save(); closeLayers(); render(); },
  menu: openMenu, closeMenu: closeLayers, carnet: openCarnet, closeCarnet: closeLayers, closeSheet: closeLayers,
  logout: () => { S.logged = false; save(); closeLayers(); go('#/bienvenida'); },
  reset: () => { localStorage.removeItem(KEY); location.hash = '#/bienvenida'; location.reload(); },
  olvido: () => toast('Te enviaríamos un código por SMS para crear una nueva'),
  avisarClub: () => toast('Se enviaría un aviso a la oficina del club'),
  empezarActivar: () => { act = { step: 1, num: '', code: '', nombre: '', apellidos: '', pass: '', tieneHijos: null, hijos: [], pareja: '', sexo: 'o', tel: '' }; go('#/activar'); render(); },
  conPareja: el => { keepPareja(); act.conPareja = el.dataset.v; render(); },
  reenviar: () => { act.code = String(Math.floor(100000 + Math.random() * 900000)); smsSimulado(act.code); },
  tieneHijos: el => { keepPareja(); act.tieneHijos = el.dataset.v; render(); },
  sexo: el => { keepPareja(); act.sexo = el.dataset.v; render(); },
  quitarHijo: el => { keepPareja(); act.hijos.splice(+el.dataset.v, 1); render(); },
  addHijoCuenta: () => sheet(`<div class="serif" style="font-size:28px;color:var(--navy)">Añadir hijo o hija</div><p class="muted" style="font-size:13.5px;margin:4px 0 6px">El club lo comprobará con tu cuota</p><form data-form="hijoCuenta"><div class="row" style="margin-top:10px"><label class="chip sm"><input type="radio" name="sx" value="o" checked> Hijo</label><label class="chip sm"><input type="radio" name="sx" value="a"> Hija</label></div><div class="field"><label for="ch1">Nombre y apellidos</label><input id="ch1"></div><div class="field"><label for="ch2">Fecha de nacimiento</label><input id="ch2" inputmode="numeric" maxlength="10" data-mask="fecha" placeholder="dd/mm/aaaa"></div><div class="err" id="errc"></div><button class="btn nv" style="margin-top:14px">Añadir</button></form>`),
  actBack: () => { if (act.step > 1) { act.step--; render(); } else go('#/bienvenida'); },
  actFin: () => {
    keepPareja();
    if (!act.tieneHijos) { $('#err').textContent = 'Dinos si tienes hijos que usen el club'; return; }
    if (act.tieneHijos === 'si' && !act.hijos.length) { $('#err').textContent = 'Añade al menos un hijo o marca "No"'; return; }
    if (act.tieneHijos !== 'si' || act.conPareja !== 'si') { act.pareja = ''; act.parejaTel = ''; }
    act.pareja = (act.pareja || '').trim(); act.parejaTel = (act.parejaTel || '').replace(/\s/g, '');
    if (act.conPareja === 'si' && act.tieneHijos === 'si' && !act.pareja) { $('#err').textContent = 'Escribe el nombre de tu pareja o elige "No, solo yo"'; return; }
    if (act.pareja && act.pareja.split(/\s+/).length < 2) { $('#err').textContent = 'Escribe nombre y apellido de tu pareja'; return; }
    if (act.pareja && !/^[67]\d{8}$/.test(act.parejaTel)) { $('#err').textContent = 'Escribe el móvil de tu pareja (9 cifras) para enviarle el SMS'; return; }
    if (!act.pareja && act.parejaTel) { $('#err').textContent = 'Escribe también el nombre de tu pareja'; return; }
    const dni = dniOk(act.num) ? act.num.toUpperCase() : null;
    S.account = { socio: dni ? String(1000 + (+act.num.slice(0, 8) % 9000)) : act.num, dni, tel: act.tel, nombre: act.nombre, apellidos: act.apellidos, pass: act.pass, pareja: act.pareja, parejaTel: act.parejaTel, invitar: !!act.pareja, hijos: act.tieneHijos === 'si' ? act.hijos : [] };
    S.reservas = []; S.inscripciones = []; S.seeded = true; S.logged = true; save();
    location.hash = '#/inicio'; location.reload();
  },
  verReservas: () => { resTab = 'prox'; resWho = 'todos'; go('#/reservas'); },
  verTorneos: () => { tz.tab = 'prox'; tz.dep = 'Todos'; go('#/torneos'); },
  resTab: el => { resTab = el.dataset.v; render(); },
  resWho: el => { resWho = el.dataset.v; render(); },
  tzTab: el => { tz.tab = el.dataset.v; render(); },
  instTab: el => { instTab = el.dataset.v; render(); },
  tzDep: el => { tz.dep = el.dataset.v; render(); },
  nueva: () => sheet(`<div class="serif" style="font-size:30px;color:var(--navy)">¿Qué quieres reservar?</div><p class="muted" style="margin:2px 0 16px;font-size:14px">Elige y te llevamos directo al calendario</p>
    <button class="opt" data-go="#/pista"><div class="ic">${ic('court')}</div><div><b>Pista</b><span>Pádel, tenis o frontón</span></div><span>›</span></button>
    <button class="opt" data-go="#/mesa"><div class="ic">${ic('fork')}</div><div><b>Mesa en el restaurante</b><span>Comedor o salita privada</span></div><span>›</span></button>
    <button class="opt" data-go="#/mesa/txoko"><div class="ic">${ic('house')}</div><div><b>Txoko</b><span>Para grupos · lo confirma el club</span></div><span>›</span></button>
    <button class="opt" data-go="#/cursillos" style="margin:0"><div class="ic">${ic('user')}</div><div><b>Clase o cursillo</b><span>Para ti o tus hijos</span></div><span>›</span></button>`),
  cancelar: el => {
    const r = S.reservas.find(x => x.id === el.dataset.id);
    sheet(`<div class="serif" style="font-size:28px;color:var(--navy)">¿Cancelar la reserva?</div><p class="muted" style="margin:6px 0 20px">${resName(r)} · ${resSub(r)}</p>
      <button class="btn nv" data-act="cancelarOk" data-id="${r.id}">Sí, cancelar</button><button class="btn gh" style="margin-top:10px" data-act="closeSheet">No, mantenerla</button>`);
  },
  cancelarOk: el => { S.reservas = S.reservas.filter(x => x.id !== el.dataset.id); save(); closeLayers(); render(); toast('Reserva cancelada. La hora vuelve a estar libre'); },
  repetir: el => { const r = S.reservas.find(x => x.id === el.dataset.id); if (r.tipo === 'pista') { rp = { pista: r.pista, day: 0, hora: null }; go('#/pista'); } else go('#/mesa'); },
  ics: el => {
    const r = S.reservas.find(x => x.id === el.dataset.id), [h, m] = r.hora.split(':').map(Number), d = fromIso(r.fecha);
    const st = new Date(d.getFullYear(), d.getMonth(), d.getDate(), h, m), en = new Date(st.getTime() + 60 * 60000);
    const f = x => x.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Kai Eder//Prototipo//ES', 'BEGIN:VEVENT', 'UID:' + r.id + '@kaieder-prototipo', 'DTSTAMP:' + f(new Date()), 'DTSTART:' + f(st), 'DTEND:' + f(en), 'SUMMARY:' + resName(r) + ' · Kai Eder', 'LOCATION:Club Kai Eder, Plentzia', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = 'reserva-kaieder.ics'; a.click();
    toast('Abriendo tu calendario…');
  },
  rpPista: el => { rp.pista = el.dataset.v; rp.hora = null; render(); },
  rpDay: el => { rp.day = +el.dataset.v; rp.hora = null; render(); },
  rpHora: el => { rp.hora = rp.hora === el.dataset.v ? null : el.dataset.v; render(); },
  confirmarPista: () => {
    const d = addDays(TODAY, rp.day), Pi = PISTAS.find(p => p.id === rp.pista);
    S.reservas.push({ id: 'r' + Date.now(), quien: 'yo', tipo: 'pista', pista: rp.pista, fecha: iso(d), hora: rp.hora }); save();
    done = { t: '¡Pista reservada!', s: `${Pi.n} · ${DL[d.getDay()]} ${d.getDate()} de ${MONL[d.getMonth()]} · ${rp.hora} – ${finHora(rp.hora)}`, dest: 'reservas' };
    rp.hora = null; go('#/hecho');
  },
  restTab: el => { restTab = el.dataset.v; render(); },
  rmDay: el => { rm.day = +el.dataset.v; rm.hora = null; render(); },
  rmHora: el => { rm.hora = el.dataset.v; render(); },
  rmPax: el => { rm.pax = +el.dataset.v; render(); },
  rmZona: el => { rm.zona = el.dataset.v; render(); },
  confirmarMesa: () => {
    const d = addDays(TODAY, rm.day);
    S.reservas.push({ id: 'r' + Date.now(), quien: 'yo', tipo: rm.txoko ? 'txoko' : 'mesa', fecha: iso(d), hora: rm.hora, pax: rm.pax, zona: rm.txoko ? 'Txoko Zaharra' : rm.zona, pendiente: rm.txoko }); save();
    done = rm.txoko ? { t: 'Solicitud enviada', s: `Txoko · ${DL[d.getDay()]} ${d.getDate()} · ${rm.hora} · ${rm.pax} personas. El club la revisará y te avisaremos.`, dest: 'reservas' }
      : { t: '¡Mesa reservada!', s: `Te esperamos el ${DL[d.getDay()]} ${d.getDate()} de ${MONL[d.getMonth()]} a las ${rm.hora} · ${rm.pax} personas · ${rm.zona}`, dest: 'reservas' };
    rm.hora = null; go('#/hecho');
  },
  irApuntar: el => { ap = { quien: 'yo', pareja: null, nivel: 'Medio', q: '', cat: null }; go('#/apuntarme/' + el.dataset.ev); },
  apQuien: el => { ap.quien = el.dataset.v; ap.pareja = null; render(); },
  elegirPareja: el => { ap.pareja = [el.dataset.n, el.dataset.num]; ap.q = ''; render(); },
  quitarPareja: () => { ap.pareja = null; render(); },
  nivel: el => { ap.nivel = el.dataset.v; render(); },
  confirmarEvento: el => {
    const e = EVENTOS.find(x => x.id === el.dataset.ev);
    if (e.pareja && !ap.pareja) { $('#err').textContent = 'Elige a su pareja para continuar'; return; }
    S.inscripciones.push({ id: 'i' + Date.now(), ev: e.id, quien: ap.quien, pareja: ap.pareja ? ap.pareja[0] : null, nivel: ap.nivel, cat: e.cats ? ap.cat : null }); save();
    const p = persona(ap.quien);
    done = { t: ap.quien === 'yo' ? '¡Apuntado!' : `¡${p.nombre.split(' ')[0]} está apuntado!`, s: `${e.n} · ${e.fechaTxt}. Lo tienes en Torneos y te avisaremos cuando salga el cuadro.`, dest: 'torneos' };
    go('#/hecho');
  },
  desapuntar: el => { S.inscripciones = S.inscripciones.filter(i => i.id !== el.dataset.id); save(); render(); toast('Inscripción cancelada'); },
  cuTemp: el => { cu.temp = el.dataset.v; render(); },
  cuInscribir: el => {
    const c = CURSILLOS.find(x => x.id === el.dataset.v);
    const ok = FAMILIA.filter(f => f.edad >= c.edad[0] && f.edad <= c.edad[1]);
    sheet(`<div class="serif" style="font-size:28px;color:var(--navy)">${c.n}</div><p class="muted" style="margin:2px 0 14px;font-size:14px">${c.h} · ${c.precio}</p><div class="k nv" style="margin-top:0">¿A quién inscribes?</div>
      ${ok.length ? ok.map(f => `<button class="person" style="margin-bottom:8px" data-act="cuOk" data-c="${c.id}" data-q="${f.id}">${av(f)}<div><b>${f.nombre}</b><div class="muted" style="font-size:12.5px">${f.id === 'yo' ? 'Tú' : f.rel + (f.adulto ? '' : ' · ' + f.edad + ' años')}</div></div></button>`).join('') : '<p class="muted">Nadie de tu familia tiene la edad de este cursillo.</p>'}
      <p class="muted" style="font-size:12.5px;margin-top:8px">Se cargará en tu cuota de socio</p>`);
  },
  cuOk: el => { S.inscripciones.push({ id: 'c' + Date.now(), cu: el.dataset.c, quien: el.dataset.q }); save(); closeLayers(); const p = persona(el.dataset.q), c = CURSILLOS.find(x => x.id === el.dataset.c); done = { t: el.dataset.q === 'yo' ? '¡Inscrito!' : `¡${p.nombre.split(' ')[0]} está inscrito/a!`, s: `${c.n} · ${c.h}. Lo verás en Reservas.`, dest: 'reservas' }; go('#/hecho'); },
  cuBaja: el => { S.inscripciones = S.inscripciones.filter(i => i.id !== el.dataset.id); save(); render(); toast('Baja realizada'); },
  fichaHijo: el => {
    const f = persona(el.dataset.v), g = S.gestion[f.id] || f.gestionan;
    sheet(`<div style="display:flex;align-items:center;gap:14px">${av(f, 56)}<div><div class="serif" style="font-size:28px;color:var(--navy);line-height:1">${f.nombre}</div><div class="muted" style="font-size:13.5px">${f.rel} · socio ${f.num}</div></div></div>
      <div class="field"><label>Fecha de nacimiento</label><input value="${f.nac || ''}" readonly></div>
      <div class="k nv">Quién ${f.rel === 'Hija' ? 'la' : 'lo'} gestiona</div>
      ${FAMILIA.filter(x => x.adulto).map(x => `<div class="it" style="display:grid;grid-template-columns:36px 1fr auto;gap:12px;align-items:center;padding:10px 0;border-bottom:1px solid var(--line)">${av(x, 34)}<div><b style="font-size:14.5px">${x.nombre.split(' ')[0]}</b><div class="muted" style="font-size:12px">Puede apuntar${f.rel === 'Hija' ? 'la' : 'lo'} y ver sus reservas</div></div><button class="sw ${g.includes(x.id) ? '' : 'off'}" data-act="gestion" data-h="${f.id}" data-v="${x.id}" aria-label="Cambiar"></button></div>`).join('')}
      <button class="btn nv" style="margin-top:18px" data-act="closeSheet">Guardar</button>`);
  },
  gestion: el => { const h = el.dataset.h, v = el.dataset.v, f = persona(h); let g = [...(S.gestion[h] || f.gestionan)]; g = g.includes(v) ? g.filter(x => x !== v) : [...g, v]; if (!g.length) { toast('Al menos un adulto tiene que gestionarlo'); return; } S.gestion[h] = g; save(); el.classList.toggle('off'); }
};

/* ---------- formularios ---------- */
const F = {
  login: () => {
    const u = $('#u').value.trim().toUpperCase(), p = $('#p').value, a = S.account;
    if (!u || !p) { $('#err').textContent = 'Escribe tu número de socio o DNI y tu contraseña'; return; }
    if (!a) { $('#err').innerHTML = 'No hay ninguna cuenta activada en este móvil con ese número. Si es tu primera vez, pulsa <b>Activar mi cuenta</b>.'; return; }
    if ((u !== a.socio && u !== a.dni) || p !== a.pass) { $('#err').textContent = 'El número o la contraseña no son correctos'; return; }
    S.logged = true; save(); go('#/inicio'); setTimeout(faceId, 500);
  },
  act1: () => {
    const v = $('#a1').value.trim(), tel = $('#a1t').value.replace(/\s/g, '');
    if (!/^\d{4}$/.test(v) && !dniOk(v)) { $('#err').textContent = /^\d{8}[A-Za-z]$/.test(v) ? 'La letra del DNI no corresponde a ese número' : 'Escribe tu nº de socio (4 cifras) o tu DNI (8 números y la letra)'; return; }
    if (!/^[67]\d{8}$/.test(tel)) { $('#err').textContent = 'Escribe un móvil de 9 cifras que empiece por 6 o 7'; return; }
    act.num = v; act.tel = tel; act.code = String(Math.floor(100000 + Math.random() * 900000)); act.step = 2; render(); setTimeout(() => smsSimulado(act.code), 700);
  },
  act2: () => { if ($('#a2').value.trim() !== act.code) { $('#err').textContent = 'El código no es correcto'; return; } act.step = 3; render(); },
  act3: () => {
    const n = $('#n1').value.trim(), ap = $('#n2').value.trim();
    if (n.length < 2) { $('#err').textContent = 'Escribe tu nombre'; return; }
    if (ap.length < 2) { $('#err').textContent = 'Escribe tus apellidos'; return; }
    act.nombre = n.replace(/^./, c => c.toUpperCase()); act.apellidos = ap.replace(/(^|\s)\S/g, c => c.toUpperCase()); act.step = 4; render();
  },
  act4: () => {
    const p1 = $('#p1').value, p2 = $('#p2').value;
    if (p1.length < 8 || !/\d/.test(p1)) { $('#err').textContent = 'Mínimo 8 caracteres y al menos un número'; return; }
    if (p1 !== p2) { $('#err').textContent = 'Las dos contraseñas no coinciden'; return; }
    act.pass = p1; act.step = 5; render();
  },
  hijo: () => {
    keepPareja();
    const n = $('#h1').value.trim(), f = $('#h2').value.trim();
    if (n.split(/\s+/).length < 2) { $('#errh').textContent = 'Escribe nombre y apellido'; return; }
    if (!fechaOk(f)) { $('#errh').textContent = 'Fecha no válida (dd/mm/aaaa)'; return; }
    if (edadDe(f) >= 18) { $('#errh').textContent = 'Para mayores de edad, pide al club que le dé su propio acceso'; return; }
    act.hijos.push({ nombre: n.replace(/(^|\s)\S/g, c => c.toUpperCase()), nac: f, sexo: act.sexo }); render();
  },
  hijoCuenta: () => {
    const n = $('#ch1').value.trim(), f = $('#ch2').value.trim(), sx = (document.querySelector('input[name=sx]:checked') || {}).value || 'o';
    if (n.split(/\s+/).length < 2) { $('#errc').textContent = 'Escribe nombre y apellido'; return; }
    if (!fechaOk(f) || edadDe(f) >= 18) { $('#errc').textContent = 'Fecha no válida o mayor de edad'; return; }
    S.account.hijos.push({ nombre: n.replace(/(^|\s)\S/g, c => c.toUpperCase()), nac: f, sexo: sx }); save(); location.reload();
  }
};
function faceId() {
  sheet(`<div style="text-align:center"><div style="width:86px;height:86px;border-radius:26px;background:var(--navy-l);margin:0 auto 18px;display:grid;place-items:center;color:var(--navy)"><svg width="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><path d="M9 9.5v1M15 9.5v1M12 9.5v3.5h-1M9.5 15.5a3.5 3.5 0 0 0 5 0"/></svg></div>
    <div class="serif" style="font-size:28px;color:var(--navy);line-height:1.1">¿Entrar con Face ID<br>la próxima vez?</div><p class="muted" style="margin:12px 0 22px">Así no tendrás que escribir tu contraseña en este móvil.</p>
    <button class="btn nv" data-act="closeSheet">Sí, activar</button><button class="btn" style="color:var(--muted);margin-top:6px" data-act="closeSheet">Ahora no</button></div>`);
}

/* =========================================================
   ROUTER Y EVENTOS
   ========================================================= */
function render() {
  let [, view = '', arg, arg2] = (location.hash || '').split('/');
  if (!S.logged && !['bienvenida', 'entrar', 'activar'].includes(view)) view = 'bienvenida';
  if (S.logged && ['', 'bienvenida', 'entrar', 'activar'].includes(view)) { view = 'inicio'; history.replaceState(null, '', '#/inicio'); }
  if (!V[view]) view = S.logged ? 'inicio' : 'bienvenida';
  document.documentElement.lang = S.lang;
  const tabs = ['inicio', 'reservas', 'torneos', 'restaurante', 'cuenta'];
  app.innerHTML = V[view](arg, arg2);
  pulir(view, tabs.includes(view) ? 'tab' : 'push');
  if (view === 'apuntarme') { const b = $('#buscar'); if (b) { b.oninput = () => { ap.q = b.value; const pos = b.selectionStart; render(); const nb = $('#buscar'); nb.focus(); nb.setSelectionRange(pos, pos); }; } }
}
let lastView = '';
window.addEventListener('hashchange', () => { closeLayers(); const v = location.hash.split('/')[1]; if (v !== lastView) window.scrollTo(0, 0); lastView = v; render(); });
document.addEventListener('click', e => {
  const g = e.target.closest('[data-go]'); if (g) { e.preventDefault(); closeLayers(); go(g.dataset.go); return; }
  const a = e.target.closest('[data-act]'); if (a && A[a.dataset.act]) { e.preventDefault(); A[a.dataset.act](a); }
});
/* fecha: pone las / solas mientras escribes (dd/mm/aaaa) */
document.addEventListener('input', e => {
  const el = e.target; if (el.dataset.mask !== 'fecha') return;
  const d = el.value.replace(/\D/g, '').slice(0, 8);
  el.value = d.length > 4 ? d.slice(0, 2) + '/' + d.slice(2, 4) + '/' + d.slice(4) : d.length > 2 ? d.slice(0, 2) + '/' + d.slice(2) : d;
});
document.addEventListener('submit', e => { const f = e.target.dataset.form; if (f) { e.preventDefault(); F[f](); } });
/* =========================================================
   EFECTOS: cabecera que se compacta, barras fijas, transiciones
   ========================================================= */
let lastKind = '', lastRender = '';
function pulir(view, kind) {
  const v = $('.view');
  if (v) {
    /* animación de entrada: deslizar en las pantallas de detalle, fundido en las pestañas */
    if (lastRender !== view) v.classList.add(kind === 'push' ? 'in-push' : lastKind === 'push' ? 'in-back' : 'in-tab');
    lastRender = view; lastKind = kind;
  }
  /* título compacto en la cabecera = el título grande de la página */
  const big = $('.pageT'), ttl = $('.hdr .ttl');
  if (big && ttl) ttl.textContent = big.textContent;
  /* pestañas y filtros se quedan fijos arriba al bajar */
  app.querySelectorAll('.seg, .tabs6').forEach(s => {
    if (s.closest('.stick')) return;
    const w = document.createElement('div'); w.className = 'stick' + (s.parentElement.classList.contains('pad') ? ' inpad' : '');
    s.before(w); w.appendChild(s);
    const n = w.nextElementSibling;
    if (n && (n.classList.contains('whof') || (n.classList.contains('row') && n.querySelector('.chip.sm')))) w.appendChild(n);
  });
  /* las listas aparecen escalonadas */
  app.querySelectorAll('.list .it, .evrow, .tc, .insc, .match, .stt, .itile, .notice, .slot, .mine, .next, .q').forEach((el, i) => { el.classList.add('stag'); el.style.setProperty('--d', Math.min(i, 12) * 32 + 'ms'); });
  onScroll();
}
function onScroll() {
  const y = scrollY, hdr = $('.hdr');
  document.body.classList.toggle('scrolled', y > 40);
  const big = $('.pageT');
  document.body.classList.toggle('titled', !!big && big.getBoundingClientRect().bottom < (hdr ? hdr.offsetHeight : 60));
  const hh = hdr && getComputedStyle(hdr).position !== 'absolute' ? hdr.offsetHeight : 0;
  document.documentElement.style.setProperty('--hh', hh + 'px');
  app.querySelectorAll('.stick').forEach(s => s.classList.toggle('stuck', s.getBoundingClientRect().top <= hh + 1 && y > 10));
  const h = $('#heroimg'); if (h && y < 700) h.style.transform = `translateY(${y * .3}px) scale(1.08)`;
}
window.addEventListener('scroll', onScroll, { passive: true });
/* para las capturas del prototipo: ?shot quita animaciones y ?y=400 baja la página al cargar */
if (/[?&]shot/.test(location.search)) document.documentElement.classList.add('shot');

const yParam = /[?&]y=(\d+)/.exec(location.search); if (yParam) setTimeout(() => { scrollTo(0, +yParam[1]); onScroll(); }, 400);

render();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
