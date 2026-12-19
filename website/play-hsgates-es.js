/* High-school physics game hsgates (H26, semiconductor electronics): play-screen text in Spanish. */
PLAY('es', `
@hsgates
h¦Para el dopado, cuenta los electrones de valencia: 5 da tipo n, 3 da tipo p. En una red de puertas, calcula la salida de cada puerta fila por fila y escríbela sobre el cable. Pasa μA y mA a la misma unidad antes de dividir.
1¦Hazlo tipo p¦Un fabricante de chips quiere silicio <b>tipo p</b>, donde los <b>huecos</b> son los portadores mayoritarios. ¿Qué impureza debe añadir al silicio puro (intrínseco)?¦El boro tiene solo 3 electrones de valencia, así que a uno de sus 4 enlaces con el silicio le falta un electrón: un hueco. El fósforo y el arsénico tienen 5 y aportan un electrón sobrante (tipo n); el germanio tiene 4 como el silicio, así que nada cambia.
2¦Rectificador en puente¦Un cargador lleva la red de <b>50 Hz</b> a un <b>rectificador en puente (de onda completa)</b>. ¿Cuántos pulsos salen cada segundo, es decir, cuál es la <b>frecuencia de salida</b>?¦Cada ciclo de entrada de 20 ms tiene dos mitades y el puente convierte ambas en pulsos positivos, así que la salida es 2 × 50 = 100 Hz. Un rectificador de media onda conserva solo una mitad de cada ciclo, así que su salida se queda en 50 Hz.
3¦Sigue la red¦Las entradas <b>A</b> y <b>B</b> van a una puerta <b>OR</b> y a una puerta <b>NAND</b>, y ambas salidas entran en una puerta <b>AND</b>. ¿Cuál es la <b>columna Y</b> de la tabla de verdad, leída de arriba abajo?¦Para 00 la OR da 0, así que Y = 0. Para 01 y 10 tanto la OR como la NAND dan 1, así que Y = 1. Para 11 la NAND da 0, así que Y = 0. La columna 0110 es la puerta XOR.
4¦Dos puertas NAND¦La salida X de una puerta <b>NAND</b> entra en una segunda puerta <b>NAND</b> cuyas dos entradas están <b>unidas</b>. ¿Como qué <b>puerta única</b> actúa el par?¦Con las entradas unidas, la segunda NAND da NOT (X · X) = NOT X, así que es una puerta NOT. Vuelve a invertir la salida de la primera NAND y deja A · B: una puerta AND.
5¦Ganancia del transistor¦En un transistor <b>npn</b> la <b>corriente de emisor</b> es <b>5.05 mA</b> y la <b>corriente de base</b> es <b>50 μA</b>. ¿Cuál es su ganancia de corriente <b>β = I_C ÷ I_B</b>?¦I_C = I_E − I_B = 5.05 − 0.05 = 5 mA. β = I_C ÷ I_B = 5 mA ÷ 0.05 mA = 100, así que una corriente de base diminuta controla una corriente de colector 100 veces mayor.
6¦Regulador Zener¦Una fuente de <b>9 V</b> alimenta un diodo Zener de <b>6 V</b> a través de una resistencia en serie. La carga toma <b>20 mA</b> y el Zener necesita <b>10 mA</b> para seguir regulando. ¿Qué <b>resistencia en serie</b> hace falta?¦La resistencia hace caer 9 − 6 = 3 V y lleva juntas las corrientes de la carga y del Zener: 20 + 10 = 30 mA. R = 3 ÷ 0.03 = 100 Ω.
`);
LABELS('es', `
Phosphorus (group 15)¦Fósforo (grupo 15)
Boron (group 13)¦Boro (grupo 13)
Arsenic (group 15)¦Arsénico (grupo 15)
Germanium (group 14)¦Germanio (grupo 14)
AND gate¦Puerta AND
OR gate¦Puerta OR
NAND gate¦Puerta NAND
NOR gate¦Puerta NOR
output frequency (Hz)¦frecuencia de salida (Hz)
current gain β¦ganancia de corriente β
series resistor (Ω)¦resistencia en serie (Ω)
silicon crystal¦cristal de silicio
valence electrons¦electrones de valencia
load¦carga
input¦entrada
output¦salida
pulses in 40 ms¦pulsos en 40 ms
Example¦Ejemplo
inputs tied together¦entradas unidas
second gate alone¦segunda puerta sola
collector¦colector
base¦base
emitter¦emisor
Zener¦Zener
Zener stops regulating¦el Zener deja de regular
Zener wastes current¦el Zener desperdicia corriente
too little Zener current¦poca corriente en el Zener
`);
