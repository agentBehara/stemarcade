/* Real-world game hsloop (H107, instrument loop: RTD & 4–20 mA): play-screen text in Spanish. */
PLAY('es', `
@hsloop
h¦Usa R = R₀(1 + αT) con α = 0.00385 por °C (R₀ = 100 Ω para una Pt100). En el lazo, 4 mA es el inicio del rango y 20 mA el final: un intervalo de 16 mA. Pasa los mA a A (÷ 1000) antes de usar V = IR.
1¦Pt100 a 100 °C¦Una RTD <b>Pt100</b> tiene <b>R₀ = 100 Ω</b> a 0 °C, y su resistencia aumenta con <b>α = 0.00385 /°C</b>. Ajusta su resistencia a <b>100 °C</b>.¦R = R₀(1 + αT) = 100 × (1 + 0.00385 × 100) = 100 × 1.385 = 138.5 Ω. Cada °C suma 100 × 0.00385 = 0.385 Ω.
2¦Lee la temperatura¦El transmisor mide <b>119.25 Ω</b> en la <b>Pt100</b> (R₀ = 100 Ω, α = 0.00385 /°C). Ajusta la temperatura del proceso.¦T = (R ÷ R₀ − 1) ÷ α = (119.25 ÷ 100 − 1) ÷ 0.00385 = 0.1925 ÷ 0.00385 = 50 °C.
3¦Error de 2 hilos¦Una <b>Pt100</b> está conectada con <b>2 hilos</b>, y cada hilo tiene <b>0.5 Ω</b>. El transmisor cuenta ambos hilos como parte de la RTD. ¿Cuántos °C de más marca? (R₀ = 100 Ω, α = 0.00385 /°C)¦Los dos hilos suman 2 × 0.5 = 1 Ω. Una Pt100 cambia R₀α = 100 × 0.00385 = 0.385 Ω por °C, así que la lectura queda 1 ÷ 0.385 ≈ 2.6 °C por encima.
4¦¿Por qué 3 o 4 hilos?¦Las plantas conectan las RTD con <b>3 hilos</b> o <b>4 hilos</b> en lugar de 2. ¿Cómo elimina eso el error de la resistencia de los hilos?¦En una conexión de 4 hilos, dos hilos llevan la corriente y otros dos miden la tensión justo en la RTD; por ellos casi no circula corriente, así que su resistencia no provoca caída de tensión. Una conexión de 3 hilos mide un hilo y lo resta, suponiendo que los hilos son iguales.
5¦Escala 4–20 mA¦Un transmisor de presión tiene el rango <b>0 bar = 4 mA</b> (LRV) a <b>16 bar = 20 mA</b> (URV). El DCS lee <b>12 mA</b>. Ajusta la presión.¦El intervalo es 20 − 4 = 16 mA para 16 bar. Presión = (12 − 4) ÷ 16 × 16 = 8 bar. Comprobación: I = 4 + 16 × 8 ÷ 16 = 12 mA.
6¦Cero vivo¦En un lazo de presión de 4–20 mA, la entrada analógica del DCS marca de pronto <b>0 mA</b>. ¿Qué le indica eso al operador?¦El inicio del rango es 4 mA, no 0 mA, y este cero vivo también mantiene alimentado al transmisor de 2 hilos. Un 0 bar real da 4 mA, así que 0 mA significa que no hay corriente: un hilo roto, un fusible fundido o una fuente apagada.
7¦Tensión en la entrada¦La entrada analógica del DCS convierte la corriente del lazo en una tensión sobre una resistencia de <b>250 Ω</b>. Ajusta la tensión cuando la corriente es <b>20 mA</b>.¦V = IR = 0.020 × 250 = 5 V. Con 4 mA es 0.004 × 250 = 1 V, así que 4–20 mA se convierte en 1–5 V en la tarjeta.
8¦Elige la RTD¦Elige el tipo de RTD para cada lugar: un <b>tanque de crudo</b>, una <b>tubería láctea</b> en una planta de alimentos y una bomba en una <b>zona peligrosa</b> donde puede haber vapor inflamable.¦Un tanque necesita una RTD de inserción en una vaina (termopozo) que llegue al líquido. Una planta de alimentos necesita una RTD sanitaria con conexiones lisas y sin rendijas que se puedan limpiar. En una zona peligrosa, una carcasa antideflagrante Ex d mantiene cualquier chispa dentro.
`);
LABELS('es', `
resistance (Ω)¦resistencia (Ω)
temperature (°C)¦temperatura (°C)
error (°C)¦error de lectura (°C)
pressure (bar)¦presión (bar)
voltage (V)¦tensión (V)
Thicker wires have no resistance¦Los hilos gruesos no tienen resistencia
Extra wires let it cancel the leads¦Los hilos extra anulan los cables
More wires make the RTD more sensitive¦Más hilos hacen la RTD más sensible
More wires double the loop current¦Más hilos duplican la corriente del lazo
Broken wire or lost power: a fault¦Hilo roto o sin alimentación: una falla
The pressure has fallen to 0 bar¦La presión bajó a 0 bar
The pressure is below 0 bar (vacuum)¦La presión está bajo 0 bar (vacío)
The transmitter is in test mode¦El transmisor está en modo de prueba
Tank: sanitary; dairy: insertion; hazard: Ex d¦Tanque: sanitaria; lácteos: inserción; peligro: Ex d
Tank: insertion; dairy: Ex d; hazard: sanitary¦Tanque: inserción; lácteos: Ex d; peligro: sanitaria
Tank: insertion; dairy: sanitary; hazard: Ex d¦Tanque: inserción; lácteos: sanitaria; peligro: Ex d
Tank: surface; dairy: sanitary; hazard: insertion¦Tanque: de superficie; lácteos: sanitaria; peligro: inserción
junction box¦caja de conexiones
transmitter¦transmisor
pressure transmitter¦transmisor de presión
RTD¦RTD
DCS¦DCS
true temperature¦temperatura real
2-wire¦2 hilos
3-wire¦3 hilos
4-wire¦4 hilos
crude-oil tank¦tanque de crudo
dairy pipe¦tubería láctea
hazardous area¦zona peligrosa
`);
