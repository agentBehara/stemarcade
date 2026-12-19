/* Real-world game spscangle (H177, soccer shooting angles): play-screen text in Spanish. */
PLAY('es', `
@spscangle
h¦Primero divide el ancho entre dos: tan(medio ángulo) = medio ancho ÷ distancia. Halla el medio ángulo con atan y luego duplícalo. Los ángulos se restan: abierto = ángulo de la portería − ángulo tapado.
1¦Desde el punto penal¦Una portería mide <b>7.32 m</b> de ancho. Un delantero dispara desde <b>11 m</b>, justo de frente a su centro (el punto penal). Halla el ángulo que forman los dos postes en el balón, <b>θ = 2 × atan(3.66 ÷ 11)</b>, redondeado a 0.1°.¦La mitad de la portería es 7.32 ÷ 2 = 3.66 m. tan(medio ángulo) = 3.66 ÷ 11 ≈ 0.333, así que el medio ángulo ≈ 18.40° y θ ≈ 2 × 18.40 = 36.8°.
2¦Desde 20 metros¦Ahora el delantero dispara desde <b>20 m</b>, justo de frente. Halla el ángulo que forma en el balón la portería de <b>7.32 m</b>, redondeado a 0.1°.¦tan(medio ángulo) = 3.66 ÷ 20 = 0.183, así que el medio ángulo ≈ 10.37° y θ ≈ 2 × 10.37 = 20.7°: poco más de la mitad de los 36.8° desde 11 m.
3¦Ángulo cerrado¦Un extremo tiene el balón a solo <b>2 m</b> de la línea de gol y a <b>12 m</b> a un lado del centro de la portería. El entrenador grita: "¡No dispares desde ahí!". ¿Por qué es un mal sitio para disparar?¦Desde la banda, el poste cercano y el lejano quedan casi uno detrás del otro. La portería forma solo unos 82.7° − 76.5° ≈ 6.2° en el balón, mucho menos que los 36.8° desde el punto penal, así que queda muy poco blanco.
4¦El portero sale¦El portero sale de la línea y se coloca a <b>9 m</b> del balón, en la línea hacia el centro de la portería. Con los brazos abiertos cubre <b>3.6 m</b> de lado a lado. ¿Qué ángulo tapa, <b>2 × atan(1.8 ÷ 9)</b>, redondeado a 0.1°?¦La mitad del alcance es 3.6 ÷ 2 = 1.8 m. tan(medio ángulo) = 1.8 ÷ 9 = 0.2, así que el medio ángulo ≈ 11.31° y el portero tapa ≈ 2 × 11.31 = 22.6°.
5¦Ángulo abierto¦Desde el punto penal la portería forma <b>36.8°</b>, y el portero a <b>9 m</b> del balón tapa <b>22.6°</b> de ellos. ¿Cuánto ángulo abierto queda para disparar, sumando los dos lados?¦Ángulo abierto = 36.8 − 22.6 = 14.2°, unos 7.1° a cada lado del portero.
6¦Aún más cerca¦El portero sale corriendo hasta <b>7 m</b> del balón (su alcance sigue siendo <b>3.6 m</b>), y la portería sigue formando <b>36.8°</b>. Halla el ángulo tapado 2 × atan(1.8 ÷ 7) y luego el ángulo abierto que queda, redondeado a 0.1°.¦tan(medio ángulo) = 1.8 ÷ 7 ≈ 0.257, así que el medio ángulo ≈ 14.42° y el portero tapa ≈ 28.8°. Ángulo abierto = 36.8 − 28.8 = 8.0°: acercarse 2 m redujo el ángulo abierto de 14.2° a 8.0°.
7¦Salir a toda prisa¦Salir reduce el ángulo abierto del delantero. Entonces, ¿por qué los porteros no corren siempre hasta pegarse al delantero? ¿Cuál es el gran riesgo?¦Lejos de la línea, el portero deja vacía la portería que tiene detrás. Un delantero que lo ve puede levantar el balón por encima de su cabeza hasta la red vacía. Por eso los porteros salen rápido pero agachados, y se frenan antes de que les hagan una vaselina.
8¦Toda la portería tapada¦Triángulos semejantes: el alcance de <b>3.6 m</b> del portero llena todo el ángulo de la portería cuando <b>3.6 ÷ d = 7.32 ÷ 11</b>, donde d es la distancia del portero al balón situado en el punto penal. Halla d, redondeado a 0.1 m.¦El alcance y la portería son lados correspondientes de triángulos semejantes con el balón en el vértice: d = 3.6 × 11 ÷ 7.32 ≈ 5.4 m. Más cerca que eso, el portero tapa toda la portería (si el tiro va raso).
`);
LABELS('es', `
goal angle (°)¦ángulo de la portería (°)
blocked angle (°)¦ángulo tapado (°)
open angle (°)¦ángulo abierto (°)
keeper distance (m)¦distancia del portero (m)
The ball must travel much farther¦El balón debe recorrer mucho más
The posts make a smaller angle¦Los postes forman un ángulo menor
The goal looks wider from the side¦La portería parece más ancha de lado
The ball always curves out of play¦El balón siempre se curva fuera del campo
The open angle on each side grows¦El ángulo abierto de cada lado crece
A low shot gets faster near the goal¦Un tiro raso acelera cerca de la portería
A chip over the keeper into the goal¦Una vaselina por encima del portero
The keeper's blocked angle shrinks¦El ángulo que tapa el portero se reduce
`);
