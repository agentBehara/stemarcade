/* Real-world game spbbhr (H174, home runs, drag and altitude): play-screen text in Spanish. */
PLAY('es', `
@spbbhr
h¦Trabaja en metros, segundos y kilogramos. El arrastre es proporcional a la densidad del aire, así que un aire más fino da proporcionalmente menos arrastre.
1¦Sin nada de aire¦Imagina una pelota bateada a <b>40 m/s</b> (144 km/h) con <b>45°</b> y sin aire. Usa <b>R = v² sin 2θ ÷ g</b> con g = 10 m/s². ¿Hasta dónde llega?¦sin 90° = 1, así que R = 40² ÷ 10 = 1600 ÷ 10 = 160 m (unos 525 ft).
2¦Se queda corta¦La fórmula dice <b>160 m</b>, pero una pelota real bateada igual cae cerca de <b>120 m</b>. ¿Qué le falta sobre todo a la fórmula?¦La fórmula deja fuera el aire. El arrastre empuja contra el movimiento todo el tiempo, quita velocidad y acorta el vuelo unos 40 m.
3¦Fuerza de arrastre¦Halla el arrastre sobre la pelota con <b>F = ½ρv²CdA</b>: densidad del aire ρ = <b>1.2 kg/m³</b>, v = <b>40 m/s</b>, Cd = <b>0.35</b>, A = <b>0.0042 m²</b>.¦F = 0.5 × 1.2 × 40² × 0.35 × 0.0042 = 0.5 × 1.2 × 1600 × 0.35 × 0.0042 ≈ 1.4 N.
4¦Arrastre frente a peso¦La masa de la pelota es <b>0.145 kg</b> (g = 10 m/s²). El arrastre a 40 m/s es <b>1.4 N</b>. ¿Cuántas veces el peso es, más o menos, el arrastre?¦W = 0.145 × 10 = 1.45 N. Arrastre ÷ peso = 1.4 ÷ 1.45 ≈ 1.0: el aire empuja casi tan fuerte como tira la gravedad.
5¦Aire fino de montaña¦Un estadio está a <b>1600 m</b> sobre el nivel del mar, donde la presión del aire es el <b>83 %</b> de la del nivel del mar. Al nivel del mar ρ = <b>1.2 kg/m³</b>. Estima la densidad del aire allí.¦La densidad va en proporción a la presión: 1.2 × 0.83 ≈ 1.0 kg/m³.
6¦Arrastre en altura¦Al nivel del mar el arrastre era <b>1.4 N</b> con ρ = <b>1.2 kg/m³</b>. El arrastre es proporcional a ρ. ¿Cuál es el arrastre a la misma velocidad donde ρ = <b>1.0 kg/m³</b>?¦F = 1.4 × (1.0 ÷ 1.2) ≈ 1.17 ≈ 1.2 N, alrededor de una sexta parte menos de empuje del aire.
7¦Vuelo extra¦Un batazo que llega a <b>125 m</b> al nivel del mar llega un <b>8 %</b> más lejos en el estadio de montaña. ¿Hasta dónde llega allí?¦125 × 1.08 = 135 m (unos 443 ft): 10 m más, a menudo suficiente para pasar la valla.
8¦Mejor ángulo de salida¦Sin aire, el batazo más largo sale a <b>45°</b>. Con arrastre del aire, ¿qué ángulo de salida da los batazos reales más largos?¦El arrastre quita más velocidad en los vuelos largos y altos, así que el mejor ángulo baja de 45°; junto con la sustentación que da el efecto hacia atrás, los batazos largos suelen salir a unos 25–35°.
`);
LABELS('es', `
range without air (m)¦alcance sin aire (m)
drag force (N)¦fuerza de arrastre (N)
drag ÷ weight¦arrastre ÷ peso
air density (kg/m³)¦densidad del aire (kg/m³)
drag at altitude (N)¦arrastre en altura (N)
distance at altitude (m)¦distancia en altura (m)
Air drag on the ball¦El arrastre del aire
Gravity gets stronger high up in the air¦La gravedad es más fuerte en lo alto del aire
The ball gets heavier during its flight¦La pelota se vuelve más pesada durante el vuelo
The Earth curves away under the ball¦La Tierra se curva por debajo de la pelota
Lower than 45°, about 25–35°¦Menor que 45°, unos 25–35°
Exactly 45°, the same as without air¦Exactamente 45°, igual que sin aire
Higher than 45°, about 55–60°¦Mayor que 45°, unos 55–60°
Straight up at 90°¦Hacia arriba a 90°
`);
