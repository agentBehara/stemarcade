/* High-school physics game hsshm (Spring Lab, topic H18): play-screen text in Spanish. */
PLAY('es', `
@hsshm
h¦Primero halla ω = 2π/T. Un resorte más rígido o una masa más ligera dan un periodo más corto. En paralelo los resortes se reparten la carga; en serie se reparten el estiramiento.
1¦¿Dónde está el carrito?¦Un carrito unido a un resorte oscila con amplitud <b>12 cm</b> y periodo <b>1.2 s</b>; pasa por la posición de equilibrio en t = 0 moviéndose hacia la derecha, así que x = A sin ωt. Desliza el carrito hasta donde está en <b>t = 0.1 s</b>.¦ω = 2π/1.2 rad/s, así que en t = 0.1 s el ángulo ωt = 2π × 0.1/1.2 = π/6 = 30°. x = 12 × sin 30° = 12 × 0.5 = 6 cm.
2¦Control de rapidez¦Un bloque unido a un resorte oscila con amplitud <b>10 cm</b> y ω = <b>4 rad/s</b>. ¿Qué tan rápido se mueve al pasar por <b>x = 6 cm</b>?¦|v| = ω√(A² − x²) = 4 × √(100 − 36) = 4 × 8 = 32 cm/s. Es más rápido en la posición de equilibrio, 4 × 10 = 40 cm/s, y se detiene en ±10 cm.
3¦Resortes en serie¦Resortes de <b>300 N/m</b> y <b>600 N/m</b> están enganchados uno tras otro y sostienen un peso de <b>30 N</b>. Ajusta la rigidez k del resorte único para que se estire exactamente lo mismo que el par.¦k = k₁k₂/(k₁ + k₂) = (300 × 600)/(300 + 600) = 180000/900 = 200 N/m. Ambos se estiran 30 ÷ 200 = 0.15 m: el par es más blando que cualquiera de los resortes.
4¦Resortes en paralelo¦Dos resortes, de <b>200 N/m</b> y <b>300 N/m</b>, cuelgan uno al lado del otro y comparten una carga. ¿Cuál es la constante del <b>resorte único</b> que podría reemplazarlos?¦Uno al lado del otro, ambos resortes se estiran lo mismo y sus fuerzas se suman, así que k = 200 + 300 = 500 N/m. 120 N/m sería la respuesta para los resortes en serie.
5¦Periodo en el riel de aire¦Un carrito de <b>0.5 kg</b> sobre un riel de aire está unido a un resorte de <b>20 N/m</b>. ¿Cuál es su periodo T = 2π√(m/k)? Toma <b>π² = 10</b>.¦T² = 4π² × m/k = 4 × 10 × 0.5/20 = 1, así que T = 1 s. Solo la masa y el resorte deciden el periodo, no cuánto se aparta el carrito.
6¦Varilla oscilante¦Una varilla uniforme de <b>1.5 m</b> de largo oscila alrededor de un pivote en uno de sus extremos. Usa T = 2π√(I/(mgd)) con I = mL²/3 y d = L/2. ¿Cuál es su periodo? Toma <b>g = 10 m/s²</b> y <b>π² = 10</b>.¦I/(md) = (L²/3)/(L/2) = 2L/3 = 1 m, así que T = 2π√(1/10) = √(4π²/10) = √4 = 2 s. Un péndulo simple de 1.5 m de largo daría √6 ≈ 2.45 s.
`);
LABELS('es', `
displacement x (cm)¦desplazamiento x (cm)
speed (cm/s)¦rapidez (cm/s)
spring constant k (N/m)¦constante del resorte k (N/m)
period T (s)¦periodo T (s)
mean position¦posición de equilibrio
in parallel¦en paralelo
`);
