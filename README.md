# kilianeinig.de

Portfolio von Kilian Einig: Innenarchitektur, Produktdesign, Mechatronik.
Reines HTML, CSS und JavaScript, ohne Build-Schritt und ohne fremde Server.

**Gültig ist immer der Zweig `master`.** Er entspricht der Live-Seite. Alle anderen Zweige sind Entwürfe.

## Wo finde ich was?

| Ich möchte … | Datei |
|---|---|
| Texte, Projekte, Reihenfolge oder Bilder ändern | `js/data.js` |
| Bilder ablegen | `img/<projekt>/` |
| Aussehen ändern | `css/style.css` |
| Bewegung und Übergänge ändern | `js/szene.js` |
| Aufbau der Startseite ändern | `index.html` |
| Aufbau aller Projektseiten ändern | `projekt.html` (Vorlage) |
| Impressum oder Datenschutz ändern | `impressum.html`, `datenschutz.html` |

## Ordner

```
index.html              Startseite
projekte.html           Übersicht aller Projekte mit Filter
projekt.html            Vorlage der Projektseiten
projekt-<id>.html       erzeugt aus der Vorlage, nicht von Hand ändern
impressum.html, datenschutz.html

css/style.css           alle Stile
js/data.js              alle Inhalte
js/main.js              baut die Seiten aus data.js, Katalog, Großansicht
js/szene.js             Bewegung: Logo-Fenster, Kerbe, Parallax, Zeiger, Menü
js/theme.js             helles oder dunkles Design vor dem ersten Bild
js/lmp01.js, lmp02.js   Lamellen-Simulation und Lichtkonfigurator
js/dims.js              Bildmaße, damit beim Laden nichts springt
js/seiten.js            Liste der Projektseiten, erzeugt
js/vendor/              fremde Bibliothek (Lenis, weiches Scrollen)

img/<projekt>/          Bilder je Projekt, Ordnername = id in data.js
img/person/             Porträt
img/icons/              Favicon und App-Symbole
img/og/                 Vorschaubilder für geteilte Links, erzeugt
fonts/                  Space Grotesk mit Lizenz

tools/                  Skript für Projektseiten, Sitemap und Linkvorschau
social/                 Instagram-Reel und seine Quelle
archiv/                 Bilder, die die Website nicht verwendet
```

`archiv/`, `social/` und `tools/` werden nicht veröffentlicht (siehe `.vercelignore`).

## Ein Projekt hinzufügen

1. Bilder als WebP in `img/<id>/` legen, zum Beispiel `img/dorn5/`.
2. In `js/data.js` einen Eintrag unter `projekte` ergänzen, am besten einen bestehenden kopieren.
   - `gross`: bildschirmfüllendes Foto (`hell: true` für dunkle Schrift auf hellem Bild)
   - `rahmen`: Ausschnitt für die Übersicht
   - `kopf`: nur nötig, wenn die Projektseite mit einem anderen Foto beginnen soll
3. Soll es groß auf die Startseite, die `id` in `startseite` eintragen.
4. `node tools/projektseiten.js` ausführen.
5. Optional die Bildmaße in `js/dims.js` ergänzen.

## Lokal ansehen

```bash
python3 -m http.server 8231
```

Danach `http://localhost:8231` öffnen.

## Gut zu wissen

- Vor jeder Arbeit `git pull` ausführen, damit niemand auf einem alten Stand weiterbaut.
- `vercel.json` erlaubt nur Skripte aus eigenen Dateien. Skripte direkt im HTML werden live blockiert.
- Wer im System „Bewegung reduzieren“ eingestellt hat, sieht die Seite ohne Animationen.
