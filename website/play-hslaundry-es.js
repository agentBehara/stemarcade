/* Real-world game hslaundry (H73, the washing machine): play-screen text in Spanish. */
PLAY('es', `
@hslaundry
h¦Pasa los litros a kilogramos (1 L = 1 kg) y las rpm a vueltas por segundo (÷ 60) antes de usar las fórmulas. Divide una aceleración entre 10 para darla en g.
1¦Calentar el agua¦La lavadora se llena con <b>10 L</b> de agua a <b>20 °C</b>, y el lavado la necesita a <b>40 °C</b>. El agua tiene <b>c = 4200 J/kg°C</b>, y 1 L tiene una masa de 1 kg. Ajusta la energía que debe dar la resistencia, en kJ.¦Q = mcΔT = 10 × 4200 × (40 − 20) = 10 × 4200 × 20 = 840 000 J = 840 kJ. Usar 40 °C en vez de la subida de 20 °C daría el doble.
2¦Tiempo de calentamiento¦La resistencia debe dar <b>840 kJ</b> al agua, y su potencia es <b>2 kW</b> (2000 J cada segundo). ¿Cuánto tarda el calentamiento, en minutos?¦t = Q ÷ P = 840 000 ÷ 2000 = 420 s, y 420 ÷ 60 = 7 minutos (sin contar el calor que se pierde en el tambor y el aire).
3¦Fuerza g del centrifugado¦En el centrifugado el tambor gira a <b>1200 rpm</b> y su radio es <b>0.25 m</b>. Halla la aceleración <b>a = ω²r</b> de la ropa en la pared del tambor y dala en <b>g</b> (g = 10 m/s², π ≈ 3.14), redondeada al 5 más cercano.¦1200 rpm ÷ 60 = 20 vueltas por segundo, así que ω = 2π × 20 ≈ 125.6 rad/s. a = ω²r ≈ 125.6² × 0.25 ≈ 15 775 × 0.25 ≈ 3944 m/s², y 3944 ÷ 10 ≈ 394 g: unos 395 g redondeando al 5 más cercano.
4¦Fuera por los agujeros¦En el centrifugado la ropa queda apretada contra la pared del tambor y el agua sale volando por los <b>agujeros</b>. ¿Por qué el agua sale de la ropa?¦La pared empuja la ropa hacia dentro y le da la fuerza centrípeta para girar. En un agujero nada empuja el agua hacia dentro, así que sigue en línea recta por la tangente y se va. No hay ninguna fuerza hacia fuera, solo falta la fuerza hacia dentro.
5¦Bomba de desagüe¦Después del lavado la bomba de desagüe vacía <b>30 L</b> de agua de la cuba en <b>1.5 minutos</b>. Ajusta su caudal en litros por minuto.¦Caudal = volumen ÷ tiempo = 30 ÷ 1.5 = 20 L/min, alrededor de un tercio de litro cada segundo.
6¦Carga desequilibrada¦Todas las toallas mojadas se amontonan en <b>un lado</b> del tambor antes del centrifugado. ¿Por qué tiembla la lavadora y qué mantiene el temblor bajo control?¦Las toallas amontonadas giran fuera del centro, así que el tambor debe tirar de ellas hacia dentro con una fuerza grande que va girando con el tambor, y toda la cuba se sacude en círculo. Los amortiguadores absorben el movimiento, y la lavadora baja la velocidad o voltea la carga para repartirla.
`);
LABELS('es', `
water in¦entrada de agua
detergent¦detergente
heater¦resistencia
drum¦tambor
door lock¦cierre de la puerta
motor¦motor
belt¦correa
holes¦agujeros
tub¦cuba
drain pump¦bomba de desagüe
hose¦manguera
towels¦toallas
shock absorber¦amortiguador
fill¦llenado
wash¦lavado
rinse¦aclarado
spin¦centrifugado
drain¦desagüe
energy (kJ)¦energía (kJ)
time (min)¦tiempo (min)
acceleration (g)¦aceleración (g)
flow rate (L/min)¦caudal (L/min)
A centrifugal force throws it outward¦Una fuerza centrífuga la lanza afuera
Nothing pushes it in: it moves straight¦Nada la empuja adentro: sigue recta
The heater boils it off the clothes¦La resistencia la hace hervir
The pump sucks it out of the clothes¦La bomba la chupa de la ropa
Weak motor; fit a stronger motor¦Motor débil; poner uno más fuerte
Hot water; wash colder¦Agua caliente; lavar más frío
Off-centre load; dampers, slower spin¦Carga descentrada; amortiguar, frenar
Door not shut; the door lock¦Puerta abierta; el cierre de la puerta
`);
