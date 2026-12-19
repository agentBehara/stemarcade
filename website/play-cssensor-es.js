/* Real-world game cssensor (H156, Career Case File: fair sensor): play-screen text in Spanish. */
PLAY('es', `
@cssensor
h¦Error = lectura − valor real. La tasa de fallos es las lecturas falladas ÷ todas las lecturas × 100 %, y «cuántas veces más probable» divide una tasa entre la otra. En las rondas de luz, piensa en de qué color se ve la sangre rica en oxígeno.
1¦¿Qué luz?¦Expediente: eres <b>ingeniero biomédico</b> y pruebas un nuevo <b>pulsioxímetro</b>, una pinza que estima cuánta hemoglobina de la sangre lleva oxígeno. Una fuente de luz a un lado ilumina a través de la yema del dedo, y un <b>detector</b> al otro lado mide lo que pasa con cada latido. ¿Qué luz emite un pulsioxímetro?¦Emite luz roja (unos 660 nm) y luz infrarroja (unos 940 nm): ambas atraviesan la yema del dedo, y la hemoglobina rica en oxígeno y la pobre en oxígeno las absorben de forma distinta. La luz ultravioleta y la azul se absorben en la capa externa de la piel, el ultrasonido es sonido y no luz, y los rayos X no se usan en una pinza para el dedo.
2¦¿En qué sentido?¦La hemoglobina es la proteína que transporta oxígeno en los glóbulos rojos. El sensor compara cuánto absorbe la sangre que late la luz <b>roja</b> y la <b>infrarroja</b>. Comparada con la hemoglobina <b>pobre en oxígeno</b>, ¿qué hace la hemoglobina <b>rica en oxígeno</b>?¦La hemoglobina rica en oxígeno absorbe más infrarrojo y deja pasar más rojo, por eso se ve de un rojo vivo; la hemoglobina pobre en oxígeno absorbe más rojo. Como las dos difieren en sentidos opuestos, la razón entre la señal roja y la infrarroja le dice al sensor cuánto oxígeno lleva la sangre.
3¦Una lectura¦Pruebas el sensor con una persona voluntaria. El sensor del dedo marca <b>94 %</b>, mientras que una <b>prueba de sangre</b> arterial, la medida de referencia, da <b>86 %</b>. ¿Cuántos puntos porcentuales de más marca el sensor?¦Error = lectura − valor real = 94 − 86 = 8 puntos. Una lectura demasiado alta puede ocultar un nivel bajo de oxígeno, por eso los ingenieros cuentan cuántas veces ocurre.
4¦Grupo A¦Estudias lecturas entre <b>92 %</b> y <b>96 %</b>; si detrás de una de ellas el nivel real está por debajo de <b>88 %</b>, es una <b>lectura que no detectó oxígeno bajo</b>. En el <b>Grupo A</b> ficticio se fallaron <b>88</b> de <b>749</b> lecturas en ese rango. ¿Qué porcentaje de las lecturas del Grupo A se fallaron?¦88 ÷ 749 × 100 % ≈ 11.7 %, así que unas 12 de cada 100 lecturas en ese rango ocultaron un nivel bajo de oxígeno.
5¦Grupo B¦En el <b>Grupo B</b> ficticio, la misma revisión encontró <b>99</b> lecturas falladas de <b>2778</b> lecturas entre 92 % y 96 %. ¿Qué porcentaje de las lecturas del Grupo B se fallaron?¦99 ÷ 2778 × 100 % ≈ 3.6 %, unas 4 de cada 100 lecturas. El Grupo B tenía muchas más lecturas, así que su tasa se conoce con más precisión.
6¦¿Cuán desigual?¦Las tasas de fallo son <b>11.7 %</b> en el Grupo A y <b>3.6 %</b> en el Grupo B; con dos decimales son <b>11.75 %</b> y <b>3.56 %</b>. Con las tasas de dos decimales, ¿cuántas veces más probable era que se fallara una lectura del Grupo A?¦11.75 ÷ 3.56 ≈ 3.3, así que una lectura del Grupo A tenía unas 3.3 veces más probabilidad de ocultar un nivel bajo de oxígeno (las tasas con un decimal dan 11.7 ÷ 3.6 = 3.25, casi lo mismo).
7¦Antes de la aprobación¦Tu empresa pedirá pronto al regulador que apruebe el sensor. La mayoría de los voluntarios de las primeras pruebas eran como los del Grupo B. ¿Cuál es el mejor plan <b>antes de la aprobación</b>?¦Probar con suficientes voluntarios de cada grupo e informar del error de cada grupo muestra una diferencia antes de que el sensor se use ampliamente; un solo promedio ocultaría una diferencia como 11.7 % frente a 3.6 %. La otra postura: los ensayos más grandes y variados cuestan más y tardan más, por eso los reguladores fijan de antemano el número y la variedad de voluntarios.
8¦La lección¦Tras estudios como este, los reguladores pidieron pruebas más amplias y los ingenieros empezaron nuevos diseños. ¿Cuál es la principal lección para quien construye un sensor que mide a personas?¦Un sensor puede ser exacto en promedio y aun así ser menos exacto para algunos grupos, por eso una prueba justa informa de la exactitud de cada grupo, con suficientes voluntarios en cada uno. Los sensores de luz siguen siendo útiles, y la iluminación de la sala no era la causa; el personal clínico conoce el problema y las revisiones continúan.
`);
LABELS('es', `
Red and infrared light¦Luz roja e infrarroja
Ultraviolet and blue light¦Luz ultravioleta y azul
Ultrasound sound waves¦Ondas de ultrasonido
Weak X-ray beams¦Rayos X débiles
Absorbs more red, passes infrared¦Absorbe más rojo, deja pasar infrarrojo
Absorbs more infrared, passes red¦Absorbe más infrarrojo, deja pasar rojo
Absorbs no light at all¦No absorbe nada de luz
Absorbs both colours equally¦Absorbe ambos colores por igual
Test only on the engineering team¦Probar solo con el equipo de ingeniería
Average every volunteer into one score¦Promediar a todos en una sola cifra
Skip tests because the physics is known¦Omitir pruebas: la física ya se conoce
Test diverse groups, report each¦Grupos diversos, resultados por grupo
Report accuracy for every group¦Informar la exactitud de cada grupo
One overall accuracy figure is enough¦Basta una cifra global de exactitud
Light-based sensors can never be fair¦Los sensores de luz nunca serán justos
Only test devices in bright rooms¦Probar solo en salas muy iluminadas
reading too high (points)¦lectura de más (puntos)
Group A missed (%)¦fallos del Grupo A (%)
Group B missed (%)¦fallos del Grupo B (%)
times as likely¦veces más probable
blood test¦prueba de sangre
detector¦detector
fingertip sensor¦sensor del dedo
fingertip¦yema del dedo
light source¦fuente de luz
missed low oxygen¦oxígeno bajo no detectado
other readings¦otras lecturas
pulse wave¦onda del pulso
readings 92–96 %¦lecturas 92–96 %
test report¦informe de prueba
volunteers¦voluntarios
red¦rojo
infrared¦infrarrojo
oxygen-rich blood¦sangre rica en oxígeno
oxygen-poor blood¦sangre pobre en oxígeno
Group A¦Grupo A
Group B¦Grupo B
design¦diseño
test¦prueba
report¦informe
improve¦mejora
`);
