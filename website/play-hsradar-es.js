/* Real-world game hsradar (H89, radar scope): play-screen text in Spanish. */
PLAY('es', `
@hsradar
h¦El tiempo del eco cubre la ida y la vuelta, así que divide el camino entre dos. Pasa primero los μs y ms a segundos (1 μs = 10⁻⁶ s, 1 ms = 10⁻³ s) y cambia los metros a km al final.
1¦Tiempo del eco¦Un radar de aeropuerto envía un pulso corto de radio. El eco de un avión de pasajeros vuelve tras <b>200 μs</b>. Las ondas de radio viajan a <b>c = 3 × 10⁸ m/s</b>. Ajusta la distancia del avión <b>d = c·t/2</b>, en km.¦d = c·t/2 = 3 × 10⁸ × 200 × 10⁻⁶ ÷ 2 = 60 000 ÷ 2 = 30 000 m = 30 km. El pulso va y vuelve, así que el camino se divide entre dos; si olvidas el ÷ 2 obtienes 60 km.
2¦Sensor ultrasónico¦Un sensor ultrasónico de aficionado en un robot emite un pitido y oye el eco de una pared tras <b>10 ms</b>. El sonido viaja a <b>343 m/s</b>. Ajusta la distancia hasta la pared, en cm.¦d = v·t/2 = 343 × 0.010 ÷ 2 = 3.43 ÷ 2 = 1.715 m = 171.5 cm. El sonido cruza el hueco dos veces, de ida y de vuelta.
3¦¿Radio o sonido?¦El radar de control aéreo usa <b>ondas de radio</b>, pero una maqueta de radar en clase usa <b>ultrasonido</b>. ¿Qué razón explica las dos elecciones?¦Las ondas de radio viajan a 3 × 10⁸ m/s a través del aire, las nubes e incluso el espacio, y llegan a aviones lejanos. En 1 m, el sonido a 343 m/s vuelve tras unos 6 ms, fácil de medir con un temporizador barato, mientras que un eco de radio volvería tras solo unos 7 ns.
4¦Sitúa el punto¦La pantalla muestra un punto a una distancia <b>r = 10 km</b> y un ángulo <b>θ = 30°</b>, medido en sentido antihorario desde el eje x (este). Ajusta su coordenada x <b>x = r cos θ</b>, en km.¦x = r cos θ = 10 × cos 30° = 10 × 0.866 = 8.66 km. Del mismo modo y = r sin θ = 10 × 0.5 = 5 km, así que el punto está en (8.66, 5) km.
5¦Tiempo de barrido¦La antena del radar gira a <b>12 rpm</b> constantes (vueltas por minuto). ¿Cuántos segundos tarda el barrido en dar una vuelta a la pantalla?¦Un minuto son 60 s, así que el tiempo por vuelta = 60 ÷ 12 = 5 s. Cada blanco se ilumina una vez cada 5 s, así que su punto se actualiza cada 5 s.
6¦Límite de pulsos¦El radar envía <b>1000</b> pulsos cada segundo (PRF = 1000 Hz). Cada eco debe volver antes de que salga el siguiente pulso, o el radar no sabe a qué pulso pertenece. Ajusta el alcance máximo sin ambigüedad <b>R = c/(2·PRF)</b>, en km (c = 3 × 10⁸ m/s).¦El tiempo entre pulsos es 1 ÷ 1000 = 0.001 s. En ese tiempo la radio recorre 3 × 10⁸ × 0.001 = 300 000 m de ida y vuelta, así que R = 300 000 ÷ 2 = 150 000 m = 150 km.
7¦Eco Doppler¦Un avión de pasajeros vuela <b>hacia</b> el radar. Comparada con la frecuencia que envió el radar, ¿cómo es la frecuencia del eco que recibe?¦Un avión que se acerca al radar encuentra las crestas de la onda más a menudo de lo que se enviaron y las devuelve más juntas, así que el eco tiene una frecuencia mayor (el efecto Doppler). El tamaño del cambio da la velocidad de acercamiento; un avión que se aleja da una frecuencia menor.
8¦Sigue la velocidad¦En un barrido un punto está en <b>(12.0, 16.0) km</b>. Un barrido después, <b>4 s</b> más tarde, está en <b>(11.4, 16.8) km</b>. Ajusta la velocidad del avión en m/s.¦Se movió Δx = 11.4 − 12.0 = −0.6 km y Δy = 16.8 − 16.0 = 0.8 km, así que la distancia es √(0.6² + 0.8²) = √1.00 = 1.0 km = 1000 m. Velocidad = 1000 ÷ 4 = 250 m/s, unos 900 km/h, una velocidad típica de un avión de pasajeros.
`);
LABELS('es', `
distance (km)¦distancia (km)
distance (cm)¦distancia (cm)
x-coordinate (km)¦coordenada x (km)
time per turn (s)¦tiempo por vuelta (s)
maximum range (km)¦alcance máximo (km)
speed (m/s)¦velocidad (m/s)
animation sped up¦animación acelerada
Radio waves cannot reflect off metal¦La radio no se refleja en el metal
Radio goes far; slow sound is easy to time¦La radio llega lejos; el sonido lento se mide fácil
Ultrasound travels faster than radio¦El ultrasonido es más rápido que la radio
Radio waves need air to travel in¦La radio necesita aire para viajar
Lower than the sent frequency¦Menor que la frecuencia enviada
Higher than the sent frequency¦Mayor que la frecuencia enviada
Exactly the same as sent¦Exactamente igual a la enviada
Zero: a moving plane gives no echo¦Cero: un avión en vuelo no da eco
`);
