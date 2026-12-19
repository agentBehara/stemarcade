/* Real-world game spcrtrack (H201, cricket ball tracking: frames, extrapolation, uncertainty): play-screen text in Spanish. */
PLAY('es', `
@spcrtrack
h¦Para una trayectoria, cuenta cuántos pasos de 0.5 m hay del protector a los palos y suma el cambio paso a paso. Para la incertidumbre, multiplica el error por metro por la distancia predicha.
1¦Fotogramas por segundo¦Una cámara de seguimiento graba <b>300</b> fotogramas por segundo. ¿Cuántos milisegundos pasan entre un fotograma y el siguiente? (1 s = 1000 ms)¦1 ÷ 300 s ≈ 0.00333 s = 3.33 ms, unos 3.3 ms entre fotogramas.
2¦Separación entre puntos¦La bola viaja a <b>36 m/s</b> y la cámara toma <b>300</b> fotogramas por segundo. ¿Cuánto se mueve la bola entre dos fotogramas?¦distancia = velocidad × tiempo = 36 × (1 ÷ 300) = 36 ÷ 300 = 0.12 m entre puntos seguidos.
3¦Altura en los palos¦La bola golpea el protector a <b>0.55 m</b> del suelo. El seguimiento muestra que bajaba <b>0.04 m</b> por cada <b>0.5 m</b> recorrido. Los palos están <b>2.5 m</b> más allá. ¿A qué altura estaría en los palos?¦2.5 m son 2.5 ÷ 0.5 = 5 pasos, así que baja 5 × 0.04 = 0.20 m. Altura = 0.55 − 0.20 = 0.35 m, por debajo de lo alto de los palos de 0.71 m.
4¦Deriva lateral¦Vista desde arriba, el centro de la bola está <b>0.03 m</b> por dentro del borde exterior de los palos en el protector, pero se desvía hacia fuera <b>0.01 m</b> cada <b>0.5 m</b>. ¿A qué distancia fuera del borde está el centro tras los <b>2.5 m</b> hasta los palos?¦5 pasos × 0.01 m = 0.05 m de deriva. 0.05 − 0.03 = 0.02 m: el centro termina 0.02 m fuera del borde.
5¦¿Los roza?¦El centro de la bola pasa <b>0.02 m</b> fuera del borde de los palos, pero la bola tiene un radio de <b>0.036 m</b>. ¿Qué ocurre?¦La bola llega a 0.036 m desde su centro, más que el hueco de 0.02 m, así que su borde se solapa con los palos 0.036 − 0.02 = 0.016 m (1.6 cm): justo los roza.
6¦El error crece¦El error del sistema crece unos <b>1 cm</b> por cada metro que predice. ¿Cuál es la incertidumbre tras predecir <b>2.5 m</b> hasta los palos?¦incertidumbre = 1 cm por metro × 2.5 m = 2.5 cm.
7¦Demasiado justo¦La bola predicha se solapa con los palos solo <b>1.6 cm</b>, pero la incertidumbre es de <b>2.5 cm</b>. ¿Qué debe hacer la revisión?¦El solapamiento (1.6 cm) es menor que el error posible (2.5 cm), así que la bola real podría haber fallado. Cuando el sistema no puede estar seguro, se mantiene la decisión original del árbitro.
8¦Predecir más lejos¦Otra bola golpea el protector <b>4 m</b> delante de los palos. Con el mismo error de <b>1 cm</b> por metro, ¿cuál es la incertidumbre en los palos?¦1 cm por metro × 4 m = 4 cm. Cuanto más lejos se predice, mayor es la incertidumbre, así que las predicciones largas son menos seguras.
`);
LABELS('es', `
tracked¦seguido
predicted¦predicho
frames¦fotogramas
time between frames (ms)¦tiempo entre fotogramas (ms)
distance between frames (m)¦distancia entre fotogramas (m)
height at the stumps (m)¦altura en los palos (m)
centre outside the edge (m)¦centro fuera del borde (m)
uncertainty (cm)¦incertidumbre (cm)
uncertainty over 4 m (cm)¦incertidumbre en 4 m (cm)
It misses the stumps completely on the outside¦Pasa por fuera sin tocar los palos en absoluto
It just clips the outside of the stumps¦Roza justo el exterior de los palos
It hits the middle stump right in the centre¦Da en el palo central, justo en el centro
You cannot tell anything without the ball's speed¦No se puede saber nada sin la velocidad de la bola
Give it out, because the predicted ball overlaps the stumps¦Eliminado, porque la bola predicha se solapa con los palos
Give it not out, because tracking can never be trusted at all¦No eliminado, porque nunca se puede confiar en el seguimiento
It cannot be sure, so the on-field call stands¦No hay certeza, así que vale lo decidido en el campo
Bowl the same ball again and again until it hits the stumps¦Lanzar la misma bola una y otra vez hasta que dé en los palos
`);
