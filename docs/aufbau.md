# Aufbau der Seite

`seite/index.html` enthält nur das Gerüst. Aussehen in `seite/css/` (Farben und Größen in `token.css`), Schriften in `seite/fonts/`.
Code in `seite/js/`, Einstieg `main.js`. `kern/` rechnet ohne Bildschirm und ist mit `node --test` prüfbar.
`zustand.js` hält die Werte, die mehrere Module der Oberfläche ändern.

| Datei | Aufgabe |
| --- | --- |
| `kern/schwinger.js` | Kennwerte, Pole, freie Bewegung und Vergrößerungsfunktionen des Einmassenschwingers (geschlossene Lösungen). |
| `kern/integratoren.js` | Zeitintegration: Euler, symplektischer Euler, RK4, Newmark und HHT; ein Schritt je Verfahren. |
| `kern/stabilitaet.js` | Stabilität der Verfahren: Verstärkungsmatrix, Spektralradius, Stabilitätsgrenzen. |
| `kern/konvergenz.js` | Konvergenzordnung: Fehler über der Schrittweite. |
| `kern/ringpuffer.js` | Ringpuffer für Zeitschritte (Weg, Geschwindigkeit, Kräfte, Energien). |
| `kern/engine.js` | Simulationsschleife: Schrittweite, Unterschritte, Abtastung in den Ringpuffer, Abbruch bei Divergenz. |
| `kern/modell.js` | Modell: Kräfte, Erregung (Kraft, Fußpunkt, Messwerte) und Interpolation des gezogenen Bodens. |
| `ui/format.js` | Zahlenformate, Einheiten und Achsenbeschriftungen. |
| `ui/achse.js` | Achse eines Diagramms: Wertebereich, Abbildung, Vorsatz der Einheit. |
| `ui/diagramm.js` | Diagramm auf Canvas: Gitter, Kurven, Legende, Mauszeiger und Tooltip. |
| `ui/diagramm-hilfen.js` | Farben aus den CSS-Variablen und Zeichenhilfen für Diagramme. |
| `ui/skizze.js` | Systemskizze: Feder, Dämpfer, Masse, Boden und Kraftpfeil. |
| `ui/kraeftebilanz.js` | Kräftebilanz: Terme der Bewegungsgleichung als Zahlen und Balken. |
| `ui/regler.js` | Regler mit Zahlenfeld und Segmentwahl. |
| `ui/einstellungen.js` | Grundwerte, gemeinsamer Zustand der Oberfläche und Listen der Regler. |
| `ui/bedienung.js` | Kopfleiste, Beispiele, Erregungsart, Regler und Kennwerte verdrahten. |
| `ui/sensor.js` | Bewegungssensor des Handys als Fußpunkterregung. |
| `ui/labor.js` | Integrator-Labor: Verfahren, Parameter, Stabilitätsanzeige. |
| `ui/pruefstand.js` | Prüfstand: Bilanzfehler, Abweichung zur exakten Lösung, eingebetteter Prüfbericht. |
| `ui/diagramme-aufbau.js` | Diagramme anlegen und Datenpuffer für die Anzeige. |
| `ui/zeitverlauf.js` | Zeitverlauf und Phasenporträt. |
| `ui/diagramme-weitere.js` | Energie, Pole, Stabilität, Konvergenz, Dämpfungsfälle und Vergrößerungsfunktion. |
| `ui/hand.js` | Masse und Boden mit der Maus ziehen, Kräfte für die Anzeige, Uhr. |
| `ui/start.js` | Animationsschleife und Start der Seite. |
| `pruefbericht.js` | Gespeicherter Prüfbericht (SciPy-Lauf), wird im Prüfstand angezeigt. |

Die Namen im Code sind noch kurz (Erbe der früheren Ein-Datei-Fassung). Sprechende Namen kommen schrittweise, wenn ein Modul ohnehin geändert wird.
