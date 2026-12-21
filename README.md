# Fristen-Wächter (PWA)

Eine installierbare Web-App zum Verfolgen von Widerrufs- und Kündigungsfristen.
Alle Daten (inkl. Fotos/PDFs) bleiben **nur auf deinem Gerät** (localStorage) —
es gibt keinen Server, der Daten sammelt.

## Änderungen werden nicht sichtbar? (Service-Worker-Cache)

Die App merkt sich Dateien für die Offline-Nutzung. Ab dieser Version lädt
sie ihre eigenen Dateien **netzwerk-zuerst** nach, das heißt: Sobald du
eine neue Version ins Repo hochlädst und dein Handy online ist, sollte die
App beim nächsten Öffnen automatisch aktuell sein.

Falls trotzdem noch der alte Stand angezeigt wird (z. B. weil eine ältere
Version der App bei dir installiert war, die noch die alte Cache-first-
Strategie genutzt hat), einmalig:

1. App schließen (aus den zuletzt geöffneten Apps entfernen, nicht nur
   minimieren).
2. In Chrome: **Drei-Punkte-Menü → Einstellungen → Datenschutz und
   Sicherheit → Browserdaten löschen** → nur "Bilder und Dateien im Cache"
   für den Zeitraum "Letzte Stunde" (oder gezielt die Website-Daten für
   deine GitHub-Pages-Domain löschen, falls Chrome das anbietet).
3. App erneut öffnen (ggf. neu installieren).

Danach greift wieder die neue, netzwerk-zuerst-Strategie und Updates
kommen zuverlässig an.

## Warum hosten?

Damit Android Chrome die App als "echte" App anbietet (Icon auf dem
Homescreen, Vollbild, Offline-Nutzung), muss sie über **HTTPS** ausgeliefert
werden. Einfaches Doppelklicken der `index.html` reicht dafür nicht aus.
Der schnellste kostenlose Weg ist GitHub Pages.

## In 5 Minuten live schalten (GitHub Pages)

1. Erstelle ein neues, öffentliches GitHub-Repository (z. B. `fristen-waechter`).
2. Lade alle Dateien aus diesem Ordner in das Repository hoch (per Web-Oberfläche
   "Add file → Upload files", oder per Git).
3. Gehe zu **Settings → Pages**.
4. Bei "Source" wähle den `main`-Branch und den Ordner `/ (root)`. Speichern.
5. Nach ca. 1 Minute ist die App unter `https://DEIN-NUTZERNAME.github.io/fristen-waechter/` erreichbar.

Alternativen mit demselben Ergebnis: Netlify oder Vercel (Ordner per Drag &
Drop hochladen, fertig).

## Auf dem Android-Handy installieren

1. Öffne den Link (siehe oben) in **Chrome** auf deinem Handy.
2. Tippe oben rechts auf das Drei-Punkte-Menü.
3. Wähle **"App installieren"** bzw. **"Zum Startbildschirm hinzufügen"**.
4. Die App erscheint danach wie jede andere App auf deinem Homescreen —
   mit eigenem Icon, ohne Browser-Leiste.

## Erinnerungen / Benachrichtigungen

Beim ersten Öffnen fragt die App nach der Berechtigung für Benachrichtigungen.
Sobald aktiviert, bekommst du eine Benachrichtigung, wenn eine Frist in ≤ 3
Tagen abläuft oder bereits überfällig ist — jedes Mal, wenn du die App öffnest
oder sie im Hintergrund-Tab aktiv ist.

**Wichtige Einschränkung:** Echte Push-Benachrichtigungen bei einer
komplett geschlossenen App erfordern einen Server (Web Push API) — das ist
hier bewusst nicht eingebaut, damit keine Daten irgendwo hochgeladen werden.
Auf manchen Android-Chrome-Versionen versucht die App zusätzlich, eine
"Periodic Background Sync" zu registrieren (prüft still im Hintergrund,
ca. alle 12 Stunden) — das ist aber herstellerabhängig und nicht garantiert.
Am zuverlässigsten: Öffne die App kurz, wenn du an dringende Fristen erinnert
werden willst.

## Zahlungsdaten bei "Offene Rechnung" (IBAN, Zahlungsempfänger, Referenz)

