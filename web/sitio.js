/* =========================================================
   Web pública del Club Kai Eder (prototipo)
   Para consultar: sin inicio de sesión.
   ========================================================= */
const $ = (s, r = document) => r.querySelector(s);
const root = $('#root');
const LANG_KEY = 'kaieder_web_lang';
let LANG = localStorage.getItem(LANG_KEY) || 'es';
if (/[?&]shot\b/.test(location.search)) document.documentElement.classList.add('shot');

/* ---------- utilidades ---------- */
const MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const DIA = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const DIAc = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const fecha = iso => { const [y, m, d] = iso.split('-').map(Number); return d + ' ' + MES[m - 1].slice(0, 3) + ' ' + y; };
const slug = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const tag = s => `<span class="tag t-${slug(s)}">${s}</span>`;
const HOY = new Date(); HOY.setHours(0, 0, 0, 0);
const addD = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
/* días especiales anunciados en Noticias */
const ABRE = ['2026-12-07'], CIERRA = ['2026-12-14', '2026-12-15'];
const isoD = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const cerrado = d => CIERRA.includes(isoD(d)) || (!esVerano(d) && d.getDay() === 1 && !ABRE.includes(isoD(d)));
const esVerano = d => { const m = d.getMonth() + 1, dd = d.getDate(); return (m === 6 && dd >= 20) || m === 7 || m === 8 || (m === 9 && dd <= 15); };
const hash = s => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
let toastT; const toast = m => { let el = $('.toast'); if (!el) { el = document.createElement('div'); el.className = 'toast'; document.body.appendChild(el); } el.textContent = m; el.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 2800); };
const ICO = {
  gym: '<path d="M6 7v10M18 7v10M3 9v6M21 9v6M6 12h12"/>', dance: '<circle cx="12" cy="4.5" r="2"/><path d="M12 7v6l-4 7M12 13l4 7M7 10l5-2 5 2"/>',
  sauna: '<path d="M8 4c-1 2 1 3 0 5M12 4c-1 2 1 3 0 5M16 4c-1 2 1 3 0 5M4 13h16v7H4z"/>', locker: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M12 3v18M9 8h1M14 8h1"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M8 7h7"/>', pingpong: '<circle cx="9" cy="10" r="6"/><path d="M13.5 14.5 20 21M19 6a2 2 0 1 0 0 .01"/>',
  music: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>', teen: '<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M11 18h2"/>',
  wifi: '<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>', plus: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/>'
};
const svg = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICO[n]}</svg>`;

/* ---------- textos ES / EU (menú y pie) ---------- */
const T = {
  inicio: ['Inicio', 'Hasiera'], noticias: ['Noticias', 'Albisteak'], club: ['El Club', 'Kluba'], instalaciones: ['Instalaciones', 'Instalazioak'], cursillos: ['Cursillos', 'Ikastaroak'],
  calendario: ['Calendario', 'Egutegia'], restaurante: ['Restaurante', 'Jatetxea'], socio: ['Hazte socio', 'Egin bazkide'], contacto: ['Contacto', 'Harremana']
};
const t = k => T[k][LANG === 'eu' ? 1 : 0];
const PAGES = ['inicio', 'noticias', 'club', 'instalaciones', 'cursillos', 'calendario', 'restaurante', 'socio', 'contacto'];

function nav(active) {
  return `<header class="nav"><div class="wrap in">
    <a class="brand" href="#/inicio"><img src="img/logo.png" alt="Club Kai Eder"><div><b>Kai Eder</b><small>PLENTZIA · 1963</small></div></a>
    <nav class="menu">${PAGES.slice(1).map(p => `<a href="#/${p}" class="${p === active ? 'on' : ''}">${t(p)}</a>`).join('')}</nav>
    <div class="lang"><button data-lang="es" class="${LANG === 'es' ? 'on' : ''}">ES</button><button data-lang="eu" class="${LANG === 'eu' ? 'on' : ''}">EU</button></div>
    <button class="burger" data-act="menu" aria-label="Menú"><svg width="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
  </div></header>
  <div class="mmenu" id="mm"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px"><div class="brand" style="color:#fff"><img src="img/logo.png" alt=""><div><b>Kai Eder</b></div></div><button data-act="close" style="width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.14);font-size:24px">×</button></div>
  ${PAGES.map(p => `<a href="#/${p}">${t(p)}</a>`).join('')}
  <div style="margin-top:22px;display:flex;justify-content:space-between;align-items:center"><a href="tel:+34946770876" style="font-family:Inter;font-size:16px;border:0">${CLUB.tel1}</a><div class="lang" style="background:transparent;border-color:rgba(255,255,255,.4)"><button data-lang="es" style="${LANG === 'es' ? 'background:#fff;color:var(--navy)' : 'color:#fff'}">ES</button><button data-lang="eu" style="${LANG === 'eu' ? 'background:#fff;color:var(--navy)' : 'color:#fff'}">EU</button></div></div></div>`;
}
function footer() {
  return `<footer class="foot"><div class="wrap"><div class="fgrid">
    <div><div class="brand" style="color:#fff"><img src="img/logo.png" alt=""><div><b>Kai Eder</b><small style="color:#A9C0DD">PLENTZIA · 1963</small></div></div><p style="margin-top:18px">${CLUB.dir}, ${CLUB.cp} ${CLUB.pueblo}, ${CLUB.prov}<br><a href="tel:+34946770876">${CLUB.tel1}</a> · <a href="tel:+34946770877">${CLUB.tel2}</a><br><a href="mailto:${CLUB.email}">${CLUB.email}</a></p></div>
    <div><h6>${t('club')}</h6><p><a href="#/club">Historia</a></p><p><a href="#/instalaciones">${t('instalaciones')}</a></p><p><a href="#/instalaciones/horarios">Horarios</a></p><p><a href="#/noticias">${t('noticias')}</a></p></div>
    <div><h6>Actividades</h6><p><a href="#/cursillos">${t('cursillos')}</a></p><p><a href="#/calendario">${t('calendario')}</a></p><p><a href="#/restaurante">${t('restaurante')}</a></p><p><a href="#/socio">${t('socio')}</a></p></div>
    <div><h6>¿Eres socio?</h6><p>Usa la app del club para reservar pistas, apuntarte a torneos y llevar tu carnet en el móvil.</p></div>
  </div><div style="border-top:1px solid rgba(255,255,255,.12);margin-top:40px;padding-top:20px;display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap;font-size:13.5px"><span>© 2026 Club Kai Eder · prototipo de propuesta</span><span>Castellano · Euskara</span></div></div></footer>`;
}
const pageHead = (eyebrow, title, sub, crumb) => `<div class="wrap phead"><div class="crumbs"><a href="#/inicio">Inicio</a> / ${crumb}</div><div class="eyebrow or">${eyebrow}</div><h1 class="h1 serif" style="margin-top:10px">${title}</h1>${sub ? `<p class="sub">${sub}</p>` : ''}</div>`;

/* ---------- piezas reutilizables ---------- */
function newsCard(n, big) {
  return `<a class="card nw ${big ? 'big' : ''} reveal" href="#/noticias/${n.id}">${n.img && !big ? `<div class="im"><img class="ph" src="${n.img}" alt=""></div>` : ''}
    <div class="dt">${tag(n.cat)}${fecha(n.fecha)}${n.fija ? ' · destacada' : ''}</div><h3>${n.t}</h3><p>${n.d}</p>${big ? '<span style="margin-top:auto;font-weight:700;color:#FFB59A">Leer más →</span>' : ''}</a>`;
}
function instTile(x) {
  return x.img ? `<div class="it ${x.big ? 'big' : ''} reveal"><img class="ph" src="${x.img}" alt="${x.n}"><div class="c"><b>${x.n}</b><span>${x.s}</span></div></div>`
    : `<div class="it ico reveal"><span class="ii">${svg(x.ic)}</span><b>${x.n}</b><span>${x.s}</span></div>`;
}
function curCard(c) {
  return `<div class="card cu reveal">${tag(c.tipo)}<h4>${c.n}</h4><div class="h">${c.h}</div>${c.det ? `<ul>${c.det.map(d => `<li>${d}</li>`).join('')}</ul>` : ''}<div class="sp"></div>
    <div class="p"><b>${c.p}</b><small>${c.pu}${c.p2 ? '<br>' + c.p2 : ''}</small></div></div>`;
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
  const v = esVerano(HOY), d = HOY.getDay(), lunesCerrado = cerrado(HOY);
  const fin = v ? (d === 5 || d === 6 ? '02:00' : '01:00') : (d === 5 ? '24:00' : d === 6 ? '02:00' : '22:00');
  const rest = d === 0 || d === 6 ? '14:00 – 16:00' : '13:30 – 16:00';
  return `<div class="wrap"><div class="card today">
    <div><small>HOY · ${DIA[d].toUpperCase()} ${HOY.getDate()} ${MES[HOY.getMonth()].slice(0, 3).toUpperCase()}</small><b>${lunesCerrado ? '<span class="dot off"></span>Cerrado hoy' : `<span class="dot"></span>Abierto de 10:00 a ${fin}`}</b></div>
    <div><small>RESTAURANTE</small><b>${lunesCerrado ? 'Cerrado' : rest}</b></div>
    <div><small>PISTAS Y FRONTONES</small><b>${lunesCerrado ? 'Cerrado' : v ? '9:00 – cierre' : '9:00 – 21:00'}</b></div>
    <div><small>PISCINAS</small><b>${v ? '<span class="dot"></span>10:00 – 21:00' : '<span class="dot off"></span>Desde junio'}</b></div>
    <div style="padding:10px 14px"><a class="btn n sm" href="#/instalaciones/horarios">Todos los horarios</a></div></div></div>`;
}

/* =========================================================
   PÁGINAS
   ========================================================= */
const P = {};

P.inicio = () => {
  const ns = NOTICIAS.slice(0, 3);
  const cv = CURSILLOS['Verano 2026'];
  return `<div class="hero"><img class="ph" id="heroimg" src="img/Terraza-ria.jpg" alt="Terraza del club sobre la ría de Plentzia" style="object-position:50% 60%"><div class="wrap t">
    <div class="eyebrow">Club Kai Eder · Plentzia, Bizkaia</div><h1>Tu club, frente<br>a <em>la ría</em>.</h1>
    <p>Deporte, familia y buena mesa desde 1963. Consulta horarios, cursillos y el calendario del club, o reserva mesa en el restaurante.</p>
    <div style="display:flex;gap:12px;margin-top:26px;flex-wrap:wrap"><a class="btn o" href="#/restaurante/reservar">Reservar mesa</a><a class="btn g" style="color:#fff" href="#/socio">Hazte socio</a></div></div></div>
  ${hoy()}
  <section><div class="wrap">
    <div class="head reveal"><div><div class="eyebrow or">Noticias del club</div><h2 class="h2 serif" style="margin-top:10px">Lo último en el <em>Kai Eder</em></h2></div><a class="btn g sm" style="color:var(--navy)" href="#/noticias">Ver todas las noticias</a></div>
    <div class="news">${newsCard(ns[0], 1)}${newsCard(ns[1])}${newsCard(ns[2])}</div></div></section>
  <section style="padding-top:0"><div class="wrap">
    <div class="head reveal"><div><div class="eyebrow or">Instalaciones</div><h2 class="h2 serif" style="margin-top:10px">Todo un club<br><em>frente al mar</em></h2></div><p class="sub">Frontones, tenis, pádel, dos piscinas, gimnasio, tatami, sauna, Kutxi, biblioteca, txokos y mucho más.</p></div>
    <div class="bento">
      <a class="tile reveal" href="#/instalaciones" style="grid-column:span 6;grid-row:span 2"><img class="ph" src="img/historiaclub_11_club_aire.jpg" alt=""><span class="tg">Vista aérea del club</span><div class="c"><h4>Dos piscinas al aire libre</h4><p>Piscina de adultos e infantil · de junio a septiembre</p></div></a>
      <a class="tile reveal" href="#/instalaciones" style="grid-column:span 3"><img class="ph" src="img/deportes_frontenis_frontenis2.jpg" alt=""><div class="c"><h4>Frontones</h4><p>Cubierto y descubierto</p></div></a>
      <a class="tile reveal" href="#/instalaciones" style="grid-column:span 3"><img class="ph" src="img/deportes_tenis_tenis3.jpg" alt=""><div class="c"><h4>Tenis</h4><p>Dos pistas</p></div></a>
      <a class="tile reveal" href="#/instalaciones" style="grid-column:span 3"><img class="ph" src="img/07-padel-27042023.jpg" alt=""><div class="c"><h4>Pádel</h4><p>Pista con cristal</p></div></a>
      <a class="tile reveal" href="#/instalaciones/espacio-social" style="grid-column:span 3"><img class="ph" src="img/Terraza-toldo.jpg" alt=""><div class="c"><h4>Espacio social</h4><p>Terrazas, txokos y Kutxi</p></div></a>
    </div>
    <div style="text-align:center;margin-top:22px"><a class="btn n" href="#/instalaciones">Ver instalaciones y horarios</a></div></div></section>
  <section style="background:var(--bg2)"><div class="wrap">
    <div class="head reveal"><div><div class="eyebrow or">Cursillos · verano 2026</div><h2 class="h2 serif" style="margin-top:10px">Aprende y disfruta,<br><em>a cualquier edad</em></h2></div><a class="btn n sm" href="#/cursillos">Ver los ${cv.length + CURSILLOS['Invierno 2026–27'].length} cursillos</a></div>
    <div class="cur">${[cv[0], cv[4], cv[6]].map(curCard).join('')}</div></div></section>
  <section><div class="wrap">
    <div class="head reveal"><div><div class="eyebrow or">Calendario 2026</div><h2 class="h2 serif" style="margin-top:10px">El verano<br>en el <em>Kai Eder</em></h2></div><p class="sub">Deportivo, cultural y recreativo: conciertos, concursos de cocina, campeonatos y fiestas para toda la familia.</p></div>
    <div class="cal">${Object.entries(CALENDARIO).map(([m, evs], i) => `<div class="card mo reveal" ${i === 3 ? 'style="background:var(--navy);color:#fff"' : ''}><h4 ${i === 3 ? 'style="color:#fff"' : ''}>${m}</h4>${evs.slice(0, 4).map(([d, n]) => `<div class="ev" ${i === 3 ? 'style="border-color:rgba(255,255,255,.15)"' : ''}><b class="d" ${i === 3 ? 'style="color:#FFB59A"' : ''}>${d}</b><span>${n}</span></div>`).join('')}${i === 3 ? '<a class="btn w sm" style="margin-top:18px" href="#/calendario">Ver calendario completo</a>' : ''}</div>`).join('')}</div></div></section>
  <section style="padding-top:0"><div class="wrap">
    <div class="head reveal"><div><div class="eyebrow or">Restaurante · abierto a todo el público</div><h2 class="h2 serif" style="margin-top:10px">Comer con vistas<br><em>a la ría de Plentzia</em></h2></div><div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn g sm" style="color:var(--navy)" href="#/restaurante/carta">Ver la carta</a><a class="btn o sm" href="#/restaurante/reservar">Reservar mesa</a></div></div>
    <div class="rest"><div class="reveal">${poster(MENUS[HOY.getDay()])}</div>
      <div class="reveal" style="display:grid;gap:14px"><div style="border-radius:var(--r);overflow:hidden;height:260px"><img class="ph" src="img/Terraza-ria-1.jpg" alt=""></div>
      <div class="card" style="padding:26px"><h3 class="serif" style="font-size:28px;color:var(--navy)">No hace falta ser socio</h3><p class="muted" style="margin:6px 0 14px">Menú del día, carta y cenas con reserva previa. Comedor y salita privada para grupos.</p>
      <div class="row" style="border:0"><span>Comidas</span><b>Ma–vi 13:30–16:00 · fin de semana 14:00–16:00</b></div><div class="row"><span>Cenas</span><b>21:00 – 23:00 · con reserva</b></div></div></div></div></div></section>
  <section style="padding-top:0"><div class="wrap"><div class="join reveal">
    <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:20px;flex-wrap:wrap;position:relative;z-index:1;margin-bottom:30px"><div><div class="eyebrow" style="color:#FFB59A">Hazte socio</div><h2 class="h2 serif" style="color:#fff;margin-top:10px">Forma parte del Kai Eder</h2></div><a class="btn o" href="#/socio">Ver cuotas y solicitar</a></div>
    <div class="plans">${CUOTAS.map(c => `<div class="pl ${c.hl ? 'hl' : ''}"><h5>${c.n}${c.hl ? ' · la más elegida' : ''}</h5><div class="a">${c.a}</div><small>${c.per}</small><ul>${c.l.slice(0, 3).map(x => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div></div></div></section>
  <section style="padding-top:0"><div class="wrap">
    <div class="head reveal"><div><div class="eyebrow or">Desde 1963</div><h2 class="h2 serif" style="margin-top:10px">Nuestra historia</h2></div><a class="btn g sm" style="color:var(--navy)" href="#/club">Historia, juntas y presidentes</a></div>
    <div class="hist"><div class="hp reveal"><img class="ph" src="img/historiaclub_02_txurrua.jpg" alt=""><span>1963</span></div><div class="hp reveal"><img class="ph" src="img/historiaclub_07_travesa_nado.jpg" alt=""><span>Travesía a nado</span></div><div class="hp reveal"><img class="ph" src="img/historiaclub_50-ANIVERSARIO-CLUB.jpg" alt=""><span>50 aniversario</span></div>
    <a class="card reveal" href="#/club" style="padding:30px;display:flex;flex-direction:column;justify-content:center"><p style="font-size:16px;color:#3d4c60">En 1961, <b>275 personas</b> se unieron para crear una entidad donde convivir a través del deporte. Así nació el <b>Club Kai Eder</b>, inaugurado en <b>agosto de 1963</b> frente a la ría de Plentzia.</p><span style="font-weight:700;color:var(--orange);margin-top:16px">Leer la historia completa →</span></a></div></div></section>
  ${contactoBloque()}`;
};

P.noticias = (id) => {
  if (id && id !== 'todas') {
    const n = NOTICIAS.find(x => x.id === id);
    if (n) return `<div class="wrap phead" style="max-width:860px"><div class="crumbs"><a href="#/inicio">Inicio</a> / <a href="#/noticias">Noticias</a></div><div class="dt" style="display:flex;gap:10px;align-items:center;color:var(--muted);font-weight:600">${tag(n.cat)}${fecha(n.fecha)}</div>
      <h1 class="h1 serif" style="margin:14px 0 18px">${n.t}</h1>${n.img ? `<div style="border-radius:var(--r);overflow:hidden;height:380px;margin-bottom:24px"><img class="ph" src="${n.img}" alt=""></div>` : ''}
      <p style="font-size:19px;line-height:1.7;color:#2a3a52">${n.d}</p><a class="btn g sm" style="color:var(--navy);margin-top:30px" href="#/noticias">← Todas las noticias</a></div>`;
  }
  const cats = ['Todas', ...new Set(NOTICIAS.map(n => n.cat))];
  const list = NOTICIAS.filter(n => st.ncat === 'Todas' || n.cat === st.ncat);
  return pageHead('Noticias del club', 'Noticias', 'Avisos, horarios especiales y novedades del Club Kai Eder.', 'Noticias') +
    `<div class="stick"><div class="wrap chips">${cats.map(c => `<button class="chip ${st.ncat === c ? 'on' : ''}" data-ncat="${c}">${c}</button>`).join('')}</div></div>
    <div class="wrap" style="padding-top:14px;padding-bottom:60px"><div class="nlist">${list.map((n, i) => newsCard(n, n.fija && st.ncat === 'Todas' && i === 0)).join('')}</div></div>`;
};

P.club = () => pageHead('Desde 1963', 'Nuestra <em>historia</em>', '', 'El Club') + `
  <div class="wrap" style="padding-bottom:60px">
    <div style="display:grid;grid-template-columns:1.1fr 1fr;gap:30px;align-items:center" class="clubtop">
      <div class="reveal" style="border-radius:var(--r);overflow:hidden;height:420px"><img class="ph" src="img/historiaclub_02_txurrua.jpg" alt="El club en 1963" style="filter:grayscale(.5) sepia(.2)"></div>
      <div class="reveal"><p style="font-size:19px;line-height:1.75;color:#2a3a52">${HISTORIA.resumen}</p>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:24px">${[['1961', 'Se constituye la sociedad'], ['275', 'socios fundadores'], ['1963', 'Inauguración en agosto']].map(([a, b]) => `<div class="card" style="padding:16px"><b class="serif" style="font-size:34px;color:var(--navy);display:block;line-height:1">${a}</b><span class="muted" style="font-size:13.5px">${b}</span></div>`).join('')}</div></div>
    </div>
    <div class="head reveal" style="margin-top:70px"><div><div class="eyebrow or">Recuerdos</div><h2 class="h2 serif" style="margin-top:10px">Nuestra historia en imágenes</h2></div></div>
    <div class="gal">${HISTORIA.fotos.map(([s, c]) => `<figure class="reveal"><img class="ph" src="${s}" alt="${c}"><figcaption>${c}</figcaption></figure>`).join('')}</div>
    <div class="head reveal" style="margin-top:70px"><div><div class="eyebrow or">Para saber más</div><h2 class="h2 serif" style="margin-top:10px">Juntas y presidentes</h2></div></div>
    <div class="card reveal" style="overflow:hidden">
      <details class="acc" open><summary>Presidentes del club</summary><div class="bd">${HISTORIA.presidentes.map(([a, b]) => `<div class="pres"><span>${a}</span><b>${b}</b></div>`).join('')}</div></details>
      <details class="acc"><summary>Primera junta directiva</summary><div class="bd">${HISTORIA.junta.map(x => `<div>${x}</div>`).join('')}</div></details>
      <details class="acc"><summary>Primer consejo de administración (21/12/1962)</summary><div class="bd">${HISTORIA.consejo.map(x => `<div>${x}</div>`).join('')}</div></details>
    </div>
  </div>`;

P.instalaciones = sub => {
  const tabs = [['deporte', 'Deporte'], ['espacio-social', 'Espacio social'], ['familias', 'Familias'], ['horarios', 'Horarios']];
  const cur = tabs.find(x => x[0] === sub) ? sub : 'deporte';
  const name = tabs.find(x => x[0] === cur)[1];
  let body;
  if (cur === 'horarios') {
    const v = st.temp;
    body = `<div style="margin-bottom:14px"><div class="seg">${['Invierno', 'Verano'].map(x => `<button class="${v === x ? 'on' : ''}" data-temp="${x}">${x}</button>`).join('')}</div></div>
      <div class="card htable reveal">${HORARIOS.map(([n, inv, ver]) => `<div class="hr"><b>${n}</b><div>${(v === 'Invierno' ? inv : ver).join('<br>')}</div></div>`).join('')}</div>
      <div style="margin-top:16px;color:var(--muted);font-size:14px;line-height:1.7">${NOTAS_HORARIO.map(x => `· ${x}`).join('<br>')}</div>`;
  } else body = `<div class="igrid">${INSTALACIONES[name].map(instTile).join('')}</div>`;
  const total = Object.values(INSTALACIONES).reduce((n, a) => n + a.length, 0);
  return pageHead('Club Kai Eder', 'Instalaciones', `${total} espacios para el deporte, el ocio y la familia, frente a la ría de Plentzia.`, 'Instalaciones') +
    `<div class="stick"><div class="wrap"><div class="seg">${tabs.map(([k, n]) => `<a href="#/instalaciones/${k}"><button class="${cur === k ? 'on' : ''}">${n}</button></a>`).join('')}</div></div></div>
    <div class="wrap" style="padding-top:16px;padding-bottom:60px">${body}</div>`;
};

P.cursillos = () => {
  const temps = Object.keys(CURSILLOS);
  const list = CURSILLOS[st.ctemp].filter(c => (st.cedad === 'Todos' || c.edad === st.cedad || c.edad === 'Todos'));
  return pageHead('Escuela del club', 'Cursillos', 'Para niños y adultos, socios y no socios. Precios de socio; consulta en Administración el precio para no socios.', 'Cursillos') +
    `<div class="stick"><div class="wrap" style="display:flex;gap:14px;flex-wrap:wrap;align-items:center;justify-content:space-between">
      <div class="seg">${temps.map(x => `<button class="${st.ctemp === x ? 'on' : ''}" data-ctemp="${x}">${x}</button>`).join('')}</div>
      <div class="chips">${['Todos', 'Niños', 'Adultos'].map(x => `<button class="chip ${st.cedad === x ? 'on' : ''}" data-cedad="${x}">${x}</button>`).join('')}</div></div></div>
    <div class="wrap" style="padding-top:16px;padding-bottom:60px">
      ${st.ctemp.startsWith('Invierno') ? `<div class="card" style="padding:16px 20px;margin-bottom:16px;background:var(--orange-l);color:#8a3413;font-size:14.5px">${NOTA_CURSILLOS}</div>` : ''}
      <div class="cur">${list.map(curCard).join('') || '<p class="muted">No hay cursillos con este filtro.</p>'}</div>
      <div class="card" style="padding:24px;margin-top:24px;display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:wrap"><div><b class="serif" style="font-size:24px;color:var(--navy)">¿Quieres apuntarte?</b><p class="muted">Inscripciones en Administración o por teléfono. Los socios también desde la app.</p></div><a class="btn n" href="tel:+34946770876">Llamar · ${CLUB.tel1}</a></div>
    </div>`;
};

P.calendario = () => {
  const meses = Object.keys(CALENDARIO);
  const tipos = ['Todos', ...new Set(Object.values(CALENDARIO).flat().map(e => e[2]))];
  return pageHead('Deportivo, cultural y recreativo', 'Calendario <em>2026</em>', 'Este programa puede sufrir variaciones. Se anunciarán con la antelación posible.', 'Calendario') +
    `<div class="stick"><div class="wrap chips">${tipos.map(x => `<button class="chip ${st.etipo === x ? 'on' : ''}" data-etipo="${x}">${x}</button>`).join('')}</div></div>
    <div class="wrap" style="padding-top:10px;padding-bottom:60px">${meses.map(m => { const evs = CALENDARIO[m].filter(e => st.etipo === 'Todos' || e[2] === st.etipo); if (!evs.length) return ''; return `<h2 class="serif reveal" style="font-size:40px;color:var(--navy);margin:30px 0 12px">${m}</h2><div class="card reveal" style="overflow:hidden">${evs.map(([d, n, ty]) => `<div class="evl"><b class="d">${d}<small>${m.slice(0, 3).toUpperCase()}</small></b><div>${tag(ty)}<div class="tx">${n}</div></div></div>`).join('')}</div>`; }).join('')}</div>`;
};

P.restaurante = sub => {
  const cur = ['menu', 'carta', 'reservar'].includes(sub) ? sub : 'menu';
  let body = '';
  if (cur === 'menu') body = `<div class="rest"><div class="reveal">${poster(MENUS[HOY.getDay()])}</div><div class="reveal" style="display:grid;gap:14px"><div style="border-radius:var(--r);overflow:hidden;height:300px"><img class="ph" src="img/Comedor.jpg" alt=""></div><div class="card" style="padding:26px"><h3 class="serif" style="font-size:28px;color:var(--navy)">Horario del restaurante</h3><div class="row" style="border:0"><span>Comidas</span><b>Ma–vi 13:30 – 16:00</b></div><div class="row"><span>Fin de semana</span><b>14:00 – 16:00</b></div><div class="row"><span>Cenas</span><b>21:00 – 23:00 · reserva previa</b></div><a class="btn o" style="width:100%;margin-top:16px" href="#/restaurante/reservar">Reservar mesa</a></div></div></div>`;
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
  const pasada = h => R.day === 0 && +h.slice(0, 2) <= new Date().getHours();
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
    </div><div class="reveal" style="display:grid;gap:14px"><div style="border-radius:var(--r);overflow:hidden;height:320px"><img class="ph" src="img/Terraza-toldo.jpg" alt=""></div><div class="card" style="padding:24px"><b class="serif" style="font-size:24px;color:var(--navy)">Grupos y celebraciones</b><p class="muted" style="margin-top:6px">Para comuniones, cumpleaños o comidas de empresa, llámanos al ${CLUB.tel1} y te preparamos un menú.</p></div></div></div>`;
}

P.socio = () => pageHead('Hazte socio', 'Forma parte<br>del <em>Kai Eder</em>', 'Piscinas en verano, pistas todo el año, cursillos para los peques y un restaurante frente a la ría.', 'Hazte socio') + `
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
      <div class="row" style="margin-top:12px"><span>Teléfono</span><b><a href="tel:+34946770876">${CLUB.tel1}</a> · <a href="tel:+34946770877">${CLUB.tel2}</a></b></div><div class="row"><span>Email</span><b><a href="mailto:${CLUB.email}">${CLUB.email}</a></b></div>
      <div class="row"><span>Oficina invierno</span><b>Ma–vi 10:00–13:30 · 15:30–18:30</b></div><div class="row"><span>Oficina verano</span><b>L–vi 10:00–13:30 · 15:30–18:30</b></div></div>
    <a class="card reveal" style="overflow:hidden;position:relative;min-height:280px;display:block" href="${CLUB.mapsLink}" target="_blank" rel="noopener"><img class="ph" src="img/espaciosocial_03_club.jpg" alt="Edificio del club" style="position:absolute;inset:0"><div style="position:absolute;left:16px;bottom:16px;background:#fff;border-radius:14px;padding:10px 14px;font-weight:700;color:var(--navy);display:flex;gap:8px;align-items:center;box-shadow:0 10px 30px rgba(0,0,0,.2)"><img src="img/logo.png" style="width:26px;height:26px;border-radius:50%" alt="">Abrir en Google Maps ↗</div></a></div></div></section>`;
}
P.contacto = () => pageHead('Contacto', 'Ven a <em>vernos</em>', '', 'Contacto') + `<div class="wrap" style="padding-bottom:60px">
  <div class="cont"><div class="card ci reveal"><h4>${CLUB.nombre}</h4>
    <div class="row" style="border:0"><span>Dirección</span><b>${CLUB.dir} · ${CLUB.cp} ${CLUB.pueblo}</b></div><div class="row"><span>Teléfonos</span><b><a href="tel:+34946770876">${CLUB.tel1}</a> · <a href="tel:+34946770877">${CLUB.tel2}</a></b></div><div class="row"><span>Email</span><b><a href="mailto:${CLUB.email}">${CLUB.email}</a></b></div>
    <h4 style="margin-top:24px">Administración</h4><div class="row" style="border:0"><span>Invierno</span><b>Ma–vi 10:00–13:30 y 15:30–18:30 · sáb 10:00–13:30 y 15:30–18:00</b></div><div class="row"><span>Verano</span><b>L–vi 10:00–13:30 y 15:30–18:30 · sáb 10:00–13:00</b></div>
    <div style="display:flex;gap:10px;margin-top:20px;flex-wrap:wrap"><a class="btn n" href="tel:+34946770876">Llamar</a><a class="btn g" style="color:var(--navy)" href="mailto:${CLUB.email}">Escribir un email</a></div></div>
  <div class="card ci reveal"><h4>Cómo llegar</h4>
    <div class="row" style="border:0"><span>Metro</span><b><a href="https://www.metrobilbao.eus/es/mapa-y-estado-de-la-red" target="_blank" rel="noopener">Metro Bilbao · estación de Plentzia ↗</a></b></div>
    <div class="row"><span>Autobús</span><b><a href="https://www.bizkaia.eus/es/web/bizkaibus" target="_blank" rel="noopener">Bizkaibus A3451 · Areeta – Armintza ↗</a></b></div>
    <div class="row"><span>Taxi</span><b>Parada junto a la estación del metro</b></div>
    <div class="row"><span>Coche</span><b>Plentzia está a unos 25 km de Bilbao</b></div>
    <a class="btn o" style="margin-top:20px" href="${CLUB.mapsLink}" target="_blank" rel="noopener">Abrir en Google Maps ↗</a></div></div>
  <iframe class="map reveal" style="margin-top:14px" src="${CLUB.mapa}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Mapa del Club Kai Eder"></iframe>
</div>`;

/* =========================================================
   ESTADO, ROUTER Y EVENTOS
   ========================================================= */
const st = { ncat: 'Todas', temp: esVerano(HOY) ? 'Verano' : 'Invierno', ctemp: (HOY.getMonth() >= 5 && HOY.getMonth() <= 8) ? 'Verano 2026' : 'Invierno 2026–27', cedad: 'Todos', etipo: 'Todos', cuota: 'Familiar', solOk: false,
  res: { day: 0, hora: null, pax: 2, zona: 'Comedor', done: null } };
if (cerrado(HOY)) st.res.day = 1;
let lastPage = '';
function render() {
  let [, page = 'inicio', sub] = (location.hash || '#/inicio').split('/');
  if (!P[page]) page = 'inicio';
  const keepY = page === lastPage ? scrollY : 0;
  document.title = (page === 'inicio' ? '' : t(page === 'socio' ? 'socio' : page) + ' · ') + 'Club Kai Eder · Plentzia';
  document.documentElement.lang = LANG;
  root.innerHTML = nav(page) + `<main ${page === lastPage ? 'style="animation:none"' : ''}>${P[page](sub)}</main>` + footer();
  if (page !== lastPage) scrollTo(0, 0); else scrollTo(0, keepY);
  lastPage = page;
  reveals(); onScroll();
}
function reveals() {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach((el, i) => { if (document.documentElement.classList.contains('shot') || el.getBoundingClientRect().top < innerHeight) { el.style.transitionDelay = (i % 6) * 50 + 'ms'; el.classList.add('in'); } else io.observe(el); });
}
function onScroll() {
  document.body.classList.toggle('scrolled', scrollY > 20);
  const nh = $('.nav') ? $('.nav').offsetHeight : 78;
  document.querySelectorAll('.stick').forEach(s => s.classList.toggle('stuck', s.getBoundingClientRect().top <= nh + 1));
  const h = $('#heroimg'); if (h && scrollY < 800) h.style.transform = `translateY(${scrollY * .3}px) scale(1.08)`;
}
addEventListener('scroll', onScroll, { passive: true });
addEventListener('hashchange', () => { $('#mm')?.classList.remove('open'); render(); });

document.addEventListener('click', e => {
  const el = e.target.closest('[data-act],[data-lang],[data-ncat],[data-temp],[data-ctemp],[data-cedad],[data-etipo],[data-rday],[data-rhora],[data-rpax],[data-rzona],[data-cuota]');
  if (!el) return;
  const d = el.dataset;
  if (d.act === 'menu') return $('#mm').classList.add('open');
  if (d.act === 'close') return $('#mm').classList.remove('open');
  if (d.act === 'resNueva') { st.res = { day: 0, hora: null, pax: 2, zona: 'Comedor', done: null }; return render(); }
  if (d.lang) { LANG = d.lang; localStorage.setItem(LANG_KEY, LANG); return render(); }
  if (d.ncat) st.ncat = d.ncat;
  if (d.temp) st.temp = d.temp;
  if (d.ctemp) st.ctemp = d.ctemp;
  if (d.cedad) st.cedad = d.cedad;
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
  if (f === 'reserva') {
    const n = $('#rn').value.trim(), tel = $('#rt').value.replace(/\s/g, ''), err = $('#rerr');
    if (!st.res.hora) return err.textContent = 'Elige una hora';
    if (n.split(/\s+/).length < 2) return err.textContent = 'Escribe tu nombre y apellido';
    if (!/^[67]\d{8}$/.test(tel)) return err.textContent = 'Escribe un móvil de 9 cifras';
    const d = addD(HOY, st.res.day);
    st.res.done = `${cap(DIA[d.getDay()])} ${d.getDate()} de ${MES[d.getMonth()]} a las ${st.res.hora} · ${st.res.pax} personas · ${st.res.zona}. Te hemos enviado un SMS de confirmación al ··· ${tel.slice(-3)}.`;
    render(); scrollTo(0, 0);
  }
  if (f === 'solicitud') {
    const err = $('#serr');
    if (!$('#sn').value.trim() || !$('#sa').value.trim()) return err.textContent = 'Escribe tu nombre y apellidos';
    if (!/^\S+@\S+\.\S+$/.test($('#se').value.trim())) return err.textContent = 'Escribe un email válido';
    if (!/^[67]\d{8}$/.test($('#st').value.replace(/\s/g, ''))) return err.textContent = 'Escribe un móvil de 9 cifras';
    if (!$('#spriv').checked) return err.textContent = 'Acepta la política de privacidad para continuar';
    st.solOk = true; render(); $('#solicitud')?.scrollIntoView();
  }
});
/* para capturas: ?y=600 baja la página */
const yP = /[?&]y=(\d+)/.exec(location.search); if (yP) setTimeout(() => { scrollTo(0, +yP[1]); onScroll(); }, 500);
render();
