/* High-school maths game hslines (H43, locus, shift of origin, pair of straight lines): play-screen text in Spanish. */
PLAY('es', `
@hslines
h¦Lee a, 2h y b directamente de la ecuación: en x² − 5xy + 6y², a = 1, 2h = −5 y b = 6. Para trasladar el origen, resta el nuevo origen de las coordenadas antiguas.
1¦Carretera equidistante¦Dos estaciones de bomberos están en <b>A(2, 1)</b> y <b>B(4, 5)</b>. Una nueva carretera debe tener cada punto <b>a igual distancia</b> de ambas estaciones. Desliza la carretera y fija su <b>ordenada en el origen</b>.¦PA² = PB² da (x − 2)² + (y − 1)² = (x − 4)² + (y − 5)², que se simplifica a 4x + 8y = 36, es decir x + 2y = 9. Es la mediatriz de AB (pasa por el punto medio (3, 3), pendiente −1/2), y en x = 0 da y = 4.5.
2¦Mover el origen¦Un mapa de la ciudad traslada su origen a la torre del reloj en <b>(−2, 3)</b>, con los ejes paralelos. La estación de autobuses está en <b>(4, 5)</b> en las coordenadas antiguas. Fija su nueva coordenada <b>X</b>.¦Con x = X + h e y = Y + k, X = x − h = 4 − (−2) = 6 e Y = 5 − 3 = 2, así que la estación pasa a ser (6, 2). Sumar h en lugar de restarlo daría 2.
3¦Suma de pendientes¦Un plano de cruce da dos carreteras rectas por el origen con una sola ecuación, <b>2x² − 9xy + 4y² = 0</b>. Sin resolver cada carretera, fija la <b>suma de sus pendientes</b> m₁ + m₂.¦Poniendo y = mx se obtiene 4m² − 9m + 2 = 0, así que m₁ + m₂ = −2h/b = 9/4 = 2.25 (aquí 2h = −9 y b = 4). Las carreteras son y = 2x e y = x/4, y 2 + 0.25 = 2.25.
4¦Ángulo en el cruce¦Dos carreteras que pasan por un cruce vienen dadas por <b>x² − 4xy + y² = 0</b>. ¿Cuál es el <b>ángulo agudo</b> θ entre ellas?¦Aquí a = 1, b = 1 y h = −2, así que h² − ab = 4 − 1 = 3 y tan θ = 2√3 ÷ 2 = √3, lo que da θ = 60°. Las pendientes son 2 ± √3, carreteras a 75° y 15° del eje x.
5¦Cruce en ángulo recto¦Las carreteras <b>kx² + 5xy − 6y² = 0</b> deben cruzarse en <b>ángulo recto</b>. Gira las carreteras y fija <b>k</b>.¦El par es perpendicular cuando a + b = 0, porque el producto de las pendientes es a/b = −1. Aquí b = −6, así que k − 6 = 0 y k = 6; las carreteras son entonces y = 3x/2 e y = −2x/3.
6¦Separar la ecuación¦La ecuación <b>x² − 5xy + 6y² = 0</b> representa dos carreteras por el origen. ¿Qué dos <b>rectas</b> son?¦x² − 5xy + 6y² = (x − 2y)(x − 3y), así que x = 2y o x = 3y, es decir y = x/2 e y = x/3. Comprobación: las pendientes suman 1/2 + 1/3 = 5/6 = −2h/b y su producto es 1/6 = a/b.
`);
LABELS('es', `
y-intercept of the road¦ordenada en el origen de la carretera
new X-coordinate¦nueva coordenada X
sum of slopes¦suma de pendientes
value of k¦valor de k
equally far from both stations!¦¡a igual distancia de ambas estaciones!
move the road until PA = PB¦mueve la carretera hasta que PA = PB
new origin¦nuevo origen
bus stand¦estación de autobuses
the line passes through P!¦¡la línea pasa por P!
the bus stand has x = 4¦la estación tiene x = 4
the slopes add up!¦¡las pendientes suman bien!
the roads cross at a right angle!¦¡las carreteras se cruzan en ángulo recto!
turn the roads to 90°¦gira las carreteras hasta 90°
which two roads?¦¿qué dos carreteras?
`);
