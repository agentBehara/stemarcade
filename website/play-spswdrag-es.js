/* Real-world game spswdrag (H190, water drag, streamlining and swimming power): play-screen text in Spanish. Unreviewed translation. */
PLAY('es', `
@spswdrag
h¦Eleva la velocidad al cuadrado antes de multiplicar. La potencia es fuerza × velocidad, así que crece con v³. Para hallar una velocidad a partir de una potencia, divide 2P entre ρ × Cd × A y saca la raíz cúbica.
1¦Arrastre a 2 m/s¦Una nadadora avanza a <b>2 m/s</b> en agua de densidad <b>1000 kg/m³</b>, con <b>Cd = 0.3</b> y área frontal <b>A = 0.1 m²</b>. ¿Cuál es la fuerza de arrastre?¦F = ½ × 1000 × 2² × 0.3 × 0.1 = 500 × 4 × 0.03 = 60 N.
2¦Arrastre a 1 m/s¦La misma nadadora baja a <b>1 m/s</b>. ¿Cuál es ahora la fuerza de arrastre?¦F = ½ × 1000 × 1² × 0.3 × 0.1 = 500 × 1 × 0.03 = 15 N, la cuarta parte del arrastre a 2 m/s.
3¦Doble de velocidad¦Si una nadadora <b>duplica</b> su velocidad, ¿qué le pasa a la fuerza de arrastre?¦El arrastre depende de v². Duplicar v multiplica v² por 2 × 2 = 4, como en 15 N a 1 m/s y 60 N a 2 m/s.
4¦Potencia a 2 m/s¦A <b>2 m/s</b> el arrastre es de <b>60 N</b>. ¿Cuánta potencia debe aportar la nadadora para mantener esa velocidad?¦P = F × v = 60 × 2 = 120 W.
5¦La razón de potencias¦A 1 m/s el arrastre es de <b>15 N</b>, y a 2 m/s es de <b>60 N</b>. ¿Cuántas veces más potencia necesita <b>2 m/s</b> que <b>1 m/s</b>?¦P a 1 m/s = 15 × 1 = 15 W y P a 2 m/s = 60 × 2 = 120 W, así que 120 ÷ 15 = 8 = 2³. La potencia crece con v³.
6¦Posición más estrecha¦Con los brazos apretados sobre la cabeza, su área frontal baja a <b>A = 0.08 m²</b>. ¿Cuál es ahora el arrastre a <b>2 m/s</b>?¦F = ½ × 1000 × 2² × 0.3 × 0.08 = 500 × 4 × 0.024 = 48 N, 12 N menos que antes.
7¦Velocidad máxima¦Puede aportar <b>120 W</b> contra el arrastre, con <b>Cd = 0.3</b> y <b>A = 0.08 m²</b>. ¿Qué velocidad constante puede mantener, con 2 decimales?¦P = ½ × 1000 × 0.3 × 0.08 × v³ = 12 × v³ = 120, así que v³ = 240 ÷ 24 = 10 y v = ∛10 ≈ 2.15 m/s.
8¦Deslizarse bajo el agua¦Después de cada viraje, los nadadores suelen <b>deslizarse bajo el agua</b> unos metros antes de subir. ¿Por qué?¦En la superficie, un nadador levanta una ola de proa y deja una estela, y hacer olas cuesta energía. Deslizarse unos 0.5 m o más bajo la superficie evita casi todo ese arrastre de ola.
`);
LABELS('es', `
drag force (N)¦fuerza de arrastre (N)
swimming power (W)¦potencia de nado (W)
power ratio¦razón de potencias
swim speed (m/s)¦velocidad de nado (m/s)
The drag doubles¦El arrastre se duplica
The drag stays the same¦El arrastre no cambia
The drag becomes 4 times as large¦El arrastre se hace 4 veces mayor
The drag becomes 8 times as large¦El arrastre se hace 8 veces mayor
Water gets thinner the deeper they go¦El agua es menos densa cuanto más bajan
They avoid the surface wave drag¦Evitan el arrastre de ola de arriba
Gravity is weaker deep under the water¦La gravedad es más débil bajo el agua honda
Breathing out bubbles pushes them forward¦Soltar burbujas de aire los empuja adelante
`);
