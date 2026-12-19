/* Real-world game hsf1aero (H110, race car aerodynamics): play-screen text in Spanish. */
PLAY('es', `
@hsf1aero
h¦Eleva la velocidad al cuadrado antes de multiplicar: ½ × 1.2 × v² × A × C. Usa áreas en m², velocidades en m/s y fuerzas en N, y luego divide entre 1000 para pasar a kN.
1¦Carga aerodinámica¦Los alerones y el suelo de un coche tienen <b>C_L = 3</b> sobre un área <b>A = 1.5 m²</b>. A <b>v = 60 m/s</b>, en aire de densidad <b>ρ = 1.2 kg/m³</b>, halla la carga aerodinámica <b>F = ½ρv²AC_L</b> en kN, redondeada a 0.1.¦F = ½ × 1.2 × 60² × 1.5 × 3 = 0.6 × 3600 × 4.5 = 9720 N ≈ 9.7 kN, más que el peso del propio coche.
2¦Resistencia¦El mismo flujo también empuja el coche hacia atrás. Un coche con <b>C_D = 0.8</b> y <b>A = 1.5 m²</b> circula a <b>50 m/s</b> (ρ = 1.2 kg/m³). Halla la resistencia <b>F = ½ρv²AC_D</b> en newtons.¦F = ½ × 1.2 × 50² × 1.5 × 0.8 = 0.6 × 2500 × 1.2 = 1800 N. El motor debe empujar así de fuerte solo para mantener 50 m/s constantes.
3¦El doble de rápido¦A <b>40 m/s</b> el coche genera <b>4 kN</b> de carga aerodinámica. Nada más cambia. ¿Cuánta carga genera a <b>80 m/s</b>?¦F ∝ v², y duplicar la velocidad multiplica v² por 2² = 4, así que F = 4 × 4 = 16 kN. Responder 8 kN sería tratar F, por error, como ∝ v.
4¦Bajo el suelo¦El aire entra en el hueco bajo el suelo por un área <b>A₁ = 0.30 m²</b> a <b>v₁ = 60 m/s</b>, y el hueco se estrecha hasta <b>A₂ = 0.20 m²</b>. El aire es incompresible, así que <b>A₁v₁ = A₂v₂</b>. Halla v₂.¦v₂ = A₁v₁ ÷ A₂ = 0.30 × 60 ÷ 0.20 = 18 ÷ 0.20 = 90 m/s. El aire más rápido tiene menor presión, así que el suelo es succionado hacia la pista.
5¦¿Suave o turbulento?¦Aire (<b>ρ = 1.2 kg/m³</b>, viscosidad <b>μ = 1.8 × 10⁻⁵ Pa·s</b>) fluye a <b>60 m/s</b> junto a un coche de <b>3 m</b> de largo. Halla <b>Re = ρvL/μ</b>. ¿Qué tipo de flujo es?¦Re = 1.2 × 60 × 3 ÷ (1.8 × 10⁻⁵) = 216 ÷ (1.8 × 10⁻⁵) = 1.2 × 10⁷. La inercia supera a la viscosidad millones de veces, así que el flujo es turbulento, con remolinos en la estela.
6¦Agarre con carga¦La masa del coche es <b>800 kg</b> y sus neumáticos tienen <b>μ = 1.5</b>. En una curva rápida los alerones añaden <b>8 kN</b> de carga aerodinámica. Halla el mayor agarre lateral <b>F = μ(mg + F_down)</b> en kN (g = 10 m/s²).¦mg = 800 × 10 = 8000 N, así que F = 1.5 × (8000 + 8000) = 1.5 × 16000 = 24000 N = 24 kN, el doble de los 12 kN que darían los neumáticos sin carga aerodinámica.
7¦Límite en curva¦<b>Sin carga aerodinámica</b>, solo la fricción <b>μmg</b> sujeta el coche en una curva de radio <b>r = 60 m</b>. Con <b>μ = 1.5</b> y g = 10 m/s², halla la velocidad máxima en la curva <b>v = √(μgr)</b>.¦μmg = mv²/r da v = √(μgr) = √(1.5 × 10 × 60) = √900 = 30 m/s. La masa se cancela; la carga aerodinámica sube este límite porque aprieta más los neumáticos sin añadir masa.
8¦Alerón para el circuito¦Un circuito urbano lleno de curvas tiene muchas <b>curvas lentas</b> y solo <b>rectas cortas</b>. ¿Qué reglaje del alerón trasero debe elegir el equipo?¦En las curvas lentas el agarre de la carga aerodinámica ahorra más tiempo, y en rectas cortas la resistencia extra cuesta poca velocidad punta. Un alerón más inclinado siempre trae más resistencia junto con su carga; en un circuito de rectas largas los equipos eligen un alerón más plano.
`);
LABELS('es', `
front wing¦alerón delantero
rear wing¦alerón trasero
floor¦suelo
high pressure¦presión alta
low pressure¦presión baja
downforce (kN)¦carga aerodinámica (kN)
drag (N)¦resistencia (N)
speed v₂ (m/s)¦velocidad v₂ (m/s)
grip (kN)¦agarre (kN)
speed (m/s)¦velocidad (m/s)
Re = 216: laminar¦Re = 216: flujo laminar
Re = 1.2 × 10⁷: laminar¦Re = 1.2 × 10⁷: flujo laminar
Re = 1.2 × 10⁷: turbulent¦Re = 1.2 × 10⁷: flujo turbulento
Re = 3.9 × 10⁻³: laminar¦Re = 3.9 × 10⁻³: flujo laminar
Flat wing: low drag, little downforce¦Alerón plano: poca resistencia, poca carga
Steep wing: more downforce, more drag¦Alerón inclinado: más carga, más resistencia
Steep wing: more downforce, less drag¦Alerón inclinado: más carga, menos resistencia
No wing: the tyres alone give the grip¦Sin alerón: solo los neumáticos dan agarre
`);
