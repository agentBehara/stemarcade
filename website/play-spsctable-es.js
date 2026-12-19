/* Real-world game spsctable (H181, soccer league table maths): play-screen text in Spanish. */
PLAY('es', `
@spsctable
h¦Multiplica cada tipo de resultado por sus puntos y suma. La diferencia de goles es a favor menos en contra. Para «¿qué necesitamos?», busca el número más pequeño que supera la meta, no uno que solo la iguala.
1¦Contar puntos¦Una victoria vale <b>3</b> puntos, un empate <b>1</b> y una derrota <b>0</b>. Nuestro equipo (A) tiene <b>7 victorias, 4 empates y 3 derrotas</b>. ¿Cuántos puntos tenemos?¦7 × 3 + 4 × 1 + 3 × 0 = 21 + 4 + 0 = 25 puntos.
2¦Diferencia de goles¦Esta temporada hemos marcado <b>28</b> goles y encajado <b>19</b>. ¿Cuál es nuestra diferencia de goles?¦Diferencia de goles = a favor − en contra = 28 − 19 = +9.
3¦Alcanzar al líder¦Tenemos <b>34</b> puntos. El líder tiene <b>40</b> y ya ha jugado todos sus partidos. Nos quedan <b>3</b> partidos. ¿Cuál es el menor número de puntos más que necesitamos para acabar <b>por encima</b> del líder?¦Necesitamos más de 40, así que al menos 41 − 34 = 7 puntos más, por ejemplo dos victorias y un empate (3 + 3 + 1 = 7). Con 6 puntos más solo lo igualaríamos.
4¦Empatados a puntos¦Dos equipos acaban <b>empatados a puntos</b>. Según la regla habitual de las ligas, ¿cuál queda por encima?¦La mayoría de las ligas desempatan a igualdad de puntos por la diferencia de goles: queda arriba el equipo con mayor diferencia (y si también es igual, el que más goles ha marcado).
5¦Puntos por partido¦Tenemos <b>25</b> puntos en <b>14</b> partidos. ¿Cuántos puntos por partido son, redondeado a 0.1?¦25 ÷ 14 ≈ 1.79 ≈ 1.8 puntos por partido.
6¦Previsión de temporada¦A <b>1.8 puntos por partido</b>, ¿cuántos puntos tendría un equipo tras una temporada completa de <b>38</b> partidos, redondeado al punto entero más cercano?¦1.8 × 38 = 68.4 ≈ 68 puntos.
7¦El sistema antiguo¦Hace tiempo una victoria valía solo <b>2</b> puntos. Con el mismo balance de <b>7 victorias, 4 empates y 3 derrotas</b>, ¿cuántos puntos habríamos tenido?¦7 × 2 + 4 × 1 + 3 × 0 = 14 + 4 + 0 = 18 puntos, 7 menos que los 25 del sistema actual 3-1-0.
8¦¿Por qué tres?¦Antes las ligas daban 2 puntos por victoria. ¿Por qué la mayoría da ahora <b>3 puntos por victoria</b> y sigue dando 1 por empate?¦Con 3 por victoria, dos empates (2 puntos) valen menos que una victoria y una derrota (3 puntos), así que los equipos ganan más atacando para vencer que jugando a no perder.
`);
LABELS('es', `
our points¦nuestros puntos
our goal difference¦nuestra diferencia de goles
points needed¦puntos necesarios
points per game¦puntos por partido
season points¦puntos de la temporada
points (old system)¦puntos (sistema antiguo)
won¦ganados
drawn¦empatados
lost¦perdidos
goal diff.¦dif. goles
pts¦pts
They play one extra match at once¦Juegan enseguida un partido extra
The one with better goal difference¦El de mejor diferencia de goles
The name earlier in the alphabet¦El que va antes en el alfabeto
The team with more draws¦El equipo con más empates
It makes the sums easier to do¦Hace que las cuentas sean más fáciles
It rewards going for the win¦Premia a quien busca la victoria
It gives more points for draws¦Da más puntos por los empates
It stops any team from losing¦Impide que un equipo pierda
`);
