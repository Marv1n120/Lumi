# Lumi einrichten (Schritt für Schritt am iPad)

Du brauchst das nur einmal. Jeder Schritt steht für sich, du kannst zwischendurch aufhören.

## Teil A: Lumi ins Internet stellen (GitHub Pages, kostenlos)

GitHub Pages ist nur bei öffentlichen Projekten kostenlos. Im Code stehen keine Passwörter, das ist also unbedenklich. Deine Daten liegen nie im Code.

1. Öffne in Safari github.com/Marv1n120/Lumi und melde dich an.
2. Tippe oben auf **Settings** (Zahnrad). Wenn du es nicht siehst: oben rechts auf die drei Punkte tippen.
3. Ganz nach unten scrollen bis **Danger Zone**. Tippe auf **Change visibility**, dann **Change to public**, und bestätige.
4. Links im Menü (oder oben über das Menü) auf **Pages** tippen.
5. Bei **Source** "Deploy from a branch" wählen. Bei **Branch** "main" und "/ (root)" wählen, dann **Save**.
6. Ein bis zwei Minuten warten. Lumi ist dann unter **https://marv1n120.github.io/Lumi/** erreichbar.

Ab hier funktioniert Lumi schon, nur noch ohne Konto (alles bleibt auf dem Gerät).

## Teil B: Konten (das Supabase-Projekt von armoire)

Lumi nutzt dasselbe Supabase-Projekt wie armoire. Damit gilt ein Konto für beide Apps, und die Apps können sich Daten zeigen (Training und Zyklus in armoire, Reise in Lumi). Ein neues Projekt ist nicht nötig. E-Mail-Versand (Gmail) ist dort schon eingerichtet.

1. Öffne supabase.com/dashboard und tippe auf dein **armoire**-Projekt.
2. Links auf **SQL Editor** tippen, dann **New query**.
3. Öffne in einem zweiten Tab github.com/Marv1n120/Lumi/blob/main/supabase/setup.sql und tippe auf das Kopieren-Symbol oben rechts über dem Text.
4. Zurück im SQL Editor: Text einfügen und **Run** tippen. Es sollte "Success. No rows returned" erscheinen. Alles von Lumi heißt dort `lumi_…`, armoire wird nicht verändert.
5. Links auf **Authentication**, dann **URL Configuration**. Die **Site URL** bleibt die von armoire, nicht ändern. Bei **Redirect URLs** auf **Add URL** tippen und `https://marv1n120.github.io/Lumi/` eintragen, speichern. Dann führen Bestätigungs- und Passwort-Mails aus Lumi zurück zu Lumi.

Hattest du schon ein eigenes Projekt „lumi“ angelegt: Das wird nicht gebraucht und kann gelöscht werden (dort **Project Settings > General > Delete project**).

## Teil C: Lumi mit Supabase verbinden

Schon erledigt: In `config.js` stehen Adresse und öffentlicher Schlüssel des armoire-Projekts.

## Teil D: Auf das iPhone legen

1. Öffne https://marv1n120.github.io/Lumi/ in **Safari**.
2. Tippe auf **Teilen** (Viereck mit Pfeil), dann **Zum Home-Bildschirm**, dann **Hinzufügen**.
3. Lumi vom Home-Bildschirm öffnen, die Fragen beantworten, dann Einstellungen (Zahnrad) > Konto > **Anmelden** mit derselben E-Mail und demselben Passwort wie bei armoire.
4. Wer noch kein Konto hat: **Neues Konto anlegen**, Bestätigungs-Mail öffnen, Link antippen, zurück in Lumi und **Anmelden**. Das Konto gilt dann auch für armoire.

Deine Freundin macht Teil D genauso auf ihrem iPhone, mit ihrer eigenen E-Mail.

## Teil E: Apple Health

Die genaue Anleitung für den Kurzbefehl steht in Lumi selbst: Startseite, Kachel **Schritte**, **Verbinden** (oder Einstellungen > Apple Health).

- Ohne Konto: Der Kurzbefehl kopiert die Werte, in Lumi tippst du auf **Einsetzen**.
- Mit Konto geht es ganz automatisch. Voraussetzung ist Teil B. Erst dann klappt „Schlüssel erstellen“.

## Teil F: Gemeinsame Einkaufsliste (einmalig)

Damit du die Einkaufsliste mit deiner Freundin teilen kannst, braucht der Server einmal einen neuen Teil. Das machst nur du, deine Freundin nicht.

1. Öffne supabase.com/dashboard und tippe auf dein **armoire**-Projekt.
2. Links auf **SQL Editor** tippen, dann **New query**.
3. Öffne in einem zweiten Tab github.com/Marv1n120/Lumi/blob/main/supabase/einkauf.sql und tippe auf das Kopieren-Symbol oben rechts über dem Text.
4. Zurück im SQL Editor: Text einfügen und **Run** tippen. Es sollte "Success. No rows returned" erscheinen.

Danach in Lumi:
1. **Essen** › **Einkauf** › **Jemanden einladen**, dann **Einladung schicken** und an deine Freundin senden (z. B. per WhatsApp).
2. Deine Freundin öffnet Lumi (angemeldet mit ihrem Konto) › **Essen** › **Einkauf** › **Code eingeben**, tippt den Code ein und **Beitreten**.

## Teil G: Skincare-Updates automatisch im Kalender (einmalig, freiwillig)

Ohne diesen Teil geht es auch: In Lumi unter **Haut** › **Deine Routine** trägt **In den Kalender** den nächsten Termin einmal ein. Mit diesem Teil stehen alle künftigen Termine automatisch im Kalender.

Erst der Server (nur du, einmal):
1. Öffne supabase.com/dashboard und tippe auf dein **armoire**-Projekt.
2. Links **SQL Editor**, dann **New query**.
3. In einem zweiten Tab github.com/Marv1n120/Lumi/blob/main/supabase/kalender.sql öffnen, oben rechts über dem Text auf das Kopieren-Symbol tippen.
4. Zurück im SQL Editor: einfügen, **Run**. Es sollte "Success. No rows returned" erscheinen.
5. Links **Edge Functions**, dann **Deploy a new function** › **Via Editor**.
6. Als Namen genau `lumi-kalender` eintragen.
7. In einem zweiten Tab github.com/Marv1n120/Lumi/blob/main/supabase/functions/lumi-kalender/index.ts öffnen und kopieren. Im Editor den Beispieltext ganz löschen und einfügen.
8. **Deploy function** tippen.
9. Danach in der Funktion auf **Settings** (oder Details) und **Verify JWT** (bzw. "Enforce JWT verification") **ausschalten**, dann speichern. Sonst kann dein Kalender die Termine nicht abrufen.

Dann auf dem iPhone (jede Person einmal):
1. Lumi › **Haut** › **Deine Routine** › **Routine starten** (falls noch nicht).
2. Unten bei **Skincare-Update** auf **Kalender verbinden**, dann **Lumi-Kalender einrichten**, dann **Abonnieren**.
3. Im Fenster des iPhones **Abonnieren** und **Hinzufügen** tippen.
Der Kalender lädt neue Termine selbst nach, das kann ein paar Stunden dauern.
