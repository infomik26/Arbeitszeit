# Arbeitszeit erfassen

Web-App für iPhone und iPad: pro Tag zwei Einsätze mit Anfang und Ende, Monatssumme, Bruttolohn nach Mindestlohn und Ausdruck als PDF. Läuft nach dem ersten Öffnen auch offline.

## Auf GitHub Pages einrichten

1. Neues Repository anlegen, zum Beispiel `arbeitszeit`. Mit einem kostenlosen Konto muss es öffentlich sein (Public).
2. ZIP entpacken und **alle einzelnen Dateien** hochladen (Add file > Upload files), nicht die ZIP selbst. `index.html` muss auf der obersten Ebene liegen. Mit "Commit changes" bestätigen.
3. Settings > Pages: Source "Deploy from a branch", Branch `main`, Ordner `/ (root)`, dann Save.
4. Nach ein paar Minuten ist die App unter `https://DEIN-NAME.github.io/arbeitszeit/` erreichbar.
5. Adresse in Safari öffnen, Teilen > Zum Home-Bildschirm. Erst dann über das neue Symbol Zeiten eintragen.

## Daten

Die Zeiten und die Unterschrift liegen nur auf dem jeweiligen Gerät und werden nicht zu GitHub übertragen. Zum Übertragen und als Schutz vor Verlust: "Sicherung erstellen" und "Sicherung einlesen" in der App. Sicherungsdateien nicht in das öffentliche Repository hochladen.

## Anpassen

- **Mindestlohn:** in `index.html` bei `RATES` (Betrag in Cent, gültig ab Monat) und `UNTIL` (letzter Monat mit bekanntem Satz).
- **Neue Fassung:** geänderte Dateien hochladen und in `sw.js` die Nummer in `arbeitszeit-6` erhöhen.

PDF-Erstellung: [jsPDF](https://github.com/parallax/jsPDF) 2.5.1, MIT-Lizenz.
