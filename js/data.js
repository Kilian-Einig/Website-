/* ============================================================
   Inhalte der Website. Alles, was sich ändert, steht hier.
   Neues Projekt: einen Eintrag in "projekte" ergänzen. "gross" ist das bildschirmfüllende Foto
   (hell: true = dunkle Schrift auf hellem Bild), "kopf" ein abweichendes Kopfbild der Projektseite.
   Die Reihenfolge hier ist die Reihenfolge auf der Seite.
   Danach: node tools/projektseiten.js  (eigene Projektseite mit Linkvorschau,
   Vorschaubild und Sitemap). Ohne diesen Schritt läuft das Projekt über projekt.html?id=….
   ============================================================ */
window.SITE = {
  name: "Kilian Einig",
  ort: "Mainz / Antwerpen",
  email: "kilianeinig@gmx.de",
  instagram: { name: "@kilian.einig", url: "https://www.instagram.com/kilian.einig/" },
  stand: "Oktober 2026",



  projekte: [
    {
      id: "woven",
      gross: { src: "img/woven/detail.webp", pos: "50% 40%" },   // bildschirmfüllend auf der Startseite
      kopf: { src: "img/woven/hero.webp", pos: "50% 90%" },      // Kopfbild der Projektseite, falls anders als "gross"
      rahmen: { src: "img/woven/hero.webp", pos: "50% 88%" },   // einheitlicher 3:2-Ausschnitt für Auftakt und Projektübersicht
      farbe: "#F2557A",   // Kastenfarbe im Laufband und im Intro, aus dem Projektfoto
      titel: "Woven",
      art: "Möbel",
      stand: "Realisiert",
      kurz: "Stuhl aus alten Messebauplanen und Stahl.",
      text: [
        "Woven ist ein Loungemöbel aus recycelten Messebauplanen. Passend zum Projektthema „Graphics Go 3D“ entsteht aus alten Plänen eine dreidimensionale, grafische Sitzfläche: Die Textilstreifen sind im Sitzbereich verwebt und werden abwechselnd nach oben und unten verlaufend in das selbst geschweißte Stahlgestell gespannt.",
        "Über Klettverschlüsse lässt sich die Sitzfläche austauschen und nachspannen, mit Watte befüllt wird sie bequemer. Die optische Wirkung der gespannten, verwebten Streifen trägt das dezente Metallgestell.",
        "Die Auseinandersetzung mit Entwurf, Material, Konstruktion und Umsetzung, mit allen Iterationen und Rückschlägen, hat mir gezeigt, wie essenziell der Dialog zwischen Gestaltung und angewandter Technik ist. Die Verbindung aus Designentscheidung und konstruktiver Logik ist hier keine Ergänzung, sondern der Kern des Projekts."
      ],
      fakten: [["Material", "Messebauplanen, Stahl, Klett, Watte"], ["Thema", "Graphics Go 3D"]],
      bild: "img/woven/hero.webp", fokus: "50% 70%",
      bildAlt: "Zwei Woven Loungesessel in Pink und Schwarz, eine Person geht unscharf vorbei",
      zweitbild: "img/woven/detail.webp",
      schritte: [
        ["img/woven/schritt-1-gestell.webp", "Gestell", "Ein reduziertes Metallgestell, selbst geschweißt. Es trägt, ohne sich in den Vordergrund zu stellen."],
        ["img/woven/schritt-2-weben.webp", "Weben", "Die Textilstreifen werden im Sitzbereich verwebt und abwechselnd nach oben und unten in das Gestell gespannt."],
        ["img/woven/schritt-3-sitzen.webp", "Sitzen", "Mit Watte gefüllt und per Klett fixiert, lässt sich die Sitzfläche austauschen und nachspannen."]
      ],
      galerie: [
        ["img/woven/detail.webp", "Gewebte Sitzfläche und schwarzes Stahlgestell"],
        ["img/woven/polster.webp", "Gepolsterte Streifen in Pink, Orange und Mint"]
      ]
    },
    {
      id: "lmp01",
      gross: { src: "img/lmp01/hero.webp", pos: "50% 50%" },
      rahmen: { src: "img/lmp01/hero.webp", pos: "50% 50%" },   // einheitlicher 3:2-Ausschnitt für Auftakt und Projektübersicht
      farbe: "#E8892A",   // Kastenfarbe im Laufband und im Intro, aus dem Projektfoto
      titel: "LMP 01",
      art: "Licht",
      stand: "Realisiert",
      interaktiv: "lamellen",
      kurz: "Lichtinstallation mit eigener Steuerung.",
      text: [
        "LMP 01 begreift Licht als konstruktives, räumbildendes Element. Ich verstehe Licht nicht als dekoratives Ausstattungselement, sondern als Mittel, das Raum formt und strukturiert. Deshalb ist die Arbeit keine klassische Leuchte, sondern eine Installation, die eigenständig wirkt und Bereiche ordnet.",
        "Ein linearer Träger fasst vertikale Acryl-Lamellen zu einer klar gegliederten Reihe zusammen. Sie funktionieren wie Lamellen, ohne den Raum zu schließen, sondern staffeln ihn, erzeugen Überlagerungen und eröffnen je nach Blickwinkel unterschiedliche Durchsichten. Mit der Bewegung der Betrachtenden verändern sich Konturen und Transparenzen.",
        "Die Lichtquelle bleibt unsichtbar. Sichtbar wird das Licht erst im Material selbst, das es aufnimmt, streut und räumlich erfahrbar macht, so entsteht keine punktuelle Beleuchtung, sondern eine ruhige, gleichmäßige Präsenz im Raum.",
        "Die Leuchte reagiert auf Klang, lässt sich per App steuern und in verschiedenen Modi betreiben, die LEDs schalten nacheinander ein oder aus. Die Technik arbeitet im Hintergrund und tritt gestalterisch nicht in den Vordergrund. Die Arbeit dekoriert nicht, sie macht Klang zum Teil der Komposition."
      ],
      fakten: [["Material", "Acryl, Stahl, LED"], ["Steuerung", "Klang, App, verschiedene Modi"]],
      bild: "img/lmp01/hero.webp",
      bildAlt: "LMP 01 leuchtet warm im dunklen Raum, dahinter eine Person in Bewegung",
      zweitbild: "img/lmp01/hand.webp",
      galerie: [
        ["img/lmp01/hand.webp", "Eine Hand vor den Lamellen, nur ein Teil leuchtet"],
        ["img/lmp01/seite.webp", "Seitenansicht der Lamellen in warmem Gelb"],
        ["img/lmp01/namensschild.webp", "Namensschild am schwarzen Träger"],
        ["img/lmp01/licht.webp", "Die Lamellen von unten, warm leuchtend"]
      ]
    },
    {
      id: "hochstapler",
      gross: { src: "img/hochstapler/gemeinschaftshaus.webp", pos: "40% 70%" },
      rahmen: { src: "img/hochstapler/kammern.webp", pos: "50% 50%" },   // einheitlicher 3:2-Ausschnitt für Auftakt und Projektübersicht
      farbe: "#B08A62",   // Kastenfarbe im Laufband und im Intro, aus dem Projektfoto
      titel: "Hochstapler",
      art: "Architektur",
      stand: "Geplant",
      kurz: "Neues Wohnkonzept mit Fokus auf Gemeinschaft.",
      text: [
        "HOCHSTAPLER ist ein Sanierungsentwurf für gemeinschaftliches Wohnen im Neuen Frankfurt. Drei Zeilenhäuser von Ernst May werden über ein zentrales Gemeinschaftshaus räumlich und sozial verbunden, die Isolation der einzelnen Häuser wird aufgehoben.",
        "Gestapelte, verschachtelte Schlafkapseln organisieren die Privatsphäre neu, Höhenversätze, offene Ebenen und gezielte Sichtachsen fördern die Gemeinschaft. Entstanden ist das Projekt im Team (Büro ED[i]T) über zwei Semester, von der Entwurfsphase bis in die Werkplanung."
      ],
      fakten: [["Team", "Teamprojekt, drei Personen"], ["Kontext", "HS Mainz, 3. und 4. Semester, 2025/26"], ["Ort", "Neues Frankfurt, Zeilenhäuser von Ernst May"], ["Umfang", "Entwurf, Werkplanung, Details, technischer Ausbau"]],
      bild: "img/hochstapler/kammern.webp",
      uebersicht: "img/hochstapler/kammern.webp",
      bildAlt: "Rendering: die Kammerwand von unten, gestapelte Betonkammern unter der Holzdecke",
      zweitbild: "img/hochstapler/kammern.webp",
      phasen: [
        {
          label: "3. Semester · Entwurfsphase",
          text: [
            "In der Entwurfsphase steht das Prinzip. Jede Schlafkammer ist ein L-förmiges Volumen, eine privat gemietete Kapsel mit ein bis zwei Schlafplätzen. Übereinander und nebeneinander gestapelt bilden die Kammern eine Wand: 28 gleich aufgebaute Kapseln je Wohnhaus.",
            "Rot markiert in den Entwurfsbildern das Kammersystem und seine Erschließung. Höhenversätze und Lichthöfe lösen die trennenden Etagen auf und schaffen Sichtbezüge zwischen den Ebenen."
          ],
          bilder: [
            ["img/hochstapler/prinzip.webp", "Prinzip: die L-förmigen Kammern greifen ineinander"],
            ["img/hochstapler/kammergang.webp", "Kammergang: links und rechts die gestapelten Schlafkammern"],
            ["img/hochstapler/ebenen.webp", "Gemeinschaftshaus: Höhenversätze statt trennender Etagen"],
            ["img/hochstapler/kammerleben.webp", "Collage: Leben in den gestapelten Kammern"],
            ["img/hochstapler/modell.webp", "Arbeitsmodell aus Holz"]
          ]
        },
        {
          label: "4. Semester · Ausführungsphase",
          text: [
            "Im 4. Semester haben wir den Entwurf bis in die Werkplanung durchgearbeitet. Um den Bestand zu schonen, erschließt ein eigenes System die Kammern: Die Kammerwand steht als eigenständiges Volumen im Raum, rundum von einem Schacht umgeben, über Einzeltreppen betritt man jede Kapsel.",
            "Roher Beton und Stahlgitter markieren Bewegung und Begegnung, Holz steht für Wärme und Rückzug, Rot, Gelb, Lila und Grün setzen Akzente. Im Gemeinschaftshaus kommt man unten an und hält sich auf, eine halbe Ebene höher wird gemeinsam gekocht und gegessen, immer mit Blick in den Wohnraum."
          ],
          bilder: [
            ["img/hochstapler/kammern.webp", "Die Kammerwand von unten, gestapelte Betonkammern unter der Holzdecke"],
            ["img/hochstapler/lounge.webp", "Gemeinschaftshaus: Aufenthaltsbereich mit Blick in den Wohnraum"],
            ["img/hochstapler/kueche.webp", "Gemeinschaftshaus: Küche eine halbe Ebene höher"],
            ["img/hochstapler/schacht.webp", "Schacht und Einzeltreppen entlang der Kammerwand"],
            ["img/hochstapler/gemeinschaftshaus.webp", "Gemeinschaftshaus"],
            ["img/hochstapler/schnitt.webp", "Schnitt A-A durch die gestapelten Kammern"]
          ]
        }
      ]
    },
    {
      id: "lmp02",
      gross: { src: "img/lmp02/hero.webp", pos: "50% 45%" },
      rahmen: { src: "img/lmp02/hero.webp", pos: "50% 50%" },   // einheitlicher 3:2-Ausschnitt für Auftakt und Projektübersicht
      farbe: "#8FCFCB",   // Kastenfarbe im Laufband und im Intro, aus dem Projektfoto
      titel: "LMP 02",
      art: "Licht",
      stand: "Prototyp",
      interaktiv: "konfigurator",
      kurz: "Leuchte mit verschiedenen Lichtebenen.",
      hinweis: "Prototyp: funktionierendes Modell aus MDF. Die Version in Aluminium ist geplant und existiert bisher nur als Rendering.",
      text: "Zwei LED-Streifen leuchten in zwei Schichten. Jede Schicht hat einen Regler für Helligkeit und einen für Farbe. Über eine Weboberfläche, die direkt auf dem ESP32 läuft, lassen sich Farben exakt wählen und als Presets speichern. Entwurf, Programmierung, gelaserte Bauteile und Elektrik sind komplett selbst gemacht.",
      fakten: [["Stand", "Prototyp aus MDF, Version in Aluminium geplant"], ["Steuerung", "ESP32, 4 Drehregler, Web-App"], ["Licht", "2 SK6812-LED-Streifen"]],
      bild: "img/lmp02/rendering.webp",
      bildAlt: "LMP 02 in gebürstetem Aluminium, die Lichtfläche leuchtet türkis mit rotem Kern",
      uebersicht: "img/lmp02/hero.webp",
      zweitbild: "img/lmp02/prototyp-gruen.webp",
      galerie: [
        ["img/lmp02/explosion.webp", "Aufbau: Frontrahmen, LED-Ring vorne, Bowl, Gehäuse, LED-Ring hinten, Rückwand"],
        ["img/lmp02/von-unten.webp", "Entwurf in gebürstetem Aluminium, von unten"],
        ["img/lmp02/ausgeschaltet.webp", "Rendering in gebürstetem Aluminium, ausgeschaltet"],
        ["img/lmp02/regler.webp", "Drehregler für die Lichtebenen"],
        ["img/lmp02/prototyp-aus.webp", "Prototyp aus MDF, ausgeschaltet"],
        ["img/lmp02/prototyp-rot.webp", "Prototyp aus MDF, Licht per Drehregler auf Rot gestellt"],
        ["img/lmp02/prototyp-loop.mp4", "Prototyp aus MDF in Betrieb", "img/lmp02/prototyp-loop-standbild.webp"]
      ]
    },
    {
      id: "regal",
      gross: { src: "img/regal/modell.webp", pos: "50% 78%" },
      rahmen: { src: "img/regal/modell.webp", pos: "50% 75%" },   // einheitlicher 3:2-Ausschnitt für Auftakt und Projektübersicht
      farbe: "#D8C8A8",   // Kastenfarbe im Laufband und im Intro, aus dem Projektfoto
      titel: "Re:gal",
      art: "Architektur",
      stand: "Geplant",
      kurz: "Repair Café als Stadtzentrum.",
      text: [
        "Im Rahmen eines konstruktiven Projekts an der HS Mainz entstand re:gal, ein kompakter Baukörper für ein Repair Café im Stadtraum von Mainz, gedacht als architektonische Zurückhaltung. Ein schlankes Volumen schafft Freiraum und überlässt dem Platz die Hauptrolle.",
        "Zentrales Element ist das Regal: innen Lagerfläche für die Werkstatt, außen offenes Bücherregal für alle. Es wird zur Schnittstelle zwischen Architektur, Nutzung und öffentlichem Raum.",
        "Die vertikale Lamellenfassade übersetzt dieses Motiv konstruktiv und atmosphärisch: Sie steuert Transparenz, Sonnenschutz und Raumabfolge. Ihre Dichte nimmt entlang des Gebäudes zu und folgt der Raumfolge innen, vom offenen Café bis zum abgeschirmten Arbeitsraum. So entsteht ein Ort, der Sichtbarkeit und Rückzug gleichermaßen erlaubt, architektonische Zurückhaltung und soziale Aktivierung zugleich."
      ],
      fakten: [["Team", "Teamprojekt, zwei Personen"], ["Kontext", "HS Mainz, BA 2, SoSe 25, Konstruktives Projekt"], ["Fläche", "83 m² Repair Café, 31 m² Terrasse mit Bücherecke"], ["Pläne", "1:50, Details 1:5"]],
      bild: "img/regal/modell.webp", fokus: "50% 70%",
      bildAlt: "Modell des Repair Cafés mit Lamellenfassade, davor ein Modellbaum",
      zweitbild: "img/regal/ansichten.webp", zweitHell: true,
      galerie: [
        ["img/regal/lageplan.webp", "Lageplan: der Platz im Mainzer Stadtraum"],
        ["img/regal/ansichten.webp", "Ansichten West, Nord, Ost, Süd 1:50"],
        ["img/regal/plan.webp", "Grundriss, Schnitte und Fassade 1:50, Details 1:5"]
      ]
    },
    {
      id: "lmp03",
      gross: { src: "img/lmp03/nacht.webp", pos: "50% 50%" },
      rahmen: { src: "img/lmp03/esstisch.webp", pos: "50% 58%" },   // einheitlicher 3:2-Ausschnitt für Auftakt und Projektübersicht
      farbe: "#C9C6C0",   // Kastenfarbe im Laufband und im Intro, aus dem Projektfoto
      titel: "LMP 03",
      art: "Licht",
      stand: "Entwurf",
      bildLabel: "Rendering",
      kurz: "Leuchtstab im Glasrohr.",
      hinweis: "Entwurf: bisher nur als Rendering, noch nicht gebaut.",
      text: "Ein opaler LED-Stab liegt in einem klaren Glasrohr. Zwei Kappen aus gebürstetem Aluminium schließen das Rohr ab, ein Lochraster in den Stirnseiten lässt die Wärme entweichen. Zwei Stahlseile halten die Leuchte frei im Raum.",
      fakten: [["Stand", "Gerendert in Blender"], ["Material", "Glas, Aluminium, Stahlseil"], ["Länge", "ca. 1,4 m"]],
      bild: "img/lmp03/esstisch.webp",
      bildAlt: "Rendering von LMP 03: leuchtender Stab im Glasrohr über einem Esstisch",
      zweitbild: "img/lmp03/detail.webp",
      galerie: [
        ["img/lmp03/tag.webp", "Bei Tag über dem Esstisch, mit Blick in den Garten"],
        ["img/lmp03/untersicht.webp", "Von unten gesehen: der Stab schwebt an zwei Stahlseilen"],
        ["img/lmp03/nacht.webp", "Nachts aus der Nähe: warmes Licht im Glasrohr"],
        ["img/lmp03/hero.webp", "Glasrohr mit Aluminiumkappen vor heller Wand"],
        ["img/lmp03/detail.webp", "Kappe aus gebürstetem Aluminium mit Lochraster"],
        ["img/lmp03/explosion.webp", "Aufbau: Glasrohr, LED-Stab und Kappe"]
      ]
    },
    {
      id: "dorn5",
      gross: { src: "img/dorn5/hero-breit.webp", pos: "50% 60%", hell: true },
      rahmen: { src: "img/dorn5/front-breit.webp", pos: "50% 50%" },   // einheitlicher 3:2-Ausschnitt für Auftakt und Projektübersicht
      farbe: "#E8402C",   // Kastenfarbe im Laufband und im Intro, aus dem Projektfoto
      titel: "Dorn 5",
      art: "Objekt",
      stand: "Entwurf",
      kurz: "Kerzenhalter aus verzweigten Dornen, für fünf Kerzen.",
      hinweis: "Alle Abbildungen sind 3D-Renderings.",
      text: [
        "Dorn 5 ist ein Kerzenhalter, dessen Körper ganz aus verzweigten Dornen besteht. Fünf Arme wachsen aus einem gemeinsamen Stamm nach außen und tragen je eine Standardkerze auf einem kleinen Teller mit Metalldorn. Die spitzen Zacken geben dem Objekt seine Spannung, aggressiv und organisch zugleich, eher Skulptur als Gerät.",
        "Bisher existiert Dorn 5 als 3D-Modell und Rendering. Gedacht ist es als Designobjekt, gefertigt im 3D-Druck oder aus einer Gießform, zunächst in Kunststoff. Kräftige, reflektierende Farben wie ein glänzendes Rot oder Schwarz sollen die Energie der Form aufnehmen. Das Designobjekt befindet sich in der Entwicklung."
      ],
      fakten: [["Material", "geplant: 3D-Druck (PLA) oder Gießform, Kunststoff"], ["Maße", "ca. 47 cm hoch, bis 25 cm breit"], ["Kerzen", "fünf Standardkerzen auf Metalldornen"], ["Farbe", "glänzendes Rot, weitere Farben denkbar"]],
      bild: "img/dorn5/hero-breit.webp", bildWeit: true,   // seitlich erweitertes Rendering: am Rechner volle Breite, am Handy quadratischer Ausschnitt
      bildAlt: "Rendering von Dorn 5: ein roter Kerzenhalter aus verzweigten Dornen trägt fünf weiße Kerzen",
      galerie: [
        ["img/dorn5/front.webp", "Vorderansicht", "Dorn 5 von vorn, fünf weiße Kerzen auf dem verzweigten roten Körper"],
        ["img/dorn5/fuss.webp", "Standfuß", "Der Standfuß von Dorn 5, von unten gesehen"],
        ["img/dorn5/dornen.webp", "Detail", "Verzweigte Dornen aus glänzendem Rot, Nahaufnahme"],
        ["img/dorn5/teller.webp", "Detail", "Kerzenteller mit Metalldorn, der eine Kerze hält"]
      ]
    },
    {
      id: "skelettstuhl",
      gross: { src: "img/skelettstuhl/rendering.webp", fit: "contain", bg: "#FFFFFF", hell: true },
      rahmen: { src: "img/skelettstuhl/rendering.webp", fit: "contain", bg: "#FFFFFF" },   // einheitlicher 3:2-Ausschnitt für Auftakt und Projektübersicht
      farbe: "#E6E6E6",   // Kastenfarbe im Laufband und im Intro, aus dem Projektfoto
      titel: "Rib Chair",
      art: "Möbel",
      stand: "Entwurfsphase",
      bildLabel: "3D-Modell",
      kurz: "Futuristischer Stuhlentwurf.",
      hinweis: "Entwurfsphase: Der Stuhl existiert bisher als 3D-Modell und wird weiterentwickelt.",
      text: "Eine geschwungene Wirbelsäule trägt Sitz und Lehne. Von ihr gehen gebogene Rippen ab, die zusammen die Sitzfläche und den Rücken bilden. Der Entwurf ist in Rhino modelliert.",
      fakten: [["Stand", "Entwurfsphase, 3D-Modell in Rhino"]],
      bild: "img/skelettstuhl/rendering.webp", hell: true,
      bildAlt: "Rendering des Rib Chair: eine geschwungene Wirbelsäule mit gebogenen Rippen als Sitz und Lehne",
      galerie: []
    }
  ],


  /* Startseite: welche Projekte groß auf der Hauptseite erscheinen (Reihenfolge = Anzeige).
     Fehlt diese Liste, zeigt die Startseite automatisch die ersten vier Projekte. */
  startseite: ["woven", "lmp01", "hochstapler", "lmp02", "dorn5"],

  /* Bilder im Logo-Fenster des Auftakts, je Disziplin eins. Das mittlere ist das erste Projekt, in das man hineinfährt. */
  auftakt: [
    { src: "img/hochstapler/lounge.webp", pos: "50% 60%" },     // Innenarchitektur
    { src: "img/woven/detail.webp", pos: "50% 40%" },    // Produktdesign
    { src: "img/lmp01/seite.webp", pos: "50% 60%" }         // Mechatronik
  ],

  /* Startseite: Was ich mache. Kurz und konkret: ein Satz, was dazugehört, welche Projekte es zeigen. */
  felder: [
    { titel: "Möbel & Objekte", bild: "img/woven/schritt-2-weben.webp", text: "Einzelstücke und Sonderanfertigungen, vom Entwurf bis zum fertigen Stück.",
      punkte: ["Entwurf und Konstruktion", "Metallbau: schweißen, biegen, fügen", "Holz-, Textil- und Polsterarbeiten", "Prototyp und Fertigung in der eigenen Werkstatt"],
      projekte: ["woven", "dorn5", "lmp03"] },
    { titel: "Licht & Technik", bild: "img/lmp02/regler.webp", text: "Objekte, die leuchten, reagieren und sich steuern lassen.",
      punkte: ["Elektrik und Elektronik", "Licht planen und integrieren", "Steuerung und Programmierung", "Bedienung über Regler, Sensoren oder App"],
      projekte: ["lmp01", "lmp02"] },
    { titel: "Architektur & Innenarchitektur", bild: "img/hochstapler/modell.webp", text: "Räume konzipieren und planen, vom ersten Konzept bis zur Werkplanung.",
      punkte: ["Konzept und Entwurf", "Raum- und Nutzungsplanung", "Werk- und Detailplanung", "Visualisierung und Modellbau"],
      projekte: ["hochstapler", "regal"] }
  ],

  zitat: "Entwurf und Ausführung aus einer Hand, an der Schnittstelle von Technik und Design.",
  ueber: [
    "Angefangen habe ich mit einer Ausbildung zum Mechatroniker in der Industrie. Dort habe ich gelernt, Mechanik, Elektronik und Steuerung als ein System zu verstehen: wie die einzelnen Teile zusammenspielen und wie man so lange an etwas arbeitet, bis es zuverlässig funktioniert.",
    "Heute studiere ich im 5. Semester Innenarchitektur an der Hochschule Mainz, zurzeit mit einem Auslandssemester in Antwerpen. Das Studium reicht vom Möbel und Objekt bis zum Neubau und zum Umgang mit Bestandsbauten. Es geht um Raum, Proportion und Material, vor allem aber um die Menschen, die einen Ort nutzen. Projekte wie den Hochstapler habe ich im Team vom Konzept bis in die Werkplanung durchgearbeitet.",
    "Beides zusammen prägt, wie ich entwerfe. Mich interessiert nicht nur die Form, sondern auch, was in ihr steckt. Bei LMP 01 habe ich Gestaltung und Technik von Anfang an zusammen entwickelt: Acryl-Lamellen an einem Stahlträger, dazu eine eigene Steuerung. Die Leuchte reagiert auf Klang, lässt sich per App bedienen und in verschiedenen Modi betreiben. Die Lichtquelle bleibt dabei unsichtbar, sichtbar wird das Licht erst im Material. Bei Woven haben wir in der Gruppe aus alten Messebauplanen, einem Abfallprodukt, gewebte Sitzflächen gemacht, getragen von einem selbst geschweißten Stahlgestell.",
    "Für mich gehören Technik und Gestaltung zusammen. Ein Entwurf ist erst dann gut, wenn er auch im Detail aufgeht: in der Konstruktion, im Material und in der Bedienung. Aus dieser Verbindung will ich Neues schaffen oder Bestehendes neu denken."
  ],
  programme: ["Rhino", "Fusion 360", "Blender", "Photoshop", "Illustrator", "InDesign"],

  portrait: "img/person/portrait.webp"
};
