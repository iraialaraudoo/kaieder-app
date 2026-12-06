/* =========================================================
   Kai Eder · App de socios (prototipo funcional)
   Todo funciona en el navegador y se guarda en este móvil.
   ========================================================= */
const $ = (s, r = document) => r.querySelector(s);
const app = $('#app');
const KEY = 'kaieder_app_v1';

/* ---------- estado guardado ---------- */
const S = Object.assign({ logged: false, lang: 'es', reservas: [], inscripciones: [], seeded: false }, JSON.parse(localStorage.getItem(KEY) || '{}'));
const save = () => localStorage.setItem(KEY, JSON.stringify(S));
/* ?demo en la dirección entra directamente (útil para enseñarla en la reunión) */
if (/[?&]demo\b/.test(location.search)) S.logged = true;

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

/* ---------- textos ES / EU ---------- */
const T = {
  inicio: ['Inicio', 'Hasiera'], reservas: ['Reservas', 'Erreserbak'], restaurante: ['Restaurante', 'Jatetxea'], cuenta: ['Mi cuenta', 'Nire kontua'],
  carnet: ['Mi carnet', 'Nire txartela'], verQR: ['toca para ver tu QR', 'sakatu zure QRa ikusteko'],
  pista: ['Reservar pista', 'Pista erreserbatu'], pistaS: ['Pádel · tenis · frontón', 'Padela · tenisa · frontoia'],
  mesa: ['Reservar mesa', 'Mahaia erreserbatu'], mesaS: ['Comedor o salita', 'Jangela edo saleta'],
  heroT: ['Tu club, frente<br>a <em>la ría</em>.', 'Zure kluba,<br><em>itsasadarraren</em> parean.'], heroS: ['Deporte, familia y buena mesa.', 'Kirola, familia eta mahai ona.'],
  prox: ['Próximamente en el club', 'Laster klubean'], avisos: ['Avisos del club', 'Klubaren oharrak'], verTodo: ['Ver todo', 'Dena ikusi'],
  apuntarme: ['Apuntarme', 'Izena eman'], apuntado: ['Apuntado ✓', 'Izena emanda ✓'],
  misRes: ['Mis reservas', 'Nire erreserbak'], nueva: ['+ Nueva', '+ Berria'], proximas: ['Próximas', 'Hurrengoak'], historial: ['Historial', 'Historia'],
  tuProx: ['Tu próxima reserva', 'Zure hurrengo erreserba'], despues: ['Después', 'Gero'], guardarCal: ['Guardar en calendario', 'Egutegian gorde'], cancelar: ['Cancelar', 'Ezeztatu'],
  menuDia: ['Menú del día', 'Eguneko menua'], carta: ['Carta', 'Karta']
};
const t = k => (T[k] || [k, k])[S.lang === 'eu' ? 1 : 0];

/* ---------- iconos ---------- */
const I = {
  home: '<path d="M3 11 12 4l9 7v9H3z"/>', cal: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  fork: '<path d="M6 3v8a2 2 0 0 0 2 2v8M10 3v8M14 3c2 0 3 2 3 5s-1 4-3 4v9"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M5 21c1-4 4-6 7-6s6 2 7 6"/>',
  qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 20h1M17 20h1"/>',
  court: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M12 4v16M3 12h18"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  house: '<path d="M3 11 12 4l9 7v9H3z"/><path d="M9 20v-6h6v6"/>'
};
const ic = (n, w = 24) => `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${I[n]}</svg>`;

/* ---------- utilidades ---------- */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const hash = s => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
const go = r => { location.hash = r; };
let toastT;
function toast(m) { let el = $('.toast'); if (!el) { el = document.createElement('div'); el.className = 'toast'; document.body.appendChild(el); } el.textContent = m; el.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 2800); }

/* Reservas de ejemplo la primera vez */
if (!S.seeded) {
  S.reservas = [
    { id: 'r1', tipo: 'pista', pista: 'padel', fecha: iso(addDays(TODAY, 1)), hora: '18:00' },
    { id: 'r2', tipo: 'mesa', fecha: iso(addDays(TODAY, 3)), hora: '14:00', pax: 4, zona: 'Comedor' },
    { id: 'r3', tipo: 'pista', pista: 'tenis_abajo', fecha: iso(addDays(TODAY, 6)), hora: '10:30' },
    { id: 'r4', tipo: 'txoko', fecha: iso(addDays(TODAY, 14)), hora: '14:00', pax: 12, zona: 'Txoko Zaharra', pendiente: true },
    { id: 'h1', tipo: 'pista', pista: 'padel', fecha: iso(addDays(TODAY, -3)), hora: '18:00' },
    { id: 'h2', tipo: 'mesa', fecha: iso(addDays(TODAY, -5)), hora: '14:00', pax: 2, zona: 'Comedor' },
    { id: 'h3', tipo: 'pista', pista: 'tenis_arriba', fecha: iso(addDays(TODAY, -8)), hora: '10:30' },
    { id: 'h4', tipo: 'pista', pista: 'fronton_cub', fecha: iso(addDays(TODAY, -14)), hora: '12:00', cancelada: true }
  ];
  S.seeded = true; save();
}
const resName = r => r.tipo === 'pista' ? PISTAS.find(p => p.id === r.pista).n : r.tipo === 'mesa' ? 'Mesa · Restaurante' : r.tipo === 'clase' ? 'Clase particular' : 'Txoko Zaharra';
const resSub = r => { const d = fromIso(r.fecha); return DL[d.getDay()].replace(/^./, c => c.toUpperCase()) + ' · ' + r.hora + (r.tipo === 'pista' ? ' – 1 h 30' : '') + (r.pax ? ' · ' + r.pax + ' pers.' : '') + (r.tipo === 'mesa' ? ' · ' + r.zona : ''); };

