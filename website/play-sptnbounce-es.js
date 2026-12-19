/* Real-world game sptnbounce (H195, tennis bounce and court surface): play-screen text in Spanish. */
PLAY('es', `
@sptnbounce
h¦Eleva e al cuadrado para pasar de velocidades a alturas o energías; saca la raíz cuadrada para volver. Un porcentaje que se conserva es un multiplicador: 70 % significa × 0.70.
1¦Prueba de caída¦En una prueba estándar se deja caer una pelota de tenis desde <b>2.54 m</b> (100 in) sobre hormigón y rebota hasta <b>1.40 m</b> (55 in). Halla el coeficiente de restitución <b>e = √(h₂ ÷ h₁)</b>.¦1.40 ÷ 2.54 ≈ 0.551, y √0.551 ≈ 0.74.
2¦¿A qué altura?¦Una pelota con <b>e = 0.8</b> se deja caer desde <b>2 m</b>. Usando <b>h₂ = e² × h₁</b>, ¿a qué altura rebota?¦h₂ = 0.8² × 2 = 0.64 × 2 = 1.28 m.
3¦Velocidad después¦Una pelota golpea la pista a <b>8 m/s</b> hacia abajo en vertical. Con <b>e = 0.75</b>, ¿a qué velocidad sale de la pista hacia arriba?¦v = e × 8 = 0.75 × 8 = 6 m/s: la velocidad después del bote es e veces la de antes.
4¦Tierra batida¦Una pelota baja llega a una pista de <b>tierra batida</b> a <b>30 m/s</b> (108 km/h) a lo largo de la pista. La tierra áspera le deja solo el <b>70 %</b> de esa velocidad. ¿A qué velocidad avanza a lo largo de la pista después del bote?¦30 × 0.70 = 21 m/s (unos 76 km/h).
5¦Hierba¦En <b>hierba</b> la misma pelota a <b>30 m/s</b> conserva el <b>85 %</b> de su velocidad a lo largo de la pista. ¿A qué velocidad va después del bote?¦30 × 0.85 = 25.5 m/s: 4.5 m/s más rápida que en tierra batida, así que el rival tiene menos tiempo.
6¦Pista lenta¦Los jugadores dicen que la tierra batida es una pista <b>lenta</b>. ¿Qué la hace lenta?¦La tierra áspera quita más velocidad a lo largo de la pista (se conserva el 70 % en lugar del 85 % de la hierba) y lanza la pelota hacia arriba con más inclinación, así que llega más tarde y más alta y el rival tiene más tiempo.
7¦Energía conservada¦Con <b>e = 0.75</b> la velocidad hacia arriba tras un bote es 0.75 de la de antes, y la energía cinética depende de <b>v²</b>. ¿Qué porcentaje de la energía cinética vertical se conserva?¦0.75² = 0.5625 ≈ 56 %: el otro 44 % se convierte en calor y sonido al aplastarse la pelota.
8¦Pelotas nuevas¦En los partidos largos las pelotas se cambian por otras nuevas cada pocos juegos. ¿Por qué?¦Cada golpe aplasta la pelota; con el tiempo se escapa gas y el fieltro se gasta, así que baja la presión interior, e se hace más pequeño y la pelota bota menos y juega distinto.
`);
LABELS('es', `
bounce height¦altura del bote
clay¦tierra batida
grass¦hierba
hard court¦pista dura
before¦antes
after¦después
coefficient of restitution e¦coeficiente de restitución e
bounce height (m)¦altura del bote (m)
speed after the bounce (m/s)¦velocidad tras el bote (m/s)
speed after clay (m/s)¦velocidad tras la tierra batida (m/s)
speed after grass (m/s)¦velocidad tras la hierba (m/s)
energy kept (%)¦energía conservada (%)
The clay court is longer than grass or hard courts¦La pista de tierra es más larga que las de hierba o dura
More friction slows it; it bounces higher¦Más rozamiento la frena; bota más alto
The ball gets heavier from all the clay dust on it¦La pelota pesa más por todo el polvo de tierra que lleva encima
The air just above a clay court is much thicker¦El aire justo encima de una pista de tierra es mucho más denso
New balls are smaller, so they travel much faster¦Las pelotas nuevas son más pequeñas, así que van mucho más rápido
Old balls lose pressure and bounce less¦Las viejas pierden presión y botan menos
Players simply prefer a brighter, newer colour¦Los jugadores simplemente prefieren un color más vivo y nuevo
Old balls grow heavier with every single hit¦Las pelotas viejas pesan más con cada golpe que reciben
`);
