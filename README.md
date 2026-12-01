# Einmassenschwinger

Interaktives Dashboard für freie und erzwungene Schwingungen eines Feder-Masse-Dämpfer-Systems mit einem Freiheitsgrad.

An interactive dashboard for single-degree-of-freedom vibrations and time integration.

[Live-Dashboard öffnen](https://y4nn1ka.github.io/einmassenschwinger/)

![Die Masse wird ausgelenkt. Nach dem Loslassen zeigt der Zeitverlauf das Ausschwingen.](media/masse-ziehen.gif)

## Wie es entstand

Den Code habe ich mit KI generieren lassen. Die Physik habe ich selbst geprüft: Fünf Aussagen habe ich von Hand nachgerechnet und mit der Anzeige verglichen, dazu ein Beispiel aus der Vorlesung. Dabei habe ich einen Fehler in der Stabilitätsanzeige des Newmark-Verfahrens gefunden, der behoben und mit Tests abgesichert wurde. Rechenwege und Ergebnisse stehen im [Prüfprotokoll](VERIFICATION.md).

## Grenzen

Das Dashboard ist ein Lehrwerkzeug für lineare Systeme mit einem Freiheitsgrad. Für technische Auslegung und Nachweise braucht es eine gesonderte Berechnung.

Der Code steht unter der [MIT-Lizenz](LICENSE). Für die eingebetteten Schriften gilt die [SIL Open Font License](fonts/OFL.txt).
