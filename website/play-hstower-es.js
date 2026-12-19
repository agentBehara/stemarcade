/* Maths game hstower (H66, maths of a transmission tower): play-screen text in Spanish. Unreviewed translation. */
PLAY('es', `
@hstower
h¦Altura a partir de un ángulo: multiplica la distancia por tan θ. El término n-ésimo de una progresión aritmética es el primer término más (n − 1) pasos. Suma una progresión aritmética con Sₙ = n/2 [2a + (n − 1)d]. Una diagonal es la hipotenusa de un triángulo rectángulo. Una pirámide contiene un tercio de la caja con la misma base y altura.
1¦Altura por ángulo¦Una topógrafa está a <b>40 m</b> de la base de una torre de alta tensión y ve su punta con un ángulo de elevación de <b>45°</b> (toma el instrumento al nivel del suelo). Ajusta la altura <b>h</b> de la torre.¦h = d tan θ = 40 × tan 45° = 40 × 1 = 40 m. A 45° lo que sube es igual a lo que avanza, así que la torre es exactamente tan alta como lejos está la topógrafa.
2¦La cuarta cruceta¦El equipo fija las crucetas a pasos iguales: la más baja (<b>n = 1</b>) a <b>18 m</b>, y cada una de las siguientes <b>4 m</b> más arriba. Sube la <b>4.ª</b> cruceta a su altura.¦Las alturas forman una progresión aritmética con a = 18 y d = 4: a₄ = 18 + (4 − 1) × 4 = 18 + 12 = 30 m. Un error común es 18 + 4 × 4 = 34 m, que cuenta un paso de más.
3¦Pernos para seis paneles¦Al subir por la torre cada panel necesita menos pernos: el panel de abajo necesita <b>50</b>, el siguiente <b>46</b>, luego <b>42</b>, y así sucesivamente. ¿Cuántos pernos necesitan en total los <b>6</b> paneles de abajo?¦Los números forman una progresión aritmética con a = 50, d = −4 y n = 6: S₆ = 6/2 × [2 × 50 + 5 × (−4)] = 3 × 80 = 240. 300 ignora la disminución, 228 usa 6 pasos en lugar de 5, y 180 es solo 6 veces el número del panel de arriba.
4¦La barra diagonal¦Un panel del cuerpo superior recto de la torre mide <b>3 m</b> de ancho y <b>4 m</b> de alto y está arriostrado de esquina a esquina por una barra diagonal. Corta la barra de acero a la longitud <b>L</b> de esa diagonal.¦Ancho, alto y diagonal forman un triángulo rectángulo: L = √(3² + 4²) = √(9 + 16) = √25 = 5 m. Sumar los lados, 3 + 4 = 7 m, daría una barra demasiado larga.
5¦Malla para la protección¦Al pie de la torre una protección antiescalada llena un triángulo entre las patas: base de <b>6 m</b> sobre el suelo y vértice a <b>8 m</b> de altura. Ajusta el área de malla de acero necesaria.¦A = ½ × base × altura = ½ × 6 × 8 = 24 m². Olvidar el ½ da 48 m², el área de todo el rectángulo que rodea al triángulo.
6¦Hormigón para un cimiento¦Cada pata se apoya en un cimiento de hormigón con forma de pirámide cuadrada de área de base <b>4 m²</b> y altura <b>1.5 m</b>. Ajusta el volumen de hormigón necesario.¦V = ⅓ × área de la base × altura = ⅓ × 4 × 1.5 = 2 m³. Una caja con la misma base y altura contiene 4 × 1.5 = 6 m³, el triple.
`);
LABELS('es', `
tower height h¦altura de la torre h
bolts per panel¦pernos por panel
steel bar¦barra de acero
mesh sheet¦lámina de malla
footing¦cimiento
box mould¦molde de caja
height h (m)¦altura h (m)
height of arm 4 (m)¦altura de la cruceta 4 (m)
length L (m)¦longitud L (m)
mesh area (m²)¦área de malla (m²)
concrete (m³)¦hormigón (m³)
`);
