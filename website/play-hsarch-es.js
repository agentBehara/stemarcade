/* Maths game hsarch (H61, parabolic arches and suspension cables): play-screen text in Spanish. Unreviewed translation. */
PLAY('es', `
@hsarch
h¦Sustituye un pie (L/2, 0) en y = h − kx² para hallar k. Deriva para obtener la pendiente de la tangente; su tamaño es la tangente del ángulo con el suelo. Descompón una tensión en T cos θ (horizontal) y T sin θ (vertical).
1¦La ecuación del arco¦Un puente de arco tiene una luz de <b>80 m</b> y una flecha de <b>20 m</b>. Con el origen en el centro de su base, el vértice está en <b>(0, 20)</b> y los pies en <b>(±40, 0)</b>. ¿Qué ecuación describe el arco?¦Prueba y = 20 − kx²: en un pie 0 = 20 − k × 40², así que k = 20 ÷ 1600 = 1/80. El signo + abre hacia arriba, x²/40 llega al tablero en x ≈ 28 m, y x²/80 − 20 es el arco boca abajo.
2¦Altura a 20 m¦Con el arco <b>y = 20 − x²/80</b>, fija la altura del arco sobre el tablero en <b>x = 20 m</b> desde el centro.¦y = 20 − 20²/80 = 20 − 400/80 = 20 − 5 = 15 m. A medio camino del pie el arco solo ha perdido una cuarta parte de su flecha, porque la bajada crece con x².
3¦Inclinación en el pie¦Deriva <b>y = 20 − x²/80</b> para hallar la pendiente <b>dy/dx</b> en el pie <b>x = 40</b>. Fija el ángulo <b>θ</b> entre el arco y el tablero.¦dy/dx = −2x/80 = −x/40, así que en x = 40 la pendiente es −1. El arco baja 1 m por cada 1 m de avance, así que tan θ = 1 y θ = 45°.
4¦Forma del cable¦El tablero de un puente colgante pesa lo mismo en <b>cada metro horizontal</b> y cuelga del cable principal mediante péndolas verticales. ¿Qué forma toma el cable principal?¦Una carga repartida por igual por metro horizontal hace que la pendiente del cable crezca a la par que x, así que dy/dx = kx e y = kx²/2: una parábola. Una cadena sola, cargada solo con su propio peso a lo largo de su longitud, forma en cambio una catenaria.
5¦Empuje sobre la torre¦En lo alto de una torre el cable principal sale a <b>30°</b> bajo la horizontal con tensión <b>T = 2000 kN</b>. Descompón T y fija su empuje <b>vertical</b> (hacia abajo) <b>V</b> sobre la torre.¦V = T sin 30° = 2000 × 0.5 = 1000 kN. La parte horizontal, 2000 × cos 30° ≈ 1732 kN, la equilibra el cable de retención al otro lado de la torre.
6¦¿Por qué no un semicírculo?¦¿Podría el mismo cruce, con luz de <b>80 m</b> y flecha de <b>20 m</b>, usar un arco <b>semicircular</b> en lugar de la parábola?¦El radio de un semicírculo es la mitad de su luz, 80 ÷ 2 = 40 m, así que debe subir 40 m. Los arcos semicirculares de piedra soportan bien las cargas, pero un arco plano de 20 m sobre una luz de 80 m necesita una curva como la parábola.
`);
LABELS('es', `
tangent¦tangente
river¦río
uniform deck load¦carga uniforme del tablero
main cable¦cable principal
tower¦torre
semicircle?¦¿semicírculo?
height (m)¦altura (m)
angle θ (°)¦ángulo θ (°)
vertical push V (kN)¦empuje vertical V (kN)
A catenary¦Una catenaria
A parabola¦Una parábola
A semicircle¦Un semicírculo
A straight V¦Una V recta
Circles cannot carry loads¦Los círculos no soportan cargas
A semicircle has no top point¦Un semicírculo no tiene punto más alto
Parabolas are always taller¦Las parábolas siempre son más altas
Its rise would be 40 m, not 20 m¦Subiría 40 m, no 20 m
`);
