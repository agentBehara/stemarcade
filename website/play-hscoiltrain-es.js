/* High-school physics game hscoiltrain (H80, the coil train): play-screen text in Spanish. */
PLAY('es', `
@hscoiltrain
h¦Solo las espiras entre los imanes llevan corriente. Pasa los mm a m antes de usar n = 1 ÷ d, y pasa los T a mT (× 1000) al final de B = μ₀nI. Para el sentido del campo, curva los dedos de la mano derecha siguiendo la corriente.
1¦Espiras por metro¦La bobina está enrollada muy apretada con alambre de cobre desnudo de <b>1.0 mm</b> de grosor, cada espira tocando la siguiente. ¿Cuántas <b>espiras por metro</b> tiene?¦Cada espira ocupa un grosor de alambre a lo largo de la bobina, así que n = 1 ÷ d = 1 ÷ 0.001 m = 1000 espiras por metro.
2¦¿Por qué alambre desnudo?¦La bobina es de alambre de cobre <b>desnudo</b>, no del alambre esmaltado (aislado) que se usa en los motores. ¿Por qué?¦La corriente llega a la bobina solo a través de los imanes, que se apoyan en las espiras desnudas. El esmalte las aislaría, así que no pasaría corriente y no habría campo. Un campo magnético atraviesa el esmalte sin problema.
3¦Corriente en el tramo¦Los imanes tocan la bobina, así que la pila hace pasar corriente solo por las espiras que hay entre ellos. La pila da <b>1.5 V</b> y ese tramo tiene una resistencia de <b>0.3 Ω</b>. ¿Qué corriente circula?¦I = V ÷ R = 1.5 ÷ 0.3 = 5 A. En la práctica, la resistencia interna de la propia pila mantiene la corriente por debajo de este valor.
4¦Regla de la mano derecha¦La pila está quieta dentro de la bobina. Los puntos muestran la corriente <b>bajando por delante</b> de cada espira iluminada y subiendo por detrás. ¿Hacia dónde apunta el campo <b>dentro</b> del tramo iluminado?¦Curva los dedos de la mano derecha en el sentido de la corriente: hacia abajo por delante de cada espira y hacia arriba por detrás. El pulgar apunta entonces a la derecha, así que dentro del tramo el campo apunta a la derecha a lo largo del eje.
5¦Campo en el interior¦El tramo iluminado tiene <b>n = 2000</b> espiras por metro y lleva <b>I = 2 A</b>. Calcula el campo en el interior, <b>B = μ₀nI</b>, en mT (μ₀ ≈ 1.26 × 10⁻⁶ T·m/A), con un decimal.¦B = μ₀nI = 1.26 × 10⁻⁶ × 2000 × 2 ≈ 5.04 × 10⁻³ T ≈ 5.0 mT con un decimal (con μ₀ = 4π × 10⁻⁷ sale 5.03 mT, que sigue siendo 5.0).
6¦Polos iguales hacia fuera¦Los dos imanes están puestos con <b>polos iguales hacia fuera</b> (aquí S en ambos extremos). ¿Por qué deben ir así?¦El campo del tramo empuja un extremo del tren y atrae el otro. Con polos iguales hacia fuera, las dos fuerzas apuntan en el mismo sentido y se suman. Si se da la vuelta a un imán, su fuerza se invierte, las dos se anulan y el tren no se mueve.
7¦Dar la vuelta a la pila¦Se da la vuelta al tren de punta a punta, así que el polo <b>+</b> de la pila apunta ahora al otro lado (los imanes siguen con polos iguales hacia fuera). ¿Qué hace el tren?¦Al girar la pila se invierte la corriente en el tramo, así que el campo del tramo se invierte. La fuerza sobre cada imán también se invierte, y el tren avanza en sentido contrario.
8¦Velocidad del tren¦El tren recorre los <b>0.60 m</b> de la bobina en <b>1.5 s</b>. ¿Cuál es su velocidad media?¦v = distancia ÷ tiempo = 0.60 ÷ 1.5 = 0.4 m/s.
`);
LABELS('es', `
magnet¦imán
cell¦pila
bare copper coil¦bobina de cobre desnudo
turns per metre¦espiras por metro
current (A)¦corriente (A)
field (mT)¦campo (mT)
speed (m/s)¦velocidad (m/s)
Bare copper is more magnetic¦El cobre desnudo es más magnético
Enamel would block the magnetic field¦El esmalte bloquearía el campo magnético
The magnets must touch it to close the circuit¦Los imanes deben tocarlo para cerrar el circuito
Bare wire keeps the cell cool¦El alambre desnudo enfría la pila
To the left, along the axis¦Hacia la izquierda, a lo largo del eje
To the right, along the axis¦Hacia la derecha, a lo largo del eje
Round the turns, with the current¦En círculo, con la corriente
Upward, across the coil¦Hacia arriba, a través de la bobina
So the field can pass through the cell¦Para que el campo pase por la pila
So the push on one magnet and the pull on the other add up¦Para que el empuje en un imán y la atracción en el otro se sumen
So the magnets grip the cell more tightly¦Para que los imanes sujeten mejor la pila
It makes no difference: either way works¦Da igual: funciona de las dos maneras
It stops: the forces cancel¦Se para: las fuerzas se anulan
It runs the same way as before¦Avanza en el mismo sentido que antes
It runs faster, the same way¦Avanza más rápido, en el mismo sentido
It runs the other way¦Avanza en sentido contrario
`);
