/* High-school maths game hstri (H38, properties of triangles): play-screen text in Spanish. */
PLAY('es', `
@hstri
h¦Empieza con s = (a + b + c)/2 y el área Δ. Cada radio es Δ dividido entre algo: entre s para la circunferencia inscrita, entre s − a para la exinscrita opuesta a A. Para la circunferencia que pasa por los vértices usa R = abc/4Δ.
1¦Área de la parcela¦La parcela triangular de un agricultor tiene cercas de <b>13 m</b>, <b>14 m</b> y <b>15 m</b>. Usa la <b>fórmula de Herón</b> para hallar su área y siembra justo esa cantidad de césped.¦s = (13 + 14 + 15) ÷ 2 = 21, así que Δ = √(21 × 8 × 7 × 6) = √7056 = 84 m². Solo hacen falta las tres longitudes de cerca, ninguna altura.
2¦Cerca por los postes¦Un corral de cabras tiene postes de esquina a <b>7 m</b>, <b>15 m</b> y <b>20 m</b> entre sí, y su área es <b>42 m²</b>. Una cerca circular debe pasar por los tres postes. Ajusta su radio <b>R = abc/4Δ</b>.¦R = (7 × 15 × 20) ÷ (4 × 42) = 2100 ÷ 168 = 12.5 m. La esquina entre los lados de 7 m y 15 m es obtusa, así que el centro O queda fuera del corral.
3¦La fuente más grande¦De vuelta en la parcela de <b>13 m, 14 m, 15 m</b> (área <b>84 m²</b>), el agricultor quiere la fuente redonda más grande que quepa dentro y toque las tres cercas. Ajusta su radio <b>r = Δ/s</b>.¦s = 21 m, así que r = 84 ÷ 21 = 4 m. Su centro está donde se cortan las tres bisectrices de la parcela.
4¦Estanque junto al camino¦Un camino recorre el lado <b>BC = 14 m</b> de la misma parcela. Un estanque redondo fuera de la parcela toca el camino y las prolongaciones de las cercas <b>AB</b> y <b>AC</b>. Ajusta su radio <b>r₁ = Δ/(s − a)</b>.¦s − a = 21 − 14 = 7, así que r₁ = 84 ÷ 7 = 12 m. Una circunferencia exinscrita siempre es mayor que la inscrita, porque s − a es menor que s.
5¦Mitad del ángulo A¦Para marcar la bisectriz de la esquina A, la topógrafa necesita <b>tan(A/2)</b>. La parcela tiene <b>r = 4 m</b>, <b>s = 21 m</b> y <b>a = 14 m</b>. ¿Qué valor es?¦tan(A/2) = r/(s − a) = 4 ÷ 7 = 4/7. Comprobación: √((s − b)(s − c)/(s(s − a))) = √(6 × 8 ÷ (21 × 7)) = √(16/49) = 4/7. 1/2 es tan(C/2) = 4 ÷ 8.
6¦Comprueba la circunferencia¦Para la misma parcela (perímetro <b>42 m</b>, s = 21 m) los exradios son <b>r₁ = 12 m</b>, <b>r₂ = 14 m</b>, <b>r₃ = 10.5 m</b> y el inradio es <b>r = 4 m</b>. Usa <b>r₁ + r₂ + r₃ − r = 4R</b>. ¿Cuánto vale el circunradio R?¦12 + 14 + 10.5 − 4 = 32.5 = 4R, así que R = 8.125 m. Comprobación: abc/4Δ = (14 × 15 × 13) ÷ (4 × 84) = 2730 ÷ 336 = 8.125 m. 32.5 m olvida dividir entre 4.
`);
LABELS('es', `
area (m²)¦área (m²)
circumradius R (m)¦circunradio R (m)
inradius r (m)¦inradio r (m)
ex-radius r₁ (m)¦exradio r₁ (m)
`);
