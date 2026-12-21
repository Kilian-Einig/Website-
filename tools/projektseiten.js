/* Erzeugt aus js/data.js für jedes Projekt eine eigene Seite projekt-<id>.html mit Titel,
   Beschreibung und Vorschaubild, damit geteilte Links (WhatsApp, Instagram, iMessage …)
   eine richtige Vorschau zeigen. Diese Dienste führen kein JavaScript aus und lesen nur das HTML.

   Aufruf, nachdem ein Projekt in data.js ergänzt oder geändert wurde:
     node tools/projektseiten.js            Seiten, js/seiten.js und sitemap.xml; fehlende Vorschaubilder
     node tools/projektseiten.js --bilder   zusätzlich alle Vorschaubilder neu (z. B. nach neuem Ausschnitt)

   Die Vorschaubilder (img/og/<id>.jpg, 1200 × 630) entstehen mit Playwright aus dem Ausschnitt
   in "rahmen". Ohne Playwright bleiben sie unverändert.
   Die Seiten sind Kopien von projekt.html: Der Block zwischen <!-- meta:start und <!-- meta:end -->
   wird pro Projekt ersetzt. Änderungen am Aufbau also in projekt.html machen, dann dieses Skript laufen lassen. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');

const ROOT = path.join(__dirname, '..');
const SITE_URL = 'https://kilianeinig.de/';
const OG_W = 1200, OG_H = 630;
const alleBilder = process.argv.includes('--bilder');

const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'js/data.js'), 'utf8'), ctx);
const S = ctx.window.SITE;

const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const seite = id => 'projekt-' + id + '.html';

/* Beschreibung für Suchmaschinen: ganze Sätze vom Anfang des Projekttexts, höchstens 160 Zeichen */
function beschreibung(p) {
  const text = [].concat(p.text)[0] || p.kurz;
  const saetze = text.split(/(?<=[.!?])\s+(?=[A-ZÄÖÜ„])/);
  let out = '';
  for (const s of saetze) { if ((out + ' ' + s).trim().length > 160) break; out = (out + ' ' + s).trim(); }
  if (!out) out = text.slice(0, 157).replace(/\s+\S*$/, '') + ' …';
  return out;
}

function meta(p) {
  const titel = p.titel + ' · Kilian Einig', adr = SITE_URL + seite(p.id), bild = SITE_URL + 'img/og/' + p.id + '.jpg';
  return [
    '<!-- meta:start  Erzeugt von tools/projektseiten.js aus js/data.js. Nicht von Hand ändern. -->',
    '<title>' + esc(titel) + '</title>',
    '<meta name="description" content="' + esc(beschreibung(p)) + '">',
    '<link rel="canonical" href="' + adr + '">',
    '<meta name="author" content="Kilian Einig">',
    '<meta property="og:type" content="website">',
    '<meta property="og:title" content="' + esc(titel) + '">',
    '<meta property="og:description" content="' + esc(p.kurz) + '">',
    '<meta property="og:url" content="' + adr + '">',
    '<meta property="og:site_name" content="Kilian Einig">',
    '<meta property="og:locale" content="de_DE">',
    '<meta property="og:image" content="' + bild + '">',
    '<meta property="og:image:width" content="' + OG_W + '">',
    '<meta property="og:image:height" content="' + OG_H + '">',
    '<meta property="og:image:type" content="image/jpeg">',
    '<meta property="og:image:alt" content="' + esc(p.bildAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image">',
    '<meta name="twitter:title" content="' + esc(titel) + '">',
    '<meta name="twitter:description" content="' + esc(p.kurz) + '">',
    '<meta name="twitter:image" content="' + bild + '">',
    '<!-- meta:end -->'
  ].join('\n');
}

/* 1. Projektseiten */
const vorlage = fs.readFileSync(path.join(ROOT, 'projekt.html'), 'utf8');
const BLOCK = /<!-- meta:start[\s\S]*?<!-- meta:end -->/;
const BODY = '<body data-page="projekt">';
if (!BLOCK.test(vorlage) || !vorlage.includes(BODY)) throw new Error('projekt.html: meta-Block oder <body data-page="projekt"> fehlt');
const ids = S.projekte.map(p => p.id);
for (const p of S.projekte) {
  const html = vorlage.replace(BLOCK, () => meta(p)).replace(BODY, '<body data-page="projekt" data-id="' + esc(p.id) + '">');
  fs.writeFileSync(path.join(ROOT, seite(p.id)), html);
}
/* Seiten von Projekten, die es nicht mehr gibt, entfernen */
for (const f of fs.readdirSync(ROOT)) {
  const m = /^projekt-(.+)\.html$/.exec(f);
  if (m && !ids.includes(m[1])) { fs.unlinkSync(path.join(ROOT, f)); console.log('entfernt', f); }
}

/* 2. Liste der Seiten für main.js */
fs.writeFileSync(path.join(ROOT, 'js/seiten.js'),
  '/* Projekte mit eigener Seite projekt-<id>.html (automatisch erzeugt von tools/projektseiten.js) */\n' +
  'window.SEITEN = ' + JSON.stringify(ids) + ';\n');

/* 3. Sitemap */
const heute = new Date().toISOString().slice(0, 10);
const eintrag = (loc, prio) => '  <url><loc>' + SITE_URL + loc + '</loc><lastmod>' + heute + '</lastmod><priority>' + prio + '</priority></url>';
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  eintrag('', '1.0'), eintrag('projekte.html', '0.8')
].concat(ids.map(id => eintrag(seite(id), '0.7')), ['</urlset>', '']).join('\n'));