Bei Einträgen vom Typ **Offene Rechnung** gibt es zusätzliche Felder für
Zahlungsempfänger, IBAN und eine Rechnungs-/Verwendungszweck-Nummer — alle
werden beim Foto-/PDF-Scan automatisch mit ausgefüllt, wenn im Beleg
erkennbar:

- **IBAN**: wird per Prüfsummen-Berechnung (ISO-7064-Verfahren) erkannt und
  validiert, damit nicht irgendeine Zahlenfolge im Text fälschlich als IBAN
  übernommen wird. Auf der Karte gibt es einen "IBAN kopieren"-Button für
  die Überweisung.
- **Zahlungsempfänger**: wird anhand von Begriffen wie "Zahlungsempfänger",
  "Kontoinhaber" oder "Begünstigter" gesucht; ohne expliziten Treffer wird
  ersatzweise der erkannte Anbieter-Name übernommen (in den meisten Fällen
  ist der Rechnungssteller auch der Kontoinhaber).
- **Referenznummer**: je nach Kategorie wird nach Rechnungsnummer,
  Kundennummer, Aktenzeichen o. ä. gesucht — die Schlüsselwörter
  unterscheiden sich zwischen Rechnung, Abo und Strafzettel.

Auch die **Betrags-Erkennung** wurde verbessert: Sie bevorzugt jetzt
eindeutig die Gesamtsumme ("Gesamtbetrag", "Endbetrag") und überspringt
bewusst Zwischensummen wie "Nettobetrag", damit nicht versehentlich der
Betrag vor Mehrwertsteuer übernommen wird.

## Verbesserte Erkennung (Anbieter, Zahlungsempfänger, Betrag)

- **Anbieter/Zahlungsempfänger**: Die App bewertet jetzt Textzeilen im Beleg
  nach Position und Schriftgröße statt einfach nur die erste Zeile zu
  nehmen — Firmennamen im Briefkopf stehen meist oben rechts oder in
  größerer Schrift, genau das wird jetzt bevorzugt erkannt. Bei
  "Zahlungsempfänger" wird zuerst nach einem expliziten Stichwort gesucht
  ("Zahlungsempfänger", "Kontoinhaber" …), dann dasselbe Verfahren wie beim
  Anbieter angewandt, als letzte Rückfallebene das bereits erkannte
  Anbieter-Feld.
- **Betrag-Priorität**: Erkennt zuerst "Gesamtbetrag"/"Gesamtsumme", dann
  "Überweisungsbetrag"/"zu zahlen(der Betrag)", erst danach die bisherigen,
  allgemeineren Stichwörter.

## Deutlicherer Scan-Hinweis

Während ein Foto/PDF gelesen wird, zeigt die App jetzt einen auffälligen
Hinweis mit Lade-Spinner (statt eines kleinen grauen Texthinweises) —
leichter zu erkennen, dass die Erkennung noch läuft.

## Pro-Funktionen (vorbereitet, Bezahlung folgt)

Drei Pro-Funktionen sind eingebaut. Gesteuert wird alles oben in `app.js`:

- `PRO_GATING_ENABLED` — steht auf **false**, solange der Kauf über Google
  Play / App Store noch nicht eingebaut ist. Dann sind alle Funktionen für
  alle frei, niemand wird ausgesperrt. Zum Testen der Sperren im
  Staging-Repo auf `true` setzen.
- `FREE_ENTRY_LIMIT` — Anzahl offener Einträge in der Gratis-Version (10).
- `isPro()` — wird später gegen den echten Abo-Status getauscht.

**1. Unbegrenzte Einträge:** Gratis sind 10 offene Einträge möglich.
Erledigte Einträge zählen nicht mit, Garantien schon. Beim 11. erscheint
das Pro-Fenster.

**2. Ersparnis-Auswertung:** Kachel "💶 Gespart <Jahr>" im Dashboard. Gezählt
werden Abos, die rechtzeitig (am oder vor dem Fristende) als erledigt =
gekündigt markiert wurden: monatlicher Betrag × 12, jährlicher bzw.
einmaliger Betrag × 1, dem Jahr der Kündigung zugeordnet. Dafür gibt es bei
Abos das neue Feld "Zahlungsintervall"; beim Abhaken wird das Datum
gespeichert.

