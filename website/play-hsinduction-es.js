/* Real-world game hsinduction (H129, induction cooktop): play-screen text in Spanish. Unreviewed translation. */
PLAY('es', `
@hsinduction
h¦T = 1 ÷ f, y 1 s = 1 000 000 µs. En Q = mcΔT usa el aumento de temperatura, no la temperatura final. Solo η × P calienta el agua, y la energía consumida = energía útil ÷ η. En P = I²R eleva primero la corriente al cuadrado.
1¦Frecuencia de la bobina¦La electrónica alimenta la bobina con una corriente alterna de <b>25 kHz</b> (25 000 ciclos cada segundo). Fija el <b>periodo</b> de un ciclo en microsegundos (1 µs = 0.000001 s).¦T = 1 ÷ f = 1 ÷ 25 000 = 0.00004 s, y 0.00004 × 1 000 000 = 40 µs. El campo invierte su sentido dos veces en cada ciclo de 40 µs.
2¦¿Por qué tan rápido?¦La corriente de la bobina alterna a <b>25 kHz</b>, por encima de <b>20 kHz</b>. ¿Por qué los diseñadores eligen una frecuencia superior a 20 kHz?¦Las personas oyen hasta unos 20 kHz, así que las piezas que vibran a 25 kHz no producen un zumbido audible. La tensión inducida depende de lo rápido que cambia el campo, así que una frecuencia mayor también induce más corriente en la olla.
3¦Calienta el agua¦La olla contiene <b>2 kg</b> de agua a <b>20 °C</b>, que debe llegar a <b>100 °C</b>. El agua tiene <b>c = 4200 J/(kg·K)</b>. Fija la energía que debe ganar el agua, en kJ.¦Q = mcΔT = 2 × 4200 × (100 − 20) = 2 × 4200 × 80 = 672 000 J = 672 kJ. Usar 100 °C en lugar del aumento de 80 °C daría demasiado.
4¦Tiempo de calentamiento¦La placa consume <b>2 kW</b>, y el <b>90 %</b> termina en el agua. ¿Cuánto tarda en dar al agua <b>672 kJ</b>? Fija el tiempo al segundo más cercano.¦Potencia útil = 0.9 × 2000 = 1800 W. t = Q ÷ P = 672 000 ÷ 1800 ≈ 373.3 s, o sea unos 373 s, algo más de 6 minutos.
5¦Cocina de gas¦Una cocina de gas pasa a la olla solo cerca del <b>40 %</b> de la energía de su llama; el resto calienta el aire de alrededor. ¿Cuánta energía de gas debe quemarse para dar a esa misma agua <b>672 kJ</b>?¦Energía consumida = energía útil ÷ rendimiento = 672 ÷ 0.4 = 1680 kJ, 2.5 veces los 672 kJ útiles. La placa de inducción necesita solo 672 ÷ 0.9 ≈ 747 kJ.
6¦¿Qué olla?¦Pruebas cuatro recipientes distintos en la <b>misma placa de inducción corriente</b>. ¿Cuál se calienta bien?¦El acero y el hierro fundido conducen y son magnéticos, así que el campo se concentra en una capa fina de la base, cuya resistencia es bastante alta, y las corrientes de Foucault la calientan mucho. El vidrio y el barro no conducen nada, y el aluminio simple no es magnético y tiene tan poca resistencia que una placa corriente apenas lo calienta.
7¦Calor por corrientes de Foucault¦El campo variable impulsa una corriente de Foucault de unos <b>200 A</b> alrededor de la base de la olla, cuya resistencia a ella es <b>0.02 Ω</b>. Fija la potencia de calentamiento P = I²R en vatios.¦P = I²R = 200² × 0.02 = 40 000 × 0.02 = 800 W. Solo se inducen unos pocos voltios, pero la base es una espira metálica gruesa con una resistencia diminuta, así que la corriente es grande.
8¦Vidrio que no quema¦Al freír, la base de la olla llega a unos <b>200 °C</b>, pero el vidrio a unos centímetros de la olla sigue mucho más frío. ¿Por qué el campo de la bobina calienta la olla y no el vidrio?¦El vidrio es un aislante eléctrico, así que el campo variable no impulsa corriente en él y allí P = I²R es cero. El campo atraviesa el vidrio; el vidrio solo se calienta por la olla caliente apoyada encima.
`);
LABELS('es', `
coil period (µs)¦periodo de la bobina (µs)
heat for the water (kJ)¦calor para el agua (kJ)
heating time (s)¦tiempo de calentamiento (s)
gas energy burned (kJ)¦energía de gas quemada (kJ)
heating power in the pan (W)¦potencia de calor en la olla (W)
The glass only lets fast fields pass through¦El vidrio solo deja pasar campos rápidos
Silent to us, and faster change induces more¦No la oímos, y un cambio más rápido induce más
It heats the water directly, like a microwave¦Calienta el agua directamente, como un microondas
A higher frequency uses less electricity¦Una frecuencia mayor gasta menos electricidad
A heat-proof glass bowl¦Un bol de vidrio resistente al calor
A plain aluminium pan¦Una olla de aluminio simple
A cast-iron or steel pan¦Una olla de hierro fundido o acero
A clay pot with a thick base¦Una olla de barro de base gruesa
The magnetic field cannot pass through glass¦El campo magnético no atraviesa el vidrio
A fan blows cold air across the glass top¦Un ventilador sopla aire frío sobre el vidrio
Glass reflects the field back to the coil¦El vidrio refleja el campo hacia la bobina
Glass does not conduct, so no current flows¦El vidrio no conduce: no circula corriente
glass top¦placa de vidrio
induction coil¦bobina de inducción
eddy currents¦corrientes de Foucault
coil current¦corriente de la bobina
gas flame¦llama de gas
heat lost¦calor perdido
pan base¦base de la olla
pan base, seen from above¦base de la olla, vista desde arriba
`);
