/* "Given" lines: the numbers, constants and formulas a player needs for a mission, shown under the mission box.
   Built from one list per language; format: @gameid, then round numbers (or * for every round)¦text. First line: =¦the word for "Given". */
GIVEN('en', `
=¦Given
@transform
*¦If no stretch is mentioned, keep a = 1.
@identity
3¦sin θ = 0.6 and cos θ = 0.8; sin 2θ = 2 × sin θ × cos θ
4¦Period of tan(B·t) = π ÷ B; π ≈ 3.1416
@datadesk
2¦σ = √( sum of (x − mean)² ÷ n )
4¦Margin of error = 1.96 × √( p × (1 − p) ÷ n ), with p = 0.60 and n = 400
@fitcheck
1¦Upper fence = Q3 + 1.5 × (Q3 − Q1)
3¦Residual = actual − predicted
@twoway
1,2¦Vaccinated: 150 students, 15 had flu. Not vaccinated: 50 students, 45 had flu.
@hypothesis
1¦P = C(5,2) × 0.1² × 0.9³, and C(5,2) = 10
3¦z = (sample mean − μ) ÷ (σ ÷ √n)
@markov
2¦Steady state: 0.1 × A = 0.3 × B, and A + B = 100%
@diffeq
2¦Solution of the equation: T = 20 + 70 × e^(−0.1t)
3¦dV/dt = 4πr² × dr/dt
4¦Growth is fastest when P is half of its maximum: P = 500
@moneymelt
2¦Real value = 100,000 ÷ 1.06¹⁰
4¦Rule of 72: years to double ≈ 72 ÷ rate in %
@loans
1¦Payment = P × r × (1 + r)ⁿ ÷ ((1 + r)ⁿ − 1), with P = 10,000 and 1.01¹² ≈ 1.1268
3¦Monthly rate = 24% ÷ 12 = 2%
@tapgo
1¦Luhn test: starting from the check digit and moving left, double every second digit; if a result is above 9, add its two digits; the sum of all digits must end in 0.
@bonds
3¦Price = coupon ÷ yield
@orderbook
3¦P/E = share price ÷ earnings per share
@battery
1¦Wh = Ah × V; 5,000 mAh = 5 Ah
2,3¦The battery stores 18.5 Wh; hours = Wh ÷ W
@camera
1¦Light let in is proportional to 1 ÷ (f-number)²
2¦At f/5.6 only 1/4 of the light gets in.
3¦One stop = one doubling.
@wifi
1,2¦Signal strength is proportional to 1 ÷ distance²
@gps
1,2¦Radio signals travel at 300,000 km/s = 3 × 10⁸ m/s; 1 microsecond = 10⁻⁶ s
@sprint
2¦Use the acceleration from round 1: a = 5 m/s²; F = m × a
@kick
1,2¦Range R = v² × sin 2θ ÷ g, with g = 10 m/s²
3¦Height H = v² × sin²θ ÷ (2g), with g = 10 m/s² and sin²45° = 0.5
@gymnast
1,2¦Angular momentum stays the same: I₁ × ω₁ = I₂ × ω₂
3¦Torque = weight × distance; weight = 50 × 10 N (g = 10)
@altitude
2¦Oxygen pressure = 0.21 × air pressure; air pressure at 2,500 m = 74% of 101 kPa
@solarangle
1¦Energy (kWh) = power (kW) × hours; 400 W = 0.4 kW
3¦Square-on: 2 kWh a day. Badly tilted: 1.4 kWh a day. 1 year = 365 days.
4¦Fraction of power = cos θ; cos 30° = 0.866
@solarfarm
3¦A sunny day gives 50 MWh.
@windcube
*¦Wind power is proportional to speed³. Reference: 100 kW at 6 m/s.
@carbon
4¦Electricity: 0.7 kg CO₂ per kWh. Total for the month: 450 kg.
@cleanwater
1,2¦Each pH step is a factor of 10.
@gridbalance
2¦Gap to fill: 8 GW
3¦Batteries supply 1 GW.
@monsoon
1,2¦Specific heat: water 4.2, dry soil 0.8 kJ per kg per °C; ΔT = Q ÷ (m × c)
@forecast
3¦Expected loss = chance of rain × loss
@cyclone
2¦1 m/s = 3.6 km/h
@satellite
1¦Light travels 300,000 km/s.
@harvest
3¦Yield rose from 3.5 to 4.2 t/ha.
@irrigation
1¦1 mm of water on 1 m² = 1 litre; 1 hectare = 10,000 m²
2,3¦The crop needs 50,000 L; litres to pump = need ÷ efficiency
@npk
1¦The three numbers on the bag are the percentages of N, P₂O₅ and K₂O.
2¦One 50 kg bag holds 5 kg of nitrogen.
3¦10-26-26 is 26% P₂O₅: 13 kg in each 50 kg bag.
@soil
2¦The soil test needs 480 kg.
@fresh
1,2¦Rule of thumb: food spoils twice as fast for every 10 °C rise.
@greenhouse
3¦Heater power: 8 kW
@route
3¦Route A takes 12 min; route B takes 19.2 min.
@traffic
1¦Flow = density × speed
3¦The queue grows by 200 cars each hour.
@crane
2¦Load side: 40 t × 30 m. The counterweight × 10 m must equal it.
@flightpath
2,3¦Ground speed = airspeed + tailwind, or airspeed − headwind
@audio
1¦Period T = 1 ÷ f
2¦Speed of sound in air = 343 m/s; wavelength = speed ÷ frequency
3¦Nyquist rule: sample rate must be more than 2 × the highest frequency.
4¦False pitch (alias) = sample rate − tone frequency
@monitor
2¦The screen has 2,073,600 pixels.
@surround
1,3¦Speed of sound = 343 m/s; delay = distance ÷ speed
4¦Intensity is proportional to 1 ÷ distance²
@laser
1,3¦Light travels 3 × 10⁸ m/s = 300,000 km/s. The pulse goes there and back, so divide by 2.
@voicesync
1¦Seconds per beat = 60 ÷ BPM
4¦One semitone up = frequency × 1.0595
@hydraulic
3¦The fluid volume moved is the same on both sides: small-piston travel = big-piston travel × area ratio
@mixmaster
1,3¦The ratio is cement : sand : gravel.
4¦Water = ratio × mass of cement
@highrise
2,3,4¦Total weight: 400 MN = 400,000 kN; 1 kPa = 1 kN per m²
@tunnel
1,5¦Pressure = density × g × depth; 1 kPa = 1,000 Pa
@bp
1¦1 mmHg = 133.3 Pa
2,3¦Normal: below 120 and below 80 · Elevated: 120–129 and below 80 · Stage 1: 130–139 or 80–89 · Stage 2: 140 or more, or 90 or more
4¦Mean pressure ≈ lower number + (upper number − lower number) ÷ 3
@eyepower
1,2¦Power in dioptres = 1 ÷ focal length in metres
@ecg
1,2¦Heart rate (bpm) = 60 ÷ seconds between spikes
3¦Normal resting heart rate: 60–100 bpm
4¦Beats in 6 s × 10 = beats per minute
@pacemaker
1¦Waiting time = 60 ÷ bpm
2¦10 µA = 0.00001 A; hours = Ah ÷ A; 1 year = 8,760 hours
4¦Torque = force × distance
@mri
2,3¦Hydrogen resonates at 42.58 MHz for each tesla of field.
@orbit
1¦Speed = 2π × radius ÷ period; 93 min = 5,580 s
2¦g at height = 9.8 × (R ÷ r)², with r = 6,371 + 400 km
@rocketeq
2,4¦Δv = vₑ × ln(m₀ ÷ m_f); with two stages, add the Δv of each stage
3¦Mass ratio = e^(Δv ÷ vₑ)
@landing
3¦Burn height = v² ÷ (2 × a)
4¦Burn time = v ÷ a, with v = 250 m/s and a = 25 m/s²
@lifesupport
1¦Each person uses about 0.8 kg of oxygen a day.
2¦Each person breathes out about 1 kg of CO₂ a day.
3¦Total oxygen needed: 96 kg
4¦2H₂O → 2H₂ + O₂: 36 g of water gives 32 g of oxygen.
@ssd
2¦2³⁰ = 1,073,741,824
@drone
3¦g = 10 m/s²; the drone has 4 motors
4¦Thrust = m × (g + a), with g = 10 m/s²
@lidar
1,2¦Light travels 3 × 10⁸ m/s. The pulse goes out and back, so divide by 2. 1 ns = 10⁻⁹ s; 1 µs = 10⁻⁶ s
3¦Braking distance is proportional to speed²
@sandchip
1¦Area = π × r², with r = 150 mm
4¦Each wafer gives 566 good chips.
@euv
3¦1 second = 1,000,000 µs
@powerchain
2¦The grid supplies 10.74 kW; the rack uses 10 kW.
@coolrace
1¦1 kW = 1 kJ every second; 1 hour = 3,600 s; 1 MJ = 1,000 kJ
3¦Q = m × c × ΔT; for water c = 4.2 kJ per kg per °C
@parallel
3¦1 year = 525,600 minutes
4¦1/R = 1/R₁ + 1/R₂
@circles
2¦Arc length = radius × angle in radians; 72° = 0.4π rad
5¦Surface area of a sphere = 4πr²
@packer
4¦Hypotenuse c = 10 cm; for a right triangle r = (a + b − c) ÷ 2
@congruence
5¦Height = 10 × sin 60°; sin 60° = 0.866
6¦Diagonal = side × √2
@fma
*¦a = F ÷ m; distance = ½ × a × t² (the car starts from rest)
@hooke
*¦Energy balance at the lowest point: m × g × fall = ½ × k × stretch²; stretch = fall − 15 m; g = 9.8 m/s²
@momentum
*¦Momentum is conserved: 80 kg × your speed = toolbox mass × throw speed
@gravity
*¦Pull = G × M × m ÷ distance²; Earth has 81 times the mass of the Moon.
@kepler
*¦Kepler's third law: T² ÷ r³ is the same for every orbit around the Earth.
@archimedes
*¦Sea water density = 1,025 kg/m³; buoyant force = density × volume × 9.8; weight = mass × 9.8
@bernoulli
*¦Lift = ½ × 1.2 × (k² − 1) × v² × 16, where k is the wing curve, air density is 1.2 kg/m³ and wing area is 16 m²
@thermo
*¦Best possible efficiency = 1 − Tc ÷ Th; work = 1000 J × efficiency
@equipartition
*¦R = 8.314 J per mol per K
@coulomb
*¦F = k × q₁ × q₂ ÷ r², with k = 8.99 × 10⁹ N·m²/C²; 1 μC = 10⁻⁶ C; 1 nC = 10⁻⁹ C
@faraday
*¦For this magnet and coil: peak voltage = 0.002 × N × ω volts
@snell
*¦Snell's law: sin θ₁ = n × sin θ₂; water n = 1.33, glass n = 1.50
@isotope
1,2¦Carbon has 6 protons.
3¦Oxygen has 8 protons.
4¦Sodium has 11 protons.
5¦Chlorine has 17 protons; its stable isotopes are chlorine-35 and chlorine-37.
6¦Calcium has 20 protons.
@redox
*¦Activity series, most active first: K > Na > Ca > Mg > Al > Zn > Fe > Pb > H > Cu > Ag > Au
`);
GIVEN('es', `
=¦Datos
@transform
*¦Si no se menciona estiramiento, deja a = 1.
@identity
3¦sin θ = 0.6 y cos θ = 0.8; sin 2θ = 2 × sin θ × cos θ
4¦Periodo de tan(B·t) = π ÷ B; π ≈ 3.1416
@datadesk
2¦σ = √( suma de (x − media)² ÷ n )
4¦Margen de error = 1.96 × √( p × (1 − p) ÷ n ), con p = 0.60 y n = 400
@fitcheck
1¦Valla superior = Q3 + 1.5 × (Q3 − Q1)
3¦Residuo = real − predicho
@twoway
1,2¦Vacunados: 150 estudiantes, 15 tuvieron gripe. No vacunados: 50 estudiantes, 45 tuvieron gripe.
@hypothesis
1¦P = C(5,2) × 0.1² × 0.9³, y C(5,2) = 10
3¦z = (media de la muestra − μ) ÷ (σ ÷ √n)
@markov
2¦Estado estacionario: 0.1 × A = 0.3 × B, y A + B = 100%
@diffeq
2¦Solución de la ecuación: T = 20 + 70 × e^(−0.1t)
3¦dV/dt = 4πr² × dr/dt
4¦El crecimiento es más rápido cuando P es la mitad de su máximo: P = 500
@moneymelt
2¦Valor real = 100,000 ÷ 1.06¹⁰
4¦Regla del 72: años para duplicarse ≈ 72 ÷ tasa en %
@loans
1¦Cuota = P × r × (1 + r)ⁿ ÷ ((1 + r)ⁿ − 1), con P = 10,000 y 1.01¹² ≈ 1.1268
3¦Tasa mensual = 24% ÷ 12 = 2%
@tapgo
1¦Prueba de Luhn: empezando por el dígito de control y yendo hacia la izquierda, duplica un dígito sí y otro no; si un resultado pasa de 9, suma sus dos cifras; la suma de todos los dígitos debe terminar en 0.
@bonds
3¦Precio = cupón ÷ rendimiento
@orderbook
3¦P/E = precio de la acción ÷ ganancia por acción
@battery
1¦Wh = Ah × V; 5,000 mAh = 5 Ah
2,3¦La batería guarda 18.5 Wh; horas = Wh ÷ W
@camera
1¦La luz que entra es proporcional a 1 ÷ (número f)²
2¦A f/5.6 solo entra 1/4 de la luz.
3¦Un paso = una duplicación.
@wifi
1,2¦La intensidad de la señal es proporcional a 1 ÷ distancia²
@gps
1,2¦Las señales de radio viajan a 300,000 km/s = 3 × 10⁸ m/s; 1 microsegundo = 10⁻⁶ s
@sprint
2¦Usa la aceleración de la ronda 1: a = 5 m/s²; F = m × a
@kick
1,2¦Alcance R = v² × sin 2θ ÷ g, con g = 10 m/s²
3¦Altura H = v² × sin²θ ÷ (2g), con g = 10 m/s² y sin²45° = 0.5
@gymnast
1,2¦El momento angular se conserva: I₁ × ω₁ = I₂ × ω₂
3¦Torque = peso × distancia; peso = 50 × 10 N (g = 10)
@altitude
2¦Presión de oxígeno = 0.21 × presión del aire; presión del aire a 2,500 m = 74% de 101 kPa
@solarangle
1¦Energía (kWh) = potencia (kW) × horas; 400 W = 0.4 kW
3¦De frente: 2 kWh al día. Mal inclinado: 1.4 kWh al día. 1 año = 365 días.
4¦Fracción de la potencia = cos θ; cos 30° = 0.866
@solarfarm
3¦Un día soleado da 50 MWh.
@windcube
*¦La potencia del viento es proporcional a velocidad³. Referencia: 100 kW a 6 m/s.
@carbon
4¦Electricidad: 0.7 kg de CO₂ por kWh. Total del mes: 450 kg.
@cleanwater
1,2¦Cada paso de pH es un factor de 10.
@gridbalance
2¦Déficit por cubrir: 8 GW
3¦Las baterías aportan 1 GW.
@monsoon
1,2¦Calor específico: agua 4.2, suelo seco 0.8 kJ por kg por °C; ΔT = Q ÷ (m × c)
@forecast
3¦Pérdida esperada = probabilidad de lluvia × pérdida
@cyclone
2¦1 m/s = 3.6 km/h
@satellite
1¦La luz viaja a 300,000 km/s.
@harvest
3¦El rendimiento subió de 3.5 a 4.2 t/ha.
@irrigation
1¦1 mm de agua sobre 1 m² = 1 litro; 1 hectárea = 10,000 m²
2,3¦El cultivo necesita 50,000 L; litros a bombear = necesidad ÷ eficiencia
@npk
1¦Los tres números del saco son los porcentajes de N, P₂O₅ y K₂O.
2¦Un saco de 50 kg contiene 5 kg de nitrógeno.
3¦10-26-26 tiene 26% de P₂O₅: 13 kg en cada saco de 50 kg.
@soil
2¦El análisis del suelo pide 480 kg.
@fresh
1,2¦Regla práctica: la comida se echa a perder el doble de rápido por cada 10 °C de aumento.
@greenhouse
3¦Potencia del calefactor: 8 kW
@route
3¦La ruta A tarda 12 min; la ruta B tarda 19.2 min.
@traffic
1¦Flujo = densidad × velocidad
3¦La cola crece 200 autos cada hora.
@crane
2¦Lado de la carga: 40 t × 30 m. El contrapeso × 10 m debe igualarlo.
@flightpath
2,3¦Velocidad respecto al suelo = velocidad respecto al aire + viento de cola, o − viento de frente
@audio
1¦Periodo T = 1 ÷ f
2¦Velocidad del sonido en el aire = 343 m/s; longitud de onda = velocidad ÷ frecuencia
3¦Regla de Nyquist: la frecuencia de muestreo debe ser mayor que 2 × la frecuencia más alta.
4¦Tono falso (alias) = frecuencia de muestreo − frecuencia del tono
@monitor
2¦La pantalla tiene 2,073,600 píxeles.
@surround
1,3¦Velocidad del sonido = 343 m/s; retraso = distancia ÷ velocidad
4¦La intensidad es proporcional a 1 ÷ distancia²
@laser
1,3¦La luz viaja a 3 × 10⁸ m/s = 300,000 km/s. El pulso va y vuelve, así que divide entre 2.
@voicesync
1¦Segundos por pulso = 60 ÷ BPM
4¦Un semitono más arriba = frecuencia × 1.0595
@hydraulic
3¦El volumen de líquido movido es igual en ambos lados: recorrido del pistón pequeño = recorrido del pistón grande × razón de áreas
@mixmaster
1,3¦La proporción es cemento : arena : grava.
4¦Agua = relación × masa de cemento
@highrise
2,3,4¦Peso total: 400 MN = 400,000 kN; 1 kPa = 1 kN por m²
@tunnel
1,5¦Presión = densidad × g × profundidad; 1 kPa = 1,000 Pa
@bp
1¦1 mmHg = 133.3 Pa
2,3¦Normal: menos de 120 y menos de 80 · Elevada: 120–129 y menos de 80 · Etapa 1: 130–139 u 80–89 · Etapa 2: 140 o más, o 90 o más
4¦Presión media ≈ número menor + (número mayor − número menor) ÷ 3
@eyepower
1,2¦Potencia en dioptrías = 1 ÷ distancia focal en metros
@ecg
1,2¦Frecuencia cardíaca (lpm) = 60 ÷ segundos entre picos
3¦Frecuencia normal en reposo: 60–100 lpm
4¦Latidos en 6 s × 10 = latidos por minuto
@pacemaker
1¦Tiempo de espera = 60 ÷ lpm
2¦10 µA = 0.00001 A; horas = Ah ÷ A; 1 año = 8,760 horas
4¦Torque = fuerza × distancia
@mri
2,3¦El hidrógeno resuena a 42.58 MHz por cada tesla de campo.
@orbit
1¦Velocidad = 2π × radio ÷ periodo; 93 min = 5,580 s
2¦g a esa altura = 9.8 × (R ÷ r)², con r = 6,371 + 400 km
@rocketeq
2,4¦Δv = vₑ × ln(m₀ ÷ m_f); con dos etapas, suma el Δv de cada etapa
3¦Razón de masas = e^(Δv ÷ vₑ)
@landing
3¦Altura de encendido = v² ÷ (2 × a)
4¦Tiempo de encendido = v ÷ a, con v = 250 m/s y a = 25 m/s²
@lifesupport
1¦Cada persona usa unos 0.8 kg de oxígeno al día.
2¦Cada persona exhala alrededor de 1 kg de CO₂ al día.
3¦Oxígeno total necesario: 96 kg
4¦2H₂O → 2H₂ + O₂: 36 g de agua dan 32 g de oxígeno.
@ssd
2¦2³⁰ = 1,073,741,824
@drone
3¦g = 10 m/s²; el dron tiene 4 motores
4¦Empuje = m × (g + a), con g = 10 m/s²
@lidar
1,2¦La luz viaja a 3 × 10⁸ m/s. El pulso va y vuelve, así que divide entre 2. 1 ns = 10⁻⁹ s; 1 µs = 10⁻⁶ s
3¦La distancia de frenado es proporcional a velocidad²
@sandchip
1¦Área = π × r², con r = 150 mm
4¦Cada oblea da 566 chips buenos.
@euv
3¦1 segundo = 1,000,000 µs
@powerchain
2¦La red suministra 10.74 kW; el bastidor usa 10 kW.
@coolrace
1¦1 kW = 1 kJ cada segundo; 1 hora = 3,600 s; 1 MJ = 1,000 kJ
3¦Q = m × c × ΔT; para el agua c = 4.2 kJ por kg por °C
@parallel
3¦1 año = 525,600 minutos
4¦1/R = 1/R₁ + 1/R₂
@circles
2¦Longitud de arco = radio × ángulo en radianes; 72° = 0.4π rad
5¦Área de la superficie de una esfera = 4πr²
@packer
4¦Hipotenusa c = 10 cm; en un triángulo rectángulo r = (a + b − c) ÷ 2
@congruence
5¦Altura = 10 × sin 60°; sin 60° = 0.866
6¦Diagonal = lado × √2
@fma
*¦a = F ÷ m; distancia = ½ × a × t² (el auto parte del reposo)
@hooke
*¦Balance de energía en el punto más bajo: m × g × caída = ½ × k × estiramiento²; estiramiento = caída − 15 m; g = 9.8 m/s²
@momentum
*¦El momento lineal se conserva: 80 kg × tu velocidad = masa de la caja × velocidad de lanzamiento
@gravity
*¦Atracción = G × M × m ÷ distancia²; la Tierra tiene 81 veces la masa de la Luna.
@kepler
*¦Tercera ley de Kepler: T² ÷ r³ es igual para todas las órbitas alrededor de la Tierra.
@archimedes
*¦Densidad del agua de mar = 1,025 kg/m³; empuje = densidad × volumen × 9.8; peso = masa × 9.8
@bernoulli
*¦Sustentación = ½ × 1.2 × (k² − 1) × v² × 16, donde k es la curvatura del ala, la densidad del aire es 1.2 kg/m³ y el área del ala es 16 m²
@thermo
*¦Mejor eficiencia posible = 1 − Tc ÷ Th; trabajo = 1000 J × eficiencia
@equipartition
*¦R = 8.314 J por mol por K
@coulomb
*¦F = k × q₁ × q₂ ÷ r², con k = 8.99 × 10⁹ N·m²/C²; 1 μC = 10⁻⁶ C; 1 nC = 10⁻⁹ C
@faraday
*¦Para este imán y esta bobina: voltaje pico = 0.002 × N × ω voltios
@snell
*¦Ley de Snell: sin θ₁ = n × sin θ₂; agua n = 1.33, vidrio n = 1.50
@isotope
1,2¦El carbono tiene 6 protones.
3¦El oxígeno tiene 8 protones.
4¦El sodio tiene 11 protones.
5¦El cloro tiene 17 protones; sus isótopos estables son cloro-35 y cloro-37.
6¦El calcio tiene 20 protones.
@redox
*¦Serie de actividad, del más activo al menos activo: K > Na > Ca > Mg > Al > Zn > Fe > Pb > H > Cu > Ag > Au
`);
GIVEN('hi', `
=¦दिया है
@transform
*¦अगर खिंचाव का ज़िक्र न हो तो a = 1 रखो।
@identity
3¦sin θ = 0.6 और cos θ = 0.8; sin 2θ = 2 × sin θ × cos θ
4¦tan(B·t) का आवर्तकाल = π ÷ B; π ≈ 3.1416
@datadesk
2¦σ = √( (x − माध्य)² का योग ÷ n )
4¦त्रुटि सीमा = 1.96 × √( p × (1 − p) ÷ n ), जहाँ p = 0.60 और n = 400
@fitcheck
1¦ऊपरी बाड़ = Q3 + 1.5 × (Q3 − Q1)
3¦अवशेष = वास्तविक − अनुमानित
@twoway
1,2¦टीका लगे: 150 विद्यार्थी, 15 को फ़्लू हुआ। बिना टीके: 50 विद्यार्थी, 45 को फ़्लू हुआ।
@hypothesis
1¦P = C(5,2) × 0.1² × 0.9³, और C(5,2) = 10
3¦z = (नमूने का माध्य − μ) ÷ (σ ÷ √n)
@markov
2¦स्थिर अवस्था: 0.1 × A = 0.3 × B, और A + B = 100%
@diffeq
2¦समीकरण का हल: T = 20 + 70 × e^(−0.1t)
3¦dV/dt = 4πr² × dr/dt
4¦वृद्धि सबसे तेज़ तब होती है जब P अपने अधिकतम का आधा हो: P = 500
@moneymelt
2¦वास्तविक मूल्य = 100,000 ÷ 1.06¹⁰
4¦72 का नियम: दुगुना होने के साल ≈ 72 ÷ दर (% में)
@loans
1¦किस्त = P × r × (1 + r)ⁿ ÷ ((1 + r)ⁿ − 1), जहाँ P = 10,000 और 1.01¹² ≈ 1.1268
3¦मासिक दर = 24% ÷ 12 = 2%
@tapgo
1¦लून जाँच: जाँच अंक से शुरू करके बाईं ओर चलते हुए हर दूसरे अंक को दुगुना करो; नतीजा 9 से ऊपर हो तो उसके दोनों अंक जोड़ो; सभी अंकों का योग 0 पर ख़त्म होना चाहिए।
@bonds
3¦भाव = कूपन ÷ प्रतिफल
@orderbook
3¦P/E = शेयर का भाव ÷ प्रति शेयर कमाई
@battery
1¦Wh = Ah × V; 5,000 mAh = 5 Ah
2,3¦बैटरी में 18.5 Wh जमा है; घंटे = Wh ÷ W
@camera
1¦अंदर आने वाला प्रकाश 1 ÷ (f-संख्या)² के अनुपात में होता है
2¦f/5.6 पर सिर्फ़ 1/4 प्रकाश अंदर आता है।
3¦एक स्टॉप = एक बार दुगुना।
@wifi
1,2¦सिग्नल की शक्ति 1 ÷ दूरी² के अनुपात में होती है
@gps
1,2¦रेडियो संकेत 300,000 km/s = 3 × 10⁸ m/s से चलते हैं; 1 माइक्रोसेकंड = 10⁻⁶ s
@sprint
2¦राउंड 1 का त्वरण लो: a = 5 m/s²; F = m × a
@kick
1,2¦परास R = v² × sin 2θ ÷ g, जहाँ g = 10 m/s²
3¦ऊँचाई H = v² × sin²θ ÷ (2g), जहाँ g = 10 m/s² और sin²45° = 0.5
@gymnast
1,2¦कोणीय संवेग वही रहता है: I₁ × ω₁ = I₂ × ω₂
3¦बल-आघूर्ण = भार × दूरी; भार = 50 × 10 N (g = 10)
@altitude
2¦ऑक्सीजन का दाब = 0.21 × हवा का दाब; 2,500 m पर हवा का दाब = 101 kPa का 74%
@solarangle
1¦ऊर्जा (kWh) = शक्ति (kW) × घंटे; 400 W = 0.4 kW
3¦सीधा सामने: रोज़ 2 kWh। ग़लत झुकाव: रोज़ 1.4 kWh। 1 साल = 365 दिन।
4¦शक्ति का अंश = cos θ; cos 30° = 0.866
@solarfarm
3¦धूप वाले दिन 50 MWh मिलती है।
@windcube
*¦पवन शक्ति चाल³ के अनुपात में होती है। संदर्भ: 6 m/s पर 100 kW।
@carbon
4¦बिजली: प्रति kWh 0.7 kg CO₂। महीने का कुल: 450 kg।
@cleanwater
1,2¦pH का हर क़दम 10 गुना है।
@gridbalance
2¦भरने वाली कमी: 8 GW
3¦बैटरियाँ 1 GW देती हैं।
@monsoon
1,2¦विशिष्ट ऊष्मा: पानी 4.2, सूखी मिट्टी 0.8 kJ प्रति kg प्रति °C; ΔT = Q ÷ (m × c)
@forecast
3¦अपेक्षित नुक़सान = बारिश की संभावना × नुक़सान
@cyclone
2¦1 m/s = 3.6 km/h
@satellite
1¦प्रकाश 300,000 km/s से चलता है।
@harvest
3¦उपज 3.5 से बढ़कर 4.2 t/ha हुई।
@irrigation
1¦1 m² पर 1 mm पानी = 1 लीटर; 1 हेक्टेयर = 10,000 m²
2,3¦फ़सल को 50,000 L चाहिए; पंप करने वाले लीटर = ज़रूरत ÷ दक्षता
@npk
1¦बोरी के तीन अंक N, P₂O₅ और K₂O के प्रतिशत हैं।
2¦50 kg की एक बोरी में 5 kg नाइट्रोजन है।
3¦10-26-26 में 26% P₂O₅ है: हर 50 kg बोरी में 13 kg।
@soil
2¦मिट्टी की जाँच के अनुसार 480 kg चाहिए।
@fresh
1,2¦मोटा नियम: हर 10 °C बढ़ने पर खाना दुगुनी तेज़ी से ख़राब होता है।
@greenhouse
3¦हीटर की शक्ति: 8 kW
@route
3¦रास्ता A में 12 मिनट लगते हैं; रास्ता B में 19.2 मिनट।
@traffic
1¦प्रवाह = घनत्व × चाल
3¦कतार हर घंटे 200 कारें बढ़ती है।
@crane
2¦भार की ओर: 40 t × 30 m। प्रतिभार × 10 m इसके बराबर होना चाहिए।
@flightpath
2,3¦ज़मीन के सापेक्ष चाल = वायु चाल + पीछे की हवा, या वायु चाल − सामने की हवा
@audio
1¦आवर्तकाल T = 1 ÷ f
2¦हवा में ध्वनि की चाल = 343 m/s; तरंगदैर्घ्य = चाल ÷ आवृत्ति
3¦नाइक्विस्ट नियम: नमूना दर सबसे ऊँची आवृत्ति के 2 गुने से ज़्यादा होनी चाहिए।
4¦झूठा सुर (एलियास) = नमूना दर − सुर की आवृत्ति
@monitor
2¦स्क्रीन में 2,073,600 पिक्सेल हैं।
@surround
1,3¦ध्वनि की चाल = 343 m/s; देरी = दूरी ÷ चाल
4¦तीव्रता 1 ÷ दूरी² के अनुपात में होती है
@laser
1,3¦प्रकाश 3 × 10⁸ m/s = 300,000 km/s से चलता है। स्पंद जाकर लौटता है, इसलिए 2 से भाग दो।
@voicesync
1¦प्रति ताल सेकंड = 60 ÷ BPM
4¦एक अर्धस्वर ऊपर = आवृत्ति × 1.0595
@hydraulic
3¦दोनों ओर उतना ही द्रव खिसकता है: छोटे पिस्टन की चाल = बड़े पिस्टन की चाल × क्षेत्रफल का अनुपात
@mixmaster
1,3¦अनुपात है सीमेंट : रेत : गिट्टी।
4¦पानी = अनुपात × सीमेंट का द्रव्यमान
@highrise
2,3,4¦कुल भार: 400 MN = 400,000 kN; 1 kPa = 1 kN प्रति m²
@tunnel
1,5¦दाब = घनत्व × g × गहराई; 1 kPa = 1,000 Pa
@bp
1¦1 mmHg = 133.3 Pa
2,3¦सामान्य: 120 से कम और 80 से कम · बढ़ा हुआ: 120–129 और 80 से कम · चरण 1: 130–139 या 80–89 · चरण 2: 140 या ज़्यादा, या 90 या ज़्यादा
4¦औसत दाब ≈ नीचे का अंक + (ऊपर का अंक − नीचे का अंक) ÷ 3
@eyepower
1,2¦डायॉप्टर में क्षमता = 1 ÷ मीटर में फ़ोकस दूरी
@ecg
1,2¦हृदय गति (bpm) = 60 ÷ शिखरों के बीच के सेकंड
3¦आराम में सामान्य हृदय गति: 60–100 bpm
4¦6 s की धड़कनें × 10 = प्रति मिनट धड़कनें
@pacemaker
1¦प्रतीक्षा समय = 60 ÷ bpm
2¦10 µA = 0.00001 A; घंटे = Ah ÷ A; 1 साल = 8,760 घंटे
4¦बल-आघूर्ण = बल × दूरी
@mri
2,3¦हाइड्रोजन क्षेत्र के हर टेस्ला पर 42.58 MHz पर अनुनाद करता है।
@orbit
1¦चाल = 2π × त्रिज्या ÷ आवर्तकाल; 93 मिनट = 5,580 s
2¦ऊँचाई पर g = 9.8 × (R ÷ r)², जहाँ r = 6,371 + 400 km
@rocketeq
2,4¦Δv = vₑ × ln(m₀ ÷ m_f); दो चरण हों तो हर चरण का Δv जोड़ो
3¦द्रव्यमान अनुपात = e^(Δv ÷ vₑ)
@landing
3¦बर्न की ऊँचाई = v² ÷ (2 × a)
4¦बर्न का समय = v ÷ a, जहाँ v = 250 m/s और a = 25 m/s²
@lifesupport
1¦हर व्यक्ति रोज़ लगभग 0.8 kg ऑक्सीजन लेता है।
2¦हर व्यक्ति रोज़ लगभग 1 kg CO₂ छोड़ता है।
3¦कुल ज़रूरी ऑक्सीजन: 96 kg
4¦2H₂O → 2H₂ + O₂: 36 g पानी से 32 g ऑक्सीजन मिलती है।
@ssd
2¦2³⁰ = 1,073,741,824
@drone
3¦g = 10 m/s²; ड्रोन में 4 मोटर हैं
4¦प्रणोद = m × (g + a), जहाँ g = 10 m/s²
@lidar
1,2¦प्रकाश 3 × 10⁸ m/s से चलता है। स्पंद जाकर लौटता है, इसलिए 2 से भाग दो। 1 ns = 10⁻⁹ s; 1 µs = 10⁻⁶ s
3¦ब्रेक की दूरी चाल² के अनुपात में होती है
@sandchip
1¦क्षेत्रफल = π × r², जहाँ r = 150 mm
4¦हर वेफ़र से 566 अच्छी चिप मिलती हैं।
@euv
3¦1 सेकंड = 1,000,000 µs
@powerchain
2¦ग्रिड 10.74 kW देता है; रैक 10 kW इस्तेमाल करता है।
@coolrace
1¦1 kW = हर सेकंड 1 kJ; 1 घंटा = 3,600 s; 1 MJ = 1,000 kJ
3¦Q = m × c × ΔT; पानी के लिए c = 4.2 kJ प्रति kg प्रति °C
@parallel
3¦1 साल = 525,600 मिनट
4¦1/R = 1/R₁ + 1/R₂
@circles
2¦चाप की लंबाई = त्रिज्या × रेडियन में कोण; 72° = 0.4π rad
5¦गोले का पृष्ठ क्षेत्रफल = 4πr²
@packer
4¦कर्ण c = 10 cm; समकोण त्रिभुज के लिए r = (a + b − c) ÷ 2
@congruence
5¦ऊँचाई = 10 × sin 60°; sin 60° = 0.866
6¦विकर्ण = भुजा × √2
@fma
*¦a = F ÷ m; दूरी = ½ × a × t² (कार विराम से चलती है)
@hooke
*¦सबसे निचले बिंदु पर ऊर्जा संतुलन: m × g × गिरावट = ½ × k × खिंचाव²; खिंचाव = गिरावट − 15 m; g = 9.8 m/s²
@momentum
*¦संवेग संरक्षित रहता है: 80 kg × तुम्हारी चाल = औज़ार-पेटी का द्रव्यमान × फेंकने की चाल
@gravity
*¦खिंचाव = G × M × m ÷ दूरी²; पृथ्वी का द्रव्यमान चंद्रमा का 81 गुना है।
@kepler
*¦केप्लर का तीसरा नियम: पृथ्वी के चारों ओर हर कक्षा के लिए T² ÷ r³ एक ही होता है।
@archimedes
*¦समुद्री पानी का घनत्व = 1,025 kg/m³; उत्प्लावन बल = घनत्व × आयतन × 9.8; भार = द्रव्यमान × 9.8
@bernoulli
*¦उत्थापक बल = ½ × 1.2 × (k² − 1) × v² × 16, जहाँ k पंख की वक्रता है, हवा का घनत्व 1.2 kg/m³ और पंख का क्षेत्रफल 16 m² है
@thermo
*¦सबसे अच्छी संभव दक्षता = 1 − Tc ÷ Th; कार्य = 1000 J × दक्षता
@equipartition
*¦R = 8.314 J प्रति मोल प्रति K
@coulomb
*¦F = k × q₁ × q₂ ÷ r², जहाँ k = 8.99 × 10⁹ N·m²/C²; 1 μC = 10⁻⁶ C; 1 nC = 10⁻⁹ C
@faraday
*¦इस चुंबक और कुंडली के लिए: शिखर वोल्टेज = 0.002 × N × ω वोल्ट
@snell
*¦स्नेल का नियम: sin θ₁ = n × sin θ₂; पानी n = 1.33, काँच n = 1.50
@isotope
1,2¦कार्बन में 6 प्रोटॉन होते हैं।
3¦ऑक्सीजन में 8 प्रोटॉन होते हैं।
4¦सोडियम में 11 प्रोटॉन होते हैं।
5¦क्लोरीन में 17 प्रोटॉन होते हैं; इसके स्थिर समस्थानिक क्लोरीन-35 और क्लोरीन-37 हैं।
6¦कैल्शियम में 20 प्रोटॉन होते हैं।
@redox
*¦सक्रियता श्रेणी, सबसे सक्रिय पहले: K > Na > Ca > Mg > Al > Zn > Fe > Pb > H > Cu > Ag > Au
`);
GIVEN('te', `
=¦ఇచ్చినవి
@transform
*¦సాగదీత గురించి చెప్పకపోతే a = 1 గానే ఉంచండి.
@identity
3¦sin θ = 0.6, cos θ = 0.8; sin 2θ = 2 × sin θ × cos θ
4¦tan(B·t) ఆవర్తన కాలం = π ÷ B; π ≈ 3.1416
@datadesk
2¦σ = √( (x − సగటు)² ల మొత్తం ÷ n )
4¦దోష పరిమితి = 1.96 × √( p × (1 − p) ÷ n ), ఇక్కడ p = 0.60, n = 400
@fitcheck
1¦పై కంచె = Q3 + 1.5 × (Q3 − Q1)
3¦అవశేషం = వాస్తవ విలువ − అంచనా విలువ
@twoway
1,2¦టీకా వేసుకున్నవారు: 150 మంది విద్యార్థులు, 15 మందికి ఫ్లూ వచ్చింది. టీకా వేసుకోనివారు: 50 మంది విద్యార్థులు, 45 మందికి ఫ్లూ వచ్చింది.
@hypothesis
1¦P = C(5,2) × 0.1² × 0.9³, C(5,2) = 10
3¦z = (నమూనా సగటు − μ) ÷ (σ ÷ √n)
@markov
2¦స్థిర స్థితి: 0.1 × A = 0.3 × B, A + B = 100%
@diffeq
2¦సమీకరణ సాధన: T = 20 + 70 × e^(−0.1t)
3¦dV/dt = 4πr² × dr/dt
4¦P దాని గరిష్ఠంలో సగం ఉన్నప్పుడు పెరుగుదల అత్యంత వేగం: P = 500
@moneymelt
2¦నిజ విలువ = 100,000 ÷ 1.06¹⁰
4¦72 నియమం: రెట్టింపు కావడానికి సంవత్సరాలు ≈ 72 ÷ రేటు (%)
@loans
1¦వాయిదా = P × r × (1 + r)ⁿ ÷ ((1 + r)ⁿ − 1), ఇక్కడ P = 10,000, 1.01¹² ≈ 1.1268
3¦నెలవారీ రేటు = 24% ÷ 12 = 2%
@tapgo
1¦లూన్ పరీక్ష: తనిఖీ అంకె నుంచి ఎడమవైపు వెళ్తూ ప్రతి రెండో అంకెను రెట్టింపు చేయండి; ఫలితం 9 కంటే ఎక్కువైతే దాని రెండు అంకెలను కలపండి; అన్ని అంకెల మొత్తం 0 తో ముగియాలి.
@bonds
3¦ధర = కూపన్ ÷ రాబడి
@orderbook
3¦P/E = షేరు ధర ÷ ఒక్కో షేరు ఆదాయం
@battery
1¦Wh = Ah × V; 5,000 mAh = 5 Ah
2,3¦బ్యాటరీలో 18.5 Wh నిల్వ ఉంది; గంటలు = Wh ÷ W
@camera
1¦లోపలికి వచ్చే కాంతి 1 ÷ (f-సంఖ్య)² కు అనులోమానుపాతంలో ఉంటుంది
2¦f/5.6 వద్ద 1/4 వంతు కాంతి మాత్రమే లోపలికి వస్తుంది.
3¦ఒక స్టాప్ = ఒకసారి రెట్టింపు.
@wifi
1,2¦సిగ్నల్ బలం 1 ÷ దూరం² కు అనులోమానుపాతంలో ఉంటుంది
@gps
1,2¦రేడియో సంకేతాలు 300,000 km/s = 3 × 10⁸ m/s వేగంతో ప్రయాణిస్తాయి; 1 మైక్రోసెకను = 10⁻⁶ s
@sprint
2¦రౌండ్ 1 లోని త్వరణం వాడండి: a = 5 m/s²; F = m × a
@kick
1,2¦వ్యాప్తి R = v² × sin 2θ ÷ g, ఇక్కడ g = 10 m/s²
3¦ఎత్తు H = v² × sin²θ ÷ (2g), ఇక్కడ g = 10 m/s², sin²45° = 0.5
@gymnast
1,2¦కోణీయ ద్రవ్యవేగం మారదు: I₁ × ω₁ = I₂ × ω₂
3¦టార్క్ = బరువు × దూరం; బరువు = 50 × 10 N (g = 10)
@altitude
2¦ఆక్సిజన్ పీడనం = 0.21 × గాలి పీడనం; 2,500 m వద్ద గాలి పీడనం = 101 kPa లో 74%
@solarangle
1¦శక్తి (kWh) = సామర్థ్యం (kW) × గంటలు; 400 W = 0.4 kW
3¦నేరుగా ఎదురుగా: రోజుకు 2 kWh. తప్పు వాలు: రోజుకు 1.4 kWh. 1 సంవత్సరం = 365 రోజులు.
4¦సామర్థ్యంలో భాగం = cos θ; cos 30° = 0.866
@solarfarm
3¦ఎండ రోజున 50 MWh వస్తుంది.
@windcube
*¦గాలి శక్తి వేగం³ కు అనులోమానుపాతంలో ఉంటుంది. సూచన: 6 m/s వద్ద 100 kW.
@carbon
4¦విద్యుత్: ఒక kWh కు 0.7 kg CO₂. నెల మొత్తం: 450 kg.
@cleanwater
1,2¦ప్రతి pH మెట్టు 10 రెట్లు.
@gridbalance
2¦పూడ్చాల్సిన లోటు: 8 GW
3¦బ్యాటరీలు 1 GW అందిస్తాయి.
@monsoon
1,2¦విశిష్టోష్ణం: నీరు 4.2, పొడి మట్టి 0.8 kJ (ఒక kg కు, ఒక °C కు); ΔT = Q ÷ (m × c)
@forecast
3¦ఆశించే నష్టం = వర్షం అవకాశం × నష్టం
@cyclone
2¦1 m/s = 3.6 km/h
@satellite
1¦కాంతి 300,000 km/s వేగంతో ప్రయాణిస్తుంది.
@harvest
3¦దిగుబడి 3.5 నుంచి 4.2 t/ha కు పెరిగింది.
@irrigation
1¦1 m² మీద 1 mm నీరు = 1 లీటరు; 1 హెక్టారు = 10,000 m²
2,3¦పంటకు 50,000 L కావాలి; పంపు చేయాల్సిన లీటర్లు = అవసరం ÷ సామర్థ్యం
@npk
1¦సంచి మీది మూడు సంఖ్యలు N, P₂O₅, K₂O ల శాతాలు.
2¦50 kg సంచిలో 5 kg నత్రజని ఉంటుంది.
3¦10-26-26 లో 26% P₂O₅: ప్రతి 50 kg సంచిలో 13 kg.
@soil
2¦మట్టి పరీక్ష ప్రకారం 480 kg కావాలి.
@fresh
1,2¦సాధారణ నియమం: ప్రతి 10 °C పెరుగుదలకు ఆహారం రెట్టింపు వేగంతో పాడవుతుంది.
@greenhouse
3¦హీటర్ సామర్థ్యం: 8 kW
@route
3¦మార్గం A కి 12 నిమిషాలు; మార్గం B కి 19.2 నిమిషాలు.
@traffic
1¦ప్రవాహం = సాంద్రత × వేగం
3¦క్యూ ప్రతి గంటకు 200 కార్లు పెరుగుతుంది.
@crane
2¦బరువు వైపు: 40 t × 30 m. ప్రతిభారం × 10 m దీనికి సమానం కావాలి.
@flightpath
2,3¦నేల వేగం = గాలి వేగం + వెనుక గాలి, లేదా గాలి వేగం − ఎదురు గాలి
@audio
1¦ఆవర్తన కాలం T = 1 ÷ f
2¦గాలిలో ధ్వని వేగం = 343 m/s; తరంగదైర్ఘ్యం = వేగం ÷ పౌనఃపున్యం
3¦నైక్విస్ట్ నియమం: నమూనా రేటు అత్యధిక పౌనఃపున్యానికి 2 రెట్ల కంటే ఎక్కువ ఉండాలి.
4¦తప్పుడు స్వరం (అలియాస్) = నమూనా రేటు − స్వర పౌనఃపున్యం
@monitor
2¦తెరపై 2,073,600 పిక్సెళ్లు ఉన్నాయి.
@surround
1,3¦ధ్వని వేగం = 343 m/s; ఆలస్యం = దూరం ÷ వేగం
4¦తీవ్రత 1 ÷ దూరం² కు అనులోమానుపాతంలో ఉంటుంది
@laser
1,3¦కాంతి 3 × 10⁸ m/s = 300,000 km/s వేగంతో ప్రయాణిస్తుంది. స్పందం వెళ్లి తిరిగి వస్తుంది, కాబట్టి 2 తో భాగించండి.
@voicesync
1¦ఒక బీట్‌కు సెకన్లు = 60 ÷ BPM
4¦ఒక అర్ధస్వరం పైకి = పౌనఃపున్యం × 1.0595
@hydraulic
3¦రెండు వైపులా కదిలే ద్రవ ఘనపరిమాణం సమానం: చిన్న పిస్టన్ ప్రయాణం = పెద్ద పిస్టన్ ప్రయాణం × వైశాల్యాల నిష్పత్తి
@mixmaster
1,3¦నిష్పత్తి సిమెంట్ : ఇసుక : కంకర.
4¦నీరు = నిష్పత్తి × సిమెంట్ ద్రవ్యరాశి
@highrise
2,3,4¦మొత్తం బరువు: 400 MN = 400,000 kN; 1 kPa = ఒక m² కు 1 kN
@tunnel
1,5¦పీడనం = సాంద్రత × g × లోతు; 1 kPa = 1,000 Pa
@bp
1¦1 mmHg = 133.3 Pa
2,3¦సాధారణం: 120 కంటే తక్కువ, 80 కంటే తక్కువ · పెరిగినది: 120–129, 80 కంటే తక్కువ · దశ 1: 130–139 లేదా 80–89 · దశ 2: 140 లేదా ఎక్కువ, లేదా 90 లేదా ఎక్కువ
4¦సగటు పీడనం ≈ కింది సంఖ్య + (పై సంఖ్య − కింది సంఖ్య) ÷ 3
@eyepower
1,2¦డయాప్టర్లలో సామర్థ్యం = 1 ÷ మీటర్లలో నాభ్యంతరం
@ecg
1,2¦గుండె వేగం (bpm) = 60 ÷ శిఖరాల మధ్య సెకన్లు
3¦విశ్రాంతిలో సాధారణ గుండె వేగం: 60–100 bpm
4¦6 s లో స్పందనలు × 10 = నిమిషానికి స్పందనలు
@pacemaker
1¦వేచి ఉండే సమయం = 60 ÷ bpm
2¦10 µA = 0.00001 A; గంటలు = Ah ÷ A; 1 సంవత్సరం = 8,760 గంటలు
4¦టార్క్ = బలం × దూరం
@mri
2,3¦క్షేత్రంలో ప్రతి టెస్లాకు హైడ్రోజన్ 42.58 MHz వద్ద అనునాదం చెందుతుంది.
@orbit
1¦వేగం = 2π × వ్యాసార్థం ÷ ఆవర్తన కాలం; 93 నిమిషాలు = 5,580 s
2¦ఎత్తులో g = 9.8 × (R ÷ r)², ఇక్కడ r = 6,371 + 400 km
@rocketeq
2,4¦Δv = vₑ × ln(m₀ ÷ m_f); రెండు దశలుంటే ప్రతి దశ Δv ను కలపండి
3¦ద్రవ్యరాశి నిష్పత్తి = e^(Δv ÷ vₑ)
@landing
3¦బర్న్ ఎత్తు = v² ÷ (2 × a)
4¦బర్న్ సమయం = v ÷ a, ఇక్కడ v = 250 m/s, a = 25 m/s²
@lifesupport
1¦ప్రతి వ్యక్తి రోజుకు సుమారు 0.8 kg ఆక్సిజన్ వాడతారు.
2¦ప్రతి వ్యక్తి రోజుకు సుమారు 1 kg CO₂ వదులుతారు.
3¦మొత్తం కావాల్సిన ఆక్సిజన్: 96 kg
4¦2H₂O → 2H₂ + O₂: 36 g నీటి నుంచి 32 g ఆక్సిజన్ వస్తుంది.
@ssd
2¦2³⁰ = 1,073,741,824
@drone
3¦g = 10 m/s²; డ్రోన్‌కు 4 మోటార్లు ఉన్నాయి
4¦థ్రస్ట్ = m × (g + a), ఇక్కడ g = 10 m/s²
@lidar
1,2¦కాంతి 3 × 10⁸ m/s వేగంతో ప్రయాణిస్తుంది. స్పందం వెళ్లి తిరిగి వస్తుంది, కాబట్టి 2 తో భాగించండి. 1 ns = 10⁻⁹ s; 1 µs = 10⁻⁶ s
3¦బ్రేకింగ్ దూరం వేగం² కు అనులోమానుపాతంలో ఉంటుంది
@sandchip
1¦వైశాల్యం = π × r², ఇక్కడ r = 150 mm
4¦ప్రతి వేఫర్ నుంచి 566 మంచి చిప్‌లు వస్తాయి.
@euv
3¦1 సెకను = 1,000,000 µs
@powerchain
2¦గ్రిడ్ 10.74 kW ఇస్తుంది; ర్యాక్ 10 kW వాడుతుంది.
@coolrace
1¦1 kW = ప్రతి సెకనుకు 1 kJ; 1 గంట = 3,600 s; 1 MJ = 1,000 kJ
3¦Q = m × c × ΔT; నీటికి c = 4.2 kJ (ఒక kg కు, ఒక °C కు)
@parallel
3¦1 సంవత్సరం = 525,600 నిమిషాలు
4¦1/R = 1/R₁ + 1/R₂
@circles
2¦చాపం పొడవు = వ్యాసార్థం × రేడియన్లలో కోణం; 72° = 0.4π rad
5¦గోళం ఉపరితల వైశాల్యం = 4πr²
@packer
4¦కర్ణం c = 10 cm; లంబకోణ త్రిభుజానికి r = (a + b − c) ÷ 2
@congruence
5¦ఎత్తు = 10 × sin 60°; sin 60° = 0.866
6¦కర్ణం = భుజం × √2
@fma
*¦a = F ÷ m; దూరం = ½ × a × t² (కారు నిశ్చల స్థితి నుంచి బయలుదేరుతుంది)
@hooke
*¦అత్యల్ప బిందువు వద్ద శక్తి సమతుల్యత: m × g × పతనం = ½ × k × సాగుదల²; సాగుదల = పతనం − 15 m; g = 9.8 m/s²
@momentum
*¦ద్రవ్యవేగం నిత్యం: 80 kg × మీ వేగం = పనిముట్ల పెట్టె ద్రవ్యరాశి × విసిరే వేగం
@gravity
*¦ఆకర్షణ = G × M × m ÷ దూరం²; భూమి ద్రవ్యరాశి చంద్రుడి ద్రవ్యరాశికి 81 రెట్లు.
@kepler
*¦కెప్లర్ మూడో నియమం: భూమి చుట్టూ ఉన్న ప్రతి కక్ష్యకు T² ÷ r³ ఒకటే.
@archimedes
*¦సముద్ర నీటి సాంద్రత = 1,025 kg/m³; ఉత్ప్లవన బలం = సాంద్రత × ఘనపరిమాణం × 9.8; బరువు = ద్రవ్యరాశి × 9.8
@bernoulli
*¦లిఫ్ట్ = ½ × 1.2 × (k² − 1) × v² × 16, ఇక్కడ k రెక్క వంపు, గాలి సాంద్రత 1.2 kg/m³, రెక్క వైశాల్యం 16 m²
@thermo
*¦సాధ్యమైన అత్యుత్తమ దక్షత = 1 − Tc ÷ Th; పని = 1000 J × దక్షత
@equipartition
*¦R = 8.314 J (ఒక మోల్‌కు, ఒక K కు)
@coulomb
*¦F = k × q₁ × q₂ ÷ r², ఇక్కడ k = 8.99 × 10⁹ N·m²/C²; 1 μC = 10⁻⁶ C; 1 nC = 10⁻⁹ C
@faraday
*¦ఈ అయస్కాంతం, తీగచుట్టకు: గరిష్ఠ వోల్టేజి = 0.002 × N × ω వోల్టులు
@snell
*¦స్నెల్ నియమం: sin θ₁ = n × sin θ₂; నీరు n = 1.33, గాజు n = 1.50
@isotope
1,2¦కార్బన్‌లో 6 ప్రోటాన్లు ఉంటాయి.
3¦ఆక్సిజన్‌లో 8 ప్రోటాన్లు ఉంటాయి.
4¦సోడియంలో 11 ప్రోటాన్లు ఉంటాయి.
5¦క్లోరిన్‌లో 17 ప్రోటాన్లు ఉంటాయి; దాని స్థిర ఐసోటోపులు క్లోరిన్-35, క్లోరిన్-37.
6¦కాల్షియంలో 20 ప్రోటాన్లు ఉంటాయి.
@redox
*¦చర్యాశీలత శ్రేణి, అత్యంత చురుకైనది ముందు: K > Na > Ca > Mg > Al > Zn > Fe > Pb > H > Cu > Ag > Au
`);
GIVEN('ta', `
=¦கொடுக்கப்பட்டவை
@transform
*¦நீட்சி பற்றிச் சொல்லவில்லை என்றால் a = 1 என்றே வைக்கவும்.
@identity
3¦sin θ = 0.6, cos θ = 0.8; sin 2θ = 2 × sin θ × cos θ
4¦tan(B·t) இன் அலைவுக்காலம் = π ÷ B; π ≈ 3.1416
@datadesk
2¦σ = √( (x − சராசரி)² களின் கூட்டுத்தொகை ÷ n )
4¦பிழை வரம்பு = 1.96 × √( p × (1 − p) ÷ n ), இங்கு p = 0.60, n = 400
@fitcheck
1¦மேல் வேலி = Q3 + 1.5 × (Q3 − Q1)
3¦எச்சம் = உண்மை மதிப்பு − கணித்த மதிப்பு
@twoway
1,2¦தடுப்பூசி போட்டவர்கள்: 150 மாணவர்கள், 15 பேருக்குக் காய்ச்சல் வந்தது. போடாதவர்கள்: 50 மாணவர்கள், 45 பேருக்குக் காய்ச்சல் வந்தது.
@hypothesis
1¦P = C(5,2) × 0.1² × 0.9³, C(5,2) = 10
3¦z = (மாதிரிச் சராசரி − μ) ÷ (σ ÷ √n)
@markov
2¦நிலையான நிலை: 0.1 × A = 0.3 × B, A + B = 100%
@diffeq
2¦சமன்பாட்டின் தீர்வு: T = 20 + 70 × e^(−0.1t)
3¦dV/dt = 4πr² × dr/dt
4¦P அதன் அதிகபட்சத்தில் பாதியாக இருக்கும்போது வளர்ச்சி மிக வேகம்: P = 500
@moneymelt
2¦உண்மை மதிப்பு = 100,000 ÷ 1.06¹⁰
4¦72 விதி: இரட்டிப்பாக ஆகும் ஆண்டுகள் ≈ 72 ÷ விகிதம் (%)
@loans
1¦தவணை = P × r × (1 + r)ⁿ ÷ ((1 + r)ⁿ − 1), இங்கு P = 10,000, 1.01¹² ≈ 1.1268
3¦மாத விகிதம் = 24% ÷ 12 = 2%
@tapgo
1¦லூன் சோதனை: சரிபார்ப்பு இலக்கத்திலிருந்து இடப்பக்கம் சென்று ஒவ்வொரு இரண்டாவது இலக்கத்தையும் இரட்டிப்பாக்கவும்; விடை 9 ஐ விட அதிகமானால் அதன் இரு இலக்கங்களையும் கூட்டவும்; எல்லா இலக்கங்களின் கூட்டுத்தொகை 0 இல் முடிய வேண்டும்.
@bonds
3¦விலை = கூப்பன் ÷ ஈட்டம்
@orderbook
3¦P/E = பங்கு விலை ÷ ஒரு பங்கின் வருமானம்
@battery
1¦Wh = Ah × V; 5,000 mAh = 5 Ah
2,3¦பேட்டரியில் 18.5 Wh சேமிக்கப்பட்டுள்ளது; மணிநேரம் = Wh ÷ W
@camera
1¦உள்ளே வரும் ஒளி 1 ÷ (f-எண்)² க்கு நேர்விகிதத்தில் இருக்கும்
2¦f/5.6 இல் 1/4 பங்கு ஒளி மட்டுமே உள்ளே வரும்.
3¦ஒரு ஸ்டாப் = ஒரு முறை இரட்டிப்பு.
@wifi
1,2¦சிக்னல் வலிமை 1 ÷ தூரம்² க்கு நேர்விகிதத்தில் இருக்கும்
@gps
1,2¦ரேடியோ சமிக்ஞைகள் 300,000 km/s = 3 × 10⁸ m/s வேகத்தில் செல்கின்றன; 1 மைக்ரோவிநாடி = 10⁻⁶ s
@sprint
2¦சுற்று 1 இன் முடுக்கத்தைப் பயன்படுத்தவும்: a = 5 m/s²; F = m × a
@kick
1,2¦வீச்சு R = v² × sin 2θ ÷ g, இங்கு g = 10 m/s²
3¦உயரம் H = v² × sin²θ ÷ (2g), இங்கு g = 10 m/s², sin²45° = 0.5
@gymnast
1,2¦கோண உந்தம் மாறாது: I₁ × ω₁ = I₂ × ω₂
3¦திருப்புவிசை = எடை × தூரம்; எடை = 50 × 10 N (g = 10)
@altitude
2¦ஆக்சிஜன் அழுத்தம் = 0.21 × காற்றழுத்தம்; 2,500 m இல் காற்றழுத்தம் = 101 kPa இல் 74%
@solarangle
1¦ஆற்றல் (kWh) = திறன் (kW) × மணிநேரம்; 400 W = 0.4 kW
3¦நேர் எதிரே: நாளுக்கு 2 kWh. தவறான சாய்வு: நாளுக்கு 1.4 kWh. 1 ஆண்டு = 365 நாட்கள்.
4¦திறனின் பங்கு = cos θ; cos 30° = 0.866
@solarfarm
3¦வெயில் நாளில் 50 MWh கிடைக்கும்.
@windcube
*¦காற்றுத் திறன் வேகம்³ க்கு நேர்விகிதத்தில் இருக்கும். குறிப்பு: 6 m/s இல் 100 kW.
@carbon
4¦மின்சாரம்: ஒரு kWh க்கு 0.7 kg CO₂. மாத மொத்தம்: 450 kg.
@cleanwater
1,2¦ஒவ்வொரு pH படியும் 10 மடங்கு.
@gridbalance
2¦நிரப்ப வேண்டிய பற்றாக்குறை: 8 GW
3¦பேட்டரிகள் 1 GW தருகின்றன.
@monsoon
1,2¦தன்வெப்ப ஏற்புத்திறன்: நீர் 4.2, உலர்ந்த மண் 0.8 kJ (ஒரு kg க்கு, ஒரு °C க்கு); ΔT = Q ÷ (m × c)
@forecast
3¦எதிர்பார்க்கும் இழப்பு = மழை வாய்ப்பு × இழப்பு
@cyclone
2¦1 m/s = 3.6 km/h
@satellite
1¦ஒளி 300,000 km/s வேகத்தில் செல்கிறது.
@harvest
3¦விளைச்சல் 3.5 இலிருந்து 4.2 t/ha ஆக உயர்ந்தது.
@irrigation
1¦1 m² மீது 1 mm நீர் = 1 லிட்டர்; 1 ஹெக்டேர் = 10,000 m²
2,3¦பயிருக்கு 50,000 L தேவை; பம்ப் செய்ய வேண்டிய லிட்டர் = தேவை ÷ செயல்திறன்
@npk
1¦பையில் உள்ள மூன்று எண்கள் N, P₂O₅, K₂O ஆகியவற்றின் சதவீதங்கள்.
2¦ஒரு 50 kg பையில் 5 kg நைட்ரஜன் உள்ளது.
3¦10-26-26 இல் 26% P₂O₅: ஒவ்வொரு 50 kg பையிலும் 13 kg.
@soil
2¦மண் பரிசோதனைப்படி 480 kg தேவை.
@fresh
1,2¦பொது விதி: ஒவ்வொரு 10 °C உயர்வுக்கும் உணவு இரு மடங்கு வேகத்தில் கெடும்.
@greenhouse
3¦ஹீட்டர் திறன்: 8 kW
@route
3¦பாதை A க்கு 12 நிமிடம்; பாதை B க்கு 19.2 நிமிடம்.
@traffic
1¦ஓட்டம் = அடர்த்தி × வேகம்
3¦வரிசை ஒவ்வொரு மணிநேரமும் 200 கார்கள் கூடுகிறது.
@crane
2¦சுமைப் பக்கம்: 40 t × 30 m. எதிர் எடை × 10 m இதற்குச் சமமாக வேண்டும்.
@flightpath
2,3¦தரை வேகம் = காற்று வேகம் + பின்காற்று, அல்லது காற்று வேகம் − எதிர்காற்று
@audio
1¦அலைவுக்காலம் T = 1 ÷ f
2¦காற்றில் ஒலியின் வேகம் = 343 m/s; அலைநீளம் = வேகம் ÷ அதிர்வெண்
3¦நைக்விஸ்ட் விதி: மாதிரி விகிதம் மிக உயர்ந்த அதிர்வெண்ணின் 2 மடங்கை விட அதிகமாக இருக்க வேண்டும்.
4¦தவறான சுருதி (அலியாஸ்) = மாதிரி விகிதம் − சுரத்தின் அதிர்வெண்
@monitor
2¦திரையில் 2,073,600 பிக்சல்கள் உள்ளன.
@surround
1,3¦ஒலியின் வேகம் = 343 m/s; தாமதம் = தூரம் ÷ வேகம்
4¦செறிவு 1 ÷ தூரம்² க்கு நேர்விகிதத்தில் இருக்கும்
@laser
1,3¦ஒளி 3 × 10⁸ m/s = 300,000 km/s வேகத்தில் செல்கிறது. துடிப்பு சென்று திரும்புகிறது, எனவே 2 ஆல் வகுக்கவும்.
@voicesync
1¦ஒரு தாளத்திற்கு விநாடிகள் = 60 ÷ BPM
4¦ஒரு அரைச்சுரம் மேலே = அதிர்வெண் × 1.0595
@hydraulic
3¦இரு பக்கமும் நகரும் திரவத்தின் கன அளவு சமம்: சிறிய பிஸ்டன் நகர்வு = பெரிய பிஸ்டன் நகர்வு × பரப்பு விகிதம்
@mixmaster
1,3¦விகிதம் சிமென்ட் : மணல் : ஜல்லி.
4¦நீர் = விகிதம் × சிமென்ட் நிறை
@highrise
2,3,4¦மொத்த எடை: 400 MN = 400,000 kN; 1 kPa = ஒரு m² க்கு 1 kN
@tunnel
1,5¦அழுத்தம் = அடர்த்தி × g × ஆழம்; 1 kPa = 1,000 Pa
@bp
1¦1 mmHg = 133.3 Pa
2,3¦இயல்பு: 120 க்குக் கீழ், 80 க்குக் கீழ் · உயர்ந்தது: 120–129, 80 க்குக் கீழ் · நிலை 1: 130–139 அல்லது 80–89 · நிலை 2: 140 அல்லது அதிகம், அல்லது 90 அல்லது அதிகம்
4¦சராசரி அழுத்தம் ≈ கீழ் எண் + (மேல் எண் − கீழ் எண்) ÷ 3
@eyepower
1,2¦டயாப்டரில் திறன் = 1 ÷ மீட்டரில் குவியத் தூரம்
@ecg
1,2¦இதயத் துடிப்பு (bpm) = 60 ÷ உச்சிகளுக்கு இடையிலான விநாடிகள்
3¦ஓய்வில் இயல்பான இதயத் துடிப்பு: 60–100 bpm
4¦6 s இல் துடிப்புகள் × 10 = நிமிடத்திற்குத் துடிப்புகள்
@pacemaker
1¦காத்திருக்கும் நேரம் = 60 ÷ bpm
2¦10 µA = 0.00001 A; மணிநேரம் = Ah ÷ A; 1 ஆண்டு = 8,760 மணிநேரம்
4¦திருப்புவிசை = விசை × தூரம்
@mri
2,3¦புலத்தின் ஒவ்வொரு டெஸ்லாவுக்கும் ஹைட்ரஜன் 42.58 MHz இல் ஒத்திசைகிறது.
@orbit
1¦வேகம் = 2π × ஆரம் ÷ அலைவுக்காலம்; 93 நிமிடம் = 5,580 s
2¦உயரத்தில் g = 9.8 × (R ÷ r)², இங்கு r = 6,371 + 400 km
@rocketeq
2,4¦Δv = vₑ × ln(m₀ ÷ m_f); இரண்டு நிலைகள் என்றால் ஒவ்வொரு நிலையின் Δv ஐயும் கூட்டவும்
3¦நிறை விகிதம் = e^(Δv ÷ vₑ)
@landing
3¦எரிப்பு உயரம் = v² ÷ (2 × a)
4¦எரிப்பு நேரம் = v ÷ a, இங்கு v = 250 m/s, a = 25 m/s²
@lifesupport
1¦ஒவ்வொருவரும் நாளுக்குச் சுமார் 0.8 kg ஆக்சிஜன் பயன்படுத்துகிறார்.
2¦ஒவ்வொருவரும் நாளுக்குச் சுமார் 1 kg CO₂ வெளியிடுகிறார்.
3¦மொத்தம் தேவையான ஆக்சிஜன்: 96 kg
4¦2H₂O → 2H₂ + O₂: 36 g நீரிலிருந்து 32 g ஆக்சிஜன் கிடைக்கும்.
@ssd
2¦2³⁰ = 1,073,741,824
@drone
3¦g = 10 m/s²; ட்ரோனுக்கு 4 மோட்டார்கள் உள்ளன
4¦உந்துவிசை = m × (g + a), இங்கு g = 10 m/s²
@lidar
1,2¦ஒளி 3 × 10⁸ m/s வேகத்தில் செல்கிறது. துடிப்பு சென்று திரும்புகிறது, எனவே 2 ஆல் வகுக்கவும். 1 ns = 10⁻⁹ s; 1 µs = 10⁻⁶ s
3¦பிரேக் தூரம் வேகம்² க்கு நேர்விகிதத்தில் இருக்கும்
@sandchip
1¦பரப்பு = π × r², இங்கு r = 150 mm
4¦ஒவ்வொரு வேஃபரிலிருந்தும் 566 நல்ல சிப்கள் கிடைக்கும்.
@euv
3¦1 விநாடி = 1,000,000 µs
@powerchain
2¦கிரிட் 10.74 kW தருகிறது; ரேக் 10 kW பயன்படுத்துகிறது.
@coolrace
1¦1 kW = ஒவ்வொரு விநாடியும் 1 kJ; 1 மணிநேரம் = 3,600 s; 1 MJ = 1,000 kJ
3¦Q = m × c × ΔT; நீருக்கு c = 4.2 kJ (ஒரு kg க்கு, ஒரு °C க்கு)
@parallel
3¦1 ஆண்டு = 525,600 நிமிடங்கள்
4¦1/R = 1/R₁ + 1/R₂
@circles
2¦வில்லின் நீளம் = ஆரம் × ரேடியனில் கோணம்; 72° = 0.4π rad
5¦கோளத்தின் மேற்பரப்பு = 4πr²
@packer
4¦கர்ணம் c = 10 cm; செங்கோண முக்கோணத்திற்கு r = (a + b − c) ÷ 2
@congruence
5¦உயரம் = 10 × sin 60°; sin 60° = 0.866
6¦மூலைவிட்டம் = பக்கம் × √2
@fma
*¦a = F ÷ m; தூரம் = ½ × a × t² (கார் ஓய்விலிருந்து புறப்படுகிறது)
@hooke
*¦மிகத் தாழ்ந்த புள்ளியில் ஆற்றல் சமநிலை: m × g × வீழ்ச்சி = ½ × k × நீட்சி²; நீட்சி = வீழ்ச்சி − 15 m; g = 9.8 m/s²
@momentum
*¦உந்தம் மாறாது: 80 kg × உங்கள் வேகம் = கருவிப்பெட்டியின் நிறை × எறியும் வேகம்
@gravity
*¦ஈர்ப்பு = G × M × m ÷ தூரம்²; பூமியின் நிறை நிலவின் நிறையைப் போல் 81 மடங்கு.
@kepler
*¦கெப்லரின் மூன்றாம் விதி: பூமியைச் சுற்றும் எல்லா சுற்றுப்பாதைகளுக்கும் T² ÷ r³ ஒன்றே.
@archimedes
*¦கடல் நீரின் அடர்த்தி = 1,025 kg/m³; மிதப்பு விசை = அடர்த்தி × கன அளவு × 9.8; எடை = நிறை × 9.8
@bernoulli
*¦தூக்குவிசை = ½ × 1.2 × (k² − 1) × v² × 16, இங்கு k இறக்கையின் வளைவு, காற்றின் அடர்த்தி 1.2 kg/m³, இறக்கையின் பரப்பு 16 m²
@thermo
*¦சாத்தியமான சிறந்த செயல்திறன் = 1 − Tc ÷ Th; வேலை = 1000 J × செயல்திறன்
@equipartition
*¦R = 8.314 J (ஒரு மோலுக்கு, ஒரு K க்கு)
@coulomb
*¦F = k × q₁ × q₂ ÷ r², இங்கு k = 8.99 × 10⁹ N·m²/C²; 1 μC = 10⁻⁶ C; 1 nC = 10⁻⁹ C
@faraday
*¦இந்தக் காந்தம், சுருளுக்கு: உச்ச மின்னழுத்தம் = 0.002 × N × ω வோல்ட்
@snell
*¦ஸ்னெல் விதி: sin θ₁ = n × sin θ₂; நீர் n = 1.33, கண்ணாடி n = 1.50
@isotope
1,2¦கார்பனில் 6 புரோட்டான்கள் உள்ளன.
3¦ஆக்சிஜனில் 8 புரோட்டான்கள் உள்ளன.
4¦சோடியத்தில் 11 புரோட்டான்கள் உள்ளன.
5¦குளோரினில் 17 புரோட்டான்கள் உள்ளன; அதன் நிலையான ஐசோடோப்புகள் குளோரின்-35, குளோரின்-37.
6¦கால்சியத்தில் 20 புரோட்டான்கள் உள்ளன.
@redox
*¦வினைத்திறன் வரிசை, மிக வினைத்திறன் உள்ளது முதலில்: K > Na > Ca > Mg > Al > Zn > Fe > Pb > H > Cu > Ag > Au
`);
GIVEN('kn', `
=¦ಕೊಟ್ಟಿರುವುದು
@transform
*¦ಹಿಗ್ಗುವಿಕೆ ಬಗ್ಗೆ ಹೇಳದಿದ್ದರೆ a = 1 ಎಂದೇ ಇಡಿ.
@identity
3¦sin θ = 0.6, cos θ = 0.8; sin 2θ = 2 × sin θ × cos θ
4¦tan(B·t) ನ ಆವರ್ತಕಾಲ = π ÷ B; π ≈ 3.1416
@datadesk
2¦σ = √( (x − ಸರಾಸರಿ)² ಗಳ ಮೊತ್ತ ÷ n )
4¦ದೋಷ ಮಿತಿ = 1.96 × √( p × (1 − p) ÷ n ), ಇಲ್ಲಿ p = 0.60, n = 400
@fitcheck
1¦ಮೇಲಿನ ಬೇಲಿ = Q3 + 1.5 × (Q3 − Q1)
3¦ಶೇಷ = ನಿಜ ಮೌಲ್ಯ − ಊಹಿಸಿದ ಮೌಲ್ಯ
@twoway
1,2¦ಲಸಿಕೆ ಪಡೆದವರು: 150 ವಿದ್ಯಾರ್ಥಿಗಳು, 15 ಮಂದಿಗೆ ಫ್ಲೂ ಬಂತು. ಲಸಿಕೆ ಪಡೆಯದವರು: 50 ವಿದ್ಯಾರ್ಥಿಗಳು, 45 ಮಂದಿಗೆ ಫ್ಲೂ ಬಂತು.
@hypothesis
1¦P = C(5,2) × 0.1² × 0.9³, C(5,2) = 10
3¦z = (ಮಾದರಿ ಸರಾಸರಿ − μ) ÷ (σ ÷ √n)
@markov
2¦ಸ್ಥಿರ ಸ್ಥಿತಿ: 0.1 × A = 0.3 × B, A + B = 100%
@diffeq
2¦ಸಮೀಕರಣದ ಪರಿಹಾರ: T = 20 + 70 × e^(−0.1t)
3¦dV/dt = 4πr² × dr/dt
4¦P ತನ್ನ ಗರಿಷ್ಠದ ಅರ್ಧ ಇರುವಾಗ ಬೆಳವಣಿಗೆ ಅತಿ ವೇಗ: P = 500
@moneymelt
2¦ನಿಜ ಮೌಲ್ಯ = 100,000 ÷ 1.06¹⁰
4¦72 ರ ನಿಯಮ: ಇಮ್ಮಡಿಯಾಗಲು ವರ್ಷಗಳು ≈ 72 ÷ ದರ (%)
@loans
1¦ಕಂತು = P × r × (1 + r)ⁿ ÷ ((1 + r)ⁿ − 1), ಇಲ್ಲಿ P = 10,000, 1.01¹² ≈ 1.1268
3¦ತಿಂಗಳ ದರ = 24% ÷ 12 = 2%
@tapgo
1¦ಲೂನ್ ಪರೀಕ್ಷೆ: ಪರಿಶೀಲನಾ ಅಂಕಿಯಿಂದ ಎಡಕ್ಕೆ ಸಾಗುತ್ತಾ ಪ್ರತಿ ಎರಡನೇ ಅಂಕಿಯನ್ನು ಇಮ್ಮಡಿ ಮಾಡಿ; ಫಲಿತಾಂಶ 9 ಕ್ಕಿಂತ ಹೆಚ್ಚಾದರೆ ಅದರ ಎರಡು ಅಂಕಿಗಳನ್ನು ಕೂಡಿಸಿ; ಎಲ್ಲ ಅಂಕಿಗಳ ಮೊತ್ತ 0 ಯಲ್ಲಿ ಮುಗಿಯಬೇಕು.
@bonds
3¦ಬೆಲೆ = ಕೂಪನ್ ÷ ಇಳುವರಿ
@orderbook
3¦P/E = ಷೇರು ಬೆಲೆ ÷ ಷೇರಿಗೆ ಗಳಿಕೆ
@battery
1¦Wh = Ah × V; 5,000 mAh = 5 Ah
2,3¦ಬ್ಯಾಟರಿಯಲ್ಲಿ 18.5 Wh ಸಂಗ್ರಹವಿದೆ; ಗಂಟೆ = Wh ÷ W
@camera
1¦ಒಳಬರುವ ಬೆಳಕು 1 ÷ (f-ಸಂಖ್ಯೆ)² ಗೆ ಅನುಪಾತದಲ್ಲಿರುತ್ತದೆ
2¦f/5.6 ರಲ್ಲಿ 1/4 ಭಾಗ ಬೆಳಕು ಮಾತ್ರ ಒಳಬರುತ್ತದೆ.
3¦ಒಂದು ಸ್ಟಾಪ್ = ಒಂದು ಬಾರಿ ಇಮ್ಮಡಿ.
@wifi
1,2¦ಸಂಕೇತದ ಬಲ 1 ÷ ದೂರ² ಗೆ ಅನುಪಾತದಲ್ಲಿರುತ್ತದೆ
@gps
1,2¦ರೇಡಿಯೋ ಸಂಕೇತಗಳು 300,000 km/s = 3 × 10⁸ m/s ವೇಗದಲ್ಲಿ ಸಾಗುತ್ತವೆ; 1 ಮೈಕ್ರೋಸೆಕೆಂಡ್ = 10⁻⁶ s
@sprint
2¦ಸುತ್ತು 1 ರ ವೇಗೋತ್ಕರ್ಷ ಬಳಸಿ: a = 5 m/s²; F = m × a
@kick
1,2¦ವ್ಯಾಪ್ತಿ R = v² × sin 2θ ÷ g, ಇಲ್ಲಿ g = 10 m/s²
3¦ಎತ್ತರ H = v² × sin²θ ÷ (2g), ಇಲ್ಲಿ g = 10 m/s², sin²45° = 0.5
@gymnast
1,2¦ಕೋನೀಯ ಸಂವೇಗ ಬದಲಾಗುವುದಿಲ್ಲ: I₁ × ω₁ = I₂ × ω₂
3¦ಟಾರ್ಕ್ = ತೂಕ × ದೂರ; ತೂಕ = 50 × 10 N (g = 10)
@altitude
2¦ಆಮ್ಲಜನಕದ ಒತ್ತಡ = 0.21 × ಗಾಳಿಯ ಒತ್ತಡ; 2,500 m ನಲ್ಲಿ ಗಾಳಿಯ ಒತ್ತಡ = 101 kPa ದ 74%
@solarangle
1¦ಶಕ್ತಿ (kWh) = ಸಾಮರ್ಥ್ಯ (kW) × ಗಂಟೆ; 400 W = 0.4 kW
3¦ನೇರವಾಗಿ: ದಿನಕ್ಕೆ 2 kWh. ತಪ್ಪು ಓರೆ: ದಿನಕ್ಕೆ 1.4 kWh. 1 ವರ್ಷ = 365 ದಿನ.
4¦ಸಾಮರ್ಥ್ಯದ ಭಾಗ = cos θ; cos 30° = 0.866
@solarfarm
3¦ಬಿಸಿಲಿನ ದಿನ 50 MWh ಸಿಗುತ್ತದೆ.
@windcube
*¦ಗಾಳಿಯ ಶಕ್ತಿ ವೇಗ³ ಗೆ ಅನುಪಾತದಲ್ಲಿರುತ್ತದೆ. ಉಲ್ಲೇಖ: 6 m/s ನಲ್ಲಿ 100 kW.
@carbon
4¦ವಿದ್ಯುತ್: ಒಂದು kWh ಗೆ 0.7 kg CO₂. ತಿಂಗಳ ಒಟ್ಟು: 450 kg.
@cleanwater
1,2¦ಪ್ರತಿ pH ಹೆಜ್ಜೆ 10 ಪಟ್ಟು.
@gridbalance
2¦ತುಂಬಬೇಕಾದ ಕೊರತೆ: 8 GW
3¦ಬ್ಯಾಟರಿಗಳು 1 GW ಕೊಡುತ್ತವೆ.
@monsoon
1,2¦ವಿಶಿಷ್ಟ ಉಷ್ಣ: ನೀರು 4.2, ಒಣ ಮಣ್ಣು 0.8 kJ (ಒಂದು kg ಗೆ, ಒಂದು °C ಗೆ); ΔT = Q ÷ (m × c)
@forecast
3¦ನಿರೀಕ್ಷಿತ ನಷ್ಟ = ಮಳೆಯ ಸಾಧ್ಯತೆ × ನಷ್ಟ
@cyclone
2¦1 m/s = 3.6 km/h
@satellite
1¦ಬೆಳಕು 300,000 km/s ವೇಗದಲ್ಲಿ ಸಾಗುತ್ತದೆ.
@harvest
3¦ಇಳುವರಿ 3.5 ರಿಂದ 4.2 t/ha ಗೆ ಏರಿತು.
@irrigation
1¦1 m² ಮೇಲೆ 1 mm ನೀರು = 1 ಲೀಟರ್; 1 ಹೆಕ್ಟೇರ್ = 10,000 m²
2,3¦ಬೆಳೆಗೆ 50,000 L ಬೇಕು; ಪಂಪ್ ಮಾಡಬೇಕಾದ ಲೀಟರ್ = ಅಗತ್ಯ ÷ ದಕ್ಷತೆ
@npk
1¦ಚೀಲದ ಮೇಲಿನ ಮೂರು ಸಂಖ್ಯೆಗಳು N, P₂O₅, K₂O ಗಳ ಶೇಕಡಾ ಪ್ರಮಾಣಗಳು.
2¦ಒಂದು 50 kg ಚೀಲದಲ್ಲಿ 5 kg ಸಾರಜನಕ ಇದೆ.
3¦10-26-26 ರಲ್ಲಿ 26% P₂O₅: ಪ್ರತಿ 50 kg ಚೀಲದಲ್ಲಿ 13 kg.
@soil
2¦ಮಣ್ಣಿನ ಪರೀಕ್ಷೆಯಂತೆ 480 kg ಬೇಕು.
@fresh
1,2¦ಸಾಮಾನ್ಯ ನಿಯಮ: ಪ್ರತಿ 10 °C ಏರಿಕೆಗೆ ಆಹಾರ ಎರಡು ಪಟ್ಟು ವೇಗವಾಗಿ ಕೆಡುತ್ತದೆ.
@greenhouse
3¦ಹೀಟರ್ ಸಾಮರ್ಥ್ಯ: 8 kW
@route
3¦ದಾರಿ A ಗೆ 12 ನಿಮಿಷ; ದಾರಿ B ಗೆ 19.2 ನಿಮಿಷ.
@traffic
1¦ಹರಿವು = ಸಾಂದ್ರತೆ × ವೇಗ
3¦ಸಾಲು ಪ್ರತಿ ಗಂಟೆ 200 ಕಾರುಗಳಷ್ಟು ಬೆಳೆಯುತ್ತದೆ.
@crane
2¦ಭಾರದ ಬದಿ: 40 t × 30 m. ಪ್ರತಿಭಾರ × 10 m ಇದಕ್ಕೆ ಸಮವಾಗಬೇಕು.
@flightpath
2,3¦ನೆಲದ ವೇಗ = ವಾಯುವೇಗ + ಹಿಂಗಾಳಿ, ಅಥವಾ ವಾಯುವೇಗ − ಎದುರುಗಾಳಿ
@audio
1¦ಆವರ್ತಕಾಲ T = 1 ÷ f
2¦ಗಾಳಿಯಲ್ಲಿ ಶಬ್ದದ ವೇಗ = 343 m/s; ತರಂಗಾಂತರ = ವೇಗ ÷ ಆವರ್ತನ
3¦ನೈಕ್ವಿಸ್ಟ್ ನಿಯಮ: ಮಾದರಿ ದರ ಅತಿ ಹೆಚ್ಚು ಆವರ್ತನದ 2 ಪಟ್ಟಿಗಿಂತ ಹೆಚ್ಚಿರಬೇಕು.
4¦ತಪ್ಪು ಸ್ಥಾಯಿ (ಅಲಿಯಾಸ್) = ಮಾದರಿ ದರ − ಸ್ವರದ ಆವರ್ತನ
@monitor
2¦ಪರದೆಯಲ್ಲಿ 2,073,600 ಪಿಕ್ಸೆಲ್‌ಗಳಿವೆ.
@surround
1,3¦ಶಬ್ದದ ವೇಗ = 343 m/s; ವಿಳಂಬ = ದೂರ ÷ ವೇಗ
4¦ತೀವ್ರತೆ 1 ÷ ದೂರ² ಗೆ ಅನುಪಾತದಲ್ಲಿರುತ್ತದೆ
@laser
1,3¦ಬೆಳಕು 3 × 10⁸ m/s = 300,000 km/s ವೇಗದಲ್ಲಿ ಸಾಗುತ್ತದೆ. ಸ್ಪಂದ ಹೋಗಿ ಮರಳುತ್ತದೆ; ಆದ್ದರಿಂದ 2 ರಿಂದ ಭಾಗಿಸಿ.
@voicesync
1¦ಒಂದು ತಾಳಕ್ಕೆ ಸೆಕೆಂಡ್ = 60 ÷ BPM
4¦ಒಂದು ಅರ್ಧಸ್ವರ ಮೇಲೆ = ಆವರ್ತನ × 1.0595
@hydraulic
3¦ಎರಡೂ ಬದಿ ಚಲಿಸುವ ದ್ರವದ ಗಾತ್ರ ಸಮ: ಚಿಕ್ಕ ಪಿಸ್ಟನ್ ಚಲನೆ = ದೊಡ್ಡ ಪಿಸ್ಟನ್ ಚಲನೆ × ವಿಸ್ತೀರ್ಣದ ಅನುಪಾತ
@mixmaster
1,3¦ಅನುಪಾತ ಸಿಮೆಂಟ್ : ಮರಳು : ಜಲ್ಲಿ.
4¦ನೀರು = ಅನುಪಾತ × ಸಿಮೆಂಟ್ ದ್ರವ್ಯರಾಶಿ
@highrise
2,3,4¦ಒಟ್ಟು ತೂಕ: 400 MN = 400,000 kN; 1 kPa = ಒಂದು m² ಗೆ 1 kN
@tunnel
1,5¦ಒತ್ತಡ = ಸಾಂದ್ರತೆ × g × ಆಳ; 1 kPa = 1,000 Pa
@bp
1¦1 mmHg = 133.3 Pa
2,3¦ಸಾಮಾನ್ಯ: 120 ಕ್ಕಿಂತ ಕಡಿಮೆ, 80 ಕ್ಕಿಂತ ಕಡಿಮೆ · ಏರಿದ್ದು: 120–129, 80 ಕ್ಕಿಂತ ಕಡಿಮೆ · ಹಂತ 1: 130–139 ಅಥವಾ 80–89 · ಹಂತ 2: 140 ಅಥವಾ ಹೆಚ್ಚು, ಅಥವಾ 90 ಅಥವಾ ಹೆಚ್ಚು
4¦ಸರಾಸರಿ ಒತ್ತಡ ≈ ಕೆಳಗಿನ ಸಂಖ್ಯೆ + (ಮೇಲಿನ ಸಂಖ್ಯೆ − ಕೆಳಗಿನ ಸಂಖ್ಯೆ) ÷ 3
@eyepower
1,2¦ಡಯಾಪ್ಟರ್‌ನಲ್ಲಿ ಸಾಮರ್ಥ್ಯ = 1 ÷ ಮೀಟರ್‌ನಲ್ಲಿ ನಾಭಿದೂರ
@ecg
1,2¦ಹೃದಯ ಬಡಿತ (bpm) = 60 ÷ ಶಿಖರಗಳ ನಡುವಿನ ಸೆಕೆಂಡುಗಳು
3¦ವಿಶ್ರಾಂತಿಯಲ್ಲಿ ಸಾಮಾನ್ಯ ಹೃದಯ ಬಡಿತ: 60–100 bpm
4¦6 s ನಲ್ಲಿ ಬಡಿತಗಳು × 10 = ನಿಮಿಷಕ್ಕೆ ಬಡಿತಗಳು
@pacemaker
1¦ಕಾಯುವ ಸಮಯ = 60 ÷ bpm
2¦10 µA = 0.00001 A; ಗಂಟೆ = Ah ÷ A; 1 ವರ್ಷ = 8,760 ಗಂಟೆ
4¦ಟಾರ್ಕ್ = ಬಲ × ದೂರ
@mri
2,3¦ಕ್ಷೇತ್ರದ ಪ್ರತಿ ಟೆಸ್ಲಾಗೆ ಹೈಡ್ರೋಜನ್ 42.58 MHz ನಲ್ಲಿ ಅನುರಣಿಸುತ್ತದೆ.
@orbit
1¦ವೇಗ = 2π × ತ್ರಿಜ್ಯ ÷ ಆವರ್ತಕಾಲ; 93 ನಿಮಿಷ = 5,580 s
2¦ಎತ್ತರದಲ್ಲಿ g = 9.8 × (R ÷ r)², ಇಲ್ಲಿ r = 6,371 + 400 km
@rocketeq
2,4¦Δv = vₑ × ln(m₀ ÷ m_f); ಎರಡು ಹಂತಗಳಿದ್ದರೆ ಪ್ರತಿ ಹಂತದ Δv ಕೂಡಿಸಿ
3¦ದ್ರವ್ಯರಾಶಿ ಅನುಪಾತ = e^(Δv ÷ vₑ)
@landing
3¦ಬರ್ನ್ ಎತ್ತರ = v² ÷ (2 × a)
4¦ಬರ್ನ್ ಸಮಯ = v ÷ a, ಇಲ್ಲಿ v = 250 m/s, a = 25 m/s²
@lifesupport
1¦ಪ್ರತಿಯೊಬ್ಬರೂ ದಿನಕ್ಕೆ ಸುಮಾರು 0.8 kg ಆಮ್ಲಜನಕ ಬಳಸುತ್ತಾರೆ.
2¦ಪ್ರತಿಯೊಬ್ಬರೂ ದಿನಕ್ಕೆ ಸುಮಾರು 1 kg CO₂ ಬಿಡುತ್ತಾರೆ.
3¦ಒಟ್ಟು ಬೇಕಾದ ಆಮ್ಲಜನಕ: 96 kg
4¦2H₂O → 2H₂ + O₂: 36 g ನೀರಿನಿಂದ 32 g ಆಮ್ಲಜನಕ ಸಿಗುತ್ತದೆ.
@ssd
2¦2³⁰ = 1,073,741,824
@drone
3¦g = 10 m/s²; ಡ್ರೋನ್‌ಗೆ 4 ಮೋಟಾರ್‌ಗಳಿವೆ
4¦ನೂಕುಬಲ = m × (g + a), ಇಲ್ಲಿ g = 10 m/s²
@lidar
1,2¦ಬೆಳಕು 3 × 10⁸ m/s ವೇಗದಲ್ಲಿ ಸಾಗುತ್ತದೆ. ಸ್ಪಂದ ಹೋಗಿ ಮರಳುತ್ತದೆ; ಆದ್ದರಿಂದ 2 ರಿಂದ ಭಾಗಿಸಿ. 1 ns = 10⁻⁹ s; 1 µs = 10⁻⁶ s
3¦ಬ್ರೇಕ್ ದೂರ ವೇಗ² ಗೆ ಅನುಪಾತದಲ್ಲಿರುತ್ತದೆ
@sandchip
1¦ವಿಸ್ತೀರ್ಣ = π × r², ಇಲ್ಲಿ r = 150 mm
4¦ಪ್ರತಿ ವೇಫರ್‌ನಿಂದ 566 ಒಳ್ಳೆಯ ಚಿಪ್‌ಗಳು ಸಿಗುತ್ತವೆ.
@euv
3¦1 ಸೆಕೆಂಡ್ = 1,000,000 µs
@powerchain
2¦ಗ್ರಿಡ್ 10.74 kW ಕೊಡುತ್ತದೆ; ರ‍್ಯಾಕ್ 10 kW ಬಳಸುತ್ತದೆ.
@coolrace
1¦1 kW = ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ 1 kJ; 1 ಗಂಟೆ = 3,600 s; 1 MJ = 1,000 kJ
3¦Q = m × c × ΔT; ನೀರಿಗೆ c = 4.2 kJ (ಒಂದು kg ಗೆ, ಒಂದು °C ಗೆ)
@parallel
3¦1 ವರ್ಷ = 525,600 ನಿಮಿಷಗಳು
4¦1/R = 1/R₁ + 1/R₂
@circles
2¦ಕಂಸದ ಉದ್ದ = ತ್ರಿಜ್ಯ × ರೇಡಿಯನ್‌ನಲ್ಲಿ ಕೋನ; 72° = 0.4π rad
5¦ಗೋಳದ ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ = 4πr²
@packer
4¦ಕರ್ಣ c = 10 cm; ಲಂಬಕೋನ ತ್ರಿಭುಜಕ್ಕೆ r = (a + b − c) ÷ 2
@congruence
5¦ಎತ್ತರ = 10 × sin 60°; sin 60° = 0.866
6¦ಕರ್ಣ = ಬಾಹು × √2
@fma
*¦a = F ÷ m; ದೂರ = ½ × a × t² (ಕಾರು ನಿಶ್ಚಲ ಸ್ಥಿತಿಯಿಂದ ಹೊರಡುತ್ತದೆ)
@hooke
*¦ಅತಿ ಕೆಳಗಿನ ಬಿಂದುವಿನಲ್ಲಿ ಶಕ್ತಿ ಸಮತೋಲನ: m × g × ಬೀಳುವಿಕೆ = ½ × k × ಹಿಗ್ಗುವಿಕೆ²; ಹಿಗ್ಗುವಿಕೆ = ಬೀಳುವಿಕೆ − 15 m; g = 9.8 m/s²
@momentum
*¦ಸಂವೇಗ ಸಂರಕ್ಷಿತ: 80 kg × ನಿಮ್ಮ ವೇಗ = ಉಪಕರಣ ಪೆಟ್ಟಿಗೆಯ ದ್ರವ್ಯರಾಶಿ × ಎಸೆಯುವ ವೇಗ
@gravity
*¦ಆಕರ್ಷಣೆ = G × M × m ÷ ದೂರ²; ಭೂಮಿಯ ದ್ರವ್ಯರಾಶಿ ಚಂದ್ರನ ದ್ರವ್ಯರಾಶಿಯ 81 ಪಟ್ಟು.
@kepler
*¦ಕೆಪ್ಲರ್‌ನ ಮೂರನೇ ನಿಯಮ: ಭೂಮಿಯ ಸುತ್ತಲಿನ ಪ್ರತಿ ಕಕ್ಷೆಗೂ T² ÷ r³ ಒಂದೇ.
@archimedes
*¦ಸಮುದ್ರ ನೀರಿನ ಸಾಂದ್ರತೆ = 1,025 kg/m³; ತೇಲುಬಲ = ಸಾಂದ್ರತೆ × ಗಾತ್ರ × 9.8; ತೂಕ = ದ್ರವ್ಯರಾಶಿ × 9.8
@bernoulli
*¦ಎತ್ತುಬಲ = ½ × 1.2 × (k² − 1) × v² × 16, ಇಲ್ಲಿ k ರೆಕ್ಕೆಯ ವಕ್ರತೆ, ಗಾಳಿಯ ಸಾಂದ್ರತೆ 1.2 kg/m³, ರೆಕ್ಕೆಯ ವಿಸ್ತೀರ್ಣ 16 m²
@thermo
*¦ಸಾಧ್ಯವಾದ ಅತ್ಯುತ್ತಮ ದಕ್ಷತೆ = 1 − Tc ÷ Th; ಕೆಲಸ = 1000 J × ದಕ್ಷತೆ
@equipartition
*¦R = 8.314 J (ಒಂದು ಮೋಲ್‌ಗೆ, ಒಂದು K ಗೆ)
@coulomb
*¦F = k × q₁ × q₂ ÷ r², ಇಲ್ಲಿ k = 8.99 × 10⁹ N·m²/C²; 1 μC = 10⁻⁶ C; 1 nC = 10⁻⁹ C
@faraday
*¦ಈ ಕಾಂತ ಮತ್ತು ಸುರುಳಿಗೆ: ಗರಿಷ್ಠ ವೋಲ್ಟೇಜ್ = 0.002 × N × ω ವೋಲ್ಟ್
@snell
*¦ಸ್ನೆಲ್ ನಿಯಮ: sin θ₁ = n × sin θ₂; ನೀರು n = 1.33, ಗಾಜು n = 1.50
@isotope
1,2¦ಕಾರ್ಬನ್‌ನಲ್ಲಿ 6 ಪ್ರೋಟಾನ್‌ಗಳಿವೆ.
3¦ಆಕ್ಸಿಜನ್‌ನಲ್ಲಿ 8 ಪ್ರೋಟಾನ್‌ಗಳಿವೆ.
4¦ಸೋಡಿಯಂನಲ್ಲಿ 11 ಪ್ರೋಟಾನ್‌ಗಳಿವೆ.
5¦ಕ್ಲೋರಿನ್‌ನಲ್ಲಿ 17 ಪ್ರೋಟಾನ್‌ಗಳಿವೆ; ಅದರ ಸ್ಥಿರ ಸಮಸ್ಥಾನಿಗಳು ಕ್ಲೋರಿನ್-35, ಕ್ಲೋರಿನ್-37.
6¦ಕ್ಯಾಲ್ಸಿಯಂನಲ್ಲಿ 20 ಪ್ರೋಟಾನ್‌ಗಳಿವೆ.
@redox
*¦ಕ್ರಿಯಾಶೀಲತಾ ಶ್ರೇಣಿ, ಅತಿ ಕ್ರಿಯಾಶೀಲವಾದುದು ಮೊದಲು: K > Na > Ca > Mg > Al > Zn > Fe > Pb > H > Cu > Ag > Au
`);
