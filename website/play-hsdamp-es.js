/* Physics game hsdamp (H161, damping and resonance): play-screen text in Spanish. */
PLAY('es', `
@hsdamp
h¦Calcula primero ω = √(k/m), con k en N/m y m en kg, y deja las longitudes en metros. Para el amortiguamiento, cuenta cuántos tiempos de reducción a la mitad caben en el tiempo y divide entre dos esas veces.
1¦Frecuencia natural¦Una masa de <b>0.5 kg</b> cuelga de un muelle de rigidez <b>k = 50 N/m</b>. Ajusta su frecuencia angular natural <b>ω = √(k/m)</b>.¦ω = √(k/m) = √(50 ÷ 0.5) = √100 = 10 rad/s. Es decir, f = ω ÷ 2π ≈ 1.6 oscilaciones por segundo, sea cual sea la amplitud.
2¦Rapidez máxima¦Se baja la masa <b>0.2 m</b> por debajo de su posición de reposo y se suelta, así que A = 0.2 m y <b>ω = 10 rad/s</b>. Ajusta su rapidez máxima <b>v_max = ωA</b>.¦v_max = ωA = 10 × 0.2 = 2 m/s, cada vez que la masa pasa por la posición de reposo, donde la fuerza neta sobre ella es cero.
3¦Rapidez en un punto¦Con <b>A = 0.2 m</b> y <b>ω = 10 rad/s</b>, ¿qué tan rápido se mueve la masa al pasar por <b>x = 0.12 m</b> de la posición de reposo?¦v = ω√(A² − x²) = 10 × √(0.04 − 0.0144) = 10 × √0.0256 = 10 × 0.16 = 1.6 m/s, más despacio que en la posición de reposo.
4¦Aceleración máxima¦La misma masa (<b>A = 0.2 m</b>, <b>ω = 10 rad/s</b>) se detiene un instante en el punto más bajo. Ajusta su aceleración máxima <b>a_max = ω²A</b>.¦a_max = ω²A = 10² × 0.2 = 100 × 0.2 = 20 m/s², unos 2 g, en los puntos de retorno, donde la fuerza neta es mayor. En la posición de reposo a = 0.
5¦Se va apagando¦Ahora la masa oscila dentro de un recipiente con <b>aceite</b>. Su amplitud empieza en <b>20 cm</b> y <b>se reduce a la mitad cada 3 s</b>. Ajusta la amplitud a los <b>9 s</b>.¦9 s son 9 ÷ 3 = 3 reducciones a la mitad: 20 → 10 → 5 → 2.5 cm, así que A = 20 ÷ 2³ = 20 ÷ 8 = 2.5 cm. El aceite convierte la energía en calor; el periodo casi no cambia.
6¦Empujar un columpio¦Empujas a un niño en un columpio, siempre con empujones del <b>mismo tamaño</b>. ¿Con qué frecuencia debes empujar para que suba <b>lo más alto</b>?¦Empujar una vez por oscilación, al ritmo de su frecuencia natural, añade energía en cada ciclo y la amplitud sigue creciendo: resonancia. Con otros ritmos, muchos empujones encuentran el columpio viniendo en sentido contrario y le quitan energía.
7¦El amortiguamiento y el pico¦Un motor sacude el extremo superior de un muelle con frecuencia f. La gráfica muestra la amplitud con <b>amortiguamiento ligero</b>: un pico alto cerca de la frecuencia natural <b>f₀</b>. Con un <b>amortiguamiento mayor</b>, ¿cómo cambia el pico?¦El amortiguamiento quita energía en cada ciclo, así que la amplitud no puede crecer tanto: el pico es más bajo. La respuesta se reparte en una banda de frecuencias más ancha y el pico se desplaza un poco por debajo de f₀. Los amortiguadores dominan la resonancia en puentes, edificios y máquinas.
8¦Amortiguadores¦Cada rueda de un coche tiene un muelle y un <b>amortiguador</b>, un pistón que se mueve dentro de aceite. Los ingenieros ajustan el amortiguamiento cerca del <b>amortiguamiento crítico</b>. ¿Por qué?¦Con poco amortiguamiento el coche botaría arriba y abajo varias veces tras cada bache; con muchísimo volvería despacio y transmitiría los golpes. Cerca del crítico vuelve al reposo en el menor tiempo sin pasarse, y el aceite convierte la energía en calor.
`);
LABELS('es', `
animation slowed down¦animación ralentizada
oil¦aceite
motor¦motor
spring¦muelle
shock absorber¦amortiguador
light damping¦amortiguamiento ligero
angular frequency ω (rad/s)¦frecuencia angular ω (rad/s)
greatest speed v_max (m/s)¦rapidez máxima v_max (m/s)
speed at x = 0.12 m (m/s)¦rapidez en x = 0.12 m (m/s)
acceleration a_max (m/s²)¦aceleración a_max (m/s²)
amplitude after 9 s (cm)¦amplitud a los 9 s (cm)
As often as you can, many times a swing¦Lo más seguido posible, muchas veces por vaivén
At its natural frequency, in step with it¦A su frecuencia natural, a su ritmo
At random moments, whenever ready¦En momentos al azar, cuando puedas
Any rate: only the push size matters¦Da igual: solo importa la fuerza
Higher and narrower, still at f₀¦Más alto y estrecho, aún en f₀
Same height, moved well above f₀¦Igual de alto, muy por encima de f₀
Lower and wider, a little below f₀¦Más bajo y ancho, algo por debajo de f₀
No change: damping only slows free swings¦No cambia: solo frena oscilaciones libres
The body keeps bouncing, for a softer ride¦La carrocería sigue botando, más suave
It makes the natural frequency match the bumps¦Su frecuencia natural iguala la de los baches
The oil stores bump energy to give back later¦El aceite guarda la energía para devolverla
The body settles fastest without bouncing¦La carrocería se asienta antes y sin botar
`);
