/* High-school physics game hscomp (H19, active and passive components): play-screen text in Spanish. */
PLAY('es', `
@hscomp
h¦Pregúntate si la pieza puede amplificar o controlar una corriente usando una fuente: si puede, es activa. En los cálculos escribe primero la fórmula y pasa mA a A y μF a F antes de poner los números.
1¦Encuentra la pieza activa¦Un componente <b>activo</b> puede <b>amplificar o controlar</b> una corriente usando una fuente de alimentación; uno pasivo no puede. ¿Cuál de estas piezas es <b>activa</b>?¦En un transistor, una pequeña corriente de base controla una corriente de colector mucho mayor, así que puede amplificar. Las resistencias, los condensadores y las bobinas solo se oponen a la corriente, o almacenan y liberan energía.
2¦Resistencia del LED¦Una pila de <b>9 V</b> enciende un LED rojo que necesita <b>2 V</b> y una corriente de <b>20 mA</b>. ¿Qué <b>resistencia en serie</b> necesitas?¦R = (Vs − V_LED) ÷ I = (9 − 2) ÷ 0.02 = 350 Ω. Con una resistencia menor pasa demasiada corriente y el LED se quema.
3¦¿Qué bombilla se enciende?¦Cada circuito tiene una pila, un <b>diodo</b> y una bombilla. ¿En qué circuito se <b>enciende</b> la bombilla?¦En el circuito 1 la flecha del diodo apunta en el mismo sentido que la corriente que sale del terminal +, así que está en polarización directa y conduce. En el circuito 2 está en polarización inversa y bloquea la corriente.
4¦Flash de cámara¦El flash de una cámara guarda energía en un condensador de <b>100 μF</b> cargado a <b>300 V</b>. ¿Cuánta <b>energía</b> almacena?¦E = ½CV² = ½ × 0.0001 × 300² = 4.5 J. La carga que guarda es Q = CV = 0.0001 × 300 = 0.03 C.
5¦Luz nocturna¦Un divisor de <b>6 V</b> tiene una resistencia de <b>10 kΩ</b> arriba y una <b>LDR</b> debajo. Usa la tabla: de <b>noche</b>, ¿cuál es el voltaje en la LDR?¦La resistencia de una LDR baja cuando aumenta la luz, así que de noche es de 50 kΩ. V = 6 × 50 ÷ (10 + 50) = 5 V, más de 3 V, así que la lámpara se enciende. De día solo hay 6 × 2 ÷ 12 = 1 V.
6¦Cargador de teléfono¦El transformador de un cargador recibe <b>230 V</b> de la red en un primario de <b>2300 espiras</b>. ¿Cuántas <b>espiras secundarias</b> dan <b>6 V</b>?¦Ns ÷ Np = Vs ÷ Vp, así que Ns = 2300 × 6 ÷ 230 = 60 espiras. Menos espiras en el secundario reducen el voltaje.
7¦Lee el código¦Un pequeño condensador cerámico lleva la marca <b>104</b>. El código son dos cifras y luego el número de ceros, en <b>picofaradios</b>. ¿Cuál es su capacidad?¦10 seguido de 4 ceros = 100 000 pF = 100 nF = 0.1 μF. Un cerámico 104 es el pequeño condensador que se pone junto a cada chip para suavizar su alimentación.
`);
LABELS('es', `
A resistor¦Una resistencia
A capacitor¦Un condensador
A transistor¦Un transistor
An inductor¦Una bobina (inductor)
Circuit 1 only¦Solo el circuito 1
Circuit 2 only¦Solo el circuito 2
Both circuits¦Ambos circuitos
Neither circuit¦Ningún circuito
resistance (Ω)¦resistencia (Ω)
energy (J)¦energía (J)
voltage across LDR (V)¦voltaje en la LDR (V)
secondary turns¦espiras del secundario
LED burns out!¦¡El LED se quema!
Circuit 1¦Circuito 1
Circuit 2¦Circuito 2
flash¦destello
stored energy¦energía almacenada
lamp ON¦lámpara ENCENDIDA
lamp OFF¦lámpara APAGADA
lamp turns on above 3 V¦se enciende por encima de 3 V
LDR resistance¦resistencia de la LDR
Daylight¦Día
Dusk¦Atardecer
Night¦Noche
mains¦red eléctrica
primary¦primario
secondary¦secundario
first two digits: 1 0¦primeras dos cifras: 1 0
third digit: number of zeros¦tercera cifra: número de ceros
unit: pF (picofarad)¦unidad: pF (picofaradio)
`);