/* ---------- piezas comunes ---------- */
function header(opts = {}) {
  return `<header class="hdr ${opts.clear ? 'clear' : ''}">
    ${opts.back ? `<button class="back" data-act="back" aria-label="Volver">‹</button>` : `<div class="brand"><img src="img/logo.png" alt="Kai Eder"><b>Kai Eder</b></div>`}
    ${opts.title ? `<span style="font-size:13px;font-weight:600;color:var(--muted);flex:1;margin-left:12px">${opts.title}</span>` : ''}
    <div class="r"><div class="lang"><button data-act="lang" data-l="es" class="${S.lang === 'es' ? 'on' : ''}">ES</button><button data-act="lang" data-l="eu" class="${S.lang === 'eu' ? 'on' : ''}">EU</button></div>
    <button class="icb" data-act="menu" aria-label="Menú">${ic('menu', 20)}</button></div></header>`;
}
function tabbar(active) {
  const tabs = [['inicio', 'home', '#/inicio'], ['reservas', 'cal', '#/reservas'], ['restaurante', 'fork', '#/restaurante'], ['cuenta', 'user', '#/cuenta']];
  return `<nav class="tabbar">${tabs.map(([k, i, h]) => `<a href="${h}" class="${active === k ? 'on' : ''}">${ic(i)}${t(k)}</a>`).join('')}</nav>`;
}
const page = (html, tab, cls = '') => `<div class="view ${tab ? '' : 'noTab'} ${cls}">${html}</div>${tab ? tabbar(tab) : ''}`;

/* =========================================================
   VISTAS
   ========================================================= */
const V = {};

/* ---------- acceso ---------- */
V.bienvenida = () => `<div class="welcome">
  <div class="bg"><img class="ph" src="img/Terraza-ria.jpg" style="object-position:35% 50%" alt=""></div>
  <div style="position:absolute;top:18px;right:18px" class="lang" ><button data-act="lang" data-l="es" class="${S.lang === 'es' ? 'on' : ''}" style="${S.lang === 'es' ? 'background:#fff;color:var(--navy)' : 'color:#fff'}">ES</button><button data-act="lang" data-l="eu" class="${S.lang === 'eu' ? 'on' : ''}" style="${S.lang === 'eu' ? 'background:#fff;color:var(--navy)' : 'color:#fff'}">EU</button></div>
  <div class="in">
    <img class="logo" src="img/logo.png" alt="Club Kai Eder">
    <div class="eyebrow" style="margin-top:22px;opacity:.85">Club Kai Eder · Plentzia</div>
    <h1>Bienvenido<br>a tu club</h1>
    <p style="font-size:15px;opacity:.85;margin-bottom:28px">Reserva pistas y mesa, apúntate a torneos y lleva tu carnet en el móvil.</p>
    <button class="btn or" data-go="#/entrar">Ya tengo cuenta</button>
    <button class="btn line" data-go="#/activar">Es mi primera vez · Activar cuenta</button>
    <p style="font-size:13px;opacity:.7;text-align:center;margin-top:18px">¿No eres socio? Conoce el club en kaieder.com</p><p style="font-size:11px;opacity:.5;text-align:center;margin-top:8px;letter-spacing:.06em">PROTOTIPO DE PROPUESTA · DATOS DE EJEMPLO</p>
  </div></div>`;

V.entrar = () => page(`<div style="padding:16px 22px">
  <button class="back" data-go="#/bienvenida">‹</button>
  <img src="img/logo.png" style="width:56px;height:56px;border-radius:50%;box-shadow:0 0 0 1px var(--line);margin-top:22px" alt="">
  <h1 class="pageT" style="font-size:36px;margin:16px 0 6px">Hola de nuevo</h1>
  <p class="muted">Entra con tus datos de socio</p>
  <form data-form="login">
    <div class="field"><label for="u">Nº de socio o DNI</label><input id="u" inputmode="text" autocomplete="username" placeholder="1482"></div>
    <div class="field"><label for="p">Contraseña</label><input id="p" type="password" autocomplete="current-password" placeholder="••••••••"></div>
    <div class="err" id="err"></div>
    <p style="text-align:right;font-size:14px;font-weight:600;color:var(--navy)"><a data-act="olvido">¿Has olvidado tu contraseña?</a></p>
    <button class="btn nv" style="margin-top:28px" type="submit">Entrar</button>
  </form>
  <p class="muted" style="text-align:center;font-size:13px;margin-top:22px">Prototipo: escribe cualquier número y contraseña</p>
  <p class="muted" style="text-align:center;font-size:13px;margin-top:22px">¿Es tu primera vez? <a data-go="#/activar" style="color:var(--orange);font-weight:700">Activar mi cuenta</a></p>
</div>`);

