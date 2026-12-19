/* Maths chapter game m10ap: play-screen text in Spanish. */
PLAY('es', `
@m10ap
h¦Halla primero a y d. Para un término, suma d una vez menos que el número del término. Para un total, usa n/2 × (primero + último).
1¦Encuentra la PA¦¿Qué lista es una <b>progresión aritmética</b>?¦3, 7, 11, 15 sube siempre lo mismo, 4. 2, 4, 8, 16 se duplica; 1, 4, 9, 16 son cuadrados; 5, 10, 20, 25 suma 5, luego 10 y luego 5.
2¦Tarifa de taxi¦Un taxi cobra <b>40</b> por el primer km y <b>12</b> por cada km más, así que las tarifas de 1, 2, 3, … km forman una PA. ¿Cuánto cuesta un viaje de <b>10 km</b>?¦a = 40, d = 12, n = 10: a₁₀ = 40 + (10 − 1) × 12 = 40 + 108 = 148.
3¦Fila 15¦Un teatro tiene <b>20</b> asientos en la primera fila, y cada fila tiene <b>2</b> asientos más que la de delante. ¿Cuántos asientos hay en la fila <b>15</b>?¦a₁₅ = 20 + (15 − 1) × 2 = 20 + 28 = 48 asientos.
4¦Todo el teatro¦El mismo teatro tiene <b>15</b> filas (primera fila con <b>20</b> asientos, <b>2</b> más en cada fila). ¿Cuántos asientos hay en total?¦S₁₅ = 15/2 × [2 × 20 + (15 − 1) × 2] = 15/2 × 68 = 510 asientos.
5¦¿Qué término?¦¿Qué término de la PA <b>7, 13, 19, …</b> es <b>127</b>?¦7 + (n − 1) × 6 = 127, así que (n − 1) × 6 = 120, n − 1 = 20 y n = 21.
6¦Ahorro semanal¦Mira ahorra <b>100</b> en la semana 1, y cada semana ahorra <b>25</b> más que la anterior. ¿Cuánto ha ahorrado en total después de <b>12 semanas</b>?¦S₁₂ = 12/2 × [2 × 100 + (12 − 1) × 25] = 6 × (200 + 275) = 6 × 475 = 2850.
7¦Dos términos conocidos¦En una PA el <b>3.er</b> término es <b>16</b> y el <b>7.º</b> término es <b>36</b>. ¿Cuál es la diferencia común?¦Del 3.er al 7.º término hay 4 pasos de d: 4d = 36 − 16 = 20, así que d = 5.
8¦Números impares¦¿Cuánto suman los <b>n</b> primeros números impares, 1 + 3 + 5 + …?¦Los impares forman una PA con a = 1 y d = 2: Sₙ = n/2 [2 × 1 + (n − 1) × 2] = n/2 × 2n = n².
`);
LABELS('es', `
fare for 10 km¦tarifa por 10 km
seats in row 15¦asientos en la fila 15
seats in all 15 rows¦asientos en las 15 filas
term number n¦número de término n
total saved in 12 weeks¦total ahorrado en 12 semanas
common difference d¦diferencia común d
`);
