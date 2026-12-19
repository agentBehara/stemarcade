/* Real-world game hspump (H77, pump cavitation and NPSH): play-screen text in Spanish. */
PLAY('es', `
@hspump
h¦Pasa los kPa a Pa (× 1000) antes de dividir entre ρg, y aquí usa g = 9.81 m/s², no 10. zₛ es negativa cuando la bomba está por encima del agua y positiva cuando el agua está por encima de la bomba.
1¦¿Qué es la cavitación?¦Dentro de una bomba, la presión en el <b>ojo del impulsor</b> baja por debajo de la <b>presión de vapor</b> del agua, aunque el agua esté fría. ¿Qué ocurre después?¦Por debajo de su presión de vapor el agua hierve a cualquier temperatura, así que se forman burbujas de vapor en el ojo. Arrastradas a las zonas de mayor presión del impulsor, colapsan en un instante y diminutos chorros golpean el metal: ruido, vibración y picaduras.
2¦Altura de presión¦El agua a <b>50 °C</b> tiene presión de vapor <b>pᵥ = 12.35 kPa</b> y densidad <b>ρ = 988 kg/m³</b>. Con <b>pₐₜₘ = 101.3 kPa</b> y <b>g = 9.81 m/s²</b>, halla la altura de presión (pₐₜₘ − pᵥ)/(ρg), redondeada a 0.1 m.¦pₐₜₘ − pᵥ = 101.3 − 12.35 = 88.95 kPa = 88 950 Pa, y ρg = 988 × 9.81 ≈ 9692 N/m³, así que 88 950 ÷ 9692 ≈ 9.18 m ≈ 9.2 m. Es lo máximo que el aire puede elevar agua a 50 °C antes de que hierva.
3¦Aspiración de agua caliente¦Una bomba eleva agua a <b>70 °C</b> (pᵥ = <b>31.2 kPa</b>, ρ = <b>977.8 kg/m³</b>) desde un depósito abierto. La bomba está <b>1.5 m</b> por encima del agua (zₛ = −1.5 m) y la tubería de aspiración pierde <b>hₗ = 0.6 m</b>. Con pₐₜₘ = 101.3 kPa y g = 9.81 m/s², halla el NPSHₐ redondeado a 0.1 m. La bomba necesita NPSHᵣ = 4.5 m.¦(101.3 − 31.2) kPa = 70 100 Pa y ρg = 977.8 × 9.81 ≈ 9592, así que la altura de presión es 70 100 ÷ 9592 ≈ 7.31 m. NPSHₐ = 7.31 − 1.5 − 0.6 = 5.21 ≈ 5.2 m, que está 0.7 m por encima de NPSHᵣ = 4.5 m.
4¦Margen de seguridad¦Una bomba de riego eleva agua a <b>20 °C</b> (pᵥ = <b>2.34 kPa</b>, ρ = <b>998 kg/m³</b>) desde un canal <b>4.0 m</b> por debajo de ella, con una pérdida por fricción de <b>1.3 m</b>. Su NPSHᵣ es <b>3.6 m</b>. Con pₐₜₘ = 101.3 kPa y g = 9.81 m/s², halla el margen NPSHₐ − NPSHᵣ redondeado a 0.1 m.¦Altura de presión = (101.3 − 2.34) kPa ÷ (998 × 9.81) = 98 960 ÷ 9790 ≈ 10.11 m. NPSHₐ = 10.11 − 4.0 − 1.3 = 4.81 m, así que el margen es 4.81 − 3.6 = 1.21 ≈ 1.2 m (una razón de 4.81 ÷ 3.6 ≈ 1.34): seguro.
5¦Temperatura máxima segura¦Una bomba está <b>2.5 m</b> por encima del agua de un depósito abierto, la pérdida de aspiración es <b>1.0 m</b> y NPSHᵣ = <b>3.0 m</b>. Con los valores de la tabla de vapor mostrados (pₐₜₘ = 101.3 kPa, g = 9.81 m/s²), ¿cuál es la temperatura del agua <b>más alta</b> de estas que aún deja un margen de al menos <b>0.5 m</b>?¦NPSHₐ = (pₐₜₘ − pᵥ)/(ρg) − 2.5 − 1.0. Las alturas de presión son 10.11, 9.18, 7.31 y 3.29 m, que dan NPSHₐ = 6.61, 5.68, 3.81 y −0.21 m. A 70 °C el margen es 3.81 − 3.0 = 0.81 m; a 90 °C el agua herviría en la tubería.
6¦Posición más alta de la bomba¦Una bomba aspira agua a <b>20 °C</b> (pᵥ = 2.34 kPa, ρ = 998 kg/m³) con una pérdida por fricción de <b>1.1 m</b>. Su NPSHᵣ es <b>3.5 m</b> y el proyectista quiere un margen de <b>0.5 m</b>. Con pₐₜₘ = 101.3 kPa y g = 9.81 m/s², ¿a qué altura sobre el agua puede estar la bomba, redondeando a 0.1 m?¦La altura de presión es 98 960 ÷ (998 × 9.81) ≈ 10.11 m. Con la bomba L metros por encima del agua, NPSHₐ = 10.11 − L − 1.1 debe ser al menos 3.5 + 0.5 = 4.0 m, así que L ≤ 10.11 − 1.1 − 4.0 = 5.01 m: unos 5.0 m.
7¦Aspiración en carga¦Agua caliente a <b>90 °C</b> (pᵥ = <b>70.1 kPa</b>, ρ = <b>965.3 kg/m³</b>) alimenta una bomba desde un depósito abierto elevado cuya superficie está <b>4.0 m</b> por encima de la bomba (zₛ = +4.0 m). La pérdida de aspiración es <b>0.9 m</b>. Con pₐₜₘ = 101.3 kPa y g = 9.81 m/s², halla el NPSHₐ redondeado a 0.1 m. La bomba necesita NPSHᵣ = 5.0 m.¦(101.3 − 70.1) kPa = 31 200 Pa y ρg = 965.3 × 9.81 ≈ 9470, así que la altura de presión es solo 31 200 ÷ 9470 ≈ 3.29 m. NPSHₐ = 3.29 + 4.0 − 0.9 = 6.39 ≈ 6.4 m, por encima de 5.0 m. Sin el depósito elevado sería 3.29 − 0.9 = 2.39 m: cavitación.
8¦Detener la cavitación¦Una bomba que eleva agua a <b>50 °C</b> desde un pozo hace un ruido como de grava: su NPSHₐ está por debajo de su NPSHᵣ. ¿Qué cambio <b>aumenta el NPSHₐ</b>?¦NPSHₐ = (pₐₜₘ − pᵥ)/(ρg) + zₛ − hₗ. Bajar la bomba, por ejemplo de 3 m a 1 m sobre el agua, cambia zₛ de −3 a −1 m y suma 2 m. Una tubería más estrecha aumenta hₗ, el agua más caliente aumenta pᵥ, y una bomba más rápida aumenta hₗ y el NPSHᵣ.
`);
LABELS('es', `
pressure head (m)¦altura de presión (m)
available NPSH (m)¦NPSH disponible (m)
margin (m)¦margen (m)
suction lift (m)¦altura de aspiración (m)
Nothing: cool water cannot boil¦Nada: el agua fría no puede hervir
Vapour bubbles form, then collapse¦Se forman burbujas de vapor y colapsan
Bubbles form and float out harmlessly¦Se forman burbujas y salen sin daño
The water freezes onto the blades¦El agua se congela sobre los álabes
Make the pump spin faster¦Hacer girar la bomba más rápido
Use a narrower suction pipe¦Usar un tubo de aspiración más estrecho
Lower the pump nearer the water¦Bajar la bomba más cerca del agua
Warm the water a little¦Calentar un poco el agua
impeller eye¦ojo del impulsor
foot valve¦válvula de pie
path¦recorrido
`);
