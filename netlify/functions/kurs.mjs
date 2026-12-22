// Kursraeume: dauerhafter Stand einer Pinnwand fuer eine Seminargruppe.
// Speicher: Netlify Blobs (Store "kursraeume", Region Frankfurt eu-central-1).
// Keine Tabellen in Supabase. Aeltere Raeume lagen in der Standardregion (USA);
// sie ziehen beim ersten Zugriff nach Frankfurt um (umziehen()).
// Rechte: Moderation mit Moderationsschluessel schreibt den ganzen Stand;
// Teilnehmer lesen und erfassen eigene Notizen (optional mit Gruppenpasswort).
import { getStore } from '@netlify/blobs'

const MAX_STAND = 2_000_000
const MAX_NEU = 300

const antwort = (status, daten) =>
  new Response(JSON.stringify(daten), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
  })

async function hash(text) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('')
}
function zufall(n) {
  const a = 'abcdefghijkmnpqrstuvwxyz23456789'
  return [...crypto.getRandomValues(new Uint8Array(n))].map(b => a[b % a.length]).join('')
}
function slugVon(titel) {
  const s = String(titel || 'kurs').toLowerCase()
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 30)
  return (s || 'kurs') + '-' + zufall(6)
}
const REGION = 'eu-central-1'
const storeEU = () => getStore({ name: 'kursraeume', consistency: 'strong', region: REGION })
const storeAlt = () => getStore({ name: 'kursraeume', consistency: 'strong' })

// Holt einen Raum aus der alten Standardregion nach Frankfurt und loescht die alte Kopie.
async function umziehen(store, key) {
  if (await store.getMetadata(key)) return
  let alt
  try { alt = storeAlt() } catch (e) { return }
  const daten = await alt.get(key, { type: 'json' })
  if (!daten) return
  const w = await store.setJSON(key, daten, { onlyIfNew: true })
  if (w.modified || (await store.getMetadata(key))) await alt.delete(key)
}

const gueltigerSlug = k => typeof k === 'string' && /^[a-z0-9-]{3,60}$/.test(k)

async function darfLesen(eintrag, k, pw, mkey) {
  if (mkey && (await hash(mkey)) === eintrag.mod) return true
  if (!eintrag.pw) return true
  return !!pw && (await hash(k + ':' + pw)) === eintrag.pw
}

// Liest, aendert und schreibt mit ETag-Pruefung; bei gleichzeitigem Schreiben bis zu fuenfmal neu.
async function aendern(store, key, fn) {
  for (let i = 0; i < 5; i++) {
    const r = await store.getWithMetadata(key, { type: 'json' })
    if (!r || !r.data) return { fehlt: true }
    const ergebnis = await fn(r.data)
    if (ergebnis && ergebnis.status) return ergebnis
    const w = await store.setJSON(key, r.data, { onlyIfMatch: r.etag })
    if (w.modified) return ergebnis || { ok: true }
  }
  return { status: 409, fehler: 'Gerade schreiben mehrere gleichzeitig. Bitte noch einmal versuchen.' }
}

function notizPruefen(n) {
  if (!n || typeof n !== 'object') return null
  const text = String(n.text || '').replace(/\s+\n/g, '\n').trim().slice(0, 140)
  if (!text) return null
  return {
    id: String(n.id || '').replace(/[^a-zA-Z0-9-]/g, '').slice(0, 40) || zufall(10),
    text,
    farbe: Math.abs(parseInt(n.farbe, 10) || 0) % 12,
    zone: n.zone == null ? null : String(n.zone).slice(0, 40),
    wb: String(n.wb || 'h').replace(/[^a-z0-9]/gi, '').slice(0, 20) || 'h',
    name: String(n.name || '').slice(0, 20),
    tier: String(n.tier || '').slice(0, 8),
    von: String(n.von || '').replace(/[^a-z0-9]/g, '').slice(0, 12),
    t: Date.now()
  }
}

