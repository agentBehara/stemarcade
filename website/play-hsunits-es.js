/* High-school physics game hsunits (H46, units, dimensions and errors): play-screen text in Spanish. Unreviewed translation. */
PLAY('es', `
@hsunits
h¦Escribe cada magnitud como potencias de M, L y T e iguala las potencias de los dos lados. Para los errores, pasa cada uno a porcentaje, multiplícalo por su potencia y súmalos todos, también los de las magnitudes que dividen.
1¦Expediente presión¦El cuaderno dice <b>presión = fuerza ÷ área</b>, con fuerza = masa × aceleración. ¿Cuál es la <b>fórmula dimensional de la presión</b>?¦La fuerza es [M L T⁻²] y el área es [L²], así que presión = [M L T⁻²] ÷ [L²] = [M L⁻¹ T⁻²]. [M L T⁻²] es la propia fuerza y [M L² T⁻²] es la energía.
2¦Potencias del péndulo¦Un detective supone que el periodo de un péndulo es <b>T = k lᵃ gᵇ</b>, con k un número puro. Igualar las potencias del tiempo da <b>b = −½</b>. Ahora iguala las potencias de la longitud y ajusta <b>a</b>.¦[T] = [L]ᵃ × [L T⁻²]ᵇ, así que el tiempo da −2b = 1, b = −½, y la longitud da a + b = 0, así que a = ½. Por tanto T = k√(l/g), y el experimento muestra que k = 2π.
3¦De newton a dina¦Una fuerza de <b>1 N</b> debe escribirse en la unidad CGS, la <b>dina</b> (1 g · cm/s²). Usa [fuerza] = [M L T⁻²] con 1 kg = 1000 g y 1 m = 100 cm. ¿Cuántas dinas es 1 N?¦1 N = 1 kg × 1 m ÷ 1 s² = 1000 g × 100 cm ÷ 1 s² = 10³ × 10² = 10⁵ dinas. La masa da 10³, la longitud da 10² y el segundo no cambia; 10⁷ es el factor de julio a ergio, donde la longitud va al cuadrado.
4¦Área de la tira¦Una tira metálica mide <b>8.4 cm</b> de largo con una regla y <b>2.47 cm</b> de ancho con un calibre vernier. Una calculadora da su área como 20.748 cm². ¿Con cuántas <b>cifras significativas</b> debe escribirse el área?¦8.4 cm tiene 2 cifras significativas y 2.47 cm tiene 3. Un producto conserva tantas como su factor menos preciso, 2, así que el área es 21 cm². Escribir 20.748 cm² afirma una precisión que la regla nunca tuvo.
5¦Densidad de la piedra¦La masa de una piedra se mide con un error del <b>1%</b> y su volumen, en una probeta, con un error del <b>2%</b>. ¿Cuál es el error porcentual de su densidad <b>ρ = m/V</b>?¦En un cociente los errores porcentuales se suman, nunca se restan: Δρ/ρ = Δm/m + ΔV/V = 1% + 2% = 3%. En el peor caso, una lectura de masa alta y una de volumen baja empujan ρ en el mismo sentido.
6¦Juego de potencias¦Una magnitud se obtiene de <b>x = a²b³/c</b>. Los errores en a, b y c son <b>1%</b>, <b>2%</b> y <b>3%</b>. ¿Cuál es el error porcentual máximo en <b>x</b>?¦Cada error se multiplica por su potencia y todos se suman: Δx/x = 2 × 1% + 3 × 2% + 1 × 3% = 2% + 6% + 3% = 11%. Sumar 1% + 2% + 3% = 6% olvida las potencias.
`);
LABELS('es', `
power a of the length l¦potencia a de la longitud l
significant figures¦cifras significativas
error in density ρ (%)¦error en la densidad ρ (%)
error in x (%)¦error en x (%)
10³ dyne¦10³ dinas
10⁷ dyne¦10⁷ dinas
10⁵ dyne¦10⁵ dinas
10² dyne¦10² dinas
Case: pressure¦Caso: presión
pressure = force ÷ area¦presión = fuerza ÷ área
force = mass × acceleration¦fuerza = masa × aceleración
area = length × length¦área = longitud × longitud
acceleration¦aceleración
area¦área
your pick¦tu elección
solid = positive power, dashed = negative¦lleno = potencia positiva, punteado = negativa
Case: pendulum period¦Caso: periodo del péndulo
left side: T¦lado izquierdo: T
right side¦lado derecho
Case: newton to dyne¦Caso: de newton a dina
length¦largo
ruler¦regla
width¦ancho
vernier caliper¦calibre vernier
least count¦resolución
vernier¦nonio
calculator¦calculadora
error bars¦barras de error
mass m¦masa m
volume V¦volumen V
measured errors¦errores medidos
`);
