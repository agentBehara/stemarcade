/* Real-world game mspath (H165, warehouse robots): play-screen text in Spanish. */
PLAY('es', `
@mspath
h¦Cuenta por separado las casillas hacia el lado y las casillas hacia arriba, y luego súmalas. Para el tiempo, divide la distancia entre la velocidad. Para las horas de batería, divide los vatios-hora entre los vatios.
1¦Directo a la estantería¦Un robot de almacén está en la casilla <b>(1, 1)</b>. Su estantería está en la casilla <b>(6, 4)</b>. El robot se mueve una casilla cada vez, solo <b>arriba, abajo, izquierda o derecha</b>, y nada le estorba. Ajusta el menor número de pasos que necesita.¦Debe avanzar 6 − 1 = 5 casillas hacia el lado y 4 − 1 = 3 casillas hacia arriba. Cada paso hace solo una de estas cosas, así que la ruta más corta es 5 + 3 = 8 pasos.
2¦Buscar anillo a anillo¦Un ordenador planifica la ruta del robot con <b>búsqueda en anchura</b>. Esta búsqueda siempre encuentra una ruta <b>más corta</b>, incluso cuando hay estanterías en medio. ¿Cómo busca?¦Marca cada casilla a 1 paso de la salida, luego cada casilla a 2 pasos, y así sucesivamente. Cuando llega por primera vez a la estantería, ya ha revisado todas las distancias más cortas, así que esa ruta es una de las más cortas. Ir en línea recta puede atascarse detrás de una pared, y los movimientos al azar o seguir la pared pueden dar rutas largas.
3¦Una pared de estanterías¦El suelo tiene columnas <b>1 a 8</b> y filas <b>1 a 6</b>. Ahora unas estanterías bloquean las casillas <b>(4, 1)</b> a <b>(4, 5)</b>. El robot sigue saliendo de <b>(1, 1)</b> y va a <b>(6, 4)</b>, moviéndose arriba, abajo, izquierda o derecha. Ajusta la longitud de la ruta más corta.¦Las estanterías bloquean la columna 4 en todas partes menos en la fila 6. El robot sube 5 casillas hasta la fila 6, avanza 5 casillas hasta la columna 6 y baja 2 casillas hasta la fila 4: 5 + 5 + 2 = 12 pasos. Una búsqueda en anchura por el suelo no encuentra ninguna ruta más corta.
4¦Tiempo del viaje¦Cada casilla mide <b>1 m</b> de ancho, así que la ruta de 12 pasos mide <b>12 m</b>. El robot avanza a <b>2 m/s</b> y luego tarda <b>3 s</b> en levantar la estantería. Ajusta el tiempo total en segundos.¦Tiempo de viaje = distancia ÷ velocidad = 12 ÷ 2 = 6 s. Luego suma el levantamiento: 6 + 3 = 9 s.
5¦Duración de la batería¦La batería del robot guarda <b>500 Wh</b> (vatios-hora) de energía. Mientras trabaja, el robot usa <b>50 W</b> de potencia. ¿Cuántas horas puede trabajar antes de tener que cargarse?¦Horas = energía ÷ potencia = 500 Wh ÷ 50 W = 10 horas. Un robot que usara 100 W solo duraría 5 horas.
6¦¿Quién pasa primero?¦Dos robots planean entrar en la <b>misma casilla</b> en el mismo momento. ¿Qué les hace hacer una buena regla de tráfico del almacén?¦El ordenador de control deja que solo un robot reserve una casilla cada vez. El otro robot espera un momento y luego pasa, como los coches en un semáforo. Acelerar o girar a la vez podría causar un choque, y llamar a un trabajador cada vez pararía el almacén.
7¦Producción de la flota¦Un almacén usa <b>30</b> robots. Cada robot lleva <b>20</b> cajas (cajas de productos) a la zona de empaquetado cada hora. ¿Cuántas cajas por hora lleva toda la flota?¦Producción de la flota = robots × ritmo = 30 × 20 = 600 cajas por hora.
8¦Temporada alta¦En temporada alta llegan <b>900</b> pedidos cada hora. Un robot puede atender <b>20</b> pedidos por hora. ¿Cuántos robots hacen falta?¦Robots = pedidos ÷ ritmo por robot = 900 ÷ 20 = 45 robots. Comprobación: 45 × 20 = 900 pedidos por hora.
`);
LABELS('es', `
route length (steps)¦longitud de la ruta (pasos)
trip time (s)¦tiempo del viaje (s)
run time (h)¦tiempo de trabajo (h)
totes per hour¦cajas por hora
robots needed¦robots necesarios
It always heads straight toward the shelf¦Siempre va en línea recta hacia la estantería
It tries random moves and keeps the best¦Prueba movimientos al azar y se queda con el mejor
Ring by ring: 1 step away, then 2, then 3…¦Anillo a anillo: a 1 paso, luego 2, luego 3…
It keeps one side on a wall and follows it¦Mantiene un lado pegado a una pared y la sigue
Both speed up to get there first¦Los dos aceleran para llegar primero
One reserves the square; the other waits¦Uno reserva la casilla; el otro espera
Both stop until a worker comes¦Los dos se paran hasta que llega un trabajador
Both turn away at the same moment¦Los dos giran a la vez para apartarse
robot¦robot
shelf¦estantería
shelf rack¦estantería fija
charging dock¦base de carga
packing station¦zona de empaquetado
new orders¦pedidos nuevos
`);
