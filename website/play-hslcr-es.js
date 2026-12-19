/* High-school physics game hslcr (H23, alternating current and LCR circuits): play-screen text in Spanish. */
PLAY('es', `
@hslcr
h¦Pasa μF, pF y μH a F y H antes de poner los números. Calcula primero X_L y X_C, réstalos y usa el triángulo de impedancia (R en horizontal, X_L − X_C hacia arriba, Z por la hipotenusa).
1¦Valor eficaz de la red¦La red eléctrica de casa oscila entre <b>+311 V</b> y <b>−311 V</b>. ¿Cuál es su <b>tensión eficaz (rms)</b>, el valor que figura en el contador?¦V_rms = V₀ ÷ √2 = 311 ÷ 1.414 ≈ 220 V. Multiplicar por √2 daría 440 V, y tomar la mitad del pico daría 155.5 V, que no es el promedio correcto.
2¦Reactancia de la bobina¦Una bobina de <b>0.5 H</b> se conecta a la red de <b>50 Hz</b>. ¿Cuál es su <b>reactancia inductiva</b>? (Usa π ≈ 3.14.)¦X_L = 2πfL = 2 × 3.14 × 50 × 0.5 = 157 Ω. Al duplicar la frecuencia, X_L se duplicaría hasta 314 Ω.
3¦Reactancia del condensador¦Un condensador de <b>1 μF</b> se conecta a una fuente de <b>1 kHz</b>. ¿Cuál es su <b>reactancia capacitiva</b>?¦X_C = 1 ÷ (2πfC) = 1 ÷ (2 × 3.14 × 1000 × 0.000001) ≈ 159 Ω. Si olvidas dividir obtienes 0.0063 Ω, y si omites 2π obtienes 1000 Ω.
4¦Impedancia y corriente¦Un circuito en serie a <b>220 V</b> tiene R = <b>66 Ω</b>, X_L = <b>150 Ω</b> y X_C = <b>62 Ω</b>. ¿Qué <b>corriente</b> circula?¦X_L − X_C = 150 − 62 = 88 Ω, así que Z = √(66² + 88²) = √12100 = 110 Ω. I = V ÷ Z = 220 ÷ 110 = 2 A.
5¦Sintoniza la radio¦El circuito de sintonía de una radio tiene una bobina de <b>250 μH</b> y un condensador de <b>100 pF</b>. ¿Qué <b>frecuencia</b> capta? (Usa π² ≈ 10.)¦LC = 0.00025 × 0.0000000001 = 2.5 × 10⁻¹⁴, así que 4π²LC = 40 × 2.5 × 10⁻¹⁴ = 10⁻¹². f = 1 ÷ √(10⁻¹²) = 1000000 Hz = 1000 kHz. A esta frecuencia X_L = X_C y la emisora se oye más fuerte.
6¦Factor de potencia¦El circuito de la ronda 4 (<b>220 V</b>, <b>2 A</b>, R = <b>66 Ω</b>, Z = <b>110 Ω</b>). ¿Qué <b>potencia media</b> consume?¦cos φ = R ÷ Z = 66 ÷ 110 = 0.6, así que P = V_rms I_rms cos φ = 220 × 2 × 0.6 = 264 W. Es lo mismo que I²R = 2² × 66 = 264 W; 220 × 2 = 440 W ignoraría el desfase.
`);
LABELS('es', `
inductive reactance (Ω)¦reactancia inductiva (Ω)
current (A)¦corriente (A)
frequency (kHz)¦frecuencia (kHz)
average power (W)¦potencia media (W)
time¦tiempo
inductive reactance¦reactancia inductiva
impedance triangle¦triángulo de impedancia
antenna¦antena
tuning dial¦dial de sintonía
voltage¦tensión
current¦corriente
average power¦potencia media
`);
