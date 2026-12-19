/* Real-world game spbbbat (H173, bat-ball collision): play-screen text in Spanish. */
PLAY('es', `
@spbbbat
h¦Elige un sentido como positivo. Una pelota que se da la vuelta cambia su velocidad en la rapidez de llegada más la de salida. Impulso = fuerza media × tiempo de contacto.
1¦Momento de la pelota¦Una pelota de béisbol de <b>0.145 kg</b> vuela hacia el bate a <b>40 m/s</b>. Halla su cantidad de movimiento <b>p = mv</b>.¦p = mv = 0.145 × 40 = 5.8 kg·m/s, dirigida hacia el bateador.
2¦Darle la vuelta¦Una pelota de <b>0.15 kg</b> llega a <b>40 m/s</b> y sale del bate a <b>50 m/s</b> en sentido contrario. Halla el impulso del bate (el cambio de cantidad de movimiento).¦Toma como positivo el sentido de salida: Δp = 0.15 × 50 − 0.15 × (−40) = 7.5 + 6 = 13.5 N·s. Las rapideces se suman porque la pelota se da la vuelta.
3¦Fuerza de contacto¦Ese impulso de <b>13.5 N·s</b> se da en un contacto que dura solo <b>0.001 s</b>. ¿Qué fuerza media ejerce el bate sobre la pelota?¦F = J ÷ Δt = 13.5 ÷ 0.001 = 13 500 N, más o menos el peso de un coche de 1350 kg, pero solo durante una milésima de segundo.
4¦El punto dulce¦Cuando un bateador golpea la pelota en el <b>punto dulce</b> del barril, las manos casi no sienten nada y la pelota vuela más lejos. ¿Por qué?¦En el punto dulce el bate apenas empieza a vibrar, así que se pierde poca energía sacudiendo el bate y las manos, y más vuelve a la pelota. La punta se mueve más rápido, pero un golpe ahí hace vibrar el bate.
5¦Elasticidad¦En una prueba de laboratorio la pelota llega a <b>40 m/s</b> mientras el bate se mueve hacia ella a <b>30 m/s</b>. Tras el golpe se separan a <b>35 m/s</b>. Halla e = rapidez de separación ÷ rapidez de acercamiento.¦Se mueven uno hacia el otro, así que la rapidez de acercamiento es 40 + 30 = 70 m/s. e = 35 ÷ 70 = 0.5: vuelve la mitad de la rapidez relativa.
6¦Velocidad de salida¦Una regla de las pruebas de bates: <b>velocidad de salida ≈ 0.2 × velocidad del lanzamiento + 1.2 × velocidad del bate</b>. El lanzamiento llega a <b>40 m/s</b> y el bate se mueve a <b>30 m/s</b>. Halla la velocidad de salida.¦0.2 × 40 + 1.2 × 30 = 8 + 36 = 44 m/s, unos 158 km/h al salir del bate.
7¦Swing más rápido¦El mismo lanzamiento a <b>40 m/s</b>, pero ahora el bateador hace el swing a <b>35 m/s</b>. Usa la misma regla para hallar la nueva velocidad de salida.¦0.2 × 40 + 1.2 × 35 = 8 + 42 = 50 m/s: 6 m/s más con solo 5 m/s más de velocidad del bate.
8¦¿Dónde ganar 5 m/s?¦Un entrenador puede sumar <b>5 m/s</b> a la velocidad del bate o a la del lanzamiento. Con <b>salida ≈ 0.2 × lanzamiento + 1.2 × bate</b>, ¿qué aumenta más la velocidad de salida?¦Bate: 1.2 × 5 = 6 m/s más. Lanzamiento: 0.2 × 5 = 1 m/s más. El propio swing del bateador cuenta seis veces más.
`);
LABELS('es', `
slow motion¦cámara lenta
force on the ball¦fuerza sobre la pelota
average force (N)¦fuerza media (N)
sweet spot¦punto dulce
drop test¦prueba de caída
pitch speed¦velocidad del lanzamiento
bat speed¦velocidad del bate
momentum (kg·m/s)¦cantidad de movimiento (kg·m/s)
impulse (N·s)¦impulso (N·s)
restitution e¦restitución e
exit speed (m/s)¦velocidad de salida (m/s)
Least vibration, so more energy to the ball¦Vibra menos: más energía a la pelota
It is the heaviest and thickest part of the bat¦Es la parte más pesada y gruesa del bate
It is the fastest-moving point of the bat¦Es el punto del bate que se mueve más rápido
The ball stays in contact with the bat longer there¦Ahí la pelota está más tiempo en contacto con el bate
5 m/s more bat speed¦5 m/s más de velocidad del bate
5 m/s more pitch speed¦5 m/s más de velocidad del lanzamiento
Both add the same amount¦Ambas suman lo mismo
Neither changes the exit speed¦Ninguna cambia la velocidad de salida
`);
