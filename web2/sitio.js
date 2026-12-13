/* =========================================================
   Web pública del Club Kai Eder (prototipo)
   Para consultar: sin inicio de sesión.
   ========================================================= */
const $ = (s, r = document) => r.querySelector(s);
const root = $('#root');
const LANG_KEY = 'kaieder_web_lang';
let LANG = localStorage.getItem(LANG_KEY) || 'es';
if (/[?&]shot\b/.test(location.search)) document.documentElement.classList.add('shot');
if (/nsopen/.test(location.search)) document.documentElement.classList.add('nsopen');

/* ---------- utilidades ---------- */
const MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const DIA = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const DIAc = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const fecha = iso => { const [y, m, d] = iso.split('-').map(Number); return d + ' ' + MES[m - 1].slice(0, 3) + ' ' + y; };
const slug = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, '-');
const tag = s => `<span class="tag t-${slug(s)}">${s}</span>`;
const NOW = new Date();
const HOY = new Date(); HOY.setHours(0, 0, 0, 0);
const addD = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
/* días especiales anunciados en Noticias */
const ABRE = ['2026-12-07'], CIERRA = ['2026-12-14', '2026-12-15'];
const isoD = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const esVerano = d => { const m = d.getMonth() + 1, dd = d.getDate(); return (m === 6 && dd >= 20) || m === 7 || m === 8 || (m === 9 && dd <= 15); };
const cerrado = d => CIERRA.includes(isoD(d)) || (!esVerano(d) && d.getDay() === 1 && !ABRE.includes(isoD(d)));
const hash = s => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
let toastT; const toast = m => { let el = $('.toast'); if (!el) { el = document.createElement('div'); el.className = 'toast'; document.body.appendChild(el); } el.textContent = m; el.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 2800); };

const ICO = {
  gym: '<path d="M6 7v10M18 7v10M3 9v6M21 9v6M6 12h12"/>', dance: '<circle cx="12" cy="4.5" r="2"/><path d="M12 7v6l-4 7M12 13l4 7M7 10l5-2 5 2"/>',
  sauna: '<path d="M8 4c-1 2 1 3 0 5M12 4c-1 2 1 3 0 5M16 4c-1 2 1 3 0 5M4 13h16v7H4z"/>', locker: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M12 3v18M9 8h1M14 8h1"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M8 7h7"/>', pingpong: '<circle cx="9" cy="10" r="6"/><path d="M13.5 14.5 20 21M19 6a2 2 0 1 0 0 .01"/>',
  music: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>', teen: '<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M11 18h2"/>',
  wifi: '<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>', plus: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/>',
  access: '<circle cx="12" cy="4" r="2"/><path d="M12 7v6h5l2 6M12 10H8"/><path d="M9.5 13.5a5 5 0 1 0 6 6"/>', office: '<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1M11 21v-3h2v3"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3M14 9l2 2"/>', sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  agua: '<path d="M2 15c2 0 2-1.5 4-1.5S8 15 10 15s2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5M2 19c2 0 2-1.5 4-1.5S8 19 10 19s2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5"/><circle cx="15" cy="6" r="2"/><path d="m6 11 4-5 4 3"/>',
  raqueta: '<ellipse cx="10" cy="9" rx="6" ry="7" transform="rotate(-35 10 9)"/><path d="m14 14 6 6M6 6l8 8M10 4l-4 8"/>', pelota: '<circle cx="12" cy="12" r="8"/><path d="M5 9c4 1 10 1 14 0M5 15c4-1 10-1 14 0"/>',
  equipo: '<circle cx="12" cy="12" r="9"/><path d="m12 7 4 3-1.5 5h-5L8 10zM12 3v4M21 10l-5 0M16.5 20l-2-5M7.5 20l2-5M3 10h5"/>', baile: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
  bienestar: '<path d="M12 20c-4-3-8-6-8-10a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 4-4 7-8 10z"/>', arrowL: '<path d="M15 5l-7 7 7 7"/>', arrowR: '<path d="M9 5l7 7-7 7"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', pin: '<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>', doc: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>', search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>'
};
const svg = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICO[n]}</svg>`;
const arrows = id => `<div class="arrs"><button class="arr" data-car="${id}" data-dir="-1" aria-label="Anterior">${svg('arrowL')}</button><button class="arr" data-car="${id}" data-dir="1" aria-label="Siguiente">${svg('arrowR')}</button></div>`;

/* ---------- horarios: cálculo ---------- */
const temporada = d => esVerano(d) ? 'ver' : 'inv';
function diaEf(d) { /* día de la semana efectivo o -1 si el club cierra */
  if (CIERRA.includes(isoD(d))) return -1;
  if (!esVerano(d) && d.getDay() === 1) return ABRE.includes(isoD(d)) ? 2 : -1;
  return d.getDay();
}
const tramos = (row, s, dow) => { const e = row[s].find(([ds]) => ds.includes(dow)); return e ? e[1] : []; };
const cierreDia = (s, dow) => { const t = tramos(HORARIO_VIS[0], s, dow); return t.length ? t[t.length - 1][1] : 22; };
const tramosR = (row, s, dow) => dow < 0 ? [] : tramos(row, s, dow).map(([a, b]) => [a, b === 'C' ? cierreDia(s, dow) : b]);
const hhmm = x => { x = x % 24; const h = Math.floor(x), m = Math.round((x - h) * 60); return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0'); };
const horaAhora = () => NOW.getHours() + NOW.getMinutes() / 60;
function estado(row) {
  const s = temporada(HOY), dow = diaEf(HOY), h = horaAhora(), t = tramosR(row, s, dow);
  if (!t.length) return { on: false, txt: dow < 0 ? 'Cerrado hoy' : row[s].length ? 'Hoy no abre' : 'Solo en verano' };
  const dentro = t.find(([a, b]) => h >= a && h < b);
  if (dentro) return { on: true, txt: 'Hasta las ' + hhmm(dentro[1]) };
  const sig = t.find(([a]) => a > h);
  return sig ? { on: false, txt: 'Abre a las ' + hhmm(sig[0]) } : { on: false, txt: 'Cerrado por hoy' };
}

/* ---------- textos ES / EU (menú y pie) ---------- */
const T = {
  inicio: ['Inicio', 'Hasiera'], noticias: ['Noticias', 'Albisteak'], club: ['El Club', 'Kluba'], instalaciones: ['Instalaciones', 'Instalazioak'], horarios: ['Horarios', 'Ordutegiak'], cursillos: ['Cursillos', 'Ikastaroak'],
  calendario: ['Calendario', 'Egutegia'], restaurante: ['Restaurante', 'Jatetxea'], socio: ['Hazte socio', 'Egin bazkide'], contacto: ['Contacto', 'Harremana']
};
const t = k => T[k][LANG === 'eu' ? 1 : 0];
const PAGES = ['inicio', 'restaurante', 'noticias', 'instalaciones', 'horarios', 'cursillos', 'calendario', 'club', 'socio', 'contacto'];

/* menú agrupado: primero el club, el restaurante aparte */
const L = (es, eu) => LANG === 'eu' ? eu : es;
const DD = a => [
  ['ins', t('instalaciones'), '#/instalaciones', ['instalaciones'], [['#/instalaciones/deporte', L('Deporte', 'Kirola')], ['#/instalaciones/espacio-social', L('Espacio social', 'Gizarte gunea')], ['#/instalaciones/servicios', L('Servicios', 'Zerbitzuak')]]],
  ['act', L('Actividades', 'Jarduerak'), '', ['cursillos', 'horarios', 'calendario', 'noticias'], [['#/cursillos', t('cursillos')], ['#/horarios', t('horarios')], ['#/calendario', t('calendario')], ['#/noticias', t('noticias')]]],
  ['clu', t('club'), '', ['club', 'contacto'], [['#/club', L('Historia y vida social', 'Historia eta bizitza soziala')], ['#/contacto', t('contacto')]]]
];
const menuArriba = active => DD().map(([k, n, h, ps, items]) => '<div class="dd dd-' + k + '">' + (h ? '<a class="dd-t' : '<button type="button" data-dd class="dd-t') + (ps.includes(active) ? ' on' : '') + '"' + (h ? ' href="' + h + '"' : ' aria-haspopup="true"') + '>' + n + '<i></i>' + (h ? '</a>' : '</button>')
  + '<div class="dd-p">' + items.map(([u, x]) => '<a href="' + u + '">' + x + '</a>').join('') + '</div></div>').join('')
  + '<a class="dd-r' + (active === 'restaurante' ? ' on' : '') + '" href="#/restaurante">' + t('restaurante') + '</a>';
const menuMovil = () => DD().map(([, n, h, , items]) => '<small>' + n + '</small>' + (h ? '<a href="' + h + '">' + L('Todo el club', 'Klub osoa') + '</a>' : '') + items.map(([u, x]) => '<a href="' + u + '">' + x + '</a>').join('')).join('') + '<small>' + t('restaurante') + '</small><a href="#/restaurante">' + t('restaurante') + '</a><a href="#/socio">' + t('socio') + '</a>';
document.addEventListener('click', e => {
  const b = e.target.closest('[data-dd]');
  document.querySelectorAll('.dd').forEach(d => d.classList.toggle('open', !!b && d === b.parentElement && !d.classList.contains('open')));
  if (e.target.closest('.dd a')) document.body.classList.add('dd-off');
});
document.addEventListener('mouseover', e => { if (!e.target.closest('.dd')) document.body.classList.remove('dd-off'); });
function nav(active) {
  return `<header class="nav"><div class="wrap in">
    <a class="brand" href="#/inicio"><img src="img/logo.png" alt="Club Kai Eder"><div><b>Kai Eder</b><small>PLENTZIA · 1963</small></div></a>
    <nav class="menu">${menuArriba(active)}</nav>
    <a class="btn o sm nav-socio" href="#/socio">${t('socio')}</a>
    <a class="acc-soc" href="${CLUB.app}" target="_blank" rel="noopener">Acceso socios</a><div class="lang"><button data-lang="es" class="${LANG === 'es' ? 'on' : ''}">ES</button><button data-lang="eu" class="${LANG === 'eu' ? 'on' : ''}">EU</button></div>
    <button class="burger" data-act="menu" aria-label="Menú"><svg width="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
  </div></header>
  <div class="mmenu" id="mm"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px"><div class="brand" style="color:#fff"><img src="img/logo.png" alt=""><div><b>Kai Eder</b></div></div><button data-act="close" style="width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.14);font-size:24px">×</button></div>
  ${menuMovil()}<a href="${CLUB.app}" target="_blank" rel="noopener" style="color:#FFB59A">Acceso socios ↗</a>
  <div style="margin-top:22px;display:flex;justify-content:space-between;align-items:center"><a href="tel:+34946770876" style="font-family:Inter;font-size:16px;border:0">${CLUB.tel1}</a><div class="lang" style="background:transparent;border-color:rgba(255,255,255,.4)"><button data-lang="es" style="${LANG === 'es' ? 'background:#fff;color:var(--navy)' : 'color:#fff'}">ES</button><button data-lang="eu" style="${LANG === 'eu' ? 'background:#fff;color:var(--navy)' : 'color:#fff'}">EU</button></div></div></div>`;
}
function footer() {
  return `<footer class="foot"><div class="wrap"><div class="fgrid">
    <div><div class="brand" style="color:#fff"><img src="img/logo.png" alt=""><div><b>Kai Eder</b><small style="color:#A9C0DD">PLENTZIA · 1963</small></div></div><p style="margin-top:18px">${CLUB.dir}, ${CLUB.cp} ${CLUB.pueblo}, ${CLUB.prov}<br><a href="tel:+34946770876">${CLUB.tel1}</a> · <a href="tel:+34946770877">${CLUB.tel2}</a><br>Restaurante: <a href="tel:+34944399475">${CLUB.telRest}</a><br><a href="mailto:${CLUB.email}">${CLUB.email}</a></p></div>
    <div><h6>${t('club')}</h6><p><a href="#/club">Historia, juntas y presidentes</a></p><p><a href="#/instalaciones">Deportes</a></p><p><a href="#/instalaciones/espacio-social">Espacio social</a></p><p><a href="#/instalaciones/servicios">Servicios</a></p><p><a href="#/instalaciones/galeria">Galería</a></p></div>
    <div><h6>Actividades</h6><p><a href="#/horarios">${t('horarios')}</a></p><p><a href="#/cursillos">${t('cursillos')}</a></p><p><a href="#/calendario">${t('calendario')}</a></p><p><a href="#/restaurante">${t('restaurante')}</a></p><p><a href="#/noticias">${t('noticias')}</a></p></div>
    <div><h6>Zona de socios</h6><p><a href="${CLUB.app}" target="_blank" rel="noopener">Iniciar sesión en la app ↗</a></p><p><a href="${CLUB.app}" target="_blank" rel="noopener">No recuerdo mi contraseña</a></p><p style="font-size:13px;opacity:.75">Reservas de pistas y txokos, torneos, inscripciones y notas informativas.</p></div>
    <div><h6>Descargas</h6><p><a href="${PDF.calendario}" target="_blank" rel="noopener">Calendario 2026 (PDF)</a></p><p><a href="${PDF.horarios}" target="_blank" rel="noopener">Horarios del club (PDF)</a></p><p><a href="${PDF.verano}" target="_blank" rel="noopener">Cursillos verano 2026 (PDF)</a></p><p><a href="${PDF.invierno}" target="_blank" rel="noopener">Cursillos invierno 26–27 (PDF)</a></p><p><a href="${PDF.solicitud}" target="_blank" rel="noopener">Solicitud de cursillos (PDF)</a></p></div>
  </div><div style="border-top:1px solid rgba(255,255,255,.12);margin-top:40px;padding-top:20px;display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap;font-size:13.5px"><span>© 2026 Club Kai Eder · prototipo de propuesta · Fotos de Plentzia: Zarateman (CC0) y Pmk58 (CC BY-SA 4.0), Wikimedia Commons</span><span>¿Eres socio? Reserva pistas y txokos desde la app del club · Castellano · Euskara</span></div></div></footer>`;
}
/* cabecera "en pico": foto con el título espaciado y el logo debajo */
const PICO = { 'Noticias': 'img/Terraza-toldo.jpg', 'Horarios': 'img/frontenis1.jpg', 'Cursillos': 'img/piscina1.jpg', 'Calendario': 'img/06_terraza.jpg', 'Contacto': 'img/plentzia_panorama.jpg', 'Instalaciones': 'img/tenis2.jpg', 'El club': 'img/recuerdos_Desde_Txurrua.jpg', 'Restaurante': 'img/Terraza-ria-1.jpg', 'Hazte socio': 'img/piscina2.jpg' };
const plain = s => s.replace(/<[^>]+>/g, '');
const pico = (img, title, eyebrow, crumb, sub, extra = '', bw = false) => `<div class="pico"><img class="ph ${bw ? 'bw' : ''}" src="${img}" alt=""><div class="pt"><div class="pe">${eyebrow}</div><h1>${plain(title)}</h1>${extra}</div></div>
  <div class="picob"><img src="img/logo.png" alt="Club Kai Eder"><b>CLUB KAI EDER</b><div class="crumbs"><a href="#/inicio">Inicio</a> / ${crumb}</div>${sub ? `<p class="sub">${sub}</p>` : ''}</div>`;
const CUR = (/cur=([a-n])/.exec(location.search) || [, 'n'])[1];
const AZ = (/azul=([0-3])/.exec(location.search) || [, '2'])[1];
const CAB = (/cab=([abc])/.exec(location.search) || [, 'c'])[1];
const FOTOCAB = { 'Noticias': 'img/plentzia_ria.jpg', 'Horarios': 'img/piscina3.jpg', 'Cursillos': 'img/piscina2.jpg', 'Calendario': 'img/06_terraza.jpg', 'Contacto': 'img/plentzia_panorama.jpg' };
const pageHeadA = (eyebrow, title, sub, crumb) => `<div class="wrap phead"><div class="crumbs"><a href="#/inicio">Inicio</a> / ${crumb}</div><div class="eyebrow or">${eyebrow}</div><h1 class="h1 serif" style="margin-top:10px">${title}</h1>${sub ? `<p class="sub">${sub}</p>` : ''}</div>`;
const pageHead = (eyebrow, title, sub, crumb) => { const im = FOTOCAB[crumb] || 'img/Terraza-ria.jpg';
  if (CAB === 'b') return pageHeadA(eyebrow, title, sub, crumb) + `<div class="wrap"><div class="phph"><img class="ph" src="${im}" alt=""></div></div>`;
  if (CAB === 'c') return `<div class="phbn"><img class="ph" src="${im}" alt=""><div class="wrap"><div class="crumbs"><a href="#/inicio">Inicio</a> / ${crumb}</div><div class="eyebrow" style="color:#FFB59A">${eyebrow}</div><h1 class="h1 serif">${title}</h1></div></div>${sub ? `<div class="wrap"><p class="sub phsub">${sub}</p></div>` : ''}`;
  return pageHeadA(eyebrow, title, sub, crumb); };

/* agenda: calendario del mes + lista de citas */
function agenda(full) {
  const meses = Object.keys(CALENDARIO), m = meses[st.ames], evs = CALENDARIO[m];
  const mn = MESNUM[m], first = new Date(2026, mn - 1, 1), dias = new Date(2026, mn, 0).getDate(), off = (first.getDay() + 6) % 7;
  const marca = {};
  evs.forEach(([d], k) => { const r = rango(d); if (!r) return; for (let i = r[0]; i <= r[1]; i++) { const one = r[0] === r[1]; if (!marca[i]) marca[i] = { k, one }; else if (one && !marca[i].one) marca[i] = { k, one }; } });
  let cells = ''; for (let i = 0; i < off; i++) cells += '<span></span>';
  for (let d = 1; d <= dias; d++) { const x = marca[d]; cells += x ? `<span><button class="${x.one ? 'a1' : 'ar'}" data-adia="${x.k}" aria-label="${d} de ${m.toLowerCase()}">${d}</button></span>` : `<span>${d}</span>`; }
  const ab = m.slice(0, 3).toLowerCase() + '.';
  return `<div class="agenda ${full ? 'full' : ''}">
    <div class="acal"><div class="ah"><button class="aarr" data-ames="-1" ${st.ames === 0 ? 'disabled' : ''} aria-label="Mes anterior">${svg('arrowL')}</button><b>${m.toUpperCase()}, 2026</b><button class="aarr" data-ames="1" ${st.ames === meses.length - 1 ? 'disabled' : ''} aria-label="Mes siguiente">${svg('arrowR')}</button></div>
      <div class="awk">${['LUN.', 'MAR.', 'MIÉ.', 'JUE.', 'VIE.', 'SÁB.', 'DOM.'].map(x => `<b>${x}</b>`).join('')}</div><div class="agr">${cells}</div>
      <a class="btn n abtn" href="${PDF.calendario}" target="_blank" rel="noopener">Descarga el calendario anual de actividades</a></div>
    <div class="alist" id="alist">${evs.map(([d, n, ty, x], k) => { const r = rango(d); return `<div class="ae" id="ae-${k}"><div class="ad">${r ? `<b>${r[0]}</b>${r[0] !== r[1] ? `<small>al ${r[1]}</small>` : ''}` : '<b>·</b><small>por fijar</small>'}</div><div class="ax"><p>${n}<span class="ety"> · ${ty}</span></p>${x ? `<small>${x}</small>` : ''}</div></div>`; }).join('')}</div>
  </div>`;
}

/* lo que ofrece el club: tres maneras de enseñarlo */
const OFERTA = [
  ['Piscinas', 'Dos piscinas descubiertas, de adultos e infantil, con hamacas, bar de verano y socorrista.', 'img/piscina3.jpg', 'deporte'],
  ['Tenis y pádel', 'Dos pistas de tenis y una de pádel, con escuela y torneos sociales.', 'img/tenis2.jpg', 'deporte'],
  ['Frontones', 'Frontón cubierto y descubierto para paleta, pelota y frontenis, llueva o no.', 'img/frontenis1.jpg', 'deporte'],
  ['Para los peques', 'Zona de recreo, sala infantil, cursillos desde los 4 años y fiestas cada verano.', 'img/Guarderia_1.jpg', 'espacio-social'],
  ['Vida de club', 'Terrazas sobre la ría, txokos y asador, conciertos, cócteles y campeonatos.', 'img/06_terraza.jpg', 'espacio-social'],
  ['Gimnasio y sauna', 'Gimnasio, tatami y sauna para cuidarte todo el año.', 'img/espaciosocial_03_club.jpg', 'deporte']
];
function oferta(v) {
  const top = `<div class="picob home" id="intro"><img src="img/logo.png" alt="Club Kai Eder"><b>CLUB KAI EDER</b>
    <p class="lead2">Un club deportivo y social de toda la vida, a la orilla de la ría de Plentzia.</p></div>`;
  if (v === 'd') return top + `<div class="wrap"><div class="ofd reveal">${OFERTA.slice(0, 5).map(([n, d, im, k]) => `<a class="ofp" href="#/instalaciones/${k}"><img class="ph" src="${im}" alt="${n}" loading="lazy"><div><b>${n}</b><span>${d}</span></div></a>`).join('')}</div>
    <div class="qlinks" style="margin-top:26px"><a href="#/instalaciones">Ver todas las instalaciones</a><a href="#/cursillos">Cursillos</a><a href="#/club">Historia</a></div></div>`;
  if (v === 'e') return top + `<div class="wrap"><div class="ofe reveal"><div class="ofl">${OFERTA.map(([n, d, , k], i) => `<a href="#/instalaciones/${k}" data-ofi="${i}" class="${i ? '' : 'on'}"><small>0${i + 1}</small><b>${n}</b><span>${d}</span></a>`).join('')}
      <div class="qlinks" style="justify-content:flex-start;margin-top:24px"><a href="#/instalaciones">Todas las instalaciones →</a></div></div>
    <div class="ofi">${OFERTA.map(([n, , im], i) => `<img class="ph ${i ? '' : 'on'}" src="${im}" alt="${n}" loading="lazy">`).join('')}</div></div></div>`;
  const items = OFERTA.map(([n, d, im, k]) => `<a class="ofm" href="#/instalaciones/${k}"><img class="ph" src="${im}" alt="${n}" loading="lazy"><b>${n}</b><span>${d}</span></a>`).join('');
  return top + `<div class="offwrap reveal"><div class="off">${items}${items}</div></div>
    <div class="qlinks" style="margin-top:6px"><a href="#/instalaciones">Instalaciones</a><a href="#/cursillos">Cursillos</a><a href="#/calendario">Calendario</a><a href="#/club">Historia</a></div>`;
}

/* resumen del club: todas las secciones, solo con las fotos más bonitas */
const RESUMEN = [
  ['Instalaciones', 'Dos piscinas, tenis, pádel, frontones y txokos frente a la ría.', 'img/piscina3.jpg', '#/instalaciones'],
  ['Restaurante', 'Menú del día, carta y cenas mirando al puerto. Abierto a todos.', 'img/Terraza-ria-1.jpg', '#/restaurante'],
  ['Cursillos', 'Natación, tenis, pádel, baile y bienestar para todas las edades.', 'img/tenis2.jpg', '#/cursillos'],
  ['El club', 'Más de seis décadas de historia y vida social en Plentzia.', 'img/recuerdos_Desde_Txurrua.jpg', '#/club'],
  ['Agenda', 'Fiestas, campeonatos, conciertos y planes durante todo el verano.', 'img/06_terraza.jpg', '#/calendario']
];
function resumen(v) {
  const top = `<div class="picob home" id="intro"><img src="img/logo.png" alt="Club Kai Eder"><b>CLUB KAI EDER</b>
    <p class="lead2">Un club deportivo y social de toda la vida, a la orilla de la ría de Plentzia.</p></div>`;
  const bw = n => n === 'El club' ? 'bw' : '';
  if (v === 'g') return top + `<div class="wrap"><div class="arcs">${RESUMEN.map(([n, d, im, h]) => `<a class="arc reveal" href="${h}"><div class="arci"><img class="ph ${bw(n)}" src="${im}" alt="${n}" loading="lazy"></div><b>${n}</b><span>${d}</span><em>Descubrir</em></a>`).join('')}</div></div>`;
  if (v === 'h') { const [f, ...r] = RESUMEN; return top + `<div class="wrap"><div class="edit reveal">
      <a class="edf" href="${f[3]}"><img class="ph" src="${f[2]}" alt="${f[0]}" loading="lazy"><div><small>Lo primero</small><b>${f[0]}</b><span>${f[1]}</span></div></a>
      <div class="edl">${r.map(([n, d, im, h]) => `<a href="${h}"><img class="ph ${bw(n)}" src="${im}" alt="${n}" loading="lazy"><div><b>${n}</b><span>${d}</span></div><i>→</i></a>`).join('')}</div></div></div>`; }
  return `<div id="intro"></div><section class="band reveal">${RESUMEN.map(([n, , im], i) => `<img class="ph ${bw(n)} ${i ? '' : 'on'}" src="${im}" alt="">`).join('')}
    <div class="wrap bandin"><div class="bandh"><img src="img/logo.png" alt=""><b>CLUB KAI EDER</b><p>Un club deportivo y social de toda la vida, a la orilla de la ría de Plentzia.</p></div>
      <div class="bandl">${RESUMEN.map(([n, d, , h], i) => `<a href="${h}" data-bdi="${i}" class="${i ? '' : 'on'}"><b>${n}</b><span>${d}</span></a>`).join('')}</div></div></section>`;
}

/* banda azul con una pregunta */
const PERFIL = [
  ['Familia', 'img/piscina2.jpg', 'Veranos tranquilos con los niños', ['Dos piscinas con socorrista, de adultos e infantil', 'Cursillos de natación, tenis y baile desde los 4 años', 'Fiestas infantiles y chocolatadas cada verano'], ['#/cursillos', 'Ver cursillos']],
  ['Deporte', 'img/tenis2.jpg', 'Deporte todo el año, junto al mar', ['Dos pistas de tenis, pádel y dos frontones', 'Gimnasio, tatami y sauna', 'Torneos y campeonatos sociales'], ['#/instalaciones', 'Ver instalaciones']],
  ['Restaurante', 'img/Terraza-ria-1.jpg', 'Una mesa frente al puerto', ['Menú del día, carta y cenas', 'Terraza y comedor mirando a la ría', 'Abierto también a quien no es socio'], ['#/restaurante/menu', 'Ver el menú']],
  ['Vida social', 'img/06_terraza.jpg', 'Un plan cada semana del verano', ['Conciertos, cócteles y sardinadas', 'Concursos gastronómicos y de fotografía', 'Txokos y asador para tus celebraciones'], ['#/calendario', 'Ver actividades']]
];
const DIA_KE = [['10:00', 'Partido de tenis', 'Las pistas, recién regadas, con la ría al fondo.', 'img/tenis2.jpg'], ['12:00', 'Baño en la piscina', 'Hamaca, socorrista y los niños en la infantil.', 'img/piscina3.jpg'], ['14:30', 'Comida en la terraza', 'Menú del día mirando al puerto.', 'img/Terraza-ria-1.jpg'], ['18:00', 'Pádel al caer la tarde', 'Un partido con amigos antes de cenar.', 'img/07-padel-27042023.jpg'], ['21:30', 'Cena frente a la ría', 'Y, algunos sábados, concierto en la terraza.', 'img/06_terraza.jpg']];
function pregunta(v) {
  const head = (q, p) => `<div class="bandh"><img src="img/logo.png" alt=""><b>CLUB KAI EDER</b><h3 class="bq">${q}</h3><p>${p}</p></div>`;
  const P0 = +((/perfil=([0-3])/.exec(location.search) || [, 0])[1]);
  if (v === 'j') return `<div id="intro"></div><section class="band qb reveal">${PERFIL.map(([, im], i) => `<img class="ph ${i === P0 ? 'on' : ''}" src="${im}" alt="">`).join('')}
    <div class="wrap bandin">${head('¿Te imaginas disfrutar todo el año frente a la ría?', 'Familia, deporte, buena mesa y amigos, junto a la playa de Plentzia.')}
      <div><div class="qchips">${PERFIL.map(([n], i) => `<button data-perfil="${i}" class="${i === P0 ? 'on' : ''}">${n}</button>`).join('')}</div>
        ${PERFIL.map(([, , t, l, [h, c]], i) => `<div class="qans ${i === P0 ? 'on' : ''}" data-pans="${i}"><h4 class="serif">${t}</h4><ul>${l.map(x => `<li>${x}</li>`).join('')}</ul><div class="vbtn" style="justify-content:flex-start;margin-top:22px"><a class="btn o" href="${h}">${c}</a><a class="btn g" style="color:#fff" href="#/socio">Hazte socio</a></div></div>`).join('')}</div></div></section>`;
  if (v === 'k') return `<div id="intro"></div><section class="band qb reveal">${DIA_KE.map((d, i) => `<img class="ph ${i ? '' : 'on'}" src="${d[3]}" alt="">`).join('')}
    <div class="wrap bandin">${head('¿Cómo sería<br>un día tuyo aquí?', 'Un sábado de verano cualquiera en el Kai Eder. Pasa por cada hora.')}
      <div class="qday">${DIA_KE.map(([h, t, d], i) => `<a href="#/instalaciones" data-dhora="${i}" class="${i ? '' : 'on'}"><small>${h}</small><div><b>${t}</b><span>${d}</span></div></a>`).join('')}
        <div class="vbtn" style="justify-content:flex-start;margin-top:24px"><a class="btn o" href="#/socio">Quiero vivirlo</a></div></div></div></section>`;
  const sab = [...Array(21)].map((_, i) => addD(HOY, i + 1)).filter(d => d.getDay() === 6 || d.getDay() === 3).slice(0, 4);
  return `<div id="intro"></div><section class="band qb reveal"><img class="ph on" src="img/Terraza-ria.jpg" alt="">
    <div class="wrap bandin">${head('¿Todavía no<br>conoces el club?', 'Ven a vernos. Te enseñamos las piscinas, las pistas, la terraza y el restaurante, sin compromiso.')}
      <form class="qvis" data-form="visita"><h4 class="serif">Reserva una visita guiada</h4>
        <div class="qdays">${sab.map((d, i) => `<button type="button" data-vdia="${i}" class="${i ? '' : 'on'}"><small>${DIAc[d.getDay()]}</small><b>${d.getDate()}</b><span>${MES[d.getMonth()].slice(0, 3)}</span></button>`).join('')}</div>
        <div class="qrow2"><input id="vn" placeholder="Nombre y apellido" autocomplete="name"><input id="vt" placeholder="Móvil" inputmode="tel"></div>
        <button class="btn o" style="width:100%;margin-top:12px">Reservar visita · 30 minutos</button><p class="qok" id="vok"></p></form></div></section>`;
}

/* restaurante en portada: otras dos maneras */
function restAlt(v) {
  const M = MENUS[HOY.getDay()], nom = x => Array.isArray(x) ? x[0] : x, f = cap(DIA[HOY.getDay()]) + ' ' + HOY.getDate() + ' de ' + MES[HOY.getMonth()];
  const menu = `<div class="rm"><div class="rmh"><span>Menú del día</span><small>${f}</small></div>
    <div class="rmg"><b>Primeros</b><p>${M.p.filter(x => !Array.isArray(x)).map(nom).join(' · ')}</p></div>
    <div class="rmg"><b>Segundos</b><p>${M.s.filter(x => !Array.isArray(x)).map(nom).join(' · ')}</p></div>
    <div class="rmg"><b>Postre</b><p>${M.d}</p></div>
    <div class="rmp"><span class="serif">24 €</span><small>Pan, agua y vino de la casa · menú infantil 14 €</small></div></div>`;
  const btns = `<div class="vbtn" style="justify-content:flex-start;margin-top:22px"><a class="btn o" href="#/restaurante/reservar">Reservar mesa</a><a class="btn g" style="color:var(--navy)" href="#/restaurante/carta">Ver la carta</a></div>`;
  const RT = /rtab=1/.test(location.search);
  if (v === 'd') { const carta = `<div class="poster"><div class="pcard"><div style="font-family:'Playfair Display',serif;font-style:italic;font-size:48px;line-height:.9">Carta</div><div style="font-family:'Cormorant Garamond',serif;font-style:italic;font-size:17px;color:#D85A30;margin-top:6px">Cocina de siempre, vistas a la ría</div>
      ${CARTA.map(([t, items]) => `<div class="ps">${t}</div>${items.filter(x => !x[2]).map(([n, p]) => `<div class="pd">${n} <span class="pr">${p}</span></div>`).join('')}`).join('')}</div></div>`;
    return `<section class="rc rd pst-${CEST} gl-${GLASS} reveal"><img class="ph" src="img/Terraza-ria-1.jpg" alt="Terraza del restaurante sobre la ría" loading="lazy">
    <div class="wrap rcin"><div class="rct"><div class="eyebrow" style="color:#FFB59A">Restaurante · abierto a todo el público</div><h2 class="h2 serif" style="color:#fff;margin-top:12px">Comer frente<br><em style="color:#FFB59A">a la ría</em></h2><p>No hace falta ser socio. Comedor y terraza mirando al puerto de Plentzia.</p>
        <div class="rdh"><div><small>Comidas</small><b>${HOY.getDay() === 0 || HOY.getDay() === 6 ? '14:00' : '13:30'} – 16:00</b></div><div><small>Cenas</small><b>21:00 – 23:00</b></div><div><small>Teléfono</small><b>${CLUB.telRest}</b></div></div>
        <div class="vbtn" style="justify-content:flex-start;margin-top:26px"><a class="btn o" href="#/restaurante/reservar">Reservar mesa</a></div></div>
      <div class="rdc"><div class="rdt"><button class="${RT ? '' : 'on'}" data-rtab="0">Menú del día</button><button class="${RT ? 'on' : ''}" data-rtab="1">Carta</button></div>
        <div class="rdp ${RT ? '' : 'on'}" data-rpan="0">${poster(M)}</div><div class="rdp ${RT ? 'on' : ''}" data-rpan="1">${carta}</div></div></div></section>`; }
  if (v === 'b') return `<section class="rb"><div class="wrap rbg">
    <div class="rbph reveal"><img class="ph" src="img/Terraza-ria-1.jpg" alt="Terraza del restaurante sobre la ría" loading="lazy"><span>Comidas ${HOY.getDay() === 0 || HOY.getDay() === 6 ? '14:00' : '13:30'} – 16:00 · Cenas 21:00 – 23:00</span></div>
    <div class="reveal"><div class="eyebrow or">Restaurante · abierto a todo el público</div><h2 class="h2 serif" style="margin-top:12px">Ven a conocernos:<br><em>comer frente a la ría</em></h2>
      <p class="sub" style="margin-top:14px">No hace falta ser socio. Comedor y terraza mirando al puerto de Plentzia.</p>${menu}${btns}</div></div></section>`;
  return `<section class="rc reveal"><img class="ph" src="img/Terraza-ria-1.jpg" alt="Terraza del restaurante sobre la ría" loading="lazy">
    <div class="wrap rcin"><div class="rct"><div class="eyebrow" style="color:#FFB59A">Restaurante · abierto a todo el público</div><h2 class="h2 serif" style="color:#fff;margin-top:12px">Comer frente<br><em style="color:#FFB59A">a la ría</em></h2><p>No hace falta ser socio.</p></div>
      <div class="rcc">${menu}${btns}</div></div></section>`;
}

/* agenda en portada: destacados o por meses */
function agDest() {
  const pick = [['Junio', 1], ['Julio', 1], ['Agosto', 0], ['Agosto', 13], ['Septiembre', 0]];
  const ev = pick.map(([m, i]) => [m, ...CALENDARIO[m][i]]);
  return `<div class="agd reveal">${ev.map(([m, d, n, ty, x]) => `<a href="#/calendario" class="agi"><small>${ty}</small><b class="serif">${d}</b><span>${m}</span><h4 class="serif">${n}</h4>${x ? `<p>${x}</p>` : ''}</a>`).join('')}</div>
    <div style="text-align:center;margin-top:30px"><a class="btn n" href="#/calendario">Ver las ${Object.values(CALENDARIO).flat().length} citas del verano</a></div>`;
}
function agMeses() {
  return `<div class="agm reveal">${Object.entries(CALENDARIO).map(([m, es]) => { const fe = es.filter(e => e[0]); return `<div class="agc"><div class="agch"><b>${m}</b><small>${es.length} ${es.length === 1 ? 'cita' : 'citas'}</small></div>${fe.slice(0, 5).map(([d, n]) => `<a href="#/calendario"><i>${d}</i><span>${n}</span></a>`).join('')}${es.length > 5 ? `<a href="#/calendario" class="agmas">y ${es.length - 5} más →</a>` : ''}</div>`; }).join('')}</div>
    <div style="text-align:center;margin-top:30px"><a class="btn n" href="#/calendario">Ver el calendario completo</a></div>`;
}

/* cuotas en portada: otras dos maneras */
function cuotasAlt(v) {
  const pasos = ['Envía la solicitud', 'Te llamamos y te enseñamos el club', 'Activas tu app y a disfrutar'];
  if (v === 'b') return `<section id="cuotas-home" class="cub"><div class="wrap">
    <div class="reveal" style="text-align:center"><div class="eyebrow or">Hazte socio</div><h2 class="h2 serif" style="margin-top:12px">Elige tu cuota y <em>empieza este verano</em></h2>
      <div class="cpasos">${pasos.map((x, k) => `<span><i>${k + 1}</i>${x}</span>`).join('<b></b>')}</div></div>
    <div class="cplans reveal">${CUOTAS.map(c => `<div class="cp ${c.hl ? 'hl' : ''}">${c.hl ? '<em>La más elegida</em>' : ''}<h5>${c.n}</h5><div class="ca serif">${c.a}<small>/mes</small></div><p class="cper">${c.per.replace('al mes · ', '')}</p><ul>${c.l.map(x => `<li>${x}</li>`).join('')}</ul><a class="btn ${c.hl ? 'o' : 'n'}" href="#/socio/solicitud" data-cuota="${c.n}">Solicitar ${c.n.toLowerCase()}</a></div>`).join('')}</div>
    <p class="muted reveal" style="text-align:center;font-size:14px;margin-top:18px">¿Dudas? Llama a la oficina del club: <b style="color:var(--navy)">${CLUB.tel1}</b></p></div></section>`;
  return `<section id="cuotas-home" class="cuc ${v === 'd' ? 'cucd' : ''}"><div class="wrap"><div class="cucg reveal">
    <div class="cucl">${v === 'd' ? '<img class="ph" src="img/piscina2.jpg" alt="">' : ''}<div class="eyebrow" style="color:#FFB59A">Hazte socio</div><h2 class="h2 serif" style="color:#fff;margin-top:12px">Elige tu cuota<br>y <em style="color:#FFB59A">empieza este verano</em></h2>
      <ol>${pasos.map(x => `<li>${x}</li>`).join('')}</ol><p>¿Dudas? Llama al <b>${CLUB.tel1}</b></p></div>
    <div class="cucr">${CUOTAS.map(c => `<div class="cr ${c.hl ? 'hl' : ''}"><div><h5>${c.n}${c.hl ? ' <em>La más elegida</em>' : ''}</h5><p>${c.l.slice(0, 3).join(' · ')}</p></div><div class="crp"><b class="serif">${c.a}</b><small>${c.per}</small></div><a class="btn ${c.hl ? 'o' : 'n'} sm" href="#/socio/solicitud" data-cuota="${c.n}">Solicitar</a></div>`).join('')}</div></div></div></section>`;
}

/* historia por años, con flechas */
const HIMG = [['img/historiaclub_01_primer_club.jpg', 'img/recuerdos_Primer_Club.jpg'], ['img/historiaclub_02_txurrua.jpg', 'img/recuerdos_Desde_Txurrua.jpg'], ['img/historiaclub_03_apertura.jpg', 'img/historiaclub_03a_piscina.jpg'], ['img/historiaclub_05_piscina.jpg', 'img/historiaclub_06_solarium.jpg'], ['img/historiaclub_50-ANIVERSARIO-CLUB.jpg', 'img/01_club.jpg'], ['img/Terraza-ria.jpg', 'img/piscina2.jpg']];
function historia() {
  const H = HISTORIA.hitos, i = st.hi, h = H[i], bw = i < 4 ? 'bw' : '';
  return `<div class="yrs">
    <div class="yline"><button class="arr" data-hi="${i - 1}" ${i === 0 ? 'disabled' : ''} aria-label="Anterior">${svg('arrowL')}</button>
      <div class="ytrack">${H.map((x, j) => `<button class="${j === i ? 'on' : ''}" data-hi="${j}"><i></i><span>${x.a}</span></button>`).join('')}</div>
      <button class="arr" data-hi="${i + 1}" ${i === H.length - 1 ? 'disabled' : ''} aria-label="Siguiente">${svg('arrowR')}</button></div>
    <div class="ybody"><div class="ybig">${h.a}</div><h3 class="serif">${h.t}</h3><p>${h.d}</p></div>
    <div class="yph">${HIMG[i].map(s => `<img class="ph ${bw}" src="${s}" alt="${h.t}" loading="lazy">`).join('')}</div>
  </div>`;
}

/* ---------- piezas reutilizables ---------- */
const stamp = iso => { const [y, m, d] = iso.split('-').map(Number); return `<div class="stamp"><small>${MES[m - 1].slice(0, 3)}</small><b>${d}</b><span>${y}</span></div>`; };
function nrow(n) {
  return `<a class="nrow reveal" href="#/noticias/${n.id}">${stamp(n.fecha)}<div class="nb">${tag(n.cat)}<h4>${n.t}</h4><p>${n.d.split('\n')[0]}</p></div>${n.img ? `<div class="nth"><img class="ph" src="${n.img}" alt=""></div>` : `<div class="nth none">${svg('doc')}</div>`}</a>`;
}
function instTile(x) {
  return x.img ? `<div class="it ${x.big ? 'big' : ''} reveal"><img class="ph" src="${x.img}" alt="${x.n}"><div class="c"><b>${x.n}</b><span>${x.s}</span></div></div>`
    : `<div class="it ico reveal"><span class="ii">${svg(x.ic)}</span><b>${x.n}</b><span>${x.s}</span></div>`;
}
function poster(menu) {
  const dish = x => Array.isArray(x) ? `<div class="pd">${x[0]} <span class="kid">(infantil)</span></div>` : `<div class="pd">${x}</div>`;
  const f = cap(DIA[HOY.getDay()]) + ', ' + HOY.getDate() + ' de ' + MES[HOY.getMonth()];
  return `<div class="poster"><div class="pcard">
    <div style="font-family:'Playfair Display',serif;font-style:italic;font-size:48px;line-height:.9">Menú <span style="font-style:normal;font-size:24px">del día</span></div>
    <div style="font-family:'Cormorant Garamond',serif;font-style:italic;font-size:17px;color:#D85A30;margin-top:6px">${f}</div>
    <div class="ps">Primeros</div>${menu.p.map(dish).join('')}<div class="ps">Segundos</div>${menu.s.map(dish).join('')}<div class="ps">Postre</div><div class="pd">${menu.d}</div>
    <div style="font-family:'Playfair Display',serif;font-style:italic;font-size:36px;margin-top:14px;line-height:1">24 €</div>
    <div style="font-family:'Cormorant Garamond',serif;font-style:italic;font-size:15px;color:#D85A30">menú infantil 14 €</div>
    <div style="font-family:'Cormorant Garamond',serif;font-size:14px;color:#6b7a8f;margin-top:8px">Pan, agua y vino de la casa incluidos</div></div></div>`;
}
function hoy() {
  const v = esVerano(HOY), dow = diaEf(HOY), s = temporada(HOY);
  const ed = tramosR(HORARIO_VIS[0], s, dow), rs = tramosR(HORARIO_VIS[2], s, dow), pi = tramosR(HORARIO_VIS[7], s, dow);
  const fmt = t => t.map(([a, b]) => hhmm(a) + ' – ' + hhmm(b)).join(' · ');
  return `<div class="wrap"><div class="card today">
    <div><small>HOY · ${DIA[HOY.getDay()].toUpperCase()} ${HOY.getDate()} ${MES[HOY.getMonth()].slice(0, 3).toUpperCase()}</small><b>${dow < 0 ? '<span class="dot off"></span>Cerrado hoy' : `<span class="dot"></span>Abierto de ${fmt(ed)}`}</b></div>
    <div><small>RESTAURANTE</small><b>${dow < 0 ? 'Cerrado' : fmt(rs).replace(' · ', ' y ')}</b></div>
    <div><small>PISTAS Y FRONTONES</small><b>${dow < 0 ? 'Cerrado' : fmt(pi)}</b></div>
    <div><small>PISCINAS</small><b>${v ? '<span class="dot"></span>10:00 – 21:00' : '<span class="dot off"></span>Desde junio'}</b></div>
    <div style="padding:10px 14px"><a class="btn n sm" href="#/horarios">Ver horarios</a></div></div></div>`;
}
const fija = () => NOTICIAS.find(n => n.fija);

/* ---------- horario visual (cronograma) ---------- */
function gantt(s, dow, conAhora) {
  const A = 9, B = 26, span = B - A, pc = x => ((x - A) / span * 100).toFixed(3) + '%';
  const ticks = []; for (let h = 10; h <= 26; h += 2) ticks.push(h);
  const h = horaAhora();
  const nowL = conAhora && h >= A && h <= B ? `<div class="gnow" style="--p:${(h - A) / span}"><span>Ahora · ${hhmm(h)}</span></div>` : '';
  return `<div class="gantt card">${nowL}
    <div class="gr gh"><div class="gl"></div><div class="gt">${ticks.map(x => `<span class="tick" style="left:${pc(x)}">${hhmm(x).slice(0, 2)}h</span>`).join('')}</div></div>
    ${HORARIO_VIS.map((r, i) => { const t = tramosR(r, s, dow); return `<div class="gr"><div class="gl"><i style="background:${r.c}"></i><div><b>${r.n}</b>${r.s ? `<small>${r.s}</small>` : ''}</div></div><div class="gt">${ticks.map(x => `<span class="gline" style="left:${pc(x)}"></span>`).join('')}${t.length ? t.map(([a, b]) => `<span class="gb" style="left:${pc(a)};width:${((b - a) / span * 100).toFixed(3)}%;--c:${r.c};animation-delay:${i * 35}ms"><em>${hhmm(a)} – ${hhmm(b)}</em></span>`).join('') : `<span class="gx">${dow < 0 ? 'Club cerrado' : !r[s].length ? 'Solo en verano' : 'Este día no abre'}</span>`}</div></div>`; }).join('')}
  </div>`;
}
function ahoraGrid(n) {
  const rows = n ? HORARIO_VIS.filter((_, i) => [0, 2, 3, 7, 5, 8, 10, 13].includes(i)) : HORARIO_VIS;
  return `<div class="now">${rows.map(r => { const e = estado(r); return `<div class="nw2 ${e.on ? 'on' : ''}"><span class="dot ${e.on ? '' : 'off'}"></span><div><b>${r.n}</b><small>${e.txt}</small></div></div>`; }).join('')}</div>`;
}

/* ---------- cursillos ---------- */
const DSEM = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
const TIPOIC = { Agua: 'agua', Raqueta: 'raqueta', Pelota: 'pelota', Equipo: 'equipo', Baile: 'baile', Bienestar: 'bienestar' };
const TIPOFOTO = { Agua: ['img/piscina1.jpg', 'Natación, waterpolo y aquagym en las piscinas del club'], Raqueta: ['img/tenis2.jpg', 'Escuela de tenis en las dos pistas del club'], Pelota: ['img/deportes_frontenis_frontenis2.jpg', 'Pelota en el frontón descubierto'], Equipo: ['img/deportes_pista_10_pista.jpg', 'Futbito, baloncesto y patines en la pista polideportiva'], Baile: ['img/espaciosocial_04_club.jpg', 'Danza, rítmica, ballet y bailes en pareja'], Bienestar: ['img/Terraza-toldo.jpg', 'Pilates, yoga, GAP, hipopresivos y mantenimiento'] };
function crow(c, open) {
  return `<details class="crow reveal t-${slug(c.tipo)}" ${open ? 'open' : ''}><summary>
    <div class="cn"><h4>${c.n}</h4><div class="cm">${c.ed} · ${c.fr}</div></div>
    <div class="wk">${DSEM.map(d => `<span class="${c.dias.includes(d) ? 'on' : ''}">${d}</span>`).join('')}</div>
    <div class="cp"><b>${c.p}</b><small>${c.pu}</small></div><span class="chev">${svg('arrowR')}</span></summary>
    <div class="cd"><p class="cdh"><b>${c.h}</b></p>${c.det ? `<ul>${c.det.map(d => `<li>${d}</li>`).join('')}</ul>` : ''}${c.p2 ? `<p class="muted" style="margin-top:6px">También: ${c.p2}</p>` : ''}</div></details>`;
}

/* ---------- calendario ---------- */
function rango(d) { if (!d) return null; const m = d.match(/(\d+)\D+(\d+)/); return m ? [+m[1], +m[2]] : [+d, +d]; }
function miniCal(mes, evs) {
  const mn = MESNUM[mes], first = new Date(2026, mn - 1, 1), dias = new Date(2026, mn, 0).getDate(), off = (first.getDay() + 6) % 7;
  const marca = {}; evs.forEach(([d, , ty]) => { const r = rango(d); if (!r) return; for (let i = r[0]; i <= r[1]; i++) { marca[i] = marca[i] || { single: false, range: false, ty }; if (r[0] === r[1]) { marca[i].single = true; marca[i].ty = ty; } else marca[i].range = true; } });
  let cells = ''; for (let i = 0; i < off; i++) cells += '<span></span>';
  for (let d = 1; d <= dias; d++) { const m = marca[d]; cells += m ? `<button class="${m.single ? 'ev1' : 'evr'}" data-cdia="${mes}-${d}">${d}</button>` : `<span>${d}</span>`; }
  return `<div class="mcal"><div class="mh">${['L', 'M', 'X', 'J', 'V', 'S', 'D'].map(x => `<b>${x}</b>`).join('')}</div><div class="mg">${cells}</div></div>`;
}

/* ---------- lightbox ---------- */
let LB = { list: [], i: 0 };
function lbOpen(list, i) { LB = { list, i }; let el = $('#lb'); if (!el) { el = document.createElement('div'); el.id = 'lb'; document.body.appendChild(el); } lbDraw(); el.classList.add('open'); }
function lbDraw() { const el = $('#lb'), [src, cap2] = LB.list[LB.i]; el.innerHTML = `<button class="lbx" data-lbx="close" aria-label="Cerrar">×</button><button class="arr lbp" data-lbx="-1">${svg('arrowL')}</button><figure><img src="${src}" alt=""><figcaption>${cap2 || ''} <span>${LB.i + 1} / ${LB.list.length}</span></figcaption></figure><button class="arr lbn" data-lbx="1">${svg('arrowR')}</button>`; }

/* =========================================================
   PÁGINAS
   ========================================================= */
const P = {};

P.inicio = () => '<div class="vhero solo h-b near0" id="vhero"><div id="dron" class="vmap"></div>'
  + '<div class="vt"><h1>Frente a la ría,<br>desde 1963</h1><div class="vbtn"><a class="btn o lg" href="#/instalaciones">Conocer el club</a><a class="btn g lg" style="color:#fff" href="#/restaurante/reservar">Reservar mesa</a></div></div>'
  + '<div class="dattr">Vista 3D · Ortofoto PNOA © Instituto Geográfico Nacional</div></div>';
P.inicio0 = () => {
  const f = fija(), ns = NOTICIAS.filter(n => !n.fija).slice(0, 4);
  const cv = CURSILLOS['Verano 2026'], ci = CURSILLOS['Invierno 2026–27'];
  const R = st.res, d0 = addD(HOY, R.day), libres = ['13:30', '14:00', '14:30', '15:00', '21:00', '21:30', '22:00'].filter(h => !(R.day === 0 && +h.slice(0, 2) <= NOW.getHours()) && hash('m' + isoD(d0) + h) % 5 !== 0).slice(0, 5);
  const panels = [
    ['Verano', 'Piscinas y familias', [['img/piscina2.jpg', 'Dos piscinas descubiertas', 'Adultos e infantil · de 10:00 a 21:00', 'deporte'], ['img/Guarderia_1.jpg', 'Zona de recreo', 'Niños de 0 a 7 años', 'espacio-social'], ['img/serviciosclub_guarderia_Guarderia_3.jpg', 'Sala infantil', 'Con personal cualificado', 'servicios'], ['img/deportes_pista_12_vgen.jpg', 'Bar de verano', 'Junto a las piscinas', 'espacio-social'], ['img/horizontal-image-1.jpg', 'Taquillas y hamacas', 'Zona de piscinas', 'espacio-social']]],
    ['Deporte', 'Frontones, tenis y pádel', [['img/tenis2.jpg', 'Dos pistas de tenis', 'Escuela y torneo social', 'deporte'], ['img/07-padel-27042023.jpg', 'Pista de pádel', 'Junto a las piscinas', 'deporte'], ['img/frontenis1.jpg', 'Frontón cubierto', 'Para jugar llueva o no', 'deporte'], ['img/deportes_frontenis_frontenis2.jpg', 'Frontón descubierto', 'Paleta, pelota y frontenis', 'deporte'], ['img/deportes_pista_10_pista.jpg', 'Pista polideportiva', 'Futbito, baloncesto y patines', 'deporte']]],
    ['Espacio social', 'Terrazas, salones y txokos', [['img/Terraza-ria.jpg', 'Terraza principal', 'Sobre la ría de Plentzia', 'espacio-social'], ['img/Cafeteria_1.jpg', 'Cafetería', 'Banderillas, bocadillos y platos combinados', 'servicios'], ['img/espaciosocial_TOLDO.jpg', 'Terraza de juegos', 'Mus, cartas y tertulia', 'espacio-social'], ['img/serviciosclub_cafeteria_Sofa.jpg', 'Salón de TV', 'Deporte en directo', 'espacio-social'], ['img/Txoko_asador.jpg', 'Txokos y asador', 'Con reserva previa', 'servicios']]],
    ['Y además', 'Para todo el año', [['img/espaciosocial_20140604_144840.jpg', 'Sala de juegos', 'Para todas las edades', 'espacio-social'], ['img/espaciosocial_03_club.jpg', 'Gimnasio, tatami y sauna', 'Musculación, artes marciales y relax', 'deporte'], ['img/serviciosclub_cafeteria_Mimbre.jpg', 'Biblioteca', 'De 11:00 a 21:00', 'espacio-social'], ['img/serviciosclub_cafeteria_Mus.jpg', 'Kutxi y la Boîte', 'Pimpón y discoteca', 'espacio-social'], ['img/espaciosocial_05_club.jpg', 'Zona WiFi', 'Cafetería, salones, terrazas y piscinas', 'servicios']]]
  ];
  const sp = [6, 3, 3, 3, 3];
  const evs = Object.entries(CALENDARIO).flatMap(([m, es]) => es.filter(e => e[0]).map(e => [m, ...e]));
  const desde = CUOTAS.map(c => parseInt(c.a)).sort((a, b) => a - b)[0], nInst = Object.values(INSTALACIONES).reduce((n, x) => n + x.grupos.reduce((a, g) => a + g[1].length, 0), 0);
  const SL = [['img/Terraza-ria.jpg', 'La terraza sobre la ría', '50% 60%'], ['img/piscina2.jpg', 'Las piscinas en verano', '50% 50%'], ['img/plentzia_ria.jpg', 'La ría de Plentzia', '50% 50%'], ['img/tenis2.jpg', 'Las pistas de tenis', '50% 50%'], ['img/06_terraza.jpg', 'La terraza principal', '50% 50%']];
  return `<div class="vhero h-${HERO}" id="vhero"><div class="vsl">${SL.map(([im, , pos], i) => `<div class="vs" style="background-image:url(${im});background-position:${pos};animation-delay:${i * 7}s"></div>`).join('')}</div><div id="dron" class="vmap"></div>
    <div class="vt"><div class="pe">Club Kai Eder · Plentzia</div><h1>Frente a la ría,<br>desde 1963</h1>
      <div class="vbtn"><a class="btn o lg" href="#/socio">Hazte socio</a><a class="btn g lg" style="color:#fff" href="#/restaurante/reservar">Reservar mesa</a></div></div>
    <div class="vcap">${SL.map(([, c], i) => `<span style="animation-delay:${i * 7}s">${c}</span>`).join('')}</div>
    <div class="vbar">${SL.map((_, i) => `<i><b style="animation-delay:${i * 7}s"></b></i>`).join('')}</div>
    <div class="dcap"><small>A vista de dron</small><b id="dcap">Plentzia, desde el cielo</b></div><div class="dbar" id="dbar"><i></i><i></i><i></i></div>
    <div class="dattr">Vista 3D · Ortofoto PNOA © Instituto Geográfico Nacional</div>
    <a class="vdown" href="#/inicio" data-scroll="intro" aria-label="Bajar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 9l6 6 6-6"/></svg></a></div>
