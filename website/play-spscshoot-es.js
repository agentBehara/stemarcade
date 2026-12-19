/* Real-world game spscshoot (H179, soccer shootout probability): play-screen text in Spanish. */
PLAY('es', `
@spscshoot
h¦Multiplica las probabilidades de tiros que deben ocurrir todos. Suma las probabilidades de las distintas formas en que puede darse el mismo resultado. Porcentaje = probabilidad × 100.
1¦Marcan los cinco¦Cada lanzador de un equipo marca con probabilidad <b>p = 0.8</b>, de forma independiente. En una tanda de <b>5</b> penaltis, ¿qué probabilidad hay de que marquen <b>los 5</b>? Dala en porcentaje, redondeada a 0.1.¦Los tiros son independientes, así que se multiplica: 0.8 × 0.8 × 0.8 × 0.8 × 0.8 = 0.8⁵ = 0.32768 ≈ 32.8%. Incluso los buenos lanzadores fallan a veces.
2¦Exactamente cuatro¦El mismo equipo, <b>p = 0.8</b> por tiro. ¿Qué probabilidad hay de marcar <b>exactamente 4</b> goles en los <b>5</b> tiros? El único fallo puede ser cualquiera de los 5 tiros. Da un porcentaje redondeado a 0.1.¦Cada orden con un fallo tiene probabilidad 0.8⁴ × 0.2 = 0.4096 × 0.2 = 0.08192, y hay ⁵C₄ = 5 órdenes. 5 × 0.08192 = 0.4096 ≈ 41.0%, más probable que marcar los 5.
3¦Goles esperados¦Con <b>p = 0.8</b> por tiro, ¿cuántos goles marca el equipo <b>de media</b> en <b>5</b> tiros?¦Goles esperados = n × p = 5 × 0.8 = 4. Una tanda siempre da un número entero, pero en muchas tandas la media es 4.
4¦Elegir a los lanzadores¦El entrenador debe elegir <b>5</b> lanzadores entre los <b>11</b> jugadores en el campo. Por ahora el orden no importa. ¿Cuántos grupos distintos de 5 hay, <b>¹¹C₅</b>?¦¹¹C₅ = (11 × 10 × 9 × 8 × 7) ÷ (5 × 4 × 3 × 2 × 1) = 55 440 ÷ 120 = 462 grupos distintos.
5¦Orden de tiro¦Ya están elegidos los <b>5</b> lanzadores. ¿En cuántos órdenes distintos pueden lanzar?¦5 opciones para el primero, luego 4, 3, 2 y 1: 5! = 5 × 4 × 3 × 2 × 1 = 120 órdenes.
6¦Muerte súbita¦Tras 5 tiros por equipo el marcador está igualado, así que se pasa a <b>muerte súbita</b>: un tiro por equipo en cada ronda. Ambos equipos marcan con <b>p = 0.8</b>. ¿Qué probabilidad hay de que esta ronda quede <b>decidida</b> (un equipo marca y el otro falla)?¦Se decide si A marca y B falla, o si A falla y B marca: 0.8 × 0.2 + 0.2 × 0.8 = 0.16 + 0.16 = 0.32 = 32%. Si marcan los dos (0.64) o fallan los dos (0.04), sigue el empate.
7¦Variar el lado¦Un portero estudia vídeos de cada lanzador antes de la tanda. ¿Por qué un lanzador debería elegir el lado <b>al azar</b> cada vez en lugar de usar siempre su lado favorito?¦Un portero que sabe que un lanzador siempre tira a la izquierda puede lanzarse a la izquierda antes. Un lanzador que varía el lado al azar no da pistas, así que el portero acierta más o menos la mitad de las veces: una estrategia mixta.
8¦Siguen empatados¦En muerte súbita cada ronda sigue empatada con probabilidad <b>0.68</b> (marcan los dos o fallan los dos). ¿Qué probabilidad hay de que la tanda <b>siga empatada tras 3 rondas</b>? Da un porcentaje redondeado a 0.1.¦Las rondas son independientes, así que se multiplica: 0.68 × 0.68 × 0.68 = 0.68³ ≈ 0.314 = 31.4%. Casi un tercio de estas tandas llegan a una cuarta ronda.
`);
LABELS('es', `
all 5 score (%)¦marcan los 5 (%)
exactly 4 goals (%)¦exactamente 4 goles (%)
expected goals¦goles esperados
groups of 5 takers¦grupos de 5 lanzadores
kicking orders¦órdenes de tiro
decided this round (%)¦decidida en esta ronda (%)
still level after 3 (%)¦empate tras 3 rondas (%)
Random kicks are always more powerful¦Los tiros al azar siempre son más fuertes
The rules make kickers change sides¦Las reglas obligan a cambiar de lado
A predictable kicker is easy to read¦Un lanzador previsible es fácil de leer
Changing sides makes every kick score¦Cambiar de lado hace que todo tiro entre
`);
