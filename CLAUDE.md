# Seminar-Pinnwand — Arbeitsgrundlage für Claude Code

Live-Pinnwand für Seminare: Moderation plus Teilnehmer am Handy, ohne Konto. Einzeldatei `index.html`, Konfiguration in `config.js`, gehostet auf Netlify, Echtzeit über Supabase Realtime im bestehenden Pro-Projekt `seminar-portal` (Entscheidung 01.12.2026: die zwei kostenlosen Projekte sind belegt, ein eigenes Projekt hätte 10 $ im Monat gekostet).

## Architektur — entschieden

- Die Moderation ist die einzige Quelle des Stands. Teilnehmer schicken Wünsche, die Moderationsseite prüft und verteilt den ganzen Stand.
- Supabase nur mit dem anon/publishable key; der service_role key kommt nie ins Repo. Die Pinnwand legt im Portal-Projekt nichts an: keine Tabellen, keine Funktionen, nur Broadcast- und Presence-Kanäle mit dem Namen `wb-RAUMCODE`. Portal und Pinnwand teilen sich die Realtime-Grenzen des Pro-Plans.
- **Kursräume** (Entscheidung 16.12.2026): fester Link `?k=SLUG` für eine Gruppe über mehrere Termine. Der dauerhafte Stand liegt in **Netlify Blobs** (Store `kursraeume`, Schlüssel `kurs/SLUG`, Region Frankfurt `eu-central-1` – bei jedem `getStore` angeben; ältere Räume aus der Standardregion ziehen beim ersten Zugriff um; Entscheidung 22.12.2026), erreichbar nur über die Funktion `netlify/functions/kurs.mjs` unter `/api/kurs`. Die Moderation speichert den ganzen Stand mit ihrem Moderationsschlüssel (liegt als `wb-kmod-SLUG` im Browser, gespeichert wird nur sein Hash); Teilnehmer lesen und erfassen ohne Moderation eigene Notizen (Liste `neu`, die Moderation übernimmt sie beim nächsten Öffnen). Gruppenpasswort freiwillig, nur als Hash gespeichert. Die Moderation kann einen Kursraum auf der Startseite löschen (auch auf dem Server). Der Live-Kanal eines Kursraums heißt `wb-` plus einen aus dem Slug berechneten Code.
- Netlify kopiert beim Build nur `index.html`, `config.js` und `vendor/` nach `dist/`; Dokumente, `node_modules` und der Funktionsquelltext gehen nicht online.
- **Keine Fremdserver im Browser** (Entscheidung 22.12.2026): Supabase-Bibliothek, QR-Code-Bibliothek und die Schrift Barlow Condensed liegen in `vendor/`. Kein CDN, keine Google Fonts. Einzige Verbindung nach außen ist Supabase Realtime.
- Impressum und Datenschutzhinweis stehen im Dialog `dRecht` (Anbieter SCC Service Center GmbH; Angaben griffbereit in Notion unter KI-Mannschaft → „Impressum-Angaben SCC Service Center GmbH“). Ändert sich, was gespeichert wird, den Datenschutztext im selben Pull Request nachziehen.
- Bekannte Grenze: Wer Raumcode oder Kurslink kennt, kann mitlesen und Wünsche senden. Für Seminare hingenommen; vor einem Einsatz außerhalb der eigenen Seminare neu bewerten.

## Regeln

- Oberfläche: Skill `cockpit-ui` (Cockpit-Werte). Zettelfarben sind Inhalt, kein Status.
- Neue Einträge heißen „erfassen“.
- Datenschutz: nur Vorname oder Spitzname, Hinweis „Keine Nachnamen, keine Kunden- oder Personendaten eintragen.“ bleibt stehen. Keine Tracker, keine weiteren externen Skripte.
- Zweig und Pull Request, nie direkt auf `main`; Netlify veröffentlicht `main` selbst.

## Wie gearbeitet wird

- Erst planen, dann bauen; Offenes nachfragen.
- Einfach halten, nur das Verlangte ändern.
- Prüfen mit zwei Fenstern im Testmodus (ohne `config.js`-Angaben). Kursräume lokal mit einem Node-Server, der die Funktion mit nachgebildetem Speicher ausführt. Was nur mit echtem Supabase oder Netlify Blobs sichtbar ist, als ungeprüft melden.
- Deutsch in Oberfläche, Kommentaren und Dokumenten.
