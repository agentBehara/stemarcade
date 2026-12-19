/* Real-world game hsrf (H71, radio links: decibels, link budgets, matching): play-screen text in Spanish. */
PLAY('es', `
@hsrf
h¦Los decibelios convierten multiplicar en sumar: dB = 10 log₁₀(razón). En un enlace, suma las ganancias y resta las pérdidas. Para la adaptación, halla primero Γ y luego la ROE (VSWR).
1¦Ganancia del amplificador¦Un amplificador convierte una entrada de <b>2 mW</b> en una salida de <b>200 mW</b>. Ajusta su ganancia en decibelios, <b>G = 10 log₁₀(P_out/P_in)</b>.¦200 ÷ 2 = 100, y 10 × log₁₀(100) = 10 × 2 = 20 dB. Cada factor 10 en la potencia suma 10 dB.
2¦Más tres¦Un amplificador añade <b>+3 dB</b> a una señal de <b>10 mW</b>. ¿Por qué factor aproximado multiplica la potencia?¦10^(3/10) = 10^0.3 ≈ 2, así que +3 dB duplica la potencia: 10 mW pasan a ser unos 20 mW. Un decibelio no es un factor de veces (× 3), y × 10 serían +10 dB.
3¦Balance del enlace¦Un transmisor envía <b>30 dBm</b> a una antena parabólica de <b>15 dB</b> de ganancia. La antena receptora también tiene <b>15 dB</b> de ganancia, y el trayecto entre las torres pierde <b>100 dB</b>. Ajusta la potencia recibida en dBm.¦En decibelios solo se suma y se resta: 30 + 15 + 15 − 100 = −40 dBm. Eso es 0.0001 mW, una décima de microvatio, más que suficiente para un buen receptor.
4¦El doble de lejos¦Un receptor a una distancia <b>R</b> de un mástil se lleva a <b>2R</b>, el doble de lejos, en espacio abierto. ¿Cuántos decibelios más débil es la potencia recibida?¦La potencia se reparte sobre un área que crece como R², así que a 2R la misma potencia cubre 4 veces el área: 1/4 de la potencia. 10 log₁₀(4) ≈ 6 dB (dos mitades, 3 dB + 3 dB).
5¦Adaptar la antena¦Un cable con <b>Z₀ = 50 Ω</b> alimenta una antena con <b>Z_L = 150 Ω</b>. Halla <b>Γ = (Z_L − Z₀)/(Z_L + Z₀)</b> y luego ajusta la <b>VSWR = (1 + Γ)/(1 − Γ)</b>.¦Γ = (150 − 50)/(150 + 50) = 100/200 = 0.5, así que VSWR = (1 + 0.5)/(1 − 0.5) = 1.5/0.5 = 3. La mitad de la onda de tensión rebota, así que se refleja 0.5² = 25 % de la potencia.
6¦Banda más ancha¦Un receptor a <b>T = 290 K</b> escucha con un ancho de banda <b>B = 10 MHz</b>. El ancho de banda se amplía a <b>20 MHz</b>. ¿Qué le pasa a la potencia de ruido térmico <b>N = kTB</b>?¦N = kTB es proporcional a B, y T sigue en 290 K, así que 2 × B da 2 × N (3 dB más de ruido). Sería 4 veces solo si B pasara de 10 a 40 MHz.
`);
LABELS('es', `
input¦entrada
output¦salida
gain¦ganancia
path loss¦pérdida de trayecto
transmitter¦transmisor
receiver¦receptor
received¦recibida
received power¦potencia recibida
cable¦cable
incident¦incidente
reflected¦reflejada
standing wave on the cable¦onda estacionaria en el cable
frequency¦frecuencia
noise¦ruido
gain (dB)¦ganancia (dB)
received power (dBm)¦potencia recibida (dBm)
weaker by (dB)¦más débil en (dB)
VSWR¦ROE (VSWR)
It doubles¦Se duplica
It halves¦Se reduce a la mitad
No change¦No cambia
It becomes 4 times bigger¦Se hace 4 veces mayor
`);
