# Seminar-Pinnwand — Arbeitsgrundlage für Claude Code

Live-Pinnwand für Seminare: Moderation plus Teilnehmer am Handy, ohne Konto. Einzeldatei `index.html`, Konfiguration in `config.js`, gehostet auf Netlify, Echtzeit über Supabase Realtime im bestehenden Pro-Projekt `seminar-portal` (Entscheidung 01.12.2026: die zwei kostenlosen Projekte sind belegt, ein eigenes Projekt hätte 10 $ im Monat gekostet).

## Architektur — entschieden

- Die Moderation ist die einzige Quelle des Stands. Teilnehmer schicken Wünsche, die Moderationsseite prüft und verteilt den ganzen Stand. Keine Tabellen in Phase 1.
- Supabase nur mit dem anon/publishable key; der service_role key kommt nie ins Repo.
- Phase 2 (dauerhaft speichern) über eine Datenbankfunktion mit `security definer`; anon bekommt keinen Tabellenzugriff. Jede Migration nur nach Freigabe durch Charles.
- Die Pinnwand legt im Portal-Projekt nichts an: keine Tabellen, keine Funktionen, nur Broadcast- und Presence-Kanäle mit dem Namen `wb-RAUMCODE`. Portal und Pinnwand teilen sich die Realtime-Grenzen des Pro-Plans.
- Bekannte Grenze: Wer den Raumcode kennt, könnte einen falschen Stand senden. Für Seminare hingenommen; vor einem Einsatz außerhalb der eigenen Seminare neu bewerten.

## Regeln

- Oberfläche: Skill `cockpit-ui` (Cockpit-Werte). Zettelfarben sind Inhalt, kein Status.
- Neue Einträge heißen „erfassen“.
- Datenschutz: nur Vorname oder Spitzname, Hinweis „Keine Nachnamen, keine Kunden- oder Personendaten eintragen.“ bleibt stehen. Keine Tracker, keine weiteren externen Skripte.
- Zweig und Pull Request, nie direkt auf `main`; Netlify veröffentlicht `main` selbst.

## Wie gearbeitet wird

- Erst planen, dann bauen; Offenes nachfragen.
- Einfach halten, nur das Verlangte ändern.
- Prüfen mit zwei Fenstern im Testmodus (ohne `config.js`-Angaben). Was nur mit echtem Supabase sichtbar ist, als ungeprüft melden.
- Deutsch in Oberfläche, Kommentaren und Dokumenten.
