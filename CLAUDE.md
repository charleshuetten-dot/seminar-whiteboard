# Seminar-Pinnwand — Arbeitsgrundlage für Claude Code

Live-Pinnwand für Seminare: Moderation plus Teilnehmer am Handy, ohne Konto. Einzeldatei `index.html`, Konfiguration in `config.js`, gehostet auf Netlify, Echtzeit über Supabase Realtime (eigenes Projekt, getrennt von Planspiel und Portal).

## Architektur — entschieden

- Die Moderation ist die einzige Quelle des Stands. Teilnehmer schicken Wünsche, die Moderationsseite prüft und verteilt den ganzen Stand. Keine Tabellen in Phase 1.
- Supabase nur mit dem anon/publishable key; der service_role key kommt nie ins Repo.
- Phase 2 (dauerhaft speichern) über eine Datenbankfunktion mit `security definer`; anon bekommt keinen Tabellenzugriff. Jede Migration nur nach Freigabe durch Charles.
- Kostenloses Supabase-Projekt; die GitHub Action `wachhalten.yml` ruft zweimal pro Woche `public.ping()` auf (Freigabe durch Charles am 01.12.2026). `ping()` liest und schreibt nichts.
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
