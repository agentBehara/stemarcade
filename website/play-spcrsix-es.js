/* Real-world game spcrsix (H200, cricket projectile: six or caught): play-screen text in Spanish. */
PLAY('es', `
@spcrsix
h¦Separa la velocidad en v cos θ (horizontal, constante) y v sin θ (hacia arriba, frenada por g). Usa la parte horizontal para hallar el tiempo y después la parte vertical para hallar la altura.
1¦¿Pasa la cuerda?¦Un bateador golpea la bola a <b>30 m/s</b> con <b>30°</b> sobre el suelo. Sin aire, ¿qué distancia recorre antes de volver a la altura desde la que se golpeó? Usa R = v² sin 2θ ÷ g con g = <b>10 m/s²</b>.¦R = 30² × sin 60° ÷ 10 = 900 × 0.866 ÷ 10 ≈ 77.9 m, más allá de la cuerda de 70 m si nada la detiene.
2¦Tiempo hasta la cuerda¦El mismo golpe: <b>30 m/s</b> a <b>30°</b>. La cuerda está a <b>70 m</b>. La velocidad horizontal es v cos 30° y no cambia. ¿Cuánto tarda la bola en llegar a la cuerda?¦vx = 30 × cos 30° ≈ 25.98 m/s. t = 70 ÷ 25.98 ≈ 2.69 s.
3¦Altura en la cuerda¦En la cuerda, <b>2.69 s</b> después del golpe, ¿a qué altura sobre el bate está la bola? Usa h = v sin θ · t − 5t² (con v sin 30° = <b>15 m/s</b>).¦h = 15 × 2.69 − 5 × 2.69² ≈ 40.4 − 36.3 ≈ 4.1 m sobre el bate.
4¦¿Seis o atrapada?¦En la cuerda la bola está <b>4.1 m</b> sobre el bate, y el bate está a unos <b>1 m</b> sobre el césped. La fildeadora de la cuerda alcanza <b>3 m</b> sobre el césped. ¿Qué ocurre?¦La bola está a unos 4.1 + 1 = 5.1 m sobre el césped en la cuerda, muy por encima de su alcance de 3 m, y sigue volando, así que cae más allá de la cuerda: seis.
5¦Un golpe más bajo¦Ahora el bateador golpea a los mismos <b>30 m/s</b> pero a <b>25°</b>. Sin aire, ¿cuál es el alcance? (sin 50° ≈ 0.766)¦R = 900 × sin 50° ÷ 10 = 900 × 0.766 ÷ 10 ≈ 68.9 m.
6¦¿Se puede atrapar?¦El golpe a <b>25°</b> baja tras unos <b>68.9 m</b>, y la cuerda está a <b>70 m</b>. ¿Qué significa eso para la fildeadora de la cuerda?¦68.9 m es aproximadamente un metro antes de la cuerda de 70 m, así que la bola baja dentro del campo, donde una fildeadora junto a la cuerda puede atraparla.
7¦Punto más alto¦Volvemos al golpe a <b>30°</b> y <b>30 m/s</b>. La velocidad hacia arriba es v sin 30° = 15 m/s. ¿A qué altura sobre el bate está su punto más alto? Usa H = (v sin θ)² ÷ 2g.¦H = 15² ÷ (2 × 10) = 225 ÷ 20 = 11.25 m sobre el bate.
8¦Los golpes reales se quedan cortos¦Los golpes medidos llegan menos lejos de lo que dicen estos números. ¿Cuál es la razón principal, y qué significa para los bateadores?¦El arrastre del aire quita velocidad durante todo el vuelo, así que la trayectoria real es más baja y corta que la parábola sin aire. Los bateadores necesitan más velocidad de bate (y buen momento) para pasar la cuerda.
`);
LABELS('es', `
your time¦tu tiempo
range (m)¦alcance (m)
time to the rope (s)¦tiempo hasta la cuerda (s)
height above the bat (m)¦altura sobre el bate (m)
range at 25° (m)¦alcance a 25° (m)
highest point (m)¦punto más alto (m)
She catches it at full stretch above her head¦La atrapa estirándose al máximo por encima de la cabeza
It sails over her hands: six¦Pasa por encima de sus manos: seis
It lands short of the rope¦Cae antes de la cuerda
It drops onto the rope on the way down: four runs¦Cae sobre la cuerda al bajar: cuatro carreras
It still clears the rope, so it is a six anyway¦Aun así pasa la cuerda, así que es seis de todos modos
It lands inside the rope, so she can catch it¦Cae dentro de la cuerda, así que puede atraparla
It bounces once and rolls over the rope for four runs¦Bota una vez y rueda por encima de la cuerda: cuatro carreras
It keeps rising and never comes back down¦Sigue subiendo y nunca vuelve a bajar
Gravity gets stronger the farther the ball is from the bat¦La gravedad aumenta cuanto más lejos está la bola del bate
Air drag slows it, so batters need more speed¦El aire la frena, así que hace falta más velocidad
The spinning ball gets heavier, so it drops sooner¦La bola que gira pesa más, así que cae antes
The boundary rope pulls the ball down towards it¦La cuerda del límite atrae la bola hacia ella
`);
