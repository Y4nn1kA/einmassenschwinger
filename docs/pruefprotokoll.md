# Fachliche Prüfung

Für die Ausgangslage gelten m = 1 kg, c = 400 N/m und d = 4 N·s/m.

| Aussage | Wie geprüft | Ergebnis |
| --- | --- | --- |
| Ungedämpfte Eigenfrequenz | $\omega_0 = \sqrt{c/m}$ und $f_0 = \omega_0/(2\pi)$ | Rechnung **20 rad/s**, **3,1831 Hz**. Anzeige **20 rad/s**, **3,183 Hz**. Stimmt. |
| Dämpfungsgrad | $D = d/(2\sqrt{cm}) = 4/(2\sqrt{400})$ | Rechnung und Anzeige **0,1**. Stimmt. |
| Vergrößerung bei Krafterregung | $V_1 = 1/\sqrt{(1-\eta^2)^2+(2D\eta)^2}$ mit $\eta=0{,}9$, $D=0{,}1$ | Rechnung **3,8208**, Anzeige **3,821**. Stimmt. |
| Fußpunkterregung bei $\eta=\sqrt2$ | In $V_T = \sqrt{1+(2D\eta)^2}/\sqrt{(1-\eta^2)^2+(2D\eta)^2}$ sind Zähler und Nenner gleich. Im Dashboard $\Omega=28{,}2842712475$ rad/s und $d=0$, $4$ und $40$ N·s/m einzeln eingegeben. | Rechnung **1** für jedes $D$. Anzeige **1** für alle drei Fälle. Stimmt. |
| Expliziter Euler bei $D=0$ | Aus den Eigenwerten $1\pm i\omega_0 h$ folgt $\rho=\sqrt{1+(\omega_0h)^2}>1$ für $h>0$. Mit Kraftanregung der Ausgangslage, $d=0$ und $h/T_0\approx0{,}159155$ ergibt sich $\omega_0h\approx1$. | Rechnung **1,4142**, Anzeige **1,414** und „nie stabil“ für $D=0$. Stimmt. |
| Vorlesungsbeispiel nach Prof. Block | $m=50$ kg und $k=5\cdot10^5$ N/m einsetzen. $\omega_0=\sqrt{k/m}=100$ rad/s. Für den Screenshot sind $d=0$ und $\hat F=0$ eingestellt. | Rechnung **15,9155 Hz**, Anzeige **15,92 Hz** und **100 rad/s**. Stimmt. |
| Numerischer Wegverlauf | Die Bewegungsgleichung separat mit SciPy DOP853 integriert. Verglichen wurden sechs Verfahren in neun Fällen bei zehn Zeitpunkten je Lauf, darunter freie, kraft- und fußpunkterregte Bewegung. | Für RK4 mit 200 Schritten je schnellster Zeitskala betrug die größte Wegabweichung in dieser Stichprobe **1,29 nm**. |

Die Handrechnungen (Zeilen 1–6) und der Fund des Stabilitätsfehlers stammen von mir. Den numerischen Vergleich mit SciPy (letzte Zeile) hat ein KI-Skript ausgeführt.

Die fünf fachlichen Stichproben wurden in der bereits veröffentlichten Demo abgelesen. Die zugehörigen Kennwertfunktionen wurden beim Stabilitätsfix beibehalten. Die Kraftsumme im Dashboard geht algebraisch auf, weil der Trägheitsterm aus den übrigen Kräften gebildet wird. Für eine unabhängige Prüfung eignet sich der Vergleich des Zeitverlaufs mit einer separaten Lösung der Bewegungsgleichung.

![Vorlesungsbeispiel mit 100 rad/s und 15,92 Hz im Kennwertfeld.](medien/vorlesungsbeispiel.jpg)
