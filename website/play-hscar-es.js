/* Real-world game hscar (H90, car electrics: starting and charging): play-screen text in Spanish. */
PLAY('es', `
@hscar
h¦Una polea más pequeña gira más rápido: multiplica la velocidad del motor por d₁ ÷ d₂. Pasa los kW a W antes de dividir entre la tensión. Amperios-hora ÷ amperios da horas.
1¦Velocidad del alternador¦La polea del cigüeñal mide <b>150 mm</b> de diámetro y la del alternador <b>60 mm</b>. El motor está al ralentí a <b>800 rpm</b>. Sin deslizamiento de la correa, fija la velocidad del alternador.¦La correa mueve ambos bordes a la misma velocidad, así que N₁d₁ = N₂d₂: N₂ = 800 × 150 ÷ 60 = 800 × 2.5 = 2000 rpm. La polea pequeña hace girar el alternador 2.5 veces más rápido que el motor, así que carga incluso al ralentí.
2¦Diodos del alternador¦Los polos del rotor pasan por delante de los devanados del <b>estátor</b>, y el osciloscopio muestra su salida. La batería solo se carga con una corriente en un solo sentido. ¿Qué hacen los <b>6 diodos</b> del alternador?¦La tensión del estátor se invierte cada vez que pasa un polo norte y luego uno sur, así que es alterna. Un diodo deja pasar la corriente en un solo sentido, así que los 6 diodos dirigen cada semiciclo de las 3 fases en el mismo sentido: una continua ondulada que carga la batería.
3¦Regulador de tensión¦El <b>regulador de tensión</b> cambia la corriente de campo del rotor para que la salida se mantenga en unos <b>14.4 V</b> a cualquier velocidad del motor. ¿Por qué unos 14 V para una batería de <b>12 V</b>?¦La corriente entra en la batería solo si la tensión de carga supera la suya propia (unos 12.6 V cuando está llena), así que 14.4 V la cargan. Mucho más la sobrecargaría y dañaría las lámparas y la electrónica, así que el regulador debilita el campo del rotor cuando la tensión sube.
4¦Corriente del motor de arranque¦El motor de arranque necesita <b>1.2 kW</b> de potencia eléctrica para hacer girar el motor, desde una batería de <b>12 V</b>. Fija la corriente que consume.¦I = P ÷ V = 1200 ÷ 12 = 100 A (1.2 kW = 1200 W). Un faro consume solo unos 5 A, así que el motor de arranque necesita cables gruesos y un fusible principal grande.
5¦¿Por qué un relé?¦La llave de contacto solo alimenta la bobina del <b>relé de arranque</b> (bornes <b>85</b> y <b>86</b>). Los contactos del relé (<b>30</b> y <b>87</b>) conmutan entonces el solenoide, que conecta el motor a la batería. ¿Por qué no pasar la corriente del motor por la llave?¦El motor de arranque toma unos 100 A, que quemarían una llave pequeña y exigirían cables gruesos hasta el salpicadero. La llave lleva solo una fracción de amperio a la bobina del relé; el relé y el solenoide cierran contactos robustos cerca de la batería y del motor.
6¦Elige el fusible¦Un circuito de faros consume normalmente <b>10 A</b>, y su cable puede llevar con seguridad <b>20 A</b>. ¿Qué fusible va en su hueco?¦El fusible no debe fundirse en uso normal, así que su valor está por encima de 10 A con margen para el pico al encender, y debe fundirse antes de que el cable se caliente, así que por debajo de 20 A. 15 A encaja; con 30 A el cable ardería primero, y 5 A o 10 A se fundirían con demasiada facilidad.
7¦Tiempo de carga¦Tras muchos trayectos cortos en invierno a la batería le faltan <b>50 Ah</b> para estar llena. El alternador le mete una corriente efectiva de <b>25 A</b>. Idealmente (sin pérdidas), ¿cuántas horas de conducción la recargan?¦Carga = corriente × tiempo, así que t = Q ÷ I = 50 Ah ÷ 25 A = 2 h. En la realidad parte de la energía se pierde como calor y la corriente baja a medida que la batería se llena, así que tarda más.
8¦Gira la llave¦El conductor gira la llave a <b>ARRANQUE</b>. ¿En qué orden ocurren las cosas?¦Primero hace clic el relé y alimenta el solenoide, que empuja el piñón contra la corona antes de conectar el motor, así que los engranajes engranan sin rascar. El motor gira hasta que el motor del coche arranca; entonces la llave vuelve a contacto, el piñón se retira y el alternador carga.
`);
LABELS('es', `
crankshaft pulley¦polea del cigüeñal
alternator¦alternador
belt¦correa
stator¦estátor
rotor¦rotor
diodes¦diodos
voltage regulator¦regulador de tensión
battery¦batería
starter motor¦motor de arranque
ignition switch¦llave de contacto
starter relay¦relé de arranque
solenoid¦solenoide
main fuse¦fusible principal
pinion¦piñón
ring gear¦corona
fuse box¦caja de fusibles
headlamps¦faros
wire rated 20 A¦cable de 20 A
alternator speed (rpm)¦velocidad del alternador (rpm)
current (A)¦corriente (A)
time (h)¦tiempo (h)
Turn the stator's AC into DC¦Convierten la alterna del estátor en continua
Step 12 V up to 14 V¦Elevan 12 V a 14 V
Store charge for starting¦Guardan carga para arrancar
Make the rotor magnetic¦Imantan el rotor
It charges the 12 V battery without overcharging¦Carga la batería de 12 V sin sobrecargarla
It keeps the engine at one speed¦Mantiene el motor a una sola velocidad
All the bulbs are made for 14 V¦Todas las bombillas son de 14 V
A higher voltage stops the belt slipping¦Más tensión evita que patine la correa
A small key current controls a huge current¦Una pequeña corriente de la llave controla una enorme
The relay raises the battery voltage¦El relé sube la tensión de la batería
The relay turns DC into AC for the motor¦El relé convierte la continua en alterna para el motor
The relay slows the motor down¦El relé frena el motor
Relay → pinion meshes → motor cranks → engine runs¦Relé → engrana el piñón → gira el arranque → el motor funciona
Motor spins → pinion meshes → relay → engine runs¦Gira el arranque → engrana el piñón → relé → el motor funciona
Relay → motor cranks → engine runs → pinion meshes¦Relé → gira el arranque → el motor funciona → engrana el piñón
Alternator charges → relay → motor cranks → engine runs¦Carga el alternador → relé → gira el arranque → el motor funciona
`);
