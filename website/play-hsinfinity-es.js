/* Physics game hsinfinity (H86, the infinity mirror): play-screen text in Spanish. Unreviewed translation. */
PLAY('es', `
@hsinfinity
h¦Cada imagen está una ida y vuelta (2d) más honda y conserva R_front × R_back de la luz. Para espejos en ángulo usa 360° ÷ θ − 1. Pasa los cm a m antes de dividir entre c = 3 × 10⁸ m/s.
1¦Profundidad de la imagen¦Un espejo infinito tiene un <b>espejo frontal</b> semitransparente y un <b>espejo trasero</b> completo separados por <b>d = 3 cm</b>. La tira LED está pegada al espejo frontal, y cada imagen está una ida y vuelta más honda. ¿A qué profundidad detrás del espejo frontal aparece la <b>4.ª imagen</b>?¦Una ida y vuelta cruza el hueco y regresa: 2 × 3 = 6 cm. La 4.ª imagen está a 4 idas y vueltas de profundidad: 2n × d = 2 × 4 × 3 = 24 cm.
2¦Imágenes que se apagan¦En cada ida y vuelta la luz se refleja en el espejo trasero (<b>R = 0.95</b>) y en el frontal (<b>R = 0.7</b>). Comparada con la 1.ª imagen, ¿qué tan brillante es la imagen <b>3</b> idas y vueltas más honda, en %?¦Una ida y vuelta conserva 0.7 × 0.95 = 0.665 de la luz. Tras 3 idas y vueltas: 0.665³ = 0.665 × 0.665 × 0.665 ≈ 0.294, cerca del 29 %.
3¦¿Sin fin o no?¦Dos espejos paralelos deberían dar una fila <b>sin fin</b> de imágenes, pero un espejo infinito real muestra un túnel que <b>se apaga</b> tras una docena más o menos. ¿Por qué?¦Cada ida y vuelta sí forma una imagen nueva, pero cada reflexión conserva solo parte de la luz (unos 0.665 por ida y vuelta aquí), así que cada imagen es más tenue que la anterior hasta que ya no se ve. La luz no se frena ni se detiene, y no hay un límite fijo de imágenes.
4¦Espejos en ángulo¦Dos espejos planos se unen con un ángulo <b>θ = 60°</b> y un LED entre ellos. ¿Cuántas imágenes del LED ves? Usa <b>360° ÷ θ − 1</b>.¦360° ÷ 60° = 6 sectores iguales alrededor de la esquina. El propio LED ocupa uno, y aparece una imagen en cada uno de los otros 6 − 1 = 5.
5¦Túnel, no cara¦Miras un espejo infinito en una <b>habitación en penumbra</b>. Ves un túnel LED brillante, pero tu cara apenas se ve, <b>tenue</b>, en el vidrio frontal. ¿Por qué?¦El espejo frontal refleja parte de la luz y deja pasar parte, en ambos sentidos. Tu cara poco iluminada envía poca luz para reflejarse, mientras que los LED brillantes envían mucha más a través del vidrio, así que gana el túnel. Ilumina bien la habitación y tu cara se verá con claridad.
6¦Espejo plano¦Un espejo plano forma una imagen tan lejos <b>detrás</b> de él como el objeto está delante. Tu ojo está <b>40 cm</b> delante del espejo. ¿A qué distancia de tu ojo está la imagen de tu ojo?¦La imagen de tu ojo está 40 cm detrás del espejo y tu ojo 40 cm delante, así que están a 40 + 40 = 80 cm.
7¦Retraso de la luz¦El hueco entre los espejos es <b>d = 4 cm</b>. La luz que forma la <b>3.ª imagen</b> hace 3 idas y vueltas por el hueco antes de salir. Con <b>c = 3 × 10⁸ m/s</b>, ¿cuánto tardan esas idas y vueltas, en nanosegundos (1 ns = 10⁻⁹ s)?¦Distancia = 2 × 3 × 4 = 24 cm = 0.24 m. Tiempo = distancia ÷ c = 0.24 ÷ (3 × 10⁸) = 0.8 × 10⁻⁹ s = 0.8 ns, demasiado poco para que tu ojo lo note.
8¦Imágenes brillantes¦Di que la 1.ª imagen tiene <b>100 %</b> de brillo. Cada imagen más honda conserva <b>0.665</b> del brillo de la anterior. ¿Cuántas imágenes, contando la 1.ª, brillan más del <b>10 %</b>?¦100 % → 66.5 % → 44.2 % → 29.4 % → 19.6 % → 13.0 % → 8.6 %. Las primeras 6 imágenes superan el 10 %; la 7.ª ya ha bajado de él.
`);
LABELS('es', `
depth (cm)¦profundidad (cm)
brightness (%)¦brillo (%)
images¦imágenes
distance (cm)¦distancia (cm)
delay (ns)¦retraso (ns)
Mirrors can only make 10 images¦Los espejos solo forman 10 imágenes
Each bounce loses some light¦Cada rebote pierde algo de luz
Light slows down far inside¦La luz se frena muy adentro
Far images are too small to exist¦Las lejanas son tan pequeñas que no existen
Glass lets light pass one way only¦El vidrio deja pasar luz en un solo sentido
Front glass reflects nothing¦El vidrio frontal no refleja nada
Bright LEDs outshine your reflection¦Los LED brillantes opacan tu reflejo
Warm LEDs stop the glass reflecting¦Los LED calientes impiden el reflejo
`);
