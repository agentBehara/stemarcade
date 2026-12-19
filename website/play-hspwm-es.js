/* Real-world game hspwm (H122, PWM generator): play-screen text in Spanish. Unreviewed translation. */
PLAY('es', `
@hspwm
h¦Con un triángulo de ±10 V, D = (Vc + 10) ÷ 20 como fracción (× 100 para %). Con raíles de ±14 V la salida media es 14 × (2D − 1). El periodo es T = 1 ÷ f y el tiempo encendido es D × T.
1¦Ciclo de trabajo desde Vc¦Una onda triangular de <b>±10 V</b> y una tensión de control <b>Vc = +5 V</b> entran en un comparador para generar PWM. Fija el <b>ciclo de trabajo</b> D, la fracción de cada ciclo en que la salida está en alto.¦El triángulo pasa el mismo tiempo en cada nivel de −10 V a +10 V, un rango de 20 V. Vc = +5 V está 15 V por encima del fondo, así que D = (Vc + 10) ÷ 20 = (5 + 10) ÷ 20 = 15 ÷ 20 = 0.75 = 75 %.
2¦Control para 25 %¦Con el mismo triángulo de <b>±10 V</b>, ¿qué tensión de control <b>Vc</b> da un ciclo de trabajo del <b>25 %</b>?¦Despeja D = (Vc + 10) ÷ 20 como Vc = 20D − 10 = 20 × 0.25 − 10 = 5 − 10 = −5 V. Un Vc negativo queda por debajo del centro del triángulo, así que la salida está en alto menos de la mitad de cada ciclo.
3¦Salida media¦La salida del comparador oscila entre sus raíles, <b>+14 V</b> y <b>−14 V</b>. Con un ciclo de trabajo del <b>75 %</b>, fija la tensión <b>media</b> de salida.¦Media = 14 × D + (−14) × (1 − D) = 14 × (2D − 1) = 14 × (2 × 0.75 − 1) = 14 × 0.5 = +7 V.
4¦Tiempo encendido¦El triángulo funciona a <b>1 kHz</b> y el ciclo de trabajo es del <b>30 %</b>. Fija el <b>tiempo encendido</b>, cuánto tiempo permanece alta la salida en cada ciclo, en ms.¦Periodo T = 1 ÷ f = 1 ÷ 1000 = 0.001 s = 1 ms. Tiempo encendido = D × T = 0.3 × 1 ms = 0.3 ms, y la salida está en bajo los otros 0.7 ms.
5¦El comparador¦En este circuito la tensión de control <b>Vc</b> va a la entrada <b>+</b> del comparador y el triángulo a su entrada <b>−</b>. ¿Cuándo está alta la salida?¦La salida de un comparador sube siempre que su entrada + está por encima de su entrada −. Aquí + es Vc, así que la salida está alta mientras Vc está por encima del triángulo: con Vc = 0 V eso es (0 + 10) ÷ 20 = 50 % de cada ciclo, aunque Vc no sea positivo.
6¦Frecuencia¦El triángulo funciona a <b>1 kHz</b>. ¿Qué le pasa a la frecuencia del PWM si <b>Vc</b> sube de <b>0 V</b> a <b>+4 V</b>?¦Cada ciclo del triángulo cruza Vc una vez bajando y otra subiendo, así que hay un pulso por ciclo: entra 1 kHz y sale 1 kHz. Subir Vc solo ensancha cada pulso, de (0 + 10) ÷ 20 = 50 % a (4 + 10) ÷ 20 = 70 %.
7¦¿Por qué PWM?¦Un transistor conmutado por PWM <b>atenúa un LED</b> o <b>ralentiza un motor pequeño</b>. ¿Por qué se pierde tan poca potencia?¦La potencia perdida en el interruptor es V × I. Totalmente encendido, con 2 A a través de 0.05 Ω, pierde 2 × 2 × 0.05 = 0.2 W; totalmente apagado no circula corriente, así que pierde 0 W. Una resistencia que cayera 6 V con 2 A desperdiciaría 6 × 2 = 12 W como calor.
8¦Filtrar a continua¦Una señal PWM de <b>0–12 V</b> con un ciclo de trabajo del <b>25 %</b> pasa por un <b>filtro pasa bajos</b> RC. Fija la tensión estable a la salida del filtro.¦El condensador suaviza los pulsos rápidos y deja pasar solo su media: 12 × 0.25 + 0 × 0.75 = 3 V. Un filtro más lento (un R × C mayor) deja menos rizado sobre los 3 V.
`);
LABELS('es', `
duty cycle (%)¦ciclo de trabajo (%)
control voltage (V)¦tensión de control (V)
average output (V)¦salida media (V)
on-time (ms)¦tiempo encendido (ms)
output voltage (V)¦tensión de salida (V)
While the triangle is above Vc¦Mientras el triángulo está sobre Vc
While Vc is above the triangle¦Mientras Vc está sobre el triángulo
Only at the peak of the triangle¦Solo en el pico del triángulo
Whenever Vc is a positive voltage¦Siempre que Vc sea una tensión positiva
It rises, because Vc is higher¦Sube, porque Vc es mayor
It falls, as the pulses get wider¦Baja, porque los pulsos se ensanchan
It doubles to 2 kHz with the voltage¦Se duplica a 2 kHz con la tensión
It stays 1 kHz: the triangle sets it¦Sigue en 1 kHz: la fija el triángulo
The switch is only fully on or off¦El interruptor está del todo encendido o apagado
A resistor drops the extra voltage¦Una resistencia absorbe la tensión sobrante
The load cools down between pulses¦La carga se enfría entre pulsos
Fast pulses make the wires lossless¦Los pulsos rápidos eliminan pérdidas en los cables
triangle¦triángulo
output¦salida
comparator¦comparador
switch¦interruptor
low-pass filter¦filtro pasa bajos
`);
