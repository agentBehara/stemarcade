/* High-school physics game hscyclo (H47, moving charges in magnetic fields): play-screen text in Spanish. */
PLAY('es', `
@hscyclo
h¦Multiplica con cuidado las potencias de diez y pasa antes los cm a m y los mA a A. Para un medidor, pregúntate qué corriente pasa por la bobina a fondo de escala: en un amperímetro el resto va por el shunt; en un voltímetro toda la corriente pasa por la bobina y por la resistencia en serie.
1¦Empuje magnético¦Un protón (q = 1.6 × 10⁻¹⁹ C) entra en el campo magnético de <b>0.5 T</b> del acelerador a <b>5 × 10⁶ m/s</b>, moviéndose perpendicular al campo. ¿Qué <b>fuerza magnética</b> actúa sobre él?¦F = qvB = 1.6 × 10⁻¹⁹ × 5 × 10⁶ × 0.5 = 4 × 10⁻¹³ N. La fuerza es perpendicular a la velocidad, así que curva la trayectoria pero nunca cambia la rapidez.
2¦Tamaño del círculo¦En un campo de <b>0.5 T</b>, un protón (q = 1.6 × 10⁻¹⁹ C) tiene un momento lineal <b>mv = 8 × 10⁻²¹ kg·m/s</b>. ¿Cuál es el <b>radio</b> de su trayectoria circular?¦r = mv ÷ (qB) = 8 × 10⁻²¹ ÷ (1.6 × 10⁻¹⁹ × 0.5) = 8 × 10⁻²¹ ÷ (8 × 10⁻²⁰) = 0.1 m = 10 cm. Un protón con el doble de momento se movería en un círculo el doble de grande.
3¦Al compás de las des¦En un ciclotrón un protón gira dentro de las dos des, y el voltaje entre ellas se invierte cada media vuelta. Cuando <b>la rapidez del protón se duplica</b>, ¿qué pasa con el <b>tiempo de una vuelta</b>?¦r = mv ÷ (qB) se duplica, así que el recorrido 2πr se duplica, pero la rapidez también: T = 2πr ÷ v = 2πm ÷ (qB), que no depende de v. Por eso una sola frecuencia fija f = qB ÷ (2πm) mantiene al protón sincronizado.
4¦Cables en la sala¦Dos cables largos y paralelos de la sala del acelerador están a <b>5 cm</b> uno del otro. Uno lleva <b>10 A</b> hacia arriba y el otro <b>20 A</b> hacia abajo. ¿Qué les pasa y cuánto vale la fuerza sobre cada metro?¦F ÷ L = 2 × 10⁻⁷ × I₁I₂ ÷ d = 2 × 10⁻⁷ × 10 × 20 ÷ 0.05 = 8 × 10⁻⁴ N/m. Las corrientes en sentidos opuestos se repelen; las del mismo sentido se atraen.
5¦Haz un amperímetro¦Un galvanómetro tiene resistencia <b>G = 98 Ω</b> y llega a fondo de escala con <b>Ig = 2 mA</b>. ¿Qué resistencia <b>shunt</b> lo convierte en un amperímetro que mide hasta <b>100 mA</b>?¦A fondo de escala pasan 2 mA por la bobina, así que 100 − 2 = 98 mA deben ir por el shunt. Ambos tienen el mismo voltaje: 0.002 × 98 = 0.098 × S, así que S = 0.196 ÷ 0.098 = 2 Ω, una resistencia pequeña en paralelo.
6¦Haz un voltímetro¦Un galvanómetro con <b>G = 50 Ω</b> llega a fondo de escala con <b>Ig = 2 mA</b>. ¿Qué <b>resistencia en serie</b> lo convierte en un voltímetro que mide hasta <b>10 V</b>?¦A fondo de escala circulan 2 mA con 10 V en todo el medidor, así que la resistencia total es 10 ÷ 0.002 = 5000 Ω. La bobina ya aporta 50 Ω, así que R = 5000 − 50 = 4950 Ω, una resistencia grande en serie.
`);
LABELS('es', `
force (× 10⁻¹³ N)¦fuerza (× 10⁻¹³ N)
radius r (cm)¦radio r (cm)
shunt S (Ω)¦derivación (shunt) S (Ω)
series R (Ω)¦R en serie (Ω)
It doubles¦Se duplica
It halves¦Se reduce a la mitad
It stays the same¦Sigue igual
It becomes four times longer¦Se hace cuatro veces mayor
attract, 8 × 10⁻⁴ N/m¦se atraen, 8 × 10⁻⁴ N/m
repel, 8 × 10⁻⁴ N/m¦se repelen, 8 × 10⁻⁴ N/m
repel, 8 × 10⁻⁶ N/m¦se repelen, 8 × 10⁻⁶ N/m
attract, 4 × 10⁻⁵ N/m¦se atraen, 4 × 10⁻⁵ N/m
`);
