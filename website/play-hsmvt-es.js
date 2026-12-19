/* High-school maths game hsmvt (H40, tangents, normals and mean value theorems): play-screen text in Spanish. */
PLAY('es', `
@hsmvt
h¦Deriva primero y luego sustituye el valor de x. Para la normal, invierte la pendiente de la tangente y cámbiale el signo. Para Rolle y el teorema del valor medio, halla la pendiente de la cuerda, iguala f′(c) a ella y quédate solo con el c que está estrictamente entre a y b.
1¦Pendiente de la tangente¦Gira la recta naranja hasta que sea la <b>tangente</b> a <b>y = x² − 3x</b> en el punto <b>(4, 4)</b>. ¿Cuál es su <b>pendiente</b>?¦dy/dx = 2x − 3, así que en x = 4 la pendiente es 2 × 4 − 3 = 5. Con cualquier otra pendiente la recta corta la curva en un segundo punto.
2¦Pendiente de la normal¦La tangente a <b>y = x² − 3x</b> en <b>(4, 4)</b> tiene pendiente <b>5</b>. ¿Cuál es la pendiente de la <b>normal</b> en ese punto?¦La normal es perpendicular a la tangente, así que m × 5 = −1 y m = −1/5. Su ecuación es y − 4 = −1/5 (x − 4).
3¦Tangente paralela¦¿En qué <b>x</b> es la tangente a <b>y = x² − 3x</b> paralela a la recta <b>y = x + 5</b>?¦Las rectas paralelas tienen la misma pendiente: 2x − 3 = 1, así que x = 2. El punto es (2, −2) y la tangente allí es y = x − 4.
4¦Ángulo entre curvas¦Las curvas <b>y = x² − 3x</b> e <b>y = 3 − x²/3</b> se cortan en <b>(3, 0)</b>. ¿Con qué <b>ángulo agudo</b> θ se cortan?¦Las pendientes en x = 3 son m₁ = 2 × 3 − 3 = 3 y m₂ = −2 × 3 ÷ 3 = −2. tan θ = |(3 − (−2)) ÷ (1 + 3 × (−2))| = |5 ÷ (−5)| = 1, así que θ = 45°. Sin el valor absoluto obtienes el ángulo obtuso de 135°.
5¦Teorema de Rolle¦<b>f(x) = x² − 4x + 3</b> cumple f(1) = f(3) = 0. Desliza c hasta el punto de (1, 3) donde el teorema de Rolle garantiza <b>f′(c) = 0</b>.¦f es un polinomio, así que es continua y derivable, y f(1) = f(3) = 0. f′(c) = 2c − 4 = 0 da c = 2, el fondo de la curva, donde la tangente es horizontal.
6¦Teorema del valor medio¦Para <b>f(x) = x³ − 2x² − 10x</b> en <b>[0, 5]</b>, halla el c de (0, 5) donde la tangente es <b>paralela a la cuerda</b>.¦Pendiente de la cuerda = (f(5) − f(0)) ÷ (5 − 0) = (25 − 0) ÷ 5 = 5. Iguala 3c² − 4c − 10 = 5: 3c² − 4c − 15 = 0, así que (c − 3)(3c + 5) = 0. c = −5/3 está fuera de (0, 5), así que c = 3.
`);
LABELS('es', `
tangent slope¦pendiente de la tangente
x of the point¦x del punto
value of c¦valor de c
tangent¦tangente
normal¦normal
slope of the line¦pendiente de la recta
chord¦cuerda
slope¦pendiente
`);
