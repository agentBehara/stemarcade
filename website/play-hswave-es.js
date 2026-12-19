/* High-school physics game hswave (Guitar & Flute Lab, topic H35): play-screen text in Spanish. */
PLAY('es', `
@hswave
h¦Primero halla la rapidez de la onda y luego λ = v/f. Cada lazo de una onda estacionaria mide media longitud de onda; un tubo cerrado por un extremo empieza con un cuarto de longitud de onda. El número de pulsaciones por segundo es la diferencia de las dos frecuencias.
1¦Rapidez en la cuerda¦Una cuerda de guitarra con masa por metro μ = <b>0.4 g/m</b> se tensa con una tensión de <b>64 N</b>. Ajusta la rapidez de las ondas que la recorren.¦μ = 0.4 g/m = 0.0004 kg/m, así que v = √(T/μ) = √(64 ÷ 0.0004) = √160000 = 400 m/s. Una cuerda más tensa o más ligera lleva las ondas más rápido.
2¦Afina la cuerda La¦Las ondas viajan a <b>352 m/s</b> en esta cuerda de guitarra. Presiónala en el lugar justo para que la longitud vibrante L dé la nota La (A), <b>440 Hz</b>, como su fundamental.¦f₁ = v/2L, así que L = v ÷ (2 × f₁) = 352 ÷ (2 × 440) = 352 ÷ 880 = 0.4 m = 40 cm. Una longitud más corta da una nota más aguda, por eso los trastes cercanos al cuerpo suenan más agudos.
3¦Cuenta los lazos¦Una cuerda de <b>1.2 m</b> de largo, con una rapidez de onda de <b>240 m/s</b>, es sacudida por un vibrador a <b>400 Hz</b>. ¿Cuántos lazos muestra la onda estacionaria?¦La fundamental es f₁ = v/2L = 240 ÷ 2.4 = 100 Hz y fₙ = n × f₁, así que n = 400 ÷ 100 = 4 lazos, con 5 nodos y 4 antinodos. Cada lazo mide λ/2 = 0.3 m.
4¦Flauta contra botella¦Una flauta es un tubo <b>abierto por ambos extremos</b>; una flauta de 34 cm da una fundamental de 500 Hz. Un tubo de la misma longitud <b>cerrado por un extremo</b> es como una botella. ¿Qué lista da las <b>tres primeras notas</b> que puede tocar? Toma v = 340 m/s.¦El extremo cerrado es un nodo y el abierto un antinodo, así que f₁ = v/4L = 340 ÷ (4 × 0.34) = 250 Hz. Solo caben armónicos impares: 250, 750, 1250 Hz. 500, 1000, 1500 Hz corresponde a la flauta abierta.
5¦El diapasón misterioso¦Un diapasón de <b>256 Hz</b> y un diapasón sin marcar suenan juntos y dan <b>4 pulsaciones por segundo</b>. Una gota de cera en el diapasón sin marcar baja su frecuencia, y las pulsaciones bajan a <b>2 por segundo</b>. ¿Cuál es la frecuencia del diapasón sin marcar?¦4 pulsaciones por segundo significa 256 ± 4, o sea 252 Hz o 260 Hz. La cera la baja: 260 → 258 Hz da 258 − 256 = 2 pulsaciones por segundo, como se oye, mientras que 252 Hz se alejaría de 256 y pulsaría más rápido. Así que es 260 Hz.
6¦Tubo de resonancia¦Un diapasón de <b>500 Hz</b> suena sobre un tubo cuyo nivel de agua puedes mover. El sonido viaja a <b>340 m/s</b>. Ajusta la longitud L de la columna de aire para la <b>primera resonancia</b>, el primer sonido fuerte.¦λ = v/f = 340 ÷ 500 = 0.68 m. La primera resonancia tiene un nodo en el agua y un antinodo en la boca abierta, así que L = λ/4 = 0.68 ÷ 4 = 0.17 m = 17 cm. La siguiente está en 3λ/4 = 51 cm.
`);
LABELS('es', `
wave speed v (m/s)¦rapidez de la onda v (m/s)
vibrating length L (cm)¦longitud vibrante L (cm)
number of loops n¦número de lazos n
air column L (cm)¦columna de aire L (cm)
target note¦nota objetivo
vibrator¦vibrador
node¦nodo
antinode¦antinodo
flute: open at both ends¦flauta: abierta en ambos extremos
bottle: closed at one end¦botella: cerrada en un extremo
wax¦cera
4 beats in 1 s¦4 pulsaciones en 1 s
after wax: 2 beats in 1 s¦con cera: 2 pulsaciones en 1 s
water¦agua
first resonance¦primera resonancia
`);