let act = { step: 1 };
V.activar = () => {
  const s = act.step;
  const body = s === 1 ? `<h1 class="pageT" style="margin:18px 0 6px">Activa tu cuenta</h1><p class="muted">Escribe tu número de socio o tu DNI. Te enviaremos un código por SMS al teléfono que tiene el club.</p>
      <form data-form="act1"><div class="field"><label for="a1">Nº de socio o DNI</label><input id="a1" placeholder="1482"></div><div class="err" id="err"></div><button class="btn nv" style="margin-top:20px">Enviarme el código</button></form>`
    : s === 2 ? `<h1 class="pageT" style="margin:18px 0 6px">Escribe el código</h1><p class="muted">Lo hemos enviado por SMS al ${SOCIO.tel}</p>
      <form data-form="act2"><div class="field"><label for="a2">Código de 6 cifras</label><input id="a2" inputmode="numeric" maxlength="6" placeholder="123456" style="letter-spacing:.4em;font-size:22px;text-align:center"></div><div class="err" id="err"></div><button class="btn nv" style="margin-top:20px">Continuar</button></form>
      <p class="muted" style="font-size:13px;margin-top:16px;text-align:center">Prototipo: vale cualquier código de 6 cifras</p>`
    : `<h1 class="pageT" style="margin:18px 0 6px">Crea tu contraseña</h1><p class="muted">Solo la sabrás tú. Ni el club la conoce.</p>
      <form data-form="act3"><div class="field"><label for="a3">Nueva contraseña</label><input id="a3" type="password" placeholder="Mínimo 8 caracteres"></div><div class="err" id="err"></div><button class="btn or" style="margin-top:20px">Activar mi cuenta</button></form>`;
  return page(`<div style="padding:16px 22px"><button class="back" data-act="actBack">‹</button>
    <div style="display:flex;gap:6px;margin-top:20px">${[1, 2, 3].map(i => `<i style="flex:1;height:4px;border-radius:9px;background:${i <= s ? 'var(--navy)' : 'var(--line)'}"></i>`).join('')}</div>${body}</div>`);
};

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
    ${EVENTOS.length ? `<div style="display:flex;justify-content:space-between;align-items:center;margin:26px 0 10px"><span class="k" style="margin:0">${t('prox')}</span><a data-go="#/agenda" style="font-size:13px;font-weight:700;color:var(--navy)">${t('verTodo')}</a></div>
    ${EVENTOS.map(evRow).join('')}` : ''}
    <div class="k">${t('avisos')}</div>
    ${AVISOS.map(a => `<div class="notice"><i></i><div><b>${a.t}</b><div>${a.d}</div></div></div>`).join('')}
  </div>`, 'inicio');

function evRow(e) {
  const d = fromIso(e.fecha), ins = S.inscripciones.some(i => i.ev === e.id);
  return `<button class="evrow" data-go="#/evento/${e.id}"><div class="im"><img class="ph" src="${e.img}" alt=""><div class="d"><b>${d.getDate()}</b><span>${mon(d)}</span></div></div>
    <div class="tx"><b>${e.n}</b><span class="muted" style="font-size:12.5px">${e.corto}</span><span class="go ${ins ? 'ok' : ''}">${ins ? t('apuntado') : t('apuntarme')}</span></div></button>`;
}

V.agenda = () => page(header({ back: true, title: 'Agenda y torneos' }) + `<div class="pad"><h1 class="pageT" style="margin:18px 0 14px">Agenda y torneos</h1>${EVENTOS.map(evRow).join('')}</div>`, 'inicio');

/* ---------- evento ---------- */
V.evento = id => {
  const e = EVENTOS.find(x => x.id === id); if (!e) return V.inicio();
  const ins = S.inscripciones.some(i => i.ev === e.id);
  return page(`<div class="ehero"><img class="ph" src="${e.img}" alt=""><button class="back" data-act="back" style="position:absolute;top:16px;left:18px;z-index:2;background:#fff">‹</button></div>
  <div class="ebody">
    <span class="pill">${ins ? 'YA ESTÁS APUNTADO' : 'INSCRIPCIÓN ABIERTA'}</span>
    <h1 class="pageT" style="margin:10px 0 6px">${e.n}</h1>
    <p class="muted" style="font-size:14px">${e.desc}</p>
    <div class="facts">
      <div class="fact"><small>CUÁNDO</small><b>${e.fechaTxt}</b></div>
      <div class="fact"><small>APÚNTATE HASTA</small><b>${e.hasta}</b><span>o hasta llenar plazas</span></div>
      <div class="fact"><small>PRECIO</small><b>${e.precio}</b><span>${e.precioTxt}</span></div>
      <div class="fact"><small>PLAZAS</small><b>${e.ocupadas + (ins ? 1 : 0)} de ${e.plazas}</b><div class="pbar"><i style="width:${Math.round((e.ocupadas + (ins ? 1 : 0)) / e.plazas * 100)}%"></i></div></div>
    </div>
    <div style="margin:16px 0 120px;font-size:14px;line-height:1.9">${e.incluye.map(x => `<div>✓ ${x}</div>`).join('')}</div>
  </div>
  <div class="bar low">${ins ? `<button class="btn gh" style="background:#fff" data-act="desapuntar" data-ev="${e.id}">Ya estás apuntado · Cancelar inscripción</button>` : `<button class="btn or" data-go="#/apuntarme/${e.id}">${t('apuntarme')}</button>`}</div>`);
};

let ap = { pareja: null, nivel: 'Medio', q: '' };
V.apuntarme = id => {
  const e = EVENTOS.find(x => x.id === id);
  const res = ap.q.length ? SOCIOS.filter(([n, num]) => (n + num).toLowerCase().includes(ap.q.toLowerCase())).slice(0, 4) : [];
  return page(header({ back: true, title: e.n }) + `<div class="pad">
    <h1 class="pageT" style="margin:16px 0 4px">${t('apuntarme')}</h1><p class="muted" style="font-size:14px">${e.fechaTxt}</p>
    <div class="k nv">Tú</div>
    <div class="person on"><div class="av">${SOCIO.ini}</div><div><b>${SOCIO.nombre}</b><div class="muted" style="font-size:12.5px">Socio ${SOCIO.num}</div></div></div>
    ${e.pareja ? `<div class="k nv">Tu pareja</div><p class="muted" style="font-size:13px;margin:-4px 0 8px">Tu pareja también tiene que ser socio</p>
      ${ap.pareja ? `<div class="person on"><div class="av" style="background:var(--orange)">${ap.pareja[0].split(' ').map(w => w[0]).join('')}</div><div style="flex:1"><b>${ap.pareja[0]}</b><div class="muted" style="font-size:12.5px">Socio ${ap.pareja[1]}</div></div><button data-act="quitarPareja" style="color:var(--muted);font-size:20px">×</button></div>`
      : `<div class="field" style="margin-top:0"><input id="buscar" placeholder="Buscar por nombre o nº de socio" value="${esc(ap.q)}" autocomplete="off"></div>
      <div id="resultados">${res.map(([n, num]) => `<button class="person" style="margin-top:8px" data-act="elegirPareja" data-n="${n}" data-num="${num}"><div class="av" style="background:var(--orange)">${n.split(' ').map(w => w[0]).join('')}</div><div><b>${n}</b><div class="muted" style="font-size:12.5px">Socio ${num}</div></div></button>`).join('')}</div>`}` : ''}
    <div class="k nv">Tu nivel</div>
    <div class="row">${['Iniciación', 'Medio', 'Avanzado'].map(n => `<button class="chip ${ap.nivel === n ? 'on' : ''}" data-act="nivel" data-v="${n}">${n}</button>`).join('')}</div>
    <div class="sum"><span>Cuándo</span><b>${e.fechaTxt}</b><span>Precio</span><b>${e.precio} · cargo en cuota</b></div>
    <div class="err" id="err" style="margin-bottom:120px"></div>
  </div><div class="bar low"><button class="btn nv" data-act="confirmarEvento" data-ev="${e.id}">Confirmar inscripción</button></div>`);
};

/* ---------- reservas ---------- */
let resTab = 'prox';
V.reservas = () => {
  const now = iso(TODAY);
  const prox = S.reservas.filter(r => r.fecha >= now && !r.cancelada).sort((a, b) => (a.fecha + a.hora).localeCompare(b.fecha + b.hora));
  const hist = S.reservas.filter(r => r.fecha < now || r.cancelada).sort((a, b) => (b.fecha + b.hora).localeCompare(a.fecha + a.hora));
  let body = '';
  if (resTab === 'prox') {
    if (!prox.length) body = `<div class="empty">No tienes reservas próximas.<br><br><button class="btn or" data-act="nueva">Hacer una reserva</button></div>`;
    else {
      const n = prox[0], d = fromIso(n.fecha);
      body = `<div class="next"><div class="bigdate"><small>${rel(d)}</small><b>${d.getDate()}</b><span>${dn(d)} · ${mon(d)}</span></div>
        <div><div class="k" style="margin:0;color:#A9C0DD;font-size:11px">${t('tuProx')}</div><div class="serif" style="font-size:28px;line-height:1.05;margin:4px 0 2px">${resName(n)}</div><div style="font-size:14px;opacity:.9">${n.hora}${n.tipo === 'pista' ? ' – 1 h 30' : n.pax ? ' · ' + n.pax + ' pers.' : ''}</div></div>
        <div class="acts"><button data-act="ics" data-id="${n.id}">${t('guardarCal')}</button><button data-act="cancelar" data-id="${n.id}">${t('cancelar')}</button></div></div>
        ${prox.length > 1 ? `<div class="k">${t('despues')}</div><div class="list">${prox.slice(1).map(r => { const d = fromIso(r.fecha); return `<div class="it"><div class="dt"><b>${d.getDate()}</b><span>${mon(d)}</span></div><div><b class="t">${resName(r)}</b><div class="s">${resSub(r)}</div></div>${r.pendiente ? '<span class="pill" style="text-align:center;line-height:1.2">Pendiente<br>del club</span>' : `<button class="rep" data-act="cancelar" data-id="${r.id}" style="color:var(--muted)">${t('cancelar')}</button>`}</div>`; }).join('')}</div>` : ''}`;
    }
  } else {
    const jugados = hist.filter(r => r.tipo === 'pista' && !r.cancelada).length;
    body = `<div style="display:flex;gap:10px;margin-bottom:4px"><div style="flex:1;background:var(--cream);border-radius:16px;padding:12px 14px"><div class="serif" style="font-size:28px;color:var(--navy);line-height:1">${jugados}</div><div class="muted" style="font-size:12.5px">partidos jugados</div></div><div style="flex:1;background:var(--cream);border-radius:16px;padding:12px 14px"><div class="serif" style="font-size:28px;color:var(--navy);line-height:1">Pádel</div><div class="muted" style="font-size:12.5px">tu pista favorita</div></div></div>
      <div class="list past">${hist.map(r => { const d = fromIso(r.fecha); return `<div class="it"><div class="dt"><b>${d.getDate()}</b><span>${mon(d)}</span></div><div><b class="t" style="${r.cancelada ? 'text-decoration:line-through;color:var(--muted)' : ''}">${resName(r)}</b><div class="s">${resSub(r)}</div></div>${r.cancelada ? '<span class="muted" style="font-size:11.5px;font-weight:700">Cancelada</span>' : `<button class="rep" data-act="repetir" data-id="${r.id}">Repetir</button>`}</div>`; }).join('') || '<div class="empty">Aún no hay historial</div>'}</div>`;
  }
  return page(header() + `<div class="pad"><div style="display:flex;justify-content:space-between;align-items:center;margin-top:18px"><h1 class="pageT">${t('misRes')}</h1><button class="chip on" style="background:var(--orange);border-color:var(--orange);font-weight:700" data-act="nueva">${t('nueva')}</button></div>
    <div class="seg"><button class="${resTab === 'prox' ? 'on' : ''}" data-act="resTab" data-v="prox">${t('proximas')}</button><button class="${resTab === 'hist' ? 'on' : ''}" data-act="resTab" data-v="hist">${t('historial')}</button></div>${body}</div>`, 'reservas');
};

/* ---------- reservar pista ---------- */
let rp = { pista: 'padel', day: 0, hora: null };
function pistaState(p, f, h) {
  if (S.reservas.some(r => r.tipo === 'pista' && r.pista === p && r.fecha === f && r.hora === h && !r.cancelada)) return 'mine';
  const d = fromIso(f), wk = d.getDay() === 0 || d.getDay() === 6, i = HORAS_PISTA.indexOf(h);
  if (fromIso(f).getTime() === TODAY.getTime()) { const [hh, mm] = h.split(':').map(Number); const n = new Date(); if (hh * 60 + mm < n.getHours() * 60 + n.getMinutes()) return 'busy'; }
  if (p === 'padel' && !wk && (i === 5 || i === 6)) return 'busy';
  return (hash(p + f + h) % 100) < (wk ? 58 : 36) + (i >= 6 ? 12 : 0) ? 'busy' : 'free';
}
V.pista = () => {
  if (rp.day === 0 && !rp.checked) { rp.checked = true; if (HORAS_PISTA.every(h => pistaState(rp.pista, iso(TODAY), h) !== 'free')) rp.day = 1; }
  const days = [...Array(14)].map((_, i) => addDays(TODAY, i));
  const f = iso(days[rp.day]), P = PISTAS.find(p => p.id === rp.pista);
  return page(header({ back: true, title: t('pista') }) + `
    <div class="pad" style="margin-top:16px"><div class="muted" style="font-size:12px">Reservar pista</div><h1 class="pageT">${P.n}</h1><div class="muted" style="font-size:13px">${P.s} · turnos de 1 h 30</div></div>
    <div class="tabs6" style="margin-top:14px">${PISTAS.map(p => `<button class="chip ${p.id === rp.pista ? 'on' : ''}" data-act="rpPista" data-v="${p.id}">${p.n}</button>`).join('')}</div>
    <div class="pad"><div class="k nv">Día</div>
    <div class="days">${days.map((d, i) => `<button class="day ${i === rp.day ? 'on' : ''}" data-act="rpDay" data-v="${i}">${i === 0 ? 'HOY' : dn(d).toUpperCase()}<b>${d.getDate()}</b></button>`).join('')}</div>
    <div class="k nv">Hora</div>
    <div class="slots">${HORAS_PISTA.map(h => { const st = pistaState(rp.pista, f, h); const on = rp.hora === h && st === 'free'; return `<button class="slot ${st === 'busy' ? 'busy' : st === 'mine' ? 'mine' : ''} ${on ? 'on' : ''}" data-act="rpHora" data-v="${h}" ${st !== 'free' ? 'disabled' : ''}>${h}<small>${on ? 'Elegida' : st === 'free' ? 'Libre' : st === 'mine' ? 'Tuya' : 'Reservado'}</small></button>`; }).join('')}</div>
    <div class="legend"><span><i style="background:var(--green-l)"></i>Libre</span><span><i style="background:#F1F2F4"></i>Reservado</span><span><i style="background:var(--navy-l)"></i>Tuya</span></div>
    ${rp.hora ? `<div class="sum"><span>Pista</span><b>${P.n}</b><span>Día</span><b>${dn(days[rp.day])} ${days[rp.day].getDate()} ${mon(days[rp.day])}</b><span>Hora</span><b>${rp.hora} – 1 h 30</b></div>` : ''}
    <div style="height:110px"></div></div>
    <div class="bar">${rp.hora ? `<button class="btn or" data-act="confirmarPista">Confirmar reserva</button>` : `<div class="btn gh" style="background:#fff;pointer-events:none;color:var(--muted)">Elige una hora libre</div>`}</div>`, 'reservas');
};

/* ---------- restaurante ---------- */
let restTab = 'menu';
const deco = `<svg class="deco" viewBox="0 0 400 700" preserveAspectRatio="xMidYMid slice" fill="none" stroke="rgba(255,255,255,.3)" stroke-width="1.3" stroke-linecap="round" aria-hidden="true"><g transform="translate(14 14)"><path d="M0 8q8-8 16 0t16 0t16 0"/></g><g transform="translate(330 12)"><circle cx="24" cy="24" r="20"/><circle cx="24" cy="24" r="10"/><path d="M24 4v10M24 34v10M4 24h10M34 24h10"/></g><g transform="translate(330 640)"><path d="M0 8q8-8 16 0t16 0t16 0"/></g><g transform="translate(12 630)"><circle cx="18" cy="6" r="4"/><path d="M18 10v40M8 20h20M4 38q14 20 28 0"/></g></svg>`;
function dishes(arr) { return arr.map(x => Array.isArray(x) ? `<div class="pd">${x[0]} <span class="kid">(infantil)</span></div>` : `<div class="pd">${x}</div>`).join(''); }
V.restaurante = () => {
  const m = MENUS[TODAY.getDay()];
  const fecha = DL[TODAY.getDay()].replace(/^./, c => c.toUpperCase()) + ', ' + TODAY.getDate() + ' de ' + MONL[TODAY.getMonth()];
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
      ${CARTA.map(([sec, items]) => `<div class="ps">${sec}</div>${items.map(([n, p, kid, sub]) => `<div class="pd" style="margin-top:4px">${n}${kid ? ' <span class="kid">(infantil)</span>' : ''} <span class="pr">${p}</span>${sub ? `<div style="font-style:italic;font-size:13px;color:#6b7a8f;line-height:1.1">${sub}</div>` : ''}</div>`).join('')}`).join('')}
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
V.mesa = (q) => {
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
    <div class="field"><label for="nota">Algo que debamos saber (opcional)</label><input id="nota" placeholder="Alergias, trona, celebración…"></div>
    <div style="height:110px"></div></div>
    <div class="bar">${rm.hora ? `<button class="btn or" data-act="confirmarMesa">Confirmar · ${dn(days[rm.day])} ${days[rm.day].getDate()}, ${rm.hora}, ${rm.pax} pers.</button>` : `<div class="btn gh" style="background:#fff;pointer-events:none;color:var(--muted)">Elige día y hora</div>`}</div>`, rm.txoko ? 'reservas' : 'restaurante');
};