${['j', 'k', 'l'].includes(INTRO) ? pregunta(INTRO) : ['g', 'h', 'i'].includes(INTRO) ? resumen(INTRO) : ['d', 'e', 'f'].includes(INTRO) ? oferta(INTRO) : INTRO === 'b' ? `  <div class="wrap" id="intro"><div class="cifras reveal">${[['2', 'piscinas al aire libre'], [nInst, 'instalaciones y servicios'], [CURSILLOS['Verano 2026'].length + CURSILLOS['Invierno 2026–27'].length, 'cursillos para todas las edades'], [String(2026 - 1963), 'años frente a la ría']].map(([a, b]) => `<div><b class="serif">${a}</b><span>${b}</span></div>`).join('')}
    <div class="cfc"><small>Cuota desde</small><b class="serif">${desde} €<i>/mes</i></b><a class="btn o sm" href="#/socio">Hazte socio</a></div></div></div>
` : INTRO === 'c' ? `  <section class="bienv" id="intro"><div class="wrap bgrid">
    <div class="reveal"><div class="eyebrow or">Bienvenidos</div><h2 class="h2 serif" style="margin-top:12px">Un club de toda la vida,<br><em>a la orilla de la ría</em></h2>
      <p class="lead2" style="margin:18px 0 0;text-align:left">Desde 1963, familias de Plentzia y de todo Bizkaia vienen al Kai Eder a nadar, jugar al tenis y al pádel, aprender en los cursillos y comer frente al puerto.</p>
      <div class="blinks">${[['#/instalaciones', 'Instalaciones', 'Piscinas, tenis, pádel, frontones y txokos'], ['#/cursillos', 'Cursillos', 'Para niños y adultos, también no socios'], ['#/club', 'Historia', 'Más de seis décadas de club']].map(([h, a, b]) => `<a href="${h}"><b>${a}</b><span>${b}</span><i>→</i></a>`).join('')}</div></div>
    <div class="bph reveal"><img class="ph" src="img/Terraza-ria.jpg" alt="Terraza sobre la ría" loading="lazy"><span>Cuota desde <b>${desde} €/mes</b></span></div></div></section>
` : `  <div class="picob home" id="intro"><img src="img/logo.png" alt="Club Kai Eder"><b>CLUB KAI EDER</b>
    <p class="lead2">Club deportivo y social creado por y para sus socios, a la orilla de la ría de Plentzia.</p>
    <nav class="qlinks"><a href="#/instalaciones">Instalaciones</a><a href="#/cursillos">Cursillos</a><a href="#/calendario">Calendario</a><a href="#/club">Historia</a><a href="#/noticias">Noticias</a></nav>
    <div class="desde">Cuota desde <b>${desde} €/mes</b> · <a href="#/socio" data-scroll2="cuotas">Ver cuotas</a></div></div>
`}

${REST === 'a' ? `  <section class="restsec"><div class="wrap">
    <div class="head reveal"><div><div class="eyebrow or">Restaurante · abierto a todo el público</div><h2 class="h2 serif" style="margin-top:10px">Ven a conocernos:<br><em>comer frente a la ría</em></h2></div><p class="sub">No hace falta ser socio. Menú del día, carta y cenas con reserva previa, con el comedor y la salita privada mirando al puerto.</p></div>
    <div class="rest2">
      <div class="reveal">${poster(MENUS[HOY.getDay()])}</div>
      <div class="rphoto reveal"><img class="ph" src="img/Terraza-ria-1.jpg" alt="Terraza del restaurante"><span class="tg2">Terraza sobre la ría</span></div>
      <div class="card qbook reveal">
        <div class="eyebrow or">Reserva en 1 minuto</div>
        <h3 class="serif">Mesas libres ${R.day === 0 ? 'hoy' : DIA[d0.getDay()]}</h3>
        <div class="days mini">${[0, 1, 2, 3, 4].map(i => { const x = addD(HOY, i), c = cerrado(x); return `<button class="day ${i === R.day ? 'on' : ''} ${c ? 'off' : ''}" data-rday="${i}">${i === 0 ? 'HOY' : DIAc[x.getDay()].toUpperCase()}<b>${x.getDate()}</b></button>`; }).join('')}</div>
        ${cerrado(d0) ? '<p class="muted" style="margin-top:12px">Ese día el club está cerrado.</p>' : `<div class="qsl">${libres.map(h => `<a class="slot" href="#/restaurante/reservar" data-qhora="${h}">${h}</a>`).join('') || '<span class="muted">Completo</span>'}</div>`}
        <div class="qrow"><span>Comidas</span><b>${HOY.getDay() === 0 || HOY.getDay() === 6 ? '14:00 – 16:00' : '13:30 – 16:00'}</b></div><div class="qrow"><span>Cenas</span><b>21:00 – 23:00</b></div><div class="qrow"><span>Teléfono</span><b><a href="tel:+34944399475">${CLUB.telRest}</a></b></div>
        <div style="display:flex;gap:8px;margin-top:16px"><a class="btn o" style="flex:1" href="#/restaurante/reservar">Reservar mesa</a><a class="btn g" style="color:var(--navy)" href="#/restaurante/carta">Carta</a></div>
      </div>
    </div></div></section>` : restAlt(REST)}


  <section style="padding-top:0"><div class="wrap">
    <div class="head reveal"><div><div class="eyebrow or">Agenda</div><h2 class="h2 serif" style="margin-top:10px">Un verano<br><em>lleno de planes</em></h2></div><a class="btn g sm" style="color:var(--navy)" href="#/calendario">Calendario completo</a></div>
    ${AG === 'b' ? agDest() : AG === 'c' ? agMeses() : `<div class="reveal agv-${AG}">${agenda(false)}</div>`}</div></section>

