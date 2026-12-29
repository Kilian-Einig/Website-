/* Farbschema vor dem ersten Zeichnen setzen: gemerkte Wahl, sonst Systemeinstellung.
   Eigene Datei statt Inline-Skript, weil die Content-Security-Policy (script-src 'self') Inline-Skripte blockiert. */
(function () {
  var r = document.documentElement;
  r.classList.add('js');
  /* .motion schaltet alle Bewegungen frei, nur wenn das System sie nicht reduziert haben will */
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) r.classList.add('motion');
  try {
    var t = localStorage.getItem('ke-theme') || (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', t);
  } catch (e) {}
})();
