/* Real-world game spscpass (H180, soccer through ball): play-screen text in Spanish. */
PLAY('es', `
@spscpass
h¦Distancia = velocidad × tiempo, y tiempo = distancia ÷ velocidad. Para un pase en diagonal usa Pitágoras para la longitud y la tangente para el ángulo. En una carrera, resta primero las velocidades.
1¦Adelantar al corredor¦Tu compañera corre recta por la banda a <b>6 m/s</b>. Tu pase tardará <b>2 s</b> en llegar a la banda. ¿Cuánto por delante de ella debes apuntar para que el balón y la corredora lleguen a la vez?¦En 2 s la corredora recorre distancia = velocidad × tiempo = 6 × 2 = 12 m, así que apunta 12 m por delante de donde está ahora.
2¦Tiempo del pase¦Un pase fuerte rueda <b>30 m</b> hasta un compañero a <b>20 m/s</b> constantes. ¿Cuánto tarda, redondeado a 0.1 s?¦t = d ÷ v = 30 ÷ 20 = 1.5 s.
3¦Pase en diagonal¦El punto de destino está <b>24 m</b> hacia delante y <b>18 m</b> hacia un lado del pasador. ¿Cuánto mide el pase en línea recta?¦Hacia delante y hacia el lado forman un ángulo recto, así que se usa Pitágoras: √(24² + 18²) = √(576 + 324) = √900 = 30 m.
4¦Velocidad del pase¦Un pase de <b>30 m</b> debe llegar a un compañero en <b>2 s</b>, antes que un defensa. ¿Qué velocidad constante necesita el balón?¦v = d ÷ t = 30 ÷ 2 = 15 m/s.
5¦Dirección del pase¦El mismo pase va <b>24 m</b> hacia delante y <b>18 m</b> hacia un lado. ¿Qué ángulo forma con la dirección recta hacia delante, redondeado a 0.1°?¦tan(ángulo) = lado ÷ delante = 18 ÷ 24 = 0.75, así que el ángulo = atan(0.75) ≈ 36.87 ≈ 36.9°.
6¦Balón que frena¦El césped frena un balón que rueda. Sale del pie a <b>15 m/s</b> y frena a <b>2 m/s²</b>. ¿Cuánto rueda en los primeros <b>2 s</b>?¦d = u × t − ½ × a × t² = 15 × 2 − ½ × 2 × 2² = 30 − 4 = 26 m. Para entonces su velocidad ha bajado a 15 − 2 × 2 = 11 m/s.
7¦¿Pasa el balón?¦Un defensa está a <b>5 m</b> de la línea de pase y puede correr a <b>7 m/s</b>. El balón pasa a la altura del defensa <b>0.6 s</b> después del golpeo. ¿Llega el pase?¦En 0.6 s el defensa recorre 7 × 0.6 = 4.2 m, menos que los 5 m hasta la línea, así que el balón ya ha pasado antes de que pueda alcanzarlo.
8¦Ganar la carrera¦Un extremo corre a <b>8 m/s</b>. Un defensa lo persigue a <b>7 m/s</b>, saliendo <b>3 m</b> por detrás. ¿Cuál es la distancia entre ellos tras <b>4 s</b>?¦El extremo gana 8 − 7 = 1 m cada segundo (la velocidad relativa). Tras 4 s la distancia es 3 + 1 × 4 = 7 m.
`);
LABELS('es', `
lead distance (m)¦distancia de ventaja (m)
pass time (s)¦tiempo del pase (s)
pass length (m)¦longitud del pase (m)
pass speed (m/s)¦velocidad del pase (m/s)
angle from forward (°)¦ángulo desde el frente (°)
distance rolled (m)¦distancia rodada (m)
gap (m)¦distancia entre ellos (m)
Cut out: the defender covers 7 m¦Cortado: el defensa recorre 7 m
Through: the defender covers 4.2 m¦Pasa: el defensa recorre 4.2 m
Cut out: the defender covers 11.7 m¦Cortado: el defensa recorre 11.7 m
Through: the defender covers 0.6 m¦Pasa: el defensa recorre 0.6 m
`);