${CUO === 'a' ? `  <section id="cuotas-home"><div class="wrap"><div class="join ph-join reveal"><img class="jbg" src="img/piscina2.jpg" alt="" loading="lazy">
    <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:20px;flex-wrap:wrap;position:relative;z-index:1;margin-bottom:30px"><div><div class="eyebrow" style="color:#FFB59A">Hazte socio</div><h2 class="h2 serif" style="color:#fff;margin-top:10px">Elige tu cuota<br>y <em style="color:#FFB59A">empieza este verano</em></h2></div>
      <div class="jsteps">${['Envía la solicitud', 'Te llamamos y te enseñamos el club', 'Activas tu app y a disfrutar'].map((x, i) => `<div><i>${i + 1}</i>${x}</div>`).join('')}</div></div>
    <div class="plans">${CUOTAS.map(c => `<div class="pl ${c.hl ? 'hl' : ''}"><h5>${c.n}${c.hl ? ' · la más elegida' : ''}</h5><div class="a">${c.a}</div><small>${c.per}</small><ul>${c.l.slice(0, 3).map(x => `<li>${x}</li>`).join('')}</ul><a class="btn ${c.hl ? 'o' : 'w'} sm" style="width:100%;margin-top:14px" href="#/socio/solicitud" data-cuota="${c.n}">Solicitar ${c.n.toLowerCase()}</a></div>`).join('')}</div></div></div></section>` : cuotasAlt(CUO)}
