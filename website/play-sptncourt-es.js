/* Real-world game sptncourt (H196, tennis court coverage): play-screen text in Spanish. */
PLAY('es', `
@sptncourt
h¦Para una diagonal, eleva al cuadrado, suma y saca la raíz cuadrada. Suma el tiempo de reacción antes del tiempo de carrera.
1¦De esquina a esquina¦Una pista de individuales mide <b>23.77 m</b> (78 ft) de largo y <b>8.23 m</b> (27 ft) de ancho. ¿Cuánto mide la diagonal de una esquina a la opuesta?¦√(23.77² + 8.23²) = √(565.0 + 67.7) = √632.7 ≈ 25.2 m.
2¦Carrera en diagonal¦Para llegar a una bola abierta, un jugador corre <b>4.1 m</b> a lo ancho de la pista y <b>3 m</b> hacia delante a la vez. ¿Cuánto mide la carrera en línea recta?¦√(4.1² + 3²) = √(16.81 + 9) = √25.81 ≈ 5.1 m.
3¦Tiempo de carrera¦El jugador recorre esos <b>5.1 m</b> a <b>6 m/s</b>. ¿Cuánto tarda?¦t = d ÷ v = 5.1 ÷ 6 = 0.85 s.
4¦Punto de recuperación¦Después de un golpe, ¿a dónde debe volver un jugador mientras espera la respuesta?¦El rival puede apuntar a cualquier lugar dentro de una cuña de ángulos. Colocarse en la línea que divide esa cuña en dos deja ángulos iguales que cubrir a cada lado, y eso a menudo no es el centro de la pista.
5¦Punto de la bisectriz¦Tu rival volea cerca de la red, muy abierto: a <b>13.1 m</b> de tu esquina de fondo cercana y a <b>17.5 m</b> de la lejana. La bisectriz del ángulo divide tu línea de fondo de <b>8.23 m</b> en esa misma proporción. ¿A qué distancia de la esquina cercana debes colocarte?¦8.23 × 13.1 ÷ (13.1 + 17.5) = 107.8 ÷ 30.6 ≈ 3.5 m: más cerca del lado cercano que el centro, a 4.1 m.
6¦Reaccionar y correr¦Un jugador necesita <b>0.3 s</b> para reaccionar y luego corre <b>4 m</b> de lado a <b>5 m/s</b>. ¿Cuánto tiempo después del golpe del rival llega?¦0.3 + 4 ÷ 5 = 0.3 + 0.8 = 1.1 s.
7¦¿A tiempo?¦El golpe del rival recorre <b>22 m</b> a <b>25 m/s</b>. El jugador de la ronda anterior necesita <b>1.1 s</b> para llegar. ¿Qué pasa?¦La pelota tarda 22 ÷ 25 = 0.88 s, pero el jugador necesita 1.1 s, así que la pelota llega unos 0.22 s antes. Hace falta leer antes el golpe o un mejor punto de recuperación.
8¦Área de la pista¦¿Cuál es el área de una pista de individuales de <b>23.77 m</b> × <b>8.23 m</b>?¦A = 23.77 × 8.23 ≈ 195.6 m² (unos 2106 ft², de 78 ft × 27 ft).
`);
LABELS('es', `
your length¦tu longitud
your time¦tu tiempo
your area¦tu área
court diagonal (m)¦diagonal de la pista (m)
straight run (m)¦carrera recta (m)
running time (s)¦tiempo de carrera (s)
from the near corner (m)¦desde la esquina cercana (m)
total time (s)¦tiempo total (s)
court area (m²)¦área de la pista (m²)
Always the exact middle of the baseline, every time¦Siempre el centro exacto de la línea de fondo, cada vez
On the bisector of the angle of possible returns¦En la bisectriz del ángulo de devoluciones
As close to the net as the player can possibly get¦Tan cerca de la red como el jugador pueda llegar
Into the corner where the last ball happened to go¦A la esquina a la que dio la casualidad de que fue la última bola
The player gets there with about 0.2 s to spare¦El jugador llega con unos 0.2 s de margen de sobra
The player and the ball arrive at the same moment¦El jugador y la pelota llegan exactamente a la vez
The ball is about 0.2 s earlier: too late¦La pelota llega 0.2 s antes: tarde
You cannot tell without knowing the ball's spin¦No se puede saber sin conocer el efecto de la pelota
`);
