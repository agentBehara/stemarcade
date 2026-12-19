/* Real-world game sptndeuce (H194, probability in a tennis game): play-screen text in Spanish. */
PLAY('es', `
@sptndeuce
h¦Multiplica a lo largo de un camino y suma caminos distintos. Pasa una probabilidad a porcentaje multiplicando por 100.
1¦Juego en blanco¦Un jugador gana cada punto con probabilidad <b>p = 0.6</b>, y los puntos son independientes. ¿Qué probabilidad tiene de ganar un juego <b>en blanco</b>: cuatro puntos seguidos (en porcentaje)?¦0.6 × 0.6 × 0.6 × 0.6 = 0.6⁴ = 0.1296 ≈ 13.0 %.
2¦Dos seguidos¦En <b>iguales</b> (40–40) un jugador debe ganar dos puntos seguidos para llevarse el juego. Con p = <b>0.6</b>, ¿qué probabilidad tiene de ganar los dos puntos siguientes?¦0.6 × 0.6 = 0.36 = 36 %.
3¦Otra vez iguales¦Desde iguales, el marcador vuelve a iguales si cada jugador gana uno de los dos puntos siguientes, en cualquier orden. ¿Qué probabilidad hay, con p = <b>0.6</b> y q = <b>0.4</b>?¦Gana y pierde, o pierde y gana: 0.6 × 0.4 + 0.4 × 0.6 = 2pq = 0.48 = 48 %.
4¦Ganar desde iguales¦Desde iguales, la probabilidad de ganar el juego es <b>p² ÷ (p² + q²)</b>, porque cada par de puntos o decide el juego o vuelve a iguales. Calcúlala para p = <b>0.6</b>, q = <b>0.4</b>.¦p² = 0.36 y q² = 0.16, así que 0.36 ÷ (0.36 + 0.16) = 0.36 ÷ 0.52 ≈ 0.692 = 69.2 %.
5¦Ganar el juego¦Con p = 0.6 un jugador gana el juego antes de iguales (4–0, 4–1 o 4–2) con probabilidad <b>54.43 %</b>, llega a iguales con probabilidad <b>27.65 %</b> y desde iguales gana el <b>69.23 %</b> de las veces. ¿Cuál es la probabilidad total de ganar el juego?¦54.43 % + 27.65 % × 0.6923 ≈ 54.43 % + 19.14 % ≈ 73.6 %.
6¦Una pequeña ventaja crece¦Ganar el <b>60 %</b> de los puntos se convierte en ganar cerca del <b>74 %</b> de los juegos. ¿Por qué crece una pequeña ventaja en cada punto?¦Un punto con suerte rara vez decide un juego: el ganador necesita al menos cuatro puntos y dos de ventaja, así que la pequeña ventaja del jugador más fuerte en cada punto se va sumando.
7¦Caminos a iguales¦¿Cuántos órdenes distintos de puntos llevan de 0–0 a <b>3–3</b>, ganando cada jugador 3 de los 6 primeros puntos? Usa <b>⁶C₃</b>.¦⁶C₃ = 6! ÷ (3! × 3!) = 720 ÷ 36 = 20.
8¦Formas de ganar 4–2¦Un jugador gana un juego <b>4–2</b>. El último punto tiene que ser suyo, así que los 2 puntos del rival están en algún lugar entre los <b>5</b> primeros. ¿Cuántos órdenes distintos son posibles?¦⁵C₂ = 5! ÷ (2! × 3!) = 120 ÷ 12 = 10.
`);
LABELS('es', `
game won¦juego ganado
game lost¦juego perdido
deuce¦iguales
advantage¦ventaja
you¦tú
opponent¦rival
your chance¦tu probabilidad
your count¦tu cuenta
games played¦juegos jugados
points won¦puntos ganados
games won¦juegos ganados
chance of four in a row (%)¦probabilidad de cuatro seguidos (%)
chance of two in a row (%)¦probabilidad de dos seguidos (%)
chance back to deuce (%)¦probabilidad de volver a iguales (%)
chance to win from deuce (%)¦probabilidad de ganar desde iguales (%)
chance to win the game (%)¦probabilidad de ganar el juego (%)
ways to reach 3–3¦formas de llegar a 3–3
ways to win 4–2¦formas de ganar 4–2
The better player always gets to serve more often¦El mejor jugador siempre saca más veces que el otro
Players tire much faster when they are losing points¦Los jugadores se cansan mucho antes cuando van perdiendo puntos
Deuce gives the weaker player an extra chance to win¦Los iguales dan al jugador más débil una oportunidad extra de ganar
Games need several points and a two-point lead¦Un juego pide varios puntos y dos de ventaja
`);
