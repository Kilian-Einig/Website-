/* Bewegung und Zeigerverhalten. Leitidee: die Kerbe aus dem Logo.
   1 Auftakt: das Logo ist ein Fenster und öffnet sich beim Scrollen zum ersten Projekt
   2 Abschnittswechsel: jede neue Fläche schiebt sich mit eingeschnittener Kerbe herein
   3 Parallax, Satz füllt sich, Bildwechsel zu den Arbeitsfeldern
   4 Zeiger: Hinweis auf Bildern, Vorschau an der Projektliste
   Seitenwechsel laufen über CSS (@view-transition), hier wird nur das Bild benannt. */
(function () {
  var root = document.documentElement, motion = root.classList.contains('motion');
  var fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var clamp = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };
  var mix = function (a, b, t) { return a + (b - a) * t; };
  var smooth = function (t) { return t * t * (3 - 2 * t); };
  var hd = $('#top');

  /* ---------- Auftakt ---------- */
  var op = $('#opener'), run = $('.op-run'), geo = null;
  var MARK = [[10, 10], [100, 10], [100, 40], [60, 60], [100, 80], [100, 110], [10, 110]];
  function measure() {
    if (!op) return;
    var W = op.clientWidth, H = op.clientHeight, words = $('.op-words', op);
    var top = hd.offsetHeight, bottom = words.offsetTop, room = bottom - top;
    var size = Math.min(room * .8, W * .7, 560);
    geo = { W: W, H: H, cy: top + room / 2, s0: size / 100, s1: Math.max(W / 2 / 24, H / 2 / 48) };
    op.style.setProperty('--cy', geo.cy + 'px');
    /* Bild im Fenster kleiner zeigen, aber immer so groß, dass es das Logo füllt */
    geo.z0 = Math.min(1, Math.max(size * 1.06 / H, size * .96 / W, .5));
    drawMark(progress());
  }
  function progress() { return motion && run ? clamp(scrollY / (run.offsetHeight * .74)) : 0; }
  function drawMark(p) {
    var e = smooth(p), s = geo.s0 * Math.pow(geo.s1 / geo.s0, e);
    var cx = geo.W / 2, cy = mix(geo.cy, geo.H / 2, e), fx = mix(55, 35, e);
    $('.op-mark', op).style.clipPath = p >= 1 ? 'none' : 'polygon(' + MARK.map(function (m) {
      return (cx + (m[0] - fx) * s).toFixed(1) + 'px ' + (cy + (m[1] - 60) * s).toFixed(1) + 'px';
    }).join(',') + ')';
    /* Das Bild wächst mindestens so schnell wie das Fenster, damit nie ein Rand frei liegt */
    var h = Math.max(Math.min(50 * s, cy), Math.min(50 * s, geo.H - cy)), w = Math.min((100 - fx) * s, cx);
    var z = Math.max(mix(geo.z0, 1, e), h * 2.02 / geo.H, w * 2.02 / geo.W);
    $('.op-pics', op).style.transform = 'translate(' + (Math.max(0, z * cx - w) * .95 * (1 - e)).toFixed(1) + 'px,' + (cy - geo.H / 2).toFixed(1) + 'px) scale(' + z.toFixed(4) + ')';
    op.style.setProperty('--weg', clamp(p * 3).toFixed(3));
    op.classList.toggle('open', p > .86);
    op.dataset.tone = p > .8 ? 'foto' : '';
  }
  if (op) {
    var pics = $$('.op-pic', op), words = $$('.wd', op), cur = -1, tour = [], used = false;
    var show = function (k) {
      if (k === cur) return;
      pics.forEach(function (p, i) { p.classList.toggle('prev', i === cur); p.classList.remove('cur'); });
      pics[k].offsetWidth; pics[k].classList.add('cur'); cur = k;
      words.forEach(function (w, i) { w.classList.toggle('an', i === k); });
    };
    var stop = function () { used = true; tour.forEach(clearTimeout); };
    /* Einmal durch die drei Disziplinen, dann bleibt das erste Projekt stehen */
    if (motion) [[1, 1500], [0, 3700], [2, 5700], [1, 7700]].forEach(function (x) { tour.push(setTimeout(function () { show(x[0]); }, x[1])); });
    else show(1);
    words.forEach(function (w, i) {
      var go = function () { if (progress() < .05) { stop(); show(i); } };
      w.addEventListener('pointerenter', go); w.addEventListener('pointerdown', go);
    });
    addEventListener('scroll', function () { if (scrollY > 24 && (!used || cur !== 1)) { stop(); show(1); } }, { passive: true });
    var hit = $('.panel-hit', op);
    hit.addEventListener('focus', function () { if (motion && !op.classList.contains('open')) to(run.offsetHeight * .8); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    measure();
  }
  function to(y) { if (window.__lenis) window.__lenis.scrollTo(y); else scrollTo(0, y); }

  /* ---------- Alles, was am Scrollen hängt ---------- */
  var panels = $$('.panel'), kerben = $$('[data-kerbe]'), tones = $$('[data-tone]');
  var satz = $$('#zitat span'), drift = $$('[data-drift]'), lastY = scrollY, queued = false;
  function tick() {
    queued = false;
    var vh = innerHeight, y = scrollY;
    if (motion) {
      if (geo && y < vh * 3) drawMark(progress());
      kerben.forEach(function (k) {
        var t = clamp(k.getBoundingClientRect().top / vh);
        k.style.setProperty('--k', (smooth(clamp(t / .7)) * Math.min(vh * .3, innerWidth * .42)).toFixed(1) + 'px');
        k.style.setProperty('--rein', t.toFixed(4));
      });
      /* Die Fläche darunter tritt zurück, während die nächste darüberfährt */
      panels.forEach(function (p) {
        var n = p.nextElementSibling;
        while (n && !n.classList.contains('panel')) n = n.nextElementSibling;
        n = n || (p.parentNode.classList.contains('stack') ? p.parentNode.nextElementSibling : null);
        p.style.setProperty('--raus', n ? (1 - clamp(n.getBoundingClientRect().top / vh)).toFixed(4) : 0);
      });
      drift.forEach(function (d) {
        var r = d.getBoundingClientRect(); if (r.bottom < -200 || r.top > vh + 200) return;
        d.style.setProperty('--drift', ((r.top + r.height / 2 - vh / 2) / vh).toFixed(4));
      });
      if (satz.length) {
        var r = $('#zitat').getBoundingClientRect(), q = clamp((vh * .82 - r.top) / (vh * .4 + r.height)) * (satz.length + 1);
        satz.forEach(function (s, i) { s.style.opacity = mix(.16, 1, clamp(q - i)).toFixed(3); });
      }
    }
    /* Kopfleiste: Farbe nach Untergrund; verschwindet beim Runter-, kommt beim Hochscrollen */
    if (hd) {
      var tone = '';
      tones.forEach(function (t) { var b = t.getBoundingClientRect(); if (b.top <= 36 && b.bottom > 36) tone = t.dataset.tone; });
      hd.dataset.ton = tone;
      hd.classList.toggle('scrolled', y > 8 && !tone);
      if (Math.abs(y - lastY) > 4) { hd.classList.toggle('weg', y > lastY && y > 160 && !hd.contains(document.activeElement)); lastY = y; }
    }
  }
  function ask() { if (!queued) { queued = true; requestAnimationFrame(tick); } }
  addEventListener('scroll', ask, { passive: true });
  var lastW = innerWidth;
  addEventListener('resize', function () { if (geo && (innerWidth !== lastW || fine)) { lastW = innerWidth; measure(); } ask(); });
  addEventListener('load', ask); addEventListener('pageshow', ask);
  if (hd) hd.addEventListener('focusin', function () { hd.classList.remove('weg'); });
  tick();

  /* Projekttitel steigen auf, sobald ihre Fläche angekommen ist */
  if ('IntersectionObserver' in window) {
    var pIO = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) e.target.classList.add('da'); }); }, { threshold: .55 });
    panels.forEach(function (p) { pIO.observe(p); });
    /* Arbeitsfelder: das Bild links folgt dem Feld in der Bildschirmmitte */
    var media = $$('.ar-media img'), felder = $$('.feld');
    var fIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var k = felder.indexOf(e.target);
        felder.forEach(function (f, i) { f.classList.toggle('an', i === k); });
        media.forEach(function (m, i) { m.classList.toggle('an', i <= k); });
      });
    }, { rootMargin: '-45% 0px -54% 0px' });
    felder.forEach(function (f) { fIO.observe(f); });
  } else panels.forEach(function (p) { p.classList.add('da'); });

  /* ---------- Zeiger ---------- */
  if (fine) {
    var tag = document.createElement('div'), peek = document.createElement('div');
    tag.className = 'zeiger'; peek.className = 'peek';
    tag.setAttribute('aria-hidden', 'true'); peek.setAttribute('aria-hidden', 'true');
    document.body.appendChild(peek); document.body.appendChild(tag);
    $$('.zeile').forEach(function (z, i) {
      var im = new Image(); im.alt = '';
      var lade = function () { if (!im.src) im.src = z.dataset.bild; };
      if (document.readyState === 'complete') lade(); else addEventListener('load', lade); im.style.objectFit = z.dataset.fit || 'cover'; peek.appendChild(im);
      z.addEventListener('pointerenter', function () { $$('img', peek).forEach(function (x, k) { x.classList.toggle('an', k === i); }); peek.classList.add('an'); });
      z.addEventListener('pointerleave', function () { peek.classList.remove('an'); });
    });
    var mx = 0, my = 0, x = 0, yy = 0, px = 0, py = 0, on = false, going = false;
    var follow = function () {
      var a = motion ? .2 : 1, b = motion ? .11 : 1;
      x += (mx - x) * a; yy += (my - yy) * a; px += (mx - px) * b; py += (my - py) * b;
      tag.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + yy.toFixed(1) + 'px,0)';
      peek.style.transform = 'translate3d(' + px.toFixed(1) + 'px,' + py.toFixed(1) + 'px,0) rotate(' + Math.max(-6, Math.min(6, (mx - px) * .03)).toFixed(2) + 'deg)';
      going = Math.abs(mx - px) + Math.abs(my - py) > .4; if (going) requestAnimationFrame(follow);
    };
    var probe = function (t) {
      var h = t && t.closest && t.closest('[data-zeiger]');
      if (h) tag.textContent = h.dataset.zeiger;
      tag.classList.toggle('an', !!h);
    };
    addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      mx = e.clientX; my = e.clientY;
      if (!on) { on = true; x = px = mx; yy = py = my; }
      probe(e.target);
      if (!going) { going = true; requestAnimationFrame(follow); }
    }, { passive: true });
    addEventListener('scroll', function () { if (on) { var t = document.elementFromPoint(mx, my); probe(t); if (!t || !t.closest('.zeile')) peek.classList.remove('an'); } }, { passive: true });
    document.addEventListener('pointerleave', function () { tag.classList.remove('an'); peek.classList.remove('an'); });
  }

  /* ---------- Menü auf kleinen Bildschirmen ---------- */
  var nav = $('.nav-in'), list = $('.nav .links ul');
  if (nav && list) {
    var b = document.createElement('button'), m = document.createElement('dialog');
    b.type = 'button'; b.className = 'menu-auf'; b.textContent = 'Menü'; b.setAttribute('aria-haspopup', 'dialog');
    m.className = 'menu'; m.setAttribute('aria-label', 'Menü');
    m.innerHTML = '<button type="button" class="menu-zu">Schließen</button><ul>' + list.innerHTML + '</ul>';
    nav.appendChild(b); document.body.appendChild(m);
    b.addEventListener('click', function () { m.showModal(); if (window.__lenis) window.__lenis.stop(); });
    m.addEventListener('close', function () { if (window.__lenis) window.__lenis.start(); });
    m.addEventListener('click', function (e) { if (e.target.closest('a, .menu-zu')) m.close(); }, true);
  }

  /* ---------- E-Mail-Adresse kopieren ---------- */
  var cp = $('#kopieren');
  if (cp && navigator.clipboard) {
    cp.hidden = false;
    cp.addEventListener('click', function () {
      navigator.clipboard.writeText(window.SITE.email).then(function () {
        cp.textContent = 'Kopiert'; setTimeout(function () { cp.textContent = 'Adresse kopieren'; }, 1800);
      }, function () { cp.textContent = window.SITE.email; });
    });
  }

  /* ---------- Seitenwechsel: das angeklickte Bild wächst zum Kopfbild des Projekts ---------- */
  var kopf = $('.pp-kopf, .konfig');
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="projekt"]:not([href^="projekte"])');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    var im = a.classList.contains('panel-hit') ? a.parentNode : (a.classList.contains('panel') ? a : $('.tile-ph', a));
    if (im) im.style.viewTransitionName = 'projektbild';
  });
  /* Das alte Kopfbild gehört zur alten Seite, sonst läge es beim Wechsel über der neuen */
  addEventListener('pageswap', function () { if (kopf) kopf.style.viewTransitionName = 'none'; });
  addEventListener('pageshow', function (e) {
    if (!e.persisted) return;
    $$('[style*="view-transition-name"]').forEach(function (x) { x.style.viewTransitionName = ''; });
  });
})();
