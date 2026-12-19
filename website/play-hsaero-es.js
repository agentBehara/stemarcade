/* Real-world game hsaero (H96, aircraft forces): play-screen text in Spanish. */
PLAY('es', `
@hsaero
h¦Eleva primero la velocidad al cuadrado y luego multiplica por ½, ρ, el área y el coeficiente. En vuelo nivelado iguala la sustentación al peso (mg). El empuje usa la velocidad que gana el aire. La sustentación y la resistencia forman un ángulo recto, así que se combinan con Pitágoras.
1¦Sustentación al despegar¦Un reactor ligero corre por la pista a <b>v = 50 m/s</b>. Sus alas tienen un área <b>S = 20 m²</b>, los flaps dan <b>C_L = 1.2</b> y la densidad del aire es <b>ρ = 1.2 kg/m³</b>. Ajusta la sustentación <b>L = ½ρv²SC_L</b>, en kN.¦L = ½ρv²SC_L = 0.5 × 1.2 × 50² × 20 × 1.2 = 0.5 × 1.2 × 2500 × 20 × 1.2 = 36 000 N = 36 kN. Si olvidas elevar la velocidad al cuadrado obtendrías solo 0.72 kN.
2¦Coeficiente de sustentación en crucero¦El mismo reactor tiene una masa de <b>3000 kg</b> y vuela nivelado a <b>v = 100 m/s</b> (ρ = 1.2 kg/m³, S = 20 m², g = 10 m/s²). En vuelo nivelado la sustentación es igual al peso. Ajusta el coeficiente de sustentación C_L que necesita.¦W = mg = 3000 × 10 = 30 000 N. ½ρv²S = 0.5 × 1.2 × 100² × 20 = 120 000 N, así que C_L = 30 000 ÷ 120 000 = 0.25. Volando rápido, el ala solo necesita un ángulo de ataque pequeño.
3¦Resistencia al doble de velocidad¦El reactor vuela en crucero a <b>100 m/s</b> con un coeficiente de resistencia <b>C_D = 0.025</b> referido a su área alar <b>A = 20 m²</b> (ρ = 1.2 kg/m³), y su resistencia es <b>F_D = ½ρC_D A v²</b>. El piloto duplica la velocidad hasta <b>200 m/s</b>. ¿Cuál es ahora la resistencia, y por qué?¦A 100 m/s, F_D = 0.5 × 1.2 × 0.025 × 20 × 100² = 3000 N = 3 kN. A 200 m/s, v² = 40 000 = 4 × 10 000, así que F_D = 4 × 3 kN = 12 kN. Cada segundo se aparta el doble de aire, y cada porción se empuja el doble de rápido.
4¦Empuje del reactor¦En la carrera de despegue a <b>50 m/s</b>, el motor traga <b>20 kg</b> de aire cada segundo y lo expulsa a <b>450 m/s</b>. Ajusta el empuje <b>T = ṁ(v_e − v₀)</b>, en kN.¦T = 20 × (450 − 50) = 20 × 400 = 8000 N = 8 kN. Solo cuenta la velocidad que añade el motor: usar solo 450 m/s daría 9 kN.
5¦Fuerza total sobre el ala¦En un túnel de viento escolar, un ala de maqueta muy inclinada recibe una <b>sustentación de 24 N</b> hacia arriba y una <b>resistencia de 7 N</b> hacia atrás. Ajusta el tamaño de la fuerza total del aire <b>R = √(L² + D²)</b>, en N.¦R = √(24² + 7²) = √(576 + 49) = √625 = 25 N. La sustentación y la resistencia forman un ángulo recto, así que se combinan por Pitágoras; sumarlas sin más daría, por error, 31 N.
6¦Área del ala delta¦Un pequeño ultraligero de ala delta tiene un ala triangular de envergadura <b>b = 10 m</b> y longitud de raíz <b>h = 5 m</b> desde el morro hasta el borde de salida. Ajusta el área del ala <b>½bh</b>, en m².¦Área = ½ × b × h = 0.5 × 10 × 5 = 25 m². Si olvidas el ½ obtendrías 50 m², el rectángulo que rodea al triángulo.
7¦Volumen de la cabina¦La cabina del reactor es casi un cilindro de radio <b>r = 1 m</b> y longitud <b>L = 10 m</b>. Ajusta su volumen <b>πr²L</b>, en m³ (π ≈ 3.14).¦V = πr²L = 3.14 × 1² × 10 = 31.4 m³. El aire acondicionado debe mantener todo este aire fresco y presurizado; usar el diámetro de 2 m en lugar del radio daría 4 veces demasiado.
8¦Sube el morro¦El piloto levanta el morro poco a poco, de modo que el ala encuentra el aire con un <b>ángulo de ataque</b> mayor. ¿Qué le pasa a la sustentación?¦Inclinar más el ala desvía más aire hacia abajo, así que la sustentación crece, más o menos al ritmo del ángulo, hasta unos 15°. Más allá, el aire ya no puede seguir la superficie superior curva: se desprende en remolinos y la sustentación cae de golpe. Eso es la pérdida.
`);
LABELS('es', `
lift (kN)¦sustentación (kN)
lift coefficient C_L¦coeficiente de sustentación C_L
thrust (kN)¦empuje (kN)
resultant force (N)¦fuerza resultante (N)
wing area (m²)¦área del ala (m²)
volume (m³)¦volumen (m³)
6 kN: drag grows in step with the speed¦6 kN: la resistencia crece al mismo ritmo que la velocidad
12 kN: drag grows with v², and 2² = 4¦12 kN: la resistencia crece con v², y 2² = 4
3 kN: C_D is unchanged, so the drag is too¦3 kN: C_D no cambia, así que la resistencia tampoco
24 kN: drag grows with v³, and 2³ = 8¦24 kN: la resistencia crece con v³, y 2³ = 8
Lift falls at every angle¦La sustentación baja con cualquier ángulo
Lift rises, until the wing stalls¦La sustentación sube, hasta que el ala entra en pérdida
Lift rises at any angle, without limit¦La sustentación sube con cualquier ángulo, sin límite
Lift stays the same; only drag rises¦La sustentación no cambia; solo sube la resistencia
`);
