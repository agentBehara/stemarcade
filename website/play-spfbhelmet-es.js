/* Real-world game spfbhelmet (H185, helmet impact): play-screen text in Spanish. */
PLAY('es', `
@spfbhelmet
h¦La cantidad de movimiento es masa × rapidez. Cuando los jugadores se mueven juntos, divide la cantidad de movimiento total entre la masa total. Fuerza = cambio de cantidad de movimiento ÷ tiempo; una parada más larga da una fuerza menor.
1¦Cantidad de movimiento de un corredor¦En un ejercicio de práctica, un jugador de <b>90 kg</b> corre a <b>6 m/s</b>. ¿Cuál es su cantidad de movimiento?¦p = mv = 90 × 6 = 540 kg·m/s.
2¦Contra el trineo¦El jugador de <b>90 kg</b> a <b>6 m/s</b> empuja un trineo de bloqueo acolchado de <b>100 kg</b> en reposo. Justo después del golpe se mueven juntos. ¿A qué rapidez se mueven, con un decimal (sin rozamiento)?¦La cantidad de movimiento se conserva: antes 90 × 6 = 540 kg·m/s. Después, (90 + 100) × v = 540, así que v = 540 ÷ 190 ≈ 2.84, unos 2.8 m/s.
3¦Una parada dura¦En un laboratorio de pruebas de cascos, una cabeza de ensayo de <b>5 kg</b> que va a <b>6 m/s</b> choca sin casco contra un yunque de acero y se detiene en <b>0.01 s</b>. ¿Cuál es la fuerza media sobre ella?¦Δp = 5 × 6 = 30 kg·m/s. F = Δp ÷ Δt = 30 ÷ 0.01 = 3000 N.
4¦La espuma la suaviza¦Ahora la cabeza de ensayo lleva casco. El forro de espuma se aplasta y hace que la misma parada dure <b>0.03 s</b>. ¿Cuál es ahora la fuerza media (<b>5 kg</b>, <b>6 m/s</b>)?¦F = Δp ÷ Δt = 30 ÷ 0.03 = 1000 N: el triple de tiempo de parada da un tercio de la fuerza.
5¦¿Por qué espuma aplastable?¦Los forros de los cascos son de espuma que se <b>aplasta</b> en el impacto. ¿Por qué protege eso la cabeza?¦El cambio de cantidad de movimiento es el mismo en ambos casos, pero F = Δp ÷ Δt: la espuma que se aplasta alarga Δt, así que la fuerza sobre la cabeza es menor.
6¦Deceleración en g¦Con el casco, la cabeza de ensayo pasa de <b>6 m/s</b> al reposo en <b>0.03 s</b>. ¿Cuál es su deceleración media en g (1 g = 10 m/s²)?¦a = Δv ÷ Δt = 6 ÷ 0.03 = 200 m/s², y 200 ÷ 10 = 20 g. Sin casco (0.01 s) sería 600 m/s², 60 g.
7¦Cabeza arriba¦Las reglas de seguridad prohíben placar <b>atacando con la cabeza</b>; se enseña a mantener la cabeza arriba y golpear con el hombro. ¿Cuál es la razón principal?¦Con la cabeza baja, el cuello soporta toda la parada en línea recta y la cabeza puede frenarse muy de golpe. Mantener la cabeza arriba y usar el hombro protege el cerebro y el cuello; ningún casco hace seguro un golpe con la cabeza por delante.
8¦Energía que absorber¦El jugador de <b>90 kg</b> corre a <b>6 m/s</b>. ¿Cuánta energía cinética lleva (energía que el placaje y el acolchado deben absorber)?¦KE = ½mv² = ½ × 90 × 6² = 45 × 36 = 1620 J.
`);
LABELS('es', `
momentum (kg·m/s)¦cantidad de movimiento (kg·m/s)
speed after (m/s)¦rapidez después (m/s)
force (N)¦fuerza (N)
deceleration (g)¦deceleración (g)
energy to absorb (J)¦energía que absorber (J)
Foam makes the head lighter¦La espuma hace la cabeza más ligera
A longer stop means a smaller force¦Una parada más larga da una fuerza menor
Foam bounces the head back faster¦La espuma hace rebotar la cabeza más rápido
Foam removes the momentum¦La espuma elimina la cantidad de movimiento
Helmets make head-first hits fully safe¦El casco hace del todo seguro golpear con la cabeza
To protect the brain and the neck¦Para proteger el cerebro y el cuello
Head-first tackles are slower¦Los placajes con la cabeza son más lentos
It only helps the referee see¦Solo ayuda a que el árbitro vea
`);
