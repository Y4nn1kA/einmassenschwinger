# Einmassenschwinger

Interaktive Seite für freie und erzwungene Schwingungen eines Feder-Masse-Dämpfer-Systems mit einem Freiheitsgrad.

An interactive page for single-degree-of-freedom vibrations and time integration.

**[Live ausprobieren](https://y4nn1ka.github.io/einmassenschwinger/)** · [Projektseite im Portfolio](https://y4nn1ka.github.io/#/de/projekt/2026-einmassenschwinger)

[![Ansicht der Seite: Systemskizze, Zeitverlauf, Phasenporträt, Dämpfungsfälle und Vergrößerungsfunktion](docs/medien/ansicht.jpg)](https://y4nn1ka.github.io/einmassenschwinger/)

## Was die Seite kann

- Masse oder Boden mit Maus oder Finger ziehen und loslassen. Am Handy kann der Bewegungssensor den Boden anregen.
- Zeitverlauf, Phasenporträt, Energie, Pole, Dämpfungsfälle und Vergrößerungsfunktion. Welche Diagramme zu sehen sind, ist wählbar.
- Zeitintegration vergleichen: Euler, symplektischer Euler, Runge-Kutta 4, Newmark und HHT, mit Stabilität und Konvergenz.
- Zehn Beispiele zum Antippen, darunter Resonanz, Schwebung, Grenzfall und Fußpunkt-Isolation.

## Wie es entstand

Den Code habe ich mit KI generieren lassen. Die Physik habe ich selbst geprüft. Rechenwege und Ergebnisse stehen im [Prüfprotokoll](docs/pruefprotokoll.md).

Zusätzlich prüfen automatische Tests den Rechenkern gegen die Werte aus dem Prüfprotokoll (`tests/`).

## Selbst starten

```
python3 -m http.server -d seite 8000
```

Dann `http://localhost:8000` öffnen. Ein Doppelklick auf `index.html` reicht nicht, die Seite braucht einen kleinen Webserver.

Tests (Node 22): `node --test tests/*.test.mjs`

## Aufbau

Reines HTML, CSS und JavaScript. Kein Framework, kein Build-Schritt, keine fremden Server. Der Rechenkern liegt ohne Bildschirmbezug in `seite/js/kern/`, die Oberfläche in `seite/js/ui/`. Was jede Datei tut, steht in [docs/aufbau.md](docs/aufbau.md).

Dieses Repo zeigt den aktuellen Stand. Entwickelt wird in einer privaten Werkstatt, von dort kommt jede neue Fassung automatisch hierher.

## Lizenz

[MIT](LICENSE): frei nutzen, ändern und weitergeben. Mein Name und der Lizenztext bleiben dabei. Schriften: SIL Open Font License (`seite/fonts/OFL.txt`).