export default async req => {
  const store = storeEU()

  if (req.method === 'GET') {
    const u = new URL(req.url)
    const k = u.searchParams.get('k')
    if (!gueltigerSlug(k)) return antwort(400, { fehler: 'Kursraum unbekannt' })
    await umziehen(store, 'kurs/' + k)
    const eintrag = await store.get('kurs/' + k, { type: 'json' })
    if (!eintrag) return antwort(404, { fehler: 'Diesen Kursraum gibt es nicht (mehr).' })
    if (!(await darfLesen(eintrag, k, req.headers.get('x-pw'), req.headers.get('x-mod'))))
      return antwort(401, { pw: true, fehler: 'Passwort nötig' })
    return antwort(200, { titel: eintrag.titel, stand: eintrag.stand, neu: eintrag.neu || [], geaendert: eintrag.geaendert, mitPw: !!eintrag.pw })
  }

  if (req.method !== 'POST') return antwort(405, { fehler: 'Nicht erlaubt' })
  const roh = await req.text()
  if (roh.length > MAX_STAND + 10_000) return antwort(413, { fehler: 'Der Stand ist zu groß.' })
  let b
  try { b = JSON.parse(roh) } catch (e) { return antwort(400, { fehler: 'Ungültige Anfrage' }) }

  if (b.a === 'anlegen') {
    const titel = String(b.titel || 'Kursraum').trim().slice(0, 60) || 'Kursraum'
    const k = slugVon(titel)
    const mkey = zufall(32)
    const pw = String(b.pw || '').trim().slice(0, 60)
    const stand = b.stand && typeof b.stand === 'object' ? b.stand : null
    const eintrag = {
      titel, mod: await hash(mkey), pw: pw ? await hash(k + ':' + pw) : null,
      stand, neu: [], angelegt: Date.now(), geaendert: Date.now()
    }
    const w = await store.setJSON('kurs/' + k, eintrag, { onlyIfNew: true })
    if (!w.modified) return antwort(409, { fehler: 'Bitte noch einmal versuchen.' })
    return antwort(200, { k, mkey })
  }

  if (!gueltigerSlug(b.k)) return antwort(400, { fehler: 'Kursraum unbekannt' })
  const key = 'kurs/' + b.k
  await umziehen(store, key)

  if (b.a === 'speichern') {
    if (!b.stand || typeof b.stand !== 'object' || !Array.isArray(b.stand.zettel)) return antwort(400, { fehler: 'Stand fehlt' })
    const kennt = new Set(Array.isArray(b.kennt) ? b.kennt.map(String) : [])
    let rest = []
    const r = await aendern(store, key, async e => {
      if (!b.mkey || (await hash(b.mkey)) !== e.mod) return { status: 403, fehler: 'Nur die Moderation darf den Stand speichern.' }
      e.stand = b.stand
      e.titel = String(b.stand.titel || e.titel).slice(0, 60)
      e.neu = (e.neu || []).filter(n => !kennt.has(n.id))
      e.geaendert = Date.now()
      rest = e.neu
    })
    if (r.fehlt) return antwort(404, { fehler: 'Diesen Kursraum gibt es nicht (mehr).' })
    if (r.status) return antwort(r.status, { fehler: r.fehler })
    return antwort(200, { ok: true, neu: rest })
  }

  if (b.a === 'notiz') {
    const n = notizPruefen(b.notiz)
    if (!n) return antwort(400, { fehler: 'Die Notiz ist leer.' })
    const r = await aendern(store, key, async e => {
      if (!(await darfLesen(e, b.k, b.pw, null))) return { status: 401, fehler: 'Passwort nötig' }
      if (e.stand && e.stand.gesperrt) return { status: 423, fehler: 'Die Pinnwand ist gerade gesperrt.' }
      e.neu = e.neu || []
      if (e.neu.some(x => x.id === n.id)) return { ok: true }
      if (e.neu.length >= MAX_NEU) return { status: 429, fehler: 'Zu viele neue Notizen – bitte bis zur nächsten Sitzung warten.' }
      e.neu.push(n)
      e.geaendert = Date.now()
    })
    if (r.fehlt) return antwort(404, { fehler: 'Diesen Kursraum gibt es nicht (mehr).' })
    if (r.status) return antwort(r.status, { fehler: r.fehler })
    return antwort(200, { ok: true, notiz: n })
  }

  if (b.a === 'loeschen') {
    const e = await store.get(key, { type: 'json' })
    if (!e) return antwort(200, { ok: true })
    if (!b.mkey || (await hash(b.mkey)) !== e.mod) return antwort(403, { fehler: 'Nur die Moderation darf den Kursraum löschen.' })
    await store.delete(key)
    return antwort(200, { ok: true })
  }

  return antwort(400, { fehler: 'Unbekannte Aktion' })
}

export const config = { path: '/api/kurs' }
