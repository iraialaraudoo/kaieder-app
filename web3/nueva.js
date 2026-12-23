/* =========================================================
   Web del Kai Eder · «Baja al club»
   La portada es un vuelo que se maneja bajando: la pelota va botando
   por el mapa y donde bota se abre la foto de ese sitio.
   Se carga antes que web.js, que llama a NUEVA() antes de pintar.
   ========================================================= */
window.NUEVA = () => {
  document.body.classList.add('nv'); history.scrollRestoration = 'manual'; /* al recargar se empieza arriba */
  const movil = () => innerWidth <= 820, lim = x => Math.max(0, Math.min(1, x)), mez = (a, b, t) => a + (b - a) * t;
  const ida = t => t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2, suave = x => 1 - (1 - x) ** 3;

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
  const fuera = 'href="' + CLUB.app + '" target="_blank" rel="noopener"', reserva = '<a class="vb" href="' + CLUB.app + '#/entrar" target="_blank" rel="noopener">Reservar pista</a>';

  /* ---------- portada: las paradas del vuelo ---------- */
  /* nombre, foto, frase, enlaces, punto en la ortofoto, [zoom, giro, inclinación] */
  const PAR = [
    ['Piscinas', 'piscina', 'Una para nadar y otra para los pequeños. Abren en verano.', '<a class="vb" href="#/horarios">Ver horarios</a><a class="vl" href="#/instalaciones/0">En el mapa</a>', [600, 605], [18.7, -20, 52]],
    ['Frontón', 'fronton', 'Uno al aire libre y otro cubierto, para jugar llueva o no.', reserva + '<a class="vl" href="#/instalaciones/5">En el mapa</a>', [650, 455], [18.9, 12, 56]],
    ['Tenis', 'tenis', 'Dos pistas junto a la ría, con escuela y torneo social.', reserva + '<a class="vl" href="#/cursillos">Ver cursillos</a>', [457, 484], [18.9, -34, 54]],
    ['Pádel', 'padel', 'Pista de cristal, al lado de la piscina.', reserva + '<a class="vl" href="#/cursillos">Ver cursillos</a>', [318, 415], [18.9, -58, 56]],
    ['Restaurante', 'terraza', 'Menú y carta frente a la ría. Abierto a todo el público.', '<a class="vb" href="#/restaurante/reservar">Reservar mesa</a><a class="vl" href="#/restaurante">Ver la carta</a>', null, [18.1, -28, 40]]
  ];
  const letras = t => '<span class="vt" aria-hidden="true">' + [...t].map((c, i) => '<i style="--i:' + i + '">' + (c === ' ' ? '&nbsp;' : c) + '</i>').join('') + '</span>';
  /* tiempos, en pantallas de desplazamiento */
  const T0 = .22, VIAJE = [1.35, .8, .8, .75, .9], ABRE = .5, QUEDA = .55, CIERRA_T = .38, FIN = [.7, .65, .45];
  let y0 = T0; const TR = PAR.map((_, i) => { const a = y0, b = a + VIAJE[i], c = b + ABRE, d = c + QUEDA, e = d + CIERRA_T; y0 = e; return [a, b, c, d, e]; });
  const F0 = y0, F1 = F0 + FIN[0], F2 = F1 + FIN[1], LARGO = F2 + FIN[2];
  P.inicio = () => QUIETO
    ? '<section class="vq"><h1>Baja al club</h1><p>Kai Eder, en Plentzia desde 1963. ' + hoyTxt() + '.</p></section>' + PAR.map(([n, f, d, l]) => '<section class="vq"><img src="img/c/' + f + '.jpg" alt=""><h2>' + n + '</h2><p>' + d + '</p><p class="ve">' + l + '</p></section>').join('')
    : '<section class="ve-v" id="ini" style="height:' + ((LARGO + 1) * 100).toFixed(0) + 'svh"><div class="vs"><div id="mapa"></div><div class="vh"><h1>Baja<br>al club<i id="punto"></i></h1><p>Kai Eder, en Plentzia desde 1963</p><a href="#/horarios">' + hoyTxt() + '</a></div>'
      + '<div class="vsom" id="vsom"></div>' + '<i class="ves"></i>'.repeat(9) + '<div class="vpel" id="vpel">' + BOLA + '</div>'
      + PAR.map(([n, f, d, l], i) => '<article class="vf" data-n="' + i + '"><img src="img/c/' + f + '.jpg" alt="" decoding="async"><div><h2 aria-label="' + n + '">' + letras(n) + '</h2><p>' + d + '</p><p class="ve">' + l + '</p></div></article>').join('')
      + '<article class="vf vfin"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M6 8c9 5 9 19 0 24M34 8c-9 5-9 19 0 24" fill="none" stroke="#fff" stroke-width=".5" stroke-linecap="round"/></svg><div><h2 aria-label="Tu turno">' + letras('Tu turno') + '</h2><p>Hazte socio y reserva desde el móvil. Cuota individual, familiar o joven.</p><p class="ve"><a class="vb" href="#/socio/planes">Elige tu plan</a><a class="vl" href="#/contacto">Pregúntanos</a></p></div></article>'
      + '<nav class="vr" id="vr" aria-label="Paradas"><i></i>' + [...PAR.map(p => p[0]), 'Hazte socio'].map((n, i) => '<button data-pa="' + i + '"><span>' + n + '</span></button>').join('') + '</nav></div></section>';

  /* ---------- el vuelo ---------- */
  let len = null, CAM = null, listo = false;
  const pone = () => { const m = movil(); CAM = [{ c: XY, z: m ? 13.9 : 14.5, b: 0, p: 0 }, ...PAR.map(([, , , , p, [z, b, i]]) => ({ c: p ? punto(p) : XY, z: m ? z - .75 : z, b, p: i }))]; CAM.push({ c: XY, z: m ? 15.4 : 16, b: 0, p: 20 }); };
  window.VUELO = () => {
    if (QUIETO) return; pone(); listo = false; if (!window.maplibregl) return;
    try {
      const k = CAM[0], m = MAPA = new maplibregl.Map({ container: $('#mapa'), interactive: false, attributionControl: false, fadeDuration: 0, pixelRatio: Math.min(devicePixelRatio, 1.5), maxPitch: 60, center: k.c, zoom: k.z, style: { version: 8, sources: { pnoa: PNOA }, layers: CAPAS } });
      m.on('load', () => { listo = true; $('#ini')?.classList.add('viva'); mueve(); /* deja descargadas las fotos aéreas del club para que el vuelo no pegue saltos */
        [[17, 2], [18, 3], [19, 4]].forEach(([z, r]) => { const n = 2 ** z, a = XY[1] * Math.PI / 180, X = Math.floor((XY[0] + 180) / 360 * n), Y = Math.floor((1 - Math.log(Math.tan(a) + 1 / Math.cos(a)) / Math.PI) / 2 * n); for (let i = -r; i <= r; i++) for (let j = -r; j <= r; j++) { const g = new Image(); g.crossOrigin = 'anonymous'; g.src = PNOA.tiles[0].replace('{z}', z).replace('{x}', X + i).replace('{y}', Y + j); } }); });
    } catch (e) { MAPA = null; }
  };
  const camara = (A, B, t, sube) => { const e = ida(t); return { center: [mez(A.c[0], B.c[0], e), mez(A.c[1], B.c[1], e)], zoom: mez(A.z, B.z, e) - sube * Math.sin(Math.PI * e), bearing: mez(A.b, B.b, e), pitch: mez(A.p, B.p, e) }; };
  const planta = c => { const W = innerWidth, H = innerHeight; if (!listo || !MAPA) return [W / 2, H * .5]; const p = MAPA.project(c); return [p.x, p.y]; };
  /* la pelota: un bote largo y otro corto antes de pararse */
  const bote = t => t < .8 ? [t / .8 * .93, 4 * (t / .8) * (1 - t / .8)] : [.93 + (t - .8) / .2 * .07, .13 * 4 * ((t - .8) / .2) * (1 - (t - .8) / .2)];
  let ultQ = -1, abiertoAntes = -2;
  function vuela() {
    const sec = $('#ini'); if (!sec || QUIETO || !CAM || !$('.vs')) return;
    const W = innerWidth, H = innerHeight, q = Math.max(0, -sec.getBoundingClientRect().top / H); if (q > LARGO + 1.05) return;
    const pel = $('#vpel'), som = $('#vsom'), D = movil() ? 34 : 44, fi = $$('.vf'), es = $$('.ves');
    let i = TR.findIndex(r => q < r[4]); const fin = i < 0; if (fin) i = PAR.length;
    const r = fin ? [F0, F1, F2, 9e9, 9e9] : TR[i], t = lim((q - r[0]) / (r[1] - r[0])), A = CAM[i], B = CAM[i + 1];
    let o = q < r[1] ? 0 : q < r[2] ? lim((q - r[1]) / (r[2] - r[1])) : q < r[3] ? 1 : 1 - lim((q - r[3]) / (r[4] - r[3]));
    if (MAPA && listo && o < 1 && q !== ultQ) MAPA.jumpTo(camara(A, B, t, i ? (fin ? 0 : .55) : 0)); ultQ = q;
    /* portada */
    const h = $('.vh'), s = lim((q - .05) / .5); h.style.opacity = 1 - s; h.style.visibility = s >= 1 ? 'hidden' : 'visible'; h.style.transform = 'translateY(' + (-s * 12).toFixed(2) + 'vh)';
    /* pelota */
    const b0 = $('#punto').getBoundingClientRect(), d0 = b0.width, alto = i ? Math.min(H * .34, 300) : H * .3;
    const donde = x => { const [k, u] = bote(x), g = [mez(A.c[0], B.c[0], k), mez(A.c[1], B.c[1], k)];
      if (!i) { const f = planta(B.c), sy = b0.top + d0 / 2; return [mez(b0.left + d0 / 2, f[0], k), mez(sy, f[1], k * k), u * .35, mez(d0, D, lim(x * 1.6))]; }
      if (fin) { const f = planta(A.c); return [mez(f[0], W / 2, k), mez(f[1], H / 2, k), u, D]; }
      const p = planta(g); return [p[0], p[1], u, D]; };
    const [x, y, u, d] = donde(t), T = q < T0 && !i ? Math.abs(Math.sin(performance.now() / 420)) * d * .5 * (1 - q / T0) : 0, sz = d * (1 + u * .7), py = y - u * alto - T;
    pel.style.width = pel.style.height = sz.toFixed(1) + 'px'; pel.style.transform = 'translate(' + (x - sz / 2).toFixed(1) + 'px,' + (py - sz / 2 - (i || t > .05 ? sz * .32 : 0)).toFixed(1) + 'px) rotate(' + (q * 520).toFixed(1) + 'deg)';
    pel.style.opacity = o > .12 ? 0 : 1; som.style.opacity = o > .02 || (!i && t < .3) ? 0 : (.5 - u * .32); som.style.transform = 'translate(' + (x - 26).toFixed(1) + 'px,' + (y - 5).toFixed(1) + 'px) scale(' + (1 - u * .4).toFixed(2) + ')';
    es.forEach((e, k) => { const tt = t - (k + 1) * .035, on = tt > 0 && t < 1 && o === 0; if (!on) { e.style.opacity = 0; return; } const [ex, ey, eu] = donde(tt), z = 9 - k * .7; e.style.opacity = (.85 - k * .09) * lim((1 - t) * 6); e.style.transform = 'translate(' + (ex - z / 2).toFixed(1) + 'px,' + (ey - eu * alto - 12).toFixed(1) + 'px) scale(' + (z / 9).toFixed(2) + ')'; });
    /* foto que se abre desde el bote y vuelve a cerrarse en la pelota */
    const cy = py - sz * .32, R = Math.hypot(Math.max(x, W - x), Math.max(cy, H - cy)), rr = mez(sz / 2, R, o < 1 && q > r[3] ? o ** 2.2 : ida(o) * .35 + o ** 2 * .65);
    fi.forEach((e, k) => { const on = k === i && o > 0; e.style.visibility = on ? 'visible' : 'hidden'; if (on) { e.style.clipPath = o >= 1 ? 'none' : 'circle(' + rr.toFixed(1) + 'px at ' + x.toFixed(1) + 'px ' + cy.toFixed(1) + 'px)'; e.firstChild.style.transform = 'scale(' + (1.28 - .28 * suave(o) + .05 * lim((q - r[2]) / QUEDA)).toFixed(4) + ')'; } e.classList.toggle('on', on && o > .62); });
    /* recorrido de abajo */
    const v = $('#vr'), n = PAR.length, val = fin ? (q < F1 ? n - 1 + t : n) : i ? i - 1 + ida(t) : ida(t) - 1; const bs = $$('button', v), w = Math.max(0, Math.min(n, val)), j = Math.min(n - 1, Math.floor(w)), px = k => k === 0 ? 7 : k === n ? v.offsetWidth - 7 : bs[k].offsetLeft + bs[k].offsetWidth / 2; v.style.setProperty('--v', mez(px(j), px(j + 1), w - j).toFixed(1) + 'px'); v.classList.toggle('on', q > .6); v.classList.toggle('nar', fin && o > .6);
    const ac = o > .4 ? i : -1; if (ac !== abiertoAntes) { abiertoAntes = ac; $$('button', v).forEach((b, k) => b.classList.toggle('on', k === ac)); }
    $('#cab').classList.toggle('nar', fin && o > .75 && sec.getBoundingClientRect().bottom > 40);
  }
  const sitio = i => i < PAR.length ? TR[i][2] + QUEDA * .45 : F2 + .15;
  let viaja = 0; const lleva = (q, dur) => { viaja = performance.now() + dur * 1000 + 250; const y = q * innerHeight; len ? len.scrollTo(y, { duration: dur, easing: ida }) : scrollTo({ top: y, behavior: 'smooth' }); };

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
  if (!QUIETO && window.Lenis) { len = new Lenis({ lerp: .09, prevent: n => !!n.closest?.('.ins-f,.mm,textarea') }); const g = t => { len.raf(t); requestAnimationFrame(g); }; requestAnimationFrame(g); }
  new MutationObserver(() => len && (document.body.classList.contains('menu') ? len.stop() : len.start())).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  function mueve() { const s = $('.nc .hs svg'); if (s) s.style.setProperty('--r', (scrollY * .2).toFixed(1) + 'deg'); vuela(); }
  let pide = 0, quieto = 0, dedo = false, antes = 0, sentido = 1; const cuadro = () => { if (!pide) pide = requestAnimationFrame(() => { pide = 0; mueve(); }); };
  /* si te paras con la pelota en el aire, termina el bote sola */
  const posa = () => { if (!$('#ini') || QUIETO || dedo || document.body.classList.contains('menu')) return; if (performance.now() < viaja) { quieto = setTimeout(posa, 320); return; } const q = scrollY / innerHeight; if (q < .12 || q > F2) return;
    const l = [0, ...TR.map((_, i) => sitio(i)), sitio(PAR.length)]; if (TR.some(r => q >= r[2] && q <= r[3])) return;
    const n = sentido > 0 ? l.find(x => x >= q) : l.filter(x => x <= q).pop(); if (n !== undefined && Math.abs(n - q) > .02) lleva(n, Math.min(2.2, .7 + Math.abs(n - q) * .9)); };
  addEventListener('scroll', () => { if (Math.abs(scrollY - antes) > 1) sentido = scrollY > antes ? 1 : -1; antes = scrollY; cuadro(); clearTimeout(quieto); quieto = setTimeout(posa, 320); }, { passive: true });
  addEventListener('wheel', () => { viaja = 0; }, { passive: true });
  addEventListener('touchstart', () => { dedo = true; viaja = 0; }, { passive: true }); ['touchend', 'touchcancel'].forEach(k => addEventListener(k, () => { dedo = false; clearTimeout(quieto); quieto = setTimeout(posa, 320); }, { passive: true }));
  addEventListener('resize', () => { if ($('#ini')) { pone(); MAPA?.resize(); ultQ = -1; } cuadro(); });
  /* la pelota del título bota mientras esperas arriba */
  const late = () => { if ($('#ini') && scrollY < innerHeight * T0 && !document.hidden) vuela(); requestAnimationFrame(late); }; if (!QUIETO) requestAnimationFrame(late);
  addEventListener('keydown', e => { if (!$('#ini') || !/^Arrow(Down|Up)$/.test(e.key)) return; e.preventDefault(); const q = scrollY / innerHeight, l = [0, ...TR.map((_, i) => sitio(i)), sitio(PAR.length)], n = e.key === 'ArrowDown' ? l.find(x => x > q + .1) : l.filter(x => x < q - .1).pop(); if (n !== undefined) lleva(n, 1.6); else if (e.key === 'ArrowDown') lleva(LARGO + 1, 1); });

  /* la página siguiente se abre desde donde has pulsado, igual que las fotos */
  addEventListener('pointerdown', e => { const s = document.documentElement.style; s.setProperty('--cx', e.clientX + 'px'); s.setProperty('--cy', e.clientY + 'px'); }, { passive: true });
  document.addEventListener('click', e => { const b = e.target.closest('[data-pa]'); if (b) lleva(sitio(+b.dataset.pa), 2); });

  /* después de pintar cada página */
  window.TRAS = p => {
    if (p === 'inicio') root.insertAdjacentHTML('beforeend', PIE()); ultQ = -1; abiertoAntes = -2;
    if (len) { len.resize(); len.scrollTo(scrollY, { immediate: true, force: true }); } mueve();
  };
};
