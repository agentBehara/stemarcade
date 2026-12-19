/* High-school physics game hsrelativity (H112, relativity evidence): play-screen text in Spanish. Unreviewed translations. */
PLAY('es', `
@hsrelativity
h¦Para γ, eleva v/c al cuadrado, réstalo de 1, saca la raíz cuadrada y divide 1 entre ella. Con números muy grandes o muy pequeños, multiplica los números de delante y suma las potencias de diez.
1¦Factor de Lorentz¦Un cohete pasa junto a la Tierra a <b>v = 0.6c</b>, el 60% de la velocidad de la luz. Vistos desde la Tierra, sus relojes van lentos según el <b>factor de Lorentz γ = 1/√(1 − v²/c²)</b>. Ajusta γ con precisión de 0.01.¦v²/c² = 0.6² = 0.36, así que 1 − 0.36 = 0.64 y √0.64 = 0.8. Entonces γ = 1 ÷ 0.8 = 1.25: cada segundo en el cohete dura 1.25 s según los relojes de la Tierra.
2¦Un reloj en movimiento¦El cohete (<b>v = 0.6c</b>, <b>γ = 1.25</b>) lleva una lámpara que destella una vez cada <b>10 s</b> según el reloj de la astronauta. ¿Cuánto tiempo pasa entre dos destellos según los relojes de la Tierra?¦Δt = γΔt₀ = 1.25 × 10 s = 12.5 s. La astronauta no nota nada raro: para ella la lámpara destella cada 10 s; solo discrepan los relojes junto a los que pasa.
3¦El GPS necesita la relatividad¦El reloj de un satélite GPS pierde <b>7 μs</b> al día por su velocidad (relatividad especial) y gana <b>45 μs</b> al día por la gravedad más débil allá arriba (relatividad general): <b>38 μs</b> de adelanto cada día. Las señales de radio viajan a <b>c = 3 × 10⁸ m/s</b>. Si nadie lo corrigiera, ¿cuánto se desviarían las posiciones en un día? Ajústalo con precisión de 0.1 km.¦Ganancia neta = 45 − 7 = 38 μs = 38 × 10⁻⁶ s. Error = c × Δt = 3 × 10⁸ × 38 × 10⁻⁶ = 11 400 m ≈ 11.4 km. Por eso los relojes de los satélites se ajustan para ir un poco lentos antes del lanzamiento.
4¦Luz de estrellas desviada¦La teoría de Einstein dice que la luz de una estrella que pasa rozando el Sol se desvía <b>θ = 4GM/(c²R)</b>. Usa <b>G = 6.67 × 10⁻¹¹</b>, <b>M = 2 × 10³⁰ kg</b>, <b>c = 3 × 10⁸ m/s</b>, <b>R = 7 × 10⁸ m</b> y 1 radián = 206 265″ (segundos de arco). ¿Cuál es la desviación?¦θ = 4 × 6.67 × 10⁻¹¹ × 2 × 10³⁰ ÷ (9 × 10¹⁶ × 7 × 10⁸) = 5.34 × 10²⁰ ÷ 6.3 × 10²⁵ ≈ 8.47 × 10⁻⁶ rad, y 8.47 × 10⁻⁶ × 206 265 ≈ 1.75″. Tratar la luz como partículas que caen da solo la mitad, 0.87″; las mediciones del eclipse de 1919 coincidieron con Einstein.
5¦Ondas en el espacio¦Dos agujeros negros se fusionan muy lejos y emiten una onda gravitacional. En un detector con brazos de <b>L = 4 km</b>, la deformación de la onda es <b>h = 10⁻²¹</b>, y cambia la longitud de cada brazo en <b>ΔL = hL</b>. Ajusta ΔL en unidades de 10⁻¹⁸ m.¦L = 4 km = 4000 m, así que ΔL = hL = 10⁻²¹ × 4000 = 4 × 10⁻¹⁸ m, cientos de veces menor que un protón. Hacen falta láseres que recorren los brazos muchas veces para notarlo.
6¦Un agujero negro estelar¦Una estrella colapsa en un agujero negro de <b>10 masas solares</b>: <b>M = 10 × 2 × 10³⁰ kg = 2 × 10³¹ kg</b>. Usa <b>G = 6.67 × 10⁻¹¹</b> N·m²/kg² y <b>c = 3 × 10⁸ m/s</b>. Ajusta el radio de su horizonte de sucesos, <b>r = 2GM/c²</b>, al km más cercano.¦r = 2 × 6.67 × 10⁻¹¹ × 2 × 10³¹ ÷ (3 × 10⁸)² = 2.668 × 10²¹ ÷ (9 × 10¹⁶) ≈ 29 600 m ≈ 30 km. El radio crece al mismo ritmo que la masa: 10 veces la masa, 10 veces el radio.
7¦¿"Demostrada"?¦Los relojes lentos en cohetes y satélites rápidos, la luz de estrellas desviada, las ondas gravitacionales y las imágenes de agujeros negros coinciden con la relatividad. La gente dice que la relatividad está <b>"demostrada"</b>. ¿Qué significa eso en ciencia?¦Una teoría científica nunca se demuestra como un teorema de matemáticas. La relatividad ha superado todas las pruebas hasta ahora, así que está muy confirmada, pero cada prueba nueva y más precisa podría mostrar dónde hay que cambiarla, igual que la relatividad perfeccionó las leyes de Newton.
8¦Horizonte de sucesos¦El gas de una estrella cae en espiral hacia un agujero negro y brilla en un disco caliente. Alrededor del agujero negro hay una esfera en <b>r = 2GM/c²</b> llamada <b>horizonte de sucesos</b>. ¿Qué es?¦El horizonte de sucesos no está hecho de nada: es la frontera en r = 2GM/c² donde la velocidad de escape llega a c. La luz enviada hacia fuera desde dentro no puede salir, así que nada de dentro puede verse nunca. El disco brillante está fuera del horizonte.
`);
LABELS('es', `
Lorentz factor γ¦factor de Lorentz γ
Earth time (s)¦tiempo en la Tierra (s)
position error (km)¦error de posición (km)
arm change ΔL (× 10⁻¹⁸ m)¦cambio del brazo ΔL (× 10⁻¹⁸ m)
radius (km)¦radio (km)
Certain forever: no test could change it¦Segura para siempre: ninguna prueba la cambiaría
Strongly confirmed, yet still open to testing¦Muy confirmada, pero aún abierta a pruebas
True because a famous scientist said so¦Cierta porque lo dijo un científico famoso
An idea that has never been tested¦Una idea que nunca se ha puesto a prueba
A solid surface that gas crashes into¦Una superficie sólida contra la que choca el gas
The hot glowing disc of gas around it¦El disco de gas caliente y brillante a su alrededor
The place where gravity suddenly stops¦El lugar donde la gravedad se detiene de golpe
The boundary inside which not even light can escape¦La frontera de cuyo interior ni la luz puede escapar
`);
