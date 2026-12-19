/* Physics game hscradle (H81, Newton's cradle): play-screen text in Spanish. */
PLAY('es', `
@hscradle
h¦Convierte la altura de caída en velocidad con v = √(2gh) (h en metros). Luego p = mv y KE = ½mv². En un choque elástico comprueba los dos totales: la cantidad de movimiento y la energía cinética deben ser cada una igual antes y después. La altura es proporcional a la energía.
1¦Entra una bola¦Un péndulo de Newton tiene <b>5</b> bolas de acero iguales de <b>0.1 kg</b>. La bola 1 se levanta <b>5 cm</b> y se suelta, y golpea la fila abajo. En un péndulo ideal, perfectamente elástico, ¿qué pasa después?¦Cuando bolas iguales chocan elásticamente, la que se mueve se para y la golpeada toma su velocidad, así se conservan la cantidad de movimiento y la energía cinética. El empujón pasa por las bolas 2, 3 y 4, y la bola 5 sale con la misma velocidad, así que sube a los mismos 5 cm.
2¦Velocidad abajo¦La bola 1 (<b>0.1 kg</b>) se suelta desde <b>5 cm</b> (0.05 m) por encima de su punto más bajo. Con <b>g = 10 m/s²</b>, ajusta su velocidad abajo, justo antes del choque, usando <b>v = √(2gh)</b>.¦mgh = ½mv², así que v = √(2gh) = √(2 × 10 × 0.05) = √1 = 1 m/s. La masa se cancela: una bola más pesada soltada desde 5 cm llega igual de rápido.
3¦Cantidad de movimiento¦La bola 1 (<b>0.1 kg</b>) llega a la fila a <b>1 m/s</b>. Ajusta su cantidad de movimiento <b>p = mv</b> justo antes del clic.¦p = mv = 0.1 × 1 = 0.1 kg·m/s. Tras el clic la bola 1 está quieta y la bola 5 se mueve a 1 m/s, así que la cantidad de movimiento vuelve a ser 0.1 × 1 = 0.1 kg·m/s: se conserva.
4¦Energía cinética¦Ajusta la energía cinética <b>½mv²</b> de la bola de <b>0.1 kg</b> que se mueve a <b>1 m/s</b> en el punto más bajo de su oscilación.¦½mv² = ½ × 0.1 × 1² = 0.05 J. Es igual a su energía arriba, mgh = 0.1 × 10 × 0.05 = 0.05 J, así que no se pierde energía al bajar.
5¦Entran dos bolas¦Ahora las bolas 1 y 2 se levantan <b>5 cm</b> juntas y se sueltan. Llegan a <b>1 m/s</b>, con <b>0.2 kg·m/s</b> de cantidad de movimiento y <b>0.1 J</b> de energía cinética. ¿Qué sale por el otro extremo?¦2 bolas a 1 m/s llevan 2 × 0.1 × 1 = 0.2 kg·m/s y 2 × 0.05 = 0.1 J, justo lo que entró. 1 bola a 1 m/s tiene muy poca cantidad de movimiento, 5 bolas a 0.4 m/s tienen la cantidad de movimiento correcta pero solo 0.04 J, y 1 bola a 2 m/s no pasa la prueba de la energía (siguiente ronda).
6¦¿Por qué no una bola?¦Una bola de <b>0.1 kg</b> que saliera a <b>2 m/s</b> también llevaría <b>0.2 kg·m/s</b>, la misma cantidad de movimiento que las dos bolas que entraron. Ajusta la energía cinética que necesitaría, <b>½mv²</b>.¦½mv² = ½ × 0.1 × 2² = 0.05 × 4 = 0.2 J, pero solo entraron 0.1 J. Esa bola necesitaría energía salida de la nada, así que nunca ocurre: la cantidad de movimiento sola lo permite, la energía lo descarta.
7¦Un péndulo real¦Un péndulo real pierde un poco de energía en sonido y calor en cada clic: cada oscilación conserva el <b>95 %</b> de la energía. La bola 1 se suelta desde <b>5 cm</b>. Ajusta la altura que alcanza la bola 5 en esta primera oscilación.¦La altura es proporcional a la energía (E = mgh), así que h = 0.95 × 5 = 4.75 cm. Cada oscilación siguiente vuelve a conservar el 95 %, y las oscilaciones se apagan poco a poco.
8¦Bola pesada¦Una bola de acero de <b>0.2 kg</b>, el doble de pesada, golpea de frente a <b>1 m/s</b> una sola bola de <b>0.1 kg</b> en reposo, y el choque es elástico. ¿Qué cambia respecto a dos bolas iguales?¦La bola pesada no puede pararse: la ligera necesitaría entonces 0.2 kg·m/s, es decir 2 m/s y 0.2 J, más que los 0.1 J que entraron. Las dos leyes juntas dan 1/3 m/s para la bola pesada y 4/3 ≈ 1.33 m/s para la ligera: 0.2 × 1/3 + 0.1 × 4/3 = 0.2 kg·m/s.
`);
LABELS('es', `
speed (m/s)¦velocidad (m/s)
momentum (kg·m/s)¦cantidad de movimiento (kg·m/s)
kinetic energy (J)¦energía cinética (J)
height (cm)¦altura (cm)
Ball 1 stops; ball 5 rises to 5 cm¦La bola 1 se para; la bola 5 sube 5 cm
All five move off together, slowly¦Las cinco salen juntas, despacio
Ball 1 bounces back; the rest stay still¦La bola 1 rebota; las demás quietas
Ball 1 stops; ball 5 rises to 10 cm¦La bola 1 se para; la bola 5 sube 10 cm
2 balls at 1 m/s¦2 bolas a 1 m/s
1 ball at 2 m/s¦1 bola a 2 m/s
1 ball at 1 m/s¦1 bola a 1 m/s
All 5 balls at 0.4 m/s¦Las 5 bolas a 0.4 m/s
Heavy stops; light leaves at 1 m/s¦La pesada se para; la ligera sale a 1 m/s
Both go on: heavy slower, light faster¦Siguen las dos: pesada lenta, ligera rápida
The heavy ball bounces back¦La bola pesada rebota
They stick and move on together¦Se pegan y siguen juntas
`);