**3. Abo-Serien:** Checkbox "🔁 Als Serie fortsetzen" bei Abos. Verstreicht
die Frist ohne Kündigung, springt sie automatisch ein Intervall weiter
(Monatsenden korrekt, z. B. 31.01. → 28.02.). War die App länger zu, wird
entsprechend mehrfach weitergesetzt.

**Tarife:** 9,99 € / Jahr (vorausgewählt) oder 0,99 € / Monat. Produkt-IDs
in `PRO_PRODUCTS` (app.js): `fristenwaechter_pro_yearly` und
`fristenwaechter_pro_monthly` — exakt so in beiden Store-Konsolen anlegen.

Der Button "Pro freischalten" ist ein Platzhalter, bis Play Billing bzw.
StoreKit angebunden sind.

## Garantie-Archiv

Eigener Bereich für Kaufbelege und Garantiefristen — bewusst getrennt von
den übrigen Fristen, da seltener gebraucht. Erreichbar über das Menü (⋮)
→ "🛡️ Garantie-Archiv" oder direkt über die Kachel "🛡️ Garantien" im
Dashboard (die Zahl zeigt aktive Garantien und färbt sich gelb, sobald
eine davon bald abläuft).

- Neue Garantie: Kaufdatum + Garantiedauer in Jahren (Standard: 2) — das
  Garantie-Ende wird automatisch berechnet (Schaltjahre korrekt).
- Beim Scan eines Kassenbons/Kaufbelegs sucht die Texterkennung gezielt
  nach Kaufdatum/Bondatum, dazu Händler und Betrag wie gewohnt.
- Garantien erscheinen nicht in der normalen Fristen-Liste und zählen
  nicht in Dringend/Bald/Aktiv/Gesamt mit.
- Lange Laufzeiten zeigt der Stempel in Monaten statt Tagen an.
- Wird bei Backup-Export/-Import vollständig mitgesichert.

## Mehrseitige Belege scannen

Nach dem ersten Foto erscheint ein Button **"+ Weitere Seite
hinzufügen"** (nur bei Fotos, nicht bei PDF — ein PDF kann ja bereits von
sich aus mehrseitig sein). Jede hinzugefügte Seite erscheint als
Miniaturansicht mit Seitenzahl und einem "×"-Button zum Entfernen.
Maximal 10 Seiten pro Beleg.

Die Texterkennung läuft über alle Seiten hinweg zusammen: Findet Seite 1
z. B. den Anbieter und das Datum, aber Seite 2 erst den Gesamtbetrag,
werden beide Treffer übernommen — ein bereits gefundener Wert wird durch
eine spätere Seite nicht mehr überschrieben, nur noch offene Felder
werden weiter befüllt. Beim Ansehen des gespeicherten Belegs
("Beleg ansehen") werden alle Seiten untereinander zum Scrollen
angezeigt.

## Texterkennung (OCR) beim Foto-Upload

Beim Hochladen eines Fotos (Lieferschein, Bescheid, Rechnung) liest die App
automatisch Datum, Betrag und einen Anbieter-Vorschlag aus dem Bild und
trägt sie ins Formular ein. Das läuft komplett im Browser (Tesseract.js),
es wird kein Foto irgendwohin hochgeladen.

Bei **PDF-Belegen** wird zuerst versucht, die eingebettete Textebene direkt
auszulesen (schnell, exakt, funktioniert bei den meisten digital erzeugten
Rechnungen/Bescheiden). Enthält das PDF keine Textebene — etwa weil es ein
eingescanntes Dokument ist — rendert die App automatisch die erste Seite
als Bild und liest sie stattdessen per OCR, genau wie bei einem Foto.

Die Datumserkennung ist dabei **kategorie-abhängig**: Bei einer Retoure wird
das Erhalten-/Lieferdatum gesucht, bei Abo/Strafzettel/Rechnung dagegen
gezielt nach Frist- bzw. Fälligkeitsangaben ("Zahlbar bis", "Zahlungsziel",
"Kündigungsfrist" usw.) — nicht das allgemeine Briefkopf-Datum, das bei
Rechnungen meist weiter oben steht als die eigentliche Zahlungsfrist.

