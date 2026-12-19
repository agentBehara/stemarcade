/* Physics chapter game p11ktg (H207, Grade 11, kinetic theory of gases): play-screen text in Spanish. */
PLAY('es', `
@p11ktg
h¦Trabaja siempre en kelvin (suma 273 a los °C) y en unidades del SI: Pa, m³ y kg/mol. La energía cinética va con T; la rapidez va con √T.
1¦De dónde viene el empuje¦Una lata de acero cerrada contiene aire, y su manómetro marca una presión constante. Según la teoría cinética, ¿qué hace que el gas empuje las paredes?¦Cada molécula que choca con una pared y rebota cambia su cantidad de movimiento, así que empuja la pared. Miles de millones de choques por segundo suman una presión constante.
2¦Moles en un cilindro¦Un cilindro de <b>0.0249 m³</b> contiene gas a <b>200 kPa</b> y <b>300 K</b>. Usa <b>PV = nRT</b> con R = <b>8.3 J/(mol·K)</b>. ¿Cuántos moles de gas hay dentro?¦n = PV ÷ RT = (200 000 × 0.0249) ÷ (8.3 × 300) = 4980 ÷ 2490 = 2 mol.
3¦Energía cinética media¦Halla la energía cinética media de una molécula de gas a <b>300 K</b> con <b>KE = (3/2)kT</b>, siendo k = <b>1.38 × 10⁻²³ J/K</b>. Da la respuesta en unidades de 10⁻²¹ J.¦KE = 1.5 × 1.38 × 10⁻²³ × 300 = 6.21 × 10⁻²¹ J ≈ 6.2 × 10⁻²¹ J. Todo gas a 300 K tiene esta misma media, sean cuales sean sus moléculas.
4¦El doble de caliente¦Un gas se calienta de <b>300 K</b> a <b>600 K</b> en un recipiente cerrado. ¿Qué pasa con la rapidez cuadrática media (rms) de sus moléculas?¦La energía cinética media ½mv² es proporcional a T, así que duplicar T duplica v². La rapidez crece en √2 ≈ 1.41, no en 2.
5¦Hidrógeno contra oxígeno¦El hidrógeno (<b>M = 2 g/mol</b>) y el oxígeno (<b>M = 32 g/mol</b>) están a la misma temperatura. Como v(rms) = √(3RT/M), ¿cuántas veces más rápidas son de media las moléculas de hidrógeno?¦Cociente = √(M del O₂ ÷ M del H₂) = √(32 ÷ 2) = √16 = 4. Las moléculas ligeras se mueven mucho más rápido a la misma temperatura.
6¦γ de un gas diatómico¦Un gas diatómico como el nitrógeno tiene <b>f = 5</b> grados de libertad a temperatura ambiente, así que Cv = <b>(5/2)R</b>. Además <b>Cp = Cv + R</b>. ¿Cuánto vale γ = Cp ÷ Cv?¦Cp = (5/2)R + R = (7/2)R, así que γ = (7/2) ÷ (5/2) = 7 ÷ 5 = 1.4.
7¦Gas comprimido¦Un gas se comprime despacio hasta la <b>mitad</b> de su volumen y su temperatura no cambia. ¿Qué pasa con el recorrido libre medio de sus moléculas?¦Las mismas moléculas comparten ahora la mitad del espacio, así que hay el doble por metro cúbico. Una molécula se encuentra con otra el doble de veces, así que el recorrido libre medio se reduce a la mitad.
8¦El doble de energía¦Un gas está a <b>27 °C</b>. ¿A qué temperatura, en °C, hay que calentarlo para que la energía cinética media de sus moléculas se <b>duplique</b>?¦27 °C = 300 K. KE ∝ T, así que T debe duplicarse hasta 600 K, y 600 − 273 = 327 °C (no 54 °C).
`);
LABELS('es', `
amount of gas (mol)¦cantidad de gas (mol)
average KE (× 10⁻²¹ J)¦KE media (× 10⁻²¹ J)
speed ratio H₂ ÷ O₂¦cociente de rapidez H₂ ÷ O₂
ratio γ = Cp ÷ Cv¦cociente γ = Cp ÷ Cv
temperature for double KE (°C)¦temperatura para doble KE (°C)
Molecules keep striking the walls and bouncing back¦Las moléculas chocan sin parar con las paredes y rebotan
Molecules are pulled towards the walls and stick there¦Las paredes atraen a las moléculas y estas se pegan
The gas is heavy and its weight rests on the walls¦El gas pesa y su peso se apoya en las paredes
Molecules slowly grow bigger and squeeze the walls¦Las moléculas crecen poco a poco y aprietan las paredes
√2 times, about 1.41 times as big¦√2 veces, unas 1.41 veces mayor
Twice as big, just like the temperature¦El doble, igual que la temperatura
Four times as big as it was before¦Cuatro veces mayor que antes
It does not change, only the pressure does¦No cambia, solo cambia la presión
It becomes half as long¦Se reduce a la mitad
It becomes twice as long¦Se hace el doble de largo
It stays exactly the same¦Se queda exactamente igual
It becomes four times as long¦Se hace cuatro veces más largo
`);
