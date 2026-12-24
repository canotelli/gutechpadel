// Hier die Werte aus der Firebase-Konsole eintragen (siehe README.md, Schritt 2).
// Solange projectId leer ist, läuft die App im Testmodus und speichert nur auf dem jeweiligen Gerät.
export const config = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  appId: ""
};

// Gemeinsames Konto für das Team. Muss mit der Adresse in firestore.rules übereinstimmen.
// Das Passwort gehört NICHT in diese Datei, es wird nur in Firebase angelegt.
export const teamLogin = "team@padel.example";