Einschränkungen im Standard-Umfang:

- Die Erkennung ist ein **Vorschlag**, keine Garantie — bitte vor dem
  Speichern kurz prüfen, besonders bei unscharfen Fotos oder ungewöhnlichen
  Belegformaten.
- Beim **ersten** Einsatz auf einem Gerät lädt der Browser einmalig die
  benötigten Bibliotheken/Sprachdaten (paar MB) von einem CDN nach — dafür
  ist kurz Internet nötig. Danach funktioniert die Erkennung auch offline.
- Bereits von Hand ausgefüllte Felder werden nicht überschrieben.

## Pro-Features (Vorbereitung)

Es gibt aktuell keine bezahlten Funktionen — die App ist komplett frei
nutzbar. Für den späteren Ausbau existiert bereits eine zentrale Stelle
im Code: `isPro()` ganz oben in `app.js`, die derzeit immer `false`
zurückgibt. Beim Einbau von Google Play Billing (Digital Goods API) wird
nur diese eine Funktion ausgetauscht — Feature-Gating an beliebiger
Stelle dann einfach über `if (!isPro()) { ... }`.

## Sicherheit

**Erneuter Scan nach Wiederherstellung des Stands vom 14.09.:** Alle
vorherigen Fixes (gepatchtes pdf.js, SRI-Prüfung, PDF-Viewer-Sandbox,
Typ-Whitelist gegen XSS beim Backup-Import, 600.000 PBKDF2-Runden,
`noopener/noreferrer`) sind intakt. Neu ergänzt:

- **Bild-Signatur-Prüfung**: Hochgeladene/importierte Bilder werden jetzt
  anhand der echten Datei-Signatur (Magic Bytes: PNG/JPEG/GIF/WEBP)
  geprüft statt nur anhand des behaupteten Datei-Präfixes.

**Content-Security-Policy (seit Web 2026-12-19a eingebaut):** `index.html`
(Root, `android-web/`, `ios-web/`) setzt per `<meta>` eine CSP:

```
default-src 'self';
script-src 'self' 'wasm-unsafe-eval' https://cdn.jsdelivr.net;
worker-src 'self' blob: https://cdn.jsdelivr.net;
connect-src 'self' https://cdn.jsdelivr.net;
style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
font-src 'self' https://fonts.gstatic.com;
img-src 'self' data: blob:;
frame-src 'self' data: blob:;
media-src 'none'; object-src 'none';
base-uri 'self'; form-action 'self'; manifest-src 'self'
```

Damit das ohne `'unsafe-inline'` bei Skripten funktioniert:

- Das frühe Barrierefreiheits-Skript aus dem `<head>` steckt jetzt in
  `i18n.js` (wird als normale Datei geladen).
- Das Inline-Modul für pdf.js wurde entfernt; `app.js` lädt pdf.js erst bei
  Bedarf per `import()` (schnellerer Start, gleiche gepatchte Version 4.9.155).
- pdf.js läuft mit `isEvalSupported: false`.
- Tesseract.js 5 lädt die deutschen Sprachdaten von `cdn.jsdelivr.net`
  (`@tesseract.js-data/deu`), deshalb ist kein weiterer Host nötig.

Getestet (Playwright, Chromium) für alle drei Varianten: Foto- und PDF-Scan,
Zugangsdaten-Tresor, Backup/Import, Kündigungs-PDF und Sprachwechsel – ohne
eine einzige CSP-Verletzung. **Wer neue externe Quellen einbindet, muss die
CSP in allen drei `index.html` erweitern**, sonst blockiert der Browser sie
still.

Die App wurde auf typische Web-Schwachstellen geprüft. Behoben:

- **pdf.js CVE-2024-4367** (Ausführung von beliebigem JavaScript über ein
  präpariertes PDF): Bibliothek von v3.11.174 auf v4.9.155 aktualisiert
  (dabei technisch auf ES-Module umgestellt, da neuere pdf.js-Versionen
  keinen klassischen `<script>`-Import mehr unterstützen).
- **Gespeichertes XSS über Backup-Import**: Ein unbekannter/manipulierter
  `entry.type` wurde früher roh ins HTML eingesetzt. Wird jetzt immer über
  eine feste Whitelist aufgelöst; importierte Einträge werden zusätzlich
  komplett auf ein festes, geprüftes Feld-Schema zurechtgestutzt.