console.log(ids.length + ' Projektseiten, js/seiten.js und sitemap.xml geschrieben.');

/* 4. Vorschaubilder */
(async () => {
  const ogDir = path.join(ROOT, 'img/og');
  fs.mkdirSync(ogDir, { recursive: true });
  const offen = S.projekte.filter(p => alleBilder || !fs.existsSync(path.join(ogDir, p.id + '.jpg')));
  if (!offen.length) return;
  let chromium;
  try { ({ chromium } = require('playwright')); } catch (e) {
    console.log('Playwright fehlt, Vorschaubilder nicht erzeugt für: ' + offen.map(p => p.id).join(', '));
    return;
  }
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: OG_W, height: OG_H } });
  for (const p of offen) {
    /* Breit erweiterte Titelbilder (bildWeit) passen besser ins Querformat als der 3:2-Ausschnitt */
    const r = p.bildWeit ? { src: p.bild } : (p.rahmen || { src: p.bild });
    const daten = 'data:image/' + path.extname(r.src).slice(1).replace('jpg', 'jpeg') + ';base64,' + fs.readFileSync(path.join(ROOT, r.src)).toString('base64');
    await page.setContent('<html><body style="margin:0;background:' + (r.bg || '#F0F0F0') + '">' +
      '<img src="' + daten + '" style="display:block;width:' + OG_W + 'px;height:' + OG_H + 'px;object-fit:' + (r.fit || 'cover') + ';object-position:' + (r.pos || '50% 50%') + '"></body></html>');
    await page.waitForFunction(() => document.images[0].complete && document.images[0].naturalWidth > 0);
    /* Eingepasste Renderings: Fläche daneben setzt den Hintergrund des Bildes fort (oben, Mitte, unten
       am linken Bildrand abgetastet), damit keine Kante zwischen Bild und Fläche sichtbar wird */
    if (r.fit === 'contain') await page.evaluate(() => {
      const im = document.images[0], c = document.createElement('canvas');
      c.width = im.naturalWidth; c.height = im.naturalHeight;
      const g = c.getContext('2d'); g.drawImage(im, 0, 0);
      const farbe = y => { const d = g.getImageData(1, Math.min(c.height - 2, Math.max(1, y)), 1, 1).data; return 'rgb(' + d[0] + ',' + d[1] + ',' + d[2] + ')'; };
      document.body.style.background = 'linear-gradient(' + farbe(1) + ',' + farbe(c.height / 2) + ',' + farbe(c.height - 2) + ')';
    });
    await page.screenshot({ path: path.join(ogDir, p.id + '.jpg'), type: 'jpeg', quality: 84 });
    console.log('Vorschaubild', 'img/og/' + p.id + '.jpg');
  }
  await browser.close();
})();
