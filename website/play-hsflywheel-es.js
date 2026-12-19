/* Physics game hsflywheel (H116, flywheel and springs): play-screen text in Spanish. */
PLAY('es', `
@hsflywheel
h¦Convierte primero las rpm en rad/s (× 2π ÷ 60). Halla I según la forma de la rueda antes de usar ½Iω². Cuando los muelles pasan su energía a la rueda, iguala ½Iω² a la energía del muelle y despeja ω.
1¦Energía del disco¦Un volante de disco macizo tiene masa <b>20 kg</b> y radio <b>0.3 m</b>, y gira a <b>ω = 50 rad/s</b>. Con <b>I = ½mr²</b>, fija la energía cinética que guarda.¦I = ½mr² = ½ × 20 × 0.3² = ½ × 20 × 0.09 = 0.9 kg·m². EC = ½Iω² = ½ × 0.9 × 50² = 0.45 × 2500 = 1125 J.
2¦De rpm a rad/s¦Un volante gira a <b>300 rpm</b> (vueltas por minuto). Fija su velocidad angular <b>ω</b> en rad/s (π ≈ 3.14).¦300 rpm ÷ 60 = 5 vueltas cada segundo, y cada vuelta son 2π rad, así que ω = 2π × 5 = 10π ≈ 10 × 3.14 = 31.4 rad/s.
3¦Energía del muelle¦La rueda se mece entre dos muelles. Cada muelle tiene rigidez <b>k = 2000 N/m</b>, y al final de una oscilación un muelle está estirado <b>0.15 m</b>. Fija la energía que guarda ese muelle, <b>½kx²</b>.¦E = ½kx² = ½ × 2000 × 0.15² = 1000 × 0.0225 = 22.5 J. Estirarlo el doble guardaría cuatro veces más.
4¦De los muelles a la rueda¦Al final de una oscilación la rueda queda quieta un instante y los muelles guardan <b>20 J</b>. La rueda es una llanta de masa <b>2.5 kg</b> y radio <b>0.2 m</b> (I = mr²). En el centro de la oscilación los muelles están relajados. Fija ahí la <b>ω</b> de la rueda.¦I = mr² = 2.5 × 0.2² = 0.1 kg·m². Los 20 J están ahora en la rueda: ½ × 0.1 × ω² = 20, así que ω² = 400 y ω = 20 rad/s.
5¦Periodo del vaivén¦Un volante con <b>I = 0.25 kg·m²</b> se mece entre sus muelles, que dan una rigidez de torsión <b>κ = 1 N·m/rad</b>. Fija el tiempo de un vaivén completo, <b>T = 2π√(I/κ)</b> (π ≈ 3.14).¦T = 2π√(I/κ) = 2π√(0.25 ÷ 1) = 2π × 0.5 = π ≈ 3.14 s. Una rueda más pesada o muelles más blandos darían un periodo más largo.
6¦¿Llanta o disco?¦Dos volantes tienen cada uno masa <b>10 kg</b> y radio <b>0.5 m</b> y giran a la <b>misma velocidad</b>. Uno es un disco macizo; el otro tiene casi toda su masa en una llanta pesada. ¿Por qué la rueda de llanta guarda más energía?¦Disco: I = ½mr² = ½ × 10 × 0.5² = 1.25 kg·m². Llanta: I = mr² = 10 × 0.5² = 2.5 kg·m², el doble. Con la misma ω, ½Iω² es el doble, porque la masa lejos del eje se mueve más rápido (v = ωr).
7¦Pérdidas por rozamiento¦La rueda y los muelles empiezan con <b>50 J</b>. El rozamiento del cojinete se lleva el <b>20 %</b> de la energía que queda en cada oscilación. Fija la energía que queda tras <b>3 oscilaciones</b>.¦Cada oscilación conserva el 80 %: 50 × 0.8 = 40 J, 40 × 0.8 = 32 J, 32 × 0.8 = 25.6 J. Quedan 50 × 0.8³ = 25.6 J; el resto se ha vuelto calor en el cojinete y los muelles.
8¦El volante trabajando¦Un autobús urbano para y arranca todo el día. Los ingenieros montan un <b>volante</b> pesado que gira en una caja sellada. ¿Qué hace por el autobús?¦Cuando el autobús frena, el volante se acelera y recoge la energía (½Iω² crece); cuando el autobús arranca, el volante se frena y la devuelve, así que se quema menos combustible. Añade masa, no guarda carga y no fabrica combustible.
`);
LABELS('es', `
energy (J)¦energía (J)
angular speed (rad/s)¦velocidad angular (rad/s)
period (s)¦periodo (s)
It is heavier than the disc¦Pesa más que el disco
It spins faster at the same rpm¦Gira más rápido con las mismas rpm
Its mass is farther out, so I is bigger¦Su masa está más lejos: I es mayor
Its rim meets less air drag¦Su llanta roza menos con el aire
Makes the bus lighter, so it brakes sooner¦Aligera el autobús y frena antes
Stores braking energy and gives it back¦Guarda la energía de frenado y la devuelve
Turns the heat of the brakes into fuel¦Convierte el calor de los frenos en combustible
Stores electric charge in its spinning rim¦Guarda carga eléctrica en su llanta
`);
