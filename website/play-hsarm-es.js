/* Real-world game hsarm (H163, robot arms): play-screen text in Spanish. */
PLAY('es', `
@hsarm
h¦Dibuja el brazo como líneas rectas y busca una línea recta o un triángulo rectángulo. Para el momento de fuerza usa la distancia horizontal de la articulación a la carga, en metros, y g = 10 m/s².
1¦Alcance máximo¦Un brazo robótico tiene un brazo superior (del hombro al codo) de <b>40 cm</b> y un antebrazo (del codo a la pinza) de <b>30 cm</b>. Las dos articulaciones giran libremente. ¿Cuál es la distancia <b>más lejana</b> del hombro a la que llega la pinza?¦La pinza llega más lejos cuando el brazo está recto y los dos eslabones apuntan en la misma dirección: 40 + 30 = 70 cm. El borde exterior del espacio de trabajo es un círculo de radio 70 cm alrededor del hombro.
2¦Plegado hacia atrás¦El mismo brazo (eslabones de <b>40 cm</b> y <b>30 cm</b>) dobla el codo del todo hacia atrás, de modo que el antebrazo queda sobre el brazo superior. ¿Cuál es la distancia <b>más corta</b> al hombro a la que puede llegar la pinza?¦Plegado, el antebrazo apunta en sentido contrario: 40 − 30 = 10 cm. La pinza nunca puede acercarse a menos de 10 cm, así que el espacio de trabajo es un anillo de 10 cm a 70 cm alrededor del hombro.
3¦Levanta el brazo¦El brazo se mantiene <b>recto</b> (eslabones de 40 cm y 30 cm en línea) y el hombro lo levanta <b>30°</b> sobre la horizontal. ¿A qué altura sobre el hombro está la pinza? (sin 30° = 0.5)¦El brazo recto mide 40 + 30 = 70 cm. Altura = 70 × sin 30° = 70 × 0.5 = 35 cm sobre el hombro.
4¦Codo a 90°¦Ahora el brazo superior (<b>40 cm</b>) apunta en horizontal y el codo está doblado <b>90°</b>, así que el antebrazo (<b>30 cm</b>) apunta hacia arriba. ¿A qué distancia del hombro está la pinza?¦Los eslabones forman un ángulo recto en el codo, así que por Pitágoras d = √(40² + 30²) = √(1600 + 900) = √2500 = 50 cm.
5¦Sostén la carga¦El brazo recto (eslabones de 40 cm y 30 cm) se mantiene <b>horizontal</b> con una carga de <b>2 kg</b> colgada de la pinza. Sin contar el peso del propio brazo, ¿qué momento de fuerza debe dar el hombro para sostenerla quieta? (g = 10 m/s²)¦Peso F = mg = 2 × 10 = 20 N. Su distancia horizontal al hombro es d = 0.4 + 0.3 = 0.7 m. Momento τ = F × d = 20 × 0.7 = 14 N·m.
6¦Elige una caja de engranajes¦El hombro debe dar <b>14 N·m</b>, pero su motor da solo <b>0.5 N·m</b>. Una caja de engranajes multiplica el momento por su relación de transmisión. ¿Qué relación hace falta? (sin pérdidas por rozamiento)¦Relación = momento necesario ÷ momento del motor = 14 ÷ 0.5 = 28, una caja 28 : 1. El precio es la velocidad: el hombro gira 28 veces más despacio que el motor.
7¦El paso más pequeño¦Un codificador en la articulación del hombro cuenta <b>4096</b> pasos en una vuelta completa. La punta de la pinza está a <b>0.7 m</b> del hombro. ¿Cuánto se mueve la punta por <b>una cuenta</b>, en mm, con 2 decimales?¦En una vuelta la punta recorre un círculo de 2π × 700 ≈ 4398 mm. Una cuenta la mueve 4398 ÷ 4096 ≈ 1.07 mm. Una punta más alejada, o menos cuentas, harían cada paso más grande.
8¦Trabajar junto a personas¦Un <b>cobot</b> (robot colaborativo) trabaja en un banco justo al lado de una persona, sin jaula alrededor. ¿Qué idea de diseño mantiene a salvo a la persona?¦Los cobots se mueven despacio, limitan la fuerza con la que empujan, detectan un golpe y se detienen al instante, y una cortina de luz para el brazo cuando alguien entra en su espacio. La velocidad, el agarre o la confianza por sí solos no protegen a nadie.
`);
LABELS('es', `
shoulder¦hombro
elbow¦codo
gripper¦pinza
controller¦controlador
gearbox¦caja de engranajes
motor¦motor
needed¦necesario
encoder¦codificador
counts per turn¦cuentas por vuelta
one count¦una cuenta
cobot¦cobot
worker¦trabajadora
light curtain¦cortina de luz
arm reach (cm)¦alcance del brazo (cm)
closest reach (cm)¦alcance más corto (cm)
gripper height (cm)¦altura de la pinza (cm)
gripper distance (cm)¦distancia a la pinza (cm)
shoulder torque (N·m)¦momento en el hombro (N·m)
gear ratio (: 1)¦relación de transmisión (: 1)
tip step (mm)¦paso de la punta (mm)
Run at full speed to finish sooner¦Ir a toda velocidad para acabar antes
Grip harder so parts never drop¦Apretar más para que nada se caiga
Limit speed and force; stop on contact¦Limitar velocidad y fuerza; parar al tocar
Trust the worker to keep clear¦Confiar en que la persona se aparte
`);
