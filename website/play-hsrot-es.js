/* High-school physics game hsrot (Spin Lab, topic H25): play-screen text in Spanish. */
PLAY('es', `
@hsrot
h¦Primero halla I a partir de la forma, y traslada el eje con I = I_cm + Md². Solo la parte de la fuerza perpendicular al brazo hace girar, así que τ = rF sen θ, y luego α = τ/I igual que a = F/m.
1¦Equilibra la varilla¦Una varilla ligera de <b>100 cm</b> lleva <b>2 kg</b> en la marca de 0 cm, <b>3 kg</b> en 40 cm y <b>5 kg</b> en 100 cm. Desliza el apoyo hasta el <b>centro de masa</b> para que la varilla quede en equilibrio.¦x_cm = (2 × 0 + 3 × 40 + 5 × 100)/(2 + 3 + 5) = 620/10 = 62 cm. El centro de masa queda más cerca del extremo pesado de 5 kg, no en la mitad de 50 cm.
2¦¿Qué fórmula?¦El <b>disco</b> del recuadro naranja tiene masa <b>4 kg</b> y radio <b>0.5 m</b>. Gira alrededor del eje que pasa por su centro, perpendicular a su cara. ¿Cuál es su momento de inercia?¦Para un disco uniforme I = ½MR² = ½ × 4 × 0.5² = 0.5 kg·m². 1 kg·m² es MR² de un anillo, 0.4 kg·m² es ⅖MR² de una esfera maciza y 0.25 kg·m² es ¼MR² de un disco respecto a un diámetro.
3¦Traslada el eje¦Una varilla uniforme de masa <b>3 kg</b> y longitud <b>2 m</b> tiene I_cm = ML²/12 = <b>1 kg·m²</b> respecto a su centro. Ahora gira alrededor de un eje paralelo a <b>0.5 m</b> del centro. Ajusta su momento de inercia respecto a ese eje.¦I = I_cm + Md² = 1 + 3 × 0.5² = 1 + 0.75 = 1.75 kg·m². Respecto a un extremo (d = 1 m) sería 1 + 3 = 4 kg·m², que es ML²/3.
4¦Empuja la puerta¦Una estudiante empuja el borde de una puerta, a <b>0.8 m</b> de la bisagra, con <b>50 N</b> a <b>30°</b> de la puerta. El momento de inercia de la puerta respecto a la bisagra es <b>4 kg·m²</b>. Halla su aceleración angular α = τ/I.¦τ = rF sen θ = 0.8 × 50 × sen 30° = 0.8 × 50 × 0.5 = 20 N·m, así que α = τ/I = 20 ÷ 4 = 5 rad/s². Olvidar el sen 30° daría 10 rad/s².
5¦Carrera en la rampa¦Un <b>anillo</b>, un <b>disco</b> y una <b>esfera maciza</b> se sueltan a la vez desde lo alto de rampas idénticas de <b>1.75 m</b> de altura y ruedan sin deslizar. ¿Cuál llega primero abajo?¦v = √(2gh/(1 + k²/R²)) y k²/R² vale ⅖ para la esfera, ½ para el disco y 1 para el anillo, así que la esfera pone la menor energía en girar y gana. Llega a √(2 × 10 × 1.75/1.4) = √25 = 5 m/s; el anillo llega último.
6¦Almacén en el volante¦Un volante de inercia con momento de inercia <b>2 kg·m²</b> gira a <b>30 rad/s</b>. ¿Cuánta energía cinética de rotación almacena, <b>KE = ½Iω²</b>?¦KE = ½Iω² = ½ × 2 × 30² = 900 J. Su momento angular es L = Iω = 2 × 30 = 60 kg·m²/s; olvidar el ½ daría 1800 J.
`);
LABELS('es', `
support position x (cm)¦posición del apoyo x (cm)
moment of inertia I (kg·m²)¦momento de inercia I (kg·m²)
angular acceleration α (rad/s²)¦aceleración angular α (rad/s²)
rotational KE (J)¦KE de rotación (J)
the ring¦el anillo
the disc¦el disco
the solid sphere¦la esfera maciza
all at the same time¦todos a la vez
light rod, 100 cm¦varilla ligera, 100 cm
ring¦anillo
disc¦disco
solid sphere¦esfera maciza
rod¦varilla
axis¦eje
new axis¦eje nuevo
wall¦pared
hinge¦bisagra
top view¦vista desde arriba
rolling, no slipping¦rueda sin deslizar
`);
