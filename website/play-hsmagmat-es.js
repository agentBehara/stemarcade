/* Compass Lab (hsmagmat): play-screen text in Spanish. */
PLAY('es', `
@hsmagmat
h¦μ₀/4π = 10⁻⁷ T m/A. Pasa los cm a m y los cm² a m² antes de usar las fórmulas. La aguja está más a gusto (U mínima) cuando apunta a lo largo del campo; el par es máximo cuando está a 90°.
1¦¿Eje o ecuador?¦Un imán de barra corto tiene un momento de <b>0.5 A m²</b>. La brújula <b>A</b> está en su eje y la brújula <b>B</b> en su ecuador, cada una a <b>10 cm</b> del centro. El campo en A es <b>100 μT</b>. ¿Cuál es el campo en B?¦En el eje B = 10⁻⁷ × 2 × 0.5 ÷ 0.1³ = 100 μT, pero en el ecuador falta el factor 2: B = 10⁻⁷ × 0.5 ÷ 0.1³ = 50 μT, la mitad, y apunta de N a S, en sentido opuesto a m.
2¦La bobina como imán¦Una bobina rectangular plana de <b>50 vueltas</b>, de <b>20 cm × 10 cm</b>, lleva una corriente de <b>2 A</b>. Ajusta la flecha al <b>momento magnético</b> m = NIA de la bobina.¦A = 0.2 × 0.1 = 0.02 m², así que m = N I A = 50 × 2 × 0.02 = 2 A m², apuntando hacia arriba, fuera de la bobina (regla de la mano derecha). Un imán de barra con intensidad de polo 10 A m y longitud 0.2 m tiene el mismo momento.
3¦Par de giro¦Un imán de momento <b>2 A m²</b> está a <b>30°</b> de un campo uniforme de <b>0.4 T</b>. Ajusta el tamaño del <b>par</b> τ = mB sin θ que lo gira hacia el campo.¦τ = m B sin θ = 2 × 0.4 × sin 30° = 2 × 0.4 × 0.5 = 0.4 N m. A 90° sería el mayor, 0.8 N m, y a 0° sería cero.
4¦El ángulo más estable¦Una aguja de momento <b>3 A m²</b> está en un campo de <b>0.2 T</b>, con U = −mB cos θ. ¿En qué ángulo es <b>más estable</b>, y cuánto <b>trabajo</b> hace falta para girarla desde ese ángulo hasta <b>θ = 180°</b>?¦mB = 3 × 0.2 = 0.6 J. U es mínima en θ = 0° (U = −0.6 J) y máxima en 180° (U = +0.6 J), así que W = 0.6 − (−0.6) = 1.2 J = 2mB. A 90° U = 0, pero un pequeño empujón hace que la aguja vuelva hacia 0°.
5¦Ángulo de inclinación¦En un lugar del hemisferio norte, el campo terrestre tiene una componente horizontal <b>B_H = 20 μT</b> y una componente vertical <b>B_V = 34.6 μT</b>. Usando tan δ = B_V ÷ B_H, ¿qué <b>ángulo de inclinación δ</b> marcará la aguja de inclinación?¦tan δ = 34.6 ÷ 20 = 1.73 = √3, así que δ = 60°. El campo total es B = B_H ÷ cos δ = 20 ÷ 0.5 = 40 μT, y B sin δ = 40 × 0.866 = 34.6 μT lo confirma. Intercambiar las dos componentes daría 30°.
6¦¿Repelido o atraído?¦Pequeñas muestras de <b>bismuto</b>, <b>aluminio</b> y <b>níquel</b> cuelgan justo encima de polos magnéticos fuertes idénticos. ¿Cuál es <b>repelida débilmente</b> y cuál es <b>atraída con fuerza</b>?¦El bismuto es diamagnético, como el cobre y el agua: el campo crea pequeños momentos opuestos, así que es empujado débilmente. El aluminio es paramagnético y solo se atrae débilmente, mientras que el níquel es ferromagnético como el hierro y el cobalto: sus dominios se alinean y es atraído con fuerza.
`);
LABELS('es', `
magnetic moment (A m²)¦momento magnético (A m²)
torque (N m)¦par (N m)
turns¦vueltas
dip circle¦círculo de inclinación
horizontal¦horizontal
bismuth¦bismuto
aluminium¦aluminio
nickel¦níquel
Repelled: nickel · Attracted: bismuth¦Repelido: níquel · Atraído: bismuto
Repelled: bismuth · Attracted: nickel¦Repelido: bismuto · Atraído: níquel
Repelled: aluminium · Attracted: nickel¦Repelido: aluminio · Atraído: níquel
Repelled: bismuth · Attracted: aluminium¦Repelido: bismuto · Atraído: aluminio
`);
