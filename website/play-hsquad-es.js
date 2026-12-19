/* Real-world game hsquad (H60, quadcopter flight): play-screen text in Spanish. */
PLAY('es', `
@hsquad
h¦Peso = masa × 10. Con inclinación, divide el empuje en una parte hacia arriba (× cos θ) y una parte hacia delante (× sin θ). Batería: Ah × V da Wh; divide entre los vatios para obtener horas y luego × 60 para minutos.
1¦Flotar¦El dron tiene una masa de <b>0.96 kg</b>, así que su peso es <b>9.6 N</b> (g = 10 N/kg). Se mantiene quieto en el aire con los <b>4</b> rotores empujando igual. Ajusta el empuje de cada rotor.¦Flotar quieto significa que no hay aceleración, así que el empuje total es igual al peso, 9.6 N. Repartido entre 4 rotores: 9.6 ÷ 4 = 2.4 N cada uno.
2¦Hacia delante¦El dron flota nivelado, con el frente a la derecha. El piloto quiere que vuele <b>hacia delante</b>. ¿Qué rotores deben girar más rápido primero?¦Los rotores traseros más rápidos levantan la cola, así que el dron baja el morro y su empuje se inclina hacia delante, empujándolo. Los delanteros más rápidos lo inclinan hacia atrás; los cuatro más rápidos solo lo hacen subir; el par izquierdo lo hace rodar de lado.
3¦Mantener la altura¦Volando hacia delante, el dron está inclinado <b>30°</b>. Solo la parte hacia arriba del empuje, <b>T cos 30°</b>, sostiene el peso de <b>9.6 N</b> (cos 30° ≈ 0.866). Ajusta el empuje total T.¦T cos 30° = 9.6, así que T = 9.6 ÷ 0.866 ≈ 11.1 N. Inclinarse cuesta un 16% más de empuje solo para mantener la misma altura.
4¦Empuje hacia delante¦Aún inclinado <b>30°</b> a altura constante, la parte hacia delante del empuje es <b>9.6 N × tan 30°</b> (tan 30° ≈ 0.577). Ajusta la aceleración hacia delante del dron, con m = <b>0.96 kg</b>.¦Fuerza hacia delante = 9.6 × 0.577 ≈ 5.54 N, así que a = F ÷ m = 5.54 ÷ 0.96 ≈ 5.8 m/s². Atajo: a = g tan 30° = 10 × 0.577 ≈ 5.8 m/s² (sin contar el rozamiento del aire).
5¦Girar en el sitio¦Visto desde arriba, los rotores <b>1</b> y <b>3</b> giran en sentido horario y los rotores <b>2</b> y <b>4</b> en sentido antihorario. ¿Cómo gira el dron (guiñada) en el sitio, sin subir ni inclinarse?¦Cada rotor hace girar el aire en un sentido, así que el aire hace girar el cuerpo en el otro (tercera ley de Newton). Con 1 y 3 más rápidos y 2 y 4 más lentos, la sustentación total no cambia, pero gana el giro horario, así que el cuerpo gira en sentido antihorario. Acelerar 1 y 2 (el par delantero) lo inclina hacia atrás.
6¦Tiempo de vuelo¦La batería es de <b>4500 mAh</b> a <b>14.8 V</b>, y flotar consume <b>148 W</b>. Si se pudiera usar toda la batería, ¿cuántos minutos puede flotar el dron?¦Energía = 4.5 Ah × 14.8 V = 66.6 Wh. Tiempo = 66.6 ÷ 148 = 0.45 h = 0.45 × 60 = 27 min. Los pilotos aterrizan con un 20% restante, así que planifica unos 22 min.
`);
LABELS('es', `
forward speed¦velocidad hacia delante
back¦atrás
front¦frente
forward¦adelante
seen from above¦visto desde arriba
hover power¦potencia al flotar
min¦min
thrust per rotor (N)¦empuje por rotor (N)
total thrust T (N)¦empuje total T (N)
acceleration (m/s²)¦aceleración (m/s²)
flight time (min)¦tiempo de vuelo (min)
The back rotors, tipping the nose down¦Los traseros, bajando el morro
The front rotors, lifting the nose¦Los delanteros, subiendo el morro
All four rotors, equally¦Los cuatro rotores, por igual
The left-side pair of rotors¦El par de rotores izquierdo
Speed up 1 and 3, slow 2 and 4¦Acelerar 1 y 3, frenar 2 y 4
Speed up 1 and 2, slow 3 and 4¦Acelerar 1 y 2, frenar 3 y 4
Tilt the whole drone sideways¦Inclinar todo el dron de lado
Stop rotor 4 for a moment¦Parar el rotor 4 un momento
`);
