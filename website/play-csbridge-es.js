/* Real-world game csbridge (H153, Career Case File: Bridge Guardian): play-screen text in Spanish. Fictional bridges and ship modelled on real cases. */
PLAY('es', `
@csbridge
h¦Cuenta los alambres que aún funcionan y divide entre todos los alambres. Factor de seguridad = resistencia ÷ carga. Peso = masa × g da newtons; divide entre 1000 para obtener kilonewtons. Para el momento lineal, pasa primero las toneladas a kilogramos y luego multiplica por la velocidad.
1¦Expediente: el cable de la pasarela¦<b>Expediente:</b> la pasarela Kestrel, un puente colgante ficticio basado en uno real. Eres el <b>inspector de puentes</b>. Un cable principal es un haz de <b>49</b> alambres de acero, y tu escaneo muestra que <b>22</b> están corroídos y quizá rotos. Si cada alambre lleva la misma parte, ¿qué porcentaje de la resistencia del cable queda?¦alambres intactos = 49 − 22 = 27, así que resistencia restante = 27 ÷ 49 ≈ 0.551 ≈ 55 %. La tracción que llevaban los alambres rotos ha pasado a los 27 que quedan.
2¦Factor de seguridad del cable nuevo¦Cuando era nuevo, este cable podía soportar <b>1200 kN</b> antes de romperse. En uso normal, la carga de diseño en él es de <b>400 kN</b>. Los ingenieros dividen la resistencia entre la carga para obtener el <b>factor de seguridad</b>. ¿Cuál era?¦factor de seguridad = 1200 ÷ 400 = 3. El cable podía aguantar el triple de su carga normal: un margen para la corrosión, las multitudes, el viento y los errores en las estimaciones.
3¦Factor de seguridad tras la corrosión¦Con solo un <b>55 %</b> de su resistencia, el cable ahora puede soportar <b>660 kN</b>. La carga en él sigue siendo de <b>400 kN</b>. ¿Cuál es ahora el factor de seguridad?¦el 55 % de 1200 kN = 660 kN, y 660 ÷ 400 = 1.65. Casi todo el margen ha desaparecido, así que cualquier carga extra es ahora mucho más peligrosa.
4¦Carga de la multitud¦En un día festivo hay unas <b>300</b> personas a la vez sobre el tablero. Toma una masa media de <b>60 kg</b> y g = <b>10 N/kg</b>. ¿Cuál es el peso total de la multitud, en kilonewtons?¦peso = 300 × 60 kg × 10 N/kg = 180 000 N = 180 kN (1 kN = 1000 N). Son muchas más personas de las que una pasarela estrecha como esta debería sostener a la vez.
5¦Suma las cargas¦El tablero pesa <b>300 kN</b>. En la renovación, un tablero más pesado añadió <b>50 kN</b>, y la multitud añade <b>180 kN</b>. ¿Qué carga total deben sostener los cables?¦total = 300 + 50 + 180 = 530 kN, mucho más que el tablero antiguo más la pequeña multitud que suponía el diseño. La tracción en cada cable sube con ella, mientras que el cable corroído ha perdido casi la mitad de su resistencia.
6¦Segundo expediente: el barco¦<b>Segundo expediente:</b> otro puente ficticio, el puente Harbour Gate, cruza un canal de navegación con mucho tráfico. Tras varios apagones eléctricos, el portacontenedores <b>Blue Heron</b>, de masa <b>100 000 t</b>, pierde el gobierno y se dirige hacia una pila a <b>3.3 m/s</b>. ¿Cuál es su momento lineal, en unidades de 10⁸ kg·m/s?¦100 000 t = 100 000 000 kg = 10⁸ kg, así que p = m × v = 10⁸ × 3.3 = 3.3 × 10⁸ kg·m/s. Incluso a velocidad de trote, un barco tan pesado lleva mucho más momento del que puede detener una pila construida para barcos más pequeños.
7¦Decisión: antes de reabrir¦De vuelta en la pasarela Kestrel. El dueño quiere reabrirla para el festival de la semana próxima, y cada día cerrada le cuesta al pueblo dinero de entradas y un paso muy usado. ¿Qué debe exigir primero el inspector?¦Los cables corroídos no se pueden juzgar mirando un tablero nuevo: hay que inspeccionarlos, probarlos con carga o sustituirlos, y fijar un límite de personas que se controle en la entrada. Mantener el puente cerrado sí le cuesta dinero y comodidad al pueblo, por eso los dueños presionan para reabrir, pero un tablero más pesado solo añade carga y la luz del día no hace más fuertes los cables.
8¦La lección: proteger las pilas¦Los barcos han crecido mucho desde que se construyeron muchos puentes; el puente Harbour Gate es de la década de 1970. ¿Qué cambio protege mejor sus pilas de un barco que ha perdido el control?¦Las defensas y las islas de protección detienen o desvían un barco a la deriva antes de que llegue a la pila, y muchos puentes antiguos se están revisando y equipando con ellas. La pintura llamativa ayuda a las tripulaciones que aún pueden maniobrar, pero un barco sin propulsión ni gobierno no puede esquivar la pila, y la velocidad de los coches o unas pilas más delgadas no hacen nada contra su momento.
`);
LABELS('es', `
cable strength left (%)¦resistencia restante del cable (%)
safety factor, new cable¦factor de seguridad, cable nuevo
safety factor, corroded cable¦factor de seguridad, cable corroído
crowd weight (kN)¦peso de la multitud (kN)
total load on the cables (kN)¦carga total en los cables (kN)
ship momentum (× 10⁸ kg·m/s)¦momento del barco (× 10⁸ kg·m/s)
intact wire¦alambre intacto
corroded wire¦alambre corroído
strength left¦resistencia restante
cable strength¦resistencia del cable
load in cable¦carga en el cable
safety factor¦factor de seguridad
crowd¦multitud
deck¦tablero
heavier deck¦tablero más pesado
total load¦carga total
pier¦pila
Reopen now, since the new deck looks strong¦Reabrir ya, porque el tablero nuevo parece fuerte
Test or replace the cables, and cap the crowd¦Probar o cambiar los cables y limitar el aforo
Add an even heavier deck to stiffen it up¦Poner un tablero aún más pesado para dar rigidez
Reopen, but let visitors on only in daylight¦Reabrir, pero dejar subir gente solo de día
Fenders and rock islands around the piers¦Defensas e islas de roca alrededor de las pilas
Paint the piers in bright warning colours¦Pintar las pilas con colores de aviso vivos
A lower speed limit for cars on the bridge¦Menor límite de velocidad para coches en el puente
Thinner piers so that ships can pass easily¦Pilas más delgadas para que pasen los barcos
`);
