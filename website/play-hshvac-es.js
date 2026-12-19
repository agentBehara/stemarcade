/* Real-world game hshvac (H92, HVAC design): play-screen text in Spanish. */
PLAY('es', `
@hshvac
h¦Convierte los m³/s de aire en kg/s con ρ = 1.2 kg/m³ y deja el calor en kW. Divide entre 3600 para pasar de "por hora" a "por segundo". Al mezclar, pondera cada temperatura por su caudal másico. Una bomba da al agua ρgQH; divide entre η para el motor.
1¦Carga de la batería¦El aire de retorno a <b>24 °C</b> se enfría a <b>14 °C</b> cuando <b>2 m³/s</b> pasan por la batería de frío. El aire tiene <b>ρ = 1.2 kg/m³</b> y <b>cₚ = 1.005 kJ/kg·K</b>. Ajusta el calor que la batería saca del aire, en kW.¦ṁ = ρV̇ = 1.2 × 2 = 2.4 kg/s y ΔT = 24 − 14 = 10 K, así que Q = ṁcₚΔT = 2.4 × 1.005 × 10 = 24.12 ≈ 24.1 kW.
2¦Elige la enfriadora¦Una oficina pequeña necesita <b>35.17 kW</b> de refrigeración. Las enfriadoras se venden en <b>toneladas de refrigeración</b>, y <b>1 TR = 3.517 kW</b> (más o menos el frío de una tonelada de hielo que se derrite en un día). ¿Qué enfriadora corresponde a la carga?¦35.17 ÷ 3.517 = 10 TR. Multiplicar da 123.7 TR, tomar 1 TR como 1 kW da 35 TR, y dividir entre 12 (de 12 000 BTU/h por tonelada) da unas 2.9 TR.
3¦Caudal de agua fría¦Las baterías de frío sacan <b>418.6 kW</b> del aire. El agua fría sale de la enfriadora a <b>7 °C</b> y vuelve a <b>12 °C</b>. El agua tiene <b>c = 4.186 kJ/kg·K</b>, y 1 L tiene una masa de 1 kg. Ajusta el caudal de agua en L/s.¦ΔT = 12 − 7 = 5 K, así que el caudal = Q ÷ (cΔT) = 418.6 ÷ (4.186 × 5) = 418.6 ÷ 20.93 = 20 kg/s, es decir 20 L/s.
4¦Caja de mezcla¦Antes de la batería, <b>3 kg/s</b> de aire de retorno a <b>24 °C</b> se mezclan con <b>1 kg/s</b> de aire exterior a <b>32 °C</b>. Ajusta la temperatura del aire mezclado.¦T = (m₁T₁ + m₂T₂)/(m₁ + m₂) = (3 × 24 + 1 × 32)/(3 + 1) = (72 + 32)/4 = 104/4 = 26 °C. Queda más cerca de 24 °C porque hay el triple de aire de retorno.
5¦Aire fresco para un laboratorio¦Un laboratorio mide 10 m × 6 m × 5 m, así que contiene <b>300 m³</b> de aire. El diseño pide <b>6 renovaciones de aire por hora</b> (6 ACH). Ajusta el caudal que debe aportar la impulsión, en m³/s.¦Q = ACH × V ÷ 3600 = 6 × 300 ÷ 3600 = 1800 ÷ 3600 = 0.5 m³/s, así que todo el aire de la sala se renueva cada 60 ÷ 6 = 10 minutos.
6¦Bomba de agua¦Una bomba de agua de condensación envía <b>180 m³/h</b> de agua hasta la torre de refrigeración del tejado contra una altura total de <b>H = 20 m</b>. El agua tiene <b>ρ = 1000 kg/m³</b>, y <b>g = 9.81 m/s²</b>. La bomba y su motor juntos tienen un rendimiento del <b>75 %</b> (η = 0.75). Ajusta la potencia eléctrica que consume el motor, en kW.¦Q = 180 ÷ 3600 = 0.05 m³/s. El agua gana P = ρgQH = 1000 × 9.81 × 0.05 × 20 = 9810 W = 9.81 kW, así que el motor consume 9.81 ÷ 0.75 = 13.08 ≈ 13.1 kW.
7¦Potencia del ventilador¦Un ventilador de impulsión mueve <b>2 m³/s</b> de aire contra un aumento de presión de <b>500 Pa</b>. El ventilador y su motor juntos tienen un rendimiento del <b>50 %</b> (η = 0.5). Ajusta la potencia eléctrica que consume, en kW.¦La potencia que recibe el aire es QΔp = 2 × 500 = 1000 W. P = QΔp/η = 1000 ÷ 0.5 = 2000 W = 2 kW; la otra mitad se pierde como calor en el motor, la correa y el ventilador.
8¦Régimen del flujo¦El aire va a <b>5 m/s</b> en un conducto redondo de diámetro <b>0.3 m</b>. El aire tiene <b>ν = 1.5 × 10⁻⁵ m²/s</b>. El flujo es laminar si Re está por debajo de unos 2300 y turbulento por encima de unos 4000. Calcula <b>Re = vD/ν</b>: ¿cómo es el flujo?¦Re = vD/ν = 5 × 0.3 ÷ (1.5 × 10⁻⁵) = 1.5 ÷ 0.000015 = 100 000, muy por encima de 4000, así que el flujo es turbulento. Casi todo el aire en los conductos de los edificios es turbulento, lo que lo mezcla bien pero cuesta presión.
`);
LABELS('es', `
chilled water¦agua fría
filter¦filtro
return air¦aire de retorno
fan¦ventilador
supply air¦aire de impulsión
cooling coil¦batería de frío
chiller¦enfriadora
pump¦bomba
outdoor air¦aire exterior
mixed air¦aire mezclado
motor¦motor
cooling tower¦torre de refrigeración
cooling load (kW)¦carga de frío (kW)
water flow (L/s)¦caudal de agua (L/s)
mixed-air temperature (°C)¦temperatura del aire mezclado (°C)
airflow (m³/s)¦caudal de aire (m³/s)
motor power (kW)¦potencia del motor (kW)
fan power (kW)¦potencia del ventilador (kW)
Re = 100 000: turbulent¦Re = 100 000: flujo turbulento
Re = 1000: laminar¦Re = 1000: flujo laminar
Re = 3000: in between¦Re = 3000: zona de transición
Re = 10: laminar¦Re = 10: flujo laminar
`);
