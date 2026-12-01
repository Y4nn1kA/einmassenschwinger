# Fachliche Prüfung

Für die Ausgangslage gelten (m = 1) kg, (c = 400) N/m und (d = 4) N·s/m. Die Spalte „Von wem“ gibt an, wer die jeweilige Prüfung ausgeführt hat.

| Aussage | Wie geprüft | Ergebnis | Von wem |
| --- | --- | --- | --- |
| Ungedämpfte Eigenfrequenz | $\omega_0 = \sqrt{c/m}$ und $f_0 = \omega_0/(2\pi)$ | Rechnung **20 rad/s**, **3,1831 Hz**. Anzeige **20 rad/s**, **3,183 Hz**. Stimmt. | Codex, Rechnung und Dashboard |
| Dämpfungsgrad | $D = d/(2\sqrt{cm}) = 4/(2\sqrt{400})$ | Rechnung und Anzeige **0,1**. Stimmt. | Codex, Rechnung und Dashboard |
| Vergrößerung bei Krafterregung | $V_1 = 1/\sqrt{(1-\eta^2)^2+(2D\eta)^2}$ mit $\eta=0{,}9$, $D=0{,}1$ | Rechnung **3,8208**, Anzeige **3,821**. Stimmt. | Codex, Rechnung und Dashboard |
| Fußpunkterregung bei $\eta=\sqrt2$ | In $V_T = \sqrt{1+(2D\eta)^2}/\sqrt{(1-\eta^2)^2+(2D\eta)^2}$ sind Zähler und Nenner gleich. Im Dashboard $\Omega=28{,}2842712475$ rad/s und $d=0$, $4$ und $40$ N·s/m einzeln eingegeben. | Rechnung **1** für jedes $D$. Anzeige **1** für alle drei Fälle. Stimmt. | Codex, Rechnung und Dashboard |
| Expliziter Euler bei $D=0$ | Aus den Eigenwerten $1\pm i\omega_0 h$ folgt $\rho=\sqrt{1+(\omega_0h)^2}>1$ für $h>0$. Mit Kraftanregung der Ausgangslage, $d=0$ und $h/T_0\approx0{,}159155$ ergibt sich $\omega_0h\approx1$. | Rechnung **1,4142**, Anzeige **1,414** und „nie stabil“ für $D=0$. Stimmt. | Codex, Rechnung und Dashboard |
| Vorlesungsbeispiel nach Prof. Block | $m=50$ kg und $k=5\cdot10^5$ N/m einsetzen. $\omega_0=\sqrt{k/m}=100$ rad/s. Für den Screenshot sind $d=0$ und $\hat F=0$ eingestellt. | Rechnung **15,9155 Hz**, Anzeige **15,92 Hz** und **100 rad/s**. Stimmt. | Codex, Rechnung und Dashboard |
| Numerischer Wegverlauf | Die Bewegungsgleichung separat mit SciPy DOP853 integriert. Verglichen wurden sechs Verfahren in neun Fällen bei zehn Zeitpunkten je Lauf, darunter freie, kraft- und fußpunkterregte Bewegung. | Für RK4 mit 200 Schritten je schnellster Zeitskala betrug die größte Wegabweichung in dieser Stichprobe **1,29 nm**. | Skript, ausgeführt von Codex |

Die fünf fachlichen Stichproben wurden in der bereits veröffentlichten Demo abgelesen. Die zugehörigen Kennwertfunktionen wurden beim Stabilitätsfix beibehalten. Die Kraftsumme im Dashboard geht algebraisch auf, weil der Trägheitsterm aus den übrigen Kräften gebildet wird. Für eine unabhängige Prüfung eignet sich der Vergleich des Zeitverlaufs mit einer separaten Lösung der Bewegungsgleichung.

![Vorlesungsbeispiel mit 100 rad/s und 15,92 Hz im Kennwertfeld.](media/vorlesungsbeispiel.jpg)

## Gefundene Fehler

**Newmark meldete bei großen Zeitschritten fälschlich „unbedingt stabil“.** Die erste Prüfung in ChatGPT/Codex ergab für $\beta=0{,}27$ und $\gamma=0{,}55$ bei $D=0$ einen Spektralradius von **0,9063** bei $\omega_0h=10$ und **1,0382** bei $\omega_0h=15$. Die alte Suche endete bei 10. Werte über 1 bedeuten, dass ein Anteil der numerischen Lösung je Zeitschritt wächst.

**Korrektur.** Für den ungedämpften linearen Schwinger gilt bei Newmark $\gamma\geq 1/2$ und $\beta\geq\gamma/2$ für unbedingte Stabilität. Im Gegenbeispiel liegt die Grenze bei $1/\sqrt{\gamma/2-\beta}=14{,}1421$. Für das gedämpfte System wird die Grenze aus der zugehörigen Verstärkungsmatrix bestimmt. Für HHT folgt die Aussage aus dem zulässigen Bereich $-1/3\leq\alpha\leq0$ mit $\gamma=1/2-\alpha$ und $\beta=(1-\alpha)^2/4$.

Die Tests lassen sich mit `node --test tests/stability.test.cjs` im Projektordner ausführen. Sie prüfen den ursprünglichen Fehler, drei gedämpfte Newmark-Fälle, den HHT-Bereich und die ungedämpften expliziten Verfahren.

Grundlagen zur Stabilität finden sich in den [ETH-Vorlesungsunterlagen zur Zeitintegration](https://ethz.ch/content/dam/ethz/special-interest/baug/ibk/structural-mechanics-dam/education/femII/2021/Lecture_5_dynamics_part_I.pdf) und im [HHT-Abschnitt des DIANA-Handbuchs](https://manuals.dianafea.com/d100/Theory/node167.html).
