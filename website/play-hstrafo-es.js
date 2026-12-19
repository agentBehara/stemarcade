/* High-school physics game hstrafo (H64, transformers): play-screen text in Spanish. */
PLAY('es', `
@hstrafo
h¦Los voltios por espira son iguales en las dos bobinas, así que espiras y voltajes cambian en la misma proporción. La potencia de entrada es igual a la de salida, así que la corriente cambia al revés. En trifásica, recuerda el √3 tanto en la potencia como en la corriente de línea.
1¦Nombra la pieza¦La caja que parpadea en el tubo que sube al depósito conservador es un <b>relé Buchholz</b>. ¿Cuál es su función?¦Una falla dentro de la cuba, como una chispa entre espiras, descompone algo de aceite en gas. El gas sube por el tubo hasta el relé Buchholz, mueve su flotador y dispara el interruptor antes de que la falla crezca. Cambiar las espiras en uso es tarea del cambiador de tomas.
2¦Reductor¦El primario tiene <b>1100</b> espiras en la línea de <b>11 kV</b>. ¿Cuántas <b>espiras secundarias</b> dan <b>400 V</b>?¦Ns = Np × Vs ÷ Vp = 1100 × 400 ÷ 11 000 = 40 espiras. Las dos bobinas comparten el mismo flujo, así que cada espira tiene los mismos 10 V.
3¦Relación de corrientes¦El secundario de <b>400 V</b> entrega <b>110 A</b>. Considera el transformador ideal. Ajusta la <b>corriente del primario</b> en el lado de <b>11 kV</b>.¦Potencia de entrada = potencia de salida: Vp Ip = Vs Is, así que Ip = 400 × 110 ÷ 11 000 = 4 A. Al bajar el voltaje sube la corriente, por eso el hilo fino del primario lleva mucha menos corriente.
4¦Rendimiento¦El transformador recibe <b>100 kW</b> y entrega <b>95 kW</b> a la carga. Ajusta su <b>rendimiento</b>.¦η = salida ÷ entrada × 100 % = 95 ÷ 100 × 100 % = 95 %. Los 5 kW que faltan se pierden en los devanados de cobre (I²R) y en el núcleo de hierro (corrientes de Foucault e histéresis).
5¦Aceite y aletas¦¿Por qué la cuba está llena de <b>aceite</b> y lleva <b>aletas de radiador</b>?¦Las pérdidas en el cobre y el hierro calientan los devanados. El aceite caliente sube, pasa a las aletas, cede su calor al aire, baja y vuelve al fondo de la cuba. El aceite además aísla los devanados.
6¦Voltios por espira¦Un devanado de <b>100 espiras</b> está sobre un núcleo cuyo flujo tiene un pico de <b>Φm = 0.02 Wb</b> y alterna a <b>50 Hz</b>. Ajusta su f.e.m. eficaz <b>E = 4.44 f N Φm</b>.¦E = 4.44 × 50 × 100 × 0.02 = 444 V. El 4.44 es 2π ÷ √2: la f.e.m. de pico 2π f N Φm ≈ 628 V dividida entre √2 da el valor eficaz.
7¦Potencia trifásica¦El secundario alimenta un taller con tensión de línea <b>400 V</b> y corriente de línea <b>100 A</b>, con factor de potencia <b>0.8</b>. Ajusta la potencia <b>P = √3 V_L I_L cos φ</b> redondeando a 0.2 kW.¦P = 1.732 × 400 × 100 × 0.8 ≈ 55 426 W ≈ 55.4 kW. El √3 aparece al sumar tres corrientes que alcanzan su pico en momentos distintos, separadas 120°.
8¦Transformador de poste¦Un transformador trifásico de poste de <b>75 kVA</b> se alimenta de una línea de <b>13.8 kV</b> y abastece tiendas a <b>208 V</b>. A plena carga, ¿qué corriente circula por cada línea de <b>alta tensión</b>?¦I = S ÷ (√3 V) = 75 000 ÷ (1.732 × 13 800) ≈ 3.1 A. Olvidar el √3 da 5.4 A, multiplicar por él da 9.4 A, y 208 A es la corriente del lado de 208 V.
`);
LABELS('es', `
primary¦primario
secondary¦secundario
turns¦espiras
input¦entrada
output¦salida
losses: copper + iron¦pérdidas: cobre + hierro
one drawn line ≈ 5 turns¦una línea dibujada ≈ 5 espiras
power delivered¦potencia entregada
power in¦potencia de entrada
power out¦potencia de salida
primary ammeter¦amperímetro del primario
secondary voltmeter¦voltímetro del secundario
shops¦tiendas
three phases, 120° apart¦tres fases, separadas 120°
three-phase line¦línea trifásica
workshop¦taller
bushings¦aisladores pasatapas
conservator¦depósito conservador
iron core¦núcleo de hierro
oil¦aceite
radiator fins¦aletas de radiador
secondary turns¦espiras del secundario
primary current (A)¦corriente del primario (A)
efficiency (%)¦rendimiento (%)
r.m.s. e.m.f. (V)¦f.e.m. eficaz (V)
power (kW)¦potencia (kW)
Changes the number of turns in use¦Cambia el número de espiras en uso
Senses fault gas and trips the supply¦Detecta gas de falla y corta el suministro
Pumps the oil round to the fins¦Bombea el aceite hacia las aletas
Steps the voltage down a second time¦Reduce el voltaje por segunda vez
To carry away heat from the losses¦Para llevarse el calor de las pérdidas
To raise the output voltage¦Para subir el voltaje de salida
To store energy for the evening peak¦Para guardar energía para el pico de la tarde
To keep the iron core magnetised¦Para mantener imantado el núcleo de hierro
`);
