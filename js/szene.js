/* Feinschliff: ergänzt Bewegung, ändert nichts am Aufbau. Ohne diese Datei läuft die Seite genauso.
   1 Parallax in den großen Bildern, Logo und Kontaktband reagieren aufs Scrollen, Zitat füllt sich
   2 Seitenwechsel: das angeklickte Projektbild wächst zum Titelbild (Rest in style.css, @view-transition)
   3 Hinweis am Mauszeiger
   4 Großansicht: vor und zurück mit Knöpfen, Pfeiltasten und Wischen */
(function () {
  var motion = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var clamp = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };

  /* ---------- 1 Scrollen ---------- */
  if (motion) {
    /* Eingepasste Zeichnungen (contain) bleiben ruhig, sonst würden sie angeschnitten */
    var drift = $$('.big-ph, .about figure').filter(function (d) { var i = $('img', d); return i && i.style.objectFit !== 'contain'; });
    drift.forEach(function (d) { d.classList.add('drift'); });
    var mark = $('.mark-wrap'), contact = $('.contact'), quote = $('.quote p'), worte = [], queued = false;
    if (quote) {
      quote.innerHTML = quote.innerHTML.split(' ').map(function (w) { return '<span>' + w + '</span>'; }).join(' ');
      worte = $$('span', quote);
    }
    var tick = function () {
      queued = false;
      var vh = innerHeight;
      if (mark && scrollY < vh * 1.2) mark.style.setProperty('--weg', clamp(scrollY / (vh * .8)).toFixed(3));
      drift.forEach(function (d) {
        var r = d.getBoundingClientRect(); if (r.bottom < -100 || r.top > vh + 100) return;
        d.style.setProperty('--drift', Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / vh)).toFixed(4));
      });
      if (contact) contact.style.setProperty('--rein', clamp((contact.getBoundingClientRect().top - vh * .35) / (vh * .65)).toFixed(4));
      if (worte.length) {
        var q = quote.getBoundingClientRect(), t = clamp((vh * .85 - q.top) / (vh * .35 + q.height)) * (worte.length + 1);
        worte.forEach(function (w, i) { w.style.opacity = (.25 + .75 * clamp(t - i)).toFixed(3); });
      }
    };
    var ask = function () { if (!queued) { queued = true; requestAnimationFrame(tick); } };
    addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); addEventListener('load', ask);
    tick();
  }

  /* ---------- 2 Seitenwechsel ---------- */
  var kopf = $('.pp-hero, .konfig');
  if (kopf) kopf.style.viewTransitionName = 'projektbild';
  addEventListener('pagereveal', function (e) {
    if (!e.viewTransition) return;
    document.documentElement.classList.add('kommt');
    e.viewTransition.finished.then(function () { document.documentElement.classList.remove('kommt'); if (kopf) kopf.style.viewTransitionName = 'none'; });
  });
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a.big, a.tile');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    var ph = $('.big-ph, .tile-ph', a); if (ph) ph.style.viewTransitionName = 'projektbild';
  });
  /* Das alte Titelbild darf beim Weiterblättern nicht über der neuen Seite liegen */
  addEventListener('pageswap', function () { if (kopf) kopf.style.viewTransitionName = 'none'; });
  addEventListener('pageshow', function (e) {
    if (e.persisted) $$('.big-ph, .tile-ph').forEach(function (x) { x.style.viewTransitionName = ''; });
  });

  /* ---------- 3 Zeiger ---------- */
  if (fine) {
    var tag = document.createElement('div'), label = document.createElement('span');
    tag.className = 'zeiger'; tag.setAttribute('aria-hidden', 'true'); tag.appendChild(label); document.body.appendChild(tag);
    var mx = 0, my = 0, x = 0, y = 0, on = false, going = false;
    var follow = function () {
      var a = motion ? .22 : 1; x += (mx - x) * a; y += (my - y) * a;
      tag.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)';
      going = Math.abs(mx - x) + Math.abs(my - y) > .4; if (going) requestAnimationFrame(follow);
    };
    var probe = function (t) {
      var h = t && t.closest && t.closest('.big-ph, .tile-ph, .zoom');
      if (h) label.textContent = h.classList.contains('zoom') ? 'Vergrößern' : 'Ansehen';
      tag.classList.toggle('an', !!h);
    };
    addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      mx = e.clientX; my = e.clientY; if (!on) { on = true; x = mx; y = my; }
      probe(e.target); if (!going) { going = true; requestAnimationFrame(follow); }
    }, { passive: true });
    addEventListener('scroll', function () { if (on) probe(document.elementFromPoint(mx, my)); }, { passive: true });
    document.documentElement.addEventListener('pointerleave', function () { tag.classList.remove('an'); });
  }

  /* ---------- 4 Großansicht ---------- */
  var lb = $('#lb'), zooms = $$('.zoom');
  if (lb && zooms.length > 1) {
    var k = 0, nav = document.createElement('div'); nav.className = 'lb-nav';
    nav.innerHTML = '<button type="button" aria-label="Vorheriges Bild">←</button><button type="button" aria-label="Nächstes Bild">→</button><span aria-live="polite"></span>';
    lb.appendChild(nav);
    var zahl = function () { $('span', nav).textContent = (k + 1) + ' / ' + zooms.length; };
    var geh = function (d) {
      k = (k + d + zooms.length) % zooms.length;
      var im = $('img', zooms[k]), gross = $('img', lb);
      gross.src = im.src; gross.alt = im.alt; $('p', lb).textContent = im.alt; zahl();
    };
    zooms.forEach(function (z, i) { z.addEventListener('click', function () { k = i; zahl(); }); });
    nav.children[0].addEventListener('click', function () { geh(-1); });
    nav.children[1].addEventListener('click', function () { geh(1); });
    lb.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') geh(-1); if (e.key === 'ArrowRight') geh(1); });
    var sx = null;
    lb.addEventListener('touchstart', function (e) { sx = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
    lb.addEventListener('touchend', function (e) { if (sx === null) return; var d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 50) geh(d < 0 ? 1 : -1); }, { passive: true });
  }
})();
