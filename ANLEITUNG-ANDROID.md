# Fristen-Wächter – Android-App mit Capacitor (Staging)

Die Android-App wird hier nicht mehr als TWA gebaut, sondern als
Capacitor-App wie bei iOS. Neu dabei: lokale Erinnerungen 7, 5 und 3 Tage
vor jeder Frist und am Fristtag (9:00 Uhr), ohne Server.

Das Live-Repo und der iOS-Workflow dort sind davon nicht betroffen.

## Was im Staging-Repo neu ist

| Datei / Ordner        | Zweck |
|-----------------------|-------|
| `android/`            | natives Android-Projekt (Capacitor 8, targetSdk 36) |
| `android-web/`        | Android-Version von `app.js`, `index.html`, `styles.css` |
| `package.json`        | Capacitor + Plugins (Erinnerungen, Käufe, Dateien teilen, Zurück-Taste) |
| `capacitor.config.json` | App-ID `com.echoreach.fristenwaechter`, Symbol für Erinnerungen |
| `codemagic.yaml`      | Workflow „Android Capacitor Build (Staging)“, startet nur von Hand |
| `impressum.html`      | aus dem Live-Repo übernommen (wird in die App kopiert) |

Die Web-Dateien im Hauptordner bleiben unverändert. Die Staging-Webseite
funktioniert wie bisher.

## Einmalig in Codemagic einrichten

1. **Neue App hinzufügen** → Repo `fristenwaechter-staging` auswählen →
   „codemagic.yaml“ als Konfiguration verwenden.
2. **Keystore hochladen:** Team settings → Code signing identities →
   Android keystores → „Add keystore“
   - Datei: `android.keystore`
   - Keystore password, Key alias (`upload`) und Key password eintragen
   - Reference name: **`fristenwaechter_upload`** (genau so, steht in `codemagic.yaml`)
3. Build starten: App öffnen → „Start new build“ → Workflow
   „Android Capacitor Build (Staging)“.

Ergebnis (Artifacts): `app-release.aab` für Google Play und
`app-release.apk` zum direkten Installieren.

## In Google Play hochladen

1. Play Console → Fristen-Wächter → Testen → **Interner Test** →
   Neuen Release erstellen → `app-release.aab` hochladen.
2. Die versionCode ist 100 + Codemagic-Buildnummer, also immer höher als die
   TWA (zuletzt 10). Meldet Google „Versionscode bereits verwendet“, in
   `codemagic.yaml` `VERSION_CODE_BASE` erhöhen.
3. Meldet Google, der Upload-Schlüssel passe nicht: In Codemagic wurde ein
   anderer Keystore oder Alias verwendet als bei der TWA.

## Vor dem Update: Backup!

Die neue App hat einen eigenen Speicher. Einträge aus der alten TWA-App
werden **nicht** übernommen. Vorher in der alten App: Menü → Backup
exportieren. Nach dem Update: Menü → Backup importieren.

## Testen

- Menü unten: „Version 2026-12-10a-android · Android-App“ zeigt, dass die
  neue App läuft.
- Beim ersten Eintrag erscheint der Banner „Erinnerungen aktivieren“ →
  Android fragt nach der Benachrichtigungs-Berechtigung.
- Menü → **🔔 Erinnerungen** → Test: vier Benachrichtigungen im Minutentakt.
  Android kann sie um einige Minuten verzögern (bewusst ohne exakte Wecker).
- Zurück-Taste/-Geste: schließt erst Menü, Dialog oder Suche, danach geht die
  App in den Hintergrund.
- Pro-Kauf, Wiederherstellen, Kündigungs-PDF, Backup-Export, Beleg-Foto und
  Login-Seite öffnen einmal durchklicken.

**APK statt Play-Store:** Die APK ist mit dem Upload-Schlüssel signiert, die
Play-Version mit Googles Schlüssel. Ist die TWA aus dem Play Store
installiert, muss sie vor dem APK-Test deinstalliert werden (vorher Backup).
Pro-Käufe funktionieren nur mit der Version aus dem Play Store (interner Test).

## Bekannte Punkte für später

- Ein Tipp auf eine Erinnerung öffnet die App, springt aber nicht direkt zum Eintrag.
- Nach dem Test: `android/` und `android-web/` ins Live-Repo übernehmen
  (der alte TWA-Ordner `android/` dort wird ersetzt, vorher sichern).
