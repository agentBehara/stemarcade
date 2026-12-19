/* Real-world game spcrbowl (H199, cricket fast bowling and reaction time): play-screen text in Spanish. */
PLAY('es', `
@spcrbowl
h¦Pasa primero los km/h a m/s (÷ 3.6). Para una bola que bota, halla el tiempo de cada tramo con su propia distancia y velocidad, y después súmalos.
1¦Marcador de velocidad¦El marcador de velocidad muestra una entrega a <b>144 km/h</b>. Convierte la velocidad a metros por segundo (1 m/s = 3.6 km/h).¦144 ÷ 3.6 = 40 m/s. En un segundo la bola recorrería 40 m, más del doble de la longitud del pitch.
2¦De la mano al bate¦El lanzador suelta la bola a <b>18 m</b> del bateador. Si la bola mantuviera <b>40 m/s</b> constantes, ¿cuánto tardaría en llegar al bate? Usa tiempo = distancia ÷ velocidad.¦t = d ÷ v = 18 ÷ 40 = 0.45 s: menos de medio segundo.
3¦Hasta el bote¦La bola bota a <b>12 m</b> del punto de suelta, todavía a <b>40 m/s</b>. ¿Cuánto tarda en llegar al bote?¦t = 12 ÷ 40 = 0.3 s desde la mano hasta el bote.
4¦Después del bote¦El bote frena la bola hasta <b>34 m/s</b>, y aún le quedan <b>6 m</b> hasta el bate. ¿Cuánto dura ese último tramo?¦t = 6 ÷ 34 ≈ 0.176 s, unos 0.18 s desde el bote hasta el bate.
5¦La entrega completa¦Así que la bola tarda <b>0.3 s</b> hasta el bote y <b>0.18 s</b> después. ¿Cuál es el tiempo total desde la mano del lanzador hasta el bate?¦0.3 + 0.18 = 0.48 s. Frenar en el bote lo hace un poco más largo que los 0.45 s a 40 m/s constantes.
6¦Mira la mano¦Un bateador necesita unos <b>0.2 s</b> para reaccionar a lo que ve, y la bola tarda solo <b>0.18 s</b> desde el bote hasta el bate. ¿Por qué los buenos bateadores juzgan la bola desde la mano del lanzador y no solo desde el bote?¦0.18 s es menos que una reacción de 0.2 s, así que quien espera al bote llega tarde. Leer la longitud y la línea desde la mano le da los 0.48 s completos.
7¦Un lanzador de efecto¦Un lanzador de efecto lanza a <b>80 km/h</b> sobre los mismos <b>18 m</b>. Sin tener en cuenta que frene, ¿cuánto tarda la bola en llegar al bate?¦80 ÷ 3.6 ≈ 22.2 m/s, y t = 18 ÷ 22.2 ≈ 0.81 s: casi el doble que la bola rápida, así que el bateador tiene tiempo de mover los pies.
8¦Equipo de protección¦¿Por qué los bateadores llevan casco, protecciones en las piernas y guantes contra los lanzamientos rápidos?¦Con menos de medio segundo de la mano al bate, y menos que un tiempo de reacción después del bote, ni los bateadores expertos pueden apartarse siempre. El equipo los protege cuando la bola golpea el cuerpo o la cabeza.
`);
LABELS('es', `
slow motion¦cámara lenta
your time¦tu tiempo
bowling speed (m/s)¦velocidad del lanzamiento (m/s)
time to the bat (s)¦tiempo hasta el bate (s)
time to the bounce (s)¦tiempo hasta el bote (s)
time after the bounce (s)¦tiempo después del bote (s)
total time (s)¦tiempo total (s)
spinner's time (s)¦tiempo del lanzador de efecto (s)
The time after the bounce is shorter than a reaction¦El tiempo tras el bote es menor que una reacción
The ball speeds up after the bounce, so it is easier to hit¦La bola acelera tras el bote, así que es más fácil de golpear
The ball cannot be seen at all once it has bounced¦La bola no se ve en absoluto una vez que ha botado
Watching the hand makes the ball travel more slowly to the bat¦Mirar la mano hace que la bola viaje más despacio hasta el bate
The rules say every batter must look the same as the others¦Las reglas dicen que todos los bateadores deben verse iguales
Heavy gear makes the ball bounce lower off the pitch¦El equipo pesado hace que la bola bote más bajo en el pitch
The ball can arrive too fast to dodge every time¦La bola puede llegar demasiado rápido para esquivarla siempre
Wearing gear helps batters react much faster to the ball¦Llevar equipo ayuda a reaccionar mucho más rápido a la bola
`);
