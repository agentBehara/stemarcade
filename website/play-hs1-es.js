/* High-school games, grade 11 (topics H1–H9): play-screen text in Spanish. */
PLAY('es', `
@hsset
h¦Llena primero la parte común del diagrama de Venn, luego las partes «solo», y después lo que queda fuera.
1¦Al menos un deporte¦En una clase de <b>40</b>, <b>25</b> juegan críquet, <b>18</b> juegan fútbol y <b>10</b> juegan ambos. ¿Cuántos juegan <b>al menos uno</b> de los dos?¦n(A ∪ B) = 25 + 18 − 10 = 33. Los 10 que juegan ambos se contaron dos veces, así que se restan una vez.
2¦Ningún deporte¦En la misma clase de <b>40</b>, ¿cuántos estudiantes <b>no juegan</b> ni críquet ni fútbol?¦40 − 33 = 7 estudiantes quedan fuera de los dos círculos.
3¦Intersección¦A = {1, 2, 3, 4} y B = {3, 4, 5}. ¿Qué es <b>A ∩ B</b>?¦La intersección conserva solo los elementos que están en ambos conjuntos: 3 y 4. {1, 2, 3, 4, 5} es la unión.
4¦Cuenta los subconjuntos¦¿Cuántos <b>subconjuntos</b> tiene el conjunto {a, b, c, d}, contando el conjunto vacío y el propio conjunto?¦Cada uno de los 4 elementos está o no está en un subconjunto: 2⁴ = 16.
@hsrel
h¦Para ver si es inyectiva, busca dos entradas con la misma salida. En una composición, trabaja de adentro hacia afuera.
1¦Cuenta las funciones¦El conjunto A tiene <b>2</b> elementos y el conjunto B tiene <b>3</b>. ¿Cuántas <b>funciones</b> distintas hay de A en B?¦Cada una de las 2 entradas puede ir a cualquiera de las 3 salidas: 3 × 3 = 3² = 9.
2¦Inyectiva¦¿Qué función de los números reales en los números reales es <b>inyectiva</b>?¦2x + 1 nunca da la misma salida para dos entradas. x² y |x| dan la misma salida para 2 y −2, y f(x) = 5 da 5 para todo.
3¦Tipo de relación¦La relación «<b>es igual a</b>» entre números es reflexiva, simétrica y transitiva. ¿Cómo se llama?¦Una relación con las tres propiedades es una relación de equivalencia.
4¦Composición¦f(x) = 2x + 1 y g(x) = x². ¿Cuánto vale <b>g(f(2))</b>?¦Primero lo de adentro: f(2) = 5. Luego g(5) = 5² = 25.
@hstrigeq
h¦Gira el brazo hasta tocar la línea verde. El seno es la altura del punto; el coseno, qué tan a la derecha está.
1¦Primera solución¦Gira el brazo para resolver <b>sen x = ½</b> con el <b>menor ángulo positivo</b> x, en grados.¦sen 30° = ½, así que x = 30°.
2¦Segunda solución¦<b>sen x = ½</b> tiene una segunda solución entre 0° y 360°. Encuéntrala.¦El seno es positivo en el primer y segundo cuadrante: x = 180° − 30° = 150°.
3¦Ecuación con coseno¦Resuelve <b>2 cos x − 1 = 0</b> para el ángulo x entre 180° y 360°.¦cos x = ½ en 60° y en 360° − 60° = 300°. Solo 300° está entre 180° y 360°.
4¦Solución general¦¿Cuál es la <b>solución general</b> de tan x = 1?¦La tangente se repite cada π, y tan(π/4) = 1, así que x = nπ + π/4.
@hscomplex
h¦Multiplica los números complejos como paréntesis y después cambia cada i² por −1.
1¦¿Qué tan lejos del cero?¦Arrastra el círculo punteado para que pase por <b>z = 3 + 4i</b>. ¿Cuál es el <b>módulo</b> |z|?¦|3 + 4i| = √(3² + 4²) = √25 = 5.
2¦Potencias de i¦¿Cuánto vale <b>i³</b>?¦i³ = i² × i = −1 × i = −i.
3¦Por su conjugado¦Calcula <b>(2 + 3i)(2 − 3i)</b>.¦4 − 6i + 6i − 9i² = 4 + 9 = 13. Un número por su conjugado siempre es real.
4¦Elévalo al cuadrado¦<b>(1 + i)²</b> = a + bi. ¿Cuánto vale <b>b</b>?¦1 + 2i + i² = 1 + 2i − 1 = 2i, así que a = 0 y b = 2.
@hsperm
h¦Pregúntate: ¿cambiar el orden de dos elementos elegidos da algo nuevo? Si sí, es una permutación; si no, una combinación.
1¦Candado de bici¦Un candado de bici tiene <b>3 ruedas</b>, cada una con un dígito del 0 al 9. ¿Cuántos <b>códigos</b> distintos hay?¦10 × 10 × 10 = 1000 códigos.
2¦Puestos de medalla¦¿De cuántas maneras pueden <b>5 corredores</b> ocupar los puestos <b>1.º, 2.º y 3.º</b>?¦El orden importa: ⁵P₃ = 5 × 4 × 3 = 60.
3¦Elige un equipo¦¿De cuántas maneras se puede elegir un equipo de <b>3</b> entre <b>5</b> estudiantes?¦El orden no importa: ⁵C₃ = 60 ÷ 3! = 60 ÷ 6 = 10.
4¦¿Importa el orden?¦Elegir un <b>capitán y un subcapitán</b> de una clase se cuenta como ¿qué?¦Ravi de capitán con Meena de subcapitana es distinto de lo contrario, así que el orden importa.
@hsbinom
h¦Para el coeficiente de xʳ en (1 + x)ⁿ, usa ⁿCᵣ. Poner x = 1 suma todos los coeficientes.
1¦Cuenta los términos¦¿Cuántos <b>términos</b> tiene el desarrollo de <b>(a + b)⁶</b>?¦Siempre hay un término más que la potencia: 6 + 1 = 7.
2¦Halla un coeficiente¦¿Cuál es el <b>coeficiente de x²</b> en <b>(1 + x)⁵</b>?¦⁵C₂ = (5 × 4) ÷ 2 = 10.
3¦Súmalos todos¦¿Cuál es la <b>suma de todos los coeficientes</b> de <b>(1 + x)⁴</b>?¦Pon x = 1: (1 + 1)⁴ = 2⁴ = 16. Comprueba: 1 + 4 + 6 + 4 + 1 = 16.
4¦Fila de Pascal¦¿Qué fila del triángulo de Pascal da los coeficientes de <b>(a + b)³</b>?¦(a + b)³ = a³ + 3a²b + 3ab² + b³, así que los coeficientes son 1 3 3 1.
@hsconic
h¦Primero compara la ecuación con la forma estándar y luego lee a y b.
1¦Foco de la antena¦Una antena parabólica tiene la sección <b>y² = 16x</b>. Desliza el receptor hasta el <b>foco</b>: ¿cuál es su coordenada x?¦y² = 4ax con 4a = 16, así que a = 4 y el foco está en (4, 0).
2¦Focos de la elipse¦La elipse <b>x²/25 + y²/9 = 1</b>. Coloca los dos focos: ¿a qué distancia del centro está cada uno?¦a² = 25 y b² = 9, así que c² = 25 − 9 = 16 y c = 4.
3¦Excentricidad¦¿Cuál es la <b>excentricidad</b> de la elipse x²/25 + y²/9 = 1?¦e = c/a = 4/5 = 0.8. Es menor que 1, como en toda elipse.
4¦¿Qué cónica?¦¿Qué sección cónica tiene excentricidad <b>mayor que 1</b>?¦Un círculo tiene e = 0, una elipse 0 < e < 1, una parábola e = 1 y una hipérbola e > 1.
@hs3d
h¦Halla primero el cambio en x, y y z. Eleva cada uno al cuadrado, súmalos y saca la raíz cuadrada.
1¦¿A qué distancia está el dron?¦Un dron flota en <b>(2, 3, 6)</b> metros desde su plataforma, que está en el origen. ¿A qué distancia está?¦√(2² + 3² + 6²) = √(4 + 9 + 36) = √49 = 7 m.
2¦Dos puntos¦¿Cuál es la distancia entre <b>(1, 2, 3)</b> y <b>(4, 6, 15)</b>?¦Los cambios son 3, 4 y 12. √(9 + 16 + 144) = √169 = 13.
3¦Punto medio¦¿Cuál es la <b>coordenada z</b> del punto medio entre <b>(2, 4, 6)</b> y <b>(8, 10, 12)</b>?¦(6 + 12) ÷ 2 = 9. El punto medio es (5, 7, 9).
4¦En el suelo¦¿Qué coordenada es <b>siempre cero</b> en todos los puntos del plano xy?¦El plano xy es el «suelo», donde la altura z es 0.
@hslimit
h¦Si al sustituir el valor sale 0/0, factoriza, simplifica el factor común y luego sustituye el valor.
1¦Simplifica y acércate¦Halla <b>lím x→3 (x² − 9)/(x − 3)</b>.¦(x² − 9)/(x − 3) = x + 3 para x ≠ 3, que se acerca a 3 + 3 = 6.
2¦Un límite famoso¦Halla <b>lím x→0 (sen x)/x</b>, con x en radianes.¦Este límite estándar vale 1. Por ejemplo, sen(0.01)/0.01 = 0.99998.
3¦Límite de potencias¦Halla <b>lím x→2 (x³ − 8)/(x − 2)</b>.¦Usa n·aⁿ⁻¹ con n = 3 y a = 2: 3 × 2² = 12.
4¦¿Por qué no sustituir y ya?¦¿Por qué no se puede hallar lím x→3 (x² − 9)/(x − 3) poniendo x = 3 directamente?¦x = 3 da 0/0. El límite mira los valores cerca de 3, no el propio 3.
`);
LABELS('es', `
students¦estudiantes
subsets¦subconjuntos
functions¦funciones
A one-one function¦Una función inyectiva
An empty relation¦Una relación vacía
An equivalence relation¦Una relación de equivalencia
An onto function¦Una función sobreyectiva
value¦valor
angle (°)¦ángulo (°)
x = nπ + π/4, n any integer¦x = nπ + π/4, con n entero
x = 2nπ only¦x = 2nπ solamente
x = π/4 only¦x = π/4 solamente
modulus¦módulo
codes¦códigos
ways¦maneras
teams¦equipos
A permutation, because order matters¦Una permutación, porque el orden importa
A combination, because order does not matter¦Una combinación, porque el orden no importa
Neither of them¦Ninguna de las dos
An addition problem¦Un problema de suma
terms¦términos
coefficient¦coeficiente
sum¦suma
focus x¦foco x
eccentricity¦excentricidad
Circle¦Círculo
Ellipse¦Elipse
Parabola¦Parábola
Hyperbola¦Hipérbola
distance (m)¦distancia (m)
distance¦distancia
None of them¦Ninguna
limit¦límite
It gives 0/0, which has no value¦Da 0/0, que no tiene valor
The answer would be infinity¦La respuesta sería infinito
Limits never exist at whole numbers¦Los límites nunca existen en números enteros
x is not allowed to be 3 in any equation¦x no puede valer 3 en ninguna ecuación
`);
