/* Real-world game hstap (H103, the automatic tap): play-screen text in Spanish. */
PLAY('es', `
@hstap
h¦Divisor: la parte de abajo de la pista recibe su parte R₂ ÷ (R₁ + R₂) de la alimentación. Comparador: pregunta solo si la entrada + está por encima de la entrada −. Corriente de base: resta los 0.7 V antes de dividir entre R_B. Pasa los segundos a minutos (÷ 60) antes de usar L/min.
1¦Ajusta el umbral¦El umbral del comparador sale de un potenciómetro conectado a la alimentación de <b>5 V</b>. Su cursor divide la pista en <b>R₁ = 4 kΩ</b> arriba y <b>R₂ = 6 kΩ</b> abajo. Ajusta la tensión de umbral en el cursor.¦V = V_s × R₂ ÷ (R₁ + R₂) = 5 × 6 ÷ (4 + 6) = 5 × 0.6 = 3.0 V. Al girar la perilla cambia el reparto, y el grifo se vuelve más o menos sensible.
2¦Entradas intercambiadas¦Un estudiante conecta el sensor a la entrada <b>−</b> del comparador y el umbral de <b>3.0 V</b> a su entrada <b>+</b>. Hay una mano bajo el grifo y el sensor da <b>3.8 V</b>. ¿Cuál es la salida del comparador?¦La salida es alta solo cuando + está por encima de −. Aquí + es 3.0 V y − es 3.8 V, así que la salida es baja (unos 0 V): el grifo correría sin mano y se pararía al llegar una mano, así que hay que volver a intercambiar las entradas. Un comparador nunca copia ni escala sus entradas; su salida solo es alta o baja.
3¦Corriente de base¦Cuando se detecta una mano, la salida del comparador sube a <b>5 V</b>. Alimenta la base del transistor NPN a través de <b>R_B = 1 kΩ</b>, y la unión base–emisor se queda con <b>0.7 V</b>. Ajusta la corriente de base en mA.¦I_B = (5 − 0.7) ÷ 1 kΩ = 4.3 V ÷ 1000 Ω = 0.0043 A = 4.3 mA. Los 0.7 V de la unión no están en la resistencia, por eso se restan primero.
4¦Corriente de la bobina¦La bobina del relé es de <b>5 V</b> y tiene una resistencia de <b>70 Ω</b>. Un pin del comparador solo puede dar unos <b>20 mA</b>. Ajusta la corriente de la bobina, al mA más cercano.¦I = V ÷ R = 5 ÷ 70 ≈ 0.071 A = 71 mA, más del triple de los 20 mA que puede dar un pin del comparador. Por eso el transistor lleva la corriente de la bobina: sus 4.3 mA de base conmutan unos 71 mA, una ganancia de unos 17.
5¦Potencia de la válvula¦Cuando el relé se cierra, la electroválvula recibe <b>12 V</b> y consume <b>0.5 A</b>. Ajusta la potencia que usa su bobina.¦P = V × I = 12 × 0.5 = 6 W, más o menos lo que una bombilla LED pequeña, y solo durante los segundos en que corre el agua.
6¦Agua ahorrada¦Un grifo normal da <b>6 L/min</b> y queda abierto <b>60 s</b> mientras alguien se lava las manos. El grifo con sensor solo corre mientras las manos están debajo: <b>20 s</b>. Ajusta el agua ahorrada, en litros.¦El grifo está abierto 60 − 20 = 40 s menos. 40 s = 40 ÷ 60 = 2/3 min, y 6 × 2/3 = 4 L ahorrados (antes se usaban 6 L, ahora 2 L).
7¦Diodo en la bobina¦Hay un diodo conectado en paralelo con la bobina del relé, apuntando hacia <b>+5 V</b>, así que no pasa corriente por él mientras la bobina está activada. ¿Para qué sirve?¦Cuando el transistor se apaga, el campo magnético de la bobina se derrumba y la bobina intenta mantener sus 71 mA. Sin camino, produce un pico de tensión capaz de destruir el transistor; el diodo da a la corriente un lazo donde extinguirse. Se llama diodo de rueda libre (flyback).
8¦¿Qué válvula?¦Una electroválvula puede ser <b>normalmente abierta</b> (abierta sin corriente) o <b>normalmente cerrada</b> (cerrada sin corriente). El grifo nunca debe quedar abierto en un corte de luz. ¿Qué válvula hay que poner?¦Una válvula normalmente cerrada necesita sus 12 V para abrirse, así que el agua solo corre mientras el circuito la mantiene abierta; en un corte de luz su muelle la cierra. Además solo usa energía durante los segundos en que corre el grifo.
`);
LABELS('es', `
threshold (V)¦umbral (V)
base current (mA)¦corriente de base (mA)
coil current (mA)¦corriente de bobina (mA)
power (W)¦potencia (W)
water saved (L)¦agua ahorrada (L)
High (about 5 V)¦Alta (unos 5 V)
Low (about 0 V)¦Baja (unos 0 V)
3.8 V, a copy of the input¦3.8 V, copia de la entrada
0.8 V, the difference¦0.8 V, la diferencia
Lets the coil run on AC¦Permite usar la bobina con CA
Makes the relay click on faster¦Hace que el relé conecte más rápido
Carries the coil's switch-off surge¦Da paso al pico de la bobina al apagarse
Glows to show the relay is on¦Se enciende para mostrar que el relé está activo
Normally open¦Normalmente abierta
Normally closed¦Normalmente cerrada
Either: it makes no difference¦Cualquiera: da igual
Normally open, with a bigger supply¦Normalmente abierta, con una fuente mayor
IR reflective sensor¦sensor IR reflectivo
potentiometer¦potenciómetro
sensor voltage¦tensión del sensor
threshold¦umbral
comparator¦comparador
NPN transistor¦transistor NPN
relay¦relé
coil¦bobina
solenoid valve¦electroválvula
ordinary tap¦grifo normal
sensor tap¦grifo con sensor
water saved¦agua ahorrada
diode¦diodo
`);
