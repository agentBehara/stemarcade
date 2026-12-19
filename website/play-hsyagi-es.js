/* Real-world game hsyagi (H99, the Yagi antenna): play-screen text in Spanish. */
PLAY('es', `
@hsyagi
h¦Pasa los MHz a Hz (× 10⁶) antes de dividir y deja λ en metros. En decibelios, 10 dB significa ×10 y 3 dB significa más o menos ×2.
1¦Halla la longitud de onda¦Un transmisor de TV emite a <b>600 MHz</b>. Las ondas de radio viajan a <b>c = 3 × 10⁸ m/s</b>. Ajusta la longitud de onda <b>λ = c ÷ f</b> en metros.¦600 MHz = 600 000 000 Hz = 6 × 10⁸ Hz, así que λ = c ÷ f = (3 × 10⁸) ÷ (6 × 10⁸) = 0.5 m. Cada varilla de la antena se dimensiona a partir de esta longitud.
2¦¿Qué varilla va cableada?¦Una Yagi tiene un reflector, un elemento excitado y una fila de directores. ¿Cuál de ellos está conectado al cable?¦Solo el elemento excitado (un dipolo partido) está conectado al cable. El reflector y los directores son parásitos: la onda induce corrientes en ellos, y las ondas que emiten se suman por delante y se anulan por detrás.
3¦Corta el elemento excitado¦Una Yagi para <b>500 MHz</b> tiene una longitud de onda <b>λ = 0.60 m</b>. Su elemento excitado es un dipolo de unos <b>0.47λ</b> de largo. Ajusta su longitud en centímetros.¦0.47 × 0.60 m = 0.282 m = 28.2 cm. Es un poco más corto que media longitud de onda (30 cm) porque una varilla real, con cierto grosor, resuena algo más corta.
4¦Apúntala bien¦Una torre de TV está al <b>este</b> de una casa. La familia fija una Yagi en el tejado. ¿Hacia dónde debe mirar la antena?¦Una Yagi capta mejor a lo largo de su brazo, por el extremo de los directores: el reflector queda detrás y los directores van delante. Así que los directores deben apuntar al este, hacia la torre.
5¦Mide el reflector¦Una Yagi para la banda de <b>2 m</b> trabaja a <b>150 MHz</b>, así que <b>λ = 2.0 m</b>. Su reflector mide unos <b>0.55λ</b>. Ajusta la longitud del reflector en metros.¦0.55 × 2.0 m = 1.10 m. El reflector es la varilla más larga: el elemento excitado mide unos 0.47 × 2.0 = 0.94 m y los directores unos 0.40–0.45 × 2.0 = 0.80–0.90 m.
6¦Ganancia en decibelios¦Una Yagi envía <b>20 veces</b> más potencia hacia la torre que una antena isótropa (una que emite igual en todas las direcciones). Su ganancia es <b>10 log₁₀ 20</b> dBi. Usa <b>log₁₀ 2 ≈ 0.30</b> y ajusta la ganancia en dBi.¦10 log₁₀ 20 = 10 × (log₁₀ 2 + log₁₀ 10) = 10 × (0.30 + 1) = 13 dBi. Una razón de 10 son 10 dB, y cada duplicación suma unos 3 dB.
7¦Más directores¦Alargas una Yagi de <b>3</b> elementos a <b>8</b> añadiendo más directores a lo largo de un brazo más largo. ¿Qué le pasa a su haz?¦Más directores en una fila más larga alinean más ondas hacia delante, así que el lóbulo principal se estrecha y la ganancia sube, aunque cada director extra añade menos que el anterior. Entonces hay que apuntar la antena larga con más cuidado.
8¦Doble y otra vez doble¦Un dipolo simple entrega <b>5 µW</b> a un receptor. Lo sustituye una Yagi con <b>6 dB</b> más de ganancia, apuntada a la misma torre. Cada <b>+3 dB</b> duplica la potencia. Ajusta la potencia recibida en µW.¦+6 dB = +3 dB + 3 dB, así que la potencia se duplica dos veces: 5 µW × 2 × 2 = 20 µW (exactamente, 10^0.6 ≈ 3.98, así que unos 19.9 µW).
`);
LABELS('es', `
wavelength (m)¦longitud de onda (m)
driven element (cm)¦elemento excitado (cm)
reflector (m)¦longitud del reflector (m)
gain (dBi)¦ganancia (dBi)
power (µW)¦potencia (µW)
Only the reflector¦Solo el reflector
Only the driven element¦Solo el elemento excitado
Only the last director¦Solo el último director
Every rod on the boom¦Todas las varillas del brazo
Reflector toward the tower¦El reflector hacia la torre
Directors toward the tower¦Los directores hacia la torre
Rod tips aimed at the tower¦Las puntas de las varillas hacia la torre
Boom side-on to the tower¦El brazo de lado a la torre
Wider beam, less gain¦Haz más ancho, menos ganancia
The beam turns backward¦El haz se gira hacia atrás
Narrower beam, more gain¦Haz más estrecho, más ganancia
No change at all¦Ningún cambio
cable¦cable
TV tower¦torre de TV
house¦casa
reflector¦reflector
driven element¦elemento excitado
directors¦directores
isotropic¦isótropa
elements¦elementos
dipole¦dipolo
Yagi¦Yagi
`);
