/* Chemistry game k6separate (H209, separating mixtures): play-screen text in Spanish. Unreviewed translation. */
PLAY('es', `
@k6separate
h¦Busca la propiedad que es diferente y elige el método que la usa. Para las masas: las partes suman el total.
1¦Piedras en el arroz¦Tu arroz tiene unas pocas <b>piedras pequeñas</b>. Las piedras se ven fácilmente. ¿Cuál es la mejor manera de sacarlas?¦Hay solo unas pocas piedras y se ven bien, así que las sacamos a mano. Un imán no atrae piedras, y la filtración y la evaporación se usan con líquidos.
2¦Viento en la granja¦Un agricultor deja caer una mezcla de <b>grano y cáscara</b> desde lo alto en un día de viento. El grano pesado cae recto. La cáscara ligera se la lleva el viento. ¿Cómo se llama este método?¦El aventado usa el viento para separar la cáscara ligera del grano pesado. La trilla va antes: golpea el grano para soltarlo de los tallos.
3¦El tamiz del albañil¦Un albañil tamiza <b>40 kg</b> de arena mezclada con grava. En cada <b>4 kg</b> de la mezcla, <b>3 kg</b> son arena fina que cae por los agujeros. ¿Cuántos kilogramos de <b>grava</b> quedan en el tamiz?¦40 kg son 10 veces 4 kg. Arena = 10 × 3 = 30 kg, así que grava = 40 − 30 = 10 kg.
4¦Verter la parte de arriba¦Un vaso de agua con barro reposa hasta que el barro <b>se asienta</b> en el fondo. Después el agua clara de arriba se <b>vierte con cuidado</b> en otro vaso. ¿Cómo se llama el paso de verter?¦Dejar que el barro se asiente es la sedimentación. Verter el agua clara de encima es la decantación.
5¦Tiza en el filtro¦El polvo de tiza no se disuelve en agua. Filtras un poco de agua con tiza. El papel de filtro seco pesaba <b>2 g</b>. Una vez seco, el papel con la tiza pesa <b>9 g</b>. ¿Cuántos gramos de tiza había en el agua?¦El agua atravesó el papel pero la tiza se quedó en él. Tiza = 9 − 2 = 7 g.
6¦Salina al sol¦El agua de un lago en una bandeja poco profunda tiene <b>30 g</b> de sal en cada litro. El sol seca <b>6 L</b> de esta agua. ¿Cuántos gramos de sal quedan en la bandeja?¦Solo se evapora el agua; toda la sal se queda. Sal = 30 × 6 = 180 g.
7¦Tres en un cuenco¦Un cuenco tiene <b>arena, sal y limaduras de hierro</b> mezcladas. ¿Qué orden de pasos recupera las tres?¦Primero un imán saca el hierro. Luego el agua disuelve la sal y al filtrar se retiene la arena. Por último, al evaporar el agua queda la sal.
8¦Nada se pierde¦Se separa una mezcla de <b>100 g</b> de arena, sal y hierro. El imán recoge <b>15 g</b> de hierro. El papel de filtro retiene <b>60 g</b> de arena seca. ¿Cuántos gramos de sal quedan cuando se evapora el agua?¦Las partes suman el total, así que sal = 100 − 15 − 60 = 25 g.
`);
LABELS('es', `
gravel left in the sieve (kg)¦grava que queda en el tamiz (kg)
chalk caught (g)¦tiza retenida (g)
salt left in the pan (g)¦sal que queda en la bandeja (g)
salt recovered (g)¦sal recuperada (g)
Handpicking¦Separar a mano
Filtration¦Filtración
Filtering with paper¦Filtrar con papel
Using a magnet¦Usar un imán
Evaporation¦Evaporación
Threshing¦Trilla
Sieving¦Tamizado
Winnowing¦Aventado
Decantation¦Decantación
Sedimentation¦Sedimentación
Condensation¦Condensación
Water and evaporate, then magnet, then filter¦Agua y evaporar, luego imán, luego filtrar
Filter, then magnet, then water and evaporate¦Filtrar, luego imán, luego agua y evaporar
Magnet, then water and filter, then evaporate¦Imán, luego agua y filtrar, luego evaporar
Evaporate, then magnet, then water and filter¦Evaporar, luego imán, luego agua y filtrar
`);
