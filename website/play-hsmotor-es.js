/* High-school physics game hsmotor (H62, DC and AC motors): play-screen text in Spanish. */
PLAY('es', `
@hsmotor
h¦Para la fuerza, multiplica B, I y L (en teslas, amperios y metros). Para la velocidad de sincronismo, usa 120 × frecuencia ÷ número de polos. El deslizamiento es lo que el rotor se queda atrás, como fracción de la velocidad del campo. Para la corriente, halla primero la potencia de entrada y luego divide entre √3 × V × fp.
1¦El anillo partido¦La bobina de este motor de corriente continua gira entre los imanes. ¿Cuál es la función de la <b>pieza rodeada</b> sobre la que deslizan las dos escobillas de carbón?¦El conmutador de anillo partido intercambia las conexiones de la bobina con las escobillas cada media vuelta, así que la corriente en la bobina se invierte justo cuando los lados cambian de lugar. La fuerza sobre el lado que está junto a cada polo apunta siempre igual, y la bobina sigue girando en un solo sentido.
2¦Empuje sobre un hilo¦Un lado largo de la bobina mide <b>0.1 m</b> y lleva <b>4 A</b> a través de un campo de <b>0.5 T</b>. Ajusta la fuerza sobre él, <b>F = BIL</b>.¦F = BIL = 0.5 × 4 × 0.1 = 0.2 N. El otro lado lleva la corriente en sentido contrario, así que es empujado en sentido contrario: el par de fuerzas hace girar la bobina.
3¦Velocidad del campo¦Un motor de inducción tiene <b>4</b> polos y funciona con una red de <b>50 Hz</b>. Ajusta la velocidad de su campo magnético giratorio, <b>n = 120f/P</b>.¦n = 120 × 50 ÷ 4 = 1500 rpm. El campo da una vuelta por ciclo por cada par de polos: 50 ciclos por segundo ÷ 2 pares de polos = 25 vueltas por segundo = 1500 rpm.
4¦Deslizamiento¦El campo gira a <b>1500</b> rpm, pero el rotor de jaula de ardilla gira a <b>1440</b> rpm. Ajusta el <b>deslizamiento</b> como porcentaje de la velocidad del campo.¦Deslizamiento = (1500 − 1440) ÷ 1500 = 60 ÷ 1500 = 0.04 = 4 %. El rotor debe quedarse atrás del campo: si lo alcanzara, sus barras no cortarían líneas de campo, no se induciría corriente y no habría fuerza.
5¦Corriente de línea¦Un motor <b>trifásico</b> (3 fases) entrega <b>7.46 kW</b> (10 HP) con un rendimiento de <b>0.85</b>, en líneas de <b>460 V</b> con un factor de potencia de <b>0.8</b>. Ajusta la corriente de línea con una precisión de <b>0.1 A</b>.¦Potencia de entrada = 7.46 kW ÷ 0.85 ≈ 8.78 kW. Luego I = 8780 ÷ (√3 × 460 × 0.8) = 8780 ÷ 637 ≈ 13.8 A en cada línea.
6¦Conexión en estrella¦Los tres devanados están unidos en <b>estrella (Y)</b>. Cada devanado tiene <b>230 V</b> entre sus extremos. ¿Qué tensión marca el medidor <b>entre dos líneas</b>?¦Entre dos líneas hay dos devanados cuyas tensiones están desfasadas 120°, así que suman √3 × 230 ≈ 400 V, no 2 × 230. Por eso la red trifásica de 400 V da 230 V por fase.
`);
LABELS('es', `
looking along the axle¦mirando a lo largo del eje
poles¦polos
field speed (rpm)¦velocidad del campo (rpm)
field¦campo
rotor¦rotor
animation slowed down¦animación ralentizada
rotating field¦campo giratorio
rotor bar¦barra del rotor
3-phase induction motor¦motor de inducción trifásico
output¦potencia útil
efficiency¦rendimiento
line voltage¦tensión de línea
power factor¦factor de potencia
star point¦punto neutro
force (N)¦fuerza (N)
synchronous speed (rpm)¦velocidad de sincronismo (rpm)
slip (%)¦deslizamiento (%)
line current (A)¦corriente de línea (A)
Carries current to the stator¦Lleva corriente al estátor
Reverses the coil current each half turn¦Invierte la corriente cada media vuelta
Cools the coil as it spins¦Enfría la bobina al girar
Stores charge to start the motor¦Almacena carga para arrancar el motor
`);
