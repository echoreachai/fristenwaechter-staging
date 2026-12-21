# Fristen-Wächter – Arabisch (Web 2026-12-21b)

## Was neu ist
- Arabisch (العربية) im Menü „🌐 Sprache / Language“. Arabisch eingestellte Geräte
  schalten bei „Automatisch“ von selbst um.
- Die Oberfläche läuft dann von rechts nach links.
- Fünf arabische Mehrzahlformen; arabische Ziffern im Betrags- und Zinsfeld.
- Service Worker: Cache `v13`.

## Vor dem Live-Gang
- Übersetzung von Muttersprachlern gegenlesen lassen, vor allem Fristen, Kündigung
  und den Pro-Kauf.
- Auf echten Geräten testen (iOS und Android).
- Name, Adresse und Anbieter mit lateinischen Buchstaben eintragen: Das Kündigungs-PDF
  kann keine arabische Schrift darstellen.

## Übernehmen
Dieselben Dateien wie im nächsten Abschnitt.

---

# Fristen-Wächter – Spanisch, Griechisch, Ukrainisch, Armenisch (Web 2026-12-21a)

## Was neu ist
- Vier weitere Sprachen im Menü „🌐 Sprache / Language“. Geräte in diesen Sprachen
  schalten bei „Automatisch“ von selbst um.
- Richtige Mehrzahlformen je Sprache (z. B. ukrainisch 1 день, 2 дні, 5 днів).
- Korrektur in allen Sprachen: Stempel zeigt „1 TAG ÜBERFÄLLIG“ statt „1 TAGE ÜBERFÄLLIG“.
- Service Worker: Cache `v12`.

## Vor dem Live-Gang
- Übersetzungen von Muttersprachlern gegenlesen lassen, vor allem Fristen, Kündigung
  und den Pro-Kauf (Texte stehen in `i18n.js`).
- Auf echten Geräten testen, besonders „Automatisch“ in der iOS-App.

## Übernehmen
Live-Repo: i18n.js, index.html, app.js, styles.css, sw.js sowie index.html, app.js und
styles.css aus android-web/ und ios-web/. Der iOS-Workflow muss `i18n.js` nach `www/`
kopieren (siehe unten).

---

# Fristen-Wächter – Englisch, CSP & Zugangsdaten für iOS (Web 2026-12-19a)

## Was neu ist
- **Sprachauswahl:** Menü ☰ → „🌐 Sprache / Language“: Automatisch (Gerätesprache),
  Deutsch oder English. Ohne eigene Wahl folgt die App der Gerätesprache, d. h. Nutzer
  mit englisch eingestelltem Handy sehen die App ab diesem Update auf Englisch.
  Kündigungs-/Einspruchsschreiben, Datenschutz und Impressum bleiben deutsch.
- **Content-Security-Policy** in allen drei `index.html` (Root, android-web, ios-web).
  Das Inline-Skript im `<head>` ist nach `i18n.js` umgezogen, pdf.js wird erst bei
  Bedarf geladen.
- **iOS:** `ios-web/` hat jetzt die Zugangsdaten-Funktion und das Barrierefreiheits-
  Update (ios-web/app.js und styles.css entsprechen dem Root-Stand, index.html bis
  auf die iOS-Viewport-Zeile).
- Service Worker: Cache `v11`, `i18n.js` ist Teil des Offline-Caches.

## Getestet
Browser-Tests (Chromium, deutsche und englische Gerätesprache) für Root, Android- und
iOS-Variante: Abo mit Zugangsdaten anlegen (Passwort nicht im Klartext gespeichert),
Foto- und PDF-Scan mit Texterkennung, Sprachwechsel, Kündigungs-PDF, verschlüsseltes
Backup + Import, App ohne `i18n.js` (läuft deutsch weiter). Keine CSP-Verletzungen.
**Nicht** getestet: echte Geräte / native Builds.

## Übernehmen
1. Live-Repo: index.html, app.js, **i18n.js (neu)**, styles.css, sw.js, codemagic.yaml,
   android-web/index.html, android-web/app.js, android-web/styles.css,
   ios-web/index.html, ios-web/app.js, ios-web/styles.css kopieren.
2. **iOS-Workflow in codemagic.yaml (Live-Repo):** in der `cp`-Zeile, die die Web-Dateien
   nach `www/` kopiert, `i18n.js` ergänzen. Fehlt sie, bleibt die App deutsch und der
   Sprach-Menüpunkt wirkungslos – kaputt geht aber nichts.
3. Android bekommt das Web-Update ohne neues App-Paket; iOS braucht einen neuen Build
   (ggf. APP_VERSION / MARKETING_VERSION erhöhen).

---

# Fristen-Wächter – Zugangsdaten bei Abos (Web 2026-11-25a)

## Was neu ist
- Beim Anlegen eines Abos: aufklappbarer Bereich „🔑 Zugangsdaten speichern (optional)“
  mit Login, Passwort und Login-Seite.
- An jeder Abo-Karte: Button „🔑 Zugangsdaten“ (bzw. „Zugang hinzufügen“). Dort kannst du
  die Daten ansehen, das Passwort einblenden und kopieren, die Login-Seite öffnen,
  die Daten bearbeiten oder entfernen.
- Das Passwort ist verdeckt. Eingeblendet verschwindet es nach 30 Sekunden wieder.
  Kopierte Passwörter werden nach 60 Sekunden aus der Zwischenablage gelöscht,
  solange die App offen ist. Geht die App in den Hintergrund, schließt sich der Dialog.

## So funktioniert die Verschlüsselung
- AES-GCM mit 256 Bit. Der Schlüssel wird beim ersten Speichern auf dem Gerät erzeugt
  und als nicht exportierbarer Schlüssel in der App-Datenbank (IndexedDB) abgelegt.
  Er kann nicht ausgelesen oder kopiert werden. Ver- und entschlüsseln kann nur die App selbst.
- In den gespeicherten Einträgen steht nur der verschlüsselte Text.
- Backup ohne Passwort: Zugangsdaten werden weggelassen (Hinweis im Export-Dialog).
- Backup mit Passwort: Zugangsdaten sind enthalten, geschützt durch das Backup-Passwort.
  Beim Wiederherstellen werden sie sofort mit dem Schlüssel des neuen Geräts verschlüsselt.
- Werden die App-Daten gelöscht oder die App neu installiert, ist der Schlüssel weg.
  Die App meldet das und bittet um Neueingabe. Deshalb: verschlüsseltes Backup machen.

## Was es nicht schützt
- Wer dein entsperrtes Handy mit geöffneter App in der Hand hat, kann die Daten ansehen.
  Eine zusätzliche Sperre per Face ID / Fingerabdruck wäre der nächste Schritt.
- Android: Die App läuft als Web-App unter echoreachai.github.io. Alle Seiten unter
  dieser Adresse teilen sich denselben Speicher, auch andere Repos von dir auf GitHub Pages
  (z. B. eine Staging-Version). Dort nur eigenen, vertrauenswürdigen Code veröffentlichen.

## Übernehmen
1. Staging: index.html, app.js, styles.css, sw.js, ios-web/index.html, ios-web/app.js,
   ios-web/styles.css kopieren und testen.
2. Live-Repo: dieselben Dateien. Android bekommt das Update ohne neues App-Paket.
3. iOS: neuer Build über Codemagic. Ist Version 1.3 schon eingereicht oder live,
   in codemagic.yaml APP_VERSION auf "1.4" setzen (und MARKETING_VERSION in project.pbxproj).
