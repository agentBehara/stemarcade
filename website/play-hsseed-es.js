/* Real-world game hsseed (H91, the seed coating drum): play-screen text in Spanish. */
PLAY('es', `
@hsseed
h¦Pasa los litros a mililitros (× 1000) y los kilogramos a gramos antes de dividir. Para el tamaño de los pellets, recuerda que el volumen crece como el cubo del diámetro.
1¦Masa del recubrimiento¦Un lote de <b>2 kg</b> de semilla recibe una capa cuya masa es el <b>15 %</b> de la masa de la semilla. Ajusta la masa de recubrimiento que debe poner el tambor, en kg.¦Masa del recubrimiento = 15 % × 2 kg = 0.15 × 2 = 0.3 kg, así que el lote recubierto pesa 2 + 0.3 = 2.3 kg.
2¦Tiempo de pulverización¦La capa se pulveriza como <b>0.3 L</b> de aglutinante líquido, bombeado por la boquilla a <b>20 mL/min</b> para que las semillas nunca se empapen. ¿Cuánto dura la pulverización, en minutos?¦0.3 L = 300 mL, y tiempo = volumen ÷ caudal = 300 ÷ 20 = 15 min.
3¦Velocidad crítica¦Si gira demasiado rápido, las semillas quedan pegadas a la pared y dejan de voltear. Esa <b>velocidad crítica</b> es <b>N = 42.3 ÷ √D</b> rpm, con D el diámetro del tambor en metros. El tambor mide <b>0.36 m</b> de ancho. Ajusta su velocidad crítica en rpm.¦√0.36 = 0.6, así que N = 42.3 ÷ 0.6 = 70.5 rpm. El tambor se hace girar a un 30 a 50 % de este valor, unas 21 a 35 rpm, para que las semillas rueden y caigan en cascada.
4¦Contar semillas diminutas¦La semilla de cebolla es pequeña: unas <b>250 semillas</b> en cada gramo. ¿Cuántas semillas hay en una bolsa de <b>1 kg</b>? Da la respuesta en miles.¦1 kg = 1000 g, así que la bolsa contiene 1000 × 250 = 250 000 semillas, es decir, 250 mil.
5¦¿Por qué pellets?¦Las semillas pequeñas e irregulares, como la de cebolla, se suelen <b>peletizar</b> en bolitas redondas antes de sembrar. ¿Por qué ayuda esto a una <b>sembradora de precisión</b>?¦Una sembradora de precisión toma semillas sueltas con agujeros o celdas de un solo tamaño. Las semillas diminutas e irregulares se atascan o salen de dos en dos o de tres en tres, pero los pellets redondos de tamaño uniforme fluyen bien y caen de uno en uno con una separación pareja. La capa no sustituye al agua ni hace brotar una semilla muerta.
6¦Lotes por hora¦Un lote de recubrimiento tarda <b>12 min</b> desde la carga hasta el vaciado, y cada lote lleva <b>25 kg</b> de semilla. Ajusta el rendimiento del tambor en kg de semilla por hora.¦60 ÷ 12 = 5 lotes por hora, y 5 × 25 kg = 125 kg de semilla por hora.
7¦Grosor del pellet¦Una semilla de <b>1 mm</b> de ancho se peletiza hasta que el pellet tiene <b>8 veces</b> el volumen de la semilla. Tomando ambos como esferas, ajusta el grosor de la capa en mm.¦El volumen crece como el cubo del diámetro, y 8 = 2 × 2 × 2, así que el pellet mide 2 × 1 = 2 mm de ancho. La capa añade (2 − 1) ÷ 2 = 0.5 mm por cada lado.
8¦Orden de las etapas¦Un lote pasa por cinco etapas, dadas aquí desordenadas: <b>secar</b>, <b>tamizar</b>, <b>cargar</b>, <b>pulverizar</b> y <b>voltear</b>. ¿Qué orden es el correcto?¦Primero se cargan las semillas y se ponen a voltear, para que todas se mantengan en movimiento. Luego se pulveriza el aglutinante mientras voltean, para que la capa se reparta por igual. El aire caliente seca la capa para que los pellets no se peguen, y al final el tamiz quita el polvo y los grumos.
`);
LABELS('es', `
hopper¦tolva
binder¦aglutinante
nozzle¦boquilla
drum¦tambor
warm air¦aire caliente
sieve¦tamiz
seed¦semilla
coating (kg)¦recubrimiento (kg)
spray time (min)¦tiempo de pulverización (min)
critical speed (rpm)¦velocidad crítica (rpm)
seeds (thousands)¦semillas (miles)
throughput (kg/h)¦rendimiento (kg/h)
coat thickness (mm)¦grosor de la capa (mm)
Pellets sprout with no water at all¦Los pellets brotan sin nada de agua
Even, round pellets drop one at a time¦Los pellets redondos e iguales caen de uno en uno
The coat makes every seed sprout¦La capa hace brotar todas las semillas
Pellets are lighter, so they fly further¦Los pellets pesan menos y vuelan más lejos
Feed, spray, tumble, sieve, dry¦Cargar, pulverizar, voltear, tamizar, secar
Feed, tumble, dry, spray, sieve¦Cargar, voltear, secar, pulverizar, tamizar
Feed, tumble, spray, dry, sieve¦Cargar, voltear, pulverizar, secar, tamizar
Spray, feed, tumble, dry, sieve¦Pulverizar, cargar, voltear, secar, tamizar
`);
