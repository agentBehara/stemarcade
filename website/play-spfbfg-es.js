/* Real-world game spfbfg (H184, field-goal range): play-screen text in Spanish. */
PLAY('es', `
@spfbfg
h¦Suma a la yarda la zona de anotación de 10 yardas y la sujeción de 7 yardas. Para el ángulo, la mitad del hueco es 5.64 ÷ 2 = 2.82 m; usa tan⁻¹ (tangente inversa) en tu calculadora en grados y duplícalo.
1¦¿Qué tan larga es la patada?¦El balón se saca desde la <b>yarda 30</b> del rival. El sujetador lo coloca <b>7 yardas</b> más atrás, y los postes están en la línea final, <b>10 yardas</b> detrás de la línea de gol. ¿Cuánto mide la patada, en yardas?¦Distancia de la patada = 30 + 10 + 7 = 47 yardas: la yarda, más la zona de anotación, más la sujeción.
2¦De yardas a metros¦Una yarda mide <b>0.9144 m</b>. ¿Cuánto mide en metros la patada de <b>47 yardas</b>, con un decimal?¦47 × 0.9144 = 42.98 m, que con un decimal es 43.0 m.
3¦Alcance sin aire¦El pateador lanza el balón a <b>25 m/s</b> (90 km/h) con <b>40°</b> sobre el suelo. Sin tener en cuenta el aire (g = 10 m/s²), ¿qué distancia recorrería antes de caer, redondeando a 0.5 m?¦R = v² sin 2θ ÷ g = 25² × sin 80° ÷ 10 = 625 × 0.9848 ÷ 10 ≈ 61.55 m, que redondeado a 0.5 m es 61.5 m.
4¦¿Por encima del travesaño?¦La misma patada (<b>25 m/s</b> a <b>40°</b>, g = 10 m/s², sin aire) llega a los postes a <b>43 m</b>. ¿A qué altura va el balón allí, con un decimal?¦y = x tan θ − gx² ÷ (2v² cos²θ) = 43 × 0.839 − 10 × 43² ÷ (2 × 625 × 0.766²) ≈ 36.08 − 25.21 ≈ 10.9 m, muy por encima del travesaño de 3.05 m.
5¦¿Qué más debe salir bien?¦La patada va de sobra alta para pasar el travesaño de <b>3.05 m</b>. ¿Qué más debe salir bien para que el gol de campo cuente?¦El balón también debe pasar entre los postes verticales, separados 5.64 m. La altura lo lleva sobre el travesaño; la dirección lo lleva por el hueco.
6¦El ángulo de puntería¦Desde <b>43 m</b>, los postes verticales están separados <b>5.64 m</b>, centrados en la línea del balón. ¿Qué ángulo abarcan vistos desde el balón, en grados, con un decimal?¦La mitad del hueco es 5.64 ÷ 2 = 2.82 m. Ángulo = 2 × tan⁻¹(2.82 ÷ 43) = 2 × tan⁻¹(0.0656) ≈ 2 × 3.75° ≈ 7.5°.
7¦Un intento de 60 yardas¦Una patada de 60 yardas sale a unos <b>55 m</b> de los postes. ¿Qué ángulo abarcan desde allí los postes separados <b>5.64 m</b>, en grados, con un decimal?¦Ángulo = 2 × tan⁻¹(2.82 ÷ 55) = 2 × tan⁻¹(0.0513) ≈ 2 × 2.94° ≈ 5.9°. El blanco se ve más estrecho, así que la puntería debe ser más exacta.
8¦Por qué las patadas reales se quedan cortas¦Sin aire la patada caería a <b>61.5 m</b>, pero las patadas reales como esa caen bastante antes. ¿Cuál es la razón principal?¦El aire empuja contra el balón en movimiento (arrastre) y le quita velocidad durante todo el vuelo, y un viento en contra lo empeora. La gravedad sigue siendo unos 10 m/s² y la masa del balón no cambia.
`);
LABELS('es', `
kick distance (yd)¦distancia de la patada (yd)
kick distance (m)¦distancia de la patada (m)
range (m)¦alcance (m)
height at the posts (m)¦altura en los postes (m)
angle (°)¦ángulo (°)
Only the height matters¦Solo importa la altura
The direction: between the uprights¦La dirección: entre los postes
The ball must land in the end zone¦El balón debe caer en la zona de anotación
The ball must spin faster¦El balón debe girar más rápido
Gravity gets weaker high above the field¦La gravedad se debilita en lo alto del campo
Air drag and wind slow the ball¦El arrastre del aire y el viento frenan el balón
The ball gets heavier as it flies¦El balón pesa cada vez más mientras vuela
The posts pull the ball down towards them¦Los postes atraen el balón hacia ellos
`);
