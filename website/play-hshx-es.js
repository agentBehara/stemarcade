/* Physics game hshx (H94, heat exchangers): play-screen text in Spanish. */
PLAY('es', `
@hshx
h¦Una tasa de capacidad C = ṁc está en kW/K cuando ṁ está en kg/s y c en kJ/kg·K. Deja Q en vatios cuando U está en W/m²·K. ΔT₁ y ΔT₂ son las diferencias entre los dos fluidos en los dos extremos.
1¦Carga térmica¦El agua pasa por los tubos a <b>2 kg/s</b> y se calienta de <b>20 °C</b> a <b>50 °C</b>. El agua tiene <b>c = 4.2 kJ/kg·K</b>. Ajusta la carga térmica <b>Q = ṁcΔT</b>, en kW.¦Q = ṁcΔT = 2 × 4.2 × (50 − 20) = 2 × 4.2 × 30 = 252 kW. Usar 50 °C en lugar del aumento de 30 K daría 420 kW.
2¦Balance de calor¦Aceite caliente (<b>3 kg/s</b>, <b>c = 2.1 kJ/kg·K</b>) entra en la carcasa a <b>150 °C</b>. Calienta <b>1.5 kg/s</b> de agua (<b>c = 4.2 kJ/kg·K</b>) de <b>20 °C</b> a <b>40 °C</b>, y no se pierde calor al aire. ¿A qué temperatura sale el aceite?¦El agua gana Q = 1.5 × 4.2 × (40 − 20) = 126 kW. El aceite pierde los mismos 126 kW, así que baja 126 ÷ (3 × 2.1) = 126 ÷ 6.3 = 20 K y sale a 150 − 20 = 130 °C.
3¦ΔT media logarítmica¦En un intercambiador a contracorriente el fluido caliente se enfría de <b>100 °C</b> a <b>50 °C</b> y el frío se calienta de <b>30 °C</b> a <b>40 °C</b>. Así <b>ΔT₁ = 60 K</b> en un extremo y <b>ΔT₂ = 20 K</b> en el otro. Halla la <b>LMTD = (ΔT₁ − ΔT₂)/ln(ΔT₁/ΔT₂)</b> (ln 3 ≈ 1.0986).¦LMTD = (60 − 20) ÷ ln(60 ÷ 20) = 40 ÷ ln 3 = 40 ÷ 1.0986 ≈ 36.4 K. Es menor que la media simple de 40 K, porque la diferencia pequeña en un extremo frena el paso de calor.
4¦Calcula el área¦Un intercambiador debe pasar <b>Q = 120 kW</b>. Su coeficiente global de transmisión es <b>U = 500 W/m²·K</b> y su LMTD es <b>40 K</b>. ¿Cuánta área de tubos <b>A = Q/(U·LMTD)</b> necesita?¦A = Q ÷ (U × LMTD) = 120 000 ÷ (500 × 40) = 120 000 ÷ 20 000 = 6 m². Q debe ir en vatios (120 kW = 120 000 W) porque U está en W/m²·K.
5¦¿Contracorriente o paralelo?¦Dos intercambiadores tienen las mismas entradas: fluido caliente a <b>150 °C</b> y fluido frío a <b>20 °C</b>. Uno funciona en <b>flujo paralelo</b> y el otro a <b>contracorriente</b>. ¿Qué afirmación es cierta?¦A contracorriente el fluido frío sale junto a la entrada caliente a 150 °C, así que puede salir más caliente que la salida caliente, y la diferencia se mantiene más pareja a lo largo, lo que da una LMTD mayor y un área menor A = Q/(U·LMTD). En flujo paralelo las dos salidas están en el mismo extremo, así que la salida fría siempre queda por debajo de la salida caliente.
6¦Eficacia¦Aceite caliente con <b>C_h = ṁc = 4 kW/K</b> entra a <b>150 °C</b>, y agua fría con <b>C_c = 8.4 kW/K</b> entra a <b>30 °C</b>. El intercambiador pasa <b>Q = 360 kW</b>. Halla la eficacia <b>ε = Q/Q_max</b>, donde <b>Q_max = C_min(T_h,in − T_c,in)</b>.¦C_min es la menor tasa de capacidad, los 4 kW/K del aceite. Q_max = 4 × (150 − 30) = 4 × 120 = 480 kW, así que ε = 360 ÷ 480 = 0.75: el intercambiador pasa el 75% del máximo calor posible.
7¦Número de unidades de transferencia¦Aceite (<b>1.5 kg/s</b>, <b>c = 2.4 kJ/kg·K</b>) se enfría con agua (<b>2 kg/s</b>, <b>c = 4.2 kJ/kg·K</b>). El intercambiador tiene <b>U = 600 W/m²·K</b> y <b>A = 12 m²</b>. Halla <b>NTU = UA/C_min</b>.¦C_aceite = 1.5 × 2.4 = 3.6 kW/K y C_agua = 2 × 4.2 = 8.4 kW/K, así que C_min = 3.6 kW/K = 3600 W/K. UA = 600 × 12 = 7200 W/K, y NTU = 7200 ÷ 3600 = 2.
8¦Ensuciamiento¦Después de un año una capa de incrustación cubre los tubos. Limpio, el intercambiador tiene <b>U = 500 W/m²·K</b>, y la incrustación añade una resistencia de ensuciamiento <b>R_f = 0.0005 m²·K/W</b> en serie. ¿Qué ocurre?¦Las resistencias en serie se suman: 1/U = 1/500 + 0.0005 = 0.002 + 0.0005 = 0.0025, así que U = 1 ÷ 0.0025 = 400 W/m²·K. Con la misma área y LMTD, Q = UA·LMTD baja una quinta parte; por eso los tubos sucios se limpian con regularidad.
`);
LABELS('es', `
heat duty (kW)¦carga térmica (kW)
oil outlet (°C)¦salida del aceite (°C)
log mean ΔT (K)¦ΔT media logarítmica (K)
area (m²)¦área (m²)
effectiveness ε¦eficacia ε
NTU value¦valor de NTU
Parallel flow: the cold outlet can be hotter than the hot outlet¦Flujo paralelo: la salida fría puede estar más caliente que la salida caliente
Both arrangements always give the same LMTD¦Las dos disposiciones dan siempre la misma LMTD
Counterflow: larger LMTD, and the cold outlet can pass the hot outlet¦Contracorriente: LMTD mayor, y la salida fría puede superar a la salida caliente
Counterflow needs more area for the same heat duty¦La contracorriente necesita más área para la misma carga térmica
U rises to 625 W/m²·K: more heat flows¦U sube a 625 W/m²·K: pasa más calor
U falls to 400 W/m²·K: less heat flows¦U baja a 400 W/m²·K: pasa menos calor
U stays 500 W/m²·K: only the pump works harder¦U sigue en 500 W/m²·K: solo la bomba trabaja más
U falls to 0.0025 W/m²·K: almost no heat flows¦U baja a 0.0025 W/m²·K: casi no pasa calor
hot¦caliente
cold¦frío
length¦longitud
scale¦incrustación
tube wall¦pared del tubo
oil¦aceite
water¦agua
parallel flow¦flujo paralelo
counterflow¦contracorriente
`);
