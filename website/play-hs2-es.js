/* High-school games, grade 12 (topics H10–H16): play-screen text in Spanish. */
PLAY('es', `
@hsinvtrig
h¦Una función trigonométrica inversa responde «¿qué ángulo tiene esta razón?». Elige el ángulo solo de la rama principal.
1¦Ángulo de la rampa¦Una rampa sube <b>1 m</b> a lo largo de una pendiente de <b>2 m</b>. Inclínala hasta que llegue justo a la línea verde: ¿cuál es su ángulo, sen⁻¹(½), en grados?¦sen θ = 1/2, así que θ = sen⁻¹(½) = 30°.
2¦Valor principal¦¿Cuál es el <b>valor principal</b> de cos⁻¹(−½), en grados?¦cos⁻¹ da un ángulo entre 0° y 180°. cos 120° = −½, así que la respuesta es 120°.
3¦Identidad de la suma¦¿Cuánto vale <b>sen⁻¹(0.3) + cos⁻¹(0.3)</b>, en grados?¦Para todo x entre −1 y 1, sen⁻¹ x + cos⁻¹ x = π/2 = 90°.
4¦Rango de tan⁻¹¦¿Cuál es el rango del valor principal de <b>tan⁻¹ x</b>?¦tan⁻¹ x toma valores estrictamente entre −π/2 y π/2; la tangente no está definida en ±π/2.
@hsdet
h¦Multiplica por la diagonal principal y resta la otra diagonal. En la regla de Cramer, cambia una columna por los términos independientes.
1¦Determinante 2 × 2¦Halla el determinante de la matriz <b>[[3, 2], [1, 4]]</b>.¦3 × 4 − 2 × 1 = 12 − 2 = 10.
2¦Regla de Cramer¦Resuelve <b>2x + y = 7</b> y <b>x − y = 2</b> con la regla de Cramer. ¿Cuánto vale <b>x</b>?¦D = 2(−1) − 1(1) = −3 y Dₓ = 7(−1) − 1(2) = −9, así que x = −9 ÷ −3 = 3. Entonces y = 1.
3¦Sin inversa¦¿Para qué valor de k la matriz <b>[[2, 4], [1, k]]</b> <b>no tiene inversa</b>?¦det = 2k − 4. La matriz no tiene inversa cuando det = 0, así que k = 2.
4¦Determinante 3 × 3¦Halla el determinante de <b>[[1, 2, 3], [0, 4, 5], [0, 0, 6]]</b>.¦La matriz es triangular, así que su determinante es el producto de la diagonal: 1 × 4 × 6 = 24.
@hscontinuity
h¦En una carretera de dos tramos, iguala las dos alturas donde se juntan. En la regla de la cadena, deriva lo de afuera y multiplica por la derivada de lo de adentro.
1¦Une la carretera¦Una carretera sigue <b>y = kx + 1</b> para x ≤ 2 y <b>y = x²</b> para x > 2. Elige k para que la carretera sea <b>continua</b> en x = 2.¦Los dos tramos se juntan cuando 2k + 1 = 2² = 4, así que k = 1.5.
2¦Una esquina¦En x = 0, la función f(x) = |x| es…¦La gráfica no tiene huecos, pero la pendiente salta de −1 a +1 en 0, así que hay una esquina y no hay derivada ahí.
3¦Regla de la cadena¦y = (2x + 1)³. ¿Cuánto vale <b>dy/dx</b> en <b>x = 1</b>?¦dy/dx = 3(2x + 1)² × 2. En x = 1: 3 × 3² × 2 = 54.
4¦Pendiente implícita¦En la circunferencia <b>x² + y² = 25</b>, ¿cuál es la pendiente <b>dy/dx</b> en el punto <b>(3, 4)</b>?¦Deriva ambos lados: 2x + 2y·dy/dx = 0, así que dy/dx = −x/y = −3/4 = −0.75.
@hsintegral
h¦Halla una antiderivada F y luego calcula F(límite superior) − F(límite inferior). Si ves una función y su derivada juntas, usa sustitución.
1¦Regla de la potencia¦Calcula <b>∫₀³ x² dx</b>.¦Una antiderivada es x³/3. 3³/3 − 0 = 27/3 = 9.
2¦Llena el tanque¦El agua entra a un tanque a <b>r(t) = 2t + 3</b> litros por minuto. ¿Cuántos litros entran en los <b>primeros 4 minutos</b>?¦∫₀⁴ (2t + 3) dt = [t² + 3t]₀⁴ = 16 + 12 = 28 litros.
3¦Sustitución¦¿Cuál es <b>∫ 2x cos(x²) dx</b>?¦Haz u = x², así du = 2x dx y la integral queda ∫cos u du = sen u + C = sen(x²) + C.
4¦Por partes¦Calcula <b>∫₀¹ x·eˣ dx</b> con integración por partes.¦∫x eˣ dx = x eˣ − eˣ. De 0 a 1: (e − e) − (0 − 1) = 1.
@hsarea
h¦Dibuja primero. Halla dónde se cortan las curvas, decide cuál va arriba e integra la de arriba menos la de abajo.
1¦Bajo una curva¦Halla el área bajo <b>y = x² + 1</b> desde <b>x = 0</b> hasta <b>x = 3</b>.¦∫₀³ (x² + 1) dx = [x³/3 + x]₀³ = 9 + 3 = 12.
2¦Entre dos curvas¦Halla el área entre <b>y = 9</b> e <b>y = x²</b>.¦Se cortan en x = ±3. ∫₋₃³ (9 − x²) dx = [9x − x³/3]₋₃³ = 18 + 18 = 36.
3¦Arriba y abajo¦¿Cuál es el <b>área total</b> entre y = sen x y el eje x desde <b>0</b> hasta <b>2π</b>?¦De 0 a π el área es 2, y de π a 2π es otros 2 (bajo el eje). Total 4.
4¦¿Por qué cero?¦¿Por qué <b>∫₀^2π sen x dx</b> da <b>0</b>?¦La integral cuenta como negativa el área bajo el eje, así que +2 y −2 se cancelan. El área total sigue siendo 4.
@hsvector
h¦Para un ángulo, divide el producto escalar entre las dos longitudes y aplica cos⁻¹. Para un área, usa el tamaño del producto vectorial.
1¦Trabajo realizado¦Una fuerza <b>F = 3i + 4j</b> newtons mueve una caja <b>d = 2i + j</b> metros. ¿Cuánto <b>trabajo</b> se realiza?¦W = F · d = 3 × 2 + 4 × 1 = 10 J.
2¦Ángulo entre vectores¦¿Cuál es el ángulo entre <b>a = i + j</b> y <b>b = i</b>, en grados?¦cos θ = (a · b)/(|a||b|) = 1/(√2 × 1), así que θ = 45°.
3¦Área del paralelogramo¦¿Cuál es el área del paralelogramo formado por <b>a = 3i</b> y <b>b = 4j</b>?¦|a × b| = |a||b| sen 90° = 3 × 4 × 1 = 12.
4¦Cosenos directores¦Si l, m y n son los cosenos directores de una recta, ¿cuánto vale <b>l² + m² + n²</b>?¦Son las componentes de un vector unitario, así que l² + m² + n² = 1 para toda recta.
@hsplane
h¦Sustituye el punto en el lado izquierdo del plano, resta D y divide entre la longitud de la normal.
1¦Distancia al origen¦¿A qué distancia está el origen del plano <b>2x + y + 2z = 12</b>?¦|0 − 12| ÷ √(4 + 1 + 4) = 12 ÷ 3 = 4.
2¦Un punto de la recta¦Una ruta de vuelo es <b>r = (1, 2, 3) + λ(2, 1, 0)</b>. ¿Cuál es la <b>coordenada x</b> del avión en λ = 3?¦x = 1 + 3 × 2 = 7. El punto es (7, 5, 3).
3¦Dos planos¦Los planos <b>x + 2y + 3z = 4</b> y <b>2x + 4y + 6z = 5</b> son…¦Sus normales (1, 2, 3) y (2, 4, 6) apuntan en la misma dirección, pero 2 × 4 ≠ 5, así que son paralelos y distintos.
4¦Del punto al plano¦¿A qué distancia está el punto <b>(1, 1, 1)</b> del plano <b>x + 2y + 2z = 14</b>?¦|1 + 2 + 2 − 14| ÷ √(1 + 4 + 4) = 9 ÷ 3 = 3.
`);
LABELS('es', `
angle (°)¦ángulo (°)
determinant¦determinante
Neither continuous nor differentiable¦Ni continua ni derivable
Differentiable but not continuous¦Derivable pero no continua
Continuous but not differentiable¦Continua pero no derivable
Continuous and differentiable¦Continua y derivable
slope¦pendiente
litres¦litros
sin(x²) + C¦sen(x²) + C
2 sin(x²) + C¦2 sen(x²) + C
−sin(x²) + C¦−sen(x²) + C
area¦área
The part below the axis cancels the part above¦La parte bajo el eje cancela la parte de arriba
sin x is always 0¦sen x siempre vale 0
The curve encloses no area¦La curva no encierra ningún área
Integrals of trig functions are always 0¦Las integrales de funciones trigonométricas siempre valen 0
work (J)¦trabajo (J)
It depends on the line¦Depende de la recta
distance¦distancia
Perpendicular¦Perpendiculares
The same plane¦El mismo plano
At 45° to each other¦A 45° entre sí
Parallel¦Paralelos
`);
