/* Real-world game hsmri (H75, how MRI works): play-screen text in Spanish. */
PLAY('es', `
@hsmri
h¦Para las rondas de Larmor multiplica o divide por 42.58 MHz/T. Para la relajación, escribe el tiempo como un número entero n de T1 o T2 y usa e^(−n): e^(−1) ≈ 0.37, e^(−2) = e^(−1) × e^(−1), e^(−3) ≈ 0.05.
1¦Cuatro pasos¦Los cuatro paneles muestran los pasos de una resonancia magnética, desordenados. ¿Qué orden es el correcto, del <b>primero al último</b>?¦Q: sin campo, los protones apuntan en todas direcciones. S: en B₀ precesan, y un pequeño exceso a lo largo de B₀ da una magnetización neta. P: un pulso de RF la inclina alejándola de B₀. R: al relajarse de vuelta envía una señal que se desvanece a la bobina receptora, y un ordenador convierte las señales en una imagen.
2¦Escáner de campo bajo¦Un escáner abierto de campo bajo tiene <b>B₀ = 0.5 T</b>. Para el hidrógeno <b>γ/2π = 42.58 MHz/T</b>. Sintoniza el transmisor de RF a la frecuencia de Larmor, en MHz.¦f = (γ/2π)B₀ = 42.58 × 0.5 = 21.29 MHz. Solo un pulso a esta frecuencia sigue el paso de los protones que precesan, así que solo él puede inclinarlos: esto es la resonancia.
3¦Halla el campo¦El sistema de RF de un escáner está sintonizado a <b>85.16 MHz</b> para el hidrógeno (<b>γ/2π = 42.58 MHz/T</b>). Ajusta el campo B₀ del imán en teslas.¦B₀ = f ÷ (γ/2π) = 85.16 ÷ 42.58 = 2.0 T. La frecuencia es proporcional al campo, así que un imán más fuerte significa una precesión más rápida y una frecuencia más alta.
4¦¿Por qué hidrógeno?¦Casi todas las resonancias magnéticas forman la imagen con núcleos de <b>hidrógeno</b>. ¿Por qué el hidrógeno?¦Cada molécula de agua lleva dos núcleos de hidrógeno, y el cuerpo es agua en un 60 % aproximadamente, con mucha grasa además, así que el hidrógeno da con diferencia la señal más grande. Otros núcleos, como el sodio y el fósforo, también son magnéticos, pero son mucho más escasos.
5¦Pulso de 90°¦Un pulso de RF que dura <b>1.0 ms</b> inclina la magnetización neta <b>30°</b>. El ángulo de inclinación crece en proporción a la duración del pulso. ¿Cuánto debe durar el pulso para inclinar M <b>90°</b>, hasta el plano transversal?¦90° ÷ 30° = 3, así que el pulso debe durar 3 × 1.0 = 3.0 ms. Entonces M queda en ángulo recto con B₀ y da la señal más grande en la bobina receptora.
6¦Recuperación T1¦Tras un pulso de 90°, Mz vuelve a crecer como <b>Mz = M₀(1 − e^(−t/T1))</b>. Un tejido tiene <b>T1 = 800 ms</b>. ¿Qué porcentaje de M₀ se ha recuperado tras <b>t = 2400 ms</b>, redondeado al 1 %?¦t = 2400 ms = 3 × T1, así que Mz = M₀(1 − e^(−3)) ≈ M₀(1 − 0.05) = 0.95 M₀: 95 %. Tras un solo T1 sería solo el 63 %.
7¦Decaimiento T2¦Tras el pulso los protones se desfasan y la señal se desvanece como <b>S = S₀ e^(−t/T2)</b>. Un tejido tiene <b>T2 = 80 ms</b>. ¿Qué porcentaje de la señal inicial queda tras <b>t = 160 ms</b>?¦t = 160 ms = 2 × T2, así que S = S₀ e^(−2) ≈ 0.135 S₀: alrededor del 13.5 %. Tras un T2 es el 37 %, y cada T2 más la vuelve a multiplicar por 0.37.
8¦Escaneo seguro¦Un escáner de resonancia magnética usa un imán superconductor. ¿Qué afirmación sobre la resonancia magnética es <b>verdadera</b>?¦La resonancia magnética usa un campo magnético y ondas de radio, cuyos fotones tienen demasiada poca energía para ionizar átomos. El imán sigue encendido día y noche y atrae con fuerza el hierro y el acero, así que los objetos metálicos sueltos se dejan fuera de la sala.
`);
LABELS('es', `
frequency (MHz)¦frecuencia (MHz)
field (T)¦campo (T)
pulse length (ms)¦duración del pulso (ms)
Mz (% of M₀)¦Mz (% de M₀)
signal (% of start)¦señal (% del inicio)
Only hydrogen nuclei are magnetic¦Solo los núcleos de hidrógeno son magnéticos
Water and fat are full of hydrogen¦El agua y la grasa están llenas de hidrógeno
Hydrogen absorbs X-rays strongly¦El hidrógeno absorbe mucho los rayos X
Hydrogen nuclei do not spin¦Los núcleos de hidrógeno no giran
It uses X-rays, so it gives a dose¦Usa rayos X, así que da una dosis
The magnet is turned off between patients¦El imán se apaga entre pacientes
No ionising radiation; keep iron out¦Sin radiación ionizante; nada de hierro
The field is too weak to pull on steel¦El campo es muy débil para atraer acero
water¦agua
fat¦grasa
`);
