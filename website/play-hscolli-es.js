/* Antifreeze Lab (hscolli): play-screen text in Spanish. */
PLAY('es', `
@hscolli
h¦Cuenta partículas, no gramos: primero pasa los gramos a moles y divide entre los kilogramos de disolvente (no de disolución). Para el agua Kb = 0.52 y Kf = 1.86 K kg/mol. En las sales, multiplica por i, el número de iones por unidad fórmula.
1¦Prepara una disolución¦Disuelves <b>18 g</b> de glucosa (M = 180 g/mol) en <b>250 g</b> de agua. Ajusta el deslizador a la <b>molalidad</b> de la disolución.¦Moles de glucosa = 18 ÷ 180 = 0.1 mol, y el disolvente es 250 g = 0.25 kg. Molalidad = 0.1 ÷ 0.25 = 0.4 mol/kg.
2¦Manómetro de presión de vapor¦A 100 °C el agua pura tiene una presión de vapor de <b>760 mmHg</b>. Disuelves <b>2 mol</b> de sacarosa en <b>38 mol</b> de agua. Usa la ley de Raoult para ajustar el manómetro a la presión de vapor de la disolución.¦Fracción molar del soluto = 2 ÷ (2 + 38) = 0.05, así que el descenso relativo (p° − p) ÷ p° = 0.05. Entonces p = 760 × (1 − 0.05) = 760 × 0.95 = 722 mmHg: menos moléculas de agua de la superficie pueden escapar.
3¦Almíbar hirviendo¦Un cocinero disuelve <b>342 g</b> de sacarosa (M = 342 g/mol) en <b>500 g</b> de agua. Con <b>Kb = 0.52 K kg/mol</b>, ¿a qué temperatura empieza a hervir el almíbar?¦Moles = 342 ÷ 342 = 1 mol en 0.5 kg de agua, así que m = 2 mol/kg. ΔTb = Kb·m = 0.52 × 2 = 1.04 K, de modo que el almíbar hierve a 100 + 1.04 = 101.04 °C. Un soluto disuelto siempre eleva el punto de ebullición.
4¦Anticongelante para un radiador¦El radiador de un coche contiene <b>5 kg</b> de agua. Para que no se congele en una noche de invierno a <b>−18.6 °C</b>, ¿cuánto etilenglicol (M = 62 g/mol) debes añadir? Usa <b>Kf = 1.86 K kg/mol</b>.¦ΔTf = 18.6 K, así que m = 18.6 ÷ 1.86 = 10 mol/kg. Para 5 kg de agua son 10 × 5 = 50 mol, y 50 × 62 = 3100 g de glicol.
5¦Ósmosis y sueros¦Un suero de hospital contiene <b>0.30 mol/L</b> de glucosa a temperatura corporal, <b>310 K</b>. Usa π = CRT con R = 0.082 L atm/(mol K) para ajustar el manómetro a la presión necesaria para detener la ósmosis.¦π = CRT = 0.30 × 0.082 × 310 = 7.626 ≈ 7.6 atm, casi igual que la sangre. Como el suero es isotónico, el agua cruza la membrana de los glóbulos rojos por igual en ambos sentidos, y las células ni se hinchan y revientan ni se arrugan.
6¦Factor de van 't Hoff¦Para deshelar un camino comparas disoluciones <b>0.10 m</b> de glucosa, NaCl y CaCl₂ (Kf = 1.86 K kg/mol). Usando <b>ΔTf = i·Kf·m</b> con disociación completa, ¿qué disolución se congela a la temperatura más baja?¦La glucosa no se ioniza (i = 1), el NaCl da Na⁺ + Cl⁻ (i = 2) y el CaCl₂ da Ca²⁺ + 2Cl⁻ (i = 3). ΔTf = 3 × 1.86 × 0.10 = 0.558 K, así que el CaCl₂ se congela a la temperatura más baja, a −0.558 °C, y por eso es el mejor descongelante.
`);
LABELS('es', `
molality (mol/kg)¦molalidad (mol/kg)
vapour pressure (mmHg)¦presión de vapor (mmHg)
ethylene glycol (g)¦etilenglicol (g)
osmotic pressure (atm)¦presión osmótica (atm)
NaCl, at −0.372 °C¦NaCl, a −0.372 °C
CaCl₂, at −0.558 °C¦CaCl₂, a −0.558 °C
glucose, at −0.186 °C¦glucosa, a −0.186 °C
CaCl₂, at −0.372 °C¦CaCl₂, a −0.372 °C
water¦agua
glucose¦glucosa
mass¦masa
pure water¦agua pura
sucrose solution¦disolución de sacarosa
sucrose¦sacarosa
winter night¦noche de invierno
membrane¦membrana
glucose drip¦suero de glucosa
red blood cell¦glóbulo rojo
`);
