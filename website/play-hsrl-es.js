/* Real-world game hsrl (H169, reinforcement learning): play-screen text in Spanish. */
PLAY('es', `
@hsrl
h¦Suma todas las recompensas del episodio, incluidas las penalizaciones. Para un descuento, multiplica por γ una vez por cada paso de espera. Para una actualización, mueve Q una fracción α del camino hacia el objetivo.
1¦Aprender sin respuestas¦Un pequeño robot aprende a recorrer un laberinto en un simulador. Nadie le dice qué movimiento es el correcto en cada casilla. En el <b>aprendizaje por refuerzo</b>, ¿de qué aprende el robot?¦Prueba movimientos y el simulador le responde con números: una recompensa por llegar a la meta y pequeñas penalizaciones por los pasos perdidos. Tras muchos intentos aprende qué movimientos compensan. Aprender de respuestas correctas etiquetadas es aprendizaje supervisado, y encontrar grupos en los datos es agrupamiento (clustering).
2¦Puntuar un episodio¦El simulador da <b>+10</b> cuando el robot llega a la meta y <b>−1</b> por cada paso que da. En este episodio el robot llega a la meta en <b>6</b> pasos. ¿Cuál es la recompensa total (el retorno) del episodio?¦Los pasos cuestan 6 × (−1) = −6. Al sumar la recompensa de la meta queda −6 + 10 = 4. Una ruta más corta puntuaría más, así que el −1 por paso empuja al robot hacia rutas cortas.
3¦Una recompensa que espera¦El robot está a <b>2</b> pasos de la meta, que paga <b>10</b>. El factor de descuento es <b>γ = 0.9</b> por paso, así que una recompensa que llega más tarde cuenta un poco menos. ¿Cuánto vale ahora esa recompensa para el robot?¦Cada paso de espera multiplica por 0.9: 10 × 0.9 × 0.9 = 10 × 0.81 = 8.1. El descuento hace que el robot prefiera las recompensas que llegan antes.
4¦Actualizar la tabla¦La tabla Q del robot dice que moverse a la <b>derecha</b> desde esta casilla vale <b>Q = 4</b>. Tras probar el movimiento, su nueva estimación (el objetivo) es <b>8</b>. La tasa de aprendizaje es <b>α = 0.5</b> y la regla es Q ← Q + α(objetivo − Q). ¿Cuál es el nuevo valor de Q?¦Q ← 4 + 0.5 × (8 − 4) = 4 + 0.5 × 4 = 4 + 2 = 6. La estimación avanza la mitad del camino hacia el objetivo en vez de saltar del todo, así que un solo intento con suerte o sin ella no borra lo que aprendió antes.
5¦Explorar a propósito¦El robot usa una regla <b>ε-voraz</b> con <b>ε = 0.1</b>: en cada movimiento elige una acción al azar con probabilidad 0.1 y, si no, la mejor acción que conoce. ¿Aproximadamente cuántos de sus próximos <b>200</b> movimientos serán al azar?¦Movimientos al azar esperados = ε × movimientos = 0.1 × 200 = 20. Los otros 180 movimientos usan la mejor acción que conoce hasta ahora.
6¦¿Por qué explorar?¦El robot ya conoce una ruta a la meta que funciona (discontinua). <b>Nunca ha visitado</b> las casillas grises. ¿Por qué un buen aprendiz sigue haciendo algunos movimientos <b>al azar</b>?¦Si solo usa la ruta que conoce, nunca sabrá qué hay en las casillas que no ha probado, y una ruta más corta allí seguiría desconocida. Explorar cuesta algunos puntos ahora, pero puede compensar en cada episodio posterior. Muchos aprendices exploran mucho al principio y menos después.
7¦Un truco en la recompensa¦Los diseñadores dan <b>puntos</b> a un robot de carreras por pasar por estrellas de bonificación, esperando que aprenda a terminar la pista rápido. En cambio, da <b>vueltas</b> pasando por una estrella que siempre reaparece y nunca termina. ¿Qué salió mal?¦El robot hizo exactamente lo que la recompensa pagaba: dar vueltas da más puntos que terminar. Esto se llama «hackeo de la recompensa». Los diseñadores deben comprobar qué fomenta realmente una recompensa, por ejemplo premiando el terminar y revisando la conducta aprendida antes de confiar en ella.
8¦Tiempo de práctica¦El simulador ejecuta <b>50</b> episodios de práctica por minuto. El robot necesita <b>10 000</b> episodios para aprender bien el laberinto. ¿Cuántos minutos de simulador son?¦Tiempo = episodios ÷ ritmo = 10 000 ÷ 50 = 200 minutos, unas 3 horas y 20 minutos. Un robot real que hiciera un episodio por minuto necesitaría cerca de una semana de práctica sin parar; por eso primero se practica en un simulador.
`);
LABELS('es', `
total reward¦recompensa total
value now¦valor ahora
new Q value¦nuevo valor de Q
random moves¦movimientos al azar
training time (min)¦tiempo de entrenamiento (min)
A labelled right move for every square¦Un movimiento correcto etiquetado para cada casilla
The rewards and penalties its own moves earn¦Las recompensas y penalizaciones que ganan sus propios movimientos
A finished map of the maze from a designer¦Un mapa terminado del laberinto hecho por un diseñador
Groups of squares that look alike¦Grupos de casillas que se parecen
Random moves always score more points¦Los movimientos al azar siempre dan más puntos
It forgets its route unless it moves randomly¦Olvida su ruta si no se mueve al azar
It may find a better route than the one it knows¦Puede encontrar una ruta mejor que la que conoce
The discount factor forces it to¦El factor de descuento lo obliga
It has not explored the track enough yet¦Aún no ha explorado bastante la pista
Its learning rate α is too small¦Su tasa de aprendizaje α es demasiado pequeña
Its wheels are too slow to reach the finish¦Sus ruedas son demasiado lentas para llegar a la meta
The reward did not match the real goal¦La recompensa no coincidía con el objetivo real
`);
