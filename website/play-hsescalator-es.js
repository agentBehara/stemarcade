/* Real-world game hsescalator (H128, the escalator): play-screen text in Spanish. */
PLAY('es', `
@hsescalator
h¦Halla primero la longitud del recorrido: sen 30° = 0.5, así que L = 2 × la altura. Para la potencia usa solo la parte vertical de la velocidad, v × sen 30°. Las velocidades se suman cuando caminas con los peldaños y se restan cuando caminas contra ellos.
1¦Tiempo de viaje¦Una escalera mecánica de una estación de metro sube a los pasajeros una altura de <b>6 m</b> por una pendiente de <b>30°</b>, y sus peldaños se mueven a <b>0.5 m/s</b>. Halla la longitud del recorrido por la pendiente y luego fija cuánto tarda un pasajero que se queda quieto, en segundos.¦Longitud del recorrido L = h ÷ sen θ = 6 ÷ sen 30° = 6 ÷ 0.5 = 12 m. Tiempo t = L ÷ v = 12 ÷ 0.5 = 24 s. Usar la altura de 6 m en lugar de la longitud de la pendiente daría solo 12 s.
2¦Subir caminando¦La longitud del recorrido es <b>12 m</b> y los peldaños suben a <b>0.5 m/s</b>. Un pasajero con prisa sube caminando por los peldaños en movimiento a <b>0.75 m/s</b> respecto a los peldaños. Fija el tiempo hasta arriba, en segundos.¦Caminando con los peldaños, las velocidades se suman: 0.75 + 0.5 = 1.25 m/s por la pendiente. Tiempo = 12 ÷ 1.25 = 9.6 s, mucho menos que los 24 s de ir quieto.
3¦En sentido contrario¦En un estudio de seguridad, un pasajero baja caminando por la misma escalera que <b>sube</b>, a <b>0.75 m/s</b> respecto a los peldaños, que suben a <b>0.5 m/s</b>. La longitud del recorrido es <b>12 m</b>. ¿Cuánto tarda en llegar <b>abajo</b>, en segundos? (Nunca lo intentes.)¦Caminando contra los peldaños, las velocidades se restan: 0.75 − 0.5 = 0.25 m/s hacia abajo. Tiempo = 12 ÷ 0.25 = 48 s, el doble que subir quieto.
4¦Potencia para subir¦En hora punta hay <b>20</b> personas de <b>60 kg</b> cada una en la escalera, cuyos peldaños se mueven a <b>0.5 m/s</b> por la pendiente de <b>30°</b>. Fija la potencia necesaria solo para subirlas, en kW (g = 10 m/s²).¦Masa m = 20 × 60 = 1200 kg, así que el peso es mg = 1200 × 10 = 12 000 N. Velocidad vertical = 0.5 × sen 30° = 0.25 m/s. P = 12 000 × 0.25 = 3000 W = 3 kW. Usar los 0.5 m/s completos por la pendiente daría 6 kW, el doble de lo debido.
5¦Entrada del motor¦Subir a los pasajeros requiere <b>3 kW</b> de potencia útil, y el motor, la caja reductora y la cadena juntos tienen un rendimiento del <b>75 %</b>. Fija la potencia eléctrica que debe tomar el motor, en kW.¦Rendimiento = salida útil ÷ entrada, así que entrada = 3 ÷ 0.75 = 4 kW. El otro 1 kW se convierte en calor y sonido en el motor, la caja reductora y la cadena.
6¦Peldaños horizontales¦En la pendiente los peldaños forman una escalera, pero cada huella se mantiene <b>horizontal</b>, y cerca de los rellanos los peldaños se pliegan en un pasillo plano. ¿Qué mantiene horizontal cada peldaño?¦Cada peldaño tiene una rueda delantera en la guía de la cadena y una rueda trasera en una segunda guía separada. La distancia entre las dos guías mantiene la huella horizontal en la pendiente, y cerca de los rellanos las guías llevan los peldaños a un pasillo plano. No hace falta ningún motor, muelle ni pasajero.
7¦Velocidad del pasamanos¦El <b>pasamanos</b> de goma se mueve a la <b>misma velocidad</b> que los peldaños. ¿Por qué importa esto?¦Si el pasamanos fuera más lento o más rápido que los peldaños, la mano del pasajero se quedaría atrás o se adelantaría mientras los pies siguen, y el pasajero podría perder el equilibrio. El pasamanos no sube a nadie ni nivela los peldaños.
8¦Capacidad en hora punta¦Los peldaños se mueven a <b>0.5 m/s</b> y pasan por arriba separados <b>0.4 m</b>, con una persona en cada peldaño. Fija cuántas personas puede llevar la escalera en una hora.¦Los peldaños llegan a razón de 0.5 ÷ 0.4 = 1.25 por segundo, con una persona en cada uno: 1.25 personas por segundo. En una hora: 1.25 × 3600 = 4500 personas. En una hora punta real no todos los peldaños van llenos, así que pasan menos.
`);
LABELS('es', `
motor¦motor
step¦peldaño
front wheel¦rueda delantera
rear wheel¦rueda trasera
handrail¦pasamanos
time (s)¦tiempo (s)
power (kW)¦potencia (kW)
input power (kW)¦potencia de entrada (kW)
people per hour¦personas por hora
Riders' weight presses each step flat¦El peso de la gente aplana cada peldaño
Two wheels per step, on two tracks¦Dos ruedas por peldaño, en dos guías
A motor inside each step tilts it¦Un motor dentro de cada peldaño lo inclina
Springs under each step push it level¦Muelles bajo cada peldaño lo nivelan
To help the motor pull the steps up¦Para ayudar al motor a subir los peldaños
So riders can climb faster by pulling¦Para subir más rápido tirando de él
To keep the steps level at the top¦Para nivelar los peldaños arriba
So hand and feet move together¦Para que mano y pies vayan juntos
`);
