/* Maths chapter game m9parallel: play-screen text in Spanish. */
PLAY('es', `
@m9parallel
h¦Busca qué pareja forman los dos ángulos: iguales (correspondientes, alternos, opuestos por el vértice) o que suman 180° (par lineal, conjugados internos). Si ninguna pareja sirve, traza una paralela más.
1¦Par lineal¦Una carretera que cruza forma un ángulo de <b>38°</b> con una carretera recta. ¿Cuánto mide el ángulo de al lado, sobre la misma recta?¦Los ángulos sobre una recta suman 180°: 180° − 38° = 142°.
2¦Ángulos alternos¦Dos carreteras paralelas son cortadas por otra. Dos ángulos alternos internos miden <b>(3x + 10)°</b> y <b>70°</b>. Halla <b>x</b>.¦Los ángulos alternos internos son iguales: 3x + 10 = 70, así que 3x = 60 y x = 20.
3¦Conjugados internos¦Dos ángulos conjugados internos entre carreteras paralelas miden <b>(2x)°</b> y <b>(x + 30)°</b>. Halla <b>x</b>.¦Los conjugados internos suman 180°: 2x + x + 30 = 180, así que 3x = 150 y x = 50. Los ángulos miden 100° y 80°.
4¦Prueba de paralelas¦Una recta corta a otras dos. Los dos ángulos conjugados internos que forma miden <b>95°</b> y <b>85°</b>. ¿Qué puedes decir?¦95° + 85° = 180°. Cuando los conjugados internos suman exactamente 180°, las rectas son paralelas. Si sumaran menos de 180°, las rectas se cortarían por ese lado.
5¦Triángulo y paralela¦Una recta que pasa por el vértice superior de un triángulo es <b>paralela</b> a la base. Forma ángulos de <b>50°</b> y <b>60°</b> con los dos lados. ¿Cuánto mide el ángulo superior del triángulo?¦Los tres ángulos del vértice están sobre una recta: 50° + ángulo superior + 60° = 180°, así que el ángulo superior mide 70°. Como ángulos alternos, 50° y 60° son también los ángulos de la base.
6¦Barra doblada¦Dos estantes paralelos están unidos por una barra doblada. La barra forma <b>35°</b> con el estante de arriba y <b>40°</b> con el de abajo. ¿Cuánto mide el ángulo del codo?¦Traza por el codo una recta paralela a los estantes. Divide el codo en dos ángulos alternos: 35° + 40° = 75°.
7¦Nombra la pareja¦Dos ángulos están <b>entre</b> dos rectas paralelas, a <b>lados opuestos</b> de la transversal. ¿Cómo se llaman?¦Entre las rectas y a lados opuestos de la transversal: ángulos alternos internos, que son iguales. Los conjugados internos están entre las rectas pero del mismo lado.
8¦Ángulo exterior¦Dos ángulos de un triángulo miden <b>45°</b> y <b>75°</b>. Se prolonga el lado del tercer vértice. ¿Cuánto mide el ángulo <b>exterior</b> allí?¦Un ángulo exterior es igual a la suma de los dos ángulos interiores opuestos: 45° + 75° = 120°. (Comprobación: el tercer ángulo mide 60°, y 180° − 60° = 120°.)
`);
LABELS('es', `
angle next to it (°)¦ángulo de al lado (°)
value of x¦valor de x
top angle (°)¦ángulo superior (°)
angle at the bend (°)¦ángulo del codo (°)
exterior angle (°)¦ángulo exterior (°)
The two lines are parallel¦Las dos rectas son paralelas
The lines meet on that side¦Se cortan por ese lado
The lines meet on the other side¦Se cortan por el otro lado
We cannot tell without more angles¦Hacen falta más ángulos para saberlo
corresponding angles¦ángulos correspondientes
alternate interior angles¦ángulos alternos internos
co-interior angles¦ángulos conjugados internos
vertically opposite angles¦ángulos opuestos por el vértice
`);
