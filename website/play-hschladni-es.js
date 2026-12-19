/* Physics game hschladni (H85, Chladni plates): play-screen text in Spanish. */
PLAY('es', `
@hschladni
h¦Usa v = fλ para velocidades y longitudes de onda, y recuerda que los nodos vecinos están a media longitud de onda. Para un periodo en milisegundos, calcula 1/f en segundos y multiplica por 1000.
1¦Velocidad de la onda en la placa¦Un generador de señales hace vibrar la placa a <b>1200 Hz</b>, y la onda de flexión en la placa tiene una longitud de onda de <b>0.25 m</b>. Ajusta la velocidad de la onda en la placa.¦v = fλ = 1200 × 0.25 = 300 m/s: cada segundo pasan por cualquier punto de la placa 1200 ondas, cada una de 0.25 m de largo.
2¦Sube la frecuencia¦La placa muestra un dibujo nítido a <b>400 Hz</b>. Se sube el generador a <b>1600 Hz</b>, donde la placa vuelve a resonar. ¿Cómo cambia el dibujo de arena?¦Una frecuencia más alta significa una longitud de onda más corta (λ = v ÷ f), y las líneas nodales vecinas están solo a λ/2. Pasar de 400 Hz a 1600 Hz acorta mucho las ondas, así que caben muchas más líneas nodales en la placa, más juntas.
3¦Separación de los nodos¦Vista de lado, la placa que vibra se curva en una onda estacionaria con una longitud de onda de <b>30 cm</b>. ¿A qué distancia están dos líneas nodales vecinas, en cm?¦Una longitud de onda de una onda estacionaria contiene dos lazos, y hay un nodo en cada extremo de cada lazo, así que la separación de los nodos = λ/2 = 30 ÷ 2 = 15 cm.
4¦Por qué se mueve la arena¦La arena esparcida de forma uniforme sobre la placa acaba solo en las <b>líneas nodales</b>, donde la placa no se mueve. ¿Por qué se junta allí?¦Donde la placa sube y baja (los antinodos), los granos salen lanzados al aire una y otra vez y caen en otro sitio. Solo en una línea nodal la placa se queda quieta, así que nada los lanza más y se amontonan allí.
5¦Solo en resonancia¦El generador se barre despacio de <b>200 Hz</b> a <b>2000 Hz</b>. La arena forma un dibujo nítido solo en unas pocas frecuencias y entre ellas solo se agita. ¿Por qué?¦Las ondas rebotan en los bordes de la placa. Solo en una frecuencia natural, cuando las medias longitudes de onda caben justas en la placa, los reflejos se suman en fase y forman una onda estacionaria grande (resonancia). Entre ellas se anulan en parte, la placa apenas se mueve y no se forman líneas nodales claras.
6¦Una vibración¦A <b>1250 Hz</b> la placa sube y baja 1250 veces cada segundo. ¿Cuánto dura una vibración, en milisegundos?¦T = 1/f = 1 ÷ 1250 = 0.0008 s, y 0.0008 × 1000 = 0.8 ms.
7¦Cuenta las líneas¦Una placa redonda muestra este dibujo de arena. Cuenta sus líneas nodales: cada línea recta que cruza toda la placa cuenta <b>una vez</b>, y lo mismo cada anillo.¦Hay 3 líneas rectas por el centro (forman 6 radios, pero cada línea cruza la placa entera) y 2 anillos, así que 3 + 2 = 5 líneas nodales.
8¦Duplica la frecuencia¦A <b>800 Hz</b> la onda en una placa tiene una longitud de onda de <b>0.4 m</b>. La frecuencia se duplica a <b>1600 Hz</b> y la velocidad de la onda no cambia. Ajusta la nueva longitud de onda, en m.¦v = fλ = 800 × 0.4 = 320 m/s. A 1600 Hz, λ = v ÷ f = 320 ÷ 1600 = 0.2 m: duplicar la frecuencia reduce la longitud de onda a la mitad.
`);
LABELS('es', `
signal generator¦generador de señales
nodal line¦línea nodal
sand¦arena
oscilloscope¦osciloscopio
wave speed (m/s)¦velocidad de la onda (m/s)
node spacing (cm)¦separación de nodos (cm)
period (ms)¦periodo (ms)
nodal lines¦líneas nodales
wavelength (m)¦longitud de onda (m)
More nodal lines, closer together¦Más líneas nodales, más juntas
Fewer nodal lines, further apart¦Menos líneas nodales, más separadas
Same pattern, just shaking harder¦El mismo dibujo, solo vibra más fuerte
All the sand slides to the edges¦Toda la arena se va a los bordes
Moving parts toss it; at nodes it rests¦Las partes que se mueven la lanzan; en los nodos reposa
Nodal lines are magnetic and pull it¦Las líneas nodales son magnéticas y la atraen
It rolls downhill into dips in the metal¦Rueda cuesta abajo a hoyos del metal
Air from the vibrator blows it into lines¦El aire del vibrador la sopla en líneas
Only natural frequencies build a standing wave¦Solo las frecuencias naturales forman una onda estacionaria
The vibrator is only loud at those frequencies¦El vibrador solo suena fuerte en esas frecuencias
The sand is too heavy at other frequencies¦La arena pesa demasiado en otras frecuencias
The plate only warms up at those frequencies¦La placa solo se calienta en esas frecuencias
`);
