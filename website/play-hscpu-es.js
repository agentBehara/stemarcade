/* Real-world game hscpu (H139, inside a processor): play-screen text in Spanish. */
PLAY('es', `
@hscpu
h¦GHz significa 10⁹ tics por segundo: T = 1 ÷ f da segundos, y × 10⁹ los convierte en ns. Para el rendimiento, multiplica reloj, instrucciones por ciclo y núcleos. Para la potencia con el mismo reloj, eleva al cuadrado la razón de voltajes. Para las duplicaciones, cuenta primero cuántos pasos de 2 años hay.
1¦Tres pasos¦Para cada instrucción de un programa, un procesador debe <b>ejecutarla</b> (hacer el trabajo), <b>buscarla</b> (copiarla desde la memoria) y <b>decodificarla</b> (averiguar qué significan sus bits). ¿En qué orden ocurren estos tres pasos?¦Primero la instrucción se busca en la memoria, luego se decodifica para saber qué operación y qué datos necesita, y solo entonces se ejecuta. Después se busca la siguiente: a 3 GHz el ciclo se repite miles de millones de veces por segundo.
2¦Un tic de reloj¦El reloj del procesador funciona a <b>3 GHz</b>: 3 mil millones de tics cada segundo. ¿Cuánto dura <b>un ciclo de reloj</b>, en nanosegundos (1 ns = 10⁻⁹ s)? Redondea a 2 decimales.¦T = 1 ÷ f = 1 ÷ (3 × 10⁹ Hz) ≈ 0.333 × 10⁻⁹ s ≈ 0.33 ns. En esa tercera parte de una milmillonésima de segundo, cada etapa del pipeline da un paso.
3¦Luz en un tic¦La luz viaja a <b>3 × 10⁸ m/s</b>. ¿Qué distancia recorre durante <b>un ciclo de reloj</b> de un procesador de <b>3 GHz</b>? Da la distancia en cm.¦d = c × T = c ÷ f = (3 × 10⁸) ÷ (3 × 10⁹) = 0.1 m = 10 cm. Las señales en los cables de un chip van más lentas que la luz, así que en un tic una señal cruza solo unos pocos centímetros: una razón para que los chips sean pequeños.
4¦Instrucciones por segundo¦Un procesador funciona a <b>3 GHz</b>. Cada uno de sus <b>8 núcleos</b> puede terminar hasta <b>4 instrucciones</b> en cada ciclo de reloj. Indica el máximo de instrucciones que puede terminar por segundo, en miles de millones.¦Rendimiento = reloj × instrucciones por ciclo × núcleos = 3 × 10⁹ × 4 × 8 = 96 × 10⁹, así que como mucho 96 mil millones de instrucciones por segundo. Los programas reales consiguen menos, porque las instrucciones a menudo esperan datos.
5¦¿Por qué una caché?¦Cada núcleo tiene una memoria <b>caché</b> pequeña y rápida justo a su lado en el chip, aunque el ordenador tiene mucha <b>memoria principal</b> cerca, en la placa. ¿Para qué está la caché?¦Los datos de la memoria principal tardan unos 100 ns en llegar, unas 100 veces más que desde la caché (aprox. 1 ns); a 3 GHz son unos 300 ciclos de reloj de espera. La caché guarda copias de los datos en uso justo al lado del núcleo.
6¦Más voltaje¦La potencia de conmutación de un chip crece como <b>P ∝ V² × f</b>. Su alimentación sube de <b>1.0 V</b> a <b>1.2 V</b>, con la misma frecuencia de reloj. ¿Por qué factor crece la potencia?¦Con f igual, P ∝ V², así que el factor es (1.2 ÷ 1.0)² = 1.2² = 1.44: un 44 % más de potencia y calor por un 20 % más de voltaje. Por eso teléfonos y portátiles bajan su voltaje cuando no están ocupados.
7¦Disipador y ventilador¦Un procesador de sobremesa convierte unos <b>100 W</b> en calor en un trozo de silicio de solo <b>1 cm²</b> aproximadamente. ¿Por qué va bajo un gran <b>disipador</b> metálico con ventilador?¦100 W en 1 cm² son 100 W/cm², unas diez veces lo que emite por cm² una placa de cocina. Las aletas reparten el calor sobre un área mucho mayor y el ventilador se lo lleva con el aire en movimiento, manteniendo el chip por debajo de unos 100 °C.
8¦Transistores que se duplican¦El número de transistores de los chips más grandes se ha <b>duplicado cada 2 años</b> aproximadamente. Un diseño de chip empieza con <b>1 mil millones</b> de transistores. ¿Cuántos miles de millones tendría un chip <b>6 años</b> después?¦6 años son 6 ÷ 2 = 3 duplicaciones: 1 → 2 → 4 → 8, así que 1 × 2³ = 8 mil millones. Sumar en vez de duplicar (1 + 3 = 4) olvida que cada duplicación parte de la anterior.
`);
LABELS('es', `
cycle time (ns)¦tiempo de ciclo (ns)
light distance (cm)¦distancia de la luz (cm)
billions per second¦miles de millones por segundo
power factor (×)¦factor de potencia (×)
transistors (billions)¦transistores (miles de millones)
Decode → fetch → execute¦Decodificar → buscar → ejecutar
Execute → fetch → decode¦Ejecutar → buscar → decodificar
Fetch → decode → execute¦Buscar → decodificar → ejecutar
Fetch → execute → decode¦Buscar → ejecutar → decodificar
It keeps files when power is off¦Guarda los archivos cuando se apaga
Main memory is ~100× slower¦La memoria principal es ~100× más lenta
It makes the clock tick faster¦Hace que el reloj marque más rápido
It cools the cores between tasks¦Enfría los núcleos entre una tarea y otra
To store the heat until the chip is off¦Guardar el calor hasta que el chip se apague
To keep dust and light off the chip¦Proteger el chip del polvo y de la luz
To lower the voltage that the chip needs¦Bajar el voltaje que necesita el chip
To spread dense heat over a large area¦Repartir el calor denso en un área grande
memory¦memoria
core¦núcleo
clock¦reloj
fetch¦buscar
decode¦decodificar
execute¦ejecutar
4 per clock¦4 por ciclo
8 cores¦8 núcleos
main memory¦memoria principal
cache¦caché
fan¦ventilador
heat sink¦disipador
chip¦chip
billions of transistors¦miles de millones de transistores
years¦años
`);