/* ---------- confirmación ---------- */
let done = { t: '', s: '', back: '#/reservas' };
V.hecho = () => page(`<div class="done"><div class="ok">✓</div><h1 class="pageT">${done.t}</h1><p class="muted" style="margin:10px 0 26px;font-size:15px">${done.s}</p>
  <button class="btn nv" data-go="${done.back}">Ver mis reservas</button><button class="btn gh" style="margin-top:10px" data-go="#/inicio">Volver al inicio</button></div>`, 'inicio');

/* ---------- cursillos ---------- */
let cu = { temp: 'Verano' };
V.cursillos = () => page(header({ back: true, title: 'Cursillos y clases' }) + `<div class="pad">
  <h1 class="pageT" style="margin:16px 0 4px">Cursillos y clases</h1><p class="muted" style="font-size:14px">Para socios y su familia</p>
  <div class="row" style="margin:14px 0">${['Verano', 'Invierno'].map(x => `<button class="chip ${cu.temp === x ? 'on' : ''}" data-act="cuTemp" data-v="${x}">${x}</button>`).join('')}</div>
  ${CURSILLOS.filter(c => c.temp === cu.temp).map(c => { const insc = S.inscripciones.filter(i => i.cu === c.id); return `<div class="evrow" style="cursor:default"><div class="im"><img class="ph" src="${c.img}" alt=""></div><div class="tx"><b>${c.n}</b><span class="muted" style="font-size:12.5px">${c.edad[1] >= 99 ? 'Adultos' : c.edad[0] + '–' + c.edad[1] + ' años'} · ${c.precio}</span><span class="muted" style="font-size:12px">${c.h}</span>
    ${insc.length ? `<span class="go ok">${insc.map(i => i.quien.split(' ')[0]).join(', ')} ✓</span>` : `<button class="go" data-act="cuInscribir" data-v="${c.id}">Inscribir</button>`}</div></div>`; }).join('')}
</div>`, 'inicio');