`;
};

P.noticias = (id) => {
  if (id && id !== 'todas') {
    const i = NOTICIAS.findIndex(x => x.id === id), n = NOTICIAS[i];
    if (n) {
      const prev = NOTICIAS[i - 1], next = NOTICIAS[i + 1];
      return `<div class="wrap phead" style="max-width:900px"><div class="crumbs"><a href="#/inicio">Inicio</a> / <a href="#/noticias">Noticias</a></div>
      <div style="display:flex;gap:18px;align-items:center">${stamp(n.fecha)}<div style="min-width:0">${tag(n.cat)}<h1 class="h1 serif ntit" style="margin-top:8px">${n.t}</h1></div></div>
      ${n.img ? `<div class="nimg ${/\.png$/.test(n.img) ? 'contain' : ''}"><img class="ph" src="${n.img}" alt=""></div>` : ''}
      <div class="ntext">${n.d.split('\n').map(p => `<p>${p}</p>`).join('')}</div>
      ${n.cartel ? `<div class="card" style="padding:16px 20px;margin-top:18px;display:flex;gap:12px;align-items:center;color:var(--muted);font-size:14.5px"><span style="width:24px;color:var(--orange)">${svg('doc')}</span>En la web actual este aviso se publicó como cartel; en la nueva web el club escribiría aquí el texto completo.</div>` : ''}
      <div class="npn">${prev ? `<a class="card" href="#/noticias/${prev.id}"><small>← Más reciente</small><b>${prev.t}</b></a>` : '<span></span>'}${next ? `<a class="card" href="#/noticias/${next.id}" style="text-align:right"><small>Anterior →</small><b>${next.t}</b></a>` : ''}</div></div>`;
    }
  }
  const cats = ['Todas', ...new Set(NOTICIAS.map(n => n.cat))];
  return pageHead('Tablón del club', 'Noticias', (NOT >= 'g' ? '' : `Las ${NOTICIAS.length} noticias y avisos publicados por el Club Kai Eder.`), 'Noticias') +
    `<div class="stick"><div class="wrap" style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between">
      ${NOT >= 'd' ? '<span></span>' : `<div class="chips">${cats.map(c => `<button class="chip ${st.ncat === c ? 'on' : ''}" data-ncat="${c}">${c}</button>`).join('')}</div>`}
      ${NOT >= 'g' ? buscadorNoticias(cats) : `<label class="srch">${svg('search')}<input id="nq" placeholder="Buscar: piscinas, txoko, pádel…" value="${esc(st.nq)}"></label>`}</div></div>
    <div class="wrap" style="padding-top:14px;padding-bottom:60px" id="nres">${noticiasLista()}</div>`;
};
const NOT = (/not=([a-h])/.exec(location.search) || [, 'h'])[1];
const NL = (/nl=([a-f])/.exec(location.search) || [, 'd'])[1];
const nex = n => n.d.split('\n')[0];
const nmesKey = n => cap(MES[+n.fecha.slice(5, 7) - 1]) + ' ' + n.fecha.slice(0, 4);
const nimg = n => n.img ? '<img class="ph ' + (/\.png$/.test(n.img) ? 'ct' : '') + '" src="' + n.img + '" alt="" loading="lazy">' : '';
const NFB = ['img/Terraza-ria.jpg', 'img/plentzia_ria.jpg', 'img/06_terraza.jpg', 'img/piscina2.jpg'];
const nfoto = (n, i) => n.img && !/\.png$/.test(n.img) ? n.img : NFB[i % NFB.length];
const nfec = n => { const [y, m, d] = n.fecha.split('-').map(Number); return d + ' ' + MES[m - 1].slice(0, 3) + ' ' + y; };
function nArchivo(rest) {
  return rest.length ? '<details class="nar reveal"><summary>Archivo de noticias <i>' + rest.length + '</i></summary><div class="nal">' + rest.map(n => '<a href="#/noticias/' + n.id + '"><i>' + nfec(n) + '</i><b class="serif">' + n.t + '</b><small>' + n.cat + '</small></a>').join('') + '</div></details>' : '';
}
function notD(list) {
  const it = list.slice(0, 10), rest = list.slice(10);
  return '<div class="esc reveal"><div class="car" id="car-esc">' + it.map((n, i) => '<figure class="panel esl"><img class="ph" src="' + nfoto(n, i) + '" alt="" loading="lazy"><figcaption><small>' + n.cat + ' · ' + nfec(n) + '</small><h3 class="serif">' + n.t + '</h3><p>' + nex(n) + '</p><a class="btn o sm" href="#/noticias/' + n.id + '">Leer la noticia</a></figcaption></figure>').join('') + '</div>'
    + '<div class="escb"><span class="iscnt" id="cnt-esc">1 / ' + it.length + '</span><div class="isprog"><i id="prog-esc" style="width:' + (100 / it.length) + '%"></i></div>' + arrows('esc') + '</div></div>'
    + '<div class="est reveal">' + it.map((n, i) => '<button data-goto="esc" data-i="' + i + '"><b>' + nfec(n) + '</b><span>' + n.t + '</span></button>').join('') + '</div>' + nArchivo(rest);
}
function notE(list) {
  const it = list.slice(0, 12), rest = list.slice(12);
  return '<div class="nsh reveal"><h2 class="serif">Últimas noticias</h2>' + arrows('nst') + '</div><div class="car strip nss reveal" id="car-nst">' + it.map((n, i) => '<a class="nsc" href="#/noticias/' + n.id + '"><div class="nsi"><img class="ph" src="' + nfoto(n, i) + '" alt="" loading="lazy"></div><small>' + n.cat + ' · ' + nfec(n) + '</small><h4 class="serif">' + n.t + '</h4><p>' + nex(n) + '</p></a>').join('') + '</div>' + nArchivo(rest);
}
function notF(list) {
  const it = list.slice(0, 8), rest = list.slice(8);
  return '<div class="nhx reveal"><div class="nhf">' + it.map((n, i) => '<div class="nhs ' + (i ? '' : 'on') + '"><img class="ph" src="' + nfoto(n, i) + '" alt=""><div><small>' + n.cat + ' · ' + nfec(n) + '</small><h3 class="serif">' + n.t + '</h3><p>' + nex(n) + '</p></div></div>').join('') + '</div>'
    + '<div class="nhl">' + it.map((n, i) => '<a href="#/noticias/' + n.id + '" data-nhi="' + i + '" class="' + (i ? '' : 'on') + '"><i>' + nfec(n) + '</i><b class="serif">' + n.t + '</b><em>→</em></a>').join('') + '</div></div>' + nArchivo(rest);
}
const NMALAS = ['serviciosclub_txokos_Txoko_bielo', 'serviciosclub_cafeteria_Tucson', 'Guarderia_1', 'Guarderia_2', 'historiaclub_08_fiesta_infantiil', 'deportes_pista_10_pista', 'espaciosocial_20140605_101229'];
const nbuena = n => n.img && !/\.png$/.test(n.img) && !NMALAS.some(x => n.img.includes(x));
const nbox = n => { const [y, m, d] = n.fecha.split('-').map(Number); return '<div class="ngd"><b>' + d + '</b><small>' + MES[m - 1].slice(0, 3) + '</small></div>'; };
function buscadorNoticias(cats) {
  const temas = cats.filter(c => c !== 'Todas');
  return '<div class="nsw"><label class="srch big">' + svg('search') + '<input id="nq" autocomplete="off" placeholder="Buscar una noticia…" value="' + esc(st.nq) + '"></label>'
    + '<div class="nsd" id="nsd"><b>Buscar por tema</b><div>' + temas.map(c => '<button data-ncat="' + c + '"><span>' + c + '</span><i>' + NOTICIAS.filter(n => n.cat === c).length + '</i></button>').join('') + '</div></div></div>'
    + (st.ncat !== 'Todas' ? '<button class="nact" data-ncat="Todas">' + st.ncat + ' <i>×</i></button>' : '');
}
const NHI = +((/nhi=([0-9])/.exec(location.search) || [, 0])[1]);
function notT(list) {
  const it = list.slice(0, 9), rest = list.slice(9);
  const grp = arr => { const g = {}; arr.forEach(n => (g[nmesKey(n)] = g[nmesKey(n)] || []).push(n)); return g; };
  const item = n => { const [y, m, d] = n.fecha.split('-').map(Number); const ph = nbuena(n) ? '<div class="tnf"><img class="ph" src="' + n.img + '" alt="" loading="lazy"></div>' : '';
    return '<a class="tli-i' + (ph ? ' foto' : '') + '" href="#/noticias/' + n.id + '"><span class="tl-dt"><b>' + d + '</b><small>' + MES[m - 1].slice(0, 3) + '</small></span><span class="tl-dot"></span><div class="tl-c">' + ph + '<div class="tl-x"><small>' + n.cat + '</small><h4 class="serif">' + n.t + '</h4><p>' + nex(n) + '</p></div></div></a>'; };
  const block = g => NL === 'f' ? '<div class="tl-m"><div class="tl-l">' + Object.entries(g).map(([k, ns]) => '<div class="tl-mk"><span>' + k + '</span></div>' + ns.map(item).join('')).join('') + '</div></div>' : Object.entries(g).map(([k, ns]) => '<div class="tl-m"><h3 class="serif tl-mh">' + k + '</h3><div class="tl-l">' + ns.map(item).join('') + '</div></div>').join('');
  return '<div class="tlx tl-' + NL + ' reveal">' + block(grp(it)) + '</div>'
    + (rest.length ? '<details class="nar reveal"><summary>Ver el resto de noticias <i>' + rest.length + '</i></summary><div class="tlx tl-' + NL + '">' + block(grp(rest)) + '</div></details>' : '');
}
function notH(list) {
  if (NL >= 'd') return notT(list);
  const it = list.slice(0, 9), rest = list.slice(9);
  const g = {}; rest.forEach(n => (g[nmesKey(n)] = g[nmesKey(n)] || []).push(n));
  const dt = n => { const [y, m, d] = n.fecha.split('-').map(Number); return '<span class="ndt">' + d + ' <b>' + MES[m - 1].slice(0, 3) + '</b></span>'; };
  const fila = n => '<a class="nlr" href="#/noticias/' + n.id + '"><div class="nlf">' + dt(n) + '</div><div class="nlt"><small>' + n.cat + '</small><h4 class="serif">' + n.t + '</h4><p>' + nex(n) + '</p></div>' + (NL === 'c' && nbuena(n) ? '<div class="nli"><img class="ph" src="' + n.img + '" alt="" loading="lazy"></div>' : '<em>→</em>') + '</a>';
  return '<div class="nlx nl-' + NL + ' reveal"><div class="nll">' + it.map(fila).join('') + '</div></div>'
    + (rest.length ? '<details class="nar reveal"><summary>Ver el resto de noticias <i>' + rest.length + '</i></summary>' + Object.entries(g).map(([k, ns]) => '<h5 class="ngm">' + k + '</h5><div class="nlx nl-' + NL + '"><div class="nll">' + ns.map(fila).join('') + '</div></div>').join('') + '</details>' : '');
}
function notG(list) {
  const it = list.slice(0, 7), rest = list.slice(7);
  const g = {}; rest.forEach(n => (g[nmesKey(n)] = g[nmesKey(n)] || []).push(n));
  const fila = (n, i) => '<a class="ngr ' + (i === NHI ? 'on' : '') + '" ' + (i != null ? 'data-nhi="' + i + '" ' : '') + 'href="#/noticias/' + n.id + '">' + nbox(n) + '<div class="ngt"><small>' + n.cat + '</small><h4 class="serif">' + n.t + '</h4></div><em>→</em></a>';
  const panel = (n, i) => nbuena(n)
    ? '<div class="nhs ' + (i === NHI ? 'on' : '') + '"><img class="ph" src="' + n.img + '" alt=""><div><small>' + n.cat + ' · ' + nfec(n) + '</small><h3 class="serif">' + n.t + '</h3><p>' + nex(n) + '</p><a class="btn o sm" href="#/noticias/' + n.id + '">Leer la noticia</a></div></div>'
    : '<div class="nhs txt ' + (i === NHI ? 'on' : '') + '"><div><small>' + n.cat + ' · ' + nfec(n) + '</small><h3 class="serif">' + n.t + '</h3><p>' + nex(n) + '</p><a class="btn o sm" href="#/noticias/' + n.id + '">Leer la noticia</a></div></div>';
  return '<div class="ngx reveal"><div class="ngl">' + it.map(fila).join('') + '</div><aside class="ngp"><div class="nhf">' + it.map(panel).join('') + '</div></aside></div>'
    + (rest.length ? '<details class="nar reveal"><summary>Ver el resto de noticias <i>' + rest.length + '</i></summary>' + Object.entries(g).map(([k, ns]) => '<h5 class="ngm">' + k + '</h5><div class="ngl2">' + ns.map(n => fila(n, null)).join('') + '</div>').join('') + '</details>' : '');
}
function notA(list) {
  const dest = list.find(n => n.img && !/\.png$/.test(n.img)) || list[0], rest = list.filter(x => x !== dest), g = {};
  rest.forEach(n => (g[nmesKey(n)] = g[nmesKey(n)] || []).push(n));
  return '<a class="nfa reveal" href="#/noticias/' + dest.id + '"><div class="nfai">' + nimg(dest) + '</div><div class="nfat"><div class="nfm">Última noticia · ' + fecha(dest.fecha) + '</div><h2 class="serif">' + dest.t + '</h2><p>' + nex(dest) + '</p><u>Leer la noticia →</u></div></a>'
    + Object.entries(g).map(([k, ns]) => '<section class="nmg reveal"><h3 class="serif">' + k + '</h3><div>' + ns.map(n => '<a class="nrw" href="#/noticias/' + n.id + '"><i>' + (+n.fecha.slice(8)) + '</i><div><small>' + n.cat + '</small><b class="serif">' + n.t + '</b><span>' + nex(n) + '</span></div><em>→</em></a>').join('') + '</div></section>').join('');
}
function notB(list) {
  const meses = ['Últimas', ...new Set(list.map(nmesKey))];
  if (st.nmes >= meses.length) st.nmes = 0;
  const sel = st.nmes === 0 ? list.slice(0, 6) : list.filter(n => nmesKey(n) === meses[st.nmes]);
  return '<div class="nbt reveal">' + meses.map((m, i) => '<button class="' + (i === st.nmes ? 'on' : '') + '" data-nmes="' + i + '"><b>' + m.split(' ')[0] + '</b><small>' + (i === 0 ? 'las 6 más recientes' : m.split(' ')[1] + ' · ' + list.filter(n => nmesKey(n) === m).length) + '</small></button>').join('') + '</div>'
    + '<div class="nbg">' + sel.map(n => '<a class="nbc ' + (n.img ? '' : 'sin') + '" href="#/noticias/' + n.id + '">' + (n.img ? '<div class="nbi">' + nimg(n) + '</div>' : '') + '<div class="nbx"><small>' + n.cat + ' · ' + fecha(n.fecha) + '</small><h4 class="serif">' + n.t + '</h4><p>' + nex(n) + '</p><u>Leer →</u></div></a>').join('') + '</div>';
}
function notC(list) {
  const dest = list.find(n => n.cat === 'Aviso') || list[0], rest = list.filter(x => x !== dest);
  return '<a class="ncb reveal" href="#/noticias/' + dest.id + '"><div><small>Aviso destacado · ' + fecha(dest.fecha) + '</small><h3 class="serif">' + dest.t + '</h3><p>' + nex(dest) + '</p></div><u>Leer el aviso →</u></a>'
    + '<div class="ncg">' + rest.map(n => '<a class="ncc reveal ' + (n.img ? '' : 'sin') + '" href="#/noticias/' + n.id + '">' + (n.img ? '<div class="nci">' + nimg(n) + '</div>' : '') + '<div class="ncx"><small>' + n.cat + ' · ' + fecha(n.fecha) + '</small><h4 class="serif">' + n.t + '</h4><p>' + nex(n) + '</p></div></a>').join('') + '</div>';
}
function noticiasLista() {
  const q = slug(st.nq.trim());
  const list = NOTICIAS.filter(n => (st.ncat === 'Todas' || n.cat === st.ncat) && (!q || slug(n.t + ' ' + n.d).includes(q)));
  if (!list.length) return '<p class="muted" style="padding:30px 0">No hay noticias con ese filtro.</p>';
  if (NOT === 'h') return notH(list);
  if (NOT === 'g') return notG(list);
  if (NOT === 'd') return notD(list);
  if (NOT === 'e') return notE(list);
  if (NOT === 'f') return notF(list);
  if (NOT === 'a') return notA(list);
  if (NOT === 'b') return notB(list);
  if (NOT === 'c') return notC(list);
  const g = {}; list.forEach(n => { const k = cap(MES[+n.fecha.slice(5, 7) - 1]) + ' ' + n.fecha.slice(0, 4); (g[k] = g[k] || []).push(n); });
  return Object.entries(g).map(([k, ns]) => `<h3 class="mhd">${k}<span>${ns.length}</span></h3><div class="nlist2 two">${ns.map(nrow).join('')}</div>`).join('');
}

const CLV = (/cl=([a-c])/.exec(location.search) || [, 'a'])[1];
const clFoto = (i, c) => '<img class="ph ' + (i < 4 ? 'bw' : '') + ' ' + (c || '') + '" src="' + HIMG[i][0] + '" alt="' + HISTORIA.hitos[i].t + '" loading="lazy">';
function clA() {
  return '<div class="cla"><span class="cla-p"></span>' + HISTORIA.hitos.map((h, i) => '<article class="cla-i ' + (i % 2 ? 'r' : '') + ' reveal"><div class="cla-t"><b class="serif">' + h.a + '</b><h3 class="serif">' + h.t + '</h3><p>' + h.d + '</p></div><i class="cla-d"></i><figure>' + clFoto(i) + '</figure></article>').join('') + '</div>';
}
function clB() {
  return '<div class="clb"><div class="clb-p"><div class="clb-f">' + HISTORIA.hitos.map((h, i) => '<figure class="' + (i ? '' : 'on') + '">' + clFoto(i) + '<figcaption class="serif">' + h.a + '</figcaption></figure>').join('') + '</div></div><div class="clb-l">' + HISTORIA.hitos.map((h, i) => '<article class="clb-i"><small>0' + (i + 1) + '</small><h3 class="serif">' + h.t + '</h3><p>' + h.d + '</p></article>').join('') + '</div></div>';
}
function clC() {
  return HISTORIA.hitos.map((h, i) => '<section class="clc ' + (i % 2 ? 'r' : '') + '"><div class="clc-i">' + clFoto(i) + '</div><div class="clc-t reveal"><b class="serif">' + h.a + '</b><h3 class="serif">' + h.t + '</h3><p>' + h.d + '</p></div></section>').join('');
}
document.addEventListener('scroll', () => { const c = document.querySelector('.cla'); if (!c) return; const r = c.getBoundingClientRect(), mid = innerHeight * .6; c.style.setProperty('--p', Math.max(0, Math.min(r.height, mid - r.top)) + 'px'); c.querySelectorAll('.cla-i').forEach(a => a.classList.toggle('on', a.getBoundingClientRect().top + a.offsetHeight / 2 < mid)); }, { passive: true });
document.addEventListener('scroll', () => { const it = document.querySelectorAll('.clb-i'); if (!it.length) return; let k = 0; it.forEach((el, i) => { if (el.getBoundingClientRect().top < innerHeight * .55) k = i; }); document.querySelectorAll('.clb-f figure').forEach((f, i) => f.classList.toggle('on', i === k)); }, { passive: true });
P.club = () => {
  const H = HISTORIA;
  return `${pico('img/recuerdos_Desde_Txurrua.jpg', 'Historia y vida social', 'Desde 1963', 'El club', 'Una entidad deportiva y social creada por y para sus socios: un lugar de esparcimiento, recreo y descanso, y para practicar toda clase de deportes.', '', true)}
  <div class="wrap"><div class="clst reveal">${[['1961', 'Nace la sociedad'], ['275', 'Socios fundadores'], ['480', 'Acciones iniciales'], ['1963', 'Inauguración, en agosto'], [String(2026 - 1963), 'Años de club']].map(([a, b]) => `<div><b class="serif">${a}</b><span>${b}</span></div>`).join('')}</div></div>
  <section><div class="wrap">
    <div class="head reveal" style="justify-content:center;text-align:center"><div><div class="eyebrow or">Línea del tiempo</div><h2 class="h2 serif" style="margin-top:10px">De Txurrua <em>a hoy</em></h2></div></div>
    ${CLV === 'b' ? clB() : CLV === 'c' ? '' : clA()}</div></section>${CLV === 'c' ? clC() : ''}
  <section class="presec"><div class="wrap">
    <div class="head reveal"><div><div class="eyebrow" style="color:#FFB59A">Presidentes</div><h2 class="h2 serif" style="margin-top:10px;color:#fff">Quienes han<br><em>llevado el timón</em></h2></div></div>
    <div class="pres2">${H.presidentes.map(([a, b, c], i) => `<div class="pr reveal"><span class="n serif">${i + 1}</span><small>${a}</small><b>${b}</b><em>${c}</em></div>`).join('')}</div></div></section>
  <section><div class="wrap">
    <div class="head reveal"><div><div class="eyebrow or">Recuerdos</div><h2 class="h2 serif" style="margin-top:10px">El club <em>en imágenes</em></h2></div>${arrows('rec')}</div>
    <div class="car strip" id="car-rec">${H.fotos.map(([s, c], i) => `<button class="rec" data-lb="rec" data-i="${i}"><img class="ph" src="${s}" alt="${c}" loading="lazy"><span>${c}</span></button>`).join('')}</div>
    <div class="head reveal" style="margin-top:70px"><div><div class="eyebrow or">Para saber más</div><h2 class="h2 serif" style="margin-top:10px">Historia y juntas de los inicios</h2></div></div>
    <div class="card reveal" style="overflow:hidden">
      <details class="acc"><summary>La historia del club, texto íntegro</summary><div class="bd"><p>${H.texto}</p></div></details>
      <details class="acc"><summary>Primer consejo de administración · 21/12/1962</summary><div class="bd">${H.consejo.map(x => `<div>${x}</div>`).join('')}</div></details>
      <details class="acc"><summary>Primera junta directiva</summary><div class="bd">${H.junta.map(x => `<div>${x}</div>`).join('')}</div></details>
    </div></div></section>`;
};

const ISEC = [
  { k: 'deporte', key: 'Deportes', t: 'Deporte', h: 'Para jugar <em>todo el año</em>', fotos: [['piscina3', 'Dos piscinas descubiertas'], ['07-padel-27042023', 'Pista de pádel'], ['tenis2', 'Dos pistas de tenis'], ['piscina2', 'Dos piscinas descubiertas'], ['deportes_tenis_tenis3', 'Dos pistas de tenis'], ['frontenis1', 'Frontón cubierto'], ['deportes_frontenis_frontenis2', 'Frontón descubierto'], ['deportes_pista_10_pista', 'Pista polideportiva']] },
  { k: 'espacio-social', key: 'Espacio social', t: 'Espacio social', h: 'Terrazas, salones <em>y txokos</em>', fotos: [['Terraza-ria', 'Terraza principal'], ['06_terraza', 'Terraza principal'], ['Comedor', 'Restaurante'], ['Cafeteria_1', 'Cafetería'], ['espaciosocial_TOLDO', 'Terraza de juegos de mesa'], ['serviciosclub_cafeteria_Sofa', 'Salón de TV'], ['espaciosocial_20140604_144840', 'Sala de juegos'], ['deportes_pista_12_vgen', 'Bar de verano'], ['serviciosclub_txokos_Txoko_bielo', 'Dos txokos'], ['Txoko_asador', 'Un asador'], ['Guarderia_1', 'Zona de recreo infantil'], ['horizontal-image-1', 'Zona de taquillas y hamacas'], ['espaciosocial_03_club', 'Oficinas de Administración']] },
  { k: 'servicios', key: 'Servicios', t: 'Servicios', h: 'Todo lo que <em>el club te ofrece</em>', fotos: [['Comedor', 'Restaurante'], ['Terraza-ria-1', 'Restaurante'], ['Cafeteria_1', 'Cafetería'], ['Barra', 'Cafetería'], ['serviciosclub_guarderia_Guarderia_3', 'Sala infantil'], ['Guarderia_1', 'Sala infantil'], ['Txoko_asador', 'Txokos']] }
];
const INS = (/ins=([a-jo])/.exec(location.search) || [, 'h'])[1];
const INSG = 'ghij'.includes(INS);
const insAll = x => INSTALACIONES[x.key].grupos.flatMap(g => g[1]);
const insFoto = it => it.img ? it.img : null;
const insGal = () => '<section class="igal" id="sec-galeria"><div class="head reveal"><div><div class="eyebrow or">04 · Galería</div><h2 class="h2 serif" style="margin-top:10px">El club <em>en imágenes</em></h2></div>' + arrows('gal') + '</div><div class="car strip" id="car-gal">' + GALERIA.map((src, i) => '<button class="gph" data-lb="gal" data-i="' + i + '"><img class="ph" src="' + src + '" alt="" loading="lazy"></button>').join('') + '</div></section>';
const insHead = () => pageHead('Club Kai Eder', 'Instalaciones', 'Dos piscinas, tenis, pádel, frontones, gimnasio, txokos, restaurante y mucho más, frente a la ría de Plentzia.', 'Instalaciones');
const INSMAL = ['Dos txokos', 'Zona de recreo infantil', 'Sala infantil', 'Pista polideportiva', 'Frontón descubierto'];
const insFotos = () => ISEC.flatMap(x => insAll(x).filter(it => it.img && !INSMAL.includes(it.n)).map(it => Object.assign({ sec: x.t }, it)));
const insSin = () => ISEC.map(x => '<p class="ic-o"><b>' + x.t + '</b> ' + insAll(x).filter(it => !it.img).map(it => it.n).join(' · ') + '</p>').filter((p, i) => insAll(ISEC[i]).some(it => !it.img)).join('');
/* plano del club sobre la ortofoto: posiciones estimadas */
const INSPX = [
  { n: 'Dos piscinas descubiertas', p: [[550, 395], [600, 605]] },
  { n: 'Dos pistas de tenis', p: [[363, 523], [457, 484]] },
  { n: 'Pista de pádel', p: [[318, 415]] },
  { n: 'Pista polideportiva', p: [[425, 632]] },
  { n: 'Frontón cubierto', p: [[690, 355]] },
  { n: 'Frontón descubierto', p: [[650, 455]] }
];
const insPunto = ([px, py]) => { const W = 512 * Math.pow(2, 18), c = CLUBXY, rad = Math.PI / 180;
  const x = (c[0] + 180) / 360 * W + (px - 600), y0 = (1 - Math.log(Math.tan(c[1] * rad) + 1 / Math.cos(c[1] * rad)) / Math.PI) / 2 * W + (py - 400);
  return [x / W * 360 - 180, Math.atan(Math.sinh(Math.PI * (1 - 2 * y0 / W))) / rad]; };
let INSMAP = null;
const insDato = n => INSTALACIONES.Deportes.grupos[0][1].find(it => it.n === n);
const INSCORTO = ['Piscinas', 'Tenis', 'Pádel', 'Polideportiva', 'Frontón cubierto', 'Frontón descubierto'];
const INSVISTA = {
  Deportes: [['img/piscina3.jpg', 'Dos piscinas descubiertas'], ['img/dron_1.png', 'Pistas y piscinas, desde la ría'], ['img/tenis2.jpg', 'Dos pistas de tenis'], ['img/07-padel-27042023.jpg', 'Pista de pádel'], ['img/dron_4.png', 'Piscinas, frontones y playa'], ['img/frontenis1.jpg', 'Frontón cubierto']],
  'Espacio social': [['img/Terraza-ria.jpg', 'Terraza principal'], ['img/Comedor.jpg', 'Restaurante'], ['img/Cafeteria_1.jpg', 'Cafetería'], ['img/06_terraza.jpg', 'Terraza sobre la ría']],
  Servicios: [['img/Barra.jpg', 'Cafetería'], ['img/Comedor.jpg', 'Restaurante'], ['img/Txoko_asador.jpg', 'Txokos y asador']]
};
const INSTXT = { Deportes: ['Espacios deportivos', 'Deporte <em>todo el año</em>'], 'Espacio social': ['Espacio social', 'Terrazas, salones <em>y txokos</em>'], Servicios: ['Servicios', 'Todo lo que <em>el club te ofrece</em>'] };
function insG() {
  return insHero() + (INS === 'h' ? insH() : INS === 'i' ? insI() : INS === 'j' ? insJ() : insG0());
}
function insHero() {
  return '<section class="ig"><div class="ig-map" id="ig-map"></div><div class="ig-ph"><img class="ph nit" src="img/historiaclub_11_club_aire.jpg" alt=""></div>'
    + '<div class="ig-t"><small>Club Kai Eder · Plentzia</small><h1>Instalaciones</h1></div>'
    + '<div class="ig-c" id="ig-c"></div>'
    + '<div class="ig-b"><span>El club, desde el aire</span><div>' + INSCORTO.map((n, i) => '<button data-igp="' + i + '"><i>' + (i + 1) + '</i>' + n + '</button>').join('') + '</div><a href="#/instalaciones" data-scroll="ig-mas">Y mucho más <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 9l6 6 6-6"/></svg></a></div>'
    + '<div class="dattr">Ortofoto PNOA © Instituto Geográfico Nacional · posiciones aproximadas</div></section><span id="ig-mas"></span>';
}
const INSDEF = { Deportes: 'img/dron_1.png', 'Espacio social': 'img/Terraza-ria.jpg', Servicios: 'img/Terraza-ria-1.jpg' };
const insLista = x => insAll(x).map(it => '<li><b>' + it.n + '</b><span>' + it.s + '</span></li>').join('');
const insMas = x => { const seen = new Set(), out = []; const add = (src, c) => { if (!src || seen.has(src) || /dron_/.test(src)) return; seen.add(src); out.push([src, c]); };
  INSVISTA[x.key].forEach(([a, b]) => add(a, b)); insAll(x).filter(it => it.img && !INSMAL.includes(it.n)).forEach(it => add(it.img, it.n)); x.fotos.filter(([f, c]) => !INSMAL.includes(c) && !/Guarderia|vgen|10_pista/.test(f)).forEach(([f, c]) => add('img/' + f + '.jpg', c)); return out; };
function insH() {
  return ISEC.map((x, i) => '<section class="ih" id="sec-' + x.k + '"><img class="ph" src="' + INSDEF[x.key] + '" alt="" loading="lazy"><div class="ih-s"></div><div class="wrap ih-w reveal"><small>0' + (i + 1) + ' · ' + INSTXT[x.key][0] + '</small><h2 class="serif">' + INSTXT[x.key][1] + '</h2><p>' + INSTALACIONES[x.key].intro + '</p><div class="ih-p">' + INSVISTA[x.key].filter(v => !/.png$/.test(v[0])).slice(0, 4).map(([im, n]) => '<figure class="cin"><img class="ph" src="' + im + '" alt="' + n + '" loading="lazy"><figcaption>' + n + '</figcaption></figure>').join('') + '</div><button class="ih-m" data-lb="ins" data-k="' + x.k + '">Ver más fotos <i>' + insMas(x).length + '</i></button><ul>' + insLista(x) + '</ul></div></section>').join('')
    + insCierre();
}
const insCierre = () => '<section class="ie-b reveal"><img class="ph nit" src="img/tenis2.jpg" alt=""><div class="wrap"><small>Para socios</small><h2 class="serif">Reserva tu pista<br>desde la app del club</h2><p>Pistas, txokos y mucho más, a un toque.</p><a class="btn o" href="#/socio">Hazte socio</a></div></section><div class="wrap" style="padding-bottom:40px">' + insGal() + '</div>';
function insI() {
  let n = 0;
  return '<section class="ii"><div class="wrap ii-w"><div class="ii-p"><div class="ii-f">' + ISEC.map(x => '<img class="ph on-' + x.k + '" data-ixs="' + x.k + '" src="' + INSDEF[x.key] + '" alt="">').join('') + insFotos().map(it => '<img class="ph" data-ixi="' + it.n + '" src="' + it.img + '" alt="">').join('') + '</div><div class="ii-c" id="ii-c"></div></div>'
    + '<div class="ii-l"><small>Todo el club</small><h2 class="serif">Cada espacio, <em>uno a uno</em></h2>' + ISEC.map(x => '<h4 data-ixh="' + x.k + '">' + x.t + '</h4>' + insAll(x).map(it => '<a class="ii-r" href="#/instalaciones" data-ix="' + it.n + '" data-ixk="' + x.k + '" data-ixm="' + (it.img && !INSMAL.includes(it.n) ? 1 : 0) + '" data-ixd="' + it.s.replace(/"/g, '') + '"><i>' + String(++n).padStart(2, '0') + '</i><b class="serif">' + it.n + '</b><span>' + it.s + '</span></a>').join('')).join('') + '</div></div></section>' + insCierre();
}
function insJ() {
  return '<section class="ij"><div class="wrap"><div class="ij-h"><small>Y mucho más</small><h2 class="serif">Todo lo que ofrece el club</h2></div><div class="ij-t">' + ISEC.map((x, i) => '<button class="' + (i ? '' : 'on') + '" data-jt="' + x.k + '">' + x.t + '<i>' + insAll(x).length + '</i></button>').join('') + '</div>'
    + ISEC.map((x, i) => '<div class="ij-b ' + (i ? '' : 'on') + '" data-jb="' + x.k + '"><figure class="cin"><img class="ph" src="' + INSDEF[x.key] + '" alt=""></figure><ul>' + insAll(x).map(it => '<li data-jp="' + (it.img && !INSMAL.includes(it.n) ? it.img : '') + '" data-jd="' + INSDEF[x.key] + '"><b>' + it.n + '</b><span>' + it.s + '</span></li>').join('') + '</ul></div>').join('') + '</div></section>' + insCierre();
}
function insG0() {
  return ''
    + ISEC.map((x, i) => { const its = insAll(x), con = its.filter(it => it.img && !INSMAL.includes(it.n)), sin = its.filter(it => !it.img || INSMAL.includes(it.n)), vista = INSVISTA[x.key], id = 'co' + i;
      return '<section class="co" id="sec-' + x.k + '"><div class="wrap co-o reveal"><div class="co-t"><small>' + INSTXT[x.key][0] + '</small><h2 class="serif">' + INSTXT[x.key][1] + '</h2><p>' + INSTALACIONES[x.key].intro + '</p><div class="co-a">' + arrows(id) + '<span class="iscnt" id="cnt-' + id + '">1 / ' + vista.length + '</span></div></div>'
        + '<div class="car co-c" id="car-' + id + '">' + vista.map(([im, n]) => '<figure class="panel cin"><img class="ph" src="' + im + '" alt="' + n + '" loading="lazy"><figcaption>' + n + '</figcaption></figure>').join('') + '</div></div>'
        + '<div class="wrap co-g reveal">' + con.map(it => '<a class="co-s" href="#/instalaciones"><div class="cin"><img class="ph" src="' + it.img + '" alt="" loading="lazy"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17L17 7M9 7h8v8"/></svg></i></div><b>' + it.n + '</b><span>' + it.s + '</span></a>').join('') + '</div>'
        + (sin.length ? '<div class="wrap co-y reveal"><b>Y además</b>' + sin.map(it => '<span>' + it.n + '<em>' + it.s + '</em></span>').join('') + '</div>' : '') + '</section>'; }).join('')
    + '<section class="ie-b reveal"><img class="ph nit" src="img/tenis2.jpg" alt=""><div class="wrap"><small>Para socios</small><h2 class="serif">Reserva tu pista<br>desde la app del club</h2><p>Pistas, txokos y mucho más, a un toque.</p><a class="btn o" href="#/socio">Hazte socio</a></div></section>'
    + '<div class="wrap" style="padding-bottom:40px">' + insGal() + '</div>';
}
function insMapa() {
  const el = $('#ig-map'); if (!el || !window.maplibregl) return;
  const forzar = /dron/.test(location.search);
  if (!forzar && (matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('shot'))) return;
  try {
    const pad = () => ({ left: 0, right: 0, top: 0, bottom: 0 });
    const VIS = { center: CLUBXY, zoom: 17.4, pitch: 52, bearing: -28 };
    const map = INSMAP = new maplibregl.Map({ container: el, interactive: false, attributionControl: false, fadeDuration: 0, maxPitch: 80, ...VIS, padding: pad(),
      style: { version: 8, sources: { pnoa: { type: 'raster', tileSize: 256, maxzoom: 19, tiles: ['https://www.ign.es/wmts/pnoa-ma?service=WMTS&request=GetTile&version=1.0.0&Format=image/jpeg&layer=OI.OrthoimageCoverage&style=default&tilematrixset=GoogleMapsCompatible&TileMatrix={z}&TileRow={y}&TileCol={x}'] } },
        layers: [{ id: 'bg', type: 'background', paint: { 'background-color': '#1f5574' } }, { id: 'pnoa', type: 'raster', source: 'pnoa', paint: { 'raster-saturation': .15, 'raster-contrast': .1 } }], 
        sky: { 'sky-color': '#86acd6', 'horizon-color': '#e4ecf4', 'fog-color': '#d3dfec', 'sky-horizon-blend': .6, 'horizon-fog-blend': .7, 'fog-ground-blend': .3, 'atmosphere-blend': .8 } } });
    INSPX.forEach((x, i) => x.p.forEach(pt => { const m = document.createElement('button'); m.className = 'igm'; m.dataset.igp = i; m.innerHTML = '<i>' + (i + 1) + '</i><span>' + x.n + '</span>'; new maplibregl.Marker({ element: m }).setLngLat(insPunto(pt)).addTo(map); }));
    map.on('load', () => { el.classList.add('live'); document.querySelector('.ig')?.classList.add('live'); });
  } catch (e) { INSMAP = null; }
}
function insIr(i) {
  document.querySelectorAll('[data-igp]').forEach(b => b.classList.toggle('on', +b.dataset.igp === i));
  const c = $('#ig-c'); if (!c) return;
  if (i < 0) { c.classList.remove('on'); if (INSMAP) INSMAP.easeTo({ center: CLUBXY, zoom: 17.4, pitch: 52, bearing: -28, padding: { left: 0, right: 0, top: 0, bottom: 0 }, duration: 2200 }); return; }
  const d = insDato(INSPX[i].n);
  c.innerHTML = '<img class="ph nit" src="' + (INSMAL.includes(d.n) ? 'img/dron_1.png' : d.img) + '" alt=""><div><small>0' + (i + 1) + ' · Deporte</small><h3 class="serif">' + d.n + '</h3><p>' + d.s + '</p></div>'; c.classList.add('on');
  if (INSMAP) INSMAP.easeTo({ center: insPunto(INSPX[i].p[0]), zoom: 19, pitch: 55, bearing: (i * 70 - 30) % 360, padding: { left: 0, right: 0, top: 0, bottom: 0 }, duration: 2600 });
}
function insD() {
  const its = insFotos();
  return '<section class="id-h"><img class="ph nit" src="img/piscina3.jpg" alt=""><div class="wrap id-hi"><small>Club Kai Eder · Plentzia</small><h1>Instalaciones</h1><p>Piscinas, pistas, frontones, txokos y restaurante, frente a la ría.</p></div>'
    + '<div class="wrap id-ch">' + [['2', 'piscinas descubiertas', 'img/piscina2.jpg'], ['2', 'pistas de tenis', 'img/tenis2.jpg'], ['1', 'pista de pádel', 'img/07-padel-27042023.jpg'], ['2', 'frontones', 'img/frontenis1.jpg']].map(([n, t, im]) => '<div><img class="ph" src="' + im + '" alt=""><b>' + n + '</b><span>' + t + '</span></div>').join('') + '</div></section>'
    + '<div class="wrap id-t reveal"><div><small>Recorre el club</small><h2 class="serif">Cada espacio, <em>de cerca</em></h2></div>' + arrows('idt') + '</div>'
    + '<div class="id-cw"><div class="car strip id-c" id="car-idt">' + its.map(it => '<article class="id-k"><img class="ph" src="' + it.img + '" alt="" loading="lazy"><div><small>' + it.sec + '</small><h4 class="serif">' + it.n + '</h4><p>' + it.s + '</p></div></article>').join('') + '</div></div>'
    + '<div class="wrap" style="padding-bottom:40px">' + insSin() + insGal() + '</div>';
}
function insE() {
  const dep = INSTALACIONES.Deportes.grupos[0][1].filter(it => it.img), soc = ['Restaurante', 'Cafetería', 'Terraza principal', 'Un asador', 'Bar de verano', 'Salón de TV'].map(n => insAll(ISEC[1]).find(it => it.n === n)).filter(Boolean);
  return '<section class="ie-h"><img class="ph nit" src="img/historiaclub_11_club_aire.jpg" alt=""><div><small>Club Kai Eder</small><h1>Instalaciones</h1><p>Un club completo, junto a la playa de Plentzia.</p></div></section>'
    + '<div class="wrap ie-o reveal"><div><small>Espacios deportivos</small><h2 class="serif">Deporte <em>todo el año</em></h2><p>' + INSTALACIONES.Deportes.intro + ' piscinas, pistas de tenis, pádel, frontones, gimnasio, sauna y más, con escuelas y torneos sociales.</p>' + arrows('ied') + '</div>'
    + '<div class="car ie-c" id="car-ied">' + dep.map(it => '<figure class="panel"><img class="ph nit" src="' + it.img + '" alt=""><figcaption>' + it.n + '</figcaption></figure>').join('') + '</div></div>'
    + '<div class="wrap reveal"><div class="ie-g">' + soc.map((it, i) => '<a class="ie-s s' + i + '" href="#/instalaciones"><div><img class="ph nit" src="' + it.img + '" alt="" loading="lazy"></div><b>' + it.n + '</b><span>' + it.s + '</span></a>').join('') + '</div></div>'
    + '<section class="ie-b reveal"><img class="ph nit" src="img/tenis2.jpg" alt=""><div class="wrap"><small>Para socios</small><h2 class="serif">Reserva tu pista<br>desde la app del club</h2><p>Pistas, txokos y mucho más, a un toque.</p><a class="btn o" href="#/socio">Hazte socio</a></div></section>'
    + '<div class="wrap" style="padding-bottom:40px">' + insSin() + insGal() + '</div>';
}
function insF() {
  const its = insFotos(), dep = its.filter(it => it.sec === 'Deporte'), soc = its.filter(it => it.sec !== 'Deporte');
  const car = (id, l) => '<div class="car strip if-c" id="car-' + id + '">' + l.map(it => '<article class="if-k"><img class="ph nit" src="' + it.img + '" alt="" loading="lazy"><div><h4>' + it.n + '</h4><p>' + it.s + '</p></div></article>').join('') + '</div>';
  return '<div class="if"><section class="if-h"><img class="ph nit" src="img/piscina1.jpg" alt=""><div class="wrap"><small>Instalaciones · Club Kai Eder</small><h1><span>Jugar.</span> <b>Convivir.</b> <span>Disfrutar.</span></h1><p>Dos piscinas, pistas de tenis y pádel, frontones, txokos y un restaurante frente a la ría.</p></div></section>'
    + '<div class="wrap if-t reveal"><h2>Deporte todo el año</h2>' + arrows('ifd') + '</div><div class="if-cw">' + car('ifd', dep) + '</div>'
    + '<section class="if-b reveal"><img class="ph nit" src="img/07-padel-27042023.jpg" alt=""><div class="wrap"><h2>Eleva tu juego</h2><p>Pádel con cristal, tenis con escuela, frontones cubierto y descubierto.</p><a class="btn o" href="#/cursillos">Ver cursillos</a></div></section>'
    + '<div class="wrap if-t reveal"><h2>Después del deporte, el club</h2>' + arrows('ifs') + '</div><div class="if-cw">' + car('ifs', soc) + '</div>'
    + '<div class="wrap if-r">' + insSin() + '</div><div class="wrap" style="padding-bottom:50px">' + insGal() + '</div></div>';
}
function insA() {
  return insHead() + '<div class="stick"><div class="wrap ianc">' + ISEC.map((x, i) => '<a href="#/instalaciones/' + x.k + '" data-isec="' + x.k + '"><small>0' + (i + 1) + '</small>' + x.t + '</a>').join('') + '<a href="#/instalaciones/galeria" data-isec="galeria"><small>04</small>Galería</a><a href="#/horarios" class="hlink">Horarios →</a></div></div>'
    + ISEC.map((x, i) => { const its = insAll(x), fo = x.fotos[0][0];
      return '<section class="ia" id="sec-' + x.k + '"><div class="ia-b"><img class="ph" src="img/' + fo + '.jpg" alt=""><div class="wrap"><small>0' + (i + 1) + ' · ' + its.length + ' espacios</small><h2 class="serif">' + x.h + '</h2></div></div><div class="wrap ia-l reveal"><p class="lead">' + INSTALACIONES[x.key].intro + '</p><div class="ia-g">' + its.map(it => '<div class="ia-r"><b>' + it.n + '</b><span>' + it.s + '</span></div>').join('') + '</div></div></section>'; }).join('')
    + '<div class="wrap" style="padding-bottom:40px">' + insGal() + '</div>';
}
function insB() {
  const all = []; ISEC.forEach(x => insAll(x).forEach(it => { if (it.img) all.push(it); }));
  let k = -1;
  return insHead() + '<div class="wrap ib reveal"><div class="ib-l">' + ISEC.map((x, i) => '<div class="ib-s" id="sec-' + x.k + '"><small>0' + (i + 1) + ' · ' + x.t + '</small>' + insAll(x).map(it => it.img ? '<a class="ib-i" data-ins="' + (++k) + '" href="#/instalaciones/' + x.k + '"><span class="serif">' + it.n + '</span><em>' + it.s + '</em></a>' : '').join('') + '<p class="ib-o">Y además: ' + insAll(x).filter(it => !it.img).map(it => it.n).join(' · ') + '</p></div>').join('') + '</div>'
    + '<aside class="ib-p"><div class="ib-f">' + all.map((it, i) => '<figure class="' + (i ? '' : 'on') + '"><img class="ph" src="' + it.img + '" alt=""><figcaption><b class="serif">' + it.n + '</b><span>' + it.s + '</span></figcaption></figure>').join('') + '</div></aside></div><div class="wrap" style="padding-bottom:40px">' + insGal() + '</div>';
}
function insC() {
  return insHead() + '<div class="wrap" style="padding-bottom:40px">' + ISEC.map((x, i) => { const its = insAll(x), con = its.filter(it => it.img), sin = its.filter(it => !it.img);
    return '<section class="ic" id="sec-' + x.k + '"><div class="ic-h reveal"><div><small>0' + (i + 1) + '</small><h2 class="serif">' + x.h + '</h2></div>' + arrows('ic' + i) + '</div><div class="car strip ic-c" id="car-ic' + i + '">'
      + con.map(it => '<article class="ic-k"><img class="ph" src="' + it.img + '" alt="" loading="lazy"><div><h4 class="serif">' + it.n + '</h4><p>' + it.s + '</p></div></article>').join('') + '</div>'
      + (sin.length ? '<p class="ic-o reveal"><b>Y además</b> ' + sin.map(it => it.n).join(' · ') + '</p>' : '') + '</section>'; }).join('') + insGal() + '</div>';
}
P.instalaciones = sub => INSG ? insG() : INS === 'd' ? insD() : INS === 'e' ? insE() : INS === 'f' ? insF() : INS === 'a' ? insA() : INS === 'b' ? insB() : INS === 'c' ? insC() : P.instalaciones0(sub);
P.instalaciones0 = sub => {
  const total = Object.values(INSTALACIONES).reduce((n, x) => n + x.grupos.reduce((a, g) => a + g[1].length, 0), 0);
  return `<div class="wrap ihead"><div><div class="crumbs"><a href="#/inicio">Inicio</a> / Instalaciones</div><div class="eyebrow or">Club Kai Eder</div><h1 class="h1 serif" style="margin-top:10px">Instalaciones</h1><p class="sub">${total} espacios y servicios frente a la ría de Plentzia: dos piscinas, dos pistas de tenis, pádel, dos frontones, gimnasio, txokos, restaurante y mucho más.</p></div>
    <figure class="aerial reveal"><img src="img/historiaclub_11_club_aire.jpg" alt="El club desde el aire"><figcaption><b>El club desde el aire</b><span>Tenis, pádel y las dos piscinas, junto a la playa de Plentzia</span></figcaption></figure></div>
    <div class="stick"><div class="wrap ianc">${ISEC.map((x, i) => `<a href="#/instalaciones/${x.k}" data-isec="${x.k}"><small>0${i + 1}</small>${x.t}</a>`).join('')}<a href="#/instalaciones/galeria" data-isec="galeria"><small>04</small>Galería</a><a href="#/horarios" class="hlink">Horarios →</a></div></div>
    <div class="wrap" style="padding-bottom:40px">${ISEC.map((x, i) => { const S = INSTALACIONES[x.key]; const n = S.grupos.reduce((a, g) => a + g[1].length, 0);
      return `<section class="isec ${i % 2 ? 'r' : ''}" id="sec-${x.k}">
        <div class="islide reveal"><div class="car" id="car-${x.k}">${x.fotos.map(([f, n]) => `<figure class="panel isl"><img class="ph" src="img/${f}.jpg" alt="${n}" loading="lazy"><figcaption>${n}</figcaption></figure>`).join('')}</div>
          <div class="isbar"><span class="iscnt" id="cnt-${x.k}">1 / ${x.fotos.length}</span><div class="isprog"><i id="prog-${x.k}" style="width:${100 / x.fotos.length}%"></i></div>${arrows(x.k)}</div></div>
        <div class="itx reveal"><div class="eyebrow or">0${i + 1} · ${x.t} · ${n}</div><h2 class="h2 serif" style="margin-top:10px">${x.h}</h2><p class="lead">${S.intro}</p>
          ${S.grupos.map(([g, items]) => `${g ? `<h4 class="igh">${g}</h4>` : ''}<div class="ilist ${x.k === 'servicios' ? 'one' : ''}">${items.map(it => { const fi = x.fotos.findIndex(f => f[1] === it.n); return fi >= 0 ? `<button class="irow has" data-goto="${x.k}" data-i="${fi}"><b>${it.n}</b><span>${it.s}</span></button>` : `<${it.link ? `a href="${it.link}"` : 'div'} class="irow"><b>${it.n}</b><span>${it.s}</span></${it.link ? 'a' : 'div'}>`; }).join('')}</div>`).join('')}
        </div></section>`; }).join('')}
      <section class="igal" id="sec-galeria"><div class="head reveal"><div><div class="eyebrow or">04 · Galería</div><h2 class="h2 serif" style="margin-top:10px">El club <em>en imágenes</em></h2></div>${arrows('gal')}</div>
        <div class="car strip" id="car-gal">${GALERIA.map((src, i) => `<button class="gph" data-lb="gal" data-i="${i}"><img class="ph" src="${src}" alt="" loading="lazy"></button>`).join('')}</div></section>
    </div>`;
};

const HOR = (/hor=([a-i])/.exec(location.search) || [, 'g'])[1];
const GRP_HOR = [['Deporte y bienestar', [7, 8, 5, 9, 6, 10]], ['Comer y beber', [2, 3, 4, 13, 11, 12]], ['Club y servicios', [0, 1]]];
function horNotas() { return `<div class="hnot reveal">${NOTAS_HORARIO.map(x => `<p>${x}</p>`).join('')}<p>Festivos especiales: el lunes 7 de diciembre el club abre; cierra el lunes 14 y martes 15 de diciembre.</p></div>`; }
function horDias(esTemp, hoyD, orden) {
  return `<div class="hdias">${orden.map(d => `<button class="${st.hdia === d ? 'on' : ''}" data-hdia="${d}"><small>${DIAc[d].toUpperCase()}</small>${esTemp && d === hoyD ? '<i>hoy</i>' : ''}</button>`).join('')}</div>`;
}
/* resumen corto del horario de un espacio */
const HGRP = [['Deporte y bienestar', 'img/piscina3.jpg', [7, 8, 10, 5, 9, 6]], ['Comer y beber', 'img/Terraza-ria-1.jpg', [2, 3, 4, 13]], ['Club y ocio', 'img/espaciosocial_03_club.jpg', [0, 1, 11, 12]]];
const NDIA = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
function horResumen(r, s2) {
  const orden = [1, 2, 3, 4, 5, 6, 0], mapa = new Map();
  orden.forEach((d, i) => { const dw = s2 === 'inv' && d === 1 ? -1 : d; const t = tramosR(r, s2, dw); const sig = t.map(([a, b]) => hhmm(a) + ' – ' + hhmm(b)).join('  ·  '); if (!sig) return; if (!mapa.has(sig)) mapa.set(sig, []); mapa.get(sig).push(i); });
  if (!mapa.size) return '<em class="hrv">' + (r[s2].length ? 'No abre en esta temporada' : 'Solo en verano') + '</em>';
  const total = [...mapa.values()].flat().length;
  const etiqueta = idx => { const runs = []; idx.forEach(i => { const l = runs[runs.length - 1]; if (l && l[l.length - 1] === i - 1) l.push(i); else runs.push([i]); }); return runs.map(l => l.length === 1 ? NDIA[orden[l[0]]] : l.length === 2 ? NDIA[orden[l[0]]] + ' y ' + NDIA[orden[l[1]]] : NDIA[orden[l[0]]] + '–' + NDIA[orden[l[l.length - 1]]]).join(' y '); };
  const abierto = s2 === 'inv' ? 6 : 7;
  return [...mapa.entries()].map(([sig, idx]) => '<div class="hrl">' + (mapa.size === 1 && total === abierto ? '' : '<i>' + etiqueta(idx) + '</i>') + '<b>' + sig + '</b></div>').join('');
}
const horFila = (r, s2) => '<div class="hrr"><div class="hrn"><div class="hrh"><b>' + r.n + '</b>' + (s2 === temporada(HOY) && estado(r).on ? '<span class="hon"><i></i>Abierto ahora</span>' : '') + '</div>' + (r.s ? '<small>' + r.s + '</small>' : '') + '</div><div class="hrt">' + horResumen(r, s2) + '</div></div>';
function horarios3() {
  const s2 = st.temp === 'Verano' ? 'ver' : 'inv';
  const cab = '<div class="stick"><div class="wrap hbar"><div class="seg">' + ['Invierno', 'Verano'].map(x => '<button class="' + (st.temp === x ? 'on' : '') + '" data-temp="' + x + '">' + x + '</button>').join('') + '</div><a class="btn g sm" style="color:var(--navy)" href="' + PDF.horarios + '" target="_blank" rel="noopener">PDF oficial de horarios ↗</a></div></div>';
  let cuerpo = '';
  if (HOR === 'g') cuerpo = '<div class="wrap hgx" style="padding-top:24px">' + HGRP.map(([g, im, ids]) => '<section class="hcd reveal"><div class="hcdh"><img class="ph" src="' + im + '" alt=""><h3 class="serif">' + g + '</h3></div><div class="hcdl">' + ids.map(k => horFila(HORARIO_VIS[k], s2)).join('') + '</div></section>').join('') + '</div>';
  else if (HOR === 'h') cuerpo = '<div class="wrap" style="padding-top:24px">' + HGRP.map(([g, im, ids]) => '<section class="hbn reveal"><div class="hbnh"><img class="ph" src="' + im + '" alt=""><div><small>' + ids.length + ' espacios</small><h3 class="serif">' + g + '</h3></div></div><div class="hbnl">' + ids.map(k => horFila(HORARIO_VIS[k], s2)).join('') + '</div></section>').join('') + '</div>';
  else cuerpo = '<div class="wrap hts reveal" style="padding-top:24px"><div class="htn">' + HGRP.map(([g], i) => '<button class="' + (i ? '' : 'on') + '" data-hgr="' + i + '">' + g + '</button>').join('') + '</div><div class="htb"><div class="htf">' + HGRP.map(([g, im], i) => '<img class="ph ' + (i ? '' : 'on') + '" src="' + im + '" alt="">').join('') + '</div><div class="htl">' + HGRP.map(([g, im, ids], i) => '<div class="htp ' + (i ? '' : 'on') + '" data-hpan="' + i + '">' + ids.map(k => horFila(HORARIO_VIS[k], s2)).join('') + '</div>').join('') + '</div></div></div>';
  return pageHead('Horarios del club', 'Horarios', 'Temporada de ' + st.temp.toLowerCase() + '. ' + (s2 === 'inv' ? 'Los lunes el club permanece cerrado, salvo festivos anunciados.' : 'Del fin de semana siguiente al 20 de junio al 15 de septiembre, y de Jueves Santo a la semana de Pascua.'), 'Horarios') + cab + '<div class="wrap"><p class="hdia">' + (s2 === 'inv' ? 'Abierto de martes a domingo, salvo indicación en cada espacio.' : 'Abierto todos los días, salvo indicación en cada espacio.') + '</p></div>' + cuerpo + '<div class="wrap">' + horNotas() + '</div>';
}
function horarios2() {
  if (['g', 'h', 'i'].includes(HOR)) return horarios3();
  const s2 = st.temp === 'Verano' ? 'ver' : 'inv', esTemp = s2 === temporada(HOY), hoyD = HOY.getDay(), orden = [1, 2, 3, 4, 5, 6, 0];
  const d = st.hdia, dw = s2 === 'inv' && d === 1 ? -1 : d, esHoy = esTemp && d === hoyD;
  const txt = r => { const t = tramosR(r, s2, dw); return t.length ? t.map(([a, b]) => hhmm(a) + ' – ' + hhmm(b)).join('  ·  ') : (dw < 0 ? 'Cerrado' : !r[s2].length ? 'Solo en verano' : 'No abre este día'); };
  const dot = r => { if (!esHoy) return ''; const e = estado(r); return `<span class="hdot ${e.on ? 'on' : ''}"></span>`; };
  const cabecera = `<div class="stick"><div class="wrap hbar"><div class="seg">${['Invierno', 'Verano'].map(x => `<button class="${st.temp === x ? 'on' : ''}" data-temp="${x}">${x}</button>`).join('')}</div>${horDias(esTemp, hoyD, orden)}<a class="btn g sm" style="color:var(--navy)" href="${PDF.horarios}" target="_blank" rel="noopener">PDF oficial ↗</a></div></div>`;
  let cuerpo = '';
  if (HOR === 'a') cuerpo = `<div class="wrap" style="padding-top:20px"><p class="hfecha">${cap(DIA[d])}${esHoy ? ' · hoy' : ''} · temporada de ${st.temp.toLowerCase()}</p>${gantt(s2, dw, esHoy)}${horNotas()}</div>`;
  else if (HOR === 'b') cuerpo = `<div class="wrap" style="padding-top:20px"><p class="hfecha">${cap(DIA[d])}${esHoy ? ' · hoy' : ''} · temporada de ${st.temp.toLowerCase()}</p>
    <div class="hgr">${GRP_HOR.map(([g, ids], i) => `<section class="hgc ${i === 1 ? 'az' : ''} reveal"><h3 class="serif">${g}</h3>${ids.map(k => { const r = HORARIO_VIS[k]; return `<div class="hgf"><div><b>${r.n}</b>${r.s ? `<small>${r.s}</small>` : ''}</div><span>${dot(r)}${txt(r)}</span></div>`; }).join('')}</section>`).join('')}</div>${horNotas()}</div>`;
  else if (HOR === 'c') {
    const c4 = [[0, 'El club'], [2, 'Restaurante'], [7, 'Pistas'], [5, 'Piscinas']];
    cuerpo = `<div class="wrap" style="padding-top:20px"><div class="hhoy reveal"><div class="hhh"><small>${esHoy ? 'HOY' : 'EL'} · ${DIA[d].toUpperCase()}</small><h3 class="serif">${dw < 0 ? 'El club cierra este día' : 'El club abre de ' + txt(HORARIO_VIS[0])}</h3></div>
      <div class="hh4">${c4.map(([k, n]) => `<div><small>${n}</small><b>${dot(HORARIO_VIS[k])}${txt(HORARIO_VIS[k])}</b></div>`).join('')}</div></div>
      <details class="hsem reveal" open><summary>Horario completo de todos los espacios</summary>${horTabla(s2, esTemp, hoyD, orden)}</details>${horNotas()}</div>`;
  } else cuerpo = `<div class="wrap" style="padding-top:16px">${horTabla(s2, esTemp, hoyD, orden)}${horNotas()}</div>`;
  return pageHead('Horarios del club', 'Horarios', 'Temporada de ' + st.temp.toLowerCase() + '. ' + (s2 === 'inv' ? 'Los lunes el club permanece cerrado, salvo festivos anunciados.' : 'Del fin de semana siguiente al 20 de junio al 15 de septiembre, y de Jueves Santo a la semana de Pascua.'), 'Horarios') + cabecera + cuerpo;
}
function horTabla(s2, esTemp, hoyD, orden) {
  const celda = (r, d) => { const dw = s2 === 'inv' && d === 1 ? -1 : d; const t = tramosR(r, s2, dw); return t.length ? t.map(([a, b]) => `<span>${hhmm(a)}<i>–</i>${hhmm(b)}</span>`).join('') : `<em>${dw < 0 ? 'Cerrado' : !r[s2].length ? 'Solo verano' : '—'}</em>`; };
  return `<div class="card wtab"><div class="wscroll"><table><thead><tr><th class="sp">Espacio</th>${orden.map(d => `<th class="${esTemp && d === hoyD ? 'hoyc' : ''}">${DIAc[d]}${esTemp && d === hoyD ? '<small>hoy</small>' : ''}</th>`).join('')}</tr></thead>
    <tbody>${HORARIO_VIS.map(r => `<tr><th class="sp"><b>${r.n}</b>${r.s ? `<small>${r.s}</small>` : ''}</th>${orden.map(d => `<td class="${esTemp && d === hoyD ? 'hoyc' : ''} ${s2 === 'inv' && d === 1 ? 'off' : ''}">${celda(r, d)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`;
}
const horariosViejo = () => {
  const s = st.temp === 'Verano' ? 'ver' : 'inv', esTemp = s === temporada(HOY);
  const orden = [1, 2, 3, 4, 5, 6, 0], hoyD = HOY.getDay();
  const celda = (r, d) => { const dw = s === 'inv' && d === 1 ? -1 : d; const t = tramosR(r, s, dw); return t.length ? t.map(([a, b]) => `<span>${hhmm(a)}<i>–</i>${hhmm(b)}</span>`).join('') : `<em>${dw < 0 ? 'Cerrado' : !r[s].length ? 'Solo verano' : '—'}</em>`; };
  return pageHead('Horarios del club', 'Horarios', `Temporada de ${st.temp.toLowerCase()}. ${s === 'inv' ? 'Los lunes el club permanece cerrado, salvo festivos anunciados.' : 'Del fin de semana siguiente al 20 de junio al 15 de septiembre, y de Jueves Santo a la semana de Pascua.'}`, 'Horarios') +
    `<div class="stick"><div class="wrap" style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between">
      <div class="seg">${['Invierno', 'Verano'].map(x => `<button class="${st.temp === x ? 'on' : ''}" data-temp="${x}">${x}</button>`).join('')}</div>
      <a class="btn g sm" style="color:var(--navy)" href="${PDF.horarios}" target="_blank" rel="noopener">PDF oficial de horarios ↗</a></div></div>
    <div class="wrap" style="padding-top:16px;padding-bottom:60px">
      <div class="card wtab reveal"><div class="wscroll"><table>
        <thead><tr><th class="sp">Espacio</th>${orden.map(d => `<th class="${esTemp && d === hoyD ? 'hoyc' : ''}">${DIAc[d]}${esTemp && d === hoyD ? '<small>hoy</small>' : ''}</th>`).join('')}</tr></thead>
        <tbody>${HORARIO_VIS.map(r => { const e = estado(r); return `<tr><th class="sp"><b>${r.n}</b>${esTemp ? `<small class="${e.on ? 'on' : ''}"><i></i>${e.on ? 'Abierto · ' + e.txt.toLowerCase() : e.txt}</small>` : r.s ? `<small>${r.s}</small>` : ''}</th>${orden.map(d => `<td class="${esTemp && d === hoyD ? 'hoyc' : ''} ${s === 'inv' && d === 1 ? 'off' : ''}">${celda(r, d)}</td>`).join('')}</tr>`; }).join('')}</tbody>
      </table></div></div>
      <div class="hnotes">${NOTAS_HORARIO.map(x => `<div class="card">${x}</div>`).join('')}<div class="card">Festivos especiales: el lunes 7 de diciembre el club abre; cierra el lunes 14 y martes 15 de diciembre.</div></div>
    </div>`;
};

P.horarios = () => horarios2();

P.cursillos = () => {
  const temps = Object.keys(CURSILLOS);
  const all = CURSILLOS[st.ctemp];
  const tipos = ['Todos', ...new Set(all.map(c => c.tipo))];
  if (!tipos.includes(st.ctipo)) st.ctipo = 'Todos';
  const list = all.filter(c => (st.cedad === 'Todos' || c.edad === st.cedad || c.edad === 'Todos') && (st.ctipo === 'Todos' || c.tipo === st.ctipo));
  const grupos = {}; list.forEach(c => (grupos[c.tipo] = grupos[c.tipo] || []).push(c));
  const inv = st.ctemp.startsWith('Invierno');
  if (CUR === 'n') return curN(temps, grupos, inv);
  if (CUR === 'm') return curM(temps, grupos, inv);
  return pageHead('Escuela del club', 'Cursillos', 'Para niños y adultos, socios y no socios. Precios de socio; consulta en Administración el precio para no socios.', 'Cursillos') +
    `<div class="stick"><div class="wrap" style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between">
      <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><div class="seg">${temps.map(x => `<button class="${st.ctemp === x ? 'on' : ''}" data-ctemp="${x}">${x}</button>`).join('')}</div>${['g', 'h', 'i', 'j', 'k'].includes(CUR) ? '<button class="btn g sm" style="color:var(--navy)" data-apu="x">Cómo apuntarse</button>' : ''}</div>
      <div class="chips">${['Todos', 'Niños', 'Adultos'].map(x => `<button class="chip ${st.cedad === x ? 'on' : ''}" data-cedad="${x}">${x === 'Todos' ? 'Todas las edades' : x}</button>`).join('')}</div></div>
      ${CUR >= 'g' ? '' : `<div class="wrap chips" style="margin-top:8px">${tipos.map(x => `<button class="chip sm ${st.ctipo === x ? 'on' : ''}" data-ctipo="${x}">${x}</button>`).join('')}</div>`}</div>` + curBody(grupos, inv);
};

/* versión con el plano de cada pista dibujándose (?cur=n) */
const ln = (d, i) => '<path class="l" pathLength="1" style="animation-delay:' + (i || 0) * .12 + 's" d="' + d + '"/>';
const bola = (d, dur) => '<circle r="9" fill="#F05A28"><animateMotion dur="' + dur + 's" repeatCount="indefinite" path="' + d + '"/></circle>';
const PLANO = {
  Agua: () => ln('M40 70H360V330H40Z') + [1, 2, 3, 4].map(i => ln('M58 ' + (70 + i * 52) + 'H342', i + 1)).join('') + ln('M70 70V330M330 70V330', 6) + bola('M60 148H340H60', 9) + bola('M340 252H60H340', 12),
  Raqueta: () => ln('M90 30H310V370H90Z') + ln('M118 30V370M282 30V370', 2) + ln('M70 200H330', 3) + ln('M118 108H282M118 292H282M200 108V292', 5) + bola('M140 345Q300 230 255 55Q110 160 140 345', 3.4),
  Pelota: () => ln('M60 40H340V360H60Z') + ln('M60 92H340', 2) + ln('M60 150H340M60 210H340M60 270H340', 4) + ln('M340 40V360', 6) + bola('M110 320L330 190L150 60L250 280L110 320', 3.6),
  Equipo: () => ln('M80 30H320V370H80Z') + ln('M80 200H320', 2) + ln('M200 152a48 48 0 1 0 .1 0', 3) + ln('M135 30V105H265V30M135 370V295H265V370', 5) + ln('M165 105a35 35 0 0 0 70 0M165 295a35 35 0 0 1 70 0', 7) + bola('M200 200L130 120L200 60L280 150L200 200L270 290L200 345L120 250Z', 7),
  Baile: () => ln('M200 40a160 160 0 1 0 .1 0') + ln('M200 90a110 110 0 1 0 .1 0', 3) + ln('M200 140a60 60 0 1 0 .1 0', 5) + ln('M200 40V360M40 200H360', 7) + bola('M200 90a110 110 0 1 1 -.1 0', 6) + bola('M200 40a160 160 0 1 0 .1 0', 9)
};
const planoSvg = tp => '<svg viewBox="0 0 400 400" aria-hidden="true">' + (PLANO[tp] || PLANO.Baile)() + '</svg>';
const semana = d => '<div class="cn-s" aria-label="Días: ' + [...d].join(' ') + '">' + [...'LMXJVSD'].map(x => '<i class="' + (d.includes(x) ? 'on' : '') + '">' + x + '</i>').join('') + '</div>';
const cnCurso = c => '<article><div class="cn-c"><h3>' + c.n + '</h3><small>' + c.ed + '</small></div><div class="cn-d">' + semana(c.dias) + '<p>' + c.h + '</p>' + (c.det ? '<details><summary>Ver grupos</summary>' + c.det.map(x => '<p>' + x + '</p>').join('') + '</details>' : '') + '</div><div class="cn-p"><b>' + c.p + '</b><small>' + c.pu + (c.p2 ? '<br>' + c.p2 : '') + '</small></div></article>';
function curN(temps, grupos, inv) {
  const tps = Object.keys(grupos), sel = tps.includes(st.cun) ? st.cun : tps[0];
  return '<section class="cn"><aside class="cn-l"><small>Escuela del club</small><h1>Cursillos</h1><div class="cn-pl" id="cn-pl">' + (sel ? planoSvg(sel) : '') + '</div><b id="cn-nom">' + (sel || '') + '</b><span id="cn-sub">' + (sel ? TIPOFOTO[sel][1] : '') + '</span></aside>'
    + '<div class="cn-r"><div class="cn-f"><div>' + temps.map(x => '<button class="' + (st.ctemp === x ? 'on' : '') + '" data-ctemp="' + x + '">' + x + '</button>').join('') + '</div><div>' + ['Todos', 'Niños', 'Adultos'].map(x => '<button class="' + (st.cedad === x ? 'on' : '') + '" data-cedad="' + x + '">' + (x === 'Todos' ? 'Todas las edades' : x) + '</button>').join('') + '</div></div>'
    + (tps.length ? tps.map((tp, i) => '<div class="cn-g ' + (tp === sel ? 'on' : '') + '"><button class="cn-t" data-cun="' + tp + '"><i>0' + (i + 1) + '</i><span>' + tp + '</span><em>' + grupos[tp].length + (grupos[tp].length === 1 ? ' cursillo' : ' cursillos') + '</em></button><div class="cn-b">' + grupos[tp].map(cnCurso).join('') + '</div></div>').join('') : '<p>No hay cursillos con este filtro.</p>')
    + '<div class="cn-fin"><p>Precios de socio. Para no socios, consulte en Administración.</p><button data-apu="x">Cómo apuntarse</button></div></div></section>' + curModal(inv);
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-cun]');
  if (!b) return;
  st.cun = b.dataset.cun;
  document.querySelectorAll('.cn-g').forEach(g => g.classList.toggle('on', g.contains(b)));
  $('#cn-pl').innerHTML = planoSvg(st.cun); $('#cn-nom').textContent = st.cun; $('#cn-sub').textContent = TIPOFOTO[st.cun][1];
});

/* versión formal: sin fotos, en tabla */
const curDias = d => [...d].join(' · ');
const curFila = c => '<tr><th scope="row">' + c.n + '<span>' + c.ed + '</span></th><td><b>' + curDias(c.dias) + '</b>' + c.h + (c.det ? '<details><summary>Ver grupos</summary>' + c.det.map(x => '<p>' + x + '</p>').join('') + '</details>' : '') + '</td><td class="cm-p"><b>' + c.p + '</b><span>' + c.pu + (c.p2 ? '<br>' + c.p2 : '') + '</span></td></tr>';
function curM(temps, grupos, inv) {
  const T = Object.entries(grupos);
  return '<section class="cm-h"><div class="wrap"><small>Escuela del club</small><h1 class="serif">Cursillos</h1><p>Para niños y adultos, socios y no socios. Los precios indicados son de socio; para no socios, consulte en Administración.</p></div></section>'
    + '<div class="cm-bar"><div class="wrap"><div class="cm-t">' + temps.map(x => '<button class="' + (st.ctemp === x ? 'on' : '') + '" data-ctemp="' + x + '">' + x + '</button>').join('') + '</div><div class="cm-e">' + ['Todos', 'Niños', 'Adultos'].map(x => '<button class="' + (st.cedad === x ? 'on' : '') + '" data-cedad="' + x + '">' + (x === 'Todos' ? 'Todas las edades' : x) + '</button>').join('') + '</div><button class="cm-a" data-apu="x">Cómo apuntarse</button></div></div>'
    + '<div class="wrap cm">' + (T.length ? T.map(([tp, cs]) => '<section><div class="cm-n"><h2 class="serif">' + tp + '</h2><p>' + TIPOFOTO[tp][1] + '</p></div><table><thead><tr><th>Cursillo</th><th>Días y horario</th><th>Precio</th></tr></thead><tbody>' + cs.map(curFila).join('') + '</tbody></table></section>').join('') : '<p>No hay cursillos con este filtro.</p>') + '</div>' + curModal(inv);
}

/* ---------- cursillos: tres maneras de verlos ---------- */
const TIPOFOTOS = { Agua: ['img/piscina1.jpg', 'img/piscina3.jpg', 'img/piscina2.jpg', 'img/horizontal-image-1.jpg'], Raqueta: ['img/tenis2.jpg', 'img/deportes_tenis_tenis3.jpg', 'img/07-padel-27042023.jpg', 'img/tenis1.jpg'], Pelota: ['img/deportes_frontenis_frontenis2.jpg', 'img/frontenis1.jpg', 'img/deportes_frontenis_frontenis3.jpg', 'img/deportes_pista_final-paleta.jpg'], Equipo: ['img/deportes_pista_10_pista.jpg', 'img/deportes_pista_1-kiniela-palita.jpg', 'img/deportes_pista_pasarela.jpg', 'img/deportes_pista_12_vgen.jpg'], Baile: ['img/espaciosocial_04_club.jpg', 'img/espaciosocial_05_club.jpg', 'img/espaciosocial_TOLDO.jpg', 'img/espaciosocial_03_club.jpg'], Bienestar: ['img/Terraza-toldo.jpg', 'img/espaciosocial_TOLDO.jpg', 'img/06_terraza.jpg', 'img/Terraza-ria.jpg'] };
const fotoCur = (tp, i) => { const L = TIPOFOTOS[tp] || [TIPOFOTO[tp][0]]; return L[i % L.length]; };
function apuntarse(inv, ancho) {
  return `<div class="apu ${ancho ? 'w' : ''} reveal"><div class="apux">
      <div class="eyebrow or">Cómo apuntarse</div><h3 class="serif">${inv ? 'Inscripciones de invierno' : 'Solicitud de verano 2026'}</h3>
      ${inv ? `<p>${NOTA_CURSILLOS}</p>` : `<ol>${SOLICITUD.map(x => `<li>${x}</li>`).join('')}</ol>`}</div>
    <div class="apuy"><a class="btn o" href="mailto:${CLUB.email}?subject=Solicitud%20de%20cursillos">Escribir a ${CLUB.email}</a>
      <div class="pdfs"><a href="${inv ? PDF.invierno : PDF.verano}" target="_blank" rel="noopener">${svg('doc')}Programa ${st.ctemp} (PDF)</a>${inv ? '' : `<a href="${PDF.solicitud}" target="_blank" rel="noopener">${svg('doc')}Hoja de solicitud (PDF)</a>`}</div>
      <p class="apun">¿Dudas? Administración del club: <a href="tel:+34946770876"><b>${CLUB.tel1}</b></a>. Los socios también pueden apuntarse desde la app.</p></div></div>`;
}
/* D · secciones alternas tipo revista */
function curD(grupos, inv) {
  const T = Object.entries(grupos);
  return `<div class="wrap" style="padding-top:22px">${apuntarse(inv, 1)}</div>
    ${T.map(([tp, cs], i) => `<section class="cmg ${i % 2 ? 'r' : ''} reveal"><div class="wrap cmgw">
      <figure class="cmgf"><img class="ph" src="${TIPOFOTO[tp][0]}" alt="${tp}" loading="lazy"></figure>
      <div class="cmgx"><div class="cmgn">0${i + 1}</div><h2 class="serif">${tp}</h2><p class="lead">${TIPOFOTO[tp][1]}</p>
        <div class="cmgl">${cs.map(c => `<details class="cmgd"><summary><b>${c.n}</b><span>${c.ed} · ${c.fr}</span><i>${svg('arrowR')}</i></summary>
          <div class="cmgb"><div class="wk">${DSEM.map(d => `<span class="${c.dias.includes(d) ? 'on' : ''}">${d}</span>`).join('')}</div>
            <p><b>${c.h}</b></p>${c.det ? `<ul>${c.det.map(d => `<li>${d}</li>`).join('')}</ul>` : ''}
            <div class="cmgp"><span>Precio de socio</span><b>${c.p}</b><small>${c.pu}</small></div>${c.p2 ? `<p class="muted">También: ${c.p2}</p>` : ''}</div></details>`).join('')}</div>
      </div></div></section>`).join('')}`;
}
/* E · mosaico de fotos */
function curE(grupos, inv) {
  let k = 0;
  return `<div class="wrap" style="padding-top:22px;padding-bottom:70px">${apuntarse(inv, 1)}
    ${Object.entries(grupos).map(([tp, cs]) => `<div class="cmoh reveal"><b>${tp}</b><span>${TIPOFOTO[tp][1]}</span></div>
      <div class="cmo reveal">${cs.map((c, ci) => { const id = k++; return `<article class="cmoi" data-cmo="${id}"><img class="ph" src="${fotoCur(tp, ci)}" alt="" loading="lazy">
        <div class="cmoc"><h4 class="serif">${c.n}</h4><span>${c.ed} · ${c.fr}</span></div>
        <button class="cmob" data-cmo="${id}" aria-label="Ver detalles">+</button>
        <div class="cmod"><h4 class="serif">${c.n}</h4><div class="wk">${DSEM.map(d => `<span class="${c.dias.includes(d) ? 'on' : ''}">${d}</span>`).join('')}</div>
          <p><b>${c.h}</b></p>${c.det ? `<ul>${c.det.map(d => `<li>${d}</li>`).join('')}</ul>` : ''}
          <div class="cmop"><span>Precio de socio</span><b>${c.p}</b><small>${c.pu}</small></div></div></article>`; }).join('')}</div>`).join('')}</div>`;
}
/* F · índice numerado */
function curF(grupos, inv) {
  return `<div class="wrap" style="padding-top:22px;padding-bottom:70px">${apuntarse(inv, 1)}
    ${Object.entries(grupos).map(([tp, cs], i) => `<section class="cix reveal">
      <div class="cixb"><img class="ph" src="${TIPOFOTO[tp][0]}" alt="" loading="lazy"><div><small>0${i + 1}</small><b>${tp}</b><span>${TIPOFOTO[tp][1]}</span></div></div>
      ${cs.map((c, j) => `<details class="cixd"><summary><i>${String(j + 1).padStart(2, '0')}</i><b class="serif">${c.n}</b><span>${c.ed}</span><em>${c.fr}</em><u>Ver horarios</u></summary>
        <div class="cixx"><div class="wk">${DSEM.map(d => `<span class="${c.dias.includes(d) ? 'on' : ''}">${d}</span>`).join('')}</div>
          <p><b>${c.h}</b></p>${c.det ? `<ul>${c.det.map(d => `<li>${d}</li>`).join('')}</ul>` : ''}
          <div class="cixp"><span>Precio de socio</span><b>${c.p}</b><small>${c.pu}</small></div>${c.p2 ? `<p class="muted">También: ${c.p2}</p>` : ''}</div></details>`).join('')}
    </section>`).join('')}</div>`;
}
/* G / H / I · compactos, con "Cómo apuntarse" aparte en un panel */
const curModal = inv => `<div class="apum" id="apum"><div class="apub" data-apu="x"></div><div class="apuc"><button class="apuk" data-apu="x" aria-label="Cerrar">×</button>${apuntarse(inv, 0)}</div></div>`;
const curLista = c => `<details class="cmgd"><summary><b>${c.n}</b><span>${c.ed} · ${c.fr}</span><i>${svg('arrowR')}</i></summary>
  <div class="cmgb"><div class="wk">${DSEM.map(d => `<span class="${c.dias.includes(d) ? 'on' : ''}">${d}</span>`).join('')}</div>
    <p><b>${c.h}</b></p>${c.det ? `<ul>${c.det.map(d => `<li>${d}</li>`).join('')}</ul>` : ''}
    <div class="cmgp"><span>Precio de socio</span><b>${c.p}</b><small>${c.pu}</small></div>${c.p2 ? `<p class="muted">También: ${c.p2}</p>` : ''}</div></details>`;
function curG(grupos, inv, arco) {
  return `<div class="cgx">${Object.entries(grupos).map(([tp, cs], i) => `<section class="cmc ${i % 2 ? 'r' : ''} reveal"><div class="wrap cmcw">
    <figure class="cmcf ${arco ? 'arco' : ''}"><img class="ph" src="${TIPOFOTO[tp][0]}" alt="${tp}" loading="lazy"></figure>
    <div class="cmcx"><div class="cmgn">0${i + 1}</div><h2 class="serif">${tp}</h2><p class="lead">${TIPOFOTO[tp][1]}</p><div class="cmgl">${cs.map(curLista).join('')}</div></div></div></section>`).join('')}</div>
    <div class="wrap"><p class="cpie">¿Quieres apuntarte? <button data-apu="x">Cómo apuntarse</button></p></div>${curModal(inv)}`;
}
function curH(grupos, inv) {
  return `<div class="wrap" style="padding-top:12px;padding-bottom:30px">${Object.entries(grupos).map(([tp, cs], i) => `<section class="chs reveal">
    <div class="chsh"><img class="ph" src="${TIPOFOTO[tp][0]}" alt="" loading="lazy"><div><small>0${i + 1}</small><b>${tp}</b><span>${TIPOFOTO[tp][1]}</span></div></div>
    <div class="chsl">${cs.map(curLista).join('')}</div></section>`).join('')}
    <p class="cpie">¿Quieres apuntarte? <button data-apu="x">Cómo apuntarse</button></p></div>${curModal(inv)}`;
}
/* J / K / L · variantes de la H: bloques más distintos, títulos en serif, sin filtro de tipo */
function curJ(grupos, inv) {
  return Object.entries(grupos).map(([tp, cs], i) => `<section class="cjb ${i % 3 === 1 ? 'cz' : i % 3 === 2 ? 'nv' : ''} reveal"><div class="wrap cjw">
    <div class="cjh"><div class="cjf"><img class="ph" src="${TIPOFOTO[tp][0]}" alt="" loading="lazy"></div><small>0${i + 1}</small><h2 class="serif">${tp}</h2><p>${TIPOFOTO[tp][1]}</p></div>
    <div class="cjl">${cs.map(curLista).join('')}</div></div></section>`).join('')
    + `<div class="wrap"><p class="cpie">¿Quieres apuntarte? <button data-apu="x">Cómo apuntarse</button></p></div>${curModal(inv)}`;
}
function curK(grupos, inv) {
  return `<div class="wrap ckaz${AZ}" style="padding-top:20px">${Object.entries(grupos).map(([tp, cs], i) => `<section class="ckc ${i % 2 ? 'nv' : ''} reveal">
    <div class="ckh"><img class="ph" src="${TIPOFOTO[tp][0]}" alt="" loading="lazy"><div><small>0${i + 1}</small><h2 class="serif">${tp}</h2><p>${TIPOFOTO[tp][1]}</p></div></div>
    <div class="ckl">${cs.map(curLista).join('')}</div></section>`).join('')}
    <p class="cpie">¿Quieres apuntarte? <button data-apu="x">Cómo apuntarse</button></p></div>${curModal(inv)}`;
}
function curL(grupos, inv) {
  const T = Object.entries(grupos);
  return `<div class="wrap cld" style="padding-top:20px"><aside class="clnav"><b>Cursillos</b>${T.map(([tp, cs], i) => `<a href="#/cursillos" data-ctan="${i}">${tp}<i>${cs.length}</i></a>`).join('')}<button class="btn o sm" data-apu="x">Cómo apuntarse</button></aside>
    <div class="clmain">${T.map(([tp, cs], i) => `<section class="cls reveal" id="ct-${i}">
      <div class="clsh"><img class="ph" src="${TIPOFOTO[tp][0]}" alt="" loading="lazy"><div><h2 class="serif">${tp}</h2><p>${TIPOFOTO[tp][1]}</p></div></div>
      <div class="cll">${cs.map(curLista).join('')}</div></section>`).join('')}</div></div>${curModal(inv)}`;
}
function curBody(grupos, inv) {
  const nada = '<p class="muted" style="padding:40px 0">No hay cursillos con este filtro.</p>';
  if (!Object.keys(grupos).length) return '<div class="wrap">' + nada + '</div>';
  if (CUR === 'j') return curJ(grupos, inv);
  if (CUR === 'k') return curK(grupos, inv);
  if (CUR === 'l') return curL(grupos, inv);
  if (CUR === 'g') return curG(grupos, inv, false);
  if (CUR === 'i') return curG(grupos, inv, true);
  if (CUR === 'h') return curH(grupos, inv);
  if (CUR === 'd') return curD(grupos, inv);
  if (CUR === 'e') return curE(grupos, inv);
  if (CUR === 'f') return curF(grupos, inv);
  const vacio = !Object.keys(grupos).length;
  /* A · fichas con foto */
  if (CUR === 'a') return `<div class="wrap" style="padding-top:20px;padding-bottom:70px">${apuntarse(inv, 1)}
    ${vacio ? nada : Object.entries(grupos).map(([tp, cs]) => `<section class="cse reveal"><div class="cseh"><b>${tp}</b><span>${TIPOFOTO[tp][1]}</span><i>${cs.length} ${cs.length === 1 ? 'cursillo' : 'cursillos'}</i></div>
      <div class="cgr">${cs.map((c, ci) => `<div class="cfi"><div class="cfih"><img class="ph" src="${fotoCur(tp, ci)}" alt="" loading="lazy"><span>${c.edad === 'Niños' ? 'Niños' : c.edad === 'Adultos' ? 'Adultos' : 'Todas las edades'}</span></div>
        <div class="cfib"><h4 class="serif">${c.n}</h4><p>${c.ed} · ${c.fr}</p>
          <div class="wk">${DSEM.map(d => `<span class="${c.dias.includes(d) ? 'on' : ''}">${d}</span>`).join('')}</div>
          <div class="cfip"><b>${c.p}</b><small>${c.pu}</small></div>
          <details class="cfid"><summary>Horarios y grupos</summary><div><p><b>${c.h}</b></p>${c.det ? `<ul>${c.det.map(d => `<li>${d}</li>`).join('')}</ul>` : ''}${c.p2 ? `<p class="muted">También: ${c.p2}</p>` : ''}</div></details></div></div>`).join('')}</div></section>`).join('')}</div>`;
  /* B · tabla formal */
  if (CUR === 'b') return `<div class="wrap" style="padding-top:20px;padding-bottom:70px">${apuntarse(inv, 1)}
    ${vacio ? nada : Object.entries(grupos).map(([tp, cs]) => `<section class="ctb reveal"><div class="ctbh"><img class="ph" src="${TIPOFOTO[tp][0]}" alt="" loading="lazy"><div><b>${tp}</b><span>${TIPOFOTO[tp][1]}</span></div><i>${cs.length}</i></div>
      <div class="ctbr ctbt"><span>Cursillo</span><span>Edad</span><span>Días</span><span>Cuándo</span><span>Precio</span></div>
      ${cs.map(c => `<details class="ctbd"><summary class="ctbr"><span class="ctbn">${c.n}</span><span>${c.ed}</span><span class="wk">${DSEM.map(d => `<i class="${c.dias.includes(d) ? 'on' : ''}">${d}</i>`).join('')}</span><span>${c.fr}</span><span class="ctbp"><b>${c.p}</b><small>${c.pu}</small></span></summary>
        <div class="ctbx"><p><b>${c.h}</b></p>${c.det ? `<ul>${c.det.map(d => `<li>${d}</li>`).join('')}</ul>` : ''}${c.p2 ? `<p class="muted">También: ${c.p2}</p>` : ''}</div></details>`).join('')}</section>`).join('')}</div>`;
  /* C · lista con foto fija */
  const tps = Object.keys(grupos);
  return `<div class="wrap curc" style="padding-top:20px;padding-bottom:70px">
    <div>${vacio ? nada : tps.map((tp, i) => `<section class="ccs reveal" data-ctp="${i}"><div class="ccsh"><b>${tp}</b><span>${TIPOFOTO[tp][1]}</span></div>
      ${grupos[tp].map(c => crow(c)).join('')}</section>`).join('')}
      ${apuntarse(inv, 1)}</div>
    <aside class="ccf"><div class="ccfi">${tps.map((tp, i) => `<img class="ph ${i ? '' : 'on'}" src="${TIPOFOTO[tp][0]}" alt="" loading="lazy">`).join('')}
      <div class="ccfc">${tps.map((tp, i) => `<span class="${i ? '' : 'on'}"><b>${tp}</b><small>${grupos[tp].length} ${grupos[tp].length === 1 ? 'cursillo' : 'cursillos'}</small></span>`).join('')}</div></div></aside>
  </div>`;
}

const CALV = (/calv=([a-l])/.exec(location.search) || [, 'k'])[1];
const CALFOTO = { Fiesta: 'img/Terraza-toldo.jpg', Concurso: 'img/Txoko_asador.jpg', Campeonato: 'img/deportes_tenis_tenis3.jpg', Música: 'img/Terraza-toldo.jpg', Club: 'img/historiaclub_50-ANIVERSARIO-CLUB.jpg' };
const calRow = (m, [d, n, ty, x]) => { const r = rango(d); return '<div class="cvr"><div class="cvd">' + (r ? '<b>' + r[0] + '</b><small>' + (r[0] !== r[1] ? 'al ' + r[1] : m.slice(0, 3)) + '</small>' : '<b>—</b><small>por fijar</small>') + '</div><div class="cvt"><small>' + ty + '</small><h4 class="serif">' + n + '</h4>' + (x ? '<p>' + x + '</p>' : '') + '</div></div>'; };
const CVL = Object.entries(CALENDARIO).flatMap(([m, es]) => es.map(e => ({ m, d: e[0], n: e[1], ty: e[2], x: e[3], r: rango(e[0]) })));
CVL.forEach((e, i) => e.i = i);
const CVOFF = { Junio: 0, Julio: 30, Agosto: 61, Septiembre: 92 }, CVLEN = { Junio: 30, Julio: 31, Agosto: 31, Septiembre: 30 };
const cvDet = e => '<div class="cvdi"><div class="cvdd"><b>' + (e.r ? e.r[0] : '—') + '</b><small>' + (e.r && e.r[0] !== e.r[1] ? 'al ' + e.r[1] + ' ' : '') + e.m.slice(0, 3) + '</small></div><div><small>' + e.ty + '</small><h3 class="serif">' + e.n + '</h3>' + (e.x ? '<p>' + e.x + '</p>' : '') + '</div></div>';
const cvTabs = () => '<div class="cvtabs">' + Object.keys(CALENDARIO).map((x, k) => '<button class="' + (st.ames === k ? 'on' : '') + '" data-amesi="' + k + '">' + x + '</button>').join('') + '</div>';
const cvF = e => e.r ? (e.r[0] === e.r[1] ? e.r[0] : e.r[0] + '–' + e.r[1]) : '—';
function cvInspo() {
  const meses = Object.keys(CALENDARIO), m = meses[st.ames], evs = CVL.filter(e => e.m === m), mn = MESNUM[m];
  const PDFL = '<a class="cvpdf" href="' + PDF.calendario + '" target="_blank" rel="noopener">Descargar calendario anual</a>';
  if (CALV === 'g') return '<div class="wrap">' + cvTabs() + '<div class="cg1 reveal"><div class="cg1-v serif">' + m + '</div><div class="cg1-m"><div class="cg1-img"><img class="ph" src="img/piscina3.jpg" alt=""></div>'
    + evs.map(e => '<div class="cg1-r"><span>' + cvF(e) + ' <b>' + m.slice(0, 3) + '</b></span><div><h4>' + e.n + '</h4><p>' + e.ty + (e.x ? ' · ' + e.x : '') + '</p></div></div>').join('') + '<div class="cg1-f">' + PDFL + '<span>kaieder.net</span></div></div></div></div>';
  if (CALV === 'h') return '<div class="cvhh reveal"><div class="cvhh-bg" style="background-image:url(img/plentzia_ria.jpg)"></div><div class="wrap cvhh-in"><small>Verano 2026</small><h2>Próximas citas</h2>' + cvTabs() + '<div class="cvhh-l">'
    + evs.map(e => '<div class="cvhh-r"><b>' + cvF(e) + '</b><i>' + (e.r ? '<u>' + m.slice(0, 3) + '</u>' : '<u>por fijar</u>') + '</i><span></span><div><h4>' + e.n + '</h4><p>' + e.ty + (e.x ? ' · ' + e.x : '') + '</p></div></div>').join('') + '</div><footer>' + m + ' 2026</footer></div></div>';
  if (CALV === 'i') return '<div class="wrap">' + cvTabs() + '<div class="cvi reveal">' + evs.map((e, k) => '<div class="cvi-b ' + (k % 2 ? 'o' : '') + (k % 4 > 1 ? ' rv' : '') + '"><div class="cvi-t"><h4>' + e.n + '</h4><p>' + e.ty + (e.x ? ' · ' + e.x : '') + '</p></div><div class="cvi-d"><b>' + cvF(e) + '</b><u>' + m.slice(0, 3) + '</u></div></div>').join('') + '</div></div>';
  if (CALV === 'j') return '<div class="cvj reveal"><img class="ph" src="img/plentzia_panorama.jpg" alt=""><div class="cvj-t"><em class="serif">Verano</em><b>2026</b><div><span>Desde el 27 de junio</span><i></i><span>Hasta el 12 de septiembre</span></div></div></div>'
    + '<div class="wrap cvj-g reveal">' + meses.map(x => '<section><h3 class="serif">' + x + '</h3>' + CVL.filter(e => e.m === x).map(e => '<div><b>' + cvF(e) + '</b><span>' + e.n + '</span></div>').join('') + '</section>').join('') + '</div>';
  const first = new Date(2026, mn - 1, 1), dias = new Date(2026, mn, 0).getDate(), off = (first.getDay() + 6) % 7;
  const dd = d => evs.filter(e => e.r && e.r[0] <= d && d <= e.r[1]);
  if (CALV === 'k') { let c = ''; for (let i = 0; i < off; i++) c += '<span></span>'; for (let d = 1; d <= dias; d++) c += '<span class="' + (evs.some(e => e.r && e.r[0] === d) ? 'evd' : '') + '">' + d + '</span>';
    return '<section class="cvk2"><svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="nitido" color-interpolation-filters="sRGB"><feConvolveMatrix order="3" kernelMatrix="0 -.45 0 -.45 2.8 -.45 0 -.45 0" preserveAlpha="true"/></filter></svg><div class="cvk2-bg"><img class="ph" src="img/tenis1.jpg" alt=""></div><div class="cvk2-in"><header class="cvk2-t"><div class="crumbs"><a href="#/inicio">Inicio</a> / Calendario</div><div class="eyebrow">Deportivo, cultural y recreativo</div><h1 class="serif">Calendario 2026</h1></header><div class="cvk2-l"><small>' + m + ' 2026 · ' + evs.length + ' citas</small>' + evs.map(e => '<div class="cvk2-e"><i>' + cvF(e) + ' ' + (e.r ? m.slice(0, 3) : '') + '</i><h4 class="serif">' + e.n + '</h4><p>' + e.ty + (e.x ? ' · ' + e.x : '') + '</p></div>').join('') + '</div>'
      + '<div class="cvk2-c"><div class="cvk2-h"><button data-ames="-1" ' + (st.ames === 0 ? 'disabled' : '') + ' aria-label="Mes anterior">' + svg('arrowL') + '</button><h3 class="serif">' + m + '</h3><button data-ames="1" ' + (st.ames === meses.length - 1 ? 'disabled' : '') + ' aria-label="Mes siguiente">' + svg('arrowR') + '</button></div><div class="cvk-w">' + ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do'].map(x => '<b>' + x + '</b>').join('') + '</div><div class="cvk-g">' + c + '</div><a class="cvk2-p" href="' + PDF.calendario + '" target="_blank" rel="noopener">Descargar calendario anual</a><p class="cvk2-n">Este programa puede sufrir variaciones si es aconsejable. Se anunciarán con la antelación posible.</p></div></div></section>'; }
  let t = ''; for (let i = 0; i < off; i++) t += '<div class="cvq-e"></div>';
  for (let d = 1; d <= dias; d++) { const a = dd(d), sg = a.find(e => e.r[0] === e.r[1]), rg = a.find(e => e.r[0] !== e.r[1]);
    t += sg ? '<div class="cvq-t w"><b>' + d + '</b><span>' + sg.n + '</span></div>' : rg ? '<div class="cvq-t o ' + (rg.r[0] === d ? 'st' : '') + '"><b>' + d + '</b>' + (rg.r[0] === d ? '<span>' + rg.n + '</span>' : '') + '</div>' : '<div class="cvq-t"><b>' + d + '</b></div>'; }
  return '<div class="cvlt reveal"><div class="cvlt-bg" style="background-image:url(img/piscina3.jpg)"></div><div class="wrap cvlt-in"><small>' + m + '</small><h2>Citas del mes</h2>' + cvTabs() + '<div class="cvlt-g">' + t + '</div></div></div>';
}
function cvDia() {
  const meses = Object.keys(CALENDARIO), m = meses[st.ames], mn = MESNUM[m], first = new Date(2026, mn - 1, 1), dias = new Date(2026, mn, 0).getDate(), off = (first.getDay() + 6) % 7;
  const evs = CVL.filter(e => e.m === m);
  let cells = ''; for (let i = 0; i < off; i++) cells += '<div class="cgx"></div>';
  for (let d = 1; d <= dias; d++) {
    const dd = evs.filter(e => e.r && e.r[0] <= d && d <= e.r[1]);
    cells += '<div class="cg ' + (dd.some(e => e.r[0] === e.r[1]) ? 'has' : '') + (dd.some(e => e.r[0] !== e.r[1]) ? ' cin' : '') + '"><b>' + d + '</b>' + dd.map(e => e.r[0] === e.r[1] ? '<i class="cge">' + e.n + '</i>' : e.r[0] === d ? '<i class="cge rg">' + e.n + ' <u>hasta el ' + e.r[1] + '</u></i>' : '').join('') + '</div>';
  }
  const sin = evs.filter(e => !e.r);
  return '<div class="stick"><div class="wrap cbar2"><div class="seg">' + meses.map((x, k) => '<button class="' + (st.ames === k ? 'on' : '') + '" data-amesi="' + k + '">' + x + '</button>').join('') + '</div></div></div>'
    + '<div class="wrap cgw reveal"><div class="cgh"><b class="serif">' + m + ' 2026</b><a href="' + PDF.calendario + '" target="_blank" rel="noopener">Descargar calendario anual</a></div><div class="cgs">' + ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map(x => '<span>' + x + '</span>').join('') + '</div><div class="cgg">' + cells + '</div>'
    + (sin.length ? '<p class="cgn"><b>Fecha por fijar:</b> ' + sin.map(e => e.n).join(' · ') + '</p>' : '') + '</div>';
}
function cvLinea(filas) {
  const lanes = (evs) => { const L = []; evs.filter(e => e.r && e.r[0] !== e.r[1]).sort((a, b) => a.a - b.a).forEach(e => { let k = L.findIndex(end => end <= e.a); if (k < 0) { k = L.length; L.push(0); } L[k] = e.a + e.len; e.lane = k; }); return L.length; };
  const cur = CVL.find(e => e.i === st.cvsel) || CVL.find(e => e.r);
  const body = filas.map(f => {
    const evs = CVL.filter(e => e.r && e.a >= f.from && e.a < f.from + f.len), nl = lanes(evs);
    const x = e => ((e.a - f.from) / f.len * 100).toFixed(3) + '%';
    return '<div class="cvl-row ' + (f.label ? 'lab' : '') + '">' + (f.label ? '<h4 class="serif">' + f.label + '</h4>' : '') + '<div class="cvl-ax" style="height:' + (46 + nl * 32) + 'px">'
      + (f.ticks || []).map(t => '<span class="cvl-t" style="left:' + (t[0] / f.len * 100) + '%">' + t[1] + '</span>').join('')
      + evs.map(e => e.r[0] === e.r[1] ? '<button class="cvl-p ' + (e.i === cur.i ? 'on' : '') + '" data-cvsel="' + e.i + '" title="' + e.n + '" style="left:' + x(e) + '">' + (f.dayNum ? e.r[0] : '') + '</button>' : '<button class="cvl-b ' + (e.i === cur.i ? 'on' : '') + '" data-cvsel="' + e.i + '" title="' + e.n + '" style="left:' + x(e) + ';width:' + (e.len / f.len * 100) + '%;top:' + (44 + e.lane * 32) + 'px">' + (f.names ? e.n : '') + '</button>').join('') + '</div></div>';
  }).join('');
  return '<div class="wrap cvlw reveal"><div class="cvl">' + body + '</div><div class="cvdet" id="cvdet">' + cvDet(cur) + '</div>' + (CVL.some(e => !e.r) ? '<p class="cgn"><b>Fecha por fijar:</b> ' + CVL.filter(e => !e.r).map(e => e.n).join(' · ') + '</p>' : '') + '</div>';
}
function calendarioCuerpo() {
  const meses = Object.keys(CALENDARIO);
  CVL.forEach(e => { if (e.r) { e.a = CVOFF[e.m] + e.r[0] - 1; e.len = e.r[1] - e.r[0] + 1; } });
  if (CALV >= 'g') return cvInspo();
  if (CALV === 'd') return cvDia();
  if (CALV === 'e') return cvLinea([{ from: 0, len: 122, ticks: [[0, 'Junio'], [30, 'Julio'], [61, 'Agosto'], [92, 'Septiembre']] }]);
  if (CALV === 'f') return cvLinea(meses.map(m => ({ from: CVOFF[m], len: CVLEN[m], label: m, dayNum: true, names: true, ticks: [] })));
  if (CALV === 'b') return '<div class="wrap cvb reveal">' + meses.map(m => '<section class="cvc"><header><b class="serif">' + m + '</b><small>' + CALENDARIO[m].length + (CALENDARIO[m].length === 1 ? ' cita' : ' citas') + '</small></header>' + CALENDARIO[m].map(e => calRow(m, e)).join('') + '</section>').join('') + '</div>';
  if (CALV === 'c') {
    const DEST = ['Cóctel de bienvenida al verano 2026', 'Sardinada y txistorrada', 'Comida homenaje a los socios fundadores · 50 años', 'Cóctel de despedida del verano'];
    const dest = Object.entries(CALENDARIO).flatMap(([m, es]) => es.filter(e => DEST.includes(e[1])).map(e => [m, ...e]));
    return '<div class="wrap"><h2 class="serif cvh reveal">Citas destacadas</h2><div class="cvf reveal">' + dest.map(([m, d, n, ty, x], i) => { const r = rango(d); return '<article><img class="ph" src="' + ['img/Terraza-toldo.jpg', 'img/Txoko_asador.jpg', 'img/historiaclub_50-ANIVERSARIO-CLUB.jpg', 'img/Terraza-ria-1.jpg'][i] + '" alt="" loading="lazy"><div><b>' + (r ? r[0] : '') + ' <small>' + m.slice(0, 3) + '</small></b><h3 class="serif">' + n + '</h3>' + (x ? '<p>' + x + '</p>' : '') + '</div></article>'; }).join('') + '</div>'
      + '<h2 class="serif cvh reveal">Todo el verano</h2>' + meses.map(m => '<section class="cvm reveal"><h3 class="serif">' + m + '</h3><div>' + CALENDARIO[m].map(e => calRow(m, e)).join('') + '</div></section>').join('') + '</div>';
  }
  const m = meses[st.ames];
  return '<div class="stick"><div class="wrap cbar2"><div class="seg">' + meses.map((x, k) => '<button class="' + (st.ames === k ? 'on' : '') + '" data-amesi="' + k + '">' + x + '</button>').join('') + '</div></div></div>'
    + '<div class="wrap cva reveal"><div class="cvam"><b class="serif">' + m + '</b><small>2026 · ' + CALENDARIO[m].length + ' citas</small><a href="' + PDF.calendario + '" target="_blank" rel="noopener">Descargar calendario anual</a></div><div>' + CALENDARIO[m].map(e => calRow(m, e)).join('') + '</div></div>';
}
P.calendario = () => CALV === 'k' ? calendarioCuerpo() : pageHead('Deportivo, cultural y recreativo', 'Calendario 2026', 'Este programa puede sufrir variaciones si es aconsejable. Se anunciarán con la antelación posible.', 'Calendario') + '<div style="padding-bottom:70px">' + calendarioCuerpo() + '</div>';

const RV = (/rv=([a-c])/.exec(location.search) || [, 'c'])[1];
const RVF = [['img/Terraza-ria.jpg', 'Terraza sobre la ría'], ['img/Comedor.jpg', 'Comedor'], ['img/Cafeteria_1.jpg', 'Cafetería'], ['img/06_terraza.jpg', 'Terraza principal'], ['img/Barra.jpg', 'Barra'], ['img/Terraza-toldo.jpg', 'Terraza con toldo'], ['img/Terraza-ria-1.jpg', 'Terraza al atardecer']];
const rvHor = () => { const fs2 = HOY.getDay() === 0 || HOY.getDay() === 6; return [['Comidas', fs2 ? '14:00 – 16:00' : '13:30 – 16:00'], ['Cenas', '21:00 – 23:00']]; };
const rvMenu = m => { const li = a => a.map(x => Array.isArray(x) ? '<li>' + x[0] + ' <em>infantil</em></li>' : '<li>' + x + '</li>').join(''); return '<div class="rv-mn"><div><h5>Primeros</h5><ul>' + li(m.p) + '</ul></div><div><h5>Segundos</h5><ul>' + li(m.s) + '</ul></div><div><h5>Postre</h5><ul><li>' + m.d + '</li></ul></div></div>'; };
const rvBtns = (o) => '<div class="rv-b"><a class="btn o lg" href="#/restaurante/reservar">Reservar mesa</a><a class="btn g lg" ' + (o ? '' : 'style="color:var(--navy)" ') + 'href="#/restaurante/carta">Ver la carta</a></div>';
const rvGal = () => '<div class="rv-g">' + RVF.slice(0, 4).map(([im, n], i) => '<button class="cin" data-lb="rv" data-i="' + i + '"><img class="ph" src="' + im + '" alt="' + n + '" loading="lazy"><span>' + n + '</span></button>').join('') + '</div><button class="ih-m rv-m" data-lb="rv" data-i="0">Ver más fotos <i>' + RVF.length + '</i></button>';
function rvA() {
  const m = MENUS[HOY.getDay()], h = rvHor();
  return '<section class="rva"><img class="ph" src="img/Terraza-ria.jpg" alt=""><div class="rva-s"></div><div class="wrap rva-t"><small>Abierto a todo el público</small><h1 class="serif">Comer frente<br>a <em>la ría</em></h1><p>Menú del día, carta y cenas con reserva previa. No hace falta ser socio.</p>' + rvBtns(1) + '</div><div class="rva-h wrap">' + h.map(([a, b]) => '<div><span>' + a + '</span><b>' + b + '</b></div>').join('') + '<div><span>Reservas</span><b><a href="tel:+34944399475">' + CLUB.telRest + '</a></b></div></div></section>'
    + '<section class="rvs"><div class="wrap rv-two reveal"><div><small>' + DIA[HOY.getDay()] + '</small><h2 class="serif">Menú <em>del día</em></h2>' + rvMenu(m) + '<p class="rv-n">Bebida y café aparte · consulta alérgenos al personal</p></div><figure class="cin"><img class="ph" src="img/Comedor.jpg" alt="Comedor"><figcaption>El comedor</figcaption></figure></div></section>'
    + '<section class="rvs alt"><div class="wrap reveal"><small>El restaurante</small><h2 class="serif">Un rato <em>sin prisa</em></h2>' + rvGal() + '</div></section>';
}
function rvB() {
  const m = MENUS[HOY.getDay()], h = rvHor();
  return '<section class="rvb"><div class="rvb-l"><small>Club Kai Eder · Plentzia</small><h1 class="serif">Restaurante</h1><p>Cocina de siempre, con vistas a la ría. Abierto a todo el público.</p><dl>' + h.map(([a, b]) => '<div><dt>' + a + '</dt><dd>' + b + '</dd></div>').join('') + '<div><dt>Teléfono</dt><dd><a href="tel:+34944399475">' + CLUB.telRest + '</a></dd></div></dl>' + rvBtns(1) + '</div><div class="rvb-r"><img class="ph" src="img/Terraza-ria-1.jpg" alt=""></div></section>'
    + '<section class="rvs"><div class="wrap rvb-m reveal"><div><small>' + DIA[HOY.getDay()] + '</small><h2 class="serif">Menú <em>del día</em></h2></div>' + rvMenu(m) + '</div></section>'
    + '<section class="rvs alt"><div class="wrap reveal"><small>La carta</small><h2 class="serif">Para compartir, <em>mar y monte</em></h2><div class="rvb-c">' + CARTA.map(([t, its]) => '<div><h5>' + t + '</h5>' + its.filter(i => !i[2]).map(([n, p]) => '<p><span>' + n + '</span><b>' + p + '</b></p>').join('') + '</div>').join('') + '</div><a class="btn n" href="#/restaurante/carta">Ver la carta completa</a></div></section>'
    + '<section class="rvs"><div class="wrap reveal">' + rvGal() + '</div></section>';
}
function rvC() {
  const m = MENUS[HOY.getDay()], R = st.res, d0 = addD(HOY, R.day), libres = ['13:30', '14:00', '14:30', '15:00', '21:00', '21:30', '22:00'].filter(x => !(R.day === 0 && +x.slice(0, 2) <= NOW.getHours()) && hash('m' + isoD(d0) + x) % 5 !== 0).slice(0, 6), h = rvHor();
  return '<section class="rvc"><img class="ph" src="img/Terraza-ria.jpg" alt=""><div class="rvc-s"></div><div class="wrap rvc-w"><div class="rvc-t"><small>Abierto a todo el público</small><h1 class="serif">Reserva tu mesa<br><em>frente a la ría</em></h1><p>Comidas y cenas. No hace falta ser socio.</p></div>'
    + '<div class="rvc-q"><b>Mesas libres ' + (R.day === 0 ? 'hoy' : DIA[d0.getDay()]) + '</b><div class="days mini">' + [0, 1, 2, 3, 4].map(i => { const x = addD(HOY, i), c = cerrado(x); return '<button class="day ' + (i === R.day ? 'on' : '') + ' ' + (c ? 'off' : '') + '" data-rday="' + i + '">' + (i === 0 ? 'HOY' : DIAc[x.getDay()].toUpperCase()) + '<b>' + x.getDate() + '</b></button>'; }).join('') + '</div>'
    + (cerrado(d0) ? '<p>Ese día el club está cerrado.</p>' : '<div class="qsl">' + (libres.map(x => '<a class="slot" href="#/restaurante/reservar" data-qhora="' + x + '">' + x + '</a>').join('') || '<span>Completo</span>') + '</div>')
    + h.map(([a, b]) => '<div class="qrow"><span>' + a + '</span><b>' + b + '</b></div>').join('') + '<a class="btn o" href="#/restaurante/reservar">Reservar mesa</a></div></div></section>'
    + '<section class="rvs"><div class="wrap reveal"><small>' + DIA[HOY.getDay()] + '</small><h2 class="serif">Menú <em>del día</em></h2>' + rvMenu(m) + '<a class="btn n" href="#/restaurante/carta">Ver la carta</a></div></section>'
    + '<section class="rvs alt"><div class="wrap reveal"><small>El restaurante</small><h2 class="serif">Terraza, comedor <em>y barra</em></h2>' + rvGal() + '</div></section>';
}
P.restaurante = sub => {
  if (!['carta', 'reservar'].includes(sub)) return RV === 'b' ? rvB() : RV === 'c' ? rvC() : rvA();
  const cur = sub;
  let body = '';
  if (cur === 'menu') body = `<div class="rest"><div class="reveal">${poster(MENUS[HOY.getDay()])}</div><div class="reveal" style="display:grid;gap:14px"><div style="border-radius:var(--r);overflow:hidden;height:300px"><img class="ph" src="img/Comedor.jpg" alt=""></div><div class="card" style="padding:26px"><h3 class="serif" style="font-size:28px;color:var(--navy)">Horario del restaurante</h3><p class="muted" style="margin:4px 0 8px">Servicio diario de menú y carta. Por la noche, carta y menús especiales. Acceso libre para el público en general, sin invitación, durante todo el año.</p><div class="row"><span>Comidas</span><b>${esVerano(HOY) ? 'L' : 'Ma'}–vi 13:30 – 16:00</b></div><div class="row"><span>Fin de semana</span><b>14:00 – 16:00</b></div><div class="row"><span>Cenas</span><b>21:00 – 23:00 · reserva previa</b></div><div class="row"><span>Teléfono</span><b><a href="tel:+34944399475">${CLUB.telRest}</a></b></div><a class="btn o" style="width:100%;margin-top:16px" href="#/restaurante/reservar">Reservar mesa</a></div></div></div>`;
  else if (cur === 'carta') body = `<div style="max-width:620px;margin:0 auto" class="reveal"><div class="poster"><div class="pcard"><div style="font-family:'Playfair Display',serif;font-style:italic;font-size:48px;line-height:.9">Carta</div><div style="font-family:'Cormorant Garamond',serif;font-style:italic;font-size:17px;color:#D85A30;margin-top:6px">Cocina de siempre, vistas a la ría</div>
      ${CARTA.map(([s, items]) => `<div class="ps">${s}</div>${items.map(([n, p, kid, x]) => `<div class="pd" style="margin-top:4px">${n}${kid ? ' <span class="kid">(infantil)</span>' : ''} <span class="pr">${p}</span>${x ? `<div style="font-style:italic;font-size:14px;color:#6b7a8f;line-height:1.1">${x}</div>` : ''}</div>`).join('')}`).join('')}
      <div style="font-family:'Cormorant Garamond',serif;font-size:14px;color:#6b7a8f;margin-top:14px">Consulta los alérgenos a nuestro personal · carta de ejemplo</div></div></div></div>`;
  else body = reservaForm();
  return `<div class="hero" style="height:380px"><img class="ph" src="img/Terraza-ria-1.jpg" alt=""><div class="wrap t" style="bottom:60px"><div class="eyebrow">Abierto a todo el público</div><h1 style="font-size:64px">Restaurante</h1></div></div>
    <div class="stick" style="margin-top:20px"><div class="wrap"><div class="seg">${[['menu', 'Menú del día'], ['carta', 'Carta'], ['reservar', 'Reservar mesa']].map(([k, n]) => `<a href="#/restaurante/${k}"><button class="${cur === k ? 'on' : ''}">${n}</button></a>`).join('')}</div></div></div>
    <div class="wrap" style="padding-top:20px;padding-bottom:60px">${body}</div>`;
};
function reservaForm() {
  const R = st.res, days = [...Array(10)].map((_, i) => addD(HOY, i));
  const d = days[R.day], f = isoD(d), cerradoD = cerrado(d);
  const H = { Comida: d.getDay() === 0 || d.getDay() === 6 ? ['14:00', '14:30', '15:00', '15:30'] : ['13:30', '14:00', '14:30', '15:00'], Cena: ['21:00', '21:30', '22:00', '22:30'] };
  const pasada = h => R.day === 0 && +h.slice(0, 2) <= NOW.getHours();
  const llena = h => pasada(h) || hash('m' + f + h) % 5 === 0;
  const salOcup = R.hora && hash('s' + f + (R.hora < '17' ? 'c' : 'n')) % 3 === 0;
  if (R.done) return `<div class="card" style="padding:40px;text-align:center;max-width:620px;margin:0 auto"><div style="width:70px;height:70px;border-radius:50%;background:var(--green-l);color:var(--green);display:grid;place-items:center;margin:0 auto 16px;font-size:32px">✓</div><h2 class="serif" style="font-size:36px;color:var(--navy)">¡Mesa reservada!</h2><p class="muted" style="font-size:17px;margin:10px 0 22px">${R.done}</p><button class="btn n" data-act="resNueva">Hacer otra reserva</button></div>`;
  return `<div class="rest"><div class="card book reveal">
      <h3 class="serif" style="font-size:32px;color:var(--navy)">Reservar mesa</h3><p class="muted" style="font-size:14.5px">No hace falta ser socio · te confirmamos al momento por SMS</p>
      <div class="bk">1 · Día</div><div class="days">${days.map((x, i) => { const c = cerrado(x); return `<button class="day ${i === R.day ? 'on' : ''} ${c ? 'off' : ''}" data-rday="${i}">${i === 0 ? 'HOY' : DIAc[x.getDay()].toUpperCase()}<b>${x.getDate()}</b></button>`; }).join('')}</div>
      ${cerradoD ? '<p class="err">Ese día el club está cerrado.</p>' : `<div class="bk">2 · Hora</div>${Object.entries(H).map(([k, hs]) => `<div class="muted" style="font-size:13px;margin:${k === 'Cena' ? '10px' : '0'} 0 6px">${k}</div><div class="sl">${hs.map(h => `<button class="slot ${llena(h) ? 'x' : ''} ${R.hora === h ? 'on' : ''}" data-rhora="${h}">${h}</button>`).join('')}</div>`).join('')}
      <div class="bk">3 · Personas</div><div class="chips">${[1, 2, 3, 4, 5, 6, 8, 10].map(n => `<button class="chip ${R.pax === n ? 'on' : ''}" data-rpax="${n}">${n}${n === 10 ? '+' : ''}</button>`).join('')}</div>
      <div class="bk">4 · Zona</div><div class="chips"><button class="chip ${R.zona === 'Comedor' ? 'on' : ''}" data-rzona="Comedor">Comedor</button><button class="chip ${salOcup ? 'off' : R.zona === 'Salita privada' ? 'on' : ''}" data-rzona="Salita privada">Salita privada${salOcup ? ' · ocupada' : ''}</button></div>
      <div class="bk">5 · Tus datos</div><form data-form="reserva" class="form"><div class="field"><label for="rn">Nombre y apellido</label><input id="rn" autocomplete="name" placeholder="Ane Uriarte"></div><div class="field"><label for="rt">Móvil</label><input id="rt" inputmode="tel" autocomplete="tel" placeholder="600 123 456"></div>
      <div class="field full"><label for="rc">Algo que debamos saber (opcional)</label><input id="rc" placeholder="Trona, celebración, alergias…"></div><div class="err full" id="rerr"></div>
      <button class="btn o full">${R.hora ? `Reservar · ${DIAc[d.getDay()]} ${d.getDate()}, ${R.hora}, ${R.pax} pers.` : 'Reservar mesa'}</button></form>`}
    </div><div class="reveal" style="display:grid;gap:14px"><div style="border-radius:var(--r);overflow:hidden;height:320px"><img class="ph" src="img/Terraza-toldo.jpg" alt=""></div><div class="card" style="padding:24px"><b class="serif" style="font-size:24px;color:var(--navy)">Grupos y celebraciones</b><p class="muted" style="margin-top:6px">Para comuniones, cumpleaños o comidas de empresa, llámanos al ${CLUB.telRest} y te preparamos un menú.</p></div></div></div>`;
}

const SOV = (/so=([a-go])/.exec(location.search) || [, 'g'])[1];
const SOBEN = [['img/piscina3.jpg', 'Dos piscinas', 'De adultos e infantil, con bar de verano, hamacas y socorrista, de junio a septiembre.', ['Piscina de adultos e infantil', 'Bar de verano y solárium']], ['img/tenis2.jpg', 'Pistas todo el año', 'Tenis, pádel, frontones y polideportiva, que se reservan desde la app del club.', ['Escuela de tenis y torneos sociales', 'Gimnasio, sauna y vestuarios']], ['img/Comedor.jpg', 'Restaurante frente a la ría', 'Menú del día, carta y cenas en el comedor y la terraza, con precio de socio.', ['Terraza sobre la ría', 'Txokos y asador para grupos']], ['img/Terraza-toldo.jpg', 'Vida de club', 'Txokos, asador, campeonatos sociales, conciertos y cursillos para todas las edades.', ['Cursillos con precio de socio', 'Guardería y sala infantil en verano']]];
const SOPASOS = [['Envía la solicitud', 'Rellena el formulario con tus datos y la cuota que te interesa.'], ['Te llamamos', 'La oficina del club te contacta, resuelve tus dudas y te enseña las instalaciones.'], ['Bienvenido al club', 'Cuando seas socio, activas la app del club y ya puedes reservar.']];
const soPasos = () => '<div class="sop">' + SOPASOS.map(([a, b], i) => '<div><i>' + (i + 1) + '</i><b>' + a + '</b><span>' + b + '</span></div>').join('') + '</div>';
const soForm = () => '<div id="solicitud" class="sof">' + (st.solOk ? '<div class="ok">✓ Solicitud enviada. La oficina del club te llamará en 2 o 3 días laborables.</div>' : '<form data-form="solicitud" class="form"><div class="field full"><label>Cuota que te interesa</label><div class="chips">' + CUOTAS.map(c => '<button type="button" class="chip ' + (st.cuota === c.n ? 'on' : '') + '" data-cuota="' + c.n + '">' + c.n + '</button>').join('') + '</div></div>'
  + '<div class="field"><label for="sn">Nombre</label><input id="sn" autocomplete="given-name"></div><div class="field"><label for="sa">Apellidos</label><input id="sa" autocomplete="family-name"></div><div class="field"><label for="se">Email</label><input id="se" type="email" autocomplete="email" placeholder="nombre@email.com"></div><div class="field"><label for="st">Móvil</label><input id="st" inputmode="tel" placeholder="600 123 456"></div>'
  + '<div class="field"><label for="sad">Adultos</label><select id="sad"><option>1</option><option selected>2</option></select></div><div class="field"><label for="shi">Hijos menores de 18</label><select id="shi"><option>0</option><option>1</option><option selected>2</option><option>3</option><option>4+</option></select></div><div class="field full"><label for="sc">Comentarios (opcional)</label><textarea id="sc" rows="2" placeholder="¿Algo que quieras preguntarnos?"></textarea></div>'
  + '<label class="full" style="display:flex;gap:8px;font-size:14px;color:var(--muted)"><input type="checkbox" id="spriv"> Acepto la política de privacidad del club</label><div class="err full" id="serr"></div><button class="btn o full">Enviar solicitud</button></form>') + '</div>';
const soModal = () => '<div class="apum" id="apum"><div class="apub" data-apu="x"></div><div class="apuc som"><button class="apuk" data-apu="x" aria-label="Cerrar">×</button><div class="som-l"><small>Cómo hacerte socio</small><h3 class="serif">Tres pasos y <em>listo</em></h3>' + soPasos() + '<p>También puedes llamar al <b>' + CLUB.tel1 + '</b>.</p></div><div class="som-r"><h4 class="serif">Solicitud</h4>' + soForm() + '</div></div></div>';
const soNota = '<p class="so-n">Cuotas de ejemplo para la propuesta. El club pondría las suyas.</p>';
const soBtn = (t, cl) => '<button class="btn ' + (cl || 'o') + ' lg" data-soc="Familiar">' + t + '</button>';
function soA() {
  return '<section class="soa"><img class="ph" src="img/piscina2.jpg" alt=""><div class="soa-s"></div><div class="wrap soa-t"><small>Hazte socio</small><h1 class="serif">Forma parte<br>del <em>Kai Eder</em></h1><p>Veranos en las piscinas, pistas todo el año y un restaurante frente a la ría. Desde 1963.</p><div class="so-b">' + soBtn('Solicitar ser socio') + '<a class="btn g lg" style="color:#fff" href="#/socio" data-scroll="so-cuotas">Ver cuotas</a></div></div></section>'
    + '<section class="sob"><div class="wrap"><small>Qué incluye</small><h2 class="serif">Ser socio es <em>mucho más</em> que una piscina</h2>' + SOBEN.map(([im, a, b, l], i) => '<article class="sob-i ' + (i % 2 ? 'r' : '') + ' reveal"><figure class="cin"><img class="ph" src="' + im + '" alt="" loading="lazy"></figure><div><h3 class="serif">' + a + '</h3><p>' + b + '</p><ul>' + l.map(x => '<li>' + x + '</li>').join('') + '</ul></div></article>').join('') + '</div></section>'
    + '<section class="soc" id="so-cuotas"><div class="wrap"><small>Cuotas</small><h2 class="serif">Elige <em>tu cuota</em></h2>' + CUOTAS.map(c => '<div class="soc-r ' + (c.hl ? 'hl' : '') + ' reveal"><div class="soc-n"><b class="serif">' + c.n + '</b>' + (c.hl ? '<em>La más elegida</em>' : '') + '</div><div class="soc-p"><b class="serif">' + c.a + '</b><span>' + c.per + '</span></div><ul>' + c.l.slice(0, 3).map(x => '<li>' + x + '</li>').join('') + '</ul><button class="btn ' + (c.hl ? 'o' : 'n') + '" data-soc="' + c.n + '">Elegir</button></div>').join('') + soNota + '</div></section>'
    + '<section class="sod"><div class="wrap"><h2 class="serif">¿Quieres conocer el club antes?</h2><p>Te lo enseñamos sin compromiso. Llama al <b>' + CLUB.tel1 + '</b>.</p><button class="btn n lg" data-apu="x">Cómo hacerte socio</button></div></section>' + soModal();
}
function soB() {
  return '<section class="sobh"><img class="ph" src="img/piscina2.jpg" alt=""><div class="soa-s"></div><div class="wrap"><small>Hazte socio</small><h1 class="serif">Forma parte del <em>Kai Eder</em></h1><p>Veranos en las piscinas, pistas todo el año y un restaurante frente a la ría. Desde 1963.</p></div></section>'
    + '<div class="wrap sob2"><div class="sob2-l"><small>Qué incluye</small><h2 class="serif">Todo el club, <em>todo el año</em></h2><div class="sob2-g">' + SOBEN.map(([im, a, b]) => '<figure class="cin reveal"><img class="ph" src="' + im + '" alt="" loading="lazy"><figcaption><b class="serif">' + a + '</b><span>' + b + '</span></figcaption></figure>').join('') + '</div><small style="display:block;margin-top:60px">Cuotas</small><h2 class="serif">Elige <em>tu cuota</em></h2><div class="sob2-c">' + CUOTAS.map(c => '<button class="' + (c.hl ? 'hl' : '') + '" data-soc="' + c.n + '"><b class="serif">' + c.n + '</b><strong class="serif">' + c.a + '<i>/mes</i></strong><span>' + c.per + '</span><ul>' + c.l.slice(0, 3).map(x => '<li>' + x + '</li>').join('') + '</ul></button>').join('') + '</div>' + soNota + '<h2 class="serif" style="margin-top:60px">Cómo hacerte <em>socio</em></h2>' + soPasos() + '</div>'
    + '<aside class="sob2-r"><div class="sob2-f"><h3 class="serif">Solicita ser socio</h3><p>Te llamamos en 2 o 3 días laborables.</p>' + soForm() + '</div></aside></div>';
}
function soC() {
  const act = Math.max(0, CUOTAS.findIndex(c => c.n === st.cuota));
  return '<section class="soch"><div class="wrap"><small>Hazte socio</small><h1 class="serif">Elige cómo quieres<br>formar parte del <em>Kai Eder</em></h1><div class="soch-t">' + CUOTAS.map((c, i) => '<button class="' + (i === act ? 'on' : '') + '" data-sct="' + i + '">' + c.n + '</button>').join('') + '</div>' + CUOTAS.map((c, i) => '<div class="soch-p ' + (i === act ? 'on' : '') + '" data-scp="' + i + '"><div><b class="serif">' + c.a + '</b><span>' + c.per + '</span></div><ul>' + c.l.map(x => '<li>' + x + '</li>').join('') + '</ul><button class="btn o lg" data-soc="' + c.n + '">Solicitar cuota ' + c.n.toLowerCase() + '</button></div>').join('') + soNota + '</div></section>'
    + '<section class="sob"><div class="wrap"><small>Qué incluye</small><h2 class="serif">Lo que el club <em>te ofrece</em></h2><div class="soc4">' + SOBEN.map(([im, a, b]) => '<article class="reveal"><figure class="cin"><img class="ph" src="' + im + '" alt="" loading="lazy"></figure><h4 class="serif">' + a + '</h4><p>' + b + '</p></article>').join('') + '</div></div></section>'
    + '<section class="sod"><div class="wrap"><h2 class="serif">Así de fácil</h2>' + soPasos() + soBtn('Solicitar ser socio') + '</div></section>' + soModal();
}
const SOVER = [['img/piscina3.jpg', 'Dos piscinas descubiertas'], ['img/tenis2.jpg', 'Pistas de tenis'], ['img/07-padel-27042023.jpg', 'Pista de pádel'], ['img/frontenis1.jpg', 'Frontones'], ['img/Terraza-ria.jpg', 'Terraza sobre la ría'], ['img/Comedor.jpg', 'Restaurante con precio de socio'], ['img/Cafeteria_1.jpg', 'Cafetería y salones'], ['img/Txoko_asador.jpg', 'Txokos y asador']];
const soCampos = () => '<div class="field"><label for="sn">Nombre</label><input id="sn" autocomplete="given-name"></div><div class="field"><label for="sa">Apellidos</label><input id="sa" autocomplete="family-name"></div><div class="field"><label for="st">Teléfono</label><input id="st" inputmode="tel" placeholder="600 123 456"></div><div class="field"><label for="se">Email</label><input id="se" type="email" autocomplete="email" placeholder="nombre@email.com"></div>';
const soPriv = '<label class="full sopv"><input type="checkbox" id="spriv"> Acepto la política de privacidad del club</label><div class="err full" id="serr"></div>';
const soOk = '<div class="ok">✓ Solicitud enviada. La oficina del club te llamará en 2 o 3 días laborables.</div>';
const soCorto = () => '<div id="solicitud" class="sof">' + (st.solOk ? soOk : '<form data-form="solicitud" class="form">' + soCampos() + '<div class="field full"><label>Cuota que te interesa</label><div class="chips">' + CUOTAS.map(c => '<button type="button" class="chip ' + (st.cuota === c.n ? 'on' : '') + '" data-cuota="' + c.n + '">' + c.n + '</button>').join('') + '</div></div>' + soPriv + '<button class="btn o full">Enviar solicitud</button></form>') + '</div>';
const soCuTxt = () => '<div class="sdq">' + CUOTAS.map(c => '<div><small>' + c.n + '</small><b class="serif">' + c.a + '</b><span>' + c.per + '</span><p>' + c.l.slice(0, 2).join('. ') + '.</p></div>').join('') + '</div>' + soNota;
function soD() {
  return '<section class="sdh"><div class="wrap"><h1 class="serif">Hazte socio</h1><p>Piscinas, pistas, frontones, txokos y un restaurante frente a la ría de Plentzia. Un club de sus socios desde 1963.</p>' + soBtn('Solicitar ser socio') + '</div></section>'
    + '<section class="sdc"><div class="car strip" id="car-sdc">' + SOVER.map(([im, t]) => '<figure><img class="ph" src="' + im + '" alt="' + t + '" loading="lazy"><figcaption class="serif">' + t + '</figcaption></figure>').join('') + '</div><div class="sda">' + arrows('sdc') + '</div></section>'
    + '<section class="sdt"><div class="wrap"><h2 class="serif">Tu cuota</h2>' + soCuTxt() + '</div></section>'
    + '<section class="sdl"><div class="wrap"><div class="sdl-b"><img class="ph" src="img/Terraza-ria.jpg" alt=""><div><h2 class="serif">¿Lo solicitas?</h2><p>Son dos minutos. Te llamamos en 2 o 3 días laborables.</p><ul><li>Nombre y apellidos</li><li>Teléfono y email</li><li>La cuota que te interesa</li></ul><div class="so-b">' + soBtn('Empezar solicitud') + '<a class="btn g lg" style="color:#fff" href="tel:+34946770876">Llamar al club</a></div></div></div></div></section>'
    + '<div class="apum" id="apum"><div class="apub" data-apu="x"></div><div class="apuc sdm"><button class="apuk" data-apu="x" aria-label="Cerrar">×</button><h3 class="serif">Solicitud de socio</h3>' + soCorto() + '</div></div>';
}
function soE() {
  return '<section class="seh"><div class="wrap"><small>Hazte socio</small><h1 class="serif">Ven a formar parte <em>del club</em></h1><p>Déjanos tus datos y te llamamos para enseñarte las instalaciones, sin compromiso.</p></div></section>'
    + '<section class="sef"><div class="wrap sef-g"><div class="sef-f"><h2 class="serif">Tus datos</h2>' + soCorto() + '</div><figure><img class="ph" src="img/piscina3.jpg" alt="Piscinas del club"><figcaption><b class="serif">Desde 1963</b><span>Junto a la playa y la ría de Plentzia</span></figcaption></figure></div></section>'
    + '<section class="sdt"><div class="wrap"><h2 class="serif">Cuotas</h2>' + soCuTxt() + '</div></section>'
    + '<section class="see"><div class="wrap">' + [['img/tenis2.jpg', 'Deporte todo el año', 'Tenis, pádel, frontones, gimnasio y sauna. Las pistas se reservan desde la app.'], ['img/Comedor.jpg', 'Mesa frente a la ría', 'Restaurante, cafetería y terrazas con precio de socio.'], ['img/Terraza-toldo.jpg', 'Vida de club', 'Txokos, asador, torneos sociales, conciertos y cursillos.']].map(([im, a, b]) => '<article class="reveal"><img class="ph" src="' + im + '" alt="" loading="lazy"><h3 class="serif">' + a + '</h3><p>' + b + '</p></article>').join('') + '</div></section>';
}
function soF() {
  const paso = (n, t, c) => '<div class="wz-p ' + (n === 1 ? 'on' : '') + '" data-wzp="' + n + '"><small>Paso ' + n + ' de 3</small><h2 class="serif">' + t + '</h2>' + c + '</div>';
  return '<section class="wz"><div class="wz-f"><img class="ph" src="img/Terraza-ria.jpg" alt=""><div><h1 class="serif">Hazte socio<br>del <em>Kai Eder</em></h1><ul><li>Dos piscinas descubiertas</li><li>Tenis, pádel y frontones</li><li>Restaurante y txokos frente a la ría</li></ul></div></div><div class="wz-d" id="solicitud">'
    + (st.solOk ? soOk : '<form data-form="solicitud">'
      + paso(1, '¿Qué cuota te interesa?', '<div class="wz-o">' + CUOTAS.map(c => '<button type="button" data-wcu="' + c.n + '"><b class="serif">' + c.n + '</b><span>' + c.l[0] + '</span><strong class="serif">' + c.a + '<i>/mes</i></strong></button>').join('') + '</div>' + soNota)
      + paso(2, '¿Cómo te llamamos?', '<div class="form">' + soCampos() + '</div><div class="err" id="wzerr"></div><div class="wz-b"><button type="button" class="btn g" style="color:var(--navy)" data-wz="1">Atrás</button><button type="button" class="btn o" data-wz="3">Continuar</button></div>')
      + paso(3, 'Último paso', '<p class="wz-r">Te llamaremos en 2 o 3 días laborables para resolver tus dudas y enseñarte el club.</p><div class="form">' + soPriv + '</div><div class="wz-b"><button type="button" class="btn g" style="color:var(--navy)" data-wz="2">Atrás</button><button class="btn o">Enviar solicitud</button></div>')
      + '</form>') + '</div></section>';
}
const wzIr = n => document.querySelectorAll('[data-wzp]').forEach(p => p.classList.toggle('on', +p.dataset.wzp === n));
document.addEventListener('click', e => {
  const c = e.target.closest('[data-wcu]'); if (c) { st.cuota = c.dataset.wcu; wzIr(2); return; }
  const w = e.target.closest('[data-wz]'); if (!w) return;
  if (w.dataset.wz === '3' && !($('#sn').value.trim() && $('#sa').value.trim() && /^\S+@\S+\.\S+$/.test($('#se').value.trim()) && /^[67]\d{8}$/.test($('#st').value.replace(/\s/g, '')))) { $('#wzerr').textContent = 'Revisa nombre, apellidos, teléfono y email'; return; }
  wzIr(+w.dataset.wz);
});
const BOLA = '<svg class="bola" viewBox="0 0 40 40"><circle cx="20" cy="20" r="19" fill="#F05A28"/><path d="M6 8c9 5 9 19 0 24M34 8c-9 5-9 19 0 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>';
const bolaBtn = (t, cl) => '<a class="bbt ' + (cl || '') + '" href="#/socio/planes"><span>' + t + '</span>' + BOLA + '</a>';
const BURB = [['Piscinas', 170, 1], ['Tenis', 128], ['Pádel', 108], ['Frontones', 140], ['Gimnasio', 112], ['Sauna', 92], ['Txokos', 132], ['Restaurante', 160], ['Cursillos', 120], ['Terrazas', 104], ['Biblioteca', 98]];
function soG() {
  return '<section class="gh"><img class="ph" src="img/tenis1.jpg" alt="Pista de tenis del club"><div class="gh-s"></div><h1 class="gh-a">Aquí empieza<br>tu club</h1><p class="gh-p">Deporte, piscina y mesa frente a la ría de Plentzia. Un club de sus socios desde 1963.</p>' + bolaBtn('Hazte<br>socio', 'gh-b') + '<h2 class="gh-z">Frente<br>a la ría</h2></section>'
    + '<section class="gn"><div class="wrap gn-g"><div class="gn-a"><b>2</b><span>piscinas descubiertas</span></div><figure class="gn-f"><img class="ph" src="img/Terraza-ria.jpg" alt="Terraza sobre la ría" loading="lazy"><figcaption>Terraza sobre la ría</figcaption></figure><div class="gn-b"><b>1963</b><span>año en que abrió el club</span></div><div class="gn-c"><b>2 + 1</b><span>pistas de tenis y pádel</span></div><div class="gn-d"><b>2</b><span>frontones, uno cubierto</span></div></div></section>'
    + '<section class="gq"><div class="wrap"><h2>Elige cómo entrar</h2><div class="gq-g">' + CUOTAS.map(c => '<article class="' + (c.hl ? 'hl' : '') + '"><h3>' + c.n + '</h3><div><b>' + c.a + '</b><i>/mes</i></div><small>' + c.per + '</small><ul>' + c.l.slice(0, 3).map(x => '<li>' + x + '</li>').join('') + '</ul><button class="bbt sm" data-soc="' + c.n + '"><span>Elegir</span>' + BOLA + '</button></article>').join('') + '</div>' + soNota + '</div></section>'
    + '<section class="gz"><img class="ph" src="img/frontenis1.jpg" alt=""><div><h2>Saca tú primero</h2>' + bolaBtn('Hazte<br>socio', 'big') + '<p>Te llamamos en 2 o 3 días laborables · ' + CLUB.tel1 + '</p></div></section>'
    + gModal();
}
const gModal = () => '<div class="apum" id="apum"><div class="apub" data-apu="x"></div><div class="apuc sdm"><button class="apuk" data-apu="x" aria-label="Cerrar">×</button>'
    + '<div class="gst ' + (st.solOk ? '' : 'on') + '" data-gst="1"><h3 class="serif">Elige cómo entrar</h3><div class="wz-o">' + CUOTAS.map(c => '<button type="button" data-soc="' + c.n + '"><b class="serif">' + c.n + '</b><span>' + c.l[0] + ' · ' + c.per.replace('al mes · ', '') + '</span><strong class="serif">' + c.a + '<i>/mes</i></strong></button>').join('') + '</div>' + soNota + '</div>'
    + '<div class="gst ' + (st.solOk ? 'on' : '') + '" data-gst="2"><button type="button" class="gbk" data-gab>← Cambiar cuota</button><h3 class="serif">Tus datos</h3>' + soCorto() + '</div></div></div>';
const PLANES = { Individual: ['img/tenis2.jpg', 'Para ti', 'Si quieres disfrutar del club por tu cuenta: nadar en verano, jugar durante todo el año y participar en los torneos sociales.'], Familiar: ['img/piscina3.jpg', 'Para toda la casa', 'Para parejas y familias con hijos menores de 18. Cada adulto tiene su propia app y en verano hay guardería y sala infantil.'], 'Joven 18–25': ['img/07-padel-27042023.jpg', 'Para empezar', 'De los 18 a los 25 años, sin cuota de entrada. Al cumplir 26 pasas a la cuota individual.'] };
function soPlanes() {
  const si = '<i class="si"></i>', no = '<i class="no">–</i>';
  const filas = [['Cuota de entrada', '600 €', '900 €', 'Sin entrada'], ['Piscinas, pistas y frontones', si, si, si], ['Torneos sociales', si, si, si], ['App del club para reservar', si, si, si], ['Pareja e hijos menores de 18', no, si, no], ['Guardería y sala infantil en verano', no, si, no]];
  return '<section class="pln-h"><div class="wrap"><a href="#/socio">← Volver</a><h1>Elige tu plan</h1><p>Tres formas de ser socio. Mira qué incluye cada una y pide la tuya.</p></div></section>'
    + CUOTAS.map((c, i) => { const [im, t, d] = PLANES[c.n]; return '<section class="pln ' + (i % 2 ? 'r' : '') + '"><div class="wrap pln-g"><figure><img class="ph" src="' + im + '" alt="' + c.n + '" loading="lazy">' + (c.hl ? '<figcaption>La más elegida</figcaption>' : '') + '</figure><div><small>' + t + '</small><h2>' + c.n + '</h2><div class="pln-p"><b>' + c.a + '</b><span>' + c.per + '</span></div><p>' + d + '</p><ul>' + c.l.map(x => '<li>' + x + '</li>').join('') + '</ul><button class="bbt sm" data-soc="' + c.n + '"><span>Solicitar este plan</span>' + BOLA + '</button></div></div></section>'; }).join('')
    + '<section class="pln-c"><div class="wrap"><h2>Compara los planes</h2><table><thead><tr><th></th>' + CUOTAS.map(c => '<th>' + c.n + '<b>' + c.a + '</b></th>').join('') + '</tr></thead><tbody>' + filas.map(f => '<tr>' + f.map((x, i) => '<td>' + x + '</td>').join('') + '</tr>').join('') + '</tbody></table><h2>Cómo hacerte socio</h2>' + soPasos() + '<p class="so-n">¿Dudas? Llama al ' + CLUB.tel1 + '.</p>' + soNota + '</div></section>' + gModal();
}
const gPaso = n => document.querySelectorAll('[data-gst]').forEach(p => p.classList.toggle('on', +p.dataset.gst === n));
P.socio = sub => sub === 'planes' ? soPlanes() : SOV === 'g' ? soG() : SOV === 'd' ? soD() : SOV === 'e' ? soE() : SOV === 'f' ? soF() : SOV === 'o' ? P.socio0(sub) : SOV === 'b' ? soB() : SOV === 'c' ? soC() : soA();
P.socio0 = () => `<div class="shero"><img class="ph" id="heroimg" src="img/piscina2.jpg" alt="Piscinas del club en verano"><div class="wrap t">
    <div class="crumbs" style="color:#cfdcec"><a href="#/inicio">Inicio</a> / Hazte socio</div><div class="eyebrow" style="color:#FFB59A;margin-top:14px">Hazte socio</div>
    <h1>Forma parte<br>del <em>Kai Eder</em></h1><p>Veranos en las piscinas, pistas todo el año, cursillos para los peques y un restaurante frente a la ría. Desde 1963.</p>
    <div style="display:flex;gap:12px;margin-top:24px;flex-wrap:wrap"><a class="btn o" href="#/socio" data-cuota="Familiar">Solicitar ser socio</a><a class="btn g" style="color:#fff" href="#cuotas" data-scroll="cuotas">Ver cuotas</a></div></div></div>
  <div class="wrap"><div class="perks">${[['img/piscina3.jpg', 'Dos piscinas', 'De adultos e infantil, con bar de verano, hamacas y socorrista'], ['img/tenis2.jpg', 'Pistas todo el año', 'Tenis, pádel, frontones y polideportiva, reservando desde la app'], ['img/Guarderia_1.jpg', 'Para los peques', 'Guardería, sala infantil, cursillos y fiestas cada verano'], ['img/Terraza-toldo.jpg', 'Vida de club', 'Txokos, asador, campeonatos sociales, conciertos y cócteles']].map(([im, a, b]) => `<div class="perk reveal"><img class="ph" src="${im}" alt="" loading="lazy"><div><b class="serif">${a}</b><span>${b}</span></div></div>`).join('')}</div></div>
  <div class="wrap" id="cuotas" style="padding-top:60px"><div class="head reveal"><div><div class="eyebrow or">Cuotas</div><h2 class="h2 serif" style="margin-top:10px">Elige <em>tu cuota</em></h2></div></div></div>` + `
  <div class="wrap" style="padding-bottom:60px">
    <div class="plans light">${CUOTAS.map(c => `<div class="pl ${c.hl ? 'hl' : ''} reveal"><h5>${c.n}${c.hl ? ' · la más elegida' : ''}</h5><div class="a">${c.a}</div><small>${c.per}</small><ul>${c.l.map(x => `<li>${x}</li>`).join('')}</ul><a class="btn ${c.hl ? 'o' : 'n'}" style="width:100%;margin-top:18px" href="#/socio/solicitud" data-cuota="${c.n}">Elegir ${c.n.toLowerCase()}</a></div>`).join('')}</div>
    <p class="muted" style="text-align:center;font-size:13.5px;margin-top:16px">Cuotas de ejemplo para la propuesta. El club pondría las suyas.</p>
    <h2 class="h2 serif reveal" style="margin:70px 0 24px">Cómo hacerte socio</h2>
    <div class="steps">${[['Envía la solicitud', 'Rellena el formulario con tus datos y la cuota que te interesa.'], ['Te llamamos', 'La oficina del club te contacta, resuelve tus dudas y te enseña las instalaciones.'], ['Bienvenido al club', 'Cuando seas socio, activas la app del club y ya puedes reservar.']].map(([a, b], i) => `<div class="card stp reveal"><div class="n">${i + 1}</div><h4>${a}</h4><p class="muted" style="margin-top:4px">${b}</p></div>`).join('')}</div>
    <div class="card reveal" id="solicitud" style="padding:36px;margin-top:40px;display:grid;grid-template-columns:.8fr 1.2fr;gap:36px" >
      <div><div class="eyebrow or">Solicitud</div><h2 class="h2 serif" style="margin-top:10px">Cuéntanos<br>sobre ti</h2><p class="muted" style="margin-top:12px">Te responderemos en 2 o 3 días laborables. También puedes llamar al <b style="color:var(--navy)">${CLUB.tel1}</b>.</p><div style="border-radius:18px;overflow:hidden;height:200px;margin-top:22px"><img class="ph" src="img/piscina2.jpg" alt=""></div></div>
      ${st.solOk ? `<div class="ok" style="align-self:center">✓ Solicitud enviada. La oficina del club te llamará en 2 o 3 días laborables.</div>` : `<form data-form="solicitud" class="form">
        <div class="field full"><label>Cuota que te interesa</label><div class="chips">${CUOTAS.map(c => `<button type="button" class="chip ${st.cuota === c.n ? 'on' : ''}" data-cuota="${c.n}">${c.n}</button>`).join('')}</div></div>
        <div class="field"><label for="sn">Nombre</label><input id="sn" autocomplete="given-name"></div><div class="field"><label for="sa">Apellidos</label><input id="sa" autocomplete="family-name"></div>
        <div class="field"><label for="se">Email</label><input id="se" type="email" autocomplete="email" placeholder="nombre@email.com"></div><div class="field"><label for="st">Móvil</label><input id="st" inputmode="tel" placeholder="600 123 456"></div>
        <div class="field"><label for="sad">Adultos</label><select id="sad"><option>1</option><option selected>2</option></select></div><div class="field"><label for="shi">Hijos menores de 18</label><select id="shi"><option>0</option><option>1</option><option selected>2</option><option>3</option><option>4+</option></select></div>
        <div class="field full"><label for="sc">Comentarios (opcional)</label><textarea id="sc" rows="3" placeholder="¿Algo que quieras preguntarnos?"></textarea></div>
        <label class="full" style="display:flex;gap:8px;font-size:14px;color:var(--muted)"><input type="checkbox" id="spriv"> Acepto la política de privacidad del club</label>
        <div class="err full" id="serr"></div><button class="btn o full">Enviar solicitud</button></form>`}
    </div></div>`;

function contactoBloque() {
  return `<section style="padding-top:0"><div class="wrap"><div class="head reveal"><div><div class="eyebrow or">${t('contacto')}</div><h2 class="h2 serif" style="margin-top:10px">Ven a vernos</h2></div><a class="btn g sm" style="color:var(--navy)" href="#/contacto">Cómo llegar</a></div>
    <div class="cont"><div class="card ci reveal"><h4>${CLUB.nombre}</h4><p style="color:#3d4c60">${CLUB.dir} · ${CLUB.cp} ${CLUB.pueblo}, ${CLUB.prov}</p>
      <div class="row" style="margin-top:12px"><span>Teléfono</span><b><a href="tel:+34946770876">${CLUB.tel1}</a> · <a href="tel:+34946770877">${CLUB.tel2}</a></b></div><div class="row"><span>Restaurante</span><b><a href="tel:+34944399475">${CLUB.telRest}</a></b></div><div class="row"><span>Email</span><b><a href="mailto:${CLUB.email}">${CLUB.email}</a></b></div>
      <div class="row"><span>Oficina invierno</span><b>Ma–vi 10:00–13:30 · 15:30–18:30</b></div><div class="row"><span>Oficina verano</span><b>L–vi 10:00–13:30 · 15:30–18:30</b></div></div>
    <a class="card reveal" style="overflow:hidden;position:relative;min-height:280px;display:block" href="${CLUB.mapsLink}" target="_blank" rel="noopener"><img class="ph" src="img/espaciosocial_03_club.jpg" alt="Edificio del club" style="position:absolute;inset:0"><div style="position:absolute;left:16px;bottom:16px;background:#fff;border-radius:14px;padding:10px 14px;font-weight:700;color:var(--navy);display:flex;gap:8px;align-items:center;box-shadow:0 10px 30px rgba(0,0,0,.2)"><img src="img/logo.png" style="width:26px;height:26px;border-radius:50%" alt="">Abrir en Google Maps ↗</div></a></div></div></section>`;
}
P.contacto0 = () => pageHead('Contacto y localización', 'Ven a <em>vernos</em>', 'En Txurrua, frente a la ría de Plentzia, a unos 25 km de Bilbao.', 'Contacto') + `<div class="wrap" style="padding-bottom:60px">
  <div class="cont"><div class="card ci reveal"><h4>${CLUB.nombre}</h4>
    <div class="row" style="border:0"><span>Dirección</span><b>${CLUB.dir} · ${CLUB.cp} ${CLUB.pueblo}</b></div><div class="row"><span>Provincia</span><b>${CLUB.prov}</b></div><div class="row"><span>Teléfonos</span><b><a href="tel:+34946770876">${CLUB.tel1}</a> · <a href="tel:+34946770877">${CLUB.tel2}</a></b></div><div class="row"><span>Restaurante</span><b><a href="tel:+34944399475">${CLUB.telRest}</a></b></div><div class="row"><span>Email</span><b><a href="mailto:${CLUB.email}">${CLUB.email}</a></b></div>
    <h4 style="margin-top:24px">Horario de Administración</h4><div class="row" style="border:0"><span>Invierno</span><b>Martes a viernes 10:00–13:30 y 15:30–18:30 · sábados 10:00–13:30 y 15:30–18:00</b></div><div class="row"><span>Verano</span><b>Lunes a viernes 10:00–13:30 y 15:30–18:30 · sábados 10:00–13:00</b></div>
    <div style="display:flex;gap:10px;margin-top:20px;flex-wrap:wrap"><a class="btn n" href="tel:+34946770876">Llamar</a><a class="btn g" style="color:var(--navy)" href="mailto:${CLUB.email}">Escribir un email</a></div></div>
  <div class="card ci reveal"><h4>Cómo llegar</h4>
    <div class="row" style="border:0"><span>Por carretera</span><b>Plentzia está a unos 25 km de Bilbao</b></div>
    <div class="row"><span>Metro</span><b><a href="https://www.metrobilbao.eus/es/mapa-y-estado-de-la-red" target="_blank" rel="noopener">Metro Bilbao · estación de Plentzia ↗</a></b></div>
    <div class="row"><span>Autobús</span><b><a href="https://www.bizkaia.eus/es/web/bizkaibus" target="_blank" rel="noopener">Bizkaibus A3451 · Las Arenas/Areeta – Armintza ↗</a></b></div>
    <div class="row"><span>Taxi</span><b>Parada junto a la estación del metro</b></div>
    <a class="btn o" style="margin-top:20px" href="${CLUB.mapsLink}" target="_blank" rel="noopener">Abrir en Google Maps ↗</a></div></div>
  <iframe class="map reveal" style="margin-top:14px" src="${CLUB.mapa}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Mapa del Club Kai Eder"></iframe>
</div>`;

/* ---------- Contacto: tres propuestas (?co=a|b|c) ---------- */
const COV = (/co=([a-do])/.exec(location.search) || [, 'd'])[1];
const telH = t => 'tel:+34' + t.replace(/\s/g, '');
const COHOR = [['Invierno', 'Martes a viernes 10:00–13:30 y 15:30–18:30', 'Sábados 10:00–13:30 y 15:30–18:00'], ['Verano', 'Lunes a viernes 10:00–13:30 y 15:30–18:30', 'Sábados 10:00–13:00']];
const coMapa = cl => '<iframe class="' + cl + '" src="' + CLUB.mapa + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Mapa del Club Kai Eder"></iframe>';
const coHor = () => COHOR.map(([t, a, b]) => '<div><b>' + t + '</b><span>' + a + '</span><span>' + b + '</span></div>').join('');
const COIR = { metro: ['Metro', 'Baja en la estación de Plentzia', 'Final de la línea 1 de Metro Bilbao. Junto a la estación hay parada de taxi.', 'https://www.metrobilbao.eus/es/mapa-y-estado-de-la-red', 'Ver Metro Bilbao'], bus: ['Autobús', 'Bizkaibus A3451', 'Línea Las Arenas/Areeta – Armintza.', 'https://www.bizkaia.eus/es/web/bizkaibus', 'Ver Bizkaibus'], coche: ['Coche', 'A unos 25 km de Bilbao', 'El club está en Txurrua s/n, junto a la ría.', CLUB.mapsLink, 'Abrir la ruta'] };
const coIr = k => { const [, h, p, u, l] = COIR[k]; return '<h3>' + h + '</h3><p>' + p + '</p><a href="' + u + '" target="_blank" rel="noopener">' + l + ' ↗</a>'; };
function coA() {
  const filas = [['Oficina y socios', CLUB.tel1, telH(CLUB.tel1)], ['Segundo teléfono', CLUB.tel2, telH(CLUB.tel2)], ['Restaurante', CLUB.telRest, telH(CLUB.telRest)], ['Email', CLUB.email, 'mailto:' + CLUB.email]];
  return '<section class="cta"><div class="cta-l"><h1>Llámanos</h1><p>Sin formularios ni esperas. Elige y pulsa.</p>' + filas.map(([a, b, h]) => '<a class="cta-f" href="' + h + '"><small>' + a + '</small><b>' + b + '</b><i>→</i></a>').join('') + '</div><div class="cta-m">' + coMapa('cta-map') + '<div class="cta-d"><b>' + CLUB.dir + '</b><span>' + CLUB.cp + ' ' + CLUB.pueblo + ', ' + CLUB.prov + '</span><a href="' + CLUB.mapsLink + '" target="_blank" rel="noopener">Cómo llegar ↗</a></div></div></section>'
    + '<section class="cta-h"><div class="wrap"><h2>Cuándo estamos en la oficina</h2><div class="cta-g">' + coHor() + '</div></div></section>';
}
const coForm = () => (st.msgOk ? '<div class="ok">✓ Así se vería al enviar. En esta propuesta el mensaje todavía no llega al club.</div>' : '<form data-form="mensaje" class="form"><div class="field full"><label>¿Sobre qué?</label><div class="chips">' + ['Hacerme socio', 'Cursillos', 'Restaurante', 'Otra cosa'].map((t, i) => '<label class="cb-c"><input type="radio" name="tema" ' + (i ? '' : 'checked') + '><span>' + t + '</span></label>').join('') + '</div></div><div class="field"><label>Nombre</label><input id="mn" autocomplete="name"></div><div class="field"><label>Email o teléfono</label><input id="mc"></div><div class="field full"><label>Mensaje</label><textarea id="mm" rows="4"></textarea></div><div class="field full"><button class="btn o" type="submit">Enviar mensaje</button><div id="merr" class="err"></div></div></form>');
function coD() {
  return '<section class="cb cd-t"><img src="img/plentzia_ria.jpg" alt="La ría de Plentzia"><div><h1 class="serif">Contacto</h1><p>La oficina del club atiende a socios y a quienes quieran serlo.</p></div></section>'
    + '<section class="cd"><div class="wrap cd-g"><div class="cd-f"><h2 class="serif">Envíanos un mensaje</h2>' + coForm() + '</div>'
    + '<div class="cd-k">' + [['01_club.jpg', 'Oficina del club', 'Socios, cuotas y cursillos', [CLUB.tel1, CLUB.tel2].map(t => '<a href="' + telH(t) + '">' + t + '</a>').join('')], ['Comedor.jpg', 'Restaurante', 'Reservas y comidas de grupo', '<a href="' + telH(CLUB.telRest) + '">' + CLUB.telRest + '</a>'], ['Terraza-ria.jpg', 'Correo electrónico', 'Para todo lo demás', '<a href="mailto:' + CLUB.email + '">' + CLUB.email + '</a>']].map(([im, t, p, l]) => '<article><img src="img/' + im + '" alt="" loading="lazy"><div><h3 class="serif">' + t + '</h3><p>' + p + '</p><span>' + l + '</span></div></article>').join('') + '</div></div></section>'
    + '<section class="cd-u"><div class="wrap cd-g"><div class="cd-h"><h2 class="serif">Dónde estamos</h2><p>' + CLUB.dir + ' · ' + CLUB.cp + ' ' + CLUB.pueblo + ', ' + CLUB.prov + '</p><a href="' + CLUB.mapsLink + '" target="_blank" rel="noopener">Cómo llegar ↗</a><h3>Horario de oficina</h3>' + coHor() + '</div>' + coMapa('cd-map') + '</div></section>';
}
function coB() {
  return '<section class="cb"><img src="img/plentzia_ria.jpg" alt="La ría de Plentzia"><div><h1 class="serif">¿Hablamos?</h1><p>Escríbenos y la oficina del club te responde.</p></div></section>'
    + '<section class="cb-s"><div class="wrap cb-g"><div class="cb-f">' + coForm() + '</div>'
    + '<aside><h2 class="serif">O llama</h2><a href="' + telH(CLUB.tel1) + '"><small>Oficina</small><b class="serif">' + CLUB.tel1 + '</b></a><a href="' + telH(CLUB.telRest) + '"><small>Restaurante</small><b class="serif">' + CLUB.telRest + '</b></a><a href="mailto:' + CLUB.email + '"><small>Email</small><b class="serif">' + CLUB.email + '</b></a><div class="cb-h">' + coHor() + '</div></aside></div></section>'
    + '<section class="cb-m">' + coMapa('cb-map') + '</section>';
}
function coC() {
  const k = st.coir || 'metro';
  return '<section class="cc-t"><div class="wrap"><h1>Estamos aquí</h1><p>' + CLUB.dir + ' · ' + CLUB.cp + ' ' + CLUB.pueblo + '. Entre la playa y la ría.</p></div></section>'
    + '<section class="cc-f"><div class="wrap"><figure><img src="img/dron_1.png" alt="El club visto desde el aire"><span class="cc-pin"><i></i>Kai Eder</span></figure></div></section>'
    + '<section class="cc-i"><div class="wrap cc-g"><div><h2>Cómo venir</h2><div class="cc-tabs">' + Object.keys(COIR).map(x => '<button class="' + (x === k ? 'on' : '') + '" data-coir="' + x + '">' + COIR[x][0] + '</button>').join('') + '</div><div class="cc-p" id="ccp">' + coIr(k) + '</div></div>' + coMapa('cc-map') + '</div></section>'
    + '<section class="cc-l"><div class="wrap"><h2>Contacto</h2>' + [['Oficina', CLUB.tel1 + ' · ' + CLUB.tel2, telH(CLUB.tel1)], ['Restaurante', CLUB.telRest, telH(CLUB.telRest)], ['Email', CLUB.email, 'mailto:' + CLUB.email]].map(([a, b, h]) => '<a href="' + h + '"><span>' + a + '</span><b>' + b + '</b></a>').join('') + '<div class="cc-h">' + coHor() + '</div></div></section>';
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-coir]');
  if (!b) return;
  st.coir = b.dataset.coir;
  document.querySelectorAll('[data-coir]').forEach(x => x.classList.toggle('on', x === b));
  $('#ccp').innerHTML = coIr(st.coir);
});
P.contacto = () => COV === 'd' ? coD() : COV === 'b' ? coB() : COV === 'c' ? coC() : COV === 'o' ? P.contacto0() : coA();

/* ---------- vuelo 3D sobre Plentzia (ortofoto PNOA del IGN + relieve) ---------- */
let DRON = null, DRONT = 0;
const HERO = (/hero=([abc])/.exec(location.search) || [, 'b'])[1];
const CEST = (/carta=([1-4])/.exec(location.search) || [, '4'])[1];
const GLASS = (/vidrio=([0-3])/.exec(location.search) || [, '1'])[1];
const CUO = (/cuo=([abcd])/.exec(location.search) || [, 'd'])[1];
const AG = (/ag=([a-f])/.exec(location.search) || [, 'e'])[1];
const REST = (/rest=([abcd])/.exec(location.search) || [, 'd'])[1];
const INTRO = (/intro=([a-l])/.exec(location.search) || [, 'j'])[1];
const CLUBXY = [-2.9450, 43.40955];
const VUELO_A = [
  { t: 'Plentzia, desde el cielo', v: { center: CLUBXY, zoom: 14.8, pitch: 0, bearing: 0, padding: 'PL' } },
  { t: 'Bajando hacia el club', v: { center: CLUBXY, zoom: 16.7, pitch: 45, bearing: 25, padding: 'PL' }, d: 8000 },
  { t: 'Club Kai Eder', v: { center: CLUBXY, zoom: 17.6, pitch: 62, bearing: 70, padding: 'PL' }, d: 8000 },
  { t: 'Piscinas, tenis y pádel', v: { center: CLUBXY, zoom: 17.8, pitch: 60, bearing: 175, padding: 'PL' }, d: 16000 }
];
const vv = v => { const pl = innerWidth > 900 && HERO !== 'c' ? Math.round(innerWidth * .4) : 0; return { ...v, padding: v.padding ? { left: pl, right: 0, top: 0, bottom: 0 } : { left: 0, right: 0, top: 0, bottom: 0 } }; };
const VUELO_B = [
  { t: 'Plentzia, desde el cielo', v: { center: CLUBXY, zoom: 14.4, pitch: 0, bearing: 0, padding: 'PL' } },
  { t: 'Club Kai Eder', v: { center: CLUBXY, zoom: 17.9, pitch: 0, bearing: 0, padding: 'PL' }, d: 26000 }
];
function dron() {
  const VUELO = HERO === 'b' ? VUELO_B : VUELO_A;
  const el = $('#dron');
  const forzar = /dron/.test(location.search);
  if (!el) return;
  const fija = () => $('#vhero')?.classList.add('fija');
  if (!window.maplibregl || (!forzar && (matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('shot')))) return fija();
  setTimeout(() => { if (el.isConnected && !$('#vhero')?.classList.contains('live')) fija(); }, 7000);
  try {
    const map = DRON = new maplibregl.Map({ container: el, interactive: false, attributionControl: false, fadeDuration: 0, maxPitch: 85, ...VUELO[0].v,
      style: { version: 8,
        sources: {
          pnoa: { type: 'raster', tileSize: 256, maxzoom: 19, tiles: ['https://www.ign.es/wmts/pnoa-ma?service=WMTS&request=GetTile&version=1.0.0&Format=image/jpeg&layer=OI.OrthoimageCoverage&style=default&tilematrixset=GoogleMapsCompatible&TileMatrix={z}&TileRow={y}&TileCol={x}'] },
          dem: { type: 'raster-dem', encoding: 'terrarium', tileSize: 256, maxzoom: 14, tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'] } },
        layers: [{ id: 'bg', type: 'background', paint: { 'background-color': '#1f5574' } }, { id: 'pnoa', type: 'raster', source: 'pnoa', paint: { 'raster-saturation': .15, 'raster-contrast': .1 } }],
        terrain: { source: 'dem', exaggeration: 1.1 },
        sky: { 'sky-color': '#86acd6', 'horizon-color': '#e4ecf4', 'fog-color': '#d3dfec', 'sky-horizon-blend': .6, 'horizon-fog-blend': .7, 'fog-ground-blend': .3, 'atmosphere-blend': .8 } } });
    const pin = document.createElement('div'); pin.className = 'dpin'; pin.innerHTML = '<div class="dpi"><img src="img/logo.png" alt=""><span>Club Kai Eder</span></div>';
    new maplibregl.Marker({ element: pin, anchor: 'bottom' }).setLngLat([-2.9451, 43.4097]).addTo(map);
    const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    const paso = i => {
      if (DRON !== map) return;
      if (i >= VUELO.length) return;
      const c = $('#dcap'); if (c && c.textContent !== VUELO[i].t) { c.classList.remove('in'); void c.offsetWidth; c.textContent = VUELO[i].t; c.classList.add('in'); }
      document.querySelectorAll('#dbar i').forEach((b, j) => b.className = j < Math.min(i, 3) - 1 ? 'done' : j === Math.min(i, 3) - 1 ? 'on' : '');
      $('#vhero')?.classList.toggle('near', i >= 1);
      map.easeTo({ ...vv(VUELO[i].v), duration: VUELO[i].d, easing: x => -(Math.cos(Math.PI * x) - 1) / 2 });
      map.once('moveend', () => paso(i + 1));
    };
    const cam = /cam=([0-9])/.exec(location.search);
    map.on('load', () => { $('#vhero')?.classList.add('live'); if (cam) { map.jumpTo(vv(VUELO[+cam[1]].v)); $('#vhero').classList.toggle('near', +cam[1] >= 1); return; } DRONT = setTimeout(() => paso(1), 1500); });
  } catch (e) { DRON = null; fija(); }
}

/* =========================================================
   ESTADO, ROUTER Y EVENTOS
   ========================================================= */
const st = { ncat: 'Todas', nq: '', temp: esVerano(HOY) ? 'Verano' : 'Invierno', hdia: HOY.getDay(), ctemp: (HOY.getMonth() >= 5 && HOY.getMonth() <= 8) ? 'Verano 2026' : 'Invierno 2026–27', cedad: 'Todos', ctipo: 'Todos', etipo: 'Todos', cuota: 'Familiar', solOk: false, nmes: 0,
  res: { day: 0, hora: null, pax: 2, zona: 'Comedor', done: null } };
if (cerrado(HOY)) st.res.day = 1;
if (/ctemp=v/.test(location.search)) st.ctemp = 'Verano 2026';
if (/temp=v/.test(location.search)) st.temp = 'Verano';
{ const mi = Object.keys(CALENDARIO).indexOf(cap(MES[HOY.getMonth()])); st.ames = mi >= 0 ? mi : 1; st.hi = 0; }
let lastPage = '';
function render() {
  let [, page = 'inicio', sub] = (location.hash || '#/inicio').split('/');
  if (!P[page]) page = 'inicio';
  const keepY = page === lastPage ? scrollY : 0; var lastPageAntes = lastPage;
  document.title = (page === 'inicio' ? '' : t(page) + ' · ') + 'Club Kai Eder · Plentzia';
  document.documentElement.lang = LANG;
  if (DRON) { clearTimeout(DRONT); try { DRON.remove(); } catch (e) { } DRON = null; }
  document.body.dataset.page = page;
  root.innerHTML = nav(page) + `<main ${page === lastPage ? 'style="animation:none"' : ''}>${P[page](sub)}</main>` + (page === 'inicio' ? '' : footer());
  if (page !== lastPage) scrollTo(0, 0); else scrollTo(0, keepY);
  lastPage = page;
  reveals(); onScroll(); cars();
  if (page === 'inicio') dron();
  if (INSMAP) { try { INSMAP.remove(); } catch (e) { } INSMAP = null; }
  if (page === 'instalaciones' && INSG) insMapa();
  if (page === 'instalaciones' && sub) setTimeout(() => { const t = $('#sec-' + sub); if (t) scrollTo({ top: t.getBoundingClientRect().top + scrollY - 150, behavior: page === lastPageAntes ? 'smooth' : 'auto' }); }, 60);
}
function reveals() {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach((el, i) => { if (document.documentElement.classList.contains('shot') || el.getBoundingClientRect().top < innerHeight) { el.style.transitionDelay = (i % 6) * 50 + 'ms'; el.classList.add('in'); } else io.observe(el); });
}
/* carruseles: flechas + puntos */
function cars() {
  document.querySelectorAll('.car').forEach(c => {
    const id = c.id.replace('car-', ''), dots = $('#dots-' + id);
    const upd = () => {
      const max = c.scrollWidth - c.clientWidth - 2;
      document.querySelectorAll(`[data-car="${id}"]`).forEach(b => b.disabled = +b.dataset.dir < 0 ? c.scrollLeft <= 2 : c.scrollLeft >= max);
      if (dots) { const i = Math.round(c.scrollLeft / c.clientWidth); dots.querySelectorAll('button').forEach((b, j) => b.classList.toggle('on', i === j)); }
      const cnt = $('#cnt-' + id); if (cnt) { const n = c.children.length, i = Math.round(c.scrollLeft / c.clientWidth); cnt.textContent = (i + 1) + ' / ' + n; $('#prog-' + id).style.width = ((i + 1) / n * 100) + '%'; document.querySelectorAll(`.irow.has[data-goto="${id}"]`).forEach(r => r.classList.toggle('on', c.children[i] && r.querySelector('b').textContent === c.children[i].querySelector('figcaption').textContent)); }
    };
    c.addEventListener('scroll', upd, { passive: true }); upd();
  });
}
function onScroll() {
  document.body.classList.toggle('scrolled', scrollY > 20);
  document.body.classList.toggle('showfab', scrollY > 650);
  const nh = $('.nav') ? $('.nav').offsetHeight : 78;
  document.querySelectorAll('.stick').forEach(s => s.classList.toggle('stuck', s.getBoundingClientRect().top <= nh + 1));
  const secs = document.querySelectorAll('.ccs[data-ctp]');
  if (secs.length) { let k = 0; secs.forEach((x, i) => { if (x.getBoundingClientRect().top <= innerHeight * .45) k = i; }); document.querySelectorAll('.ccfi > img').forEach((x, i) => x.classList.toggle('on', i === k)); document.querySelectorAll('.ccfc span').forEach((x, i) => x.classList.toggle('on', i === k)); }
  const h = $('#heroimg'); if (h && scrollY < 800) h.style.transform = `translateY(${scrollY * .3}px) scale(1.08)`;
}
addEventListener('scroll', onScroll, { passive: true });
addEventListener('hashchange', () => { $('#mm')?.classList.remove('open'); render(); });
addEventListener('keydown', e => { const lb = $('#lb.open'); if (!lb) return; if (e.key === 'Escape') lb.classList.remove('open'); if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { LB.i = (LB.i + (e.key === 'ArrowRight' ? 1 : -1) + LB.list.length) % LB.list.length; lbDraw(); } });
document.addEventListener('mouseover', e => { const q = e.target.closest('[data-ins]'); if (q) { const i = +q.dataset.ins; document.querySelectorAll('.ib-i').forEach(x => x.classList.toggle('on', x === q)); document.querySelectorAll('.ib-f figure').forEach((x, j) => x.classList.toggle('on', j === i)); } });
document.addEventListener('mouseover', e => { const r = e.target.closest('[data-ix]'); if (!r) return; const f = $('.ii-f'); if (!f) return; f.querySelectorAll('img').forEach(im => im.classList.remove('on')); const im = +r.dataset.ixm ? f.querySelector('[data-ixi="' + CSS.escape(r.dataset.ix) + '"]') : f.querySelector('[data-ixs="' + r.dataset.ixk + '"]'); im?.classList.add('on'); document.querySelectorAll('.ii-r').forEach(x => x.classList.toggle('on', x === r)); });
document.addEventListener('click', e => { const t = e.target.closest('[data-jt]'); if (t) { document.querySelectorAll('[data-jt]').forEach(x => x.classList.toggle('on', x === t)); document.querySelectorAll('[data-jb]').forEach(x => x.classList.toggle('on', x.dataset.jb === t.dataset.jt)); } });
document.addEventListener('mouseover', e => { const l = e.target.closest('[data-jp]'); if (!l) return; const im = l.closest('.ij-b').querySelector('img'); const u = l.dataset.jp || l.dataset.jd; if (!im.src.endsWith(u)) { im.style.opacity = 0; setTimeout(() => { im.src = u; im.style.opacity = 1; }, 160); } l.parentNode.querySelectorAll('li').forEach(x => x.classList.toggle('on', x === l)); });
document.addEventListener('mouseover', e => { const n = e.target.closest('[data-nhi]'); if (!n || n.classList.contains('on')) return; const i = +n.dataset.nhi; document.querySelectorAll('[data-nhi]').forEach((x, j) => x.classList.toggle('on', j === i)); document.querySelectorAll('.nhs').forEach((x, j) => x.classList.toggle('on', j === i)); });
document.addEventListener('mouseover', e => { const d = e.target.closest('[data-dhora]'); if (!d || d.classList.contains('on')) return; const i = +d.dataset.dhora; document.querySelectorAll('[data-dhora]').forEach((x, j) => x.classList.toggle('on', j === i)); document.querySelectorAll('.band > img').forEach((x, j) => x.classList.toggle('on', j === i)); });
document.addEventListener('mouseover', e => { const b = e.target.closest('[data-bdi]'); if (!b || b.classList.contains('on')) return; const i = +b.dataset.bdi; document.querySelectorAll('[data-bdi]').forEach((x, j) => x.classList.toggle('on', j === i)); document.querySelectorAll('.band > img').forEach((x, j) => x.classList.toggle('on', j === i)); });
document.addEventListener('mouseover', e => { const a = e.target.closest('[data-ofi]'); if (!a || a.classList.contains('on')) return; const i = +a.dataset.ofi; document.querySelectorAll('[data-ofi]').forEach((x, j) => x.classList.toggle('on', j === i)); document.querySelectorAll('.ofi img').forEach((x, j) => x.classList.toggle('on', j === i)); });
document.addEventListener('focusin', e => { if (e.target.id === 'nq') $('#nsd')?.classList.add('open'); });
document.addEventListener('click', e => { if (!e.target.closest('.nsw')) $('#nsd')?.classList.remove('open'); });
document.addEventListener('input', e => { if (e.target.id === 'nq') { $('#nsd')?.classList.toggle('open', !e.target.value); st.nq = e.target.value; $('#nres').innerHTML = noticiasLista(); reveals(); cars(); } });

document.addEventListener('click', e => {
  /* carrusel y lightbox: sin re-render */
  const car = e.target.closest('[data-car]');
  if (car) { const c = $('#car-' + car.dataset.car); const step = c.classList.contains('strip') ? c.clientWidth * .8 : c.clientWidth; return c.scrollBy({ left: +car.dataset.dir * step, behavior: 'smooth' }); }
  const go = e.target.closest('[data-goto]');
  if (go) { const c = $('#car-' + go.dataset.goto); return c.scrollTo({ left: c.clientWidth * +go.dataset.i, behavior: 'smooth' }); }
  const lbb = e.target.closest('[data-lb]');
  if (lbb) { const list = lbb.dataset.lb === 'rv' ? RVF : lbb.dataset.lb === 'ins' ? insMas(ISEC.find(x => x.k === lbb.dataset.k)) : lbb.dataset.lb === 'rec' ? HISTORIA.fotos : GALERIA.map(s => [s, '']); return lbOpen(list, +lbb.dataset.i); }
  const lbx = e.target.closest('[data-lbx]');
  if (lbx) { if (lbx.dataset.lbx === 'close') return $('#lb').classList.remove('open'); LB.i = (LB.i + +lbx.dataset.lbx + LB.list.length) % LB.list.length; return lbDraw(); }
  if (e.target.id === 'lb') return e.target.classList.remove('open');
  const cd = e.target.closest('[data-cdia]');
  if (cd) { const [m, dd] = cd.dataset.cdia.split('-'); const rows = [...document.querySelectorAll(`.evl[data-dia^="${m}-"]`)]; const row = rows.find(r => +r.dataset.dia.split('-')[1] === +dd) || rows.find(r => +r.dataset.dia.split('-')[1] <= +dd && +r.dataset.hasta >= +dd);
    if (row) { row.scrollIntoView({ behavior: 'smooth', block: 'center' }); document.querySelectorAll('.evl.flash').forEach(x => x.classList.remove('flash')); row.classList.add('flash'); } return; }
  const mj = e.target.closest('[data-mes]');
  if (mj) { e.preventDefault(); const t = $('#mes-' + mj.dataset.mes); if (t) scrollTo({ top: t.getBoundingClientRect().top + scrollY - 170, behavior: 'smooth' }); return; }
  const am = e.target.closest('[data-ames],[data-amesi]');
  if (am) { e.preventDefault(); const n = Object.keys(CALENDARIO).length; st.ames = am.dataset.amesi != null ? +am.dataset.amesi : Math.max(0, Math.min(n - 1, st.ames + +am.dataset.ames)); return render(); }
  const ad = e.target.closest('[data-adia]');
  if (ad) { const tg = $('#ae-' + ad.dataset.adia), L = $('#alist'); if (tg) { if (L.scrollHeight > L.clientHeight + 4) L.scrollTo({ top: tg.offsetTop - 6, behavior: 'smooth' }); else tg.scrollIntoView({ behavior: 'smooth', block: 'center' }); document.querySelectorAll('.ae.flash').forEach(x => x.classList.remove('flash')); tg.classList.add('flash'); } return; }
  const hi = e.target.closest('[data-hi]');
  if (hi) { const n = HISTORIA.hitos.length; st.hi = Math.max(0, Math.min(n - 1, +hi.dataset.hi)); return render(); }
  const an = e.target.closest('[data-ctan]');
  if (an) { e.preventDefault(); const t = $('#ct-' + an.dataset.ctan); if (t) scrollTo({ top: t.getBoundingClientRect().top + scrollY - 150, behavior: 'smooth' }); return; }
  const nm = e.target.closest('[data-nmes]');
  if (nm) { st.nmes = +nm.dataset.nmes; $('#nres').innerHTML = noticiasLista(); reveals(); return; }
  const cs = e.target.closest('[data-cvsel]');
  if (cs) { st.cvsel = +cs.dataset.cvsel; document.querySelectorAll('[data-cvsel]').forEach(x => x.classList.toggle('on', +x.dataset.cvsel === st.cvsel)); $('#cvdet').innerHTML = cvDet(CVL[st.cvsel]); return; }
  const ig = e.target.closest('[data-igp]');
  if (ig) { insIr(+ig.dataset.igp); return; }
  const hg = e.target.closest('[data-hgr]');
  if (hg) { const i = +hg.dataset.hgr; document.querySelectorAll('[data-hgr]').forEach((x, j) => x.classList.toggle('on', j === i)); document.querySelectorAll('[data-hpan]').forEach((x, j) => x.classList.toggle('on', j === i)); document.querySelectorAll('.htf img').forEach((x, j) => x.classList.toggle('on', j === i)); return; }
  if (e.target.closest('[data-gab]')) { gPaso(1); $('#apum')?.classList.add('open'); return; }
  const sc = e.target.closest('[data-soc]');
  if (sc) { st.cuota = sc.dataset.soc; document.querySelectorAll('.chip[data-cuota]').forEach(b => b.classList.toggle('on', b.dataset.cuota === st.cuota)); gPaso(2); $('#apum')?.classList.add('open'); return; }
  const sct = e.target.closest('[data-sct]');
  if (sct) { st.cuota = CUOTAS[+sct.dataset.sct].n; document.querySelectorAll('[data-sct]').forEach(b => b.classList.toggle('on', b === sct)); document.querySelectorAll('[data-scp]').forEach(b => b.classList.toggle('on', b.dataset.scp === sct.dataset.sct)); return; }
  const ap = e.target.closest('[data-apu]');
  if (ap) { $('#apum')?.classList.toggle('open'); return; }
  const cm = e.target.closest('[data-cmo]');
  if (cm) { const el = cm.closest('.cmoi') || cm; el.classList.toggle('open'); return; }
  const rt = e.target.closest('[data-rtab]');
  if (rt) { const i = +rt.dataset.rtab; document.querySelectorAll('[data-rtab]').forEach((x, j) => x.classList.toggle('on', j === i)); document.querySelectorAll('[data-rpan]').forEach((x, j) => x.classList.toggle('on', j === i)); return; }
  const pf = e.target.closest('[data-perfil]');
  if (pf) { const i = +pf.dataset.perfil; document.querySelectorAll('[data-perfil]').forEach((x, j) => x.classList.toggle('on', j === i)); document.querySelectorAll('[data-pans]').forEach((x, j) => x.classList.toggle('on', j === i)); document.querySelectorAll('.band > img').forEach((x, j) => x.classList.toggle('on', j === i)); return; }
  const vd = e.target.closest('[data-vdia]');
  if (vd) { document.querySelectorAll('[data-vdia]').forEach(x => x.classList.toggle('on', x === vd)); return; }
  const qh = e.target.closest('[data-qhora]');
  if (qh) { st.res.hora = qh.dataset.qhora; st.res.done = null; return; }
  const ct = e.target.closest('a[data-ctipo]');
  if (ct) { st.ctipo = ct.dataset.ctipo; st.cedad = 'Todos'; return; }

  const el = e.target.closest('[data-scroll2],[data-scroll],[data-act],[data-lang],[data-ncat],[data-temp],[data-hdia],[data-ctemp],[data-cedad],[data-ctipo],[data-etipo],[data-rday],[data-rhora],[data-rpax],[data-rzona],[data-cuota]');
  if (!el) return;
  const d = el.dataset;
  if (d.scroll2) { e.preventDefault(); location.hash = '#/socio'; return setTimeout(() => $('#' + d.scroll2)?.scrollIntoView({ behavior: 'smooth' }), 120); }
  if (d.scroll) { e.preventDefault(); return $('#' + d.scroll)?.scrollIntoView({ behavior: 'smooth' }); }
  if (d.act === 'menu') return $('#mm').classList.add('open');
  if (d.act === 'close') return $('#mm').classList.remove('open');
  if (d.act === 'resNueva') { st.res = { day: 0, hora: null, pax: 2, zona: 'Comedor', done: null }; return render(); }
  if (d.lang) { LANG = d.lang; localStorage.setItem(LANG_KEY, LANG); return render(); }
  if (d.ncat) st.ncat = d.ncat;
  if (d.temp) st.temp = d.temp;
  if (d.hdia) st.hdia = +d.hdia;
  if (d.ctemp) st.ctemp = d.ctemp;
  if (d.cedad) st.cedad = d.cedad;
  if (d.ctipo) st.ctipo = d.ctipo;
  if (d.etipo) st.etipo = d.etipo;
  if (d.rday) { st.res.day = +d.rday; st.res.hora = null; }
  if (d.rhora) st.res.hora = d.rhora;
  if (d.rpax) st.res.pax = +d.rpax;
  if (d.rzona) st.res.zona = d.rzona;
  if (d.cuota) { st.cuota = d.cuota; if (el.tagName === 'A') { e.preventDefault(); location.hash = '#/socio'; setTimeout(() => $('#solicitud')?.scrollIntoView({ behavior: 'smooth' }), 60); } }
  e.preventDefault(); render();
});
document.addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target.dataset.form;
  if (f === 'visita') { const n = $('#vn').value.trim(), t = $('#vt').value.replace(/\s/g, ''), ok = $('#vok'); if (n.split(/\s+/).length < 2) return ok.textContent = 'Escribe tu nombre y apellido'; if (!/^[67]\d{8}$/.test(t)) return ok.textContent = 'Escribe un móvil de 9 cifras'; const d = $('[data-vdia].on'); ok.textContent = '✓ Visita solicitada para el ' + d.querySelector('small').textContent.toLowerCase() + ' ' + d.querySelector('b').textContent + '. La oficina del club te llamará para confirmar la hora.'; return; }
  if (f === 'reserva') {
    const n = $('#rn').value.trim(), tel = $('#rt').value.replace(/\s/g, ''), err = $('#rerr');
    if (!st.res.hora) return err.textContent = 'Elige una hora';
    if (n.split(/\s+/).length < 2) return err.textContent = 'Escribe tu nombre y apellido';
    if (!/^[67]\d{8}$/.test(tel)) return err.textContent = 'Escribe un móvil de 9 cifras';
    const d = addD(HOY, st.res.day);
    st.res.done = `${cap(DIA[d.getDay()])} ${d.getDate()} de ${MES[d.getMonth()]} a las ${st.res.hora} · ${st.res.pax} personas · ${st.res.zona}. Te hemos enviado un SMS de confirmación al ··· ${tel.slice(-3)}.`;
    render(); scrollTo(0, 0);
  }
  if (f === 'mensaje') {
    const err = $('#merr');
    if (!$('#mn').value.trim()) return err.textContent = 'Escribe tu nombre';
    if (!/^\S+@\S+\.\S+$|^[6789][\d ]{8,}$/.test($('#mc').value.trim())) return err.textContent = 'Escribe un email o un teléfono válido';
    if (!$('#mm').value.trim()) return err.textContent = 'Escribe tu mensaje';
    st.msgOk = true; render();
  }
  if (f === 'solicitud') {
    const err = $('#serr');
    if (!$('#sn').value.trim() || !$('#sa').value.trim()) return err.textContent = 'Escribe tu nombre y apellidos';
    if (!/^\S+@\S+\.\S+$/.test($('#se').value.trim())) return err.textContent = 'Escribe un email válido';
    if (!/^[67]\d{8}$/.test($('#st').value.replace(/\s/g, ''))) return err.textContent = 'Escribe un móvil de 9 cifras';
    if (!$('#spriv').checked) return err.textContent = 'Acepta la política de privacidad para continuar';
    st.solOk = true; render(); if ($('#apum')) $('#apum').classList.add('open'); else $('#solicitud')?.scrollIntoView();
  }
});
/* para capturas: ?y=600 baja la página */
const yP = /[?&]y=(\d+)/.exec(location.search); if (yP) setTimeout(() => { scrollTo(0, +yP[1]); onScroll(); }, 500);
render();
