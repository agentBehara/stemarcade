/* Real-world game sptnspin (H193, tennis spin and the Magnus force): play-screen text in Spanish. */
PLAY('es', `
@sptnspin
h¦Dibuja primero las fuerzas. Suma las que apuntan en el mismo sentido y resta las opuestas, y luego divide entre la masa.
1¦¿Hacia dónde?¦Un jugador da una derecha con <b>efecto liftado</b>: la parte de arriba de la pelota gira hacia delante, en el sentido en que avanza. ¿Hacia dónde empuja el aire la pelota con la fuerza Magnus?¦La parte de arriba se mueve contra el aire que llega y la de abajo a favor. El aire pasa más rápido por debajo, allí la presión es menor y el aire sale lanzado hacia arriba detrás de la pelota, así que la pelota es empujada hacia abajo.
2¦Fuerza del efecto¦Halla la fuerza Magnus con <b>F = ½ρv²CA</b>: densidad del aire ρ = <b>1.2 kg/m³</b>, velocidad v = <b>30 m/s</b>, coeficiente de efecto C = <b>0.25</b>, sección de la pelota A = <b>0.0035 m²</b>.¦F = 0.5 × 1.2 × 30² × 0.25 × 0.0035 = 0.5 × 1.2 × 900 × 0.25 × 0.0035 ≈ 0.47 N.
3¦Peso¦Una pelota de tenis tiene una masa de <b>57 g</b> (0.057 kg). ¿Cuál es su peso, con g = 10 m/s²?¦W = m × g = 0.057 × 10 = 0.57 N: la fuerza del efecto es casi tan grande como el peso.
4¦Tirón extra hacia abajo¦En la pelota liftada las dos fuerzas apuntan hacia abajo: <b>0.47 N</b> del efecto y <b>0.57 N</b> de peso. La masa es <b>0.057 kg</b>. ¿Cuál es la aceleración hacia abajo (sin rozamiento)?¦a = (0.47 + 0.57) ÷ 0.057 = 1.04 ÷ 0.057 ≈ 18.2 m/s²: casi el doble de g.
5¦La caída¦La pelota cruza la pista en unos <b>0.5 s</b>. Con una aceleración constante hacia abajo de <b>18.2 m/s²</b>, ¿cuánto cae por debajo de su trayectoria recta en ese tiempo? Usa ½at².¦½ × 18.2 × 0.5² = 9.1 × 0.25 ≈ 2.3 m, frente a ½ × 10 × 0.5² = 1.25 m solo con la gravedad.
6¦Golpear más fuerte¦Los jugadores fuertes cepillan la parte de atrás de la pelota hacia arriba para dar mucho liftado. ¿Por qué así pueden golpear más fuerte y aun así meter la pelota en la pista?¦Con unos 18 m/s² tirando hacia abajo en lugar de 10 m/s², una pelota rápida se curva hacia abajo mucho antes, así que puede pasar alta sobre la red y aun así caer dentro de la línea de fondo.
7¦El cortado flota¦Un golpe <b>cortado</b> (con efecto de retroceso) recibe una fuerza Magnus hacia arriba de <b>0.3 N</b>. El peso es <b>0.57 N</b> y la masa <b>0.057 kg</b>. ¿Cuál es la aceleración hacia abajo?¦Fuerza neta hacia abajo = 0.57 − 0.3 = 0.27 N, así que a = 0.27 ÷ 0.057 ≈ 4.7 m/s²: menos de la mitad de g, por eso la pelota flota.
8¦Después del bote¦Una pelota cortada aún tiene <b>efecto de retroceso</b> al tocar el suelo. ¿Qué suele hacer después del bote?¦El cortado llega con un ángulo plano, y su parte de abajo, que gira, resbala sobre la pista en vez de agarrarse, así que la pelota sigue resbalando y se queda baja.
`);
LABELS('es', `
straight line¦línea recta
no spin¦sin efecto
downward acceleration¦aceleración hacia abajo
Magnus force (N)¦fuerza Magnus (N)
weight of the ball (N)¦peso de la pelota (N)
acceleration with topspin (m/s²)¦aceleración con liftado (m/s²)
fall below the line (m)¦caída bajo la recta (m)
acceleration with backspin (m/s²)¦aceleración con cortado (m/s²)
Up, away from the court¦Hacia arriba, lejos de la pista
Down, toward the court¦Hacia abajo, hacia la pista
Forward, speeding it up¦Hacia delante, acelerándola
Backward, slowing it down¦Hacia atrás, frenándola
Spin makes the ball lighter while it is in the air¦El efecto hace la pelota más ligera mientras está en el aire
Topspin slows the ball down a lot during its flight¦El liftado frena mucho la pelota durante su vuelo
The extra downward force makes it dip in¦La fuerza extra hacia abajo la hace caer dentro
Topspin makes the net count as lower than it is¦El liftado hace que la red cuente como más baja de lo que es
Kicks up high, like a topspin ball¦Salta alto, como una pelota liftada
Stays low and skids through¦Se queda baja y sigue resbalando
Bounces higher than it fell from¦Bota más alto de lo que cayó
Turns sharply to one side¦Gira bruscamente hacia un lado
`);
