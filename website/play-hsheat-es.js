/* High-school game hsheat (topic H37): play-screen text in Spanish. */
PLAY('es', `
@hsheat
h¦Agua: c = 4.2 J/g°C. Hielo: L = 336 J/g. En una mezcla, el calor que pierde la parte caliente es igual al calor que gana la parte fría. Para un volumen usa γ = 3α.
1¦Hueco entre rieles¦Los tramos de riel de acero miden <b>25 m</b> cada uno y se colocan a <b>20 °C</b>. En una tarde de verano los rieles llegan a <b>60 °C</b>. ¿Qué hueco hay que dejar entre tramos para que apenas se toquen? (α = 12 × 10⁻⁶ /°C)¦ΔL = αLΔT = 12 × 10⁻⁶ × 25 m × 40 °C = 0.012 m = 12 mm. Con un hueco menor los rieles se empujan entre sí y se deforman.
2¦Bloque de acero caliente¦Un bloque de acero tiene un volumen de <b>1000 cm³</b>. Se calienta <b>100 °C</b>. ¿Cuánto aumenta su volumen? (α = 12 × 10⁻⁶ /°C)¦Para un volumen γ = 3α = 36 × 10⁻⁶ /°C, así que ΔV = 36 × 10⁻⁶ × 1000 × 100 = 3.6 cm³. Usar solo α da 1.2 cm³, el estiramiento en una sola dirección.
3¦Lámina bimetálica¦Una lámina recta está hecha de <b>latón</b> (α = 19 × 10⁻⁶ /°C) remachado a <b>acero</b> (α = 12 × 10⁻⁶ /°C). Un extremo está sujeto y la lámina se calienta. ¿Qué ocurre?¦El latón se dilata más que el acero (19 frente a 12 × 10⁻⁶ por °C), así que la capa de latón se alarga y la lámina se curva con el latón por fuera. Los termostatos y las alarmas de incendio usan esta curvatura para abrir o cerrar un contacto.
4¦Mezcla de té¦Una taza tiene <b>300 g</b> de té caliente a <b>80 °C</b>. Viertes <b>100 g</b> de agua fría a <b>20 °C</b> y remueves. Si tratas el té como agua y no hay pérdidas de calor, ¿cuál es la temperatura final?¦Calor perdido = calor ganado: 300 × (80 − T) = 100 × (T − 20), así que 400T = 24,000 + 2,000 y T = 65 °C. La c del agua se cancela porque ambos líquidos son agua.
5¦Hielo que se funde¦Hay <b>50 g</b> de hielo a <b>0 °C</b> en un calorímetro. ¿Cuánto calor hace falta para fundirlo todo y luego calentar el agua hasta <b>20 °C</b>? (L = 336 J/g, c = 4.2 J/g°C)¦Fusión: Q = mL = 50 × 336 = 16,800 J. Calentamiento: Q = mcΔT = 50 × 4.2 × 20 = 4,200 J. Total 21,000 J = 21 kJ; la temperatura se queda en 0 °C hasta que todo el hielo se ha fundido.
6¦Calor a través de una pared¦Una pared de ladrillo tiene <b>0.2 m</b> de grosor, un área de <b>10 m²</b> y k = <b>0.6 W/m°C</b>. Dentro de la habitación hay <b>25 °C</b> y fuera <b>5 °C</b>. ¿A qué ritmo sale el calor a través de la pared?¦H = kAΔT ÷ L = 0.6 × 10 × 20 ÷ 0.2 = 600 W. Una pared el doble de gruesa, o de un material con la mitad de k, solo dejaría pasar 300 W.
`);
LABELS('es', `
gap (mm)¦hueco (mm)
final temperature (°C)¦temperatura final (°C)
heat (kJ)¦calor (kJ)
Bends, brass outside¦Se curva, latón por fuera
Bends, steel outside¦Se curva, acero por fuera
Stays straight, longer¦Sigue recta, más larga
Stays straight, shorter¦Sigue recta, más corta
brass¦latón
steel¦acero
`);
