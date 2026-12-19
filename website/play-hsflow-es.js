/* High-school game hsflow (topic H21): play-screen text in Spanish. */
PLAY('es', `
@hsflow
h¦Mantén A × v igual a lo largo de todo el tubo. Con diámetros, eleva la razón al cuadrado. 1 cm² = 0.0001 m² y 1 m³ = 1000 L.
1¦Presión del buzo¦Un buzo nada <b>12 m</b> bajo la superficie de un lago. La presión del aire en la superficie es <b>100 kPa</b> y el agua tiene densidad <b>1000 kg/m³</b>. ¿Cuál es la presión total sobre el buzo?¦P = P₀ + ρgh = 100 kPa + 1000 × 10 × 12 Pa = 100 kPa + 120 kPa = 220 kPa.
2¦Tramo estrecho¦El agua fluye a <b>2 m/s</b> por un tubo de sección <b>12 cm²</b>. El tubo se estrecha a <b>4 cm²</b>. ¿Con qué rapidez se mueve el agua en la parte estrecha?¦A₁v₁ = A₂v₂, así que v₂ = 12 × 2 ÷ 4 = 6 m/s. Cada segundo pasa el mismo volumen, así que un tramo 3 veces menor necesita agua 3 veces más rápida.
3¦Boquilla de jardín¦El agua fluye por una manguera de jardín de diámetro <b>2 cm</b> a <b>1.5 m/s</b>. Al extremo se coloca una boquilla de diámetro <b>1 cm</b>. ¿Con qué rapidez se mueve el agua en la boquilla?¦Área ∝ d², así que la mitad del diámetro da la cuarta parte del área y 4 veces la rapidez: 1.5 × 4 = 6 m/s.
4¦Llena el tanque¦Un tubo de sección <b>20 cm²</b> lleva agua a <b>2.5 m/s</b> a un tanque vacío de <b>1200 L</b>. ¿Cuánto tarda en llenarse el tanque?¦Q = Av = 0.002 m² × 2.5 m/s = 0.005 m³/s = 5 L/s, así que t = 1200 ÷ 5 = 240 s (4 minutos).
5¦Medidor Venturi¦El agua fluye a <b>2 m/s</b> en la parte ancha de un medidor Venturi y a <b>4 m/s</b> en su garganta estrecha. ¿Cuál es la diferencia de altura del agua en los dos tubos manométricos?¦ΔP = ½ρ(v₂² − v₁²) = ½ × 1000 × (16 − 4) = 6000 Pa, y Δh = ΔP ÷ ρg = 6000 ÷ 10000 = 0.6 m = 60 cm.
6¦Tanque con fuga¦Un tanque tiene un pequeño agujero <b>5 m</b> por debajo de la superficie del agua. ¿Con qué rapidez sale el agua por el agujero? Con la rapidez correcta el chorro cae en el cubo.¦Torricelli: v = √(2gh) = √(2 × 10 × 5) = √100 = 10 m/s, la misma rapidez que gana una piedra al caer 5 m.
`);
LABELS('es', `
pressure (kPa)¦presión (kPa)
speed (m/s)¦rapidez (m/s)
time (s)¦tiempo (s)
`);
