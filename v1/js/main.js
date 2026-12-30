/* lokalnewww.pl v1. Bez JS i przy ograniczonym ruchu strona jest w pełni czytelna, tylko statyczna. */
(() => {
  const root = document.documentElement, $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  if (!window.gsap || !window.ScrollTrigger) root.classList.remove('live');
  const live = root.classList.contains('live');
  const top = $('.top'), burger = $('.burger'), menu = $('.nav');

  /* menu mobilne */
  const setMenu = open => { root.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); lenis && (open ? lenis.stop() : lenis.start()); };
  let lenis = null;
  burger.addEventListener('click', () => setMenu(!root.classList.contains('open')));
  menu.addEventListener('click', e => e.target.closest('a') && setMenu(false));
  addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('open')) { setMenu(false); burger.focus(); } });
  top.addEventListener('focusout', e => { if (root.classList.contains('open') && e.relatedTarget && !top.contains(e.relatedTarget)) setMenu(false); });
  matchMedia('(min-width:1024px)').addEventListener('change', e => e.matches && setMenu(false));

  /* pasek chowa się przy przewijaniu w dół */
  let last = scrollY;
  // nad kadrami projektów menu zostaje schowane, inaczej zasłaniałoby górę zdjęć
  const projs = $$('.proj'), overProj = () => projs.length && innerWidth > 767 && projs[0].getBoundingClientRect().top < 84 && projs.at(-1).getBoundingClientRect().bottom > 84;
  addEventListener('scroll', () => { const y = scrollY; if (Math.abs(y - last) > 6) { top.classList.toggle('up', y > 300 && (y > last || overProj())); last = y; } top.classList.toggle('stuck', y > 40); }, { passive: true });

  // zdjęcia pod maską nie ładują się leniwie same, więc wczytuję je, gdy się zbliżają
  const early = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    early.unobserve(e.target);
    (e.target.matches('img') ? [e.target] : $$('img', e.target)).forEach(p => { p.loading = 'eager'; });
  }), { rootMargin: '120% 0px' });
  $$('[data-mask]').forEach(e => early.observe(e));

  /* proces: okno po prawej pokazuje stan strony na danym kroku */
  const pw = $('.pw-big'), stepEls = $$('.steps ol > li');
  if (pw) {
    const u = $('.url', pw); let was = 0;
    const sync = () => { const m = innerHeight * .5; let n = 1; stepEls.forEach(li => { if (li.getBoundingClientRect().top < m) n = +li.dataset.s; }); if (n !== was) { was = n; pw.dataset.s = n; u.textContent = n > 4 ? u.dataset.b : u.dataset.a; } };
    sync(); addEventListener('scroll', sync, { passive: true }); addEventListener('resize', sync);
  }

  /* droga na stronie głównej: krok pojawia się, gdy linia do niego dojdzie */
  if (live) {
    let next = 0; const way = $$('.path li');
    const seen = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
      seen.unobserve(e.target); const t = Math.max(performance.now(), next); next = t + 500;
      setTimeout(() => { e.target.classList.remove('wait'); e.target.classList.add('go'); }, t - performance.now());
    }), { rootMargin: '0px 0px -18% 0px' });
    way.forEach(li => { li.classList.add('wait'); seen.observe(li); });
  }

  /* fotel: obrót od tyłu do przodu, raz, gdy sekcja wjedzie na ekran. Film kończy się dokładnie na zdjęciu, które pod nim leży.
     Jeśli nie zdąży się wczytać, zanim sekcja będzie widoczna, zostaje samo zdjęcie. */
  const turn = $('[data-turn]');
  if (turn && live && !(navigator.connection && navigator.connection.saveData)) {
    let ready = false, visible = false;
    const film = Object.assign(document.createElement('video'), { muted: true, playsInline: true, preload: 'auto', tabIndex: -1 });
    film.setAttribute('aria-hidden', 'true');
    const drop = () => { look.disconnect(); near.disconnect(); film.classList.add('off'); setTimeout(() => film.remove(), 400); };
    const near = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting) return; near.disconnect();
      film.src = turn.dataset.turn + (matchMedia('(max-width:1023px)').matches ? '-m' : '') + '.mp4'; turn.append(film);
      try { await film.play(); film.pause(); film.currentTime = 0; } catch { return drop(); } // np. tryb oszczędzania energii
      if (visible) return drop();
      ready = true; film.classList.add('on');
    }, { rootMargin: '250% 0px' });
    const look = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (!ready || e.intersectionRatio < .55) return;
      look.disconnect(); film.addEventListener('ended', drop, { once: true });
      film.play().catch(drop); setTimeout(drop, 9000);
    }, { threshold: [0, .55] });
    near.observe(turn); look.observe(turn);
  }

  /* usługi: zawsze otwarty dokładnie jeden punkt, otwartego nie da się zamknąć */
  $$('.acc').forEach(acc => {
    const all = $$('details', acc), mark = () => all.forEach(d => d.open ? d.firstElementChild.setAttribute('aria-disabled', 'true') : d.firstElementChild.removeAttribute('aria-disabled'));
    acc.addEventListener('click', e => {
      const s = e.target.closest('summary'); if (!s) return;
      if (s.parentElement.open) return e.preventDefault();
      all.forEach(d => { if (d !== s.parentElement) d.open = false; }); /* dla przeglądarek bez grupowania przez name */
    });
    all.forEach(d => d.addEventListener('toggle', mark)); mark();
  });

  /* formularz przygotowuje wiadomość w programie pocztowym, niczego nie wysyła sam */
  $$('[data-form]').forEach((f, n) => {
    const msg = { imie: 'Wpisz swoje imię.', email: 'Sprawdź adres e-mail. Powinien wyglądać jak nazwa@firma.pl.', wiadomosc: 'Napisz kilka słów o swoim projekcie.' };
    const text = el => el.name === 'email' && !el.value.trim() ? 'Wpisz adres e-mail, na który mam odpisać.' : msg[el.name];
    const check = el => {
      const ok = el.value.trim() && el.validity.valid, id = `blad-${n}-${el.name}`; let e = document.getElementById(id);
      if (ok) { e && e.remove(); el.removeAttribute('aria-invalid'); el.removeAttribute('aria-describedby'); }
      else if (e) e.textContent = text(el);
      else { e = Object.assign(document.createElement('span'), { id, className: 'err', textContent: text(el) }); el.after(e); el.setAttribute('aria-invalid', 'true'); el.setAttribute('aria-describedby', id); }
      return ok;
    };
    const fields = $$('input,textarea', f);
    fields.forEach(el => el.addEventListener('input', () => el.getAttribute('aria-invalid') && check(el)));
    f.addEventListener('submit', ev => {
      ev.preventDefault();
      const bad = fields.filter(el => !check(el)); if (bad.length) return bad[0].focus();
      const v = Object.fromEntries(new FormData(f));
      location.href = `mailto:kontakt@lokalnewww.pl?subject=${encodeURIComponent('Zapytanie o stronę: ' + v.imie)}&body=${encodeURIComponent(`${v.wiadomosc}\n\n${v.imie}\n${v.email}`)}`;
      $('[role=status]', f).textContent = 'Wiadomość czeka w Twoim programie pocztowym. Jeśli się nie otworzył, napisz na kontakt@lokalnewww.pl.';
    });
  });

  /* hero: kciuk na filmie przewija prawdziwą stronę.
     Film ma dwie połówki: u góry kolor, u dołu maskę przezroczystości. Rogi ekranu telefonu w każdej klatce są w media/dlon.json. */
  const hand = $('[data-hand]');
  if (hand && live && !(navigator.connection && navigator.connection.saveData)) startHand(hand).catch(() => hand.classList.remove('on'));
  async function startHand(box) {
    const W = 720, H = 960, SW = 390, SH = 897, FPS = 24;
    const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false });
    if (!gl) return;
    const video = Object.assign(document.createElement('video'), { muted: true, loop: true, playsInline: true, preload: 'auto', src: 'media/dlon.mp4' });
    const page = Object.assign(new Image(), { src: 'img/ekran-plywanie.webp', alt: '', decoding: 'async' });
    if (document.readyState !== 'complete') await new Promise(r => addEventListener('load', r, { once: true }));
    const [quads] = await Promise.all([fetch('media/dlon.json').then(r => r.json()), page.decode(), new Promise((r, j) => { video.oncanplaythrough = r; video.onerror = j; video.load(); })]);
    const scr = document.createElement('div'); scr.className = 'scr'; scr.append(page);
    [scr, canvas].forEach(e => e.setAttribute('aria-hidden', 'true')); box.append(scr, canvas);

    const prog = gl.createProgram(), sh = (t, src) => { const o = gl.createShader(t); gl.shaderSource(o, src); gl.compileShader(o); gl.attachShader(prog, o); };
    sh(gl.VERTEX_SHADER, 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}');
    sh(gl.FRAGMENT_SHADER, 'precision mediump float;varying vec2 v;uniform sampler2D t;void main(){float y=clamp(v.y,.001,.999)*.5;float a=texture2D(t,vec2(v.x,y+.5)).r;a=clamp((a-.03)/.94,0.,1.);gl_FragColor=vec4(min(texture2D(t,vec2(v.x,y)).rgb*1.018,vec3(a)),a);}');
    gl.linkProgram(prog); gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(prog, 0, 'p'); gl.vertexAttribPointer(gl.getAttribLocation(prog, 'p'), 2, gl.FLOAT, false, 0, 0);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(([k, v]) => gl.texParameteri(gl.TEXTURE_2D, k, v));

    // przewinięcie strony w trakcie jednego obiegu filmu: czas (s) i piksele, zgodnie z ruchem kciuka
    const T = [0, 1.47, 1.76, 2.06, 2.25, 2.55, 2.92, 3.02, 3.24, 3.53, 3.72, 4.05, 4.5, 5], S = [0, 0, 96, 425, 560, 715, 770, 770, 900, 1255, 1390, 1530, 1585, 1585];
    const m = T.map((_, i) => { if (!i || i === T.length - 1) return 0; const a = (S[i] - S[i - 1]) / (T[i] - T[i - 1]), b = (S[i + 1] - S[i]) / (T[i + 1] - T[i]); return a * b <= 0 ? 0 : 2 * a * b / (a + b); });
    const curve = t => { let i = T.findIndex(x => x > t) - 1; if (i < 0) i = T.length - 2; const h = T[i + 1] - T[i], u = Math.min(1, (t - T[i]) / h), u2 = u * u, u3 = u2 * u; return S[i] * (2 * u3 - 3 * u2 + 1) + m[i] * h * (u3 - 2 * u2 + u) + S[i + 1] * (3 * u2 - 2 * u3) + m[i + 1] * h * (u3 - u2); };
    const max = page.naturalHeight * SW / page.naturalWidth - (SH - 60), rounds = Math.ceil(max / S[S.length - 1]);
    const matrix = (q, k) => {
      const [a, b, c, d] = q.map(p => [p[0] * k, p[1] * k]), dx1 = b[0] - c[0], dx2 = d[0] - c[0], dy1 = b[1] - c[1], dy2 = d[1] - c[1], sx = a[0] - b[0] + c[0] - d[0], sy = a[1] - b[1] + c[1] - d[1];
      const D = dx1 * dy2 - dx2 * dy1, g = (sx * dy2 - dx2 * sy) / D, h = (dx1 * sy - sx * dy1) / D;
      return 'matrix3d(' + [(b[0] - a[0] + g * b[0]) / SW, (b[1] - a[1] + g * b[1]) / SW, 0, g / SW, (d[0] - a[0] + h * d[0]) / SH, (d[1] - a[1] + h * d[1]) / SH, 0, h / SH, 0, 0, 1, 0, a[0], a[1], 0, 1].map(n => +n.toFixed(8)).join(',') + ')';
    };
    let k = 1, round = 0, prev = 0;
    const size = () => { const w = box.clientWidth, d = Math.min(devicePixelRatio, 2); k = w / W; canvas.width = Math.round(w * d); canvas.height = Math.round(w * d * H / W); gl.viewport(0, 0, canvas.width, canvas.height); draw(prev); };
    const draw = t => {
      if (t < prev - 1) round = (round + 1) % rounds; prev = t;
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, video); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      scr.style.transform = matrix(quads[Math.min(quads.length - 1, Math.floor(t * FPS + .01))], k);
      page.style.transform = `translate3d(0,${-Math.min(max, round * S[S.length - 1] + curve(t)).toFixed(1)}px,0)`;
      page.style.opacity = round === rounds - 1 && t > 4.55 ? Math.max(0, 1 - (t - 4.55) / .4) : !round && t < .5 && box.dataset.looped ? Math.min(1, t / .45) : 1;
      if (round) box.dataset.looped = '1';
    };
    const frame = 'requestVideoFrameCallback' in video
      ? () => video.requestVideoFrameCallback((_, i) => { draw(i.mediaTime); frame(); })
      : () => requestAnimationFrame(() => { if (!video.paused) draw(video.currentTime); frame(); });

    // pauza: przycisk, zakładka w tle i telefon poza ekranem
    const icon = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`, btn = Object.assign(document.createElement('button'), { type: 'button', className: 'pause' });
    let stopped = false, seen = true;
    const label = () => { btn.innerHTML = icon(stopped ? 'M6 3.5v17l14-8.5z' : 'M6 4h4v16H6zM14 4h4v16h-4z'); btn.setAttribute('aria-label', stopped ? 'Włącz animację' : 'Zatrzymaj animację'); };
    const sync = () => stopped || !seen || document.hidden ? video.pause() : video.play().catch(() => {});
    btn.addEventListener('click', () => { stopped = !stopped; label(); sync(); });
    document.addEventListener('visibilitychange', sync);
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; sync(); }, { threshold: .1 }).observe(box);
    await video.play(); // gdy przeglądarka nie pozwoli (np. tryb oszczędzania energii), zostaje zdjęcie
    label(); box.parentNode.append(btn); frame(); size(); addEventListener('resize', size); box.classList.add('on');
  }

  if (!live) return;
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  if (window.Lenis && matchMedia('(pointer:fine)').matches) {
    lenis = new Lenis({ lerp: .11, anchors: true });
    lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
  }

  /* odsłanianie zdjęć */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
  // maska ma zerową widoczną powierzchnię, więc obserwujemy ramkę przez rootMargin i próg 0
  $$('[data-mask]').forEach(e => io.observe(e));

  /* hero: dłoń lekko opada, gdy strona odjeżdża */
  if (hand) gsap.fromTo(hand, { '--y': '0vh' }, { '--y': '12vh', ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true, invalidateOnRefresh: true } });

  /* projekty: poprzedni kadr cofa się, gdy najeżdża następny */
  gsap.matchMedia().add('(min-width:768px)', () => {
    $$('.proj').forEach((p, i, all) => { if (all[i + 1]) gsap.to($('figure', p), { scale: .93, ease: 'none', scrollTrigger: { trigger: all[i + 1], start: 'top 70%', end: 'top 5%', scrub: true } }); });
  });

  /* cyfry w procesie nabierają koloru */
  stepEls.forEach(li => gsap.fromTo($('.n', li), { '--on': 0 }, { '--on': 1, ease: 'none', scrollTrigger: { trigger: li, start: 'top 80%', end: 'top 40%', scrub: true } }));

  /* wypowiedź: słowa dochodzą do pełnego kontrastu */
  $$('[data-words]').forEach(p => {
    const walk = document.createTreeWalker(p, NodeFilter.SHOW_TEXT), nodes = []; while (walk.nextNode()) nodes.push(walk.currentNode);
    nodes.forEach(n => n.replaceWith(...n.data.split(/( +)/).filter(Boolean).map(w => /^ +$/.test(w) ? w : Object.assign(document.createElement('span'), { className: 'w', textContent: w }))));
    gsap.fromTo($$('.w', p), { opacity: .74 }, { opacity: 1, stagger: .3, duration: 1, ease: 'none', scrollTrigger: { trigger: p, start: 'top 78%', end: 'bottom 52%', scrub: .4 } });
  });
  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
})();
