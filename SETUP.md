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

## Teil B: Konten (Supabase, kostenlos)

Lumi bekommt ein eigenes Supabase-Projekt, getrennt von armoire.

1. Öffne supabase.com/dashboard und melde dich an.
2. Tippe auf **New project**. Name: `lumi`. Datenbank-Passwort: auf **Generate a password** tippen (das brauchst du nicht wieder). Region: **Central EU (Frankfurt)**. Dann **Create new project**. Kurz warten.
3. Links auf **SQL Editor** tippen, dann **New query**.
4. Öffne in einem zweiten Tab github.com/Marv1n120/Lumi/blob/main/supabase/setup.sql, tippe auf das Kopieren-Symbol oben rechts über dem Text.
5. Zurück im SQL Editor: Text einfügen und **Run** tippen. Es sollte "Success. No rows returned" erscheinen.
6. Links auf **Authentication**, dann **URL Configuration**. Bei **Site URL** eintragen: `https://marv1n120.github.io/Lumi/` und speichern. Bei **Redirect URLs** dieselbe Adresse hinzufügen.
7. E-Mails: Wie bei armoire unter **Project Settings > Authentication > SMTP Settings** das Gmail-Konto der App eintragen (Host smtp.gmail.com, Port 465, Benutzer die Gmail-Adresse, Passwort das App-Passwort). Du kannst dasselbe App-Passwort wie bei armoire nehmen. Ohne eigenes SMTP schickt Supabase nur sehr wenige Mails pro Stunde.

## Teil C: Lumi mit Supabase verbinden

1. In Supabase links auf **Project Settings**, dann **API** (bzw. **Data API** und **API Keys**).
2. Kopiere die **Project URL** (beginnt mit https:// und endet auf .supabase.co).
3. Kopiere den **anon** bzw. **publishable** Schlüssel. Der darf in die App, er ist öffentlich gedacht. Den **service_role** bzw. **secret** Schlüssel niemals kopieren.
4. Öffne github.com/Marv1n120/Lumi/blob/main/config.js und tippe auf den Stift (Bearbeiten).
5. Trage beides zwischen die Anführungszeichen ein:
   `supabaseUrl: "https://....supabase.co", supabaseKey: "dein Schlüssel"`
6. Unten auf **Commit changes** tippen. Nach ein bis zwei Minuten ist es online.

## Teil D: Auf das iPhone legen

1. Öffne https://marv1n120.github.io/Lumi/ in **Safari**.
2. Tippe auf **Teilen** (Viereck mit Pfeil), dann **Zum Home-Bildschirm**, dann **Hinzufügen**.
3. Lumi vom Home-Bildschirm öffnen, die Fragen beantworten, dann ··· Einstellungen (Zahnrad) > Konto > **Neues Konto anlegen**.
4. Bestätigungs-Mail öffnen, Link antippen, zurück in Lumi und **Anmelden**.

Deine Freundin macht Teil D genauso auf ihrem iPhone, mit ihrer eigenen E-Mail.

## Teil E: Apple Health

Die genaue Anleitung für den Kurzbefehl steht in Lumi selbst: Startseite, Kachel **Schritte**, **Verbinden** (oder Einstellungen > Apple Health).

- Ohne Konto: Der Kurzbefehl kopiert die Werte, in Lumi tippst du auf **Einsetzen**.
- Mit Konto geht es ganz automatisch. Wenn du **setup.sql** schon vor dem 11.12.2026 ausgeführt hast, führe es einmal neu aus (wie Teil B, Schritt 3 bis 5). Erst dann klappt „Schlüssel erstellen“.
