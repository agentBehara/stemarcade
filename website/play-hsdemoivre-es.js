/* High-school maths game hsdemoivre (H39, De Moivre's theorem and roots of unity): play-screen text in Spanish. */
PLAY('es', `
@hsdemoivre
h¦Primero pasa el número a módulo y ángulo. Luego multiplica el ángulo por n, eleva el módulo a la potencia n y resta 360° hasta que el ángulo sea menor que 360°.
1¦Giro a giro¦<b>z = cos 40° + i sen 40°</b> es un paso de 40° alrededor del círculo unidad. Usa el teorema de De Moivre para escribir <b>z¹²</b> = cos θ + i sen θ, y ajusta θ entre <b>0°</b> y <b>360°</b>.¦z¹² = cos(12 × 40°) + i sen(12 × 40°) = cos 480° + i sen 480°. Una vuelta completa son 360°, así que θ = 480° − 360° = 120°.
2¦Potencias de 1 + i¦El número <b>1 + i</b> tiene módulo <b>√2</b> y argumento <b>45°</b>. ¿Cuánto vale <b>(1 + i)⁸</b>?¦(1 + i)⁸ = (√2)⁸(cos 360° + i sen 360°) = 16 × 1 = 16. Usar 2⁸ = 256 olvida la raíz cuadrada, y 16i supondría un ángulo de 90°, no de 8 × 45° = 360°.
3¦Raíces cúbicas de la unidad¦<b>ω</b> es una raíz cúbica compleja de la unidad, así que <b>ω³ = 1</b> y <b>1 + ω + ω² = 0</b>. Calcula <b>ω¹⁰ + ω²⁰</b>.¦ω¹⁰ = (ω³)³ × ω = ω y ω²⁰ = (ω³)⁶ × ω² = ω². Así ω¹⁰ + ω²⁰ = ω + ω² = −1, porque 1 + ω + ω² = 0.
4¦Diseña la estrella¦El estudio coloca las raíces de <b>zⁿ = 1</b> en el círculo unidad como puntas de una estrella. Las puntas vecinas deben estar a <b>40°</b>. Ajusta <b>n</b>, el número de raíces.¦Las n raíces están separadas 360°/n, así que 360° ÷ n = 40° da n = 9. Son los vértices de un 9-ágono regular, y al unir cada 2.ª raíz se dibuja una estrella de 9 puntas.
5¦Suma y producto¦Las seis raíces de <b>z⁶ = 1</b> están dibujadas en el círculo unidad. ¿Cuáles son su <b>suma</b> y su <b>producto</b>, en ese orden?¦Las 6 flechas se equilibran, así que la suma es 0. En el producto, los pares a ±60° y ±120° dan 1 cada uno, y queda 1 × (−1) = −1, que coincide con (−1)⁶⁺¹ = −1.
6¦Estirar y girar¦<b>√3 + i</b> tiene módulo <b>2</b> y argumento <b>30°</b>, así que cada potencia duplica la longitud y gira <b>30°</b> más. <b>(√3 + i)⁶</b> es un número real. Ajusta su valor.¦(√3 + i)⁶ = 2⁶(cos 180° + i sen 180°) = 64 × (−1) = −64. Tras 6 × 30° = 180° la flecha apunta a lo largo del eje real negativo.
`);
LABELS('es', `
angle θ (degrees)¦ángulo θ (grados)
number of roots n¦número de raíces n
value of (√3 + i)⁶¦valor de (√3 + i)⁶
angle between neighbouring roots¦ángulo entre raíces vecinas
not to scale¦no está a escala
`);
