/* =========================================================
   Fristen-Wächter – Sprache (Deutsch / Englisch)
   ---------------------------------------------------------
   Wird im <head> VOR allen anderen Skripten geladen.

   1. Wendet die Bedienungshilfen (Hell/Dunkel, Kontrast, Textgröße)
      sofort an, damit beim Start nichts hell aufblitzt. Das stand
      früher als Inline-Skript in index.html; wegen der
      Content-Security-Policy (keine Inline-Skripte) liegt es jetzt hier.
   2. Bestimmt die Sprache: gespeicherte Wahl (localStorage "fw_lang")
      oder – bei „Automatisch“ – die Gerätesprache. Deutsch ist die
      Ausgangssprache; jede andere Gerätesprache bekommt Englisch.
   3. Stellt bereit:
        window.FW_LANG        "de" | "en"
        window.FW_LANG_PREF   "auto" | "de" | "en"
        window.fwT(text, p)   übersetzt einen deutschen Text, {platzhalter}
                              werden aus p ersetzt
        window.fwTranslateDom(root)  übersetzt statische Texte/Attribute
        window.fwSetLang(v)   speichert die Wahl und lädt die App neu

   Neue Texte: In app.js den deutschen Text in tr("…") einpacken und hier
   unten in EN denselben deutschen Text als Schlüssel mit der englischen
   Übersetzung eintragen. Fehlt ein Eintrag, erscheint der deutsche Text.
   Statische Texte aus index.html brauchen nur den Eintrag in EN
   (Schlüssel = sichtbarer Text, Leerzeichen/Zeilenumbrüche zusammengefasst).
   ========================================================= */
