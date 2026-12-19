/* Maths chapter game m12lp: play-screen text in Spanish. */
PLAY('es', `
@m12lp
h¦Convierte cada frase en una desigualdad. Dibuja las rectas frontera, sombrea donde se cumplen todas las desigualdades, halla los vértices resolviendo dos ecuaciones a la vez y prueba Z en cada vértice.
1¦Escribe la restricción¦Una tanda de pasteles necesita <b>2 kg</b> de harina y una de tartas <b>1 kg</b>. Hay <b>12 kg</b> de harina. Con x tandas de pasteles e y tandas de tartas, ¿qué desigualdad es correcta?¦Harina usada = 2x + 1y, y no puede pasar de los 12 kg que hay: 2x + y ≤ 12.
2¦Vértice¦El horno permite <b>x + y ≤ 8</b> y la harina permite <b>2x + y ≤ 12</b>. En el vértice donde se cortan las dos rectas frontera, ¿cuánto vale x?¦Resta las ecuaciones: (2x + y) − (x + y) = 12 − 8, así que x = 4, y entonces y = 8 − 4 = 4. El vértice es (4, 4).
3¦¿Dónde está lo mejor?¦En una región factible acotada, ¿dónde alcanza su mayor valor un objetivo lineal como <b>Z = 30x + 20y</b>?¦Las rectas Z = constante son paralelas. Al moverlas en la dirección en que Z crece, el último punto de la región que tocan es un vértice (o un lado entero), así que el mejor valor está en un vértice.
4¦Mayor beneficio¦El beneficio es <b>Z = 30x + 20y</b>. Los vértices de la región factible son <b>(0, 0), (6, 0), (4, 4) y (0, 8)</b>. ¿Cuál es el mayor beneficio?¦Z en los vértices: 0, 30 × 6 = 180, 30 × 4 + 20 × 4 = 200, 20 × 8 = 160. El mayor es 200, en (4, 4).
5¦Precios nuevos¦El beneficio pasa a ser <b>Z = 30x + 30y</b> en la misma región, con vértices <b>(0, 0), (6, 0), (4, 4) y (0, 8)</b>. ¿Cuál es ahora el mayor beneficio?¦Z en los vértices: 0, 180, 30 × 4 + 30 × 4 = 240 y 30 × 8 = 240. Dos vértices empatan, así que todo punto del lado entre (4, 4) y (0, 8) da el máximo 240.
6¦Dieta más barata¦Una dieta usa x paquetes del alimento A e y paquetes del alimento B, con <b>x + 2y ≥ 8</b>, <b>3x + y ≥ 9</b>, x ≥ 0, y ≥ 0. El coste es <b>C = 5x + 4y</b>, y los vértices son <b>(0, 9), (2, 3) y (8, 0)</b>. ¿Cuál es el menor coste?¦C en los vértices: 5 × 0 + 4 × 9 = 36, 5 × 2 + 4 × 3 = 22, 5 × 8 + 4 × 0 = 40. El mínimo es 22, en (2, 3).
7¦Sin máximo¦En la misma región de la dieta (<b>x + 2y ≥ 8</b>, <b>3x + y ≥ 9</b>, x ≥ 0, y ≥ 0), ¿qué pasa si intentas <b>maximizar</b> Z = x + y?¦La región no está acotada: x e y pueden crecer tanto como quieras y seguir cumpliendo las dos restricciones, así que Z = x + y no tiene un valor mayor. Aquí solo existe el mínimo.
8¦Región vacía¦¿Cuál es la región factible de <b>x + y ≤ 3</b> y <b>x + y ≥ 5</b>, con x ≥ 0 e y ≥ 0?¦Ningún punto puede tener x + y como mucho 3 y al menos 5 a la vez, así que la región factible está vacía: el problema no es factible y no tiene solución.
`);
LABELS('es', `
x at the corner¦x en el vértice
largest profit¦mayor beneficio
largest profit (new prices)¦mayor beneficio (precios nuevos)
lowest cost¦menor coste
At a corner point¦En un vértice
At the centre of the region¦En el centro de la región
Anywhere on the x-axis¦En cualquier punto del eje x
Where x and y are equal¦Donde x e y son iguales
The maximum is at (2, 3)¦El máximo está en (2, 3)
The maximum is at (8, 0)¦El máximo está en (8, 0)
The maximum value is 9¦El valor máximo es 9
There is no maximum¦No hay máximo
It is a triangle¦Es un triángulo
It is a single point¦Es un solo punto
It is empty¦Está vacía
It is an unbounded strip¦Es una franja no acotada
`);
