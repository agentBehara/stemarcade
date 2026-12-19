/* Real-world game spswlap (H187, swimming lap splits, pace and turns): play-screen text in Spanish. Unreviewed translation. */
PLAY('es', `
@spswlap
h¦Escribe primero todos los tiempos en segundos (1 min = 60 s). Largos = distancia ÷ longitud de la piscina, y en la llegada no hay viraje.
1¦Cuenta los largos¦Una nadadora compite en <b>200 m</b> en una piscina de <b>25 m</b>. ¿Cuántos <b>largos</b> nada?¦200 ÷ 25 = 8 largos: cuatro de ida y cuatro de vuelta.
2¦Ritmo por 100 m¦Un nadador termina <b>400 m</b> en <b>5:20</b> (5 min 20 s). ¿Cuál es su <b>ritmo</b> medio, en segundos por 100 m?¦5:20 = 5 × 60 + 20 = 320 s. 400 m son 4 × 100 m, así que el ritmo es 320 ÷ 4 = 80 s por 100 m.
3¦Velocidad en m/s¦Ella nada <b>100 m</b> en <b>80 s</b>. ¿Cuál es su <b>velocidad</b> media en m/s?¦velocidad = distancia ÷ tiempo = 100 ÷ 80 = 1.25 m/s, es decir 4.5 km/h (unas 2.8 mph).
4¦Suma los parciales¦En una prueba de <b>200 m</b> en una piscina de <b>50 m</b>, los parciales de 50 m de un nadador son <b>31 s</b>, <b>33 s</b>, <b>34 s</b> y <b>32 s</b>. ¿Cuál es el tiempo final, en segundos?¦31 + 33 + 34 + 32 = 130 s, es decir 2 min 10 s (2:10).
5¦Parcial negativo¦La entrenadora felicita a una nadadora por un <b>parcial negativo</b> en su prueba de 200 m. ¿Qué significa?¦Divide la prueba en dos mitades. «Negativo» significa que el tiempo de la segunda mitad menos el de la primera es menor que cero: por ejemplo, 62 s y luego 60 s dan 60 − 62 = −2 s. Guardar energía para un final rápido es un plan de carrera habitual.
6¦Tiempo de fondo¦Un nadador de fondo mantiene <b>1.25 m/s</b> en una prueba de <b>1500 m</b>. ¿Cuánto dura la prueba, en minutos?¦tiempo = distancia ÷ velocidad = 1500 ÷ 1.25 = 1200 s, y 1200 ÷ 60 = 20 min.
7¦Cuenta los virajes¦La prueba de <b>1500 m</b> se nada en una piscina de <b>50 m</b>. ¿Cuántos <b>virajes</b> en la pared hace la nadadora?¦1500 ÷ 50 = 30 largos. Hay un viraje al final de cada largo excepto el último, donde termina: 30 − 1 = 29 virajes.
8¦Ventaja de la piscina corta¦En una piscina de <b>25 m</b>, los 1500 m necesitan <b>59</b> virajes en vez de <b>29</b>. Cada impulso en la pared ahorra unos <b>0.3 s</b> frente a nadar sin pared. ¿Unos cuántos segundos más rápido es el nado en piscina corta?¦Virajes extra = 59 − 29 = 30, y 30 × 0.3 = 9 s más rápido. Por eso los récords de piscina corta y de piscina larga se guardan por separado.
`);
LABELS('es', `
lengths swum¦largos nadados
pace (s per 100 m)¦ritmo (s por 100 m)
swim speed (m/s)¦velocidad de nado (m/s)
final time (s)¦tiempo final (s)
race time (min)¦tiempo de prueba (min)
turns made¦virajes hechos
time saved (s)¦tiempo ahorrado (s)
Her first half was faster than her second¦Su primera mitad fue más rápida que la segunda
Both halves took exactly the same time¦Las dos mitades duraron exactamente lo mismo
Her second half was faster than her first¦Su segunda mitad fue más rápida que la primera
Her final time was less than zero¦Su tiempo final fue menor que cero
`);