(function () {
  "use strict";

  /* ---- 1. Bedienungshilfen früh anwenden (Logik inkl. Live-Umschalten: app.js -> applyA11y) ---- */
  try {
    var s = JSON.parse(localStorage.getItem("fw_a11y") || "{}"), d = document.documentElement;
    var mm = function (q) { return !!(window.matchMedia && window.matchMedia(q).matches); };
    var th = (s.theme === "dark" || s.theme === "light") ? s.theme : (mm("(prefers-color-scheme: dark)") ? "dark" : "light");
    var c = (s.contrast === "more" || s.contrast === "normal") ? s.contrast : (mm("(prefers-contrast: more)") ? "more" : "normal");
    d.setAttribute("data-theme", th);
    d.setAttribute("data-contrast", c);
    d.setAttribute("data-motion", s.motion === "reduce" || mm("(prefers-reduced-motion: reduce)") ? "reduce" : "auto");
    var f = parseFloat(s.textSize);
    if (f >= 0.85 && f <= 1.6) d.style.setProperty("--fs", String(f));
    if (th === "dark") { var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute("content", "#171E27"); }
  } catch (e) { /* privater Modus o. ä. */ }

  /* ---- 2. Sprache bestimmen ---- */
  var LANG_KEY = "fw_lang";
  var pref = "auto";
  try {
    var stored = localStorage.getItem(LANG_KEY);
    if (stored === "de" || stored === "en") pref = stored;
  } catch (e) { /* egal */ }
  function deviceLang() {
    var list = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "de"]);
    return /^de\b/i.test(String(list[0] || "de")) ? "de" : "en";
  }
  var lang = pref === "auto" ? deviceLang() : pref;
  document.documentElement.setAttribute("lang", lang);

  /* ---- 3. Wörterbuch Deutsch -> Englisch ---- */
  var EN = {
    "9,99 € / Jahr": "€9.99 / year",
    "0,99 € / Monat": "€0.99 / month",
    "Jahr": "year",
    "Monat": "month",
    "Diese App-Version kann noch keine Dateien teilen. Bitte installiere das neueste Update.": "This version of the app can't share files yet. Please install the latest update.",
    "Die Datei konnte nicht geteilt werden. Bitte versuche es erneut.": "The file could not be shared. Please try again.",
    "Dringend": "Urgent",
    "Bald fällig": "Due soon",
    "Sicher": "On track",
    "Abgelaufen": "Expired",
    "Erledigt": "Done",
    "Widerruf / Retoure": "Withdrawal / Return",
    "Abo-Kündigung": "Subscription cancellation",
    "Strafzettel": "Fine / Ticket",
    "Offene Rechnung": "Unpaid invoice",
    "Sonstiges": "Other",
    "Garantie": "Warranty",
    "Versicherung": "Insurance",
    "Festgeld": "Fixed-term deposit",
    "Kfz-Versicherung": "Car insurance",
    "Privathaftpflicht": "Personal liability",
    "Hausrat": "Home contents",
    "Wohngebäude": "Buildings insurance",
    "Rechtsschutz": "Legal expenses",
    "Unfallversicherung": "Accident insurance",
    "Berufsunfähigkeit": "Disability insurance",
    "Risikolebensversicherung": "Term life insurance",
    "Zahnzusatz": "Supplementary dental",
    "Krankenzusatz": "Supplementary health",
    "Reiseversicherung": "Travel insurance",
    "Tierversicherung": "Pet insurance",
    "Handy-/Elektronikversicherung": "Phone / electronics insurance",
    "monatlich": "monthly",
    "vierteljährlich": "quarterly",
    "halbjährlich": "half-yearly",
    "jährlich": "yearly",
    "einmalig": "one-off",
    "Versicherungen und Festgeldkonten sind eine Pro-Funktion.": "Insurance policies and fixed-term deposits are a Pro feature.",
    "Speichern fehlgeschlagen (evtl. Speicher voll). Alte Belege ggf. löschen.": "Saving failed (storage may be full). Consider deleting old receipts.",
    "💶 Gespart {year}": "💶 Saved {year}",
    "Gespart {year}: {amount}": "Saved {year}: {amount}",
    "Gespart {year} – Pro-Funktion, gesperrt": "Saved {year} – Pro feature, locked",
    "Garantie-Archiv: {n} Garantie": "Warranty archive: {n} warranty",
    "Garantie-Archiv: {n} Garantien": "Warranty archive: {n} warranties",
    ", davon mindestens eine läuft bald ab": ", at least one expires soon",
    "Noch nichts eingetragen": "Nothing added yet",
    "Trage eine Bestellung oder ein Abo ein — die Frist wird automatisch berechnet.": "Add an order or a subscription — the deadline is calculated automatically.",
    "Keine Treffer": "No matches",
    "Keine Einträge passen zur aktuellen Suche/Filterung.": "No entries match the current search/filter.",
    "ERLEDIGT": "DONE",
    "TAGE ÜBERFÄLLIG": "DAYS OVERDUE",
    "MONATE ÜBRIG": "MONTHS LEFT",
    "HEUTE FÄLLIG": "DUE TODAY",
    "TAG ÜBRIG": "DAY LEFT",
    "TAGE ÜBRIG": "DAYS LEFT",
    "erledigt.": "done.",
    "abgelaufen, seit {n} Tag überfällig.": "expired, {n} day overdue.",
    "abgelaufen, seit {n} Tagen überfällig.": "expired, {n} days overdue.",
    "{label}, heute fällig.": "{label}, due today.",
    "{label}, noch 1 Tag.": "{label}, 1 day left.",
    "{label}, noch {n} Tage.": "{label}, {n} days left.",
    "Erhalten: {a} · Fristende: {b}": "Received: {a} · Deadline: {b}",
    "Frist/Stichtag: {d}": "Deadline: {d}",
    " · 🔁 Serie": " · 🔁 Recurring",
    " · 🔑 Login gespeichert": " · 🔑 Login saved",
    "Zahlungs-/Einspruchsfrist: {d}": "Payment/appeal deadline: {d}",
    "Fällig am: {d}": "Due on: {d}",
    "Gekauft: {d}": "Bought: {d}",
    "Garantie bis: {d}": "Warranty until: {d}",
    "Ablauf: {d}": "Expiry: {d}",
    "Kündigen bis: {d}": "Cancel by: {d}",
    "Stichtag: {d}": "Key date: {d}",
    "Beitrag {zw} ({amount}/Jahr)": "Premium {zw} ({amount}/year)",
    "Beitrag {zw}": "Premium {zw}",
    "🔁 jährlich": "🔁 yearly",
    "Fällig: {d}": "Due: {d}",
    "{p} p. a.": "{p} p.a.",
    "Zinsen ca. {amount}": "Interest approx. {amount}",
    "Erinnerung: {d}": "Reminder: {d}",
    "Fristende: {d}": "Deadline: {d}",
    "Ref.:": "Ref.:",
    "Eintrag": "Entry",
    "Wieder aktivieren": "Reactivate",
    "Als erledigt markieren": "Mark as done",
    "Beleg ansehen": "View receipt",
    "🔑 Zugangsdaten": "🔑 Login details",
    "🔑 Zugang hinzufügen": "🔑 Add login",
    "Kündigung erstellen": "Create cancellation letter",
    "Alternativen vergleichen": "Compare alternatives",
    "Zinsen vergleichen": "Compare interest rates",
    "Einspruch erstellen": "Create appeal letter",
    "IBAN kopieren": "Copy IBAN",
    "Löschen": "Delete",
    "Die Gratis-Version erlaubt {n} offene Einträge.": "The free version allows {n} open entries.",
    "Das Schreiben konnte nicht erstellt werden.": "The letter could not be created.",
    "Kopiert ✓": "Copied ✓",
    "\"{name}\" wirklich löschen?": "Really delete \"{name}\"?",
    "Produkt / Anbieter": "Product / Provider",
    "z. B. Winterjacke, Zalando": "e.g. winter jacket, Zalando",
    "Betrag in € (optional)": "Amount in € (optional)",
    "z. B. 49,90": "e.g. 49.90",
    "Berechnetes Fristende": "Calculated deadline",
    "z. B. Bestellnummer, Rücksendegrund …": "e.g. order number, reason for return …",
    "Versicherer / Tarif": "Insurer / Plan",
    "z. B. HUK-COBURG Kfz": "e.g. HUK-COBURG car",
    "Beitrag in € pro Zahlung (optional)": "Premium in € per payment (optional)",
    "z. B. 39,90": "e.g. 39.90",
    "Kündigung spätestens bis": "Cancel no later than",
    "z. B. Kennzeichen, Selbstbeteiligung, Ansprechpartner …": "e.g. licence plate, deductible, contact person …",
    "Bank / Anlage": "Bank / Investment",
    "z. B. Consorsbank Festgeld 12 Monate": "e.g. Consorsbank fixed deposit 12 months",
    "Anlagebetrag in € (optional)": "Investment amount in € (optional)",
    "z. B. 10.000": "e.g. 10,000",
    "Erinnerung am": "Reminder on",
    "z. B. Referenzkonto, was danach mit dem Geld passieren soll …": "e.g. reference account, what should happen with the money afterwards …",
    "Kundennummer (optional)": "Customer number (optional)",
    "Wird, falls angegeben, im Kündigungsschreiben genannt.": "If provided, it is included in the cancellation letter.",
    "Aktenzeichen / Bescheidnummer (optional)": "Case / notice number (optional)",
    "Wird, falls angegeben, im Einspruchsschreiben genannt.": "If provided, it is included in the appeal letter.",
    "Rechnungs-/Verwendungszweck-Nummer (optional)": "Invoice / payment reference number (optional)",
    "Praktisch als Verwendungszweck bei der Überweisung.": "Handy as the payment reference for your bank transfer.",
    "Referenz/Nummer (optional)": "Reference / number (optional)",
    "Beliebige Notiznummer, falls hilfreich.": "Any reference number, if helpful.",
    "Versicherungsscheinnummer (optional)": "Policy number (optional)",
    "Konto-/Vertragsnummer (optional)": "Account / contract number (optional)",
    "Praktisch, wenn du der Bank vor Fälligkeit Bescheid gibst.": "Handy when you contact the bank before maturity.",
    "Anbieter-Adresse (optional)": "Provider address (optional)",
    "Adresse des Versicherers (optional)": "Insurer address (optional)",
    "Behörden-/Anbieteradresse (optional)": "Authority / provider address (optional)",
    "Firma GmbH\nMusterstraße 2\n12345 Musterstadt": "Company GmbH\nSample Street 2\n12345 Sample Town",
    "Versicherung AG\nMusterstraße 2\n12345 Musterstadt": "Insurance AG\nSample Street 2\n12345 Sample Town",
    "Bußgeldstelle Musterstadt\nMusterstraße 2\n12345 Musterstadt": "Fines office Sample Town\nSample Street 2\n12345 Sample Town",
    "Die Gratis-Version erlaubt {n} offene Einträge. Erledigte Einträge zählen nicht mit.": "The free version allows {n} open entries. Completed entries don't count.",
    "Neue Garantie eintragen": "Add new warranty",
    "Neue Frist eintragen": "Add new deadline",
    "noch {n} Tag": "{n} day left",
    "noch {n} Tage": "{n} days left",
    "{n} Tag überfällig": "{n} day overdue",
    "{n} Tage überfällig": "{n} days overdue",
    "Zinsen bis zur Fälligkeit: ca. {amount} (vor Steuern)": "Interest until maturity: approx. {amount} (before tax)",
    "Abo-Serien sind eine Pro-Funktion.": "Recurring subscriptions are a Pro feature.",
    "Jährliche Erinnerungen sind eine Pro-Funktion.": "Yearly reminders are a Pro feature.",
    "PDF ist größer als 2,5 MB — es wird nur der Dateiname gespeichert.": "PDF is larger than 2.5 MB — only the file name will be saved.",
    "Die Datei konnte nicht gelesen werden. Liegt sie nur in der Cloud (z. B. Google Drive), lade sie zuerst auf das Gerät herunter.": "The file could not be read. If it is only stored in the cloud (e.g. Google Drive), download it to your device first.",
    "Datei konnte nicht gelesen werden. Unterstützt werden Fotos (JPG, PNG) und PDF.": "File could not be read. Supported formats are photos (JPG, PNG) and PDF.",
    "Maximal {n} Seiten pro Beleg.": "Maximum {n} pages per receipt.",
    "Seite konnte nicht gelesen werden. Bitte ein Foto (JPG oder PNG) wählen.": "Page could not be read. Please choose a photo (JPG or PNG).",
    "Beleg ({n} Seiten)": "Receipt ({n} pages)",
    "Beleg": "Receipt",
    "Seite entfernen": "Remove page",
    "PDF wird gelesen …": "Reading PDF …",
    "Beleg wird gelesen …": "Reading receipt …",
    "Datum": "date",
    "Betrag": "amount",
    "Anbieter": "provider",
    "Referenznummer": "reference number",
    "Kundennummer": "customer number",
    "Versicherungsscheinnummer": "policy number",
    "Kontonummer": "account number",
    "Referenz": "reference",
    "Aktenzeichen": "case number",
    "Versicherungsart": "insurance type",
    "Zahlweise": "payment frequency",
    "Zinssatz": "interest rate",
    "Zahlungsempfänger": "payee",
    "Aus dem Beleg erkannt: {fields} — bitte prüfen.": "Detected from the receipt: {fields} — please check.",
    "Auf dieser Seite konnte nichts Eindeutiges (mehr) erkannt werden.": "Nothing (more) could be clearly detected on this page.",
    "Keine Internetverbindung — die Texterkennung braucht beim ersten Mal Internet. Der Beleg ist trotzdem gespeichert, die Felder kannst du von Hand ausfüllen.": "No internet connection — text recognition needs internet the first time. The receipt is still saved; you can fill in the fields by hand.",
    "Das PDF ist passwortgeschützt und kann nicht gelesen werden. Der Beleg ist trotzdem gespeichert.": "The PDF is password-protected and cannot be read. The receipt is still saved.",
    "Das PDF konnte nicht gelesen werden (Datei beschädigt oder kein echtes PDF).": "The PDF could not be read (file damaged or not a real PDF).",
    "Automatische Erkennung hat diesmal nicht geklappt — bitte die Felder von Hand ausfüllen.": "Automatic recognition didn't work this time — please fill in the fields by hand.",
    "Anzeigen": "Show",
    "Verbergen": "Hide",
    "Bitte den Betrag als Zahl eingeben, z. B. 49,90": "Please enter the amount as a number, e.g. 49.90",
    "Bitte den Zinssatz als Zahl eingeben, z. B. 2,75": "Please enter the interest rate as a number, e.g. 2.75",
    "Zugangsdaten können auf diesem Gerät nicht sicher gespeichert werden (z. B. im privaten Modus). Bitte die Felder leeren oder die App normal öffnen.": "Login details can't be stored securely on this device (e.g. in private mode). Please clear the fields or open the app normally.",
    "Diese Datei kann aus Sicherheitsgründen nicht angezeigt werden.": "This file can't be displayed for security reasons.",
    "Datei zu groß für die lokale Vorschau: {name}": "File too large for local preview: {name}",
    "Zum Vergrößern aufs Bild tippen.": "Tap the image to zoom.",
    "Benachrichtigungen sind blockiert. Aktiviere sie in den Android-Einstellungen der App, um Erinnerungen zu erhalten.": "Notifications are blocked. Enable them in the app's system settings to receive reminders.",
    "Erinnerungen aktivieren, damit dringende Fristen dich benachrichtigen.": "Turn on reminders so urgent deadlines can notify you.",
    "{name}: überfällig": "{name}: overdue",
    "{name}: noch {n} Tag": "{name}: {n} day left",
    "{name}: noch {n} Tage": "{name}: {n} days left",
    "Fristen-Wächter — dringende Fristen": "Fristen-Wächter — urgent deadlines",
    "Verschlüsselung benötigt eine sichere (https) Verbindung.": "Encryption requires a secure (https) connection.",
    "Passwort sollte mindestens 6 Zeichen haben.": "Password should be at least 6 characters long.",
    "Die beiden Passwörter stimmen nicht überein.": "The two passwords don't match.",
    "Backup konnte nicht erstellt werden.": "Backup could not be created.",
    "Das ist keine gültige Fristen-Wächter-Backup-Datei.": "This is not a valid Fristen-Wächter backup file.",
    "Verschlüsseltes Backup — bitte Passwort eingeben und \"Backup lesen\" klicken.": "Encrypted backup — please enter the password and click \"Read backup\".",
    "{n} Eintrag/Einträge in dieser Datei gefunden.": "{n} entry/entries found in this file.",
    "Datei konnte nicht gelesen werden — ist es eine Backup-JSON-Datei?": "File could not be read — is it a backup JSON file?",
    "Bitte zuerst eine Backup-Datei auswählen.": "Please select a backup file first.",
    "Bitte Passwort eingeben.": "Please enter the password.",
    "{n} Eintrag/Einträge übersprungen (ungültiges Format).": "{n} entry/entries skipped (invalid format).",
    "{n} Eintrag/Einträge bereit zur Wiederherstellung (inkl. {z}× Zugangsdaten).": "{n} entry/entries ready to restore (incl. {z}× login details).",
    "{n} Eintrag/Einträge bereit zur Wiederherstellung.": "{n} entry/entries ready to restore.",
    "Falsches Passwort oder beschädigte Datei.": "Wrong password or damaged file.",
    "{n} neue Einträge hinzugefügt.": "{n} new entries added.",
    "Alle {a} lokalen Einträge durch die {b} Einträge aus dem Backup ersetzen? Das kann nicht rückgängig gemacht werden.": "Replace all {a} local entries with the {b} entries from the backup? This cannot be undone.",
    "{n} Einträge wiederhergestellt.": "{n} entries restored.",
    "{n} / 1500 Zeichen": "{n} / 1500 characters",
    "Gesendet aus der Fristen-Wächter App": "Sent from the Fristen-Wächter app",
    "Mail-App konnte nicht geöffnet werden.": "Could not open the mail app.",
    "Bitte alle drei Felder ausfüllen.": "Please fill in all three fields.",
    "Noch keine Garantie eingetragen": "No warranty added yet",
    "Kaufbeleg fotografieren — Kaufdatum, Händler und Betrag werden automatisch erkannt.": "Take a photo of the receipt — purchase date, retailer and amount are detected automatically.",
    "Verlängerung und Kündigung verwaltest du im Google Play Store unter „Zahlungen & Abos“.": "You can manage renewal and cancellation in the Google Play Store under \"Payments & subscriptions\".",
    "Verlängerung und Kündigung verwaltest du über deine Apple-ID.": "You can manage renewal and cancellation via your Apple ID.",
    "{pct} % günstiger als monatlich": "{pct}% cheaper than monthly",
    "jährlich abgerechnet": "billed yearly",
    "Aktueller Abo-Zeitraum bis {d}.": "Current subscription period until {d}.",
    "Schalte alle Pro-Funktionen frei:": "Unlock all Pro features:",
    "Bitte warten …": "Please wait …",
    "Pro freischalten": "Unlock Pro",
    "Google Play ist gerade nicht erreichbar. Bitte prüfe deine Internetverbindung und öffne die App erneut.": "Google Play can't be reached right now. Please check your internet connection and reopen the app.",
    "Der Kauf ist in dieser Version nicht verfügbar.": "Purchasing is not available in this version.",
    "Verbindung zu Google Play …": "Connecting to Google Play …",
    "Verbindung zum App Store …": "Connecting to the App Store …",
    "⭐ Pro ist aktiv — viel Spaß!": "⭐ Pro is active — enjoy!",
    "Der Kauf wurde abgeschlossen, das Abo ist aber noch nicht aktiv. Tippe gleich auf „Käufe wiederherstellen“.": "The purchase is complete, but the subscription isn't active yet. Tap \"Restore purchases\" in a moment.",
    "Der Kauf wartet noch auf eine Bestätigung (z. B. durch die Familienfreigabe). Pro wird automatisch aktiv, sobald er bestätigt ist.": "The purchase is still waiting for approval (e.g. via Family Sharing). Pro will activate automatically once it's approved.",
    "Das Abo ist im {store} gerade nicht verfügbar. Bitte versuche es später noch einmal.": "The subscription is currently not available in the {store}. Please try again later.",
    "Der Kauf konnte nicht abgeschlossen werden. Bitte prüfe deine Internetverbindung und versuche es erneut.": "The purchase could not be completed. Please check your internet connection and try again.",
    "Käufe werden wiederhergestellt …": "Restoring purchases …",
    "⭐ Pro wurde wiederhergestellt.": "⭐ Pro has been restored.",
    "Für dein Google-Konto wurde kein aktives Pro-Abo gefunden.": "No active Pro subscription was found for your Google account.",
    "Für deine Apple-ID wurde kein aktives Pro-Abo gefunden.": "No active Pro subscription was found for your Apple ID.",
    "Abo mit automatischer Verlängerung. Die Zahlung erfolgt über dein Google-Play-Konto. Das Abo verlängert sich automatisch um den gewählten Zeitraum zum angezeigten Preis, bis du es kündigst. Kündigen und verwalten kannst du das Abo jederzeit im Google Play Store unter „Zahlungen & Abos“.": "Auto-renewing subscription. Payment is charged to your Google Play account. The subscription renews automatically for the selected period at the price shown until you cancel it. You can cancel and manage the subscription at any time in the Google Play Store under \"Payments & subscriptions\".",
    "Google-Play-Nutzungsbedingungen": "Google Play Terms of Service",
    "Die Ersparnis-Auswertung ist eine Pro-Funktion.": "The savings overview is a Pro feature.",
    "Bitte zuerst deine Absenderdaten hinterlegen (Menü → Absenderdaten).": "Please enter your sender details first (Menu → Sender details).",
    "PDF-Bibliothek konnte nicht geladen werden — bitte Internetverbindung prüfen und erneut versuchen.": "The PDF library could not be loaded — please check your internet connection and try again.",
    "📄 Schreiben wird erstellt …": "📄 Creating letter …",
    "Unabhängiger Streaming-Vergleich": "Independent streaming comparison",
    "Unabhängiger Kfz-Versicherungsvergleich": "Independent car insurance comparison",
    "Unabhängiger Festgeld-Vergleich": "Independent fixed deposit comparison",
    "Unabhängiger Mobilfunk-Vergleich": "Independent mobile plan comparison",
    "Festgeld Zinsen Vergleich": "fixed deposit interest rates comparison",
    "{n} Monate": "{n} months",
    "günstigere {art} als {name}": "cheaper {art} than {name}",
    "günstigere Alternative zu {name}": "cheaper alternative to {name}",
    "Für: {name}": "For: {name}",
    "Offizielle Seite – aktuelle Tarife/Pakete": "Official site – current plans/packages",
    "Google-Suche": "Google search",
    "Abbrechen": "Cancel",
    "Schließen": "Close",
    "Zugangsdaten können hier nicht sicher gespeichert werden (z. B. im privaten Modus oder ohne https).": "Login details can't be stored securely here (e.g. in private mode or without https).",
    "Die gespeicherten Zugangsdaten lassen sich auf diesem Gerät nicht mehr entschlüsseln (z. B. nach dem Löschen der App-Daten). Bitte neu eingeben.": "The saved login details can no longer be decrypted on this device (e.g. after the app data was cleared). Please enter them again.",
    "{label} kopiert – wird in 60 s aus der Zwischenablage entfernt": "{label} copied – will be removed from the clipboard in 60 s",
    "{label} kopiert": "{label} copied",
    "Kopieren nicht möglich – bitte Text markieren": "Copying not possible – please select the text",
    "Login": "Login",
    "Passwort": "Password",
    "Zugangsdaten für \"{name}\" wirklich entfernen?": "Really remove the login details for \"{name}\"?",
    "Zugangsdaten entfernt": "Login details removed",
    "Zugangsdaten verschlüsselt gespeichert": "Login details saved encrypted",
    "Speichern nicht möglich – Zugangsdaten können auf diesem Gerät nicht sicher abgelegt werden.": "Can't save – login details can't be stored securely on this device.",
    "dunkel": "dark",
    "hell": "light",
    "hoher Kontrast": "high contrast",
    "normaler Kontrast": "normal contrast",
    "Bewegung reduziert": "reduced motion",
    "Animationen an": "animations on",
    "Dein System meldet gerade: {sys}.": "Your system currently reports: {sys}.",
    "„Automatisch“ folgt der Textgröße in den iPhone-Einstellungen (aktuell {pct} %).": "\"Automatic\" follows the text size in your iPhone settings (currently {pct}%).",
    "„Automatisch“ nutzt die Schriftgröße deines Geräts.": "\"Automatic\" uses your device's font size.",
    "Darstellung zurückgesetzt": "Display settings reset",
    "Kündigungsschreiben": "Cancellation letter",
    "Einspruchsschreiben": "Appeal letter",
    "Retouren- & Kündigungsfristen im Blick — lokal & ohne Postfach-Suche.": "Keep track of return and cancellation deadlines — locally, without digging through your inbox.",
    "Posteingangsbuch · Fristen": "Mail log · Deadlines",
    "Menü": "Menu",
    "📤 Backup exportieren": "📤 Export backup",
    "📥 Backup importieren": "📥 Import backup",
    "👤 Absenderdaten": "👤 Sender details",
    "🛡️ Garantie-Archiv": "🛡️ Warranty archive",
    "🎨 Darstellung & Bedienungshilfen": "🎨 Display & accessibility",
    "💬 Feedback senden": "💬 Send feedback",
    "📄 Datenschutz & Impressum": "📄 Privacy & legal notice",
    "Retouren-Fristen & Kündigungstermine im Blick — lokal & ohne Postfach-Suche.": "Return deadlines & cancellation dates at a glance — locally, without digging through your inbox.",
    "Übersicht": "Overview",
    "Aktiv": "Active",
    "Gesamt": "Total",
    "🛡️ Garantien": "🛡️ Warranties",
    "💶 Gespart": "💶 Saved",
    "Aktivieren": "Turn on",
    "Einträge filtern": "Filter entries",
    "Alle": "All",
    "+ Neue Frist": "+ New deadline",
    "Suchen (Titel, Notiz, Referenz) …": "Search (title, note, reference) …",
    "Einträge durchsuchen": "Search entries",
    "Sortierung": "Sort order",
    "Frist: bald zuerst": "Deadline: soonest first",
    "Frist: spät zuerst": "Deadline: latest first",
    "Zuletzt hinzugefügt": "Recently added",
    "Alphabetisch (A–Z)": "Alphabetical (A–Z)",
    "Fristen": "Deadlines",
    "Neue Frist hinzufügen": "Add new deadline",
    "Alles bleibt lokal auf diesem Gerät gespeichert.": "Everything stays stored locally on this device.",
    "Art": "Type",
    "📷 Beleg scannen (Foto oder PDF)": "📷 Scan receipt (photo or PDF)",
    "📷 Weitere Seite fotografieren": "📷 Photograph another page",
    "🖼️ Aus Galerie / Dateien": "🖼️ From gallery / files",
    "Füllt Datum, Betrag & mehr automatisch aus — die restlichen Felder unten kannst du danach einfach noch prüfen. Bei mehrseitigen Rechnungen: mehrere Fotos nacheinander hinzufügen, die Erkennung sucht dann über alle Seiten.": "Fills in date, amount & more automatically — just check the remaining fields below afterwards. For multi-page invoices: add several photos one after another, recognition then searches across all pages.",
    "Ware erhalten am": "Goods received on",
    "14-Tage-Widerrufsfrist wird automatisch berechnet (inkl. gesetzlicher Feiertage NRW).": "The 14-day withdrawal period is calculated automatically (incl. public holidays in NRW, Germany).",
    "Kündigungsfrist / Stichtag": "Cancellation deadline / key date",
    "Trage den letzten Tag ein, an dem du kündigen kannst — laut deinem Vertrag.": "Enter the last day on which you can cancel — according to your contract.",
    "Zahlungsintervall": "Billing interval",
    "Monatlich": "Monthly",
    "Jährlich": "Yearly",
    "Einmalig": "One-off",
    "Wird für die Ersparnis-Auswertung genutzt — der Betrag oben gilt pro Intervall.": "Used for the savings overview — the amount above applies per interval.",
    "🔁 Als Serie fortsetzen": "🔁 Continue as recurring",
    "Wenn du bis zur Frist nicht kündigst, springt die Frist automatisch ein Intervall weiter — der Zähler startet neu.": "If you don't cancel by the deadline, the deadline automatically moves forward one interval — the countdown restarts.",
    "Zugangsdaten speichern": "Save login details",
    "(optional)": "(optional)",
    "Werden verschlüsselt und nur auf diesem Gerät gespeichert. Lesbar sind sie nur hier in der App.": "Stored encrypted and only on this device. They can only be read here in the app.",
    "Login (E-Mail oder Benutzername)": "Login (email or username)",
    "z. B. alex@example.de": "e.g. alex@example.com",
    "Login-Seite (optional)": "Login page (optional)",
    "Zahlungs-/Einspruchsfrist": "Payment / appeal deadline",
    "Datum vom Bußgeld-/Verwarnungsbescheid übertragen.": "Copy the date from the fine / penalty notice.",
    "Fälligkeitsdatum": "Due date",
    "Letzter Tag, an dem die Rechnung bezahlt sein muss.": "Last day by which the invoice must be paid.",
    "Frist / Stichtag": "Deadline / key date",
    "Für alles, was in keine der anderen Kategorien passt.": "For everything that doesn't fit any other category.",
    "Bitte wählen …": "Please choose …",
    "Sonstige": "Other",
    "Ablauf / Hauptfälligkeit": "Expiry / main renewal date",
    "Steht im Versicherungsschein oder in der Beitragsrechnung, oft der 01.01. Bis dahin läuft das aktuelle Versicherungsjahr.": "Shown on the policy or the premium invoice, often 1 January. The current insurance year runs until then.",
    "Kündigungsfrist": "Notice period",
    "1 Monat vor Ablauf (z. B. Kfz)": "1 month before expiry (e.g. car)",
    "3 Monate vor Ablauf (üblich)": "3 months before expiry (common)",
    "Keine (täglich / monatlich kündbar)": "None (cancel any day / monthly)",
    "Die Kündigung muss bis zum berechneten Tag beim Versicherer eingegangen sein.": "The cancellation must reach the insurer by the calculated date.",
    "Zahlweise des Beitrags": "Premium payment frequency",
    "Vierteljährlich": "Quarterly",
    "Halbjährlich": "Half-yearly",
    "🔁 Jedes Jahr wieder erinnern": "🔁 Remind me again every year",
    "Kündigst du nicht, springt die Frist nach Ablauf automatisch auf das nächste Versicherungsjahr.": "If you don't cancel, the deadline automatically moves to the next insurance year after expiry.",
    "Anlagebeginn": "Start date",
    "Laufzeit": "Term",
    "1 Monat": "1 month",
    "3 Monate": "3 months",
    "6 Monate": "6 months",
    "9 Monate": "9 months",
    "12 Monate": "12 months",
    "18 Monate": "18 months",
    "2 Jahre": "2 years",
    "3 Jahre": "3 years",
    "4 Jahre": "4 years",
    "5 Jahre": "5 years",
    "10 Jahre": "10 years",
    "Individuell (Datum unten)": "Custom (date below)",
    "Fällig am (Laufzeitende)": "Matures on (end of term)",
    "Wird aus Beginn und Laufzeit berechnet. Du kannst das Datum auch direkt eintragen.": "Calculated from start date and term. You can also enter the date directly.",
    "Zinssatz in % pro Jahr (optional)": "Interest rate in % per year (optional)",
    "z. B. 2,75": "e.g. 2.75",
    "Erinnern": "Remind me",
    "Am Fälligkeitstag": "On the maturity date",
    "1 Woche vorher": "1 week before",
    "2 Wochen vorher": "2 weeks before",
    "1 Monat vorher": "1 month before",
    "Viele Banken verlängern Festgeld automatisch, wenn du ihnen nicht rechtzeitig sagst, was mit dem Geld passieren soll.": "Many banks renew fixed deposits automatically if you don't tell them in time what should happen with the money.",
    "Kaufdatum": "Purchase date",
    "Garantiedauer (Jahre)": "Warranty period (years)",
    "Garantie-Ende wird automatisch berechnet.": "The warranty end date is calculated automatically.",
    "Notiz (optional)": "Note (optional)",
    "Wird, falls angegeben, im Kündigungs-/Einspruchsschreiben genannt.": "If provided, it is included in the cancellation / appeal letter.",
    "Wird als Empfängeradresse ins Schreiben eingesetzt — ohne Angabe bleibt ein Platzhalter stehen.": "Used as the recipient address in the letter — if left empty, a placeholder remains.",
    "Zahlungsempfänger (optional)": "Payee (optional)",
    "Firma GmbH": "Company GmbH",
    "IBAN (optional)": "IBAN (optional)",
    "Wird beim Foto-/PDF-Scan automatisch erkannt, wenn vorhanden — bitte trotzdem gegenprüfen.": "Detected automatically from a photo/PDF scan if present — please double-check anyway.",
    "Speichern": "Save",
    "📤 Teilen / Öffnen": "📤 Share / Open",
    "Backup exportieren": "Export backup",
    "Enthält alle Einträge inkl. hinterlegter Fotos/PDFs. Die Datei bleibt bei dir — es wird nichts hochgeladen.": "Contains all entries incl. attached photos/PDFs. The file stays with you — nothing is uploaded.",
    "Mit Passwort verschlüsseln": "Encrypt with password",
    "🔑 Gespeicherte Zugangsdaten kommen nur in ein verschlüsseltes Backup. Ohne Passwort werden sie weggelassen.": "🔑 Saved login details are only included in an encrypted backup. Without a password they are left out.",
    "Passwort wiederholen": "Repeat password",
    "Wichtig: Ohne dieses Passwort lässt sich das Backup später nicht mehr entschlüsseln.": "Important: without this password the backup can't be decrypted later.",
    "Backup erstellen": "Create backup",
    "Backup importieren": "Import backup",
    "Wähle eine zuvor exportierte Backup-Datei aus, um sie auf diesem Gerät wiederherzustellen.": "Choose a previously exported backup file to restore it on this device.",
    "Backup-Datei": "Backup file",
    "Backup lesen": "Read backup",
    "Hinzufügen": "Add",
    "Ersetzen": "Replace",
    "Absenderdaten": "Sender details",
    "Werden für Kündigungs-/Einspruchsschreiben als Absender verwendet und nur lokal auf diesem Gerät gespeichert.": "Used as the sender for cancellation / appeal letters and stored only locally on this device.",
    "Name": "Name",
    "Vor- und Nachname": "First and last name",
    "Straße & Hausnummer": "Street & house number",
    "PLZ & Ort": "Postcode & town",
    "z. B. 47798 Krefeld": "e.g. 47798 Krefeld",
    "Zugangsdaten": "Login details",
    "Kopieren": "Copy",
    "Login-Seite": "Login page",
    "Öffnen": "Open",
    "🔒 Verschlüsselt auf diesem Gerät gespeichert. Ein kopiertes Passwort wird nach 60 Sekunden aus der Zwischenablage entfernt, solange die App geöffnet ist.": "🔒 Stored encrypted on this device. A copied password is removed from the clipboard after 60 seconds while the app is open.",
    "Entfernen": "Remove",
    "Bearbeiten": "Edit",
    "Werden verschlüsselt und nur auf diesem Gerät gespeichert.": "Stored encrypted and only on this device.",
    "Darstellung & Bedienungshilfen": "Display & accessibility",
    "Gilt nur auf diesem Gerät. „Automatisch“ übernimmt die Einstellung deines Systems.": "Applies to this device only. \"Automatic\" uses your system setting.",
    "Design": "Theme",
    "Automatisch": "Automatic",
    "Hell": "Light",
    "Dunkel": "Dark",
    "Kontrast": "Contrast",
    "Normal": "Normal",
    "Hoch": "High",
    "Textgröße": "Text size",
    "Standard": "Default",
    "Groß": "Large",
    "Sehr groß": "Very large",
    "Maximal": "Maximum",
    "Bewegung": "Motion",
    "Animationen reduzieren": "Reduce animations",
    "Vorschau": "Preview",
    "Rückgabe Winterjacke": "Return winter jacket",
    "Fristende: Fr., 20.11.2026 · noch 3 Tage": "Deadline: Fri, 20/11/2026 · 3 days left",
    "Zurücksetzen": "Reset",
    "Fertig": "Done",
    "Öffnet die jeweilige Seite in einem neuen Tab — deine App bleibt dabei offen. Keine Preisangaben in der App, da sich Abo-Preise laufend ändern.": "Opens the site in a new tab — your app stays open. No prices in the app, as subscription prices change constantly.",
    "Unbegrenzte Einträge": "Unlimited entries",
    "— statt 10 offener Einträge in der Gratis-Version": "— instead of 10 open entries in the free version",
    "Ersparnis-Auswertung": "Savings overview",
    "— direkt im Dashboard sehen, wie viel du dieses Jahr durch rechtzeitige Kündigungen gespart hast": "— see right on the dashboard how much you saved this year by cancelling on time",
    "Abo-Serien": "Recurring subscriptions",
    "— laufende Abos setzen ihre Frist automatisch jedes Intervall neu": "— ongoing subscriptions automatically reset their deadline every interval",
    "Versicherungen & Festgeld": "Insurance & fixed deposits",
    "— Kündigungstermine deiner Versicherungen und Fälligkeiten deiner Festgeldkonten im Blick, mit Kündigungsschreiben und Zinsberechnung": "— keep track of your insurance cancellation dates and fixed deposit maturities, with cancellation letters and interest calculation",
    "Jahresabo": "Yearly plan",
    "16 % günstiger als monatlich": "16% cheaper than monthly",
    "Monatsabo": "Monthly plan",
    "monatlich kündbar": "cancel monthly",
    "Später": "Later",
    "Käufe wiederherstellen": "Restore purchases",
    "Abo mit automatischer Verlängerung. Die Zahlung wird bei Bestätigung des Kaufs über deine Apple-ID abgerechnet. Das Abo verlängert sich automatisch um den gewählten Zeitraum zum angezeigten Preis, wenn es nicht mindestens 24 Stunden vor Ablauf des aktuellen Zeitraums gekündigt wird. Kündigen und verwalten kannst du das Abo jederzeit in den Einstellungen deiner Apple-ID.": "Auto-renewing subscription. Payment is charged to your Apple ID when you confirm the purchase. The subscription renews automatically for the selected period at the price shown unless it is cancelled at least 24 hours before the end of the current period. You can cancel and manage the subscription at any time in your Apple ID settings.",
    "✓ Pro ist aktiv — danke für deine Unterstützung!": "✓ Pro is active — thanks for your support!",
    "Abo verwalten": "Manage subscription",
    "Nutzungsbedingungen (EULA)": "Terms of Use (EULA)",
    "Datenschutz": "Privacy policy",
    "Kaufbelege & Garantiefristen — getrennt von den übrigen Fristen, da seltener gebraucht.": "Purchase receipts & warranty periods — kept separate from other deadlines, as they're needed less often.",
    "+ Neue Garantie": "+ New warranty",
    "Feedback senden": "Send feedback",
    "Öffnet deine Mail-App mit einer vorausgefüllten Nachricht an echoreachai@gmail.com — dort einmal auf Senden tippen.": "Opens your mail app with a pre-filled message to echoreachai@gmail.com — just tap Send there.",
    "Deine Nachricht": "Your message",
    "Was funktioniert gut, was nicht, welche Ideen hast du?": "What works well, what doesn't, what ideas do you have?",
    "0 / 1500 Zeichen": "0 / 1500 characters",
    "In Mail-App öffnen": "Open in mail app",
    "Sprache": "Language",
    "Automatisch (Gerätesprache)": "Automatic (device language)",
    "Die App startet danach kurz neu. Kündigungs- und Einspruchsschreiben bleiben auf Deutsch, weil sie an deutsche Anbieter und Behörden gehen.": "The app restarts briefly afterwards. Cancellation and appeal letters stay in German because they are sent to German providers and authorities.",
    "Übernehmen": "Apply",
    "endet heute": "ends today",
    "endet morgen": "ends tomorrow",
    "endet in {n} Tagen": "ends in {n} days",
    "Frist": "Deadline",
    "⏰ Heute: {name}": "⏰ Today: {name}",
    "{label} – Frist {stage} ({date}).": "{label} – deadline {stage} ({date}).",
    "… und {n} weitere": "… and {n} more",
    "⏰ {n} Fristen – {today} davon heute": "⏰ {n} deadlines – {today} of them today",
    "Fristen-Wächter: {n} Fristen stehen an": "Fristen-Wächter: {n} deadlines coming up",
    "Öffne kurz die App, damit deine nächsten Erinnerungen eingeplant werden.": "Open the app briefly so your next reminders can be scheduled.",
    "🔔 Erinnerungen sind aktiv: 7, 5 und 3 Tage vorher und am Fristtag.": "🔔 Reminders are on: 7, 5 and 3 days before and on the due date.",
    "Benachrichtigungen sind aus. Aktiviere sie unter Einstellungen → Apps → Fristen-Wächter → Benachrichtigungen, um an Fristen erinnert zu werden.": "Notifications are off. Turn them on under Settings → Apps → Fristen-Wächter → Notifications to get deadline reminders.",
    "Mitteilungen sind aus. Aktiviere sie unter Einstellungen → Apps → Fristen-Wächter → Mitteilungen, um an Fristen erinnert zu werden.": "Notifications are off. Turn them on under Settings → Apps → Fristen-Wächter → Notifications to get deadline reminders.",
    "Erinnerungen aktivieren: 7, 5 und 3 Tage vor jeder Frist und am Fristtag.": "Turn on reminders: 7, 5 and 3 days before each deadline and on the due date.",
    "Benachrichtigungen sind für Fristen-Wächter ausgeschaltet.\n\nEinstellungen → Apps → Fristen-Wächter → Benachrichtigungen → einschalten.": "Notifications are turned off for Fristen-Wächter.\n\nSettings → Apps → Fristen-Wächter → Notifications → turn on.",
    "Mitteilungen sind für Fristen-Wächter ausgeschaltet.\n\nEinstellungen → Apps → Fristen-Wächter → Mitteilungen → „Mitteilungen erlauben“.": "Notifications are turned off for Fristen-Wächter.\n\nSettings → Apps → Fristen-Wächter → Notifications → \"Allow Notifications\".",
    "Fristen-Wächter erinnert dich 7, 5 und 3 Tage vor jeder Frist und am Fristtag um 9:00 Uhr.\n\nErinnerungen jetzt aktivieren?": "Fristen-Wächter reminds you 7, 5 and 3 days before each deadline and on the due date at 9:00.\n\nTurn on reminders now?",
    "Nächste: {date}, {time} – {what}": "Next: {date}, {time} – {what}",
    "{n} Fristen": "{n} deadlines",
    "Zurzeit steht keine Erinnerung an.": "No reminders scheduled right now.",
    "🔔 Erinnerungen sind aktiv\n\nZeitpunkte: 7, 5 und 3 Tage vorher und am Fristtag, jeweils 9:00 Uhr.": "🔔 Reminders are on\n\nTimes: 7, 5 and 3 days before and on the due date, each at 9:00.",
    "Geplant: {n} Mitteilung": "Scheduled: {n} notification",
    "Geplant: {n} Mitteilungen": "Scheduled: {n} notifications",
    "Test: Die vier Erinnerungen für deine nächste Frist in den nächsten 4 Minuten (eine pro Minute) senden?": "Test: send the four reminders for your next deadline within the next 4 minutes (one per minute)?",
    "Test: Die vier Erinnerungen für einen Beispiel-Eintrag in den nächsten 4 Minuten (eine pro Minute) senden?": "Test: send the four reminders for a sample entry within the next 4 minutes (one per minute)?",
    "Beispiel: Winterjacke": "Example: winter jacket",
    "Test geplant: 4 Mitteilungen, die erste in etwa 1 Minute.": "Test scheduled: 4 notifications, the first in about 1 minute.",
    "Du kannst die App jetzt schließen oder das {device} sperren.": "You can close the app or lock your {device} now.",
    "Handy": "phone",
    "Hinweis: Android kann Erinnerungen um einige Minuten verzögern.": "Note: Android may delay reminders by a few minutes.",
    "Die Test-Mitteilungen konnten nicht geplant werden.": "The test notifications could not be scheduled.",
    "Willkommen in der neuen Version!": "Welcome to the new version!",
    "Du hast vor dem Update ein Backup gespeichert? Dann hol dir deine Einträge hier zurück.": "Did you save a backup before the update? Then get your entries back here.",
    "Nein, danke": "No, thanks",
    "🔔 Erinnerungen": "🔔 Reminders",
  };

  var has = Object.prototype.hasOwnProperty;
  function fill(str, p) {
    if (!p) return str;
    return str.replace(/\{(\w+)\}/g, function (all, k) { return has.call(p, k) ? String(p[k]) : all; });
  }
  function t(text, params) {
    var s = String(text);
    if (lang === "en" && has.call(EN, s)) s = EN[s];
    return fill(s, params);
  }

  var ATTRS = ["placeholder", "aria-label", "title"];
  function lookup(raw) {
    if (has.call(EN, raw)) return EN[raw];
    var key = raw.replace(/\s+/g, " ").trim();
    return key && has.call(EN, key) ? EN[key] : null;
  }
  function translateDom(root) {
    if (lang !== "en") return;
    root = root || document;
    var body = root.body || root;
    // Textknoten (Leerraum davor/danach bleibt erhalten)
    var walker = document.createTreeWalker(body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode && n.parentNode.nodeName;
        return p === "SCRIPT" || p === "STYLE" || !/\S/.test(n.nodeValue) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      },
    });
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (n) {
      var v = n.nodeValue, tr = lookup(v);
      if (tr === null) return;
      var lead = v.match(/^\s*/)[0], trail = v.match(/\s*$/)[0];
      n.nodeValue = lead + tr + trail;
    });
    // Attribute
    var els = body.querySelectorAll ? body.querySelectorAll("[placeholder],[aria-label],[title]") : [];
    Array.prototype.forEach.call(els, function (el) {
      ATTRS.forEach(function (a) {
        var v = el.getAttribute(a);
        if (!v) return;
        var tr = lookup(v);
        if (tr !== null) el.setAttribute(a, tr);
      });
    });
    var desc = document.querySelector('meta[name="description"]');
    if (desc) { var dt = lookup(desc.getAttribute("content") || ""); if (dt !== null) desc.setAttribute("content", dt); }
  }

  function setLang(value) {
    try {
      if (value === "de" || value === "en") localStorage.setItem(LANG_KEY, value);
      else localStorage.removeItem(LANG_KEY);
    } catch (e) { /* egal */ }
    location.reload();
  }

  window.FW_LANG = lang;
  window.FW_LANG_PREF = pref;
  window.fwT = t;
  window.fwTranslateDom = translateDom;
  window.fwSetLang = setLang;
})();
