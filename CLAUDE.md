# Lumi – Gesundheits-App (Projektkontext für Claude Code)

Besitzer: Marvin, für sich und seine Freundin. Sprache der App und aller Antworten: Deutsch. Keine Emojis. Mobile-first PWA (iPhone, Home-Bildschirm). Marvin arbeitet nur am iPad: jeden Schritt, den er selbst machen muss, einzeln und einfach erklären. Konzept: Claude Doc "Health-App Konzept".

## Technik
- `index.html` (HTML, CSS, Vanilla JS, kein Build), `manifest.json`, `sw.js` (bei jeder Veröffentlichung `VERSION` hochzählen, jetzt `lumi-v4`), `config.js` (`LUMI_CONFIG` = Supabase-URL und anon-Key; leer = nur lokal), `vendor/supabase.js` (supabase-js 2.120.0 UMD), `fonts/` (Fraunces 500/600, DM Sans 400/500/700, OFL), Icons per Playwright aus der Katze gerendert.
- Zustand `S` in IndexedDB (db "lumi", store "kv", key "state"), Sync-Meta `M` unter key "sync". `fixS()` ergänzt fehlende Felder. `render()` mit try/catch und Fehlerkarte.
- UI: Event-Delegation `data-a`/`data-v`, Handler-Map `H`. Eingabefelder `data-f` schreiben bei `input` direkt in `S.prof` ohne Neuzeichnen. Tabs: start (Fitness), train, food, skin, set (Einstellungen über Zahnrad).
- Cloud-Funktionen heißen `c…` (`cInit`/`cloudInit`, `cSync`, `cDirty`), nie zwei globale Funktionen gleichen Namens (Lehre aus armoire).

## Design
Stil C "Salbei & Sand" mit Startseiten-Aufbau aus Entwurf A. Farben: Sand #F4F1EA, Salbei #7FA084/#4E7356/#DCE6D8, Tinte #26302A, Terrakotta #C9705A, Blush #F2D4C8, Karamell #D9A877, Fell #F3D9B8. Sanfte Animationen (`rise`, `pop`, `ring`, `grow`), `prefers-reduced-motion` respektiert. Katze ohne Namen (`catSVG(pose)`: sit, lift, cheer, sleep, mask, bowl), abschaltbar (`S.set.cat`).

## Berechnung (`calc`)
Mifflin-St Jeor (+5 Herren, −161 Damen) × Alltag [1.2, 1.375, 1.55, 1.725]. Ziel: Abnehmen −500 (nicht unter 75 % des Bedarfs bzw. 1200/1500 kcal, nie über Bedarf), Halten 0, Zunehmen +300, Muskeln +250. Eiweiß g/kg 2,0/1,4/1,8/2,0, Fett 28 %, Rest Kohlenhydrate, Wasser 35 ml/kg auf 100 ml gerundet, mindestens 1500 ml.

## Konten und Sync (Supabase)
Eigenes Projekt (nicht das von armoire). `supabase/setup.sql`: Tabelle `records` (user_id, k, data jsonb, deleted, updated_at), PK (user_id, k), Trigger setzt updated_at/user_id, RLS, GRANTs. Schlüssel: `prof`, `set`, `onb`, `d/<YYYY-MM-DD>` (Tageswerte). Abgleich: holen (updated_at > cur − 60 s), dann geänderte Hashes hochladen (upsert user_id,k). Konflikt: spätere Änderung gewinnt (`M.mt`), erster Abgleich eines Geräts: Cloud gewinnt. Kontowechsel: Rückfrage, lokale Daten ersetzen. Login E-Mail/Passwort, Passwort vergessen über `PASSWORD_RECOVERY`.

## Stand
Schritt 1 fertig (10.12.2026): Einführung (7 Schritte inkl. Einwilligung Gesundheitsdaten), Profil Herren/Damen, Ziele, Startseite (Kalorienring, Makros, Schritte-Platzhalter, Wasser in ml: Knöpfe "+ 100 ml" und "−", Anzeige "noch 800 ml" bzw. "noch 1,2 l" über `fmtMl`, Tageswert `d.ml`, Ziel 35 ml/kg auf 100 ml gerundet, mind. 1,5 l; alte Gläser-Werte `d.water` werden in `fixS` mit 250 ml umgerechnet), Platzhalter Training/Essen/Haut, Einstellungen (Profil, Katze, Konto, Export, Gerät leeren). Tests: `e2e/smoke.js` (Grundablauf) und `e2e/full.js` (alle Ansichten bei 320 und 390 px, Querscrollen, Tippflächen ab 40 px, alle Knöpfe, Export, Gerät leeren, Abgleich mit Supabase-Attrappe `e2e/mock-supabase.js`: zwei Geräte, Konflikte, offline, Fehler, Kontowechsel, Passwort-Link auf neuem Gerät). Dateien über `e2e/srv.js` (Playwright-route). SQL getestet gegen Postgres 16 mit nachgebautem auth (RLS, fremde user_id wird überschrieben, anon gesperrt).

## Bauplan
2 Fitness/Kurzbefehl (Apple Health), 3 Training, 4 Essen & Einkauf, 5 Zyklus (nur Damen, Speicherort wählbar), 6 Märkte/Angebote, 7 KI ("Weg B": Claude-Artefakt mit `sample` auf dem eigenen Konto, kein API-Key) & Haut (Gesichtsfotos nur auf dem Handy).

## Fehleranalyse 10.12.2026
Behoben: leere dunkle Leiste während der Einführung (`nav[hidden]`), Eingabefelder und Auswahlknöpfe in Karten weiß auf weiß, Wasser-Knöpfe überdeckten die Beschriftung auf kleinen iPhones (jetzt Zeile `.wb` mit "−" und "+ Glas"), Nährwerte brachen bei 320 px um, Startseite zeigte bei ungültigem Profil "0 kcal" (jetzt Hinweis "Bitte prüfe dein Profil"), Einstellungen zeichneten beim Tippen alles neu (jetzt nur `#goals`, Tastatur bleibt offen), Konflikt-Zeit `M.mt` wurde nur beim ersten Ändern gesetzt, Kontowechsel zeichnete nicht neu. Neu: "Ich habe schon ein Konto" in der Einführung (`U.login`, Handler `obl`), Passwort-Link funktioniert auch auf neuem Gerät, Enter-Taste (weiter bzw. anmelden), Export auf iPhone/iPad über Teilen-Menü. Offline-Start mit Service Worker geprüft.
