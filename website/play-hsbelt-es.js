/* Real-world game hsbelt (H74, belt drives and gears): play-screen text in Spanish. */
PLAY('es', `
@hsbelt
h¦Las velocidades van en razón inversa a los diámetros (correas) o a los dientes (engranajes). El deslizamiento quita s % a la velocidad conducida. Cada engrane invierte el sentido. En e^(μθ) el ángulo debe ir en radianes: 180° = π. La potencia usa la diferencia T₁ − T₂.
1¦Correa sin deslizamiento¦Una polea de motor de <b>150 mm</b> de diámetro gira a <b>1440 rpm</b> y mueve una polea de <b>450 mm</b> mediante una correa plana que no desliza. Ajusta la velocidad N₂ de la polea conducida.¦Sin deslizamiento ambas llantas se mueven a la velocidad de la correa, así que N₁d₁ = N₂d₂: N₂ = 1440 × 150 ÷ 450 = 1440 ÷ 3 = 480 rpm. La polea más grande gira más despacio.
2¦Correa con deslizamiento¦La misma transmisión (<b>150 mm</b> a <b>1440 rpm</b> moviendo <b>450 mm</b>) ahora desliza un <b>2 %</b>. Ajusta la velocidad conducida N₂ = N₁(d₁/d₂)(1 − s/100).¦N₂ = 1440 × (150 ÷ 450) × (1 − 0.02) = 480 × 0.98 = 470.4 rpm. El deslizamiento siempre deja la polea conducida un poco más lenta que las 480 rpm sin deslizamiento.
3¦¿Hacia dónde gira?¦Un engranaje conductor de <b>20 dientes</b> gira en sentido horario. Mueve un engranaje de <b>60 dientes</b> a través de un engranaje loco de <b>40 dientes</b> colocado entre ambos. ¿Hacia dónde gira el engranaje conducido?¦Cada engrane invierte el sentido: el conductor gira en sentido horario, el loco en sentido antihorario y el conducido otra vez en sentido horario. El tamaño del loco no cambia ni el sentido ni la relación total.
4¦Tren de engranajes simple¦El conductor de <b>20 dientes</b> gira a <b>900 rpm</b> y mueve un engranaje loco de <b>40 dientes</b>, que mueve un engranaje de <b>60 dientes</b>. Ajusta la velocidad del engranaje conducido.¦N₁T₁ = N₂T₂ a lo largo del tren: el loco gira a 900 × 20 ÷ 40 = 450 rpm y el conducido a 450 × 40 ÷ 60 = 300 rpm. El loco se cancela: 900 × 20 ÷ 60 = 300 rpm.
5¦Tren de engranajes compuesto¦El engranaje A (<b>20 dientes</b>, <b>1200 rpm</b>) mueve el engranaje B (<b>60 dientes</b>). El engranaje C (<b>25 dientes</b>) está fijo en el mismo eje que B y mueve el engranaje D (<b>50 dientes</b>). Ajusta la velocidad de D.¦Valor del tren = producto de los dientes conductores ÷ producto de los dientes conducidos = (20 × 25) ÷ (60 × 50) = 500 ÷ 3000 = 1/6, así que N_D = 1200 ÷ 6 = 200 rpm. B y C comparten eje, así que ambos giran a 1200 × 20 ÷ 60 = 400 rpm.
6¦Relación de tensiones¦Una correa plana abraza <b>180°</b> de una polea con coeficiente de rozamiento <b>μ = 0.3</b>. El ramal flojo tira con <b>T₂ = 400 N</b>. Usando T₁/T₂ = e^(μθ) con θ en radianes, ajusta la tensión del ramal tenso T₁ a los 10 N más cercanos.¦θ = 180° = π rad, así que μθ = 0.3π ≈ 0.942 y e^(0.3π) ≈ 2.566. T₁ = 400 × 2.566 ≈ 1026 N, unos 1030 N. Poner θ en grados daría una respuesta imposible.
7¦Potencia transmitida¦El ramal tenso de una correa tira con <b>T₁ = 1000 N</b>, el flojo con <b>T₂ = 400 N</b>, y la correa avanza a <b>v = 10 m/s</b>. Ajusta la potencia transmitida P = (T₁ − T₂)v, en kW.¦P = (1000 − 400) × 10 = 600 × 10 = 6000 W = 6 kW. Solo la diferencia de tensiones hace girar la polea; usar solo T₁ daría 10 kW.
8¦Velocidad de máxima potencia¦Una correa soporta como máximo <b>T_max = 2400 N</b> y tiene una masa de <b>0.8 kg</b> por metro, así que su tensión centrífuga es T_c = mv². ¿A qué velocidad de la correa transmite la máxima potencia?¦La potencia es máxima cuando T_c = T_max ÷ 3: 0.8v² = 800, así que v² = 1000 y v = √1000 ≈ 31.6 m/s. A 54.8 m/s los 2400 N enteros serían tensión centrífuga y la correa no transmitiría nada.
`);
LABELS('es', `
driver¦conductor
driven¦conducido
idler¦loco
slack side¦ramal flojo
tight side¦ramal tenso
driven speed (rpm)¦velocidad conducida (rpm)
tight-side tension (N)¦tensión del ramal tenso (N)
power (kW)¦potencia (kW)
Anticlockwise, opposite to the driver¦Antihorario, al revés que el conductor
Clockwise, the same as the driver¦Horario, igual que el conductor
It depends on the idler size¦Depende del tamaño del loco
It depends on the driven gear size¦Depende del tamaño del conducido
`);
