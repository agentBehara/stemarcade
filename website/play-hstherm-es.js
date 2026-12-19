/* High-school physics game hstherm (H79, thermistors and varistors): play-screen text in Spanish. */
PLAY('es', `
@hstherm
h¦Primero decide qué es la pieza: PTC (R sube con el calor), NTC (R baja con el calor) o varistor (R depende de la tensión). Luego escribe la fórmula y convierte unidades: kΩ en las dos partes del divisor, μs a s, y la tensión de pico para una sobretensión.
1¦Encuentra el PTC¦En un esquema, un termistor es una caja de resistencia cruzada por una línea quebrada y marcada <b>+t°</b> o <b>−t°</b>. ¿Qué símbolo es un <b>termistor PTC</b>, cuya resistencia <b>sube</b> al calentarse?¦+t° significa coeficiente de temperatura positivo: R sube cuando T sube, así que D es el PTC. A (−t°) es un NTC, B es una resistencia normal y C, marcado U, es un varistor, cuya resistencia depende de la tensión.
2¦Sensor PTC¦Un sensor PTC tiene <b>R₀ = 100 Ω</b> a <b>20 °C</b> y <b>α = 0.004 /°C</b>. Se sumerge en agua a <b>70 °C</b>. ¿Cuál es ahora su resistencia?¦ΔT = 70 − 20 = 50 °C, así que R = 100 × (1 + 0.004 × 50) = 100 × 1.2 = 120 Ω. Su resistencia subió un 20% al calentarse.
3¦Divisor con NTC¦Un termistor NTC sigue la gráfica. Está debajo de una resistencia fija de <b>2.4 kΩ</b> conectada a una fuente de <b>12 V</b>. A <b>50 °C</b>, ¿qué tensión hay en el termistor?¦La gráfica da R = 3.6 kΩ a 50 °C. V = 12 × 3.6 ÷ (2.4 + 3.6) = 12 × 3.6 ÷ 6 = 7.2 V; si se calienta más, su parte de los 12 V baja.
4¦Pico al encender¦Al encender, el condensador vacío de una fuente de alimentación actúa casi como un cortocircuito. Un NTC frío de <b>5 Ω</b> en serie limita el pico. La red de <b>230 V</b> llega a unos <b>325 V</b> de pico. ¿Cuál es la mayor corriente al encender?¦I = V ÷ R = 325 ÷ 5 = 65 A. En pocos segundos el NTC se calienta hasta unos 0.5 Ω, así que con una carga de 2 A solo pierde 2² × 0.5 = 2 W.
5¦Polifusible¦Un <b>polifusible</b> (un fusible rearmable PTC) protege un puerto USB. Un <b>cortocircuito</b> lo calienta, su resistencia se dispara y la corriente cae a un hilo. ¿Qué pasa cuando se quita el corto y la alimentación queda <b>apagada un minuto</b>?¦La corriente de fallo calentó el polímero, que se dilató y rompió sus caminos de carbono conductores. Apagado, se enfría, los caminos se vuelven a unir y su resistencia baja de nuevo a unos 0.1 Ω, así que el puerto vuelve a funcionar sin cambiar nada.
6¦¿Dónde va?¦Un <b>varistor</b> (MOV) debe proteger un televisor de los <b>picos de tensión</b> de la red. Ya hay un <b>fusible</b> en el cable de fase. ¿Dónde se debe conectar el varistor?¦Un varistor casi no deja pasar corriente por debajo de su tensión de recorte y conduce mucho durante un pico, así que entre fase y neutro desvía el pico lejos del televisor; si alguna vez falla en corto, el fusible se funde. El cableado de red solo lo instalan electricistas cualificados.
7¦Elige el valor¦Eliges un varistor para una regleta de red de <b>230 V AC</b>. ¿Qué <b>tensión AC continua</b> nominal debe tener?¦La red puede subir un 10%, hasta unos 253 V, así que una pieza de 230 V conduciría y se sobrecalentaría; 275 V AC queda justo por encima y aun así recorta pronto los picos. Una pieza de 12 V cortocircuitaría la red y una de 1000 V dejaría pasar grandes picos.
8¦Energía del pico¦Una sobretensión llega a una regleta. Su varistor recorta el pico a <b>700 V</b> mientras pasan <b>100 A</b> por él durante <b>20 μs</b>. ¿Cuánta <b>energía</b> absorbe?¦E = V × I × t = 700 × 100 × 0.00002 = 1.4 J. Cada pico envejece un poco el varistor, por eso un protector que ha recibido muchos golpes se sustituye.
`);
LABELS('es', `
Symbol A¦Símbolo A
Symbol B¦Símbolo B
Symbol C¦Símbolo C
Symbol D¦Símbolo D
It must be replaced, like a blown glass fuse¦Hay que cambiarlo, como un fusible de vidrio fundido
It cools, its resistance falls and the port works again¦Se enfría, su resistencia baja y el puerto vuelve a funcionar
It works again only after a reset button is pressed¦Solo vuelve a funcionar si se pulsa un botón de reinicio
Its resistance stays high for ever¦Su resistencia queda alta para siempre
In series in the live wire, after the fuse¦En serie en la fase, después del fusible
Across live and neutral, after the fuse¦Entre fase y neutro, después del fusible
In series in the neutral wire¦En serie en el neutro
Across the fuse, in parallel with it¦Sobre el fusible, en paralelo con él
resistance (Ω)¦resistencia (Ω)
voltage across thermistor (V)¦tensión en el termistor (V)
surge current (A)¦corriente de pico (A)
energy (J)¦energía (J)
water¦agua
temperature (°C)¦temperatura (°C)
mains¦red
cold¦frío
hot¦caliente
power supply¦fuente de alimentación
empty capacitor¦condensador vacío
peak¦pico
USB port¦puerto USB
polyfuse¦polifusible
gadget¦aparato
short circuit¦cortocircuito
fuse¦fusible
live¦fase
neutral¦neutro
TV¦televisor
spike¦pico
varistor¦varistor
appliance¦aparato
clamping voltage¦tensión de recorte
current¦corriente
time¦tiempo
energy absorbed¦energía absorbida
`);
