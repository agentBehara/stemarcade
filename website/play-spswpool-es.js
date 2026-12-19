/* Real-world game spswpool (H191, pool volume, heating, ppm dosing and pump turnover): play-screen text in Spanish. Unreviewed translation. */
PLAY('es', `
@spswpool
h¦Cuida las unidades: 1 MJ = 1 000 000 J, 1 kW = 1000 J/s, 1 h = 3600 s, 1 g = 1000 mg y 1 kg = 1000 g.
1¦Volumen con fondo inclinado¦Una piscina mide <b>25 m</b> de largo y <b>10 m</b> de ancho. Su fondo baja de forma uniforme desde <b>1 m</b> de profundidad en un extremo hasta <b>2 m</b> en el otro. ¿Qué volumen de agua contiene?¦Profundidad media = (1 + 2) ÷ 2 = 1.5 m, así que V = 25 × 10 × 1.5 = 375 m³.
2¦Masa del agua¦Cada metro cúbico de agua tiene una masa de <b>1000 kg</b> (1 tonelada). ¿Cuál es la masa de los <b>375 m³</b> de agua, en toneladas?¦375 m³ × 1000 kg = 375 000 kg, es decir 375 toneladas.
3¦Calor para calentarla¦Hay que calentar la piscina <b>2 °C</b>. Con m = <b>375 000 kg</b> y c = <b>4200 J/(kg·°C)</b>, ¿cuánto calor hace falta, en MJ?¦Q = m × c × ΔT = 375 000 × 4200 × 2 = 3 150 000 000 J = 3150 MJ.
4¦Tiempo de calentamiento¦Un calentador de <b>100 kW</b> aporta los <b>3150 MJ</b>. Si no se pierde calor, ¿cuántas horas tarda?¦100 kW = 100 000 J/s, así que t = 3 150 000 000 ÷ 100 000 = 31 500 s, y 31 500 ÷ 3600 = 8.75 h.
5¦Dosis de desinfectante¦El agua necesita <b>2 ppm</b> de desinfectante, es decir 2 mg en cada litro. ¿Cuántos gramos hacen falta para <b>375 000 L</b>?¦2 × 375 000 = 750 000 mg, y 750 000 ÷ 1000 = 750 g.
6¦Concentración del producto¦El producto que se vende a la piscina solo es activo en un <b>10 %</b>. ¿Cuántos kilogramos de producto contienen los <b>750 g</b> necesarios?¦Solo el 10 % es activo, así que el producto necesario = 750 ÷ 0.10 = 7500 g = 7.5 kg.
7¦Cubrir de noche¦Muchas piscinas exteriores se <b>cubren por la noche</b>. ¿Cuál es el motivo principal?¦Cada kilogramo de agua que se evapora se lleva unos 2 260 000 J de calor, así que la evaporación es la mayor pérdida de calor de una piscina. Una cubierta evita casi toda y además impide que entren hojas y polvo.
8¦Renovación con la bomba¦La bomba debe pasar los <b>375 m³</b> completos por el filtro cada <b>6 h</b>. ¿Qué caudal necesita, en m³ por hora?¦caudal = volumen ÷ tiempo = 375 ÷ 6 = 62.5 m³ por hora, unos 17 L cada segundo.
`);
LABELS('es', `
pool volume (m³)¦volumen de la piscina (m³)
water mass (t)¦masa del agua (t)
heat needed (MJ)¦calor necesario (MJ)
pool heating time (h)¦tiempo de calentamiento de la piscina (h)
sanitiser needed (g)¦desinfectante necesario (g)
product needed (kg)¦producto necesario (kg)
pump flow (m³/h)¦caudal de la bomba (m³/h)
It stops the water from freezing every night¦Evita que el agua se congele cada noche
It cuts evaporation, which removes heat¦Reduce la evaporación, que quita calor
It keeps the water from getting too dense¦Evita que el agua se vuelva demasiado densa
It makes the filter pump work much faster¦Hace que la bomba del filtro vaya más rápido
`);
