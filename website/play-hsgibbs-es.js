/* Will It Go? (hsgibbs): play-screen text in Spanish. */
PLAY('es', `
@hsgibbs
h¦El calor que entra y el trabajo hecho sobre el gas son positivos; el trabajo hecho por el gas es negativo. Pasa ΔS de J a kJ antes de usar ΔG = ΔH − TΔS. ΔG < 0 significa que la reacción ocurre por sí sola.
1¦Entra calor, sale trabajo¦Un gas en un cilindro absorbe <b>500 J</b> de calor de la llama y empuja el pistón hacia arriba, haciendo <b>200 J</b> de trabajo sobre el entorno. Usa ΔU = q + w (q es positivo cuando entra calor, w es negativo cuando el gas hace trabajo) y fija el cambio de energía interna ΔU.¦Entra calor, así que q = +500 J; el gas hace trabajo sobre el entorno, así que w = −200 J. ΔU = q + w = 500 − 200 = +300 J.
2¦Menos moléculas de gas¦El amoníaco se produce a 300 K: N₂(g) + 3H₂(g) → 2NH₃(g), con ΔU = <b>−87 kJ/mol</b>. Toma RT = <b>2.5 kJ/mol</b>. Fija ΔH = ΔU + Δn_g RT.¦Los moles de gas pasan de 1 + 3 = 4 a 2, así que Δn_g = 2 − 4 = −2. ΔH = −87 + (−2 × 2.5) = −87 − 5 = −92 kJ/mol.
3¦¿Ocurre a 300 K?¦Una reacción tiene ΔH = <b>+40 kJ/mol</b> y ΔS = <b>+120 J/(mol·K)</b>. A <b>300 K</b>, ¿cuánto vale ΔG = ΔH − TΔS y es espontánea la reacción?¦TΔS = 300 × 0.120 = 36 kJ/mol, así que ΔG = 40 − 36 = +4 kJ/mol. ΔG es positivo, así que la reacción no es espontánea a 300 K; necesita una temperatura más alta.
4¦El horno de cal¦La caliza se calienta en un horno: CaCO₃(s) → CaO(s) + CO₂(g), con ΔH = <b>+176 kJ/mol</b> y ΔS = <b>+160 J/(mol·K)</b>. Calienta el horno hasta la temperatura por encima de la cual la descomposición se vuelve espontánea (donde ΔG = 0).¦ΔG = 0 cuando T = ΔH ÷ ΔS = 176 ÷ 0.160 = 1100 K (unos 827 °C). Por encima, TΔS es mayor que ΔH, así que ΔG < 0 y la caliza se descompone.
5¦La tabla de signos¦Con ΔG = ΔH − TΔS, ¿qué par de signos hace que una reacción sea espontánea a <b>cualquier</b> temperatura?¦Con ΔH < 0 y ΔS > 0, tanto ΔH como −TΔS son negativos, así que ΔG < 0 a cualquier T (como 2H₂O₂ → 2H₂O + O₂). ΔH > 0 con ΔS < 0 nunca es espontánea, y los otros dos pares dependen de la temperatura.
6¦Energía de Gibbs y K¦A 298 K un equilibrio tiene K = <b>1000</b>. Toma 2.303RT = <b>5.7 kJ/mol</b>. Fija la energía de Gibbs estándar ΔG° = −2.303RT log K.¦log 1000 = 3, así que ΔG° = −5.7 × 3 = −17.1 kJ/mol. K > 1 significa que se favorecen los productos, así que ΔG° es negativo.
`);
LABELS('es', `
internal energy change ΔU (J)¦cambio de energía interna ΔU (J)
enthalpy change ΔH (kJ/mol)¦cambio de entalpía ΔH (kJ/mol)
temperature (K)¦temperatura (K)
Gibbs energy ΔG° (kJ/mol)¦energía de Gibbs ΔG° (kJ/mol)
+4 kJ/mol, not spontaneous¦+4 kJ/mol, no espontánea
−4 kJ/mol, spontaneous¦−4 kJ/mol, espontánea
+76 kJ/mol, not spontaneous¦+76 kJ/mol, no espontánea
+4 kJ/mol, spontaneous¦+4 kJ/mol, espontánea
heat in¦entra calor
gas does work¦el gas hace trabajo
gas moles¦moles de gas
spontaneous¦espontánea
not spontaneous¦no espontánea
reactant¦reactivo
reaction product¦producto
`);
