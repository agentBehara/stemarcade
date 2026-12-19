/* High-school physics game hskeel (H56, torque and the canting keel): play-screen text in Spanish. */
PLAY('es', `
@hskeel
h¦Traza la vertical que pasa por el eje. El brazo de palanca es la distancia horizontal de esa línea al bulbo, no la longitud del puntal.
1¦¿Hacia dónde?¦El viento de la izquierda escora el velero a la derecha. Para enderezarlo, ¿la quilla debe girar hacia <b>P</b> o hacia <b>Q</b>?¦Hacia el viento (P), el bulbo se aleja más por el lado de barlovento, así que su peso tiene un brazo de palanca mayor y un momento mayor que endereza el barco. En Q su peso ayudaría al viento.
2¦Brazo de palanca¦El velero escora <b>30°</b> con la quilla en su línea central. El puntal mide <b>4 m</b>. Ajusta el brazo de palanca <b>d = L sen θ</b> del peso del bulbo.¦Sin giro, el puntal está a 30° de la vertical, así que d = 4 × sen 30° = 4 × 0.5 = 2 m.
3¦Momento adrizante¦El bulbo tiene masa <b>2500 kg</b> y brazo de palanca <b>2 m</b>. Ajusta su momento adrizante <b>τ = m g d</b> en kN·m (g = 10 N/kg).¦τ = m g d = 2500 × 10 × 2 = 50 000 N·m = 50 kN·m.
4¦Gira la quilla¦Ahora el velero escora <b>23°</b> y la quilla gira <b>30°</b> hacia el viento, así que el puntal queda a <b>53°</b> de la vertical (sen 53° ≈ 0.8). Ajusta el nuevo brazo de palanca.¦d = L sen(23° + 30°) = 4 × sen 53° ≈ 4 × 0.8 = 3.2 m: un 60 % más que los 2 m de antes, así que el bulbo endereza el barco un 60 % más.
5¦Equilibra la racha¦Una racha escora el velero <b>20°</b> con un momento de <b>80 kN·m</b>. La quilla sola debe equilibrarlo (2500 kg, puntal de 4 m, sen 53° ≈ 0.8). Ajusta el ángulo de giro.¦Hace falta d = 80 000 ÷ (2500 × 10) = 3.2 m, así que sen θ = 3.2 ÷ 4 = 0.8 y θ = 53°. La escora aporta 20°, así que el giro debe añadir 53° − 20° = 33°.
6¦El brazo más largo¦¿Con qué ángulo respecto a la vertical tiene el peso del bulbo el <b>brazo de palanca más largo</b>?¦d = L sen θ es máximo cuando sen θ = 1, a 90°, donde d = L. Hacia abajo, d = 0. Las quillas reales se paran cerca de 40° porque un puntal más plano acerca el bulbo a la superficie.
`);
LABELS('es', `
wind¦viento
pivot¦eje
heel¦escora
keel¦quilla
keel angle from the vertical¦ángulo de la quilla respecto a la vertical
lever arm d (m)¦brazo de palanca d (m)
torque (kN·m)¦momento (kN·m)
cant (°)¦giro de quilla (°)
P: towards the wind¦P: hacia el viento
Q: away from the wind¦Q: alejándose del viento
Keep it on the centre line¦Dejarla en la línea central
It makes no difference¦Da igual
90°: the strut horizontal¦90°: el puntal horizontal
0°: straight down¦0°: hacia abajo
The same at every angle¦Igual con cualquier ángulo
`);
