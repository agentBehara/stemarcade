/* Real-world game hssignal (H136, traffic-signal timing): play-screen text in Spanish. */
PLAY('es', `
@hssignal
h¦Trabaja en metros y segundos: divide los km/h entre 3.6 para obtener m/s. La parte de reacción usa la velocidad completa (v × t_r); la parte de frenado es v² ÷ 2a como distancia y v ÷ 2a como tiempo. En el todo rojo el coche debe despejar todo el cruce y su propia longitud.
1¦Distancia de parada¦Un coche se acerca a un cruce de la ciudad a <b>15 m/s</b> (54 km/h). El conductor tarda <b>1 s</b> en reaccionar y luego frena a <b>3 m/s²</b>. Fija la distancia total que necesita el coche para detenerse, en metros.¦Distancia de reacción = v × t_r = 15 × 1 = 15 m. Distancia de frenado = v² ÷ 2a = 15² ÷ (2 × 3) = 225 ÷ 6 = 37.5 m. Total = 15 + 37.5 = 52.5 m.
2¦Tiempo de ámbar¦En el mismo acceso (<b>15 m/s</b>, tiempo de reacción <b>1 s</b>, frenado a <b>3 m/s²</b>) el ámbar debe durar al menos <b>t = t_r + v ÷ 2a</b>. Fija el tiempo de ámbar, en segundos.¦t = 1 + 15 ÷ (2 × 3) = 1 + 2.5 = 3.5 s. Un conductor que está justo dentro de los 52.5 m de distancia de parada cuando empieza el ámbar no puede detenerse con comodidad, pero a 15 m/s constantes recorre 52.5 m en 52.5 ÷ 15 = 3.5 s, así que llega a la línea de detención antes del rojo sin acelerar.
3¦Zona de dilema¦Si el ámbar es demasiado corto, el acceso a un semáforo tiene una <b>zona de dilema</b>, donde un conductor que ve el ámbar no tiene ninguna opción segura. ¿Qué tramo de la vía es?¦En la zona de dilema el conductor está más cerca que la distancia de parada, así que no puede detenerse con comodidad, pero demasiado lejos para llegar a la línea antes del rojo a velocidad constante. Un ámbar de al menos t_r + v ÷ 2a hace que esas dos distancias coincidan y la zona desaparece: todo conductor puede detenerse o seguir con seguridad sin acelerar.
4¦Todo rojo¦Tras el ámbar, todos los accesos muestran rojo un momento para que el cruce se despeje. El cruce mide <b>20 m</b> de ancho, un coche mide <b>5 m</b> y un coche que pasó la línea de detención al final del ámbar avanza a <b>12.5 m/s</b>. Fija el tiempo de todo rojo que necesita para salir por completo, en segundos.¦El coche debe recorrer el ancho del cruce más su propia longitud: 20 + 5 = 25 m. Tiempo = 25 ÷ 12.5 = 2 s. Usar solo los 20 m de ancho daría 1.6 s, con la parte trasera del coche aún dentro del cruce.
5¦Detector de lazo¦Justo antes de cada línea de detención hay un rectángulo de cable cortado en el asfalto y conectado al controlador del semáforo. ¿Cómo sabe este <b>detector de lazo</b> que hay un coche esperando?¦Una corriente alterna en el lazo crea un campo magnético. La carrocería metálica de un coche encima cambia la inductancia del lazo (y con ella su frecuencia), y el controlador detecta el cambio. No hace falta peso, calor ni cámara; por eso una bicicleta debe esperar justo encima de los cortes.
6¦Reparte el verde¦Un cruce tiene <b>84 s</b> de verde en cada ciclo para repartir entre la vía principal, con <b>600</b> vehículos por hora, y la vía secundaria, con <b>300</b> vehículos por hora. Repartiendo en proporción a los flujos, fija el tiempo de verde de la vía principal, en segundos.¦Flujo total = 600 + 300 = 900 vehículos por hora, así que la parte de la vía principal es 600 ÷ 900 = 2/3. Verde = 84 × 2/3 = 56 s, y quedan 84 − 56 = 28 s para la vía secundaria.
7¦Coches por verde¦La vía principal recibe <b>56 s</b> de verde. Cuando la cola ya avanza, cruza la línea de detención un coche cada <b>2 s</b>. Fija cuántos coches pasan en un verde.¦Coches = tiempo de verde ÷ intervalo = 56 ÷ 2 = 28. En la realidad el primer coche o los dos primeros pierden algo de tiempo al arrancar, así que pasan algunos menos.
8¦Onda verde¦Los semáforos A y B de una avenida están a <b>400 m</b> de distancia y el límite de velocidad es <b>40 km/h</b>. Fija el desfase, en segundos, entre que A se pone en verde y B se pone en verde, para que un coche que respeta el límite encuentre verde en ambos.¦40 km/h = 40 ÷ 3.6 ≈ 11.1 m/s. Desfase = distancia ÷ velocidad = 400 ÷ 11.1 ≈ 36 s (exactamente 400 × 3.6 ÷ 40 = 36 s). Quien respeta el límite encuentra verde tras verde; ir más rápido solo lo lleva a un rojo.
`);
LABELS('es', `
stop line¦línea de detención
loop detector¦detector de lazo
pedestrian crossing¦paso de peatones
main road¦vía principal
side road¦vía secundaria
total stopping distance (m)¦distancia total de parada (m)
amber time (s)¦tiempo de ámbar (s)
all-red time (s)¦tiempo de todo rojo (s)
main-road green (s)¦verde de la vía principal (s)
cars per green¦coches por verde
green-wave offset (s)¦desfase de la onda verde (s)
Where the loop detector is buried¦Donde está enterrado el detector de lazo
The waiting area behind the stop line¦La zona de espera tras la línea de detención
Too close to stop, too far to clear¦Muy cerca para parar, muy lejos para cruzar
The box where the two roads cross¦El recuadro donde se cruzan las dos vías
The car's weight presses a hidden switch¦El peso del coche pulsa un interruptor oculto
Its metal changes the loop's inductance¦Su metal cambia la inductancia del lazo
A camera reads the car's number plate¦Una cámara lee la matrícula del coche
The engine's heat warms up the wire loop¦El calor del motor calienta el lazo de cable
`);
