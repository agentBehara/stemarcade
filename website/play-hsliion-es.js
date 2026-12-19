/* Real-world game hsliion (H113, the Li-ion charger): play-screen text in Spanish. */
PLAY('es', `
@hsliion
h¦Pasa los mAh a Ah (÷ 1000) antes de multiplicar por los voltios. En R = 1200 ÷ I pon I en amperios, y R sale en ohmios (1000 Ω = 1 kΩ). El calor es la potencia que entra menos la potencia que va a la celda.
1¦Elige la corriente¦Una celda de iones de litio tiene una capacidad de <b>1000 mAh</b>. Se va a cargar suavemente a <b>0.5 C</b>, donde 1 C es la corriente que la llenaría en una hora. Fija la corriente de carga en mA.¦1 C para una celda de 1000 mAh es 1000 mA, así que 0.5 C = 0.5 × 1000 = 500 mA (0.5 A). Una tasa C mayor carga más rápido, pero calienta y desgasta más la celda.
2¦Resistencia de programación¦El módulo fija su corriente de carga con una sola resistencia: <b>R = 1200 ÷ I</b>, con I en amperios y R en ohmios. ¿Qué resistencia da una corriente de carga de <b>1 A</b>? Fíjala en kΩ.¦R = 1200 ÷ 1 = 1200 Ω = 1.2 kΩ. Una resistencia mayor da una corriente menor: 2.4 kΩ daría 1200 ÷ 2400 = 0.5 A.
3¦¿Cuánto tarda la carga?¦Una celda de <b>1000 mAh</b> casi vacía se carga a <b>500 mA</b>. ¿Cuál es la mejor estimación del tiempo hasta que esté llena?¦Capacidad ÷ corriente = 1000 mAh ÷ 500 mA = 2 h a corriente completa. La última parte es la etapa CV, en la que la corriente baja, así que añade más o menos media hora más: unas 2.5 h. 1000 ÷ 0.5 = 2000 mezcla mAh con A.
4¦Energía almacenada¦Una celda de iones de litio tiene una tensión nominal (media) de <b>3.7 V</b> y una capacidad de <b>1000 mAh</b>. ¿Cuánta energía almacena cuando está llena, en vatios-hora?¦1000 mAh = 1 Ah, así que E = V × Q = 3.7 V × 1 Ah = 3.7 Wh: suficiente para encender una lámpara de 3.7 W durante una hora.
5¦Calor en el módulo¦Al final de la etapa CC el módulo toma <b>5 V</b> a <b>1 A</b> del USB y da <b>1 A</b> a la celda, que ahora está a <b>4.2 V</b>. ¿Cuánta potencia se convierte en calor en el módulo?¦P_in = 5 × 1 = 5 W y P_cell = 4.2 × 1 = 4.2 W, así que el calor es 5 − 4.2 = 0.8 W. El módulo pierde la tensión sobrante como calor, por eso se calienta más cuando la tensión de la celda es más baja.
6¦LED verde¦La celda ha llegado a <b>4.2 V</b> y el módulo está ahora en la etapa <b>CV</b>. ¿Cuándo se apaga el LED rojo y se enciende el verde?¦Llegar a 4.2 V solo empieza la etapa CV: la celda está entonces llena en un 70 a 80 %. El módulo mantiene 4.2 V mientras la corriente baja, y cuando cae a cerca de 1/10 de la corriente fijada (100 mA para un ajuste de 1 A) la carga termina y los LED cambian.
7¦¿Por qué parar en 4.2 V?¦El USB da <b>5 V</b>, pero el cargador mantiene la celda de iones de litio en <b>4.2 V</b> y nunca la deja subir más. ¿Por qué?¦Una celda de iones de litio está llena a 4.2 V. Forzarla más (sobrecarga) descompone sus materiales, lo que puede hacer que se hinche, se sobrecaliente o incluso se incendie. El USB da 5 V, así que el módulo debe limitar la tensión.
8¦Protecciones¦Una <b>celda protegida</b> tiene una pequeña placa de circuito bajo su envoltura. ¿Contra qué protege ese circuito de protección?¦El circuito de protección desconecta la celda si su tensión sube demasiado (sobrecarga) o baja demasiado (sobredescarga), o si pasa demasiada corriente, como en un cortocircuito. No puede reparar una celda: una celda dañada o hinchada nunca debe cargarse.
`);
LABELS('es', `
USB 5 V¦USB 5 V
charger module¦módulo cargador
Li-ion cell¦celda de iones de litio
charging¦cargando
full¦llena
programming resistor¦resistencia de programación
protection circuit¦circuito de protección
time¦tiempo
charge current (mA)¦corriente de carga (mA)
resistor (kΩ)¦resistencia (kΩ)
energy (Wh)¦energía (Wh)
heat (W)¦calor (W)
About 0.5 hours: the current is 0.5 A¦Unas 0.5 horas: la corriente es 0.5 A
About 2000 hours: 1000 ÷ 0.5¦Unas 2000 horas: 1000 ÷ 0.5
Exactly 2 hours, all at full current¦Justo 2 horas, todo a corriente completa
About 2.5 hours: 2 h plus a slow finish¦Unas 2.5 horas: 2 h más un final lento
As soon as the cell reaches 4.2 V¦En cuanto la celda llega a 4.2 V
When the current falls to about 1/10¦Cuando la corriente baja a cerca de 1/10
As soon as the USB cable is plugged in¦En cuanto se conecta el cable USB
When the module becomes warm to touch¦Cuando el módulo se nota caliente
USB cannot give more than 4.2 V¦El USB no puede dar más de 4.2 V
Above 4.2 V the cell gets damaged¦Por encima de 4.2 V la celda se daña
The LEDs need exactly 4.2 V¦Los LED necesitan justo 4.2 V
An empty cell needs only 4.2 V¦Una celda vacía solo necesita 4.2 V
Over-charge, over-discharge, over-current and short circuits¦Sobrecarga, sobredescarga, exceso de corriente y cortocircuitos
Only dropping the cell or getting it wet¦Solo que la celda se caiga o se moje
Damage: it makes swollen cells safe to charge¦Daños: hace seguras de cargar las celdas hinchadas
Only a USB port that gets too warm¦Solo un puerto USB que se calienta demasiado
`);
