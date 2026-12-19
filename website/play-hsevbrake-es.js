/* Real-world game hsevbrake (H105, EV brakes): play-screen text in Spanish. */
PLAY('es', `
@hsevbrake
h¦Trabaja en unidades SI: kg, m/s, m², J. 1 cm² = 0.0001 m², 1 kJ = 1000 J y 1 kWh = 3 600 000 J. Eleva la velocidad al cuadrado antes de dividir entre dos.
1¦Energía cinética¦Un coche eléctrico de <b>1600 kg</b> circula a <b>20 m/s</b> (72 km/h). ¿Cuánta energía cinética deben quitarle los frenos para detenerlo? Ponla en kJ.¦KE = ½mv² = ½ × 1600 × 20² = ½ × 1600 × 400 = 320 000 J = 320 kJ. Si olvidas elevar la velocidad al cuadrado obtienes solo 16 kJ.
2¦Energía recuperada¦Al frenar desde 20 m/s, el coche tiene <b>320 kJ</b> de energía cinética. El motor lo frena actuando como generador y el <b>60 %</b> de esa energía queda guardada en la batería. ¿Cuánta energía se recupera, en kJ?¦Energía recuperada = 0.60 × 320 kJ = 192 kJ. En unidades de batería son 192 000 ÷ 3 600 000 ≈ 0.053 kWh. El otro 40 % (128 kJ) se pierde como calor en el motor, el inversor y la batería.
3¦Frenada de emergencia¦En una frenada de emergencia desde <b>20 m/s</b> a <b>8 m/s²</b>, el coche de 1600 kg necesita F = ma = <b>12 800 N</b>, así que al principio los frenos deben absorber P = Fv = <b>256 kW</b>. El motor puede regenerar como mucho unos <b>60 kW</b>, y tras una larga bajada la batería está llena. ¿Por qué los frenos hidráulicos deben hacer la mayor parte del trabajo?¦El motor y el inversor solo admiten unos 60 kW, mucho menos que los 256 kW de una frenada fuerte, y una batería llena no puede aceptar más carga. Por eso el coche combina: la regeneración toma lo que puede y los frenos de fricción convierten el resto en calor en los discos.
4¦Pascal en los conductos de freno¦El pedal y el servofreno empujan el pistón de la bomba de freno con <b>400 N</b>. Su área es <b>4 cm²</b>. El líquido de frenos lleva la misma presión a un pistón de pinza de <b>20 cm²</b>. ¿Con qué fuerza aprieta ese pistón la pastilla, en N?¦p = F ÷ A = 400 ÷ 0.0004 m² = 1 000 000 Pa = 1 MPa. F = p × A = 1 000 000 × 0.0020 = 2000 N: 5 veces el área da 5 veces la fuerza (y el pistón se mueve 5 veces menos).
5¦Distancia de frenado¦El coche va a <b>20 m/s</b> cuando el conductor frena fuerte, y los frenos combinados lo desaceleran a <b>8 m/s²</b>. Pon la distancia de frenado en metros (sin contar el tiempo de reacción).¦s = v² ÷ (2a) = 20² ÷ (2 × 8) = 400 ÷ 16 = 25 m. El doble de velocidad necesitaría 4 veces la distancia: 100 m.
6¦Sensor de velocidad de rueda del ABS¦Cada rueda tiene una rueda fónica de <b>48 dientes</b>, y el sensor del ABS cuenta <b>800 pulsos por segundo</b> al pasar los dientes. El radio de la rueda es <b>0.3 m</b>. ¿A qué velocidad se mueve este neumático sobre la carretera, en m/s (π ≈ 3.14)?¦800 ÷ 48 ≈ 16.67 vueltas por segundo (1000 rpm). v = 2πr × vueltas por segundo = 2 × 3.14 × 0.3 × 16.67 ≈ 31.4 m/s (unos 113 km/h). La ECU compara las cuatro ruedas: una que frena mucho más rápido que las demás está a punto de bloquearse.
7¦Por qué pulsa el ABS¦En una carretera mojada el conductor pisa el freno a fondo. La unidad ABS ve que una rueda se frena mucho más rápido que el coche, así que <b>afloja y vuelve a aplicar</b> la presión de freno de esa rueda muchas veces por segundo. ¿Por qué?¦Un neumático que sigue rodando usa rozamiento estático, que es mayor que el rozamiento de deslizamiento de un neumático bloqueado que patina, y una rueda delantera que rueda aún puede girar el coche para esquivar un peligro. El ABS mantiene cada rueda cerca del bloqueo sin dejar que se bloquee.
8¦Discos calientes¦En una frenada de emergencia desde 20 m/s, el <b>80 %</b> de los <b>320 kJ</b> del coche va a los frenos de fricción, repartido por igual entre <b>4 discos</b>. Cada disco de acero tiene una masa de <b>8 kg</b> y <b>c = 500 J/kg°C</b>. ¿Cuántos °C se calienta cada disco?¦Calor en los discos = 0.80 × 320 kJ = 256 kJ, así que cada disco recibe 256 ÷ 4 = 64 kJ. ΔT = Q ÷ (mc) = 64 000 ÷ (8 × 500) = 64 000 ÷ 4000 = 16 °C. Las frenadas fuertes repetidas se suman, por eso los discos son ventilados y perforados.
`);
LABELS('es', `
kinetic energy (kJ)¦energía cinética (kJ)
energy recovered (kJ)¦energía recuperada (kJ)
caliper force (N)¦fuerza en la pinza (N)
stopping distance (m)¦distancia de frenado (m)
wheel speed (m/s)¦velocidad de la rueda (m/s)
temperature rise (°C)¦aumento de temperatura (°C)
Regen would lock the wheels¦La regeneración bloquearía las ruedas
The discs store the energy for later¦Los discos guardan la energía para luego
Regen power is capped; a full battery takes none¦La potencia de regeneración es limitada; una batería llena no admite nada
Regen only works below 5 m/s¦La regeneración solo funciona por debajo de 5 m/s
Pulsing cools the brake discs¦Los pulsos enfrían los discos de freno
A rolling tyre grips more and still steers¦Un neumático que rueda agarra más y aún gira
A locked wheel always stops sooner¦Una rueda bloqueada siempre frena antes
It sends more energy to the battery¦Envía más energía a la batería
motor¦motor
battery¦batería
disc¦disco
discs¦discos
brake pedal¦pedal de freno
master cylinder¦bomba de freno
ABS unit¦unidad ABS
caliper¦pinza
pad¦pastilla
tone ring¦rueda fónica
sensor¦sensor
car speed¦velocidad del coche
wheel speed¦velocidad de la rueda
regen¦regeneración
`);
