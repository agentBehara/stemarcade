/* Real-world game hskmeans (H167, clustering with k-means): play-screen text in Spanish. Unreviewed translation. */
PLAY('es', `
@hskmeans
h¦Para una distancia, eleva al cuadrado las dos diferencias, súmalas y saca la raíz cuadrada. Un nuevo centro es un promedio: suma los valores y divide entre cuántos hay. Para el codo, compara cuánto baja la dispersión en cada paso.
1¦Grupos sin etiquetas¦La <b>tienda de barrio Bluebell</b> (una tienda inventada) tiene datos de <b>12 000</b> clientes: visitas al mes y gasto. Nadie ha marcado qué clientes van juntos, así que el ordenador debe encontrar grupos naturales por sí solo. ¿Qué tipo de aprendizaje automático es este?¦No hay etiquetas ni respuestas correctas de las que aprender, así que el ordenador tiene que encontrar los grupos por sí mismo según lo cerca que están los puntos: agrupamiento (clustering), un tipo de aprendizaje no supervisado. El aprendizaje supervisado necesita ejemplos etiquetados, y el aprendizaje por refuerzo necesita recompensas por sus acciones.
2¦¿A qué distancia?¦Cada cliente es un punto: <b>visitas al mes</b> en horizontal y <b>gasto</b> en vertical, ambos escalados de 0 a 10. k-means mide la distancia en línea recta. ¿A qué distancia están los clientes en <b>(2, 3)</b> y <b>(5, 7)</b>?¦Δx = 5 − 2 = 3 y Δy = 7 − 3 = 4, así que d = √(3² + 4²) = √(9 + 16) = √25 = 5.
3¦El centro más cercano¦Un cliente está en <b>(4, 4)</b>. Los dos centros de grupo son <b>A (2, 3)</b> y <b>B (8, 8)</b>. k-means pone cada punto con su centro <b>más cercano</b>. ¿A qué grupo se une este cliente?¦Hasta A: √((4 − 2)² + (4 − 3)²) = √(4 + 1) = √5 ≈ 2.24. Hasta B: √((8 − 4)² + (8 − 4)²) = √(16 + 16) = √32 ≈ 5.66. A está mucho más cerca, así que el cliente se une al grupo A.
4¦Mueve el centro: x¦El grupo A tiene ahora tres clientes: <b>(2, 2)</b>, <b>(4, 6)</b> y <b>(9, 7)</b>. k-means mueve el centro a la <b>media</b> de sus puntos. Ajusta la <b>x</b> del nuevo centro.¦La nueva x es la media de los valores de x: (2 + 4 + 9) ÷ 3 = 15 ÷ 3 = 5. El punto lejano en x = 9 atrae el centro hacia él.
5¦Mueve el centro: y¦Los mismos tres clientes: <b>(2, 2)</b>, <b>(4, 6)</b> y <b>(9, 7)</b>. Ajusta la <b>y</b> del nuevo centro, la media de sus valores de y.¦La nueva y es (2 + 6 + 7) ÷ 3 = 15 ÷ 3 = 5, así que el centro pasa a (5, 5). Luego se vuelve a comparar cada punto con los nuevos centros, y los pasos se repiten hasta que nada cambia.
6¦Encuentra el codo¦La tienda aplica k-means para k = 1 a 5 y anota la <b>dispersión total</b> (lo lejos que quedan los puntos de sus centros): <b>100, 40, 15, 12, 10</b>. La dispersión siempre baja al crecer k. ¿En qué k está el <b>codo</b>, a partir del cual más grupos ayudan solo un poco?¦La dispersión baja 100 − 40 = 60 de k = 1 a 2 y 40 − 15 = 25 de k = 2 a 3, pero después solo 15 − 12 = 3 y 12 − 10 = 2. La curva se dobla en k = 3: más grupos apenas ayudan.
7¦¿Qué tamaño tiene el grupo?¦La tienda tiene <b>12 000</b> clientes. Un grupo, «visitantes frecuentes con cestas pequeñas», reúne el <b>15 %</b> de ellos. ¿Cuántos clientes son?¦El 15 % de 12 000 = 12 000 × 15 ÷ 100 = 120 × 15 = 1800 clientes.
8¦Úsalo con cuidado¦Un grupo reúne a clientes que <b>vienen a menudo</b> pero <b>gastan poco</b>. Un gerente dice: «Esto demuestra que andan cortos de dinero, y podemos vender la lista a otras empresas». ¿Cuál es la visión prudente?¦Un grupo solo muestra que estos clientes se comportan de forma parecida en los números medidos; no puede decir por qué, así que la tienda tendría que preguntar o estudiar más. Los datos de clientes deben recogerse con consentimiento, usarse solo para el fin que la gente aceptó y mantenerse privados. Quitar los nombres no basta, porque las horas de visita y el gasto aún pueden señalar a una persona.
`);
LABELS('es', `
distance between customers¦distancia entre clientes
new centre x¦x del nuevo centro
new centre y¦y del nuevo centro
best number of clusters (k)¦mejor número de grupos (k)
customers in this cluster¦clientes en este grupo
Supervised learning, e.g. a spam filter¦Aprendizaje supervisado, p. ej. un filtro de spam
Unsupervised learning, e.g. clustering¦Aprendizaje no supervisado, p. ej. agrupamiento
Reinforcement learning, e.g. a game bot¦Aprendizaje por refuerzo, p. ej. un bot de juegos
A fixed rule typed in by hand¦Una regla fija escrita a mano
Cluster A¦Grupo A
Cluster B¦Grupo B
Both: it is the same distance from each¦Ambos: está a la misma distancia de cada uno
Neither: it starts a cluster of its own¦Ninguno: empieza un grupo propio
It proves the reason why they spend little¦Demuestra la verdadera razón por la que gastan poco
Shows who is alike, not why; get consent¦Muestra parecidos, no el porqué; pide permiso
Clusters are just random, so ignore them¦Los grupos son solo azar, así que ignóralos
Selling is fine once the names are removed¦Vender la lista está bien si se quitan los nombres
w: visits per month¦visitas al mes
w: spend¦gasto
w: number of clusters k¦número de grupos k
w: total spread¦dispersión total
`);
