/* Real-world game hsheli (H97, the helicopter rotor): play-screen text in Spanish. */
PLAY('es', `
@hsheli
h¦El empuje es la masa de aire por segundo por la velocidad que recibe. En vuelo estacionario el empuje es igual al peso; solo el empuje de más acelera el helicóptero. Divide un empuje inclinado con sen θ (hacia delante) y cos θ (hacia arriba). El momento de fuerza es fuerza × brazo, y la potencia es momento × ω.
1¦Empuja el aire hacia abajo¦Un pequeño helicóptero de escuela de dos plazas está en vuelo estacionario. Su rotor toma <b>300 kg</b> de aire quieto cada segundo y lo empuja hacia abajo a <b>20 m/s</b>. El aire empuja de vuelta hacia arriba con el empuje <b>T = ṁΔv</b>. Ajusta el empuje, en kN.¦T = ṁΔv = 300 × 20 = 6000 N = 6 kN. Por la tercera ley de Newton, el rotor empuja el aire hacia abajo y el aire empuja el rotor hacia arriba con la misma fuerza.
2¦Alas giratorias¦Cada pala del rotor tiene la sección de un ala pequeña y encuentra el aire con un ligero ángulo mientras gira. ¿Por qué una pala que gira siente una fuerza <b>hacia arriba</b>?¦Cada pala es un ala giratoria: su forma curvada e inclinada desvía el aire hacia abajo, el aire pasa más rápido por encima y la presión sobre la pala es menor que debajo. Esa diferencia de presión sobre el área de la pala es la sustentación, la reacción al empuje hacia abajo sobre el aire.
3¦Vuelo estacionario¦Un helicóptero de cuatro plazas con una masa de <b>1200 kg</b> se mantiene quieto sobre un helipuerto (g = 10 m/s²). Ajusta el empuje del rotor que necesita, en kN.¦Mantenerse quieto significa que no hay aceleración, así que el empuje equilibra el peso: T = mg = 1200 × 10 = 12 000 N = 12 kN.
4¦Subida¦El mismo helicóptero de <b>1200 kg</b> sube el empuje del rotor a <b>15 kN</b> (g = 10 m/s²). Ajusta su aceleración hacia arriba <b>a = (T − mg) ÷ m</b>, en m/s².¦Peso mg = 1200 × 10 = 12 000 N, así que la fuerza neta hacia arriba es 15 000 − 12 000 = 3000 N y a = 3000 ÷ 1200 = 2.5 m/s². Usar los 15 kN completos daría por error 12.5 m/s².
5¦Inclinarse para avanzar¦Para volar hacia delante, un helicóptero ambulancia inclina su rotor <b>10°</b> hacia delante. El empuje es de <b>20 kN</b>, con <b>sin 10° ≈ 0.17</b> y <b>cos 10° ≈ 0.98</b>. Ajusta la parte del empuje hacia delante <b>T_x = T sin θ</b>, en kN.¦T_x = T sin θ = 20 × 0.17 = 3.4 kN lo empuja hacia delante. La parte hacia arriba es T_y = T cos θ = 20 × 0.98 = 19.6 kN, un poco menos que los 20 kN completos, así que el piloto añade algo de empuje para mantener la altura.
6¦¿Por qué un rotor de cola?¦El motor hace girar el rotor principal en un sentido. ¿Por qué un helicóptero con un solo rotor principal necesita un <b>rotor de cola</b>, mientras que otros usan <b>dos rotores principales</b> que giran en sentidos opuestos?¦El motor retuerce el rotor en un sentido, así que por la tercera ley de Newton el rotor retuerce el fuselaje en el otro. El empuje lateral del rotor de cola sobre su largo brazo crea un momento igual y opuesto; dos rotores que giran en sentidos opuestos anulan en cambio sus momentos entre sí.
7¦Empuje del rotor de cola¦El rotor principal retuerce el fuselaje del helicóptero de escuela con un momento de <b>3000 N·m</b>. Su rotor de cola está a <b>6 m</b> del eje del rotor principal. Ajusta la fuerza lateral que debe hacer el rotor de cola, <b>F = τ ÷ r</b>, en N.¦Para el equilibrio F × r = τ, así que F = 3000 ÷ 6 = 500 N. Un brazo de cola más largo necesitaría una fuerza aún menor.
8¦Potencia del rotor¦El motor del helicóptero de escuela hace girar el rotor principal con un momento de <b>3000 N·m</b> a <b>ω = 30 rad/s</b>. Ajusta la potencia que entrega, <b>P = τω</b>, en kW.¦P = τω = 3000 × 30 = 90 000 W = 90 kW, más o menos la potencia del motor de un coche pequeño.
`);
LABELS('es', `
thrust (kN)¦empuje (kN)
acceleration (m/s²)¦aceleración (m/s²)
forward force T_x (kN)¦fuerza hacia delante T_x (kN)
tail-rotor force (N)¦fuerza del rotor de cola (N)
power (kW)¦potencia (kW)
It flings air outward, which pulls it up¦Lanza aire hacia fuera, y eso la levanta
Lower pressure above it, higher below¦Menor presión encima, mayor debajo
Higher pressure above presses it up¦Mayor presión encima la empuja arriba
Spinning cancels the pull of gravity¦Girar anula la atracción de la gravedad
To push the helicopter forward¦Para empujar el helicóptero hacia delante
To give extra lift at the tail¦Para dar sustentación extra en la cola
To cancel the torque that turns the body¦Para anular el momento que gira el fuselaje
To tip the nose up and down¦Para subir y bajar el morro
`);
