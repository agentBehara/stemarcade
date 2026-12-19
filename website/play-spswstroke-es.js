/* Real-world game spswstroke (H188, swimming stroke rate and distance per stroke): play-screen text in Spanish. Unreviewed translation. */
PLAY('es', `
@spswstroke
h¦Multiplica la frecuencia por la distancia por brazada para obtener metros por minuto, y divide entre 60 para m/s. Para hallar una frecuencia, divide la velocidad entre la distancia por brazada.
1¦Velocidad a partir de las brazadas¦Una nadadora da <b>40 brazadas por minuto</b> y avanza <b>2 m</b> con cada brazada. ¿Cuál es su velocidad en metros por minuto?¦velocidad = frecuencia × distancia por brazada = 40 × 2 = 80 m cada minuto.
2¦Metros por segundo¦Nada a <b>80 m por minuto</b>. ¿Cuánto es eso en metros por segundo, con 2 decimales?¦Un minuto tiene 60 s, así que 80 ÷ 60 = 1.333… ≈ 1.33 m/s.
3¦Brazadas para 20 m¦Después del impulso le quedan <b>20 m</b> hasta la pared y avanza <b>2 m</b> por brazada. ¿Cuántas brazadas necesita?¦brazadas = distancia ÷ distancia por brazada = 20 ÷ 2 = 10 brazadas.
4¦Brazos cansados¦Al final de una prueba, una nadadora <b>cansada</b> mantiene la <b>misma frecuencia</b>, pero cada brazada se hace <b>más corta</b>. ¿Qué le pasa a su velocidad?¦velocidad = frecuencia × distancia por brazada. La frecuencia no cambia pero la distancia por brazada baja, así que el producto, su velocidad, también baja.
5¦La velocidad cansada¦Todavía a <b>40 brazadas por minuto</b>, la nadadora cansada avanza ahora solo <b>1.6 m</b> por brazada. ¿Cuál es su velocidad en metros por minuto?¦40 × 1.6 = 64 m por minuto, 16 m por minuto menos que sus 80 cuando estaba fresca.
6¦Mantén el ritmo¦Para volver a <b>80 m por minuto</b> con brazadas de solo <b>1.6 m</b>, ¿qué frecuencia necesita?¦frecuencia = velocidad ÷ distancia por brazada = 80 ÷ 1.6 = 50 brazadas por minuto, 10 más que antes.
7¦Puntuación de eficiencia¦Un entrenador suma las brazadas y los segundos de un largo. Una nadadora cruza un largo de <b>25 m</b> en <b>12 brazadas</b> y <b>18 s</b>. ¿Cuál es su puntuación?¦puntuación = brazadas + segundos = 12 + 18 = 30. Una puntuación más baja significa que hizo el largo con menos esfuerzo.
8¦Baja la puntuación¦¿Qué cambio <b>bajaría</b> su puntuación de eficiencia en el largo de 25 m?¦Brazadas más largas significan menos brazadas para 25 m; por ejemplo, 10 brazadas y 18 s dan 28 en lugar de 30. Más brazadas, o más segundos, suben la puntuación.
`);
LABELS('es', `
swim speed (m/min)¦velocidad de nado (m/min)
swim speed (m/s)¦velocidad de nado (m/s)
strokes needed¦brazadas necesarias
stroke rate (per min)¦frecuencia de brazada (por min)
efficiency score¦puntuación de eficiencia
arm strokes¦brazadas
fresh swimmer¦nadadora fresca
tired swimmer¦nadadora cansada
It goes up, as each stroke is now quicker¦Sube, porque ahora cada brazada es más rápida
It stays the same, as the rate is unchanged¦No cambia, porque la frecuencia es la misma
It drops, as each stroke covers less¦Baja, porque cada brazada avanza menos
It doubles, as she is pulling harder now¦Se duplica, porque ahora tira con más fuerza
More strokes in the same length of time¦Más brazadas en el mismo tiempo exacto
Fewer, longer strokes in the same time¦Menos brazadas, más largas, mismo tiempo
The same strokes but a slower length¦Las mismas brazadas pero un largo más lento
Shorter, quicker strokes in the same time¦Brazadas más cortas y rápidas, mismo tiempo
`);
