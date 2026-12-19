/* Real-world game spbbsteal (H175, stealing second base): play-screen text in Spanish. */
PLAY('es', `
@spbbsteal
h¦Eleva al cuadrado los dos lados, súmalos y saca la raíz cuadrada. Para cada parte de la carrera usa tiempo = distancia ÷ velocidad, y luego suma las partes del tiempo de la defensa.
1¦De home a segunda¦Las bases están a <b>27.4 m</b> unas de otras (90 ft) y forman un cuadrado. ¿Qué distancia hay en línea recta del plato de home a la segunda base?¦c = √(27.4² + 27.4²) = 27.4 × √2 ≈ 27.4 × 1.414 ≈ 38.8 m (unos 127 ft).
2¦La carrera del corredor¦El corredor se despega de primera y le quedan <b>24 m</b> hasta segunda, corriendo a <b>8 m/s</b> (28.8 km/h). ¿Cuánto dura la carrera?¦t = d ÷ v = 24 ÷ 8 = 3.0 s.
3¦El lanzamiento¦El lanzamiento recorre <b>18 m</b> hasta el receptor a <b>36 m/s</b> (unos 130 km/h). ¿Cuánto tiempo está la pelota en el aire?¦t = 18 ÷ 36 = 0.5 s.
4¦El tiro¦El receptor tira unos <b>39 m</b> desde home hasta segunda a <b>30 m/s</b> (108 km/h). ¿Cuánto dura el tiro?¦t = 39 ÷ 30 = 1.3 s.
5¦Total de la defensa¦Suma los pasos de la defensa: lanzamiento <b>0.5 s</b>, atrapar y soltar <b>0.7 s</b>, tiro <b>1.3 s</b>, toque <b>0.2 s</b>. ¿Cuál es el tiempo total de la defensa?¦0.5 + 0.7 + 1.3 + 0.2 = 2.7 s desde que el lanzador suelta la pelota hasta el toque.
6¦¿Quieto o out?¦El corredor necesita <b>3.0 s</b> para llegar a segunda. La defensa necesita <b>2.7 s</b> para tocarlo. ¿Qué pasa?¦La defensa termina antes: 3.0 − 2.7 = 0.3 s, así que el toque llega antes que el corredor. 5.7 s sale de sumar los tiempos en lugar de compararlos.
7¦¿Bastante rápido?¦Un lanzador y un receptor más rápidos hacen el toque en <b>2.6 s</b>. ¿A qué velocidad debe ir un corredor durante los <b>24 m</b> para llegar en 2.6 s?¦v = d ÷ t = 24 ÷ 2.6 ≈ 9.2 m/s (unos 33 km/h), más o menos como los corredores de bases más rápidos.
8¦Entrega rápida¦Con un corredor en primera, los lanzadores suelen usar una <b>entrega más corta y rápida</b> (levantando menos la pierna) antes de lanzar. ¿Por qué ayuda a frenar un robo?¦El movimiento del lanzador forma parte del tiempo total de la defensa. Quitarle aunque sea 0.2 s convierte una carrera ajustada en un out sin que el corredor cambie nada.
`);
LABELS('es', `
runner¦corredor
defence¦defensa
the pitch¦el lanzamiento
catch and release¦atrapar y soltar
the throw¦el tiro
the tag¦el toque
home to second (m)¦de home a segunda (m)
runner time (s)¦tiempo del corredor (s)
pitch time (s)¦tiempo del lanzamiento (s)
throw time (s)¦tiempo del tiro (s)
defence time (s)¦tiempo de la defensa (s)
runner speed (m/s)¦velocidad del corredor (m/s)
Out, by 0.3 s¦Out, por 0.3 s
Safe, by 0.3 s¦Quieto (safe), por 0.3 s
Safe: the runner moves first¦Quieto (safe): el corredor sale primero
Out, by 5.7 s¦Out, por 5.7 s
It cuts the defence's time¦Reduce el tiempo de la defensa
It makes the runner run more slowly to second¦Hace que el corredor vaya más despacio a segunda
It makes the bases sit farther apart¦Hace que las bases queden más separadas
It makes the throw to second shorter¦Acorta el tiro a segunda
`);
