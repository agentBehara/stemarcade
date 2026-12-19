/* Real-world game cssurgery (H157, Career Case File: Surgery Lab): play-screen text in Spanish. */
PLAY('es', `
@cssurgery
h¦Para una palanca, multiplica cada fuerza por su distancia al pivote: los dos productos son iguales. En un instrumento laparoscópico, los extremos se mueven en sentidos opuestos y en proporción a sus distancias al puerto. En un robot, divide el movimiento de la mano entre el número de escala. Para la duplicación, cuenta cuántos tiempos de duplicación caben en el tiempo dado.
1¦Expediente: la palanca de las tijeras¦<b>Expediente:</b> eres <b>residente de cirugía</b> en un laboratorio de simulación y practicas con almohadillas de espuma. Las tijeras quirúrgicas son una <b>palanca de primer género</b>, con el pivote entre los mangos y las hojas. Tu mano aprieta los mangos con <b>10 N</b> a <b>8 cm</b> del pivote, y las hojas cortan la almohadilla a <b>2 cm</b> del pivote. ¿Qué fuerza ejercen las hojas sobre la almohadilla?¦Los momentos se equilibran respecto al pivote: 10 N × 8 cm = F × 2 cm, así que F = 80 ÷ 2 = 40 N. Cortar cerca del pivote convierte un apretón suave en una fuerza 4 veces mayor.
2¦Laparoscopia: ¿hacia dónde?¦En la cirugía <b>laparoscópica</b> (de mínima invasión) un instrumento largo y recto pasa por un pequeño puerto, y el puerto actúa como <b>pivote</b>. En la caja de entrenamiento mueves el mango, fuera de la caja, hacia la <b>derecha</b>. ¿Hacia dónde se mueve la punta dentro de la caja?¦El vástago es una barra rígida que gira alrededor del puerto, así que sus dos extremos se mueven en sentidos opuestos: mango a la derecha, punta a la izquierda. Los residentes practican durante horas en cajas de entrenamiento para acostumbrarse a este efecto espejo.
3¦Laparoscopia: ¿cuánto?¦El instrumento tiene <b>20 cm</b> de vástago fuera del puerto y <b>10 cm</b> dentro. Mueves el mango <b>4 cm</b> de lado. ¿Cuánto se mueve la punta?¦Los dos extremos giran el mismo ángulo pequeño, así que cada uno se mueve en proporción a su distancia al pivote: punta = 4 cm × 10 ÷ 20 = 2 cm, en sentido contrario. Una parte interior corta hace que la punta se mueva menos que la mano, lo que ayuda a la precisión.
4¦Escalado de movimiento del robot¦En la <b>consola del robot</b>, los controles de mano del cirujano mueven los instrumentos a través de un ordenador. Con un escalado de movimiento <b>5 : 1</b>, cada movimiento de la mano se divide entre 5. Mueves el control <b>5 cm</b>. ¿Cuánto se mueve la punta del instrumento?¦movimiento de la punta = 5 cm ÷ 5 = 1 cm. Movimientos amplios y cómodos de la mano se convierten en movimientos pequeños y precisos en la punta, y el robot mantiene la punta moviéndose en el mismo sentido que la mano.
5¦Más firme que una mano¦Toda mano tiene un pequeño <b>temblor</b> natural. El tuyo hace que el control vibre alrededor de <b>1 mm</b>. Con el mismo escalado <b>5 : 1</b>, ¿de qué tamaño es la vibración en la punta del instrumento, en milímetros?¦1 mm ÷ 5 = 0.2 mm. El escalado reduce el temblor junto con todos los demás movimientos, y los sistemas robóticos también filtran las vibraciones rápidas, así que la punta es más firme que una mano sola.
6¦Estimación del volumen de sangre¦Antes de una operación larga de tu expediente, el equipo hace una estimación aproximada del <b>volumen de sangre</b>. Una cifra aproximada habitual para adultos es de unos <b>70 mL</b> por kilogramo de masa corporal. Estímalo para un adulto de <b>60 kg</b>, en mililitros.¦60 kg × 70 mL por kg = 4200 mL, unos 4.2 litros. Es solo una cifra aproximada para adultos: los valores reales varían con la edad, la complexión y la salud, así que el equipo la usa como estimación inicial.
7¦¿Laparoscopia o cirugía abierta?¦Tu equipo compara la cirugía <b>laparoscópica</b> (de mínima invasión) con la cirugía <b>abierta</b> para una operación de rutina. ¿Qué resumen es justo?¦La cirugía laparoscópica usa unos pocos puertos pequeños en lugar de una abertura larga, así que los pacientes suelen recuperarse antes, pero requiere formación especial, una cámara y una preparación más larga. La otra visión: la cirugía abierta se sigue eligiendo cuando la zona es grande o compleja, cuando el cirujano necesita ver o palpar más, o en algunas urgencias.
8¦Lección: ¿por qué estéril?¦La lección detrás de toda rutina estéril: en condiciones cálidas e ideales, algunas bacterias pueden <b>duplicarse</b> cada <b>20 minutos</b>. Si <b>1</b> bacteria cae sobre un instrumento no estéril, ¿cuántas podría haber después de <b>2 horas</b>?¦2 horas = 120 minutos = 6 duplicaciones de 20 minutos, así que 1 × 2⁶ = 64. Un crecimiento que se sigue duplicando pronto se vuelve enorme; por eso se esterilizan los instrumentos y el personal de enfermería del quirófano protege el campo estéril.
`);
LABELS('es', `
pivot point¦pivote
training pad¦almohadilla de práctica
training box¦caja de entrenamiento
port (pivot)¦puerto (pivote)
your hand¦tu mano
instrument tip¦punta del instrumento
surgeon console¦consola del cirujano
robot arm¦brazo robótico
open surgery¦cirugía abierta
keyhole surgery¦laparoscopia
force at the blades (N)¦fuerza en las hojas (N)
tip movement (cm)¦movimiento de la punta (cm)
robot tip movement (cm)¦movimiento de la punta del robot (cm)
tip shake (mm)¦vibración de la punta (mm)
blood volume (mL)¦volumen de sangre (mL)
bacteria after 2 hours¦bacterias tras 2 horas
Tip moves right¦La punta va a la derecha
Tip stays still¦La punta no se mueve
Tip moves left¦La punta va a la izquierda
Tip moves up¦La punta va hacia arriba
Larger cuts and faster recovery¦Cortes más grandes y recuperación más rápida
Smaller cuts, more training needed¦Cortes más pequeños, más formación
Smaller cuts, no extra training¦Cortes más pequeños, sin formación extra
Same cuts, but no camera needed¦Mismos cortes, pero sin cámara
`);