/* ---------- mi cuenta ---------- */
V.cuenta = () => {
  const ev = S.inscripciones.filter(i => i.ev), cs = S.inscripciones.filter(i => i.cu);
  return page(header() + `<div class="pad">
  <div style="display:flex;align-items:center;gap:14px;margin-top:18px"><div class="av" style="width:60px;height:60px;font-size:20px">${SOCIO.ini}</div><div><h1 class="pageT" style="font-size:28px">${SOCIO.nombre}</h1><div class="muted">Socio ${SOCIO.num} · ${SOCIO.tipo}</div></div></div>
  <button class="q card" style="margin-top:16px;width:100%;box-shadow:none" data-act="carnet"><div class="ic">${ic('qr')}</div><div style="flex:1"><b>${t('carnet')}</b><span>${t('verQR')}</span></div><span style="font-size:22px;opacity:.7">›</span></button>
  <div class="k">Mis inscripciones</div>
  <div class="list">${[...ev.map(i => { const e = EVENTOS.find(x => x.id === i.ev); const d = fromIso(e.fecha); return `<div class="it"><div class="dt"><b>${d.getDate()}</b><span>${mon(d)}</span></div><div><b class="t">${e.n}</b><div class="s">${i.pareja ? 'Con ' + i.pareja + ' · ' : ''}${i.nivel}</div></div><button class="rep" data-go="#/evento/${e.id}">Ver</button></div>`; }),
    ...cs.map(i => { const c = CURSILLOS.find(x => x.id === i.cu); return `<div class="it"><div class="dt" style="background:var(--orange-l);color:var(--orange)"><b style="font-size:15px">${c.temp === 'Verano' ? 'VER' : 'INV'}</b></div><div><b class="t">${c.n}</b><div class="s">${i.quien} · ${c.h}</div></div><button class="rep" style="color:var(--muted)" data-act="cuBaja" data-id="${i.id}">Baja</button></div>`; })].join('') || `<div class="empty" style="padding:14px 0">Aún no estás apuntado a nada.<br><a data-go="#/cursillos" style="color:var(--navy);font-weight:700">Ver cursillos</a> · <a data-go="#/agenda" style="color:var(--navy);font-weight:700">Ver torneos</a></div>`}</div>
  <div class="k">Mi familia</div>
  <div class="list">${FAMILIA.map(f => `<div class="it" style="grid-template-columns:44px 1fr"><div class="av" style="width:44px;height:44px;background:var(--navy-l);color:var(--navy)">${f.nombre.split(' ').map(w => w[0]).join('')}</div><div><b class="t">${f.nombre}</b><div class="s">${f.rel} · ${f.num}</div></div></div>`).join('')}</div>
  <div class="k">Ajustes</div>
  <div class="list">
    <div class="it" style="grid-template-columns:1fr auto"><div><b class="t">Idioma</b><div class="s">Castellano o euskera</div></div><div class="lang"><button data-act="lang" data-l="es" class="${S.lang === 'es' ? 'on' : ''}">ES</button><button data-act="lang" data-l="eu" class="${S.lang === 'eu' ? 'on' : ''}">EU</button></div></div>
    <div class="it" style="grid-template-columns:1fr auto"><div><b class="t">Avisos en el móvil</b><div class="s">Recordatorios y avisos del club</div></div><span class="pill" style="background:var(--green-l);color:var(--green)">Activados</span></div>
    <div class="it" style="grid-template-columns:1fr auto"><div><b class="t">Entrar con Face ID / huella</b><div class="s">En este móvil</div></div><span class="pill" style="background:var(--green-l);color:var(--green)">Activado</span></div>
  </div>
  <button class="btn gh" style="margin:22px 0 10px;color:#C0392B" data-act="logout">Cerrar sesión</button>
  <button class="btn gh" style="margin-bottom:10px;font-size:13px;color:var(--muted)" data-act="reset">Reiniciar datos del prototipo</button><p class="muted" style="font-size:11.5px;text-align:center;margin-bottom:10px">Prototipo de propuesta · no es la app oficial del club · datos de ejemplo</p>
  </div>`, 'cuenta');
};

