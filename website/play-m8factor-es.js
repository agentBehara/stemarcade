/* Maths chapter game m8factor: play-screen text in Spanish. */
PLAY('es', `
@m8factor
h¦Busca primero un factor común. Después mira si la expresión coincide con una de las tres identidades. Para el cálculo mental, escribe un número como un número redondo más o menos uno pequeño.
1¦Factor común¦Factoriza <b>12x² + 18x</b> como <b>?x(2x + 3)</b>. ¿Qué número va delante?¦El MCD de 12 y 18 es 6, y los dos términos tienen x, así que 12x² + 18x = 6x(2x + 3).
2¦Cuadrado de 23¦Usa <b>(a + b)² = a² + 2ab + b²</b> con <b>a = 20</b> y <b>b = 3</b> para hallar <b>23²</b>.¦23² = 20² + 2 × 20 × 3 + 3² = 400 + 120 + 9 = 529.
3¦Cuadrado de 99¦Usa <b>(a − b)² = a² − 2ab + b²</b> con <b>a = 100</b> y <b>b = 1</b> para hallar <b>99²</b>.¦99² = 100² − 2 × 100 × 1 + 1² = 10000 − 200 + 1 = 9801.
4¦Cerca de cien¦Usa <b>(a + b)(a − b) = a² − b²</b> para hallar <b>103 × 97</b>.¦103 × 97 = (100 + 3)(100 − 3) = 100² − 3² = 10000 − 9 = 9991.
5¦Diferencia de cuadrados¦¿Qué expresión es igual a <b>x² − 49</b>?¦x² − 49 = x² − 7², y a² − b² = (a + b)(a − b), así que x² − 49 = (x + 7)(x − 7). Los cuadrados (x − 7)² y (x + 7)² tienen los dos un término en x.
6¦Agrupar¦Agrupando, <b>xy + 5x + 3y + 15 = (x + 3)(y + 5)</b>. Halla su valor cuando <b>x = 7</b> e <b>y = 15</b>.¦xy + 5x + 3y + 15 = x(y + 5) + 3(y + 5) = (x + 3)(y + 5) = (7 + 3)(15 + 5) = 10 × 20 = 200.
7¦Cuadrado perfecto¦¿Cuál es la forma factorizada de <b>x² + 10x + 25</b>?¦x² + 10x + 25 = x² + 2 × x × 5 + 5², que coincide con (a + b)² con a = x y b = 5, así que es (x + 5)².
8¦Estanque en un terreno¦Un terreno cuadrado de <b>65 m</b> de lado tiene un estanque cuadrado de <b>35 m</b> de lado. Usa <b>a² − b² = (a + b)(a − b)</b> para hallar el área de tierra <b>sin</b> el estanque.¦65² − 35² = (65 + 35)(65 − 35) = 100 × 30 = 3000 m².
`);
LABELS('es', `
number taken out¦número que se saca
square of 23¦cuadrado de 23
square of 99¦cuadrado de 99
product of 103 and 97¦producto de 103 y 97
value of the expression¦valor de la expresión
land area (m²)¦área de tierra (m²)
`);