- **PDF-Beleg-Viewer**: `iframe` läuft jetzt mit `sandbox`-Attribut (keine
  Skriptausführung), und es wird der tatsächliche Inhalt der Datei geprüft
  statt nur einem mitgeführten `mime`-Feld zu vertrauen.
- **Externe Bibliotheken**: jsPDF und Tesseract.js werden jetzt mit
  Subresource-Integrity-Prüfung (`integrity`-Attribut) geladen, sodass ein
  kompromittiertes CDN nicht unbemerkt anderen Code ausliefern könnte.
- **`window.open`**-Aufrufe nutzen jetzt zusätzlich zu `noopener` auch
  `noreferrer`.
- **Backup-Verschlüsselung**: PBKDF2-Runden von 200.000 auf 600.000 erhöht
  (aktuelle OWASP-Empfehlung für PBKDF2-HMAC-SHA256). Bestehende Backups
  bleiben entschlüsselbar, da jede Datei ihre eigene Rundenzahl mitführt.

## Alternativen vergleichen (bei Abo-Kündigungen)

Bei Abo-Einträgen gibt es einen Button **"Alternativen vergleichen"**, der
nur bei Klick aktiv wird (keine automatische Hintergrund-Abfrage). Er öffnet
ein Popup mit anklickbaren Optionen:

- der **offiziellen Anbieter-Seite**, falls die App den Dienst erkennt
  (u. a. Netflix, Disney+, Amazon Prime Video, Spotify, DAZN, WOW, Apple
  TV+, YouTube Premium, Audible, Paramount+, MagentaTV, Joyn, sowie die
  Mobilfunk-Anbieter Vodafone, Telekom, o2, 1&1, congstar),
- den unabhängigen Vergleichsportalen **Verivox** und **Check24** — aber
  nur, wenn die Kategorie des Eintrags dazu passt (aktuell: Streaming und
  Mobilfunk, mit jeweils verifizierten Sparten-Links). Bei anderen
  Abo-Arten (z. B. Fitnessstudio, Versicherung, Zeitschrift) werden diese
  beiden Buttons bewusst **nicht** angezeigt, statt einen unpassenden
  Vergleichslink zu zeigen,
- einer Google-Suche nach günstigeren Alternativen (Suchbegriff ist der
  Eintragstitel) — funktioniert für jede Kategorie.

Ein Klick auf eine Option öffnet die jeweilige Seite direkt in einem neuen
Tab, die App bleibt dabei im Hintergrund offen. Bewusst **keine festen
Preisangaben**: Da die App keinen Server und keine Live-Recherche zur
Laufzeit hat, würden eingebaute Preise mit der Zeit veraltet und
potenziell falsch sein. Links dagegen bleiben aktuell, weil sie direkt auf
die Quelle verweisen. Es handelt sich um reine Verlinkung, keine
Affiliate-/Provisions-Links.

## Kündigungs- und Einspruchsschreiben (PDF)

