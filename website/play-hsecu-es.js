/* Real-world game hsecu (H102, engine sensors and the ECU): play-screen text in Spanish. */
PLAY('es', `
@hsecu
h¦Pasa primero los pulsos por segundo a vueltas por segundo (÷ pulsos por vuelta) y luego × 60 para las rpm. Divide el aire entre 14.7 para el combustible. En un sensor de 0.5–4.5 V, resta 0.5 V y divide entre 4 V.
1¦Sensor del cigüeñal¦El sensor de posición del cigüeñal (<b>CKP</b>) mira una rueda dentada de <b>60 − 2</b> dientes: 60 huecos para dientes con 2 vacíos como marca, así que da <b>58</b> pulsos por vuelta. La ECU cuenta <b>2900</b> pulsos por segundo. Ajusta la velocidad del motor en rpm.¦2900 ÷ 58 = 50 vueltas por segundo, y 50 × 60 = 3000 rpm. El hueco de los 2 dientes que faltan da una pausa más larga entre pulsos, que le dice a la ECU dónde está el cigüeñal.
2¦Entra aire, entra combustible¦El sensor de masa de aire (<b>MAF</b>) mide <b>29.4 g</b> de aire por segundo entrando al motor. Para quemar limpio, la ECU busca la relación aire-combustible ideal <b>14.7 : 1</b> (14.7 g de aire por cada 1 g de combustible). Ajusta el caudal de combustible que deben dar los inyectores.¦combustible = aire ÷ AFR = 29.4 ÷ 14.7 = 2.0 g/s. El hilo caliente del MAF se enfría con el aire que pasa, y la corriente necesaria para mantenerlo caliente le dice a la ECU la masa de aire.
3¦Ancho de pulso del inyector¦El motor necesita <b>1.0 g</b> de combustible por segundo, repartido en <b>100</b> inyecciones por segundo (4 cilindros a 3000 rpm, cada uno inyecta una vez cada 2 vueltas). Mientras su solenoide lo mantiene abierto, un inyector deja pasar <b>2.5 mg</b> de combustible por milisegundo. Ajusta el ancho de pulso (tiempo abierto) de cada inyección.¦1.0 g/s = 1000 mg/s, y 1000 ÷ 100 = 10 mg por inyección. El tiempo abierto es 10 ÷ 2.5 = 4 ms. La ECU alarga el pulso para más combustible y lo acorta para menos.
4¦Sensor del pedal¦En un coche con acelerador electrónico, el sensor del pedal del acelerador (<b>APP</b>) tiene <b>dos pistas</b> por seguridad. La pista 1 da <b>0.5 V</b> con el pedal suelto y <b>4.5 V</b> pisado a fondo, en línea recta; la pista 2 siempre da la mitad de la pista 1, para que la ECU pueda compararlas. La pista 1 marca <b>1.7 V</b>. ¿Cuánto está pisado el pedal?¦(1.7 − 0.5) ÷ (4.5 − 0.5) = 1.2 ÷ 4 = 0.3, o sea 30 %. La pista 2 debería marcar 0.85 V; si las pistas no coinciden, la ECU guarda una avería y limita la potencia. Luego la ECU gira la mariposa con un motor, y el sensor de la mariposa (TPS), que funciona igual, confirma la apertura.
5¦Sensor de oxígeno¦El sensor de oxígeno del escape permite a la ECU calcular la relación aire-combustible real: <b>17.64 : 1</b>. Halla <b>λ = AFR real ÷ 14.7</b>. ¿La mezcla es rica o pobre?¦λ = 17.64 ÷ 14.7 = 1.2. Por encima de 1 hay más aire del que el combustible puede usar, así que la mezcla es pobre y el escape lleva oxígeno de sobra; la ECU añade un poco de combustible. λ = 0.83 es 14.7 ÷ 17.64, la relación al revés.
6¦Presión del colector¦El sensor de presión del colector (<b>MAP</b>) mide la presión absoluta en el colector de admisión, después de la mariposa. El aire exterior está a unos <b>100 kPa</b>. ¿Qué marca al <b>ralentí</b> y con la <b>mariposa totalmente abierta</b>?¦Al ralentí la mariposa está casi cerrada (la válvula de aire de ralentí, IAC, deja pasar un poco de aire por un lado) mientras los pistones siguen aspirando, así que en el colector hay un vacío parcial de unos 30 kPa. Totalmente abierta, el aire entra libre y la presión sube casi hasta 100 kPa. La ECU usa el MAP para estimar la carga del motor.
7¦¡Picado!¦Con mucha carga, la última parte de la mezcla de un cilindro explota sola después de la chispa: el <b>picado</b>, un tintineo metálico que puede dañar los pistones. ¿Qué pieza lo detecta y qué hace la ECU?¦El cristal piezoeléctrico del sensor de picado, atornillado al bloque, convierte la vibración en tensión. La ECU entonces retrasa la chispa para que la presión máxima sea menor, y luego la vuelve a adelantar poco a poco. La bobina solo produce la alta tensión de la chispa, y la válvula EGR devuelve algo de gas de escape para reducir los NOx.
8¦Sensor del árbol de levas¦Un equipo de diagnóstico conectado al puerto <b>OBD2</b> muestra una avería en el sensor de posición del árbol de levas (<b>CMP</b>). El sensor del cigüeñal (<b>CKP</b>) sigue dando la velocidad y el ángulo del cigüeñal. ¿Por qué la ECU necesita también el sensor de levas?¦Un ciclo de cuatro tiempos dura 2 vueltas del cigüeñal, así que un pistón arriba puede estar terminando la compresión o el escape, y el sensor del cigüeñal no sabe cuál. El árbol de levas da una vuelta por ciclo (la mitad de la velocidad del cigüeñal), así que su pulso marca el tiempo, y la ECU puede encender la bujía correcta y sincronizar cada inyección.
`);
LABELS('es', `
crank wheel¦rueda del cigüeñal
crank sensor (CKP)¦sensor del cigüeñal (CKP)
animation slowed down¦animación ralentizada
air filter¦filtro de aire
air mass sensor (MAF)¦sensor de masa de aire (MAF)
throttle¦mariposa
injector¦inyector
fuel¦combustible
solenoid¦solenoide
needle¦aguja
injections per second¦inyecciones por segundo
pedal sensor (APP)¦sensor del pedal (APP)
throttle sensor (TPS)¦sensor de la mariposa (TPS)
oxygen sensor¦sensor de oxígeno
exhaust¦escape
idle¦ralentí
wide open¦totalmente abierta
idle air valve (IAC)¦válvula de aire de ralentí (IAC)
manifold pressure sensor (MAP)¦sensor de presión del colector (MAP)
EGR valve¦válvula EGR
ignition coil¦bobina de encendido
coolant sensor (ECT)¦sensor de refrigerante (ECT)
knock sensor¦sensor de picado
cam sensor (CMP)¦sensor de levas (CMP)
timing chain¦cadena de distribución
OBD2 port¦puerto OBD2
engine speed (rpm)¦velocidad del motor (rpm)
fuel flow (g/s)¦caudal de combustible (g/s)
pulse width (ms)¦ancho de pulso (ms)
pedal pressed (%)¦pedal pisado (%)
λ = 0.83: rich (extra fuel)¦λ = 0.83: rica (sobra combustible)
λ = 1.2: lean (extra air)¦λ = 1.2: pobre (sobra aire)
λ = 1.2: rich (extra fuel)¦λ = 1.2: rica (sobra combustible)
λ = 0.83: lean (extra air)¦λ = 0.83: pobre (sobra aire)
Idle about 100 kPa, wide open about 30 kPa¦Ralentí unos 100 kPa, abierta unos 30 kPa
Both about 100 kPa, like the outside air¦Ambos unos 100 kPa, como el aire exterior
Idle about 30 kPa, wide open about 100 kPa¦Ralentí unos 30 kPa, abierta unos 100 kPa
Idle about 200 kPa, wide open about 100 kPa¦Ralentí unos 200 kPa, abierta unos 100 kPa
Ignition coil; it raises the spark voltage¦Bobina; sube la tensión de la chispa
EGR valve; it shuts off the exhaust gas¦Válvula EGR; corta el gas de escape
Knock sensor; it makes the spark earlier¦Sensor de picado; adelanta la chispa
Knock sensor; it makes the spark later¦Sensor de picado; retrasa la chispa
To measure the engine speed more exactly¦Para medir la velocidad del motor con más precisión
To know which stroke each cylinder is on¦Para saber en qué tiempo está cada cilindro
To find the missing teeth on the crank wheel¦Para encontrar los dientes que faltan en la rueda
To open the idle air valve¦Para abrir la válvula de aire de ralentí
`);
