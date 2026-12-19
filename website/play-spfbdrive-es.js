/* Real-world game spfbdrive (H182, touchdown drive): play-screen text in Spanish. */
PLAY('es', `
@spfbdrive
h¦Las probabilidades que deben cumplirse todas se multiplican: 8 series con p cada una dan p⁸. Para pasar una fracción a porcentaje, multiplícala por 100. Puntos esperados = probabilidad (en decimal) × puntos.
1¦El campo largo¦Los Harbor Hawks empiezan en su propia yarda 20, a <b>80 yardas</b> de la zona de anotación. Si cada jugada gana <b>5 yardas</b>, ¿cuántas jugadas necesitan para anotar?¦Jugadas = distancia ÷ ganancia por jugada = 80 ÷ 5 = 16 jugadas.
2¦De yardas a metros¦Una yarda mide <b>0.9144 m</b>. ¿Cuánto mide en metros el avance de <b>80 yardas</b> de los Hawks, con un decimal?¦80 × 0.9144 = 73.152 m, que con un decimal es 73.2 m. Una yarda es un poco más corta que un metro.
3¦Ocho series de downs¦En cada serie de downs, los Hawks tienen una probabilidad de <b>0.9</b> de ganar las 10 yardas que necesitan. Para recorrer 80 yardas necesitan <b>8</b> series seguidas. ¿Cuál es la probabilidad de que anoten, en %?¦Las 8 series deben salir bien, así que las probabilidades se multiplican: 0.9⁸ = 0.9 × 0.9 × … (8 veces) ≈ 0.430, es decir, 43.0 %.
4¦Una defensa más dura¦Contra una defensa más fuerte, la probabilidad por serie de downs baja a <b>0.85</b>. Si siguen necesitando <b>8</b> series seguidas, ¿cuál es ahora la probabilidad de anotar, en %?¦0.85⁸ ≈ 0.272, es decir, 27.2 %. Una bajada de solo 0.05 por serie redujo la probabilidad de cerca del 43 % a cerca del 27 %.
5¦Pequeña bajada, gran efecto¦Pasar de <b>0.9</b> a <b>0.85</b> por serie redujo la probabilidad de anotar del <b>43 %</b> al <b>27 %</b>. ¿Por qué importa tanto una bajada tan pequeña?¦La probabilidad por serie se multiplica 8 veces, así que la pequeña pérdida se acumula: 0.85 ÷ 0.9 ≈ 0.94, y 0.94⁸ ≈ 0.63. La probabilidad de anotar baja a cerca del 63 % de lo que era.
6¦Puntos esperados¦Un touchdown con el punto extra vale <b>7 puntos</b>. Con una probabilidad de anotar del <b>43 %</b>, ¿cuántos puntos vale el avance en promedio (puntos esperados)?¦Puntos esperados = probabilidad × puntos = 0.43 × 7 = 3.01, unos 3.0 puntos. En muchos avances así el equipo promedia unos 3 puntos por avance, aunque cada uno dé 7 o 0.
7¦Ganancia media¦Las tres primeras jugadas de los Hawks ganan <b>3</b>, <b>4</b> y <b>6</b> yardas. ¿Cuál es su ganancia media por jugada, con un decimal?¦Total = 3 + 4 + 6 = 13 yardas. Media = 13 ÷ 3 ≈ 4.33, es decir, 4.3 yardas por jugada.
8¦¿Pase largo o pase corto?¦Un pase corto gana <b>6 yardas</b> con probabilidad <b>0.8</b>. Un pase largo gana <b>30 yardas</b> con probabilidad <b>0.25</b>, pero es interceptado el <b>15 %</b> de las veces. ¿Cómo debe elegir el entrenador?¦Mira los promedios, no el mejor caso: corto = 0.8 × 6 = 4.8 yardas, largo = 0.25 × 30 = 7.5 yardas, pero en el 15 % de los pases largos se pierde el balón. Compara la ganancia esperada con el coste de una intercepción.
`);
LABELS('es', `
plays (number)¦jugadas (número)
distance (m)¦distancia (m)
chance to score (%)¦probabilidad de anotar (%)
expected points¦puntos esperados
average gain (yd)¦ganancia media (yd)
The drop is multiplied in at every set¦La bajada se multiplica en cada serie
The field gets longer for the attacking team¦El campo se hace más largo para el equipo atacante
A touchdown is worth fewer points against them¦Un touchdown vale menos puntos contra ellos
Each set of downs loses 5 yards of ground¦Cada serie de downs pierde 5 yardas de terreno
Always throw long: it gains the most¦Lanzar siempre largo: es lo que más gana
Always pass short: it is the safest play¦Pasar siempre corto: es la jugada más segura
Compare expected values and risks¦Comparar valores esperados y riesgos
Pick whichever play the crowd cheers for¦Elegir la jugada que más aplauda el público
`);
