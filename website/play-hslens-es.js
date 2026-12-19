/* Lens & Mirror Bench (hslens): play-screen text in Spanish. */
PLAY('es', `
@hslens
h¦Mide desde el espejo o la lente, con la luz yendo de izquierda a derecha: el objeto está a la izquierda, así que u es negativa. Un espejo cóncavo tiene f negativa y una lente convexa f positiva. Con f en cm, la potencia en dioptrías es P = 100 ÷ f.
1¦Espejo cóncavo¦Un espejo cóncavo tiene distancia focal <b>f = −20 cm</b>. Una vela está a <b>30 cm</b> delante de él, así que <b>u = −30 cm</b>. Desliza la pantalla hasta donde se forma la imagen nítida. Usa 1/v + 1/u = 1/f.¦1/v = 1/f − 1/u = −1/20 + 1/30 = −1/60, así que v = −60 cm. El signo menos indica que la imagen está delante del espejo, así que es real y se puede recoger en una pantalla a 60 cm.
2¦Espejo de maquillaje¦Un espejo de maquillaje es cóncavo con <b>f = −20 cm</b>. Tu cara está a <b>10 cm</b> delante de él (<b>u = −10 cm</b>). Halla v y m = −v/u. ¿Qué imagen ves?¦1/v = −1/20 + 1/10 = +1/20, así que v = +20 cm: la imagen está detrás del espejo, así que es virtual. m = −v/u = −20 ÷ (−10) = +2, así que es derecha y 2 veces más grande.
3¦Lente convexa y pantalla¦Una lente convexa tiene <b>f = +12 cm</b>. Una vela está a <b>20 cm</b> a su izquierda (<b>u = −20 cm</b>). ¿Dónde debe ir la pantalla para recoger una imagen nítida? Usa 1/v − 1/u = 1/f.¦1/v = 1/f + 1/u = 1/12 − 1/20 = 2/60 = 1/30, así que v = +30 cm. m = v/u = 30 ÷ (−20) = −1.5: la imagen es real, invertida y 1.5 veces más grande.
4¦Lentes en contacto¦Una lente convexa con <b>f₁ = +25 cm</b> toca una lente cóncava con <b>f₂ = −50 cm</b>. ¿Cuál es la potencia del par, en dioptrías?¦P₁ = 100 ÷ 25 = +4 D y P₂ = 100 ÷ (−50) = −2 D, así que P = P₁ + P₂ = +2 D. El par es convergente, con f = 100 ÷ 2 = 50 cm.
5¦Telescopio astronómico¦Un telescopio tiene un objetivo de <b>f_o = 100 cm</b> y un ocular de <b>f_e = 5 cm</b>. En ajuste normal la imagen final está en el infinito. ¿Cuál es su aumento?¦m = f_o ÷ f_e = 100 ÷ 5 = 20. Las dos lentes quedan entonces a f_o + f_e = 105 cm una de otra, que es la longitud del tubo.
6¦Fórmula del fabricante de lentes¦Una lente plano-convexa es de vidrio con <b>n = 1.5</b>. Su cara curva tiene radio <b>R = 15 cm</b> y la otra cara es plana. Desliza hasta su distancia focal, usando 1/f = (n − 1)(1/R₁ − 1/R₂).¦La cara plana tiene 1/R₁ = 0 y la cara curva tiene R₂ = −15 cm. 1/f = (1.5 − 1) × (0 + 1/15) = 1/30, así que f = 30 cm, el doble del radio.
`);
LABELS('es', `
image distance v (cm)¦distancia de la imagen v (cm)
screen distance v (cm)¦distancia de la pantalla v (cm)
combined power P (D)¦potencia combinada P (D)
focal length f (cm)¦distancia focal f (cm)
real, inverted, 2× bigger¦real, invertida, 2× mayor
virtual, upright, 2× bigger¦virtual, derecha, 2× mayor
virtual, upright, ½ size¦virtual, derecha, ½ del tamaño
real, inverted, ½ size¦real, invertida, ½ del tamaño
`);
