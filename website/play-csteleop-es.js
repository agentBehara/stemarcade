/* Real-world game csteleop (H166, Career Case File: Remote Surgery Link): play-screen text in Spanish. */
PLAY('es', `
@csteleop
h¦Primero cambia las unidades: divide kilómetros entre kilómetros por segundo para obtener segundos y multiplica por 1000 para pasar a milisegundos. Una orden y su imagen hacen dos viajes. Resta del total las partes conocidas del retardo para hallar el resto. Distancia de atraso = velocidad × tiempo.
1¦Caso: el enlace de fibra¦<b>Expediente:</b> eres <b>ingeniero o ingeniera</b> en un equipo de cirugía robótica a larga distancia. En <b>2001</b> cirujanos en <b>Nueva York</b> operaron a una paciente en <b>Estrasburgo</b>, Francia, mediante un robot conectado por cable de fibra óptica. Toma el recorrido del cable como unos <b>6200 km</b> y la velocidad de la luz en la fibra de vidrio como unos <b>200 000 km/s</b>. ¿Cuánto tarda una señal en ir en un sentido, en milisegundos?¦retardo = 6200 km ÷ 200 000 km/s = 0.031 s = 31 ms. La luz es más lenta en el vidrio que en el vacío, pero aun así una señal cruza el océano en unas pocas centésimas de segundo.
2¦Ida y vuelta¦Los <b>movimientos de la mano</b> del cirujano viajan hasta el robot, y el <b>vídeo</b> del instrumento vuelve a la consola. Cada viaje tarda <b>31 ms</b>. ¿Cuánto dura la ida y vuelta solo por el viaje?¦ida y vuelta = 2 × 31 ms = 62 ms. El cirujano solo ve el resultado de un movimiento cuando la orden ha llegado al robot y la imagen ha vuelto.
3¦El presupuesto de retardo¦El equipo midió un retardo total de unos <b>155 ms</b> desde un movimiento de la mano hasta verlo en la pantalla. De eso, <b>62 ms</b> son el viaje por la fibra. ¿Cuánto tiempo tardan juntos las <b>cámaras</b>, la <b>codificación de vídeo</b> y el <b>robot</b>?¦155 ms − 62 ms = 93 ms. Más de la mitad del retardo venía de los equipos, no de la distancia, así que los ingenieros trabajan en una codificación de vídeo más rápida además de en la red.
4¦¿Por qué es arriesgado el retardo?¦Antes de la operación de 2001 el equipo probó con cuánto <b>retardo</b> puede trabajar un cirujano. ¿Por qué es arriesgado un retardo largo entre la mano y la pantalla?¦El cirujano reacciona a una imagen que ya está desfasada, así que la mano puede seguir moviéndose más allá del punto donde quería parar y corregir demasiado tarde. En pruebas, los cirujanos vieron que se podía trabajar con retardos de unos 200 ms o menos, y los 155 ms medidos estaban dentro de ese límite.
5¦¿Cuánto se atrasa?¦El cirujano mueve un instrumento de forma constante a <b>2 cm/s</b>, y la imagen de la pantalla llega <b>0.15 s</b> tarde. ¿A qué distancia por detrás de la punta real va la punta que se ve en la pantalla, en milímetros?¦distancia = 2 cm/s × 0.15 s = 0.3 cm = 3 mm. Moverse despacio y de forma constante mantiene pequeña esta diferencia; es una razón por la que los cirujanos a distancia hacen movimientos tranquilos y deliberados.
6¦¿Por satélite?¦Otra ruta usaría un <b>satélite geoestacionario</b> a unos <b>36 000 km</b> sobre la Tierra: <b>36 000 km</b> de subida y <b>36 000 km</b> de bajada. Las ondas de radio viajan a unos <b>300 000 km/s</b>. ¿Cuánto tardaría un solo sentido, en milisegundos?¦recorrido = 36 000 + 36 000 = 72 000 km; tiempo = 72 000 ÷ 300 000 = 0.24 s = 240 ms. Un solo sentido ya dura más que todo el retardo de la fibra, 155 ms, y por eso el equipo eligió un enlace de fibra.
7¦Sentir a través del robot¦Un <b>sensor de fuerza</b> en el instrumento mide un empuje de <b>0.5 N</b> sobre una almohadilla de práctica. La consola lo multiplica por una <b>ganancia de retroalimentación</b> de <b>4</b> para que el cirujano pueda sentirlo. ¿Con qué fuerza empuja el mando contra la mano?¦fuerza sentida = 0.5 N × 4 = 2 N. Las fuerzas pequeñas se pierden fácilmente a través de un robot, así que la ganancia las hace lo bastante grandes para sentirlas; demasiada ganancia haría que los mandos se sintieran rígidos.
8¦Lección: medidas de seguridad¦La lección que tu equipo saca del expediente: un enlace que cruza un océano puede fallar. ¿Qué conjunto de <b>medidas de seguridad</b> hace más segura la cirugía a distancia?¦Un equipo quirúrgico completo permanece en la sala de la paciente, listo para tomar el control; se mantiene preparada una segunda ruta de red; y si la señal se corta, el robot se queda quieto en una posición segura en lugar de moverse por sí solo. Los ingenieros prueban cada una de estas medidas antes de cualquier operación.
`);
LABELS('es', `
New York¦Nueva York
Strasbourg¦Estrasburgo
fibre-optic cable¦cable de fibra óptica
light in glass fibre¦luz en fibra de vidrio
hand movements¦movimientos de la mano
video¦vídeo
camera¦cámara
video coding¦codificación de vídeo
fibre travel¦viaje por la fibra
robot electronics¦electrónica del robot
measured lag¦retardo medido
surgeon's console¦consola del cirujano
patient's room¦sala del paciente
real tool tip¦punta real del instrumento
tip on screen¦punta en la pantalla
geostationary satellite¦satélite geoestacionario
radio waves¦ondas de radio
push on the hand¦empuje sobre la mano
robot side¦lado del robot
force feedback gain¦ganancia de retroalimentación de fuerza
one-way fibre delay (ms)¦retardo de ida por fibra (ms)
round-trip travel (ms)¦viaje de ida y vuelta (ms)
equipment delay (ms)¦retardo de los equipos (ms)
tip lag on screen (mm)¦atraso de la punta en pantalla (mm)
one-way satellite delay (ms)¦retardo de ida por satélite (ms)
force felt by the hand (N)¦fuerza que siente la mano (N)
The light in the fibre gets weaker over time¦La luz de la fibra se debilita con el tiempo
The picture is late, so hand moves overshoot¦La imagen llega tarde y la mano se pasa
The robot arm always moves faster than the hand¦El brazo robótico siempre va más rápido que la mano
The signal slowly drains the robot arm's battery¦La señal agota poco a poco la batería del brazo robótico
Only the remote surgeon, no team at the bedside¦Solo el cirujano remoto, sin equipo junto a la cama
Local team, backup link, robot stops safely¦Equipo local, enlace de reserva, parada segura
One link only, so the data cannot get mixed up¦Un solo enlace, para que los datos no se mezclen
Robot keeps moving on its own if the link drops¦El robot sigue moviéndose solo si se corta el enlace
`);
