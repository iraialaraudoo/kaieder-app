/* =========================================================
   Web del Kai Eder: portada, cabecera, menú, pie y movimiento.
   Se carga antes que web.js, que llama a NUEVA() antes de pintar.
   ========================================================= */
window.NUEVA = () => {
  document.body.classList.add('nv'); history.scrollRestoration = 'manual'; /* al recargar se empieza arriba */
  /* fotos claras en las páginas donde la foto manda */
  window.FOTO = (h, p) => ['inicio', 'todas', 'instalaciones', 'espacios', 'socio', 'restaurante'].includes(p) ? h.replace(/img\/o\/(?!guarde)/g, 'img/c/') : h;

  /* ---------- qué pasa hoy en el club ---------- */
  const hoyTxt = (k = 0) => {
    const i = isoD(HOY); if (CIERRA.includes(i)) return 'Hoy cerrado'; if (HOSTEL.includes(i) && !k) return 'Hoy, solo hostelería';
    const t = abre(HORARIO_VIS[k], esVerano(HOY) ? 'ver' : 'inv', HOY.getDay()); if (!t.length) return 'Hoy cerrado';
    const h = NOW.getHours() + NOW.getMinutes() / 60, fin = b => CORTA.includes(i) ? Math.min(b, 14) : b, l = t.filter(([a]) => !CORTA.includes(i) || a < 14).map(([a, b]) => [a, fin(b)]);
    const ya = l.find(([a, b]) => h >= a && h < b), va = l.find(([a]) => h < a);
    return ya ? 'Abierto hasta las ' + hhmm(ya[1]) : va ? 'Hoy abre a las ' + hhmm(va[0]) : 'Cerrado por hoy';
  };
  const REST = Math.max(0, HORARIO_VIS.findIndex(x => /restaurante/i.test(x.n)));
  const fuera = 'href="' + CLUB.app + '" target="_blank" rel="noopener"';

  /* ---------- portada: el mapa se acerca despacio al club (vuelo() en web.js) ---------- */
  P.inicio = () => '<section class="ini" id="ini"><div id="mapa"></div><div class="ini-t"><h1>Frente a la ría,<br>desde 1963</h1><a class="ini-h" href="#/horarios">' + hoyTxt() + '</a><p><a class="bt" href="#/instalaciones">Conocer el club</a><a class="lk" href="#/restaurante/reservar">Reservar mesa</a></p></div></section>';
  /* la foto aérea editada (img/dron.jpg) va dentro del mapa, en su sitio real: es la vista de 1920x1080 a zoom 14.5.
     El vuelo empieza con ella y se funde con la ortofoto al acercarse. */
  const esquinas = () => { const W = 512 * 2 ** 14.5, r = Math.PI / 180, x = (XY[0] + 180) / 360 * W, y = (1 - Math.asinh(Math.tan(XY[1] * r)) / Math.PI) / 2 * W;
    return [[-960, -540], [960, -540], [960, 540], [-960, 540]].map(([a, b]) => [(x + a) / W * 360 - 180, Math.atan(Math.sinh(Math.PI * (1 - 2 * (y + b) / W))) / r]); };
  window.VUELO = () => {
    if (!window.maplibregl || QUIETO) return; const caja = $('#ini');
    try {
      const m = MAPA = new maplibregl.Map({ container: $('#mapa'), interactive: false, attributionControl: false, fadeDuration: 0, center: XY, zoom: 14.5 + Math.log2(Math.max(caja.offsetWidth / 1920, caja.offsetHeight / 1080)),
        style: { version: 8, sources: { pnoa: PNOA, dron: { type: 'image', url: 'img/dron.jpg', coordinates: esquinas() } }, layers: [...CAPAS.slice(0, 1), { ...CAPAS[1], paint: { 'raster-saturation': .22, 'raster-contrast': .16 } },
          { id: 'dron', type: 'raster', source: 'dron', paint: { 'raster-fade-duration': 0, 'raster-opacity': ['interpolate', ['linear'], ['zoom'], 15, 1, 16.2, 0] } }] } });
      const pin = document.createElement('div'); pin.className = 'pin'; pin.innerHTML = '<img src="img/logo.png" alt="Club Kai Eder">';
      new maplibregl.Marker({ element: pin }).setLngLat([-2.9451, 43.4097]).addTo(m);
      m.on('load', () => { caja.classList.add('viva'); MT = setTimeout(() => m.easeTo({ zoom: 17.9, duration: 26000, easing: x => -(Math.cos(Math.PI * x) - 1) / 2 }), 1200); });
    } catch (e) { MAPA = null; }
  };

  /* ---------- cabecera, menú y pie ---------- */
  const mm = () => { const p = typeof prox === 'function' ? prox()[0] : null, v = esVerano(HOY); return [
    ['Instalaciones', '#/instalaciones', 'Todo el club en el mapa'], ['Horarios', '#/horarios', hoyTxt()], ['Cursillos', '#/cursillos', v ? 'Programa de verano' : 'Programa de invierno'],
    ['Agenda', '#/calendario', 'Fiestas, campeonatos y conciertos'], ['Noticias', '#/noticias', p ? p[2] : 'Lo último del club'], ['El club', '#/club', 'Desde 1963'], ['Restaurante', '#/restaurante', hoyTxt(REST)]]; };
  window.CAB = p => '<header class="cab nc" id="cab"><a class="marca" href="#/inicio"><img src="img/logo.png" alt=""><span>Kai Eder</span></a>'
    + '<nav>' + MENU().map(([n, u, ps]) => '<a href="' + u + '" class="' + (ps.includes(p) ? 'on' : '') + '">' + n + '</a>').join('') + '</nav>'
    + '<div class="nc-d"><a class="nc-a" ' + fuera + '>' + L('Acceso socios', 'Bazkideak') + '</a><a class="hs" href="#/socio">' + L('Hazte socio', 'Egin bazkide') + BOLA + '</a><button class="nc-m" data-menu aria-label="Abrir menú"><i></i><i></i></button></div></header>'
    + '<div class="mm nm" id="mm"><div class="nm-c"><a class="marca" href="#/inicio"><img src="img/logo.png" alt=""><span>Kai Eder</span></a><button data-menu>Cerrar</button></div><nav>' + mm().map(([n, u, t], i) => '<a href="' + u + '" style="--i:' + i + '"><b>' + n + '</b><small>' + t + '</small></a>').join('') + '</nav>'
    + '<div class="nm-p"><a href="#/socio">Hazte socio</a><a ' + fuera + '>Acceso socios</a><a href="#/contacto">Contacto</a>' + idioma() + '</div></div>';
  window.PIE = () => '<footer class="nf"><div class="nf-g"><div class="nf-m"><img src="img/logo.png" alt=""><p>Club Kai Eder<br>' + CLUB.dir + ', ' + CLUB.pueblo + '</p></div>'
    + '<div><a href="' + tel(CLUB.tel1) + '">' + CLUB.tel1 + '</a><a href="mailto:' + CLUB.email + '">' + CLUB.email + '</a><a href="' + CLUB.mapsLink + '" target="_blank" rel="noopener">Cómo llegar</a></div>'
    + '<div>' + [['#/todas', 'Instalaciones'], ['#/horarios', 'Horarios'], ['#/cursillos', 'Cursillos'], ['#/restaurante', 'Restaurante']].map(([u, n]) => '<a href="' + u + '">' + n + '</a>').join('') + '</div>'
    + '<div>' + [['#/calendario', 'Calendario'], ['#/noticias', 'Noticias'], ['#/club', 'Historia'], ['#/contacto', 'Contacto']].map(([u, n]) => '<a href="' + u + '">' + n + '</a>').join('') + '</div>'
    + '<div>' + [[PDF.calendario, 'Calendario'], [PDF.horarios, 'Horarios'], [PDF.invierno, 'Cursillos de invierno'], [PDF.verano, 'Cursillos de verano']].map(([u, n]) => '<a href="' + u + '" target="_blank" rel="noopener">' + n + ' (PDF)</a>').join('') + '</div></div>'
    + '<p class="pie-l">Propuesta de web para el Club Kai Eder, 2026. Fotos de Plentzia: Zarateman (CC0) y Pmk58 (CC BY-SA 4.0), Wikimedia Commons. Fotos de cursillos: Unsplash. Vista aérea: PNOA © Instituto Geográfico Nacional.</p></footer>';

  /* ---------- desplazamiento con inercia ---------- */
  let len = null;
  if (!QUIETO && window.Lenis) { len = new Lenis({ lerp: .09, prevent: n => !!n.closest?.('.ins-f,.mm,textarea') }); const g = t => { len.raf(t); requestAnimationFrame(g); }; requestAnimationFrame(g); }
  new MutationObserver(() => len && (document.body.classList.contains('menu') ? len.stop() : len.start())).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  const gira = () => $('.nc .hs svg')?.style.setProperty('--r', (scrollY * .2).toFixed(1) + 'deg');
  addEventListener('scroll', gira, { passive: true });

  /* la página siguiente se abre desde donde has pulsado, igual que las fotos */
  addEventListener('pointerdown', e => { const s = document.documentElement.style; s.setProperty('--cx', e.clientX + 'px'); s.setProperty('--cy', e.clientY + 'px'); }, { passive: true });

  /* después de pintar cada página */
  window.TRAS = () => {
    if (len) { len.resize(); len.scrollTo(scrollY, { immediate: true, force: true }); } gira();
  };
};
