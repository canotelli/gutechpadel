# GUtech Padel

Ewige Padel-Liste für das Academic Staff der GUtech. Die App läuft auf GitHub Pages, die gemeinsamen Daten liegen in Firebase (Google).

Ohne Firebase startet die App im Testmodus. Dann bleiben alle Einträge nur auf dem jeweiligen Gerät.

## 1. Auf GitHub veröffentlichen

1. Auf github.com ein neues öffentliches Repository anlegen, zum Beispiel `padel`.
2. „Add file“ > „Upload files“ wählen, den gesamten Inhalt dieses Ordners hineinziehen (auch die Unterordner `fonts`, `icons` und `lib`) und mit „Commit changes“ bestätigen.
3. „Settings“ > „Pages“ öffnen, unter „Source“ den Eintrag „Deploy from a branch“ wählen, dann Branch `main` und Ordner `/ (root)`, und speichern.
4. Nach einigen Minuten ist die App unter `https://DEINNAME.github.io/padel/` erreichbar.

## 2. Gemeinsame Datenbank einrichten

1. Auf console.firebase.google.com ein neues Projekt anlegen. Google Analytics wird nicht gebraucht, der kostenlose Tarif „Spark“ reicht aus.
2. **Datenbank:** „Firestore Database“ öffnen, „Create database“ wählen, einen Standort aussuchen (zum Beispiel `europe-west3`, Frankfurt) und im „production mode“ starten. Der Standort lässt sich später nicht mehr ändern.
3. **Regeln:** In Firestore den Reiter „Rules“ öffnen, den Inhalt von `firestore.rules` einfügen und auf „Publish“ klicken.
4. **Anmeldung:** „Authentication“ öffnen und unter „Sign-in method“ den Anbieter „Email/Password“ einschalten.
5. **Team-Konto:** In „Authentication“ unter „Users“ auf „Add user“ klicken. Als E-Mail `team@padel.example` eintragen und ein langes Team-Passwort vergeben. Die Adresse ist nur ein Kontoname, dorthin wird nichts verschickt.
6. **Verbinden:** In den Projekteinstellungen unter „Your apps“ eine Web-App hinzufügen. Firebase zeigt dann einen Block `firebaseConfig`. Die Werte für `apiKey`, `authDomain`, `projectId` und `appId` in `config.js` eintragen. Das geht direkt auf GitHub: Datei öffnen, Stift-Symbol, ändern, „Commit changes“.

Die Werte in `config.js` dürfen öffentlich sein, denn den Zugriff regeln das Passwort und `firestore.rules`. Falls GitHub wegen des `apiKey` eine Warnung zeigt, ist das bei Firebase-Web-Apps zu erwarten. Das Team-Passwort gehört dagegen nie in das Repository.

## 3. Namen übernehmen

Die App öffnen, anmelden und ganz unten „Sicherung einspielen“ wählen. Dort die Datei `padel-namen.json` auswählen. Sie liegt absichtlich nicht in diesem Paket, damit keine Namen öffentlich im Repository stehen.

## Betrieb

- **Passwort ändern:** In Firebase unter „Authentication“ > „Users“ das Konto löschen und mit derselben Adresse und neuem Passwort wieder anlegen.
- **Sichern:** Mit „Daten sichern“ ganz unten in der App gelegentlich eine Kopie herunterladen.
- **App-Symbol:** Die Bilder in `icons` stammen aus dem Padel-Symbol des Logos und lassen sich durch gleich große PNG-Dateien ersetzen.
- **Lokal testen:** Im Ordner `python3 -m http.server` starten und `http://localhost:8000` öffnen. Ein Doppelklick auf `index.html` genügt nicht.

## Dateien

| Datei | Zweck |
|---|---|
| `index.html` | Oberfläche und Logik |
| `config.js` | Verbindung zu Firebase |
| `store.js` | Speichern und Laden |
| `firestore.rules` | Zugriffsregeln für Firebase |
| `manifest.webmanifest`, `icons/` | Name und Symbol auf dem Home-Bildschirm |
| `lib/firebase.js` | Firebase-Bibliothek 13.5.1 |
| `fonts/` | Schrift Barlow (Open Font License) |
