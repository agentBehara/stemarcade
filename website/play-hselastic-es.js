/* Wire & Water Lab (hselastic): play-screen text in Spanish. */
PLAY('es', `
@hselastic
h¦Pasa todo a unidades SI primero: 1 cm² = 10⁻⁴ m², 1 mm² = 10⁻⁶ m², 1 mm = 10⁻³ m. Una Y mayor significa un material más rígido. Una burbuja tiene dos superficies, y un tubo más fino sube el agua más alto.
1¦Cable del ascensor¦Un ascensor con sus pasajeros pesa <b>20,000 N</b> y cuelga de un cable de acero de sección <b>4 cm²</b>. ¿Qué esfuerzo soporta el cable?¦σ = F ÷ A = 20,000 ÷ 0.0004 = 50,000,000 Pa = 50 MPa. El cable de 40 m se estira 10 mm, así que la deformación es 0.01 ÷ 40 = 0.00025.
2¦Estira el alambre¦Un alambre de acero de <b>2 m</b> de largo y sección <b>1 mm²</b> sostiene una masa de <b>20 kg</b>. El acero tiene módulo de Young <b>Y = 2 × 10¹¹ Pa</b>. ¿Cuánto se estira el alambre?¦F = mg = 20 × 10 = 200 N, así que ΔL = F L ÷ (A Y) = (200 × 2) ÷ (10⁻⁶ × 2 × 10¹¹) = 400 ÷ 200,000 = 0.002 m = 2 mm.
3¦¿Acero o goma?¦Un alambre de acero y un cordón de goma del mismo largo y grosor sostienen cada uno un peso de <b>10 N</b>. La goma se estira mucho más. ¿Qué material es más elástico en física?¦Más elástico significa que hace falta un esfuerzo mayor para la misma deformación, es decir, una Y mayor. El acero tiene Y = 2 × 10¹¹ Pa y la goma solo unos 10⁷ Pa, así que el acero es unas 20,000 veces más rígido.
4¦Presión de las profundidades¦Una cámara de presión imita el océano a <b>1 km</b> de profundidad, donde la presión del agua es <b>10⁷ Pa</b>. Dentro hay una muestra de <b>1000 cm³</b> de agua con módulo de compresibilidad <b>B = 2 × 10⁹ Pa</b>. ¿Cuánto se reduce su volumen?¦ΔV ÷ V = P ÷ B = 10⁷ ÷ (2 × 10⁹) = 0.005, así que ΔV = 0.005 × 1000 = 5 cm³. Es solo un 0.5%: el agua es muy difícil de comprimir.
5¦Gota o burbuja¦Una gota de solución jabonosa y una pompa de jabón tienen ambas un radio de <b>2 cm</b>. La tensión superficial es <b>0.03 N/m</b>. ¿Cuál es el exceso de presión dentro de la <b>pompa</b>?¦Una pompa tiene una superficie interior y otra exterior, así que ΔP = 4T ÷ r = 4 × 0.03 ÷ 0.02 = 6 Pa. La gota tiene una sola superficie: 2T ÷ r = 3 Pa.
6¦Ascenso capilar¦Un tubo de vidrio de radio <b>0.2 mm</b> está en un plato con agua (T = <b>0.072 N/m</b>, ángulo de contacto <b>0°</b>). ¿Hasta qué altura sube el agua en el tubo?¦h = 2T cos θ ÷ (r ρ g) = (2 × 0.072 × 1) ÷ (0.0002 × 1000 × 10) = 0.144 ÷ 2 = 0.072 m = 7.2 cm. La mitad del radio da el doble de ascenso.
`);
LABELS('es', `
stress (MPa)¦esfuerzo (MPa)
extension (mm)¦alargamiento (mm)
shrink (cm³)¦reducción (cm³)
rise h (cm)¦ascenso h (cm)
Rubber: it stretches more¦Goma: se estira más
Steel: it has the larger Y¦Acero: tiene la Y mayor
Both: both spring back¦Ambos: ambos recuperan su forma
Neither: Y depends on length¦Ninguno: Y depende del largo
steel¦acero
rubber¦goma
stress¦esfuerzo
strain¦deformación
drop¦gota
surface¦superficie
surfaces¦superficies
soap bubble¦pompa de jabón
`);
