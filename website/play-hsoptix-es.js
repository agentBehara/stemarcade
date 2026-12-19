/* Middle-school game hsoptix (H100, light behaviours): play-screen text in Spanish. */
PLAY('es', `
@hsoptix
h¦Mide los ángulos desde la normal. Para una sombra, compara las distancias a la lámpara: la sombra es mayor que el objeto en el mismo factor. En las rondas de elegir, pregúntate qué le pasa a la luz: ¿rebota, se desvía, se separa en colores, se junta en un punto, se abre, es absorbida, atraviesa o vuelve como otro color?
1¦Rebote en el espejo¦Un rayo láser llega a un espejo plano. El ángulo entre el rayo y la <b>normal</b> (la línea discontinua a 90° del espejo) es de <b>35°</b>. Ajusta el ángulo de reflexión, medido desde la normal.¦La ley de la reflexión: el ángulo de reflexión es igual al ángulo de incidencia, ambos medidos desde la normal. Entran 35°, así que salen 35°. (Medidos desde la superficie del espejo, ambos ángulos serían 90° − 35° = 55°.)
2¦Tamaño de la sombra¦Una lámpara ilumina una tarjeta de <b>10 cm</b> de alto colocada a <b>20 cm</b> de la lámpara. Una pantalla está a <b>60 cm</b> de la lámpara. La luz viaja en línea recta. ¿Qué altura tiene la sombra de la tarjeta en la pantalla?¦Los rayos de la lámpara que pasan por arriba y por abajo de la tarjeta se abren en línea recta y forman triángulos semejantes. La pantalla está 60 ÷ 20 = 3 veces más lejos de la lámpara que la tarjeta, así que la sombra mide 3 × 10 = 30 cm de alto.
3¦Orden del arcoíris¦Después de un chubasco el Sol está detrás de ti y un <b>arcoíris</b> aparece en la lluvia delante de ti. ¿Qué lista da sus colores en orden, desde el <b>borde exterior</b> del arco hacia dentro?¦Dentro de cada gota de lluvia la luz del Sol se desvía, se refleja en el fondo de la gota y se desvía otra vez, y cada color se desvía una cantidad distinta: el rojo lo menos y el violeta lo más. Por eso el rojo siempre está en el borde exterior y el violeta en el interior: rojo, naranja, amarillo, verde, azul, añil, violeta.
4¦A través de un prisma¦Un haz estrecho de luz blanca atraviesa un <b>prisma</b> de vidrio y sale como un abanico de colores sobre una pantalla. ¿Qué comportamiento de la luz es este?¦El vidrio desvía (refracta) cada color una cantidad un poco distinta, el violeta lo más y el rojo lo menos, así que el haz blanco se abre en sus colores. Separar la luz blanca en colores se llama dispersión.
5¦La lupa¦En un día soleado se sostiene una lupa sobre una hoja de papel. Debajo aparece un <b>punto diminuto y muy brillante</b> y el papel se calienta. ¿Qué hace la lente con la luz del Sol? (Nunca mires al Sol a través de una lente.)¦Una lupa es una lente convexa (convergente): más gruesa en el centro, desvía hacia dentro los rayos paralelos del Sol para que se junten en un punto, el foco. Toda la luz que llegó a la lente cae en ese punto diminuto, por eso es brillante y caliente. Una lente cóncava, en cambio, abriría los rayos.
6¦Camiseta negra¦Una camiseta <b>negra</b> y una camiseta <b>blanca</b> cuelgan bajo el mismo sol. Después de una hora la negra está mucho más caliente. ¿Qué le pasa a la mayor parte de la luz que llega a la camiseta negra?¦Una superficie negra absorbe casi todos los colores de la luz, y la energía absorbida calienta la tela. Una superficie blanca refleja la mayor parte de la luz, así que se mantiene más fresca. Por eso la ropa de colores claros se siente más fresca en verano.
7¦Fibra óptica¦Una delgada <b>fibra óptica</b> de vidrio lleva las señales de internet como pulsos de luz, incluso por las curvas del cable. La luz se queda dentro del vidrio todo el camino. ¿Qué la mantiene dentro?¦La luz en el núcleo de vidrio llega a la pared con un ángulo grande, mayor que el ángulo crítico, así que toda se refleja de vuelta al núcleo: reflexión total interna. Avanza en zigzag, curva tras curva, y así la fibra transmite la luz de un extremo a otro casi sin pérdidas.
8¦Brillo bajo UV¦En un cuarto oscuro una lámpara <b>ultravioleta (UV)</b> ilumina una página marcada con un rotulador fluorescente y una roca especial. No podemos ver la luz UV, pero la tinta y la roca brillan con luz <b>visible</b> intensa. ¿Qué comportamiento es este?¦La tinta y algunos minerales emiten fluorescencia: absorben la luz ultravioleta invisible y enseguida devuelven la energía como luz visible, aquí verde y amarilla. Cuando se apaga la lámpara UV, el brillo se detiene.
`);
LABELS('es', `
angle of reflection (°)¦ángulo de reflexión (°)
shadow height (cm)¦altura de la sombra (cm)
normal¦normal
mirror¦espejo
lamp¦lámpara
object¦objeto
screen¦pantalla
Violet, indigo, blue, green, yellow, orange, red¦Violeta, añil, azul, verde, amarillo, naranja, rojo
Red, orange, yellow, green, blue, indigo, violet¦Rojo, naranja, amarillo, verde, azul, añil, violeta
Red, yellow, orange, green, indigo, blue, violet¦Rojo, amarillo, naranja, verde, añil, azul, violeta
Red, orange, yellow, blue, green, indigo, violet¦Rojo, naranja, amarillo, azul, verde, añil, violeta
Dispersion¦Dispersión
Reflection¦Reflexión
Absorption¦Absorción
Fluorescence¦Fluorescencia
Diverging: it spreads the light out¦Diverge: abre la luz
Reflection: it bounces light back¦Reflexión: devuelve la luz
Focusing: it brings light to a point¦Enfoca: junta la luz en un punto
Dispersion: it splits light into colours¦Dispersión: separa la luz en colores
It is reflected back¦Se refleja
It passes straight through¦La atraviesa sin más
It is focused to a point¦Se enfoca en un punto
It is absorbed and turns into heat¦Se absorbe y se convierte en calor
The glass absorbs the light¦El vidrio absorbe la luz
Total internal reflection at the walls¦Reflexión total interna en las paredes
The fibre splits light into colours¦La fibra separa la luz en colores
The light fluoresces in the glass¦La luz emite fluorescencia en el vidrio
Reflection: UV bounces off¦Reflexión: la UV rebota
Refraction: UV bends¦Refracción: la UV se desvía
Fluorescence: UV in, visible light out¦Fluorescencia: entra UV, sale luz visible
Shadow: UV is blocked¦Sombra: la UV queda bloqueada
`);
