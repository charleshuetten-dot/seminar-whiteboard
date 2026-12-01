# Seminar-Pinnwand

Live-Pinnwand für Seminare nach der Moderationsmethode. Die Moderation startet ein Board, Teilnehmer kommen per QR-Code ohne Konto mit Vornamen dazu, erfassen am Handy und punkten live mit. Die Wand hat feste Koordinaten (1600 × 900) und sieht auf Beamer, Laptop und Handy gleich aus.

## Funktionen

- **Vorlagen:** Freie Fläche, Kartenabfrage, Erwartungen, Einwandbehandlung, Pro und Contra, SWOT, Feedback (Top, Tipp, Frage), Freie Fläche mit Themenspeicher. Jederzeit wechselbar.
- **Ablauf in vier Schritten:** Sammeln (auf Wunsch verdeckt, mit gemeinsamem Aufdecken), Clustern (Cluster erfassen, verschieben, Größe ändern, umbenennen, auflösen), Punkten (1–10 Punkte je Person, kumulierbar, auf Wunsch verdeckt), Ergebnis (Rangliste mit Platz 1–3 auf der Wand). Ein großer Knopf führt jeweils zum nächsten Schritt.
- **Timer** für alle sichtbar, ±1 Minute, Pause, in der letzten Minute rot, Gong auf Moderation und Beamer, Vibration am Handy.
- **Blitzlicht:** Skalenfrage 1–5 mit Live-Säulen und Durchschnitt.
- **Fokus:** eine Karte groß auf allen Bildschirmen.
- **Reaktionen:** 👍 👏 💡 ❓ ❤️ fliegen über die Wand.
- **Namen ausblenden** für heikle Themen, **Sperren**, **Rückgängig** (Strg+Z).
- **Beamer:** Beamer-Modus im selben Fenster (Taste B) oder eigenes Beamer-Fenster (`?r=CODE&b=1`) mit QR-Code, Raumcode und großem Timer.
- **Handy:** Listenansicht nach Bereichen mit großen Knöpfen, wahlweise Wandansicht.
- **Sichern:** Bild (PNG), Protokoll (Markdown, wird zusätzlich kopiert), JSON.
- **Fortsetzen:** Die Startseite listet die zuletzt moderierten Boards dieses Browsers.

Das Moderationsrecht hängt am Browser-Tab, der das Board gestartet hat; ein weitergegebener Link macht niemanden zur Moderation.

## Einrichten

1. Supabase-Projekt in einer kostenlosen Organisation anlegen, unter Project Settings → API die Project URL und den anon/publishable key in `config.js` eintragen. Keine Tabellen nötig.
2. Im SQL Editor von Supabase einmal `supabase/ping.sql` ausführen.
3. Repo mit Netlify verbinden (Publish directory `.`, kein Build-Befehl).

## Wach halten

Kostenlose Supabase-Projekte werden nach einer Woche ohne Datenbankaktivität pausiert. Die GitHub Action `.github/workflows/wachhalten.yml` ruft deshalb montags und donnerstags `ping()` auf; sie liest URL und Key aus `config.js`. Schlägt sie fehl, schickt GitHub eine Mail. GitHub schaltet geplante Abläufe in öffentlichen Repos nach 60 Tagen ohne Repo-Aktivität ab und warnt vorher per Mail: dann unter Actions → „Supabase wach halten“ → „Enable workflow“ wieder einschalten. Als zweites Netz warnt Supabase etwa eine Woche vor dem Pausieren per Mail; ein pausiertes Projekt startet im Dashboard mit „Resume project“.

Ohne Angaben in `config.js` läuft ein Testmodus, der nur Fenster desselben Browsers verbindet.

## Später

Dauerhaft speichern über eine Datenbankfunktion (nach Freigabe), Zeichnen, mehrere Moderatoren.
