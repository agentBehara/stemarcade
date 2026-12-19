/* Real-world game hsaidc (H170, AI training cluster): play-screen text in Spanish. */
PLAY('es', `
@hsaidc
h¦Para multiplicar potencias de diez se suman los exponentes y para dividir se restan. Pasa segundos a horas dividiendo entre 3600, y recuerda que 1 MW = 1000 kW.
1¦Cuenta el trabajo¦Un modelo de IA ficticio tiene <b>10¹⁰ parámetros</b> y se entrena con <b>10¹² tokens</b> (trozos de palabras). Entrenar cuesta unas <b>6 operaciones</b> por parámetro y por token. Ajusta el trabajo total, en unidades de 10²² operaciones.¦6 × 10¹⁰ × 10¹² = 6 × 10²² operaciones: unas 2 por parámetro y por token en la pasada hacia delante y unas 4 en la pasada hacia atrás, que calcula las correcciones. Las potencias de diez se suman: 10 + 12 = 22.
2¦¿Cuánto dura el entrenamiento?¦El entrenamiento necesita <b>6 × 10²² operaciones</b>. El clúster tiene <b>1000 chips</b>, cada uno capaz de <b>10¹⁵ operaciones por segundo</b>, pero solo el <b>40 %</b> es trabajo útil (el resto se va esperando datos y la red). ¿Cuántas horas dura el entrenamiento?¦Velocidad útil = 1000 × 10¹⁵ × 0.4 = 4 × 10¹⁷ op/s. Tiempo = 6 × 10²² ÷ (4 × 10¹⁷) = 1.5 × 10⁵ s = 150 000 s, y 150 000 ÷ 3600 ≈ 41.7 horas, algo menos de dos días.
3¦Potencia del centro¦Cada uno de los <b>1000 chips</b>, con su parte del servidor, consume <b>1 kW</b>. La refrigeración, la conversión de energía y la iluminación añaden más: el <b>PUE</b> del centro (potencia total ÷ potencia de los ordenadores) es <b>1.2</b>. Ajusta la potencia que consume todo el centro, en kW.¦Potencia de los ordenadores = 1000 × 1 kW = 1000 kW. Potencia del centro = PUE × potencia de los ordenadores = 1.2 × 1000 = 1200 kW = 1.2 MW. Los 200 kW extra van sobre todo a la refrigeración.
4¦Energía de un entrenamiento¦El centro consume <b>1.2 MW</b> durante todo el entrenamiento, de unas <b>41.7 horas</b>. ¿Cuánta energía gasta un entrenamiento, en MWh?¦Energía = potencia × tiempo = 1.2 MW × 41.7 h ≈ 50 MWh (exactamente 1.2 × 150 000 ÷ 3600 = 50). En la gráfica es el área del rectángulo bajo la línea de potencia.
5¦Hogares durante un año¦Un hogar típico usa unos <b>10 MWh</b> de electricidad al año. Un entrenamiento gastó <b>50 MWh</b>. ¿Para cuántos hogares es eso la electricidad de todo un año?¦50 ÷ 10 = 5 hogares durante un año. Un modelo suele entrenarse muchas veces mientras se desarrolla, y responder después a millones de usuarios también gasta energía.
6¦Enfriar los racks densos¦Los nuevos racks de IA pueden consumir <b>100 kW</b> o más cada uno, mucho más que un rack de servidores normal. Muchos se enfrían con agua bombeada por <b>placas frías</b> sobre los chips en lugar de solo con aire. ¿Por qué?¦1 L de agua (1 kg, c = 4200 J/kg°C) absorbe 4200 J por cada °C que se calienta, mientras que 1 L de aire (unos 1.2 g, c ≈ 1000 J/kg°C) absorbe solo unos 1.2 J. Es unas 3500 veces más, así que un tubo fino de agua puede llevarse un calor que necesitaría un vendaval de aire.
7¦Esperando a la red¦En cada paso del entrenamiento cada chip calcula durante <b>0.8 s</b> y luego espera <b>0.2 s</b> mientras todos los chips comparten sus resultados por la red. ¿Qué porcentaje del tiempo es cálculo útil?¦Fracción útil = 0.8 ÷ (0.8 + 0.2) = 0.8 ÷ 1 = 0.8 = 80 %. Redes más rápidas, y compartir resultados mientras ya se calcula el paso siguiente, la suben.
8¦¿Un clúster 1000× mayor?¦Un equipo planea un clúster <b>1000 veces</b> mayor que este. Algunos dicen que creará <b>AGI</b> (una IA tan capaz como las personas en la mayoría de tareas) o incluso <b>ASI</b> (más allá de las personas). ¿Qué afirmación es justa?¦Hasta ahora, más cálculo y más datos han hecho los modelos más capaces, pero la AGI y la ASI son ideas, no sistemas que existan, y los expertos no se ponen de acuerdo sobre si se podrán construir ni cuándo. Por eso los modelos nuevos se prueban en busca de riesgos antes de publicarlos. Un centro 1000 veces este consumiría además unos 1000 × 1.2 MW = 1200 MW con la eficiencia actual.
`);
LABELS('es', `
training data¦datos de entrenamiento
tokens¦tokens
AI model¦modelo de IA
parameters¦parámetros
forward pass¦pasada hacia delante
backward pass¦pasada hacia atrás
accelerator racks¦racks de aceleradores
chips¦chips
per chip¦por chip
useful¦útil
grid supply¦red eléctrica
cooling plant¦planta de refrigeración
computers¦ordenadores
whole site¦todo el centro
power (MW)¦potencia (MW)
time (h)¦tiempo (h)
training site¦centro de entrenamiento
per home per year¦por hogar y año
heat exchanger¦intercambiador de calor
cold plates¦placas frías
cool water in¦entra agua fría
warm water out¦sale agua tibia
network switch¦conmutador de red
computing¦calculando
sharing results¦compartiendo resultados
this cluster¦este clúster
planned cluster¦clúster planeado
operations (× 10²²)¦operaciones (× 10²²)
training time (h)¦tiempo de entrenamiento (h)
site power (kW)¦potencia del centro (kW)
energy (MWh)¦energía (MWh)
homes for a year¦hogares durante un año
useful time (%)¦tiempo útil (%)
Fans would be too noisy¦Los ventiladores harían demasiado ruido
Water carries far more heat per litre¦El agua lleva mucho más calor por litro
Water makes the chips use less power¦El agua hace que los chips consuman menos
Air would make the chips rust¦El aire oxidaría los chips
It will surely create AGI¦Seguro que creará AGI
More compute cannot change anything¦Más cálculo no puede cambiar nada
Likely more capable, but AGI is not certain¦Quizá más capaz, pero la AGI no es segura
ASI already exists today¦La ASI ya existe hoy
`);
