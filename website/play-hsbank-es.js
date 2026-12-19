/* High-school physics game hsbank (H67, banked turns): play-screen text in Spanish. */
PLAY('es', `
@hsbank
h¦Descompón N en una parte vertical N cos θ que equilibra mg y una parte horizontal N sen θ que da mv²/r. Al dividirlas se obtiene tan θ = v²/(rg): eleva la velocidad al cuadrado y divide entre g tan θ para el radio, o entre rg para tan θ.
1¦¿Qué curva la trayectoria?¦Un avión de pasajeros se inclina para girar. No derrapa hacia el lado y no actúa ningún rozamiento. ¿Qué fuerza proporciona la <b>fuerza centrípeta</b> que curva su trayectoria en un círculo?¦La sustentación N actúa perpendicular a las alas, así que en un viraje se inclina. Su parte vertical N cos θ equilibra el peso mg, y su parte horizontal N sen θ apunta al centro y proporciona mv²/r.
2¦Viraje cerrado¦Un avión de pasajeros vuela a <b>100 m/s</b> (360 km/h) en un viraje horizontal inclinado <b>45°</b> (tan 45° = 1). Ajusta el radio de su giro, <b>r = v²/(g tan θ)</b>.¦r = v²/(g tan θ) = 100² ÷ (10 × 1) = 10000 ÷ 10 = 1000 m. Una inclinación mayor da un N sen θ mayor y por tanto un giro más cerrado.
3¦Viraje suave¦Los aviones de pasajeros suelen inclinarse poco. El mismo avión a <b>100 m/s</b> se inclina solo <b>10°</b>. Usando <b>g = 9.8 m/s²</b> y <b>tan 10° ≈ 0.176</b>, ajusta el radio del giro en km.¦r = 100² ÷ (9.8 × 0.176) = 10000 ÷ 1.725 ≈ 5800 m ≈ 5.8 km. Una inclinación suave produce un giro amplio y cómodo.
4¦Circuito de carreras¦Una curva de un circuito tiene radio <b>40 m</b>. Tiene un peralte tal que un coche a <b>20 m/s</b> no necesita ningún rozamiento. Ajusta el ángulo de peralte, usando <b>tan θ = v²/(rg)</b>.¦tan θ = 20² ÷ (40 × 10) = 400 ÷ 400 = 1, así que θ = 45°. A esta velocidad de diseño, el empuje N de la pista por sí solo sostiene el coche y lo hace girar.
5¦Demasiado rápido¦En esa pista de <b>45°</b> un coche da la vuelta <b>a más de 20 m/s</b>. Ahora N sen θ por sí sola es demasiado pequeña para dar mv²/r. ¿Qué fuerza adicional mantiene al coche en su círculo?¦Ir más rápido requiere más fuerza centrípeta, así que el coche tiende a deslizarse hacia arriba y hacia fuera del peralte. El rozamiento se opone actuando pendiente abajo, y su parte horizontal se suma a N sen θ. Un coche a menos de 20 m/s necesita rozamiento pendiente arriba.
6¦Sentirse pesado¦En un vuelo de prueba, un avión de pasajeros hace un viraje horizontal inclinado <b>60°</b> (cos 60° = 0.5). La parte vertical de la sustentación sigue sosteniendo el peso, <b>N cos θ = mg</b>. Ajusta el peso aparente <b>N</b> en unidades de mg (la "fuerza g").¦N = mg ÷ cos 60° = mg ÷ 0.5 = 2 mg, así que todos a bordo se sienten el doble de pesados: 2 g. Los aviones de pasajeros no pasan de unos 30° de inclinación para que esto sea pequeño.
`);
LABELS('es', `
centre of turn¦centro del giro
seen from behind¦visto desde atrás
top view¦vista desde arriba
level turn¦viraje horizontal
turn radius (m)¦radio de giro (m)
turn radius (km)¦radio de giro (km)
bank angle (°)¦ángulo de inclinación (°)
apparent weight (g)¦peso aparente (g)
Horizontal part of the lift, N sin θ¦Parte horizontal de la sustentación, N sen θ
The weight, mg¦El peso, mg
The engine thrust¦El empuje de los motores
Vertical part of the lift, N cos θ¦Parte vertical de la sustentación, N cos θ
Friction up the slope¦Rozamiento pendiente arriba
Friction down the slope¦Rozamiento pendiente abajo
More weight¦Más peso
No extra force is needed¦No hace falta otra fuerza
`);
