# Seminar-Pinnwand

Live-Pinnwand für Seminare nach der Moderationsmethode. Die Moderation startet ein Board, Teilnehmer kommen per QR-Code ohne Konto mit Vornamen dazu, erfassen am Handy und punkten live mit. Die Wand hat feste Koordinaten (1600 × 900) und sieht auf Beamer, Laptop und Handy gleich aus.

## Funktionen

- **Vorlagen:** Freie Fläche, Kartenabfrage, Erwartungen, Einwandbehandlung, Pro und Contra, SWOT, Feedback (Top, Tipp, Frage), Nutzen und Aufwand (2×2-Matrix), Zeitstrahl, Freie Fläche mit Themenspeicher. Jederzeit wechselbar. Jedes Board lässt sich als **eigene Vorlage** speichern (bleibt im Browser der Moderation); eigene Vorlagen erscheinen auf der Startseite und in der Vorlagenauswahl. Alle Bereiche lassen sich umbenennen.
- **Ablauf in vier Schritten:** Sammeln (auf Wunsch verdeckt, mit gemeinsamem Aufdecken), Ordnen (Gruppen erfassen, verschieben, Größe ändern, umbenennen, auflösen), Punkten (1–10 Punkte je Person, kumulierbar, auf Wunsch verdeckt), Ergebnis (Rangliste mit Platz 1–3 auf der Wand). Ein großer Knopf führt jeweils zum nächsten Schritt.
- **Timer** für alle sichtbar, ±1 Minute, Pause, in der letzten Minute rot, Gong auf Moderation und Beamer, Vibration am Handy.
- **Blitzlicht:** Skalenfrage 1–5 mit Live-Säulen und Durchschnitt.
- **Fokus:** eine Karte groß auf allen Bildschirmen.
- **Gruppenarbeit:** teilt die Anwesenden zufällig in 2–6 Teams; jedes Team bekommt einen eigenen Bereich, sieht am Handy nur ihn, und seine Karten landen automatisch dort. Nachzügler kommen ins kleinste Team. „Neu mischen“, „Vorstellen“ (Team mit seinen Karten groß) und „Gruppenarbeit beenden“ (die vorherigen Bereiche kehren zurück).
- **Fragenspeicher:** Teilnehmer stellen am Handy unter „Fragen“ anonym Fragen und stimmen hoch; die Moderation zeigt sie sortiert nach Stimmen und hakt sie als beantwortet ab.
- **Wortwolke:** jede Person gibt bis zu drei Wörter, die Wolke wächst live; das Ergebnis kommt ins Protokoll.
- **Reaktionen:** 👍 👏 💡 ❓ ❤️ fliegen über die Wand.
- **Whiteboard:** Zeichenebene auf der Wand mit Stift, Marker, Pfeil, Rechteck, Kreis, Text und Radierer, sechs Farben, „Zurück“ und „Zeichnung löschen“. Die Moderation zeichnet immer, Teilnehmer nach dem Schalter „Alle dürfen zeichnen“; die anderen sehen live mit. Zeichnungen kommen mit ins Bild-Export.
- **Mitmachen mit Spaß:** eigenes Tier-Avatar beim Beitritt, Daumen auf fremde Karten, Konfetti beim Aufdecken und beim Ergebnis (Glückwunsch ans Handy bei Platz 1–3), Zufallsrad „Wer ist dran?“ und „Zufallskarte“, Live-Ticker auf dem Beamer, Fortschrittsbalken „9 von 12 haben schon erfasst“.
- **Namen ausblenden** für heikle Themen, **Sperren**, **Rückgängig** (Strg+Z).
- **Beamer:** Beamer-Modus im selben Fenster (Taste B) oder eigenes Beamer-Fenster (`?r=CODE&b=1`) mit QR-Code, Raumcode und großem Timer.
- **Handy:** Listenansicht nach Bereichen mit großen Knöpfen, wahlweise Wandansicht. Im Ergebnis kann jeder das Bild aufs Handy holen („Ergebnis als Bild sichern“, mit Teilen-Menü, wo das Handy es kann).
- **Sichern:** Bild (PNG), Protokoll (Markdown, wird zusätzlich kopiert), JSON.
- **Mehr Platz:** Die Wand wächst mit, sobald Inhalt den Rand erreicht (bis 6400 × 3600), und lässt sich zoomen (−/+, Strg+Mausrad, zwei Finger) und verschieben (Leertaste halten und ziehen, mittlere Maustaste, am Handy wischen). „100 %“ zeigt wieder alles.
- **Unterboards:** „Unterboard erfassen“ legt eine Kachel auf die Wand; antippen öffnet eine eigene leere Wand, die Pfadleiste führt zurück. Unterboards lassen sich verschachteln, umbenennen, verschieben und samt Inhalt löschen. „Alle folgen mir“ holt Handys und Beamer dorthin, wo die Moderation gerade ist; das Beamer-Fenster folgt immer.
- **Auswählen:** Werkzeug „✋ Auswählen“: antippen wählt aus (Bausteine als Ganzes, auch Zettel), Rahmen aufziehen oder Umschalt+Klick wählt mehrere, Strg+A alles. Ziehen verschiebt (Hand als Zeiger) und rastet an Hilfslinien anderer Objekte oder am Raster ein (Schalter „Einrasten“, Alt schaltet beim Ziehen kurz aus). Die Ecken ändern die Größe (Umschalt: frei), auch von Zetteln. Leiste an der Auswahl: Linienfarbe, Füllung, Duplizieren, Löschen. Entf/Rücktaste löscht, Esc hebt auf, Strg+D dupliziert, Pfeiltasten schieben. Doppelklick in eine Form schreibt mittig hinein.
- **Zeichnen:** Auswählen und Verschieben, Zettel, Stift mit Druckstufen bei Eingabestiften und Handballen-Erkennung, Marker, Text direkt auf der Wand in vier Größen, mehrzeilig mit Umschalt+Enter (auf vorhandenen Text tippen ändert ihn; Text in einem Baustein wandert mit ihm), Pfeil, Linie, Rechteck, Kreis, Radierer. Bausteine: 3 und 4 Kästen, 2 × 2, Prozess, Tabelle, Trichter, Pyramide, Zeitachse – mit Vorschaubild im Menü und einer Vorschau auf der Wand, bevor man tippt; nach dem Einsetzen ist der Baustein ausgewählt und lässt sich sofort skalieren.
- **Kursräume:** Für Gruppen über mehrere Termine (Startseite → „Kursräume“): fester Link statt QR-Code, optional Gruppenpasswort. Der Stand bleibt gespeichert (Netlify Blobs, Frankfurt); die Gruppe kann auch ohne Moderation alles nachlesen und eigene Notizen erfassen, die beim nächsten Termin auf der Wand landen. Der „Moderationslink“ macht ein weiteres Gerät zur Moderation.
- **Seminarabläufe:** Auf der Startseite neben den Vorlagen: „Online-Seminar 90 Min“, „Präsenz-Seminartag“, „Kursreihe 4 Termine“. Legt die Hauptwand als Ablauf an, mit einem Unterboard je Schritt und passender Vorlage darin.
- **Boardleiste:** Sobald es Unterboards gibt, stehen alle Boards als Leiste über der Wand. Der Beamer zoomt auf den Inhalt, damit er im geteilten Bildschirm lesbar bleibt.
- **Vorführen:** Knopf in der Moderation. Sieben simulierte Teilnehmende erfassen Zettel, punkten, fragen und füllen die Wortwolke – nur auf dem Gerät der Moderation, für Präsentationen vor Bildungsträgern.
- **Fotoprotokoll:** „Fotoprotokoll (PDF)“ öffnet eine Druckansicht mit einem Bild je Board und dem Textprotokoll; im Druckdialog „Als PDF speichern“.
- **Bildungsträger:** Name und Logo auf der Startseite. Der Name steht auf neuen Boards für alle, das Logo bleibt im Browser der Moderation (Kopf, Beamer, Fotoprotokoll).
- **Impressum und Datenschutz:** unten auf jeder Seite; direkt verlinkbar mit `#impressum` und `#datenschutz`.
- **Fortsetzen:** Die Startseite listet die zuletzt moderierten Boards dieses Browsers.

Das Moderationsrecht hängt am Browser-Tab, der das Board gestartet hat; ein weitergegebener Link macht niemanden zur Moderation.

## Einrichten

1. In `config.js` die Project URL und den anon/publishable key des Supabase-Projekts `seminar-portal` eintragen (Project Settings → API). Die Pinnwand legt dort nichts an, sie nutzt nur Echtzeitkanäle `wb-RAUMCODE`.
2. Repo mit Netlify verbinden (Publish directory `.`, kein Build-Befehl).

Ohne Angaben in `config.js` läuft ein Testmodus, der nur Fenster desselben Browsers verbindet.

## Später

Dauerhaft speichern über eine Datenbankfunktion (nach Freigabe), Zeichnen, mehrere Moderatoren.