/* =========================================================
   CAPAS: carnet, menú, hojas
   ========================================================= */
let qrTimer;
function qrSvg(seed) {
  const N = 25; let x = seed >>> 0; const rnd = () => (x = (x * 1664525 + 1013904223) >>> 0) / 4294967296;
  const finder = (r, c) => [[0, 0], [0, N - 7], [N - 7, 0]].some(([a, b]) => r >= a && r < a + 7 && c >= b && c < b + 7);
  let p = '';
  for (const [a, b] of [[0, 0], [0, N - 7], [N - 7, 0]]) p += `<path d="M${b} ${a}h7v7h-7zM${b + 1} ${a + 1}v5h5v-5zM${b + 2} ${a + 2}h3v3h-3z" fill-rule="evenodd"/>`;
  for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) { if (finder(r, c) || (r < 8 && c < 8) || (r < 8 && c > N - 9) || (r > N - 9 && c < 8)) continue; if (rnd() < .47) p += `<rect x="${c}" y="${r}" width="1" height="1"/>`; }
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
    <div style="display:flex;align-items:center;gap:12px;margin:18px 0 4px;background:rgba(255,255,255,.08);border-radius:18px;padding:12px 14px"><div class="av" style="background:var(--orange)">${SOCIO.ini}</div><div><b>${SOCIO.nombre}</b><div style="font-size:12.5px;color:#A9C0DD">Socio ${SOCIO.num} · ${SOCIO.tipo}</div></div></div>
    ${it('#/cuenta', 'Mis inscripciones', 'Cursillos y torneos')}${it('#/cursillos', 'Cursillos y clases')}${it('#/agenda', 'Agenda y torneos')}${it('#/instalaciones', 'Instalaciones y horarios')}${it('#/cuenta', 'Mi familia', 'Socios de tu cuota')}${it('#/contacto', 'Contacto', 'Llamar, WhatsApp o email')}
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
V.instalaciones = () => page(header({ back: true, title: 'Instalaciones' }) + `<div class="pad"><h1 class="pageT" style="margin:16px 0 12px">Instalaciones y horarios</h1>
  ${[['Club', 'Martes a domingo · 9:00 – 23:00'], ['Restaurante', '13:00 – 16:00 · 20:30 – 23:00'], ['Pistas y frontones', '9:00 – 22:30'], ['Gimnasio y sauna', '8:00 – 22:00'], ['Piscinas', 'Junio a septiembre'], ['Oficina', 'Ma a vi 10:00–13:30 · 15:30–18:30']].map(([a, b]) => `<div class="notice" style="grid-template-columns:1fr"><div><b>${a}</b><div>${b}</div></div></div>`).join('')}
  <p class="muted" style="font-size:13px;margin-top:14px">Horarios de ejemplo para el prototipo.</p></div>`, 'inicio');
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
  actBack: () => { if (act.step > 1) { act.step--; render(); } else go('#/bienvenida'); },
  resTab: el => { resTab = el.dataset.v; render(); },
  nueva: () => sheet(`<div class="serif" style="font-size:30px;color:var(--navy)">¿Qué quieres reservar?</div><p class="muted" style="margin:2px 0 16px;font-size:14px">Elige y te llevamos directo al calendario</p>
    <button class="opt" data-go="#/pista"><div class="ic">${ic('court')}</div><div><b>Pista</b><span>Pádel, tenis o frontón</span></div><span>›</span></button>
    <button class="opt" data-go="#/mesa"><div class="ic">${ic('fork')}</div><div><b>Mesa en el restaurante</b><span>Comedor o salita privada</span></div><span>›</span></button>
    <button class="opt" data-go="#/mesa/txoko"><div class="ic">${ic('house')}</div><div><b>Txoko</b><span>Para grupos · lo confirma el club</span></div><span>›</span></button>
    <button class="opt" data-go="#/cursillos" style="margin:0"><div class="ic">${ic('user')}</div><div><b>Clase o cursillo</b><span>Con monitor del club</span></div><span>›</span></button>`),
  cancelar: el => {
    const r = S.reservas.find(x => x.id === el.dataset.id);
    sheet(`<div class="serif" style="font-size:28px;color:var(--navy)">¿Cancelar la reserva?</div><p class="muted" style="margin:6px 0 20px">${resName(r)} · ${resSub(r)}</p>
      <button class="btn nv" data-act="cancelarOk" data-id="${r.id}">Sí, cancelar</button><button class="btn gh" style="margin-top:10px" data-act="closeSheet">No, mantenerla</button>`);
  },
  cancelarOk: el => { S.reservas = S.reservas.filter(x => x.id !== el.dataset.id); save(); closeLayers(); render(); toast('Reserva cancelada. La hora vuelve a estar libre'); },
  repetir: el => { const r = S.reservas.find(x => x.id === el.dataset.id); if (r.tipo === 'pista') { rp = { pista: r.pista, day: 0, hora: null }; go('#/pista'); } else go('#/mesa'); },
  ics: el => {
    const r = S.reservas.find(x => x.id === el.dataset.id), [h, m] = r.hora.split(':').map(Number), d = fromIso(r.fecha);
    const st = new Date(d.getFullYear(), d.getMonth(), d.getDate(), h, m), en = new Date(st.getTime() + 90 * 60000);
    const f = x => x.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Kai Eder//Prototipo//ES', 'BEGIN:VEVENT', 'UID:' + r.id + '@kaieder-prototipo', 'DTSTAMP:' + f(new Date()), 'DTSTART:' + f(st), 'DTEND:' + f(en), 'SUMMARY:' + resName(r) + ' · Kai Eder', 'LOCATION:Club Kai Eder, Plentzia', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = 'reserva-kaieder.ics'; a.click();
    toast('Abriendo tu calendario…');
  },
  rpPista: el => { rp.pista = el.dataset.v; rp.hora = null; render(); },
  rpDay: el => { rp.day = +el.dataset.v; rp.hora = null; render(); },
  rpHora: el => { rp.hora = rp.hora === el.dataset.v ? null : el.dataset.v; render(); },
  confirmarPista: () => {
    const d = addDays(TODAY, rp.day), P = PISTAS.find(p => p.id === rp.pista);
    S.reservas.push({ id: 'r' + Date.now(), tipo: 'pista', pista: rp.pista, fecha: iso(d), hora: rp.hora }); save();
    done = { t: '¡Pista reservada!', s: `${P.n} · ${DL[d.getDay()]} ${d.getDate()} de ${MONL[d.getMonth()]} · ${rp.hora}`, back: '#/reservas' };
    rp.hora = null; go('#/hecho');
  },
  restTab: el => { restTab = el.dataset.v; render(); },
  rmDay: el => { rm.day = +el.dataset.v; rm.hora = null; render(); },
  rmHora: el => { rm.hora = el.dataset.v; render(); },
  rmPax: el => { rm.pax = +el.dataset.v; render(); },
  rmZona: el => { rm.zona = el.dataset.v; render(); },
  confirmarMesa: () => {
    const d = addDays(TODAY, rm.day);
    S.reservas.push({ id: 'r' + Date.now(), tipo: rm.txoko ? 'txoko' : 'mesa', fecha: iso(d), hora: rm.hora, pax: rm.pax, zona: rm.txoko ? 'Txoko Zaharra' : rm.zona, pendiente: rm.txoko }); save();
    done = rm.txoko ? { t: 'Solicitud enviada', s: `Txoko · ${DL[d.getDay()]} ${d.getDate()} · ${rm.hora} · ${rm.pax} personas. El club la revisará y te avisaremos.`, back: '#/reservas' }
      : { t: '¡Mesa reservada!', s: `Te esperamos el ${DL[d.getDay()]} ${d.getDate()} de ${MONL[d.getMonth()]} a las ${rm.hora} · ${rm.pax} personas · ${rm.zona}`, back: '#/reservas' };
    rm.hora = null; go('#/hecho');
  },
  elegirPareja: el => { ap.pareja = [el.dataset.n, el.dataset.num]; ap.q = ''; render(); },
  quitarPareja: () => { ap.pareja = null; render(); },
  nivel: el => { ap.nivel = el.dataset.v; render(); },
  confirmarEvento: el => {
    const e = EVENTOS.find(x => x.id === el.dataset.ev);
    if (e.pareja && !ap.pareja) { $('#err').textContent = 'Elige a tu pareja para continuar'; return; }
    S.inscripciones.push({ id: 'i' + Date.now(), ev: e.id, pareja: ap.pareja ? ap.pareja[0] : null, nivel: ap.nivel }); save();
    done = { t: '¡Apuntado!', s: `${e.n} · ${e.fechaTxt}. Te avisaremos cuando salga el cuadro.`, back: '#/cuenta' };
    ap = { pareja: null, nivel: 'Medio', q: '' }; go('#/hecho');
  },
  desapuntar: el => { S.inscripciones = S.inscripciones.filter(i => i.ev !== el.dataset.ev); save(); render(); toast('Inscripción cancelada'); },
  cuTemp: el => { cu.temp = el.dataset.v; render(); },
  cuInscribir: el => {
    const c = CURSILLOS.find(x => x.id === el.dataset.v);
    const ok = FAMILIA.filter(f => { const m = f.rel.match(/(\d+) años/); const age = m ? +m[1] : 40; return age >= c.edad[0] && age <= c.edad[1]; });
    sheet(`<div class="serif" style="font-size:28px;color:var(--navy)">${c.n}</div><p class="muted" style="margin:2px 0 14px;font-size:14px">${c.h} · ${c.precio}</p><div class="k nv" style="margin-top:0">¿A quién inscribes?</div>
      ${ok.length ? ok.map(f => `<button class="person" style="margin-bottom:8px" data-act="cuOk" data-c="${c.id}" data-q="${f.nombre}"><div class="av">${f.nombre.split(' ').map(w => w[0]).join('')}</div><div><b>${f.nombre}</b><div class="muted" style="font-size:12.5px">${f.rel}</div></div></button>`).join('') : '<p class="muted">Nadie de tu familia tiene la edad de este cursillo.</p>'}
      <p class="muted" style="font-size:12.5px;margin-top:8px">Se cargará en tu cuota de socio</p>`);
  },
  cuOk: el => { S.inscripciones.push({ id: 'c' + Date.now(), cu: el.dataset.c, quien: el.dataset.q }); save(); closeLayers(); render(); toast(el.dataset.q.split(' ')[0] + ' inscrito/a ✓'); },
  cuBaja: el => { S.inscripciones = S.inscripciones.filter(i => i.id !== el.dataset.id); save(); render(); toast('Baja realizada'); }
};