Bei Einträgen vom Typ **Abo-Kündigung** und **Strafzettel** gibt es auf der
Karte einen zusätzlichen Button ("Kündigung erstellen" bzw. "Einspruch
erstellen"), der eine fertig formatierte Brief-Vorlage als PDF erzeugt und
zum Download anbietet. Läuft komplett im Browser (jsPDF), es wird nichts
hochgeladen.

Damit das funktioniert:

- **Absenderdaten** einmalig hinterlegen: Menü (⋮) → "Absenderdaten" → Name,
  Straße, PLZ/Ort. Werden nur lokal gespeichert und für jeden Brief
  wiederverwendet.
- Beim Anlegen eines Abo- oder Strafzettel-Eintrags können optional
  **Kundennummer/Aktenzeichen** und die **Anbieter-/Behördenadresse**
  angegeben werden — beides landet dann automatisch im Schreiben. Ohne
  Adresse bleibt im PDF ein Platzhalter zum manuellen Ergänzen stehen.

Wichtig: Das erzeugte PDF ist eine **Vorlage**, kein geprüftes
Rechtsdokument — bitte vor dem Versand durchlesen, und bei einem
Einspruch ggf. noch eine eigene Begründung ergänzen (die App kennt die
Details deines Falls nicht und ist keine Rechtsberatung).

## Feedback senden

Über das Menü (⋮) → "Feedback senden" öffnet sich ein Textfeld. Beim
Klick auf "In Mail-App öffnen" wird die Standard-Mail-App des Handys mit
einer vorausgefüllten Nachricht an `echoreachai@gmail.com` geöffnet — dort
noch einmal auf Senden tippen, dann ist es raus.

Technischer Hinweis: Eine Web-App ohne eigenen Server kann E-Mails nicht
selbst und lautlos verschicken (dafür bräuchte es SMTP-Zugriff, den Browser
nicht haben). Der `mailto:`-Link ist der Standardweg dafür — er erfordert
einen zusätzlichen Tap in der Mail-App, dafür aber kein extra Konto und
keinen zusätzlichen Server.

## Backup & Wiederherstellung

Über das Menü (⋮ oben rechts im Header) lässt sich jederzeit ein
vollständiges Backup aller Einträge (inkl. hinterlegter Fotos/PDFs) als
Datei exportieren und auf einem anderen Gerät wieder importieren.

- **Exportieren**: erzeugt eine `.json`-Datei zum Herunterladen. Optional
  lässt sie sich mit einem selbst gewählten Passwort verschlüsseln
  (AES-256-GCM, Schlüssel wird lokal per PBKDF2 aus dem Passwort abgeleitet
  — das Passwort verlässt nie das Gerät und wird nirgends gespeichert).
  **Wichtig:** Das Passwort gibt es nur einmal — ohne Passwort lässt sich
  ein verschlüsseltes Backup nicht wiederherstellen.
- **Importieren**: Backup-Datei auswählen, bei verschlüsselten Backups das
  Passwort eingeben, dann entweder zu den vorhandenen lokalen Einträgen
  **hinzufügen** (Duplikate anhand der internen ID werden übersprungen)
  oder alle lokalen Einträge damit **ersetzen**.
- Die Verschlüsselung nutzt die Web-Crypto-API des Browsers und benötigt
  daher eine sichere Verbindung — funktioniert automatisch, sobald die App
  über HTTPS läuft (z. B. via GitHub Pages).

## Menü-Symbole (Android-Kompatibilität)

Die Symbole für "Backup exportieren"/"Backup importieren" im Menü nutzten
zwei seltene Pfeil-Sonderzeichen, die auf Android-Systemschriften oft
nicht dargestellt werden (leeres Kästchen), auf dem Desktop-Browser aber
schon (breitere Symbol-Schriftarten-Unterstützung). Auf die Standard-Emoji
📤/📥 umgestellt, die auf allen Plattformen zuverlässig dargestellt
werden — dieselben, die auch sonst im Menü verwendet werden.

## Suche & Sortierung

Unter den Filter-Reitern (Aktiv/Erledigt/Alle) gibt es jetzt ein Suchfeld
(durchsucht Titel, Notiz und Referenznummer) sowie eine Sortierauswahl:
Frist bald/spät zuerst, zuletzt hinzugefügt, oder alphabetisch. Hilfreich,
um bei vielen älteren Einträgen schnell etwas wiederzufinden — z. B. wenn
nicht mehr sicher ist, ob ein bestimmter Eintrag schon erledigt wurde.

## Kategorie "Sonstiges"

Fünfte Kategorie für alles, was in keine der anderen vier passt — mit
einem einfachen Frist-/Stichtag-Feld und optionaler Referenznummer.
Bekommt (anders als Abo/Strafzettel) keinen Kündigungs-/Einspruchsbrief
und keinen Alternativen-Vergleich, da diese Funktionen kategoriespezifisch
sind.

## Kategorien

- **Widerruf / Retoure** — Erhalten-Datum eintragen, 14-Tage-Frist wird automatisch berechnet.
- **Abo-Kündigung** — Kündigungsstichtag direkt eintragen.
- **Strafzettel** — Zahlungs-/Einspruchsfrist vom Bescheid eintragen.
- **Offene Rechnung** — Fälligkeitsdatum eintragen.

Bei allen vier Kategorien kann optional ein Betrag in € hinterlegt werden
(z. B. Rückerstattung, Bußgeld oder Rechnungssumme) — er erscheint dann
zusätzlich in der Übersicht.

## Sprache / Language

Die App gibt es auf **Deutsch, Englisch, Spanisch, Griechisch, Ukrainisch,
Armenisch und Arabisch**: **Menü ☰ → 🌐 Sprache / Language**. Ohne eigene Wahl
(*Automatisch*) folgt die App der Gerätesprache; nicht unterstützte Sprachen
bekommen Englisch.

- Datum, Beträge und Prozent folgen der Sprache (Englisch: `15/01/2027`,
  `€119.00`; Ukrainisch: `15.01.2027`, `119,00 €`). Im Englischen und
  Arabischen ist der Punkt das Dezimalzeichen. Kennt der Browser keine armenischen Formate (u. a.
  Chromium), wird das deutsche Format verwendet.
- **Arabisch** läuft von rechts nach links (`dir="rtl"`, Regeln am Ende von
  `styles.css`). Angezeigt werden die Ziffern 0–9; im Betrags- und Zinsfeld
  dürfen auch arabische Ziffern getippt werden (`٤٩٫٩٠` wird zu `49.90`).
- **Kündigungs- und Einspruchsschreiben bleiben immer deutsch**, da sie an
  deutsche Anbieter gehen. Datenschutz, Impressum und Support-Seite sind
  ebenfalls weiterhin nur deutsch. Die Texterkennung ist auf deutsche Belege
  ausgelegt.
- Die Wahl wird in `localStorage` (`fw_lang`) gespeichert; beim Umschalten
  lädt die App einmal neu.
- Die Übersetzungen wurden maschinell erstellt und sollten vor dem Live-Gang
  von Muttersprachlern gegengelesen werden.

**Technik:** Alle Texte stehen im Code auf Deutsch und laufen durch
`tr("Deutscher Text", {platzhalter})`. `i18n.js` enthält je Sprache ein
Wörterbuch (`DICT.en`, `DICT.es`, `DICT.el`, `DICT.uk`, `DICT.hy`, `DICT.ar`) und übersetzt
auch die festen Texte in `index.html`. Neue Texte: im Code mit `tr("…")`
umschließen und in jedem Wörterbuch ergänzen; fehlt ein Eintrag, erscheint der
deutsche Text. Mehrzahlformen sind Listen, z. B. ukrainisch
`["{n} місяць", "{n} місяці", "{n} місяців"]`, ausgewählt nach `{n}`
(Arabisch hat fünf Formen: 1, 2, 3–10, 11–99, 100 …). Wie man
eine weitere Sprache ergänzt, steht im Kopf von `i18n.js`. Fehlt die Datei
komplett, läuft die App normal auf Deutsch.

**Wichtig für die Builds:** `i18n.js` muss überall mitkopiert werden. In
`codemagic.yaml` (Android) ist das erledigt; der iOS-Workflow im Live-Repo
muss die Datei ebenfalls nach `www/` kopieren.

## Rechtlicher Hinweis zur Fristberechnung

Die 14-Tage-Widerrufsfrist wird ab dem eingetragenen Erhalt-Datum berechnet
und nach § 193 BGB auf den nächsten Werktag verschoben, falls das
rechnerische Ende auf ein Wochenende oder einen bundesweiten bzw.
NRW-Feiertag fällt. Das ist eine Orientierungshilfe für den Alltag,
keine Rechtsberatung — bei wichtigen/hochpreisigen Retouren im Zweifel
die Frist selbst gegenprüfen (z. B. bei abweichenden Vertragsklauseln
oder Sonderfällen wie digitalen Inhalten).

## Dateien

- `index.html` — App-Grundgerüst
- `styles.css` — Design (Postbuch-/Stempel-Optik)
- `app.js` — komplette App-Logik (Fristenberechnung, Speicherung, UI)
- `i18n.js` — Sprachauswahl & Wörterbücher (plus frühes Barrierefreiheits-Setup)
- `manifest.json` — macht die Seite installierbar
- `sw.js` — Service Worker (Offline-Cache + Best-Effort-Hintergrundprüfung)
- `icons/` — App-Icons (192px, 512px, maskable)
