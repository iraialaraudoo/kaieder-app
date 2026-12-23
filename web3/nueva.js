/* =========================================================
   Web del Kai Eder · versión "nueva": minimalista, a pantalla completa
   Se carga antes que web.js, que llama a NUEVA() antes de pintar
   ========================================================= */
window.NUEVA = () => {
  document.body.classList.add('nv'); history.scrollRestoration = 'manual'; /* al recargar se empieza arriba */
  const FINO = matchMedia('(hover: hover) and (pointer: fine)').matches, movil = () => innerWidth <= 820;
  const lim = x => Math.max(0, Math.min(1, x)), NOMBRE = 'Kai Eder';

  /* fotos claras en las páginas donde la foto manda */
  window.FOTO = (h, p) => ['inicio', 'todas', 'instalaciones', 'espacios', 'socio', 'restaurante'].includes(p) ? h.replace(/img\/o\/(?!guarde)/g, 'img/c/') : h;

  /* ---------- qué pasa hoy en el club ---------- */
  const hoyTxt = () => {
    const i = isoD(HOY); if (CIERRA.includes(i)) return 'Hoy cerrado'; if (HOSTEL.includes(i)) return 'Hoy, solo hostelería';
    const t = abre(HORARIO_VIS[0], esVerano(HOY) ? 'ver' : 'inv', HOY.getDay()); if (!t.length) return 'Hoy cerrado';
    const h = NOW.getHours() + NOW.getMinutes() / 60, a = t[0][0], b = CORTA.includes(i) ? 14 : t[t.length - 1][1];
    return h < a ? 'Hoy abre a las ' + hhmm(a) : h < b ? 'Abierto hasta las ' + hhmm(b) : 'Cerrado por hoy';
  };

  /* ---------- portada ---------- */
  const PAN = [
    ['Piscinas', 'img/c/piscina.jpg', 'Una para nadar y otra para los pequeños. Abren en verano.', '#/instalaciones/0', 'Ver en el mapa'],
    ['Tenis', 'img/c/tenis.jpg', 'Dos pistas junto a la ría, con escuela y torneo social.', '#/instalaciones/1', 'Ver en el mapa'],
    ['Pádel', 'img/c/padel.jpg', 'Pista de cristal, al lado de la piscina.', '#/instalaciones/2', 'Ver en el mapa'],
    ['Frontón', 'img/c/fronton.jpg', 'Uno al aire libre y otro cubierto, para jugar llueva o no.', '#/instalaciones/5', 'Ver en el mapa'],
    ['Cursillos', 'img/cur/raqueta.jpg', 'Raqueta, natación, pelota, baile y bienestar, para niños y adultos.', '#/cursillos', 'Ver cursillos'],
    ['Restaurante', 'img/c/terraza.jpg', 'Menú y carta frente a la ría. Abierto a todo el público.', '#/restaurante', 'Ver la carta']
  ];
  const FRASE = 'Un club frente a la ría de Plentzia para jugar, nadar, comer bien y quedarse un rato más. Desde 1963.';
  P.inicio = () => '<section class="nh" id="ini"><div class="nh-m"><div id="mapa"></div></div><p class="nh-d">Club social y deportivo en Plentzia</p><h1>' + NOMBRE + '</h1><a class="nh-h" href="#/horarios">' + hoyTxt() + '</a></section>'
    + '<div class="nw" id="nw"><div class="nw-s"><section class="nf-r"><p>' + FRASE.split(' ').map(w => '<span>' + w + '</span>').join(' ') + '</p><i class="nb">' + BOLA + '</i></section>'
    + PAN.map(([n, f, d, u, c]) => '<section class="pz"><a href="' + u + '" data-cur="Ver"><div class="pz-m"><img src="' + f + '" alt="' + n + '" decoding="async"></div><h2>' + n + '</h2><p>' + d + '</p><b>' + c + ' <i>→</i></b></a></section>').join('')
    + '<section class="pz pz-o"><a href="#/socio" data-cur="Entrar"><div class="pz-m"><i class="nb2">' + BOLA.replace('#F05A28', '#fff').replace('stroke="#fff"', 'stroke="#F05A28"') + '</i></div><h2>Hazte socio</h2><p>Cuota individual, familiar o joven. Con la app reservas pista desde el móvil.</p><b>Elegir plan <i>→</i></b></a></section></div></div>';

  /* ---------- cabecera, menú y pie ---------- */
  const TODO = [['Instalaciones', '#/instalaciones', 'c/tenis'], ['Horarios', '#/horarios', 'c/piscina'], ['Cursillos', '#/cursillos', 'cur/raqueta'], ['Calendario', '#/calendario', 'c/paseo'], ['Noticias', '#/noticias', 'c/ria'], ['Historia', '#/club', 'club1963'], ['Restaurante', '#/restaurante', 'c/terraza'], ['Hazte socio', '#/socio', 'c/fronton']];
  const fuera = 'href="' + CLUB.app + '" target="_blank" rel="noopener"';
  window.CAB = p => '<header class="cab nc" id="cab"><div class="nc-i"><a class="nc-l" href="#/inicio" aria-label="Kai Eder, inicio"><img src="img/logo.png" alt=""></a><button data-menu>Menú</button></div>'
    + '<nav>' + MENU().map(([n, u, ps]) => '<a href="' + u + '" class="' + (ps.includes(p) ? 'on' : '') + '">' + n + '</a>').join(', ') + '</nav>'
    + '<div class="nc-d"><a class="nc-a" ' + fuera + '>' + L('Acceso socios', 'Bazkideak') + '</a><a class="nc-s" href="#/socio">' + L('Hazte socio', 'Egin bazkide') + '<i>' + BOLA + '</i></a></div></header>'
    + '<div class="mm nm" id="mm"><div class="nm-c"><span>Menú</span><button data-menu>Cerrar</button></div><nav>' + TODO.map(([n, u, f]) => '<a href="' + u + '" data-f="img/' + f + '.jpg"><span>' + n + '</span></a>').join('') + '</nav><div class="nm-f"><img src="img/c/tenis.jpg" alt=""></div>'
    + '<div class="nm-p"><a href="#/todas">Todas las instalaciones</a><a href="#/contacto">Contacto</a><a ' + fuera + '>Acceso socios</a>' + idioma() + '</div></div>';
  window.PIE = () => '<footer class="nf"><div class="nf-g"><div><small>Contacto</small><a href="' + tel(CLUB.tel1) + '">' + CLUB.tel1 + '</a><a href="mailto:' + CLUB.email + '">' + CLUB.email + '</a><a href="' + CLUB.mapsLink + '" target="_blank" rel="noopener">' + CLUB.dir + ', ' + CLUB.pueblo + '</a></div>'
    + '<div><small>El club</small>' + [['#/instalaciones', 'Instalaciones'], ['#/horarios', 'Horarios'], ['#/cursillos', 'Cursillos'], ['#/club', 'Historia'], ['#/restaurante', 'Restaurante']].map(([u, n]) => '<a href="' + u + '">' + n + '</a>').join('') + '</div>'
    + '<div><small>Al día</small><a href="#/calendario">Calendario</a><a href="#/noticias">Noticias</a>' + [[PDF.calendario, 'Calendario'], [PDF.horarios, 'Horarios'], [PDF.invierno, 'Cursillos']].map(([u, n]) => '<a href="' + u + '" target="_blank" rel="noopener">' + n + ' en PDF</a>').join('') + '</div>'
    + '<div><small>Socios</small><a href="#/socio">Hazte socio</a><a ' + fuera + '>Reservar pista</a><button data-arriba>Volver arriba ↑</button></div></div>'
    + '<div class="nf-n" aria-hidden="true"><span>' + NOMBRE + '</span><i class="nb">' + BOLA + '</i></div><p class="pie-l">Propuesta de web para el Club Kai Eder, 2026. Fotos de Plentzia: Zarateman (CC0) y Pmk58 (CC BY-SA 4.0), Wikimedia Commons. Fotos de cursillos: Unsplash. Vista aérea: PNOA © Instituto Geográfico Nacional.</p></footer>';

  /* ---------- desplazamiento con inercia ---------- */
  let len = null;
  if (!QUIETO && window.Lenis) { len = new Lenis({ lerp: .09, prevent: n => !!n.closest?.('.ins-f,.mm,textarea') }); const g = t => { len.raf(t); requestAnimationFrame(g); }; requestAnimationFrame(g); }
  new MutationObserver(() => len && (document.body.classList.contains('menu') ? len.stop() : len.start())).observe(document.body, { attributes: true, attributeFilter: ['class'] });

  /* en el móvil cada foto entra desde la derecha con el borde curvado, como una ola */
  const ola = (e, t) => {
    if (t >= 1) { e.style.clipPath = 'none'; return; } if (t <= 0) { e.style.clipPath = 'inset(0 0 0 100%)'; return; }
    const n = 7 * Math.sin(Math.PI * t), r = (1 - t) * 112 - 6, c = .3 + .4 * t, a = [];
    for (let k = 0; k <= 24; k++) { const y = k / 24; a.push((r - n * Math.exp(-(((y - c) / .32) ** 2))).toFixed(2) + '% ' + (y * 100).toFixed(1) + '%'); }
    e.style.clipPath = 'polygon(' + a.join(',') + ',100% 100%,100% 0%)';
  };
  const suave = x => 1 - (1 - x) ** 3;
  function mueve() {
    const y = scrollY, H = innerHeight;
    $$('.nb').forEach(b => b.style.setProperty('--r', (y * .22).toFixed(1) + 'deg')); $('.nc-s i')?.style.setProperty('--r', (y * .22).toFixed(1) + 'deg');
    const nh = $('.nh'), nw = $('#nw'); if (!nh || !nw || QUIETO) return;
    const p = lim(y / H); if (p < 1) { nh.style.setProperty('--p', p.toFixed(4)); }
    const o = $('.pz-o').getBoundingClientRect(), nq = -nw.getBoundingClientRect().top / H; $('#cab').classList.toggle('nar', o.bottom > 30 && (movil() ? nq > $$('.pz').length - .1 && nw.getBoundingClientRect().bottom > 30 : o.top < 30));
    const w = $$('.nf-r span'), pan = $$('.pz'), luz = q => w.forEach((s, i) => { s.style.opacity = (.16 + .84 * lim(q * (w.length + 5) - i) ).toFixed(2); });
    const texto = (e, q, eje) => [...$$('h2,p,b', e)].forEach((x, i) => { const s = suave(lim((q - i * .09) / .75)); x.style.opacity = s.toFixed(3); x.style.transform = s >= 1 ? 'none' : 'translate' + eje + '(' + ((1 - s) * (eje === 'Y' ? 70 : 60)).toFixed(1) + 'px)'; });
    const bola = q => { const b = $('.nb2'); if (b) b.style.transform = 'translateX(' + ((1 - suave(q)) * 90).toFixed(2) + 'vw) rotate(' + ((1 - suave(q)) * 620).toFixed(1) + 'deg)'; };
    if (movil()) {
      const q = -nw.getBoundingClientRect().top / H; luz(lim((q + .75) / .85));
      pan.forEach((e, i) => { const t = lim(q - i), s = lim(q - i - 1); ola(e, t); const m = $('.pz-m', e); m.style.transform = t < 1 ? 'translateX(' + ((1 - t) * 12).toFixed(2) + '%) scale(1.06)' : 'none'; m.style.opacity = (1 - .65 * s).toFixed(3); e.style.visibility = t <= 0 || s >= 1 ? 'hidden' : 'visible'; texto(e, lim((t - .35) / .65), 'X'); });
      bola(lim(q - pan.length + 1));
    } else {
      const r = $('.nf-r p').getBoundingClientRect(); luz(lim((H * .85 - r.top) / (H * .55)));
      const tp = pan.map(e => e.getBoundingClientRect().top);
      pan.forEach((e, i) => { const t = lim(1 - tp[i] / H), s = i + 1 < pan.length ? lim(1 - tp[i + 1] / H) : 0; $('.pz-m', e).style.opacity = (1 - .65 * s).toFixed(3); texto(e, lim((t - .42) / .55), 'Y'); });
      bola(lim((1 - tp[tp.length - 1] / H) / .95));
    }
  }
  let pide = 0, quieto = 0; const cuadro = () => { if (!pide) pide = requestAnimationFrame(() => { pide = 0; mueve(); }); };
  addEventListener('scroll', () => {
    cuadro(); clearTimeout(quieto);
    quieto = setTimeout(() => { const nw = $('#nw'); if (!nw || !movil() || QUIETO || dedo) return; const q = -nw.getBoundingClientRect().top / innerHeight, n = $$('.pz').length; if (q > .02 && q < n && Math.abs(q - Math.round(q)) > .004) { const y = scrollY + (Math.round(q) - q) * innerHeight; len ? len.scrollTo(y, { duration: .55 }) : scrollTo({ top: y, behavior: 'smooth' }); } }, 150);
  }, { passive: true });
  let dedo = false; addEventListener('touchstart', () => { dedo = true; }, { passive: true }); ['touchend', 'touchcancel'].forEach(k => addEventListener(k, () => { dedo = false; dispatchEvent(new Event('scroll')); }, { passive: true }));
  addEventListener('resize', cuadro);

  /* ---------- ratón: la portada se mueve un poco y el cursor dice qué hace ---------- */
  if (FINO && !QUIETO) {
    const c = document.createElement('div'); c.id = 'cur'; c.setAttribute('aria-hidden', 'true'); c.innerHTML = '<span></span>'; document.body.append(c);
    let x = 0, y = 0, a = 0, b = 0, mx = 0, my = 0;
    const sobre = e => { const t = e?.closest?.('[data-cur]'); c.classList.toggle('on', !!t); if (t) c.firstChild.textContent = t.dataset.cur; };
    addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; sobre(e.target); });
    addEventListener('scroll', () => { if (x || y) sobre(document.elementFromPoint(x, y)); }, { passive: true });
    const g = () => { a += (x - a) * .16; b += (y - b) * .16; c.style.transform = 'translate(' + a.toFixed(1) + 'px,' + b.toFixed(1) + 'px)'; const h = $('.nh'); if (h && scrollY < innerHeight) { mx += ((x / innerWidth - .5) * -2.2 - mx) * .05; my += ((y / innerHeight - .5) * -2.2 - my) * .05; h.style.setProperty('--x', mx.toFixed(3) + '%'); h.style.setProperty('--y', my.toFixed(3) + '%'); } requestAnimationFrame(g); };
    requestAnimationFrame(g);
  }
  document.addEventListener('mouseover', e => { const a = e.target.closest('.nm nav a'); if (a) { const i = $('.nm-f img'); if (i.getAttribute('src') !== a.dataset.f) { i.src = a.dataset.f; i.style.animation = 'none'; i.offsetWidth; i.style.animation = ''; } } });
  document.addEventListener('click', e => { if (e.target.closest('[data-arriba]')) len ? len.scrollTo(0, { duration: 1.6 }) : scrollTo({ top: 0, behavior: QUIETO ? 'auto' : 'smooth' }); });

  /* después de pintar cada página */
  window.TRAS = p => {
    if (p === 'inicio') root.insertAdjacentHTML('beforeend', PIE()); $('#cur')?.classList.remove('on');
    if (len) { len.resize(); len.scrollTo(scrollY, { immediate: true, force: true }); } mueve();
  };
};
