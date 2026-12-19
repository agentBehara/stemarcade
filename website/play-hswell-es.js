/* Real-world game hswell (H84, Gravity Well): play-screen text in Spanish. */
PLAY('es', `
@hswell
h¦Trabaja en metros y segundos, y luego pasa m/s a km/s y los segundos a minutos. Para la ley de Kepler, eleva al cubo la razón de radios y saca la raíz cuadrada. La masa es la misma en todas partes; el peso es la masa × la g del lugar.
1¦Alrededor de la Luna¦Una sonda gira alrededor de la <b>Luna</b> a 220 km sobre su superficie, a <b>r = 1.96 × 10⁶ m</b> de su centro. La Luna tiene <b>GM = 4.9 × 10¹² m³/s²</b>. Ajusta la velocidad orbital <b>v = √(GM/r)</b> en km/s.¦v = √(GM/r) = √(4.9 × 10¹² ÷ 1.96 × 10⁶) = √(2.5 × 10⁶) ≈ 1581 m/s ≈ 1.58 km/s. El pozo de la Luna es poco profundo, así que esto es solo una quinta parte de la velocidad de una órbita baja alrededor de la Tierra.
2¦Una vuelta a Marte¦Una sonda gira alrededor de <b>Marte</b> a <b>r = 3.6 × 10⁶ m</b> de su centro con una velocidad de <b>v = 3.45 km/s</b>. Una vuelta es la longitud de la circunferencia, 2πr. Ajusta el periodo <b>T = 2πr ÷ v</b> en minutos (π ≈ 3.14).¦2πr = 2 × 3.14 × 3.6 × 10⁶ ≈ 2.26 × 10⁷ m, así que T = 2.26 × 10⁷ ÷ 3450 ≈ 6550 s, y 6550 ÷ 60 ≈ 109 minutos.
3¦Tercera ley de Kepler¦Dos canicas giran alrededor del mismo planeta. La exterior está <b>4 veces</b> más lejos del centro que la interior. La tercera ley de Kepler dice que <b>T² ∝ r³</b>. ¿Cuántas veces más largo es el periodo de la exterior?¦T² crece como r³ = 4³ = 64, así que T crece √64 = 8 veces. La canica exterior recorre 4 veces más distancia a la mitad de velocidad (v ∝ 1/√r), así que tarda 4 × 2 = 8 veces más.
4¦Un sol más pesado¦En la lámina, una canica gira alrededor de una bola pesada, el "sol". Se cambia el sol por otro del <b>mismo tamaño</b> pero con <b>4 veces la masa</b>. ¿Qué ocurre?¦Más masa hunde más la lámina, y el espacio-tiempo: el pozo es más profundo y empinado. La gravedad es más fuerte a la misma distancia, así que una órbita circular allí necesita más velocidad: v = √(GM/r) se duplica cuando M es 4 veces mayor.
5¦Escapar de la Luna¦La Luna tiene <b>GM = 4.9 × 10¹² m³/s²</b> y radio <b>R = 1.74 × 10⁶ m</b>. La velocidad de escape desde su superficie es <b>√2 veces</b> la velocidad de una órbita que roza la superficie, √(GM/R). Ajusta la velocidad de escape en km/s, redondeada a 0.1.¦v_orbit = √(4.9 × 10¹² ÷ 1.74 × 10⁶) = √(2.82 × 10⁶) ≈ 1680 m/s. v_esc = 1.41 × 1680 ≈ 2370 m/s ≈ 2.4 km/s, mucho menos que los 11.2 km/s de la Tierra.
6¦La canica cae en espiral¦En una lámina real, una canica nunca sigue girando: <b>cae en espiral hacia el hoyo</b>. Los planetas llevan <b>miles de millones de años</b> girando alrededor del Sol. ¿Por qué la diferencia?¦La lámina roza la canica y el aire la frena, así que pierde energía y baja en cada vuelta. El espacio no tiene rozamiento ni aire, así que un planeta conserva su energía y sigue en órbita durante miles de millones de años.
7¦Luz de estrellas desviada¦Durante el eclipse total de Sol de <b>1919</b>, las estrellas vistas cerca del Sol aparecieron ligeramente <b>desplazadas</b> respecto a donde se ven de noche. ¿Qué demostró esto?¦La masa del Sol curva el espacio-tiempo, así que la luz de una estrella que pasa cerca sigue un camino curvado: unos 1.75 segundos de arco en el borde del Sol, como predijo Einstein. La Luna solo tapó el resplandor para que se pudieran ver las estrellas.
8¦Peso en la Luna¦Una astronauta tiene una masa de <b>60 kg</b>. En la Luna <b>g = 1.6 N/kg</b>. Ajusta su peso en la Luna, en newtons.¦W = mg = 60 × 1.6 = 96 N. Su masa sigue siendo 60 kg; en la Tierra (g = 10 N/kg) pesa 600 N. Una lámina elástica necesita un peso así para funcionar, y esa es una limitación del modelo.
`);
LABELS('es', `
speed (km/s)¦velocidad (km/s)
period (min)¦periodo (min)
period ratio (×)¦razón de periodos (×)
weight (N)¦peso (N)
Moon¦Luna
Mars¦Marte
planet¦planeta
Sun¦Sol
Earth¦Tierra
star¦estrella
seen here¦se ve aquí
Deeper well; same-distance orbits faster¦Pozo más hondo; órbitas más rápidas
Deeper well; same-distance orbits slower¦Pozo más hondo; órbitas más lentas
Same depth: only the sun's size matters¦Igual hondura: solo importa el tamaño
Shallower well: the marble flies away¦Pozo menos hondo: la canica sale volando
Gravity on the sheet is much stronger¦En la lámina la gravedad es mucho mayor
Planets are too heavy to fall in¦Los planetas pesan demasiado para caer
Friction slows the marble; space has none¦El rozamiento la frena; el espacio no tiene
The Sun's well is not deep enough¦El pozo del Sol no es bastante hondo
The Moon's gravity pulled the light¦La gravedad de la Luna atrajo la luz
The Sun's mass curves the light's path¦La masa del Sol curva el camino de la luz
Hot gas round the Sun acts as a lens¦El gas caliente del Sol hace de lente
The stars moved during the eclipse¦Las estrellas se movieron en el eclipse
`);
