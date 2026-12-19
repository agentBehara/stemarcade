/* Real-world game hslaunch (H69, Launch Day): play-screen text in Spanish. */
PLAY('es', `
@hslaunch
h¦El empuje es el gas expulsado cada segundo por su velocidad. Solo la fuerza que sobra tras el peso acelera el cohete. En órbita la gravedad es la fuerza centrípeta; para escapar, la energía cinética debe anular la energía potencial negativa.
1¦Empuje del motor¦A plena potencia los motores expulsan <b>2500 kg</b> de gas cada segundo con una velocidad de escape de <b>3000 m/s</b>. Ajusta el empuje <b>F = ṁ vₑ</b>, en MN.¦F = ṁ vₑ = 2500 kg/s × 3000 m/s = 7 500 000 N = 7.5 MN: el empujón de vuelta por lanzar 2.5 toneladas de gas hacia abajo cada segundo.
2¦¿Despegará?¦El cohete tiene una masa de <b>600 toneladas</b>, así que su peso es <b>6 MN</b>. Los motores dan <b>7.5 MN</b> de empuje. ¿Despegará?¦El empuje de 7.5 MN es mayor que el peso de 6 MN, así que la fuerza neta es 7.5 − 6 = 1.5 MN hacia arriba y el cohete sube. El empuje solo tiene que superar al peso, no duplicarlo, y un cohete no necesita alas.
3¦Aceleración al despegar¦Empuje <b>7.5 MN</b>, peso <b>6.0 MN</b>, masa <b>600 000 kg</b>. Ajusta la aceleración al despegar, <b>a = (F − mg) ÷ m</b>, en m/s².¦a = (7.5 − 6.0) MN ÷ 600 000 kg = 1 500 000 N ÷ 600 000 kg = 2.5 m/s². Solo la fuerza neta acelera el cohete; al quemarse el combustible, m baja y a crece.
4¦Velocidad orbital¦Rozando la superficie (sin aire), la gravedad <b>g = 10 N/kg</b> es la fuerza centrípeta: <b>v²/R = g</b>. Con <b>R_E = 6.4 × 10⁶ m</b>, ajusta la velocidad orbital en km/s.¦v = √(gR) = √(10 × 6.4 × 10⁶) = √(6.4 × 10⁷) = 8000 m/s = 8.0 km/s: una vuelta a la Tierra en unos 84 minutos.
5¦Velocidad de escape¦Escapar exige <b>½mv² = mgR</b>, así que <b>v_esc = √(2gR)</b> = √2 × v_orbit. Con g = 10 N/kg y R_E = 6.4 × 10⁶ m, ajusta la velocidad de escape en km/s.¦v_esc = √(2 × 10 × 6.4 × 10⁶) = √(1.28 × 10⁸) ≈ 11 314 m/s ≈ 11.3 km/s: √2 ≈ 1.41 veces la velocidad orbital de 8.0 km/s.
6¦¿Ligado o libre?¦En una órbita circular de radio r un satélite tiene <b>K = GMm ÷ 2r</b> y <b>U = −GMm ÷ r</b> (cero muy lejos). Su energía total E = K + U es…¦E = GMm ÷ 2r − GMm ÷ r = −GMm ÷ 2r: negativa. Un total negativo significa que el satélite está ligado; necesita GMm ÷ 2r más de energía para llegar a E = 0 y escapar. E = −K, no +K.
`);
LABELS('es', `
thrust¦empuje
weight¦peso
orbit¦órbita
escape¦escape
first 60 minutes¦primeros 60 minutos
thrust (MN)¦empuje (MN)
acceleration (m/s²)¦aceleración (m/s²)
speed (km/s)¦velocidad (km/s)
Yes: thrust > weight, net 1.5 MN up¦Sí: empuje > peso, neta 1.5 MN arriba
No: thrust must be double the weight¦No: el empuje debe duplicar el peso
No: it needs wings to rise¦No: necesita alas para subir
Only if it burns its fuel faster¦Solo si quema el combustible más rápido
Negative: it is bound to Earth¦Negativa: está ligado a la Tierra
Zero: it just floats there¦Cero: solo flota allí
Positive: it moves very fast¦Positiva: se mueve muy rápido
Equal to its kinetic energy¦Igual a su energía cinética
`);
