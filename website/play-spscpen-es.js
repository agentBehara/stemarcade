/* Real-world game spscpen (H178, soccer penalty reaction): play-screen text in Spanish. */
PLAY('es', `
@spscpen
h¦Pasa primero de km/h a m/s (÷ 3.6) y luego divide la distancia entre la velocidad. Porcentajes: parte ÷ total × 100. Las probabilidades de dos pasos seguidos se multiplican.
1¦Velocidad del balón¦Una delantera lanza un penalti a <b>90 km/h</b>. ¿Cuánto es esa velocidad en metros por segundo?¦90 km/h = 90 × 1000 m ÷ 3600 s = 90 000 ÷ 3600 = 25 m/s (lo mismo que 90 ÷ 3.6).
2¦Tiempo de vuelo¦El balón recorre los <b>11 m</b> del punto penal a la línea de gol a <b>25 m/s</b>. ¿Cuánto tarda, redondeado a 0.01 s?¦t = d ÷ v = 11 ÷ 25 = 0.44 s, menos de medio segundo.
3¦Tiempo del portero¦Un portero necesita <b>0.2 s</b> para reaccionar al disparo y luego <b>0.6 s</b> para lanzarse a una esquina baja. ¿Cuánto tiempo necesita en total?¦Tiempo del portero = reacción + estirada = 0.2 + 0.6 = 0.8 s.
4¦Demasiado rápido¦El balón llega a la línea en <b>0.44 s</b>, pero el portero necesita <b>0.8 s</b> para reaccionar y lanzarse. ¿Qué debe hacer un portero para tener alguna opción?¦0.8 s es más que 0.44 s, así que un portero que espera a ver el balón siempre llega tarde. Los porteros leen la carrera y la cadera del lanzador y eligen un lado justo cuando se golpea el balón; adivinar es la única forma de llegar a tiempo.
5¦Un disparo más fuerte¦Otro penalti sale a <b>30 m/s</b>. ¿Cuánto tarda en recorrer los <b>11 m</b>, redondeado a 0.01 s?¦t = 11 ÷ 30 ≈ 0.367 ≈ 0.37 s: 0.07 s menos que a 25 m/s.
6¦Porcentaje de acierto¦En una temporada, los jugadores de un club lanzan <b>40</b> penaltis y marcan <b>30</b>. ¿Qué porcentaje marcan?¦30 ÷ 40 = 0.75, y 0.75 × 100 = 75%. Los otros 10 penaltis, el 25%, se paran o se fallan.
7¦Adivinar y parar¦Un portero se lanza <b>al lado correcto la mitad de las veces</b>, y para <b>la mitad</b> de los tiros cuando acierta el lado. Si se equivoca de lado, nunca para. ¿Qué porcentaje de penaltis para?¦Deben ocurrir las dos cosas: lado correcto (½) y luego la parada (½). ½ × ½ = ¼ = 25% de penaltis parados.
8¦Esquinas altas¦Los entrenadores piden a los delanteros que apunten a las <b>esquinas altas</b>. ¿Por qué ahí, y cuál es la pega?¦Las esquinas altas son los puntos más lejanos de las manos del portero, y alcanzarlas exige lanzarse a la vez de lado y hacia arriba contra la gravedad, así que es lo que más tarda y allí casi no hay paradas. Pero el blanco está junto a los palos, así que un pequeño error manda el balón fuera o por encima del larguero.
`);
LABELS('es', `
ball speed (m/s)¦velocidad del balón (m/s)
ball flight time (s)¦tiempo de vuelo del balón (s)
keeper time (s)¦tiempo del portero (s)
penalties scored (%)¦penaltis marcados (%)
penalties saved (%)¦penaltis parados (%)
Wait for the ball, then react quickly¦Esperar al balón y reaccionar rápido
Pick a side early from the run-up¦Elegir un lado antes, leyendo la carrera
Stand still in the middle every time¦Quedarse quieto en el centro siempre
Dive only once the ball is halfway¦Lanzarse cuando el balón va por la mitad
Balls kicked high always fly faster¦Los balones altos siempre van más rápido
The longest dive, but easy to miss¦La estirada más larga; fácil fallar
High shots can never go over the bar¦Un tiro alto nunca pasa por encima
The keeper may not jump for the ball¦El portero no puede saltar al balón
`);
