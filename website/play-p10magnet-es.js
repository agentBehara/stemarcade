/* Physics chapter game p10magnet (H206, Grade 10, magnetic effect of current): play-screen text in Spanish. */
PLAY('es', `
@p10magnet
h¦Si una magnitud se duplica o se triplica, el campo o la fuerza cambia en el mismo factor. En un cable, el triple de lejos significa un tercio del campo.
1¦Campo alrededor de un cable¦Un cable largo y recto está vertical y lleva una corriente <b>hacia arriba</b>. Mirando la cartulina desde arriba, ¿en qué sentido rodean el cable las líneas del campo magnético?¦Regla del pulgar derecho: apunta el pulgar derecho hacia arriba, en el sentido de la corriente. Los dedos se curvan en sentido antihorario vistos desde arriba, así que las líneas de campo van en sentido antihorario.
2¦Más lejos del cable¦Una brújula a <b>2 cm</b> de un cable recto siente un campo de <b>60 µT</b>. El campo de un cable recto es inversamente proporcional a la distancia. ¿Cuál es el campo a <b>6 cm</b> del cable?¦6 cm es 3 veces más lejos que 2 cm, así que el campo es 3 veces más débil: 60 ÷ 3 = 20 µT.
3¦Solenoide más fuerte¦El solenoide A tiene <b>300</b> espiras y lleva <b>2 A</b>; su campo interior es de <b>6 mT</b>. El solenoide B tiene la misma longitud pero <b>600</b> espiras y lleva <b>3 A</b>. El campo es proporcional a espiras × corriente. ¿Cuál es el campo dentro de B?¦Espiras × corriente: A tiene 300 × 2 = 600 y B tiene 600 × 3 = 1800, que es 3 veces más. Campo en B = 6 × 3 = 18 mT.
4¦¿Qué polo?¦Miras de frente un extremo de un solenoide. La corriente circula en sentido <b>antihorario</b> por las espiras, como indican las flechas. ¿Qué polo es este extremo?¦Regla del reloj: visto desde un extremo, una corriente antihoraria hace de ese extremo un polo norte, y una horaria, un polo sur. La regla de la mano derecha da la misma respuesta.
5¦El empuje del altavoz¦En un altavoz, <b>5 m</b> del cable de la bobina están en un campo magnético de <b>0.8 T</b>, perpendicular a él. La corriente es de <b>0.5 A</b>. Usa <b>F = BIL</b>. ¿Qué fuerza empuja la bobina?¦F = B × I × L = 0.8 × 0.5 × 5 = 2 N. Como la corriente va y viene, esta fuerza mueve el cono hacia dentro y hacia fuera y produce sonido.
6¦Mano izquierda de Fleming¦El campo magnético va del polo N, a la izquierda, al polo S, a la derecha. El cable entre ellos lleva una corriente <b>hacia dentro</b> de la página. ¿Hacia dónde es la fuerza sobre el cable?¦Mano izquierda: el índice a lo largo del campo (a la derecha), el dedo medio a lo largo de la corriente (hacia dentro de la página). El pulgar apunta hacia abajo, así que el cable es empujado hacia abajo.
7¦Motor más rápido¦Un pequeño motor de corriente continua mueve un ventilador de juguete. ¿Qué cambio lo hace girar <b>más rápido</b>?¦La fuerza de giro en cada lado de la bobina es F = BIL, así que más corriente o un campo más fuerte dan un empuje mayor. Invertir la pila solo invierte el sentido de giro.
8¦Circuito de la cocina¦Un circuito de cocina funciona a <b>220 V</b>. Una tostadora de <b>1100 W</b> y una batidora de <b>660 W</b> se encienden juntas, conectadas en paralelo. Usa <b>I = P ÷ V</b>. ¿Qué corriente total sale de la red?¦Tostadora: 1100 ÷ 220 = 5 A. Batidora: 660 ÷ 220 = 3 A. Total = 5 + 3 = 8 A, así que un fusible de 10 A protegería este circuito; el cable de tierra mantiene seguras sus carcasas de metal.
`);
LABELS('es', `
field at 6 cm (µT)¦campo a 6 cm (µT)
field inside solenoid B (mT)¦campo dentro del solenoide B (mT)
force on the speaker coil (N)¦fuerza sobre la bobina (N)
kitchen current (A)¦corriente de la cocina (A)
Anticlockwise¦Sentido antihorario
Clockwise¦Sentido horario
Straight up, along the wire¦Hacia arriba, a lo largo del cable
Outward, away from the wire¦Hacia fuera, alejándose del cable
North pole¦Polo norte
South pole¦Polo sur
No pole: the field stays inside¦Ninguno: el campo queda dentro
Both poles at the same end¦Los dos polos en el mismo extremo
Downward¦Hacia abajo
Upward¦Hacia arriba
To the left, towards N¦A la izquierda, hacia N
To the right, towards S¦A la derecha, hacia S
More current or a stronger magnet¦Más corriente o un imán más fuerte
Connecting the cell the other way¦Conectar la pila al revés
Using fewer turns in the coil¦Usar menos espiras en la bobina
Making the coil from plastic thread¦Hacer la bobina con hilo de plástico
`);
