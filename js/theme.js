/* Farbschema vor dem ersten Zeichnen setzen: gemerkte Wahl, sonst Systemeinstellung.
   Eigene Datei statt Inline-Skript, weil die Content-Security-Policy (script-src 'self') Inline-Skripte blockiert. */
(function () {
  try {
    var t = localStorage.getItem('ke-theme') || (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', t);
  } catch (e) {}
})();
