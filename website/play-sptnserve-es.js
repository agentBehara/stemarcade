/* Real-world game sptnserve (H192, tennis serve as a projectile): play-screen text in Spanish. */
PLAY('es', `
@sptnserve
h¦Trata por separado el movimiento horizontal y la caída. Halla el tiempo con la distancia y la velocidad, y luego la caída con ½gt². Ignora el rozamiento del aire y el efecto salvo que una ronda diga otra cosa.
1¦Tiempo hasta la red¦Un saque sale de la raqueta a <b>50 m/s</b> (180 km/h, unas 112 mph), casi horizontal. La red está a <b>11.89 m</b> (39 ft). ¿Cuánto tarda la pelota en llegar a la red?¦t = d ÷ v = 11.89 ÷ 50 ≈ 0.24 s: más o menos un cuarto de segundo.
2¦Caída hasta la red¦Con más precisión, la pelota llega a la red a los <b>0.238 s</b>. Con g = 10 m/s², ¿cuánto la baja la gravedad en ese tiempo? Usa caída = ½gt² = <b>5t²</b>.¦Caída = 5 × 0.238² = 5 × 0.0566 ≈ 0.28 m.
3¦Altura sobre la red¦La pelota se golpea a <b>2.8 m</b> sobre la pista y cae <b>0.28 m</b> hasta la red. ¿A qué altura pasa por encima de la red?¦2.8 − 0.28 = 2.52 m: muy por encima de la red de 0.914 m.
4¦¿Dónde bota?¦Golpeada horizontal desde <b>2.8 m</b>, la pelota necesita t = √(2 × 2.8 ÷ 10) ≈ <b>0.748 s</b> para caer a la pista. A <b>50 m/s</b>, ¿a qué distancia del sacador bota (sin rozamiento del aire)?¦d = v × t = 50 × 0.748 ≈ 37.4 m: más allá de la línea de fondo contraria, a 23.77 m, y muy lejos de la línea de saque, a 18.29 m.
5¦¿Saque plano?¦Un saque horizontal a <b>50 m/s</b> desde <b>2.8 m</b> botaría a unos 37 m, pero la línea de saque está a solo <b>18.29 m</b>. ¿Qué le dice esto al sacador?¦A 50 m/s la gravedad no tiene tiempo de bajar 2.8 m una pelota horizontal antes de los 18.29 m. Los sacadores apuntan un poco hacia abajo, y el efecto liftado baja la pelota más deprisa.
6¦Ángulo de tiro¦Imagina un saque tan rápido que su trayectoria es casi recta, desde <b>2.8 m</b> de altura hasta la línea de saque a <b>18.29 m</b>. ¿Con qué ángulo bajo la horizontal debe salir de la raqueta?¦tan θ = 2.8 ÷ 18.29 ≈ 0.153, así que θ ≈ 8.7°: solo un pequeño ángulo hacia abajo.
7¦Por muy poco¦En esa trayectoria recta, ¿a qué altura va la pelota al pasar la red, a <b>11.89 m</b> de los <b>18.29 m</b>? Usa altura = 2.8 × (1 − 11.89 ÷ 18.29).¦2.8 × (1 − 11.89 ÷ 18.29) = 2.8 × 0.35 ≈ 0.98 m: solo unos 7 cm por encima de la red de 0.914 m.
8¦Sacadores altos¦La sacadora A golpea desde <b>3.0 m</b> de altura y la B desde <b>2.5 m</b>. ¿Por qué tienen ventaja los sacadores altos?¦Desde más arriba, la recta hasta la línea de saque pasa más alta sobre la red, así que un abanico más amplio de ángulos supera la red de 0.914 m y bota dentro del cuadro.
`);
LABELS('es', `
slow motion¦cámara lenta
your time¦tu tiempo
drop by the net¦caída hasta la red
height at the net¦altura en la red
time to the net (s)¦tiempo hasta la red (s)
drop by the net (m)¦caída hasta la red (m)
height at the net (m)¦altura en la red (m)
landing distance (m)¦distancia del bote (m)
angle below level (°)¦ángulo bajo la horizontal (°)
height on the line (m)¦altura en la recta (m)
Too long: aim a little down, add topspin¦Larga: apunta algo abajo y da liftado
It clips the net, so the server should aim upward¦Toca la red, así que el sacador debería apuntar más hacia arriba
It lands in the box, so a level hit is just right¦Cae dentro del cuadro, así que un golpe horizontal es lo correcto
It lands short, so it should be hit with less speed¦Se queda corta, así que habría que golpearla con menos velocidad
The ball weighs less when it is hit from high up¦La pelota pesa menos cuando se golpea desde muy arriba
Gravity is weaker three metres above the court¦La gravedad es más débil a tres metros sobre la pista
More angles both clear the net and land in¦Más ángulos pasan la red y entran
The net is lower for players who are taller¦La red es más baja para los jugadores que son más altos
`);
