/* Physics game hsmeter (H95, electrical measurements): play-screen text in Spanish. */
PLAY('es', `
@hsmeter
h¦Pasa los mA a A (÷ 1000) y los ms a s antes de dividir. Un shunt comparte la tensión del medidor; un multiplicador comparte su corriente.
1¦Shunt del amperímetro¦Un galvanómetro da la desviación de fondo de escala con <b>10 mA</b> y tiene una resistencia de <b>99 Ω</b>. Para usarlo como amperímetro que mida hasta <b>1 A</b> se conecta un shunt en paralelo con él. Ajusta la resistencia del shunt en ohmios.¦A fondo de escala el medidor lleva 10 mA = 0.01 A, así que el shunt lleva 1 − 0.01 = 0.99 A con la misma tensión. R_sh = I_m R_m ÷ (I − I_m) = 0.01 × 99 ÷ 0.99 = 0.99 ÷ 0.99 = 1 Ω.
2¦Multiplicador del voltímetro¦Un mecanismo de medidor de <b>1 mA</b> a fondo de escala y <b>100 Ω</b> debe convertirse en un voltímetro que mida hasta <b>100 V</b>. Ajusta la resistencia del multiplicador en serie en kΩ.¦A fondo de escala todo el circuito necesita V ÷ I_m = 100 ÷ 0.001 = 100 000 Ω. El medidor aporta 100 Ω, así que R_s = 100 000 − 100 = 99 900 Ω = 99.9 kΩ.
3¦Error porcentual¦Un voltímetro marca <b>242 V</b> en una fuente cuya tensión verdadera, según un medidor patrón, es <b>250 V</b>. Ajusta el error porcentual de la lectura (una lectura por debajo del valor verdadero tiene error negativo).¦Error porcentual = (medido − verdadero) ÷ verdadero × 100 = (242 − 250) ÷ 250 × 100 = −8 ÷ 250 × 100 = −3.2 %. El medidor marca de menos.
4¦Error límite¦Un voltímetro de <b>150 V</b> tiene una exactitud de <b>±1 %</b> del fondo de escala. Marca <b>60 V</b>. Ajusta el error límite de esta lectura como porcentaje de la lectura (±).¦El error posible lo fija el fondo de escala: 1 % de 150 V = ±1.5 V. En una lectura de 60 V eso es 1.5 ÷ 60 × 100 = ±2.5 %, así que las lecturas bajas de un medidor son menos exactas.
5¦Frecuencia en el osciloscopio¦Un osciloscopio está en <b>2 V/div</b> y <b>0.5 ms/div</b>. La traza mide <b>4 divisiones</b> de pico a pico y un ciclo completo ocupa <b>5 divisiones</b>. Ajusta la frecuencia de la señal en hercios.¦De pico a pico: 4 × 2 = 8 V. Periodo: T = 5 × 0.5 = 2.5 ms = 0.0025 s, así que f = 1 ÷ T = 1 ÷ 0.0025 = 400 Hz.
6¦¿PMMC o hierro móvil?¦En la mesa hay un medidor <b>PMMC</b> y uno de <b>hierro móvil</b>. Uno debe medir la red de <b>230 V CA</b> y el otro una batería de <b>12 V</b>. ¿Qué afirmación es correcta?¦En un medidor PMMC el par es proporcional a I, así que en CA se invierte 50 veces por segundo y su promedio es cero: solo mide CC. En un medidor de hierro móvil el campo de la bobina y el magnetismo del hierro se invierten a la vez, así que el par (proporcional a I²) siempre actúa en el mismo sentido: mide CA y CC.
7¦Contador de energía¦Un contador de energía lleva la marca <b>3600 rev/kWh</b>. Con solo un calefactor eléctrico encendido, su disco da <b>90 vueltas</b> en <b>1 minuto</b>. Ajusta la potencia del calefactor en kW.¦90 vueltas son 90 ÷ 3600 = 0.025 kWh de energía. Eso tardó 1 minuto = 1/60 h, así que P = 0.025 × 60 = 1.5 kW.
8¦Puente equilibrado¦Un puente de Wheatstone está <b>equilibrado</b> (el galvanómetro marca cero). Un lado tiene R₁ = <b>150 Ω</b> sobre R₂ = <b>50 Ω</b>; el otro tiene R₃ = <b>360 Ω</b> sobre la incógnita R₄. Ajusta R₄ en ohmios.¦En equilibrio R₁/R₂ = R₃/R₄, así que R₄ = R₃ × R₂ ÷ R₁ = 360 × 50 ÷ 150 = 18 000 ÷ 150 = 120 Ω. Comprobación: 150/50 = 3 y 360/120 = 3.
`);
LABELS('es', `
shunt (Ω)¦resistencia del shunt (Ω)
multiplier (kΩ)¦multiplicador (kΩ)
error (%)¦error porcentual (%)
limiting error (± %)¦error límite (± %)
frequency (Hz)¦frecuencia (Hz)
power (kW)¦potencia (kW)
unknown R₄ (Ω)¦incógnita R₄ (Ω)
moving iron¦hierro móvil
PMMC reads AC and DC; moving iron DC only¦El PMMC mide CA y CC; el de hierro móvil solo CC
Both read DC only¦Los dos miden solo CC
PMMC reads DC only; moving iron AC and DC¦El PMMC mide solo CC; el de hierro móvil CA y CC
PMMC reads AC only; moving iron DC only¦El PMMC mide solo CA; el de hierro móvil solo CC
`);
