/* Real-world game hssensor (H65, sensors): play-screen text in Spanish. */
PLAY('es', `
@hssensor
h¦Eco: multiplica la velocidad por el tiempo y luego divide entre dos. Rueda: cada pulso es una vuelta, así que distancia = pulsos × circunferencia. Divisor: el termistor recibe la fracción R_th ÷ (R_arriba + R_th) de la alimentación. Celda de carga: divide los milivoltios entre los milivoltios por kilogramo.
1¦Sensor de aparcamiento¦El parachoques de un coche debe avisar al conductor cuando se acerca <b>demasiado a una pared</b> marcha atrás. ¿Qué sensor hace el trabajo?¦Un sensor ultrasónico emite un breve pulso de sonido y mide cuánto tarda su eco, así que mide la distancia a la pared. Un termistor detecta temperatura, un sensor Hall detecta un imán y una celda de carga detecta fuerza.
2¦Distancia por eco¦El sensor ultrasónico oye el eco <b>4 ms</b> después de su pulso. El sonido viaja a <b>340 m/s</b>. Ajusta la distancia a la pared.¦En 0.004 s el sonido recorre 340 × 0.004 = 1.36 m, pero eso es ida y vuelta, así que la pared está a 1.36 ÷ 2 = 0.68 m.
3¦Velocidad de la rueda¦Un sensor Hall da <b>un pulso por vuelta</b> de una rueda de bicicleta de circunferencia <b>2 m</b>. Cuenta <b>12 pulsos</b> en <b>3 s</b>. Ajusta la velocidad de la bicicleta.¦12 vueltas × 2 m = 24 m recorridos en 3 s, así que la velocidad es 24 ÷ 3 = 8 m/s (unos 29 km/h).
4¦Termistor caliente¦Un divisor de <b>5 V</b> tiene una resistencia fija de <b>10 kΩ</b> arriba y un termistor NTC abajo. En caliente el termistor vale <b>2.5 kΩ</b>. Ajusta la tensión en el termistor.¦V = 5 × 2.5 ÷ (10 + 2.5) = 5 × 2.5 ÷ 12.5 = 1.0 V. Los otros 4.0 V quedan en la resistencia de 10 kΩ; al calentarse, la parte del termistor baja.
5¦Alarma de humo¦Una alarma en el techo de la cocina debe sonar cuando el <b>humo</b> llena el aire, aunque no haya nadie en la habitación. ¿Qué sensor va dentro?¦Un sensor de humo/gas reacciona a partículas o gases en el aire. Un sensor PIR solo nota cuerpos calientes en movimiento, un sensor Hall necesita un imán y una celda de carga necesita un peso.
6¦Báscula¦Una celda de carga da <b>2 mV por kg</b> de masa en su plato. El medidor marca <b>30 mV</b>. Ajusta la masa en el plato.¦masa = 30 mV ÷ 2 mV por kg = 15 kg. La salida crece en proporción a la fuerza que dobla la viga.
`);
LABELS('es', `
Ultrasonic distance sensor¦Sensor ultrasónico de distancia
Thermistor (NTC)¦Termistor (NTC)
Hall-effect sensor¦Sensor de efecto Hall
Load cell¦Celda de carga
Smoke/gas sensor¦Sensor de humo/gas
PIR motion sensor¦Sensor de movimiento PIR
reversing¦marcha atrás
pulse¦pulso
echo¦eco
wall¦pared
there¦ida
back¦vuelta
sound¦sonido
magnet¦imán
circumference¦circunferencia
pulses¦pulsos
time¦tiempo
hot¦caliente
kitchen ceiling¦techo de la cocina
strain gauge¦galga extensométrica
output¦salida
per kg¦por kg
distance (m)¦distancia (m)
speed (m/s)¦velocidad (m/s)
voltage across thermistor (V)¦tensión en el termistor (V)
mass (kg)¦masa (kg)
`);
