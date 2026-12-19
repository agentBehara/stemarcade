/* Real-world game spbbpitch (H172, baseball pitch timing): play-screen text in Spanish. */
PLAY('es', `
@spbbpitch
h¦Tiempo = distancia ÷ velocidad, y distancia = velocidad × tiempo. Pasa los km/h a m/s (÷ 3.6) antes de usar metros y segundos juntos.
1¦Lectura del radar¦El marcador del radar muestra una recta a <b>144 km/h</b>. Las fórmulas de física necesitan metros por segundo. Convierte la velocidad a m/s (1 m/s = 3.6 km/h).¦144 ÷ 3.6 = 40 m/s. Cada segundo la pelota recorrería 40 m, más del doble de la distancia al plato.
2¦Del montículo al plato¦La pelota sale de la mano del lanzador a <b>18 m</b> (unos 60 ft) del plato a <b>40 m/s</b>. ¿Cuánto tarda en llegar al plato? Usa tiempo = distancia ÷ velocidad.¦t = d ÷ v = 18 ÷ 40 = 0.45 s: menos de medio segundo de la mano al plato.
3¦Millas por hora¦La pistola de radar de un ojeador marca <b>90 mph</b>. Usando <b>1 milla ≈ 1.6 km</b>, ¿cuál es esa velocidad en km/h?¦90 × 1.6 = 144 km/h, la misma recta que en el marcador del radar (40 m/s).
4¦Ventana de decisión¦El lanzamiento tarda <b>0.45 s</b> en llegar y un swing completo dura <b>0.15 s</b>. ¿Antes de qué tiempo tras el lanzamiento debe decidir el bateador hacer el swing, para que el bate encuentre la pelota en el plato?¦0.45 − 0.15 = 0.30 s. El bateador tiene menos de un tercio de segundo para juzgar la velocidad y la altura antes de empezar el swing.
5¦El cambio de velocidad¦Un <b>cambio de velocidad</b> parece una recta al salir de la mano, pero se lanza más despacio. ¿Por qué engaña tan a menudo a los bateadores?¦El movimiento del brazo parece el mismo, así que el bateador empieza el swing con el ritmo de una recta. La pelota más lenta llega más tarde de lo esperado y el bate ya ha pasado.
6¦Tiempo del cambio¦Un cambio de velocidad recorre los mismos <b>18 m</b> a <b>30 m/s</b>. ¿Cuánto tarda en llegar al plato?¦t = 18 ÷ 30 = 0.6 s. Son 0.15 s más que una recta de 40 m/s: el tiempo de un swing entero.
7¦Distancia de reacción¦Un bateador necesita <b>0.25 s</b> solo para ver el lanzamiento y reaccionar. ¿Qué distancia recorre en ese tiempo un lanzamiento a <b>40 m/s</b>?¦d = v × t = 40 × 0.25 = 10 m. Más de la mitad de los 18 m ya ha pasado antes de que el bateador reaccione.
8¦¿Cuál llega antes?¦El lanzador A lanza a <b>40 m/s</b> desde <b>18 m</b>. El lanzador B, con una zancada más larga, suelta la pelota a <b>17 m</b> pero lanza a <b>36 m/s</b>. ¿Qué lanzamiento llega antes al plato?¦A: 18 ÷ 40 = 0.45 s. B: 17 ÷ 36 ≈ 0.47 s. La velocidad extra pesa más que el metro de menos (1 m), así que el lanzamiento A llega unos 0.02 s antes.
`);
LABELS('es', `
slow motion¦cámara lenta
your time¦tu tiempo
decide by¦decidir antes de
ball in flight¦pelota en vuelo
swing¦swing
reaction time¦tiempo de reacción
pitch speed (m/s)¦velocidad del lanzamiento (m/s)
flight time (s)¦tiempo de vuelo (s)
pitch speed (km/h)¦velocidad del lanzamiento (km/h)
decision time (s)¦tiempo para decidir (s)
change-up time (s)¦tiempo del cambio (s)
distance travelled (m)¦distancia recorrida (m)
It curves sharply away from the swinging bat¦Se curva mucho lejos del bate en movimiento
The swing comes before the ball¦El swing llega antes que la pelota
Slower balls are much harder for batters to see¦A los bateadores les cuesta más ver las pelotas lentas
It speeds up again just before the plate¦Vuelve a acelerar justo antes de llegar al plato
Pitch A, the faster one¦El lanzamiento A, el más rápido
Pitch B, the closer one¦El lanzamiento B, el más cercano
They arrive at the same moment¦Llegan al mismo tiempo
You need the mass of the ball¦Hace falta la masa de la pelota
`);