/* ---------- formularios ---------- */
const F = {
  login: () => { if (!$('#u').value.trim() || !$('#p').value) { $('#err').textContent = 'Escribe tu número de socio y tu contraseña'; return; } S.logged = true; save(); go('#/inicio'); setTimeout(faceId, 500); },
  act1: () => { if (!$('#a1').value.trim()) { $('#err').textContent = 'Escribe tu número de socio o DNI'; return; } act.step = 2; render(); },
  act2: () => { if (!/^\d{6}$/.test($('#a2').value)) { $('#err').textContent = 'El código tiene 6 cifras'; return; } act.step = 3; render(); },
  act3: () => { if ($('#a3').value.length < 8) { $('#err').textContent = 'Mínimo 8 caracteres'; return; } S.logged = true; save(); act.step = 1; go('#/inicio'); setTimeout(faceId, 500); }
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
  let [, view = '', arg] = (location.hash || '').split('/');
  if (!S.logged && !['bienvenida', 'entrar', 'activar'].includes(view)) view = 'bienvenida';
  if (S.logged && ['', 'bienvenida', 'entrar', 'activar'].includes(view)) { view = 'inicio'; history.replaceState(null, '', '#/inicio'); }
  if (!V[view]) view = S.logged ? 'inicio' : 'bienvenida';
  document.documentElement.lang = S.lang;
  app.innerHTML = V[view](arg);
  if (view === 'apuntarme') { const b = $('#buscar'); if (b) { b.oninput = () => { ap.q = b.value; const pos = b.selectionStart; render(); const nb = $('#buscar'); nb.focus(); nb.setSelectionRange(pos, pos); }; } }
}
let lastView = '';
window.addEventListener('hashchange', () => { closeLayers(); const v = location.hash.split('/')[1]; if (v !== lastView) window.scrollTo(0, 0); lastView = v; render(); });
document.addEventListener('click', e => {
  const g = e.target.closest('[data-go]'); if (g) { e.preventDefault(); closeLayers(); go(g.dataset.go); return; }
  const a = e.target.closest('[data-act]'); if (a && A[a.dataset.act]) { e.preventDefault(); A[a.dataset.act](a); }
});
document.addEventListener('submit', e => { const f = e.target.dataset.form; if (f) { e.preventDefault(); F[f](); } });
/* parallax suave de la foto de portada */
window.addEventListener('scroll', () => { const h = $('#heroimg'); if (h && scrollY < 600) h.style.transform = `translateY(${scrollY * .3}px) scale(1.08)`; }, { passive: true });

render();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
