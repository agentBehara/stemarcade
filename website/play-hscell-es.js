/* Battery Builder (hscell): play-screen text in Spanish. */
PLAY('es', `
@hscell
h¦Ánodo, oxidación; cátodo, reducción. El E° más negativo es el ánodo. F = 96500 C por mol de electrones, y n es el número de electrones de la semirreacción.
1¦Ajusta el voltímetro¦Una pila une una semicelda de <b>zinc</b> con una semicelda de <b>plata</b>, ambas a 1 M. Usa la tabla de potenciales estándar de reducción para ajustar el voltímetro al <b>E°pila</b> de la pila.¦La plata tiene el potencial de reducción más alto, así que es el cátodo: E°pila = E°cátodo − E°ánodo = 0.80 − (−0.76) = 1.56 V.
2¦¿Hacia dónde van los electrones?¦Una tira de <b>magnesio</b> en disolución de Mg²⁺ se une a una tira de <b>cobre</b> en disolución de Cu²⁺. ¿Qué electrodo es el <b>ánodo</b> y en qué sentido fluyen los electrones por el cable?¦El Mg (−2.36 V) tiene el potencial de reducción más bajo, así que se oxida: Mg → Mg²⁺ + 2e⁻. La oxidación ocurre en el ánodo, y los electrones salen de él por el cable hacia el cátodo de cobre (+0.34 V).
3¦Ecuación de Nernst¦Se arma una pila Daniell (E° = <b>1.10 V</b>) con <b>0.1 M</b> de Zn²⁺ y solo <b>0.001 M</b> de Cu²⁺. Usa E = E° − (0.059 ÷ n) log Q con n = 2 para ajustar el voltímetro al nuevo voltaje en milivoltios.¦Q = [Zn²⁺] ÷ [Cu²⁺] = 0.1 ÷ 0.001 = 100, así que log Q = 2. E = 1.10 − (0.059 ÷ 2) × 2 = 1.10 − 0.059 = 1.041 V = 1041 mV. Menos Cu²⁺ que reducir significa un voltaje un poco menor.
4¦Energía libre¦La pila Mg–Cu tiene <b>E°pila = 2.70 V</b> y mueve <b>n = 2</b> electrones por cada átomo de Mg. Con ΔG° = −nFE° y F = 96500 C/mol, ¿cuánto vale ΔG° y es espontánea la reacción?¦ΔG° = −2 × 96500 × 2.70 = −521,100 J = −521.1 kJ. Un ΔG° negativo (por un E°pila positivo) significa que la reacción ocurre por sí sola, y por eso la pila puede impulsar una corriente.
5¦Cobreado¦Una cuchara se recubre de cobre en disolución de CuSO₄ con una corriente de <b>5 A</b> durante <b>3860 s</b>. Con m = (I t M) ÷ (nF), M = 63.5 g/mol, n = 2 y F = 96500 C/mol, ¿cuánto cobre se deposita?¦Carga Q = I t = 5 × 3860 = 19,300 C, que son 19,300 ÷ 96500 = 0.2 mol de electrones. Cu²⁺ + 2e⁻ → Cu, así que 0.1 mol de cobre = 0.1 × 63.5 = 6.35 g.
6¦Ley de Kohlrausch¦El ácido acético es un ácido débil, así que su Λ°m no se puede hallar extrapolando una gráfica. Usa la ley de Kohlrausch con los valores iónicos <b>λ°(H⁺) = 349.8</b> y <b>λ°(CH₃COO⁻) = 40.9 S cm² mol⁻¹</b> para hallar la Λ°m del CH₃COOH.¦A dilución infinita cada ion aporta su propia parte, así que Λ°m = λ°(H⁺) + λ°(CH₃COO⁻) = 349.8 + 40.9 = 390.7 S cm² mol⁻¹.
`);
LABELS('es', `
cell voltage (V)¦voltaje de la pila (V)
cell voltage (mV)¦voltaje de la pila (mV)
mass of copper (g)¦masa de cobre (g)
molar conductivity¦conductividad molar
Anode Cu; e⁻ from Cu to Mg¦Ánodo Cu; e⁻ de Cu a Mg
Anode Mg; e⁻ from Mg to Cu¦Ánodo Mg; e⁻ de Mg a Cu
Anode Mg; e⁻ from Cu to Mg¦Ánodo Mg; e⁻ de Cu a Mg
Anode Cu; e⁻ from Mg to Cu¦Ánodo Cu; e⁻ de Mg a Cu
+521.1 kJ, not spontaneous¦+521.1 kJ, no espontánea
−260.6 kJ, spontaneous¦−260.6 kJ, espontánea
−521.1 kJ, spontaneous¦−521.1 kJ, espontánea
−521.1 kJ, not spontaneous¦−521.1 kJ, no espontánea
salt bridge¦puente salino
anode¦ánodo
cathode¦cátodo
conductivity cell¦celda de conductividad
`);
