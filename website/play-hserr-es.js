/* High-school maths game hserr (H41, errors and approximations): play-screen text in Spanish. Unreviewed translation. */
PLAY('es', `
@hserr
h¦Elige un x cercano donde f(x) sea fácil (un cuadrado o un cubo perfecto), halla dx y luego suma dy = f′(x) dx. Para errores porcentuales con potencias, multiplica por el exponente.
1¦Raíz cuadrada con la tangente¦Usa la tangente a <b>y = √x</b> en <b>x = 25</b> para estimar <b>√25.2</b>, con dy = dx ÷ (2√x). Fija tu estimación.¦Aquí x = 25 y dx = 0.2, así que dy = 0.2 ÷ (2 × 5) = 0.02 y √25.2 ≈ 5 + 0.02 = 5.02. Una calculadora da 5.01996, así que la tangente se acerca mucho.
2¦Arista del cubo de hielo¦Un cubo de hielo tiene un volumen de <b>27.27 cm³</b>. Parte de 3³ = 27 y usa <b>dy = dx ÷ (3x^(2/3))</b> con y = ∛x para estimar su arista <b>∛27.27</b>, en cm.¦Aquí x = 27 y dx = 0.27. Como 27^(2/3) = 9, dy = 0.27 ÷ (3 × 9) = 0.01, así que la arista mide unos 3 + 0.01 = 3.01 cm.
3¦Área de la placa¦El radio de una placa metálica circular se mide con una cinta, con un error del <b>1%</b>. ¿Cuál es aproximadamente el <b>error porcentual de su área</b> A = πr²?¦dA ÷ A = 2πr dr ÷ πr² = 2 × (dr ÷ r), así que un error del 1% en r da un error de unos 2% en el área. π se cancela.
4¦Bola de rodamiento¦El radio de una bola de acero de un rodamiento se mide con un error del <b>2%</b>. Usando V = (4/3)πr³, ¿cuál es aproximadamente el <b>error porcentual de su volumen</b>?¦dV ÷ V = 4πr² dr ÷ ((4/3)πr³) = 3 × (dr ÷ r) = 3 × 2% = 6%.
5¦Terreno cuadrado¦Un terreno cuadrado mide <b>20 m</b> de lado, con un posible error de <b>0.1 m</b>. Usa <b>dA = 2x dx</b> para hallar el error aproximado de su área, en m².¦A = x², así que dA = 2 × 20 × 0.1 = 4 m², y el área es 400 ± 4 m². La esquinita de 0.1 × 0.1 = 0.01 m² se desprecia.
6¦Reloj de péndulo¦Un péndulo tiene periodo <b>T = 2π√(l/g)</b>. Su longitud l se mide con un error del <b>2%</b>. ¿Cuál es aproximadamente el <b>error porcentual de T</b>?¦T crece como l^(1/2), así que dT ÷ T = ½ × (dl ÷ l) = ½ × 2% = 1%. Las constantes 2π y g no cambian el porcentaje.
`);
LABELS('es', `
estimate of √25.2¦estimación de √25.2
edge (cm)¦arista (cm)
volume error (%)¦error del volumen (%)
area error (m²)¦error del área (m²)
tangent¦tangente
magnified¦ampliado
your estimate¦tu estimación
slope at x = 25¦pendiente en x = 25
move the dot onto the tangent¦lleva el punto a la tangente
edge¦arista
dashed: 3 cm cube, 27 cm³¦discontinuo: cubo de 3 cm, 27 cm³
growth magnified¦crecimiento ampliado
target¦objetivo
error in r¦error en r
radius error¦error del radio
volume error¦error del volumen
corner ignored¦esquina despreciada
strips drawn thicker¦franjas dibujadas más gruesas
area¦área
true area: 19.9² to 20.1²¦área real: de 19.9² a 20.1²
error in l¦error en l
`);
