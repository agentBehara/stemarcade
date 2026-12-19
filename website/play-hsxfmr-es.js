/* High-school physics game hsxfmr (H78, transformer tests): play-screen text in Spanish. */
PLAY('es', `
@hsxfmr
h¦Escribe primero las lecturas dadas. El ensayo de vacío (tensión nominal, sin carga) da la pérdida en el núcleo; el ensayo de cortocircuito (corriente nominal, tensión baja) da la pérdida en el cobre, R_eq = P ÷ I² y Z_eq = V ÷ I. El rendimiento es máximo cuando la pérdida en el cobre iguala la pérdida en el núcleo.
1¦Espiras desde la f.e.m.¦El núcleo de un transformador de <b>50 Hz</b> lleva un flujo máximo <b>Φm = 10 mWb</b>. ¿Cuántas espiras necesita el devanado de alta tensión para dar <b>2220 V</b>? Usa <b>E = 4.44 f N Φm</b>.¦N = E ÷ (4.44 f Φm) = 2220 ÷ (4.44 × 50 × 0.01) = 2220 ÷ 2.22 = 1000 espiras. Cada espira aporta 2.22 V, así que un devanado de 222 V en el mismo núcleo solo necesitaría 100 espiras.
2¦¿Qué transformador?¦La barra de un cuadro eléctrico lleva hasta <b>1000 A</b>. Su amperímetro de panel es un medidor de <b>5 A</b>. ¿Qué transformador le permite leer con seguridad la corriente de la barra?¦Un transformador de corriente usa la barra como primario de una sola espira y unas 200 espiras secundarias en un núcleo de anillo, así que el medidor lleva 1000 ÷ 200 = 5 A y queda aislado de la barra. Un TT mide tensión, un autotransformador (Variac) ajusta la tensión con un único devanado compartido y un transformador de aislamiento da una tensión 1 : 1 con devanados separados.
3¦Corriente de vacío¦En vacío el primario absorbe <b>I₀ = 2.5 A</b> con factor de potencia <b>cos φ₀ = 0.28</b>. Ajusta su componente magnetizante <b>I_m</b>.¦sen φ₀ = √(1 − 0.28²) = 0.96, así que I_m = I₀ sen φ₀ = 2.5 × 0.96 = 2.4 A. La componente de pérdidas en el núcleo I_c = I₀ cos φ₀ = 2.5 × 0.28 = 0.7 A está en fase con V₁; I_m va 90° por detrás de V₁ y crea el flujo.
4¦Ensayo de vacío¦Personal de ensayo capacitado deja abierto el devanado de AT y aplica los <b>200 V</b> nominales al devanado de BT. Los instrumentos marcan <b>200 V</b>, <b>1.5 A</b> y <b>75 W</b>. ¿Qué mide el vatímetro con sus <b>75 W</b>?¦Con el secundario abierto solo circula la pequeña corriente de vacío, así que la pérdida en el cobre I₀²R es despreciable. La tensión nominal da el flujo normal de trabajo, así que los 75 W son la pérdida en el núcleo (histéresis y corrientes de Foucault), que se mantiene casi igual con cualquier carga.
5¦Ensayo de cortocircuito¦Ahora el devanado de BT se pone en cortocircuito y se sube una tensión reducida en el lado de AT hasta que circula la corriente nominal. Los instrumentos marcan <b>100 V</b>, <b>5 A</b> y <b>300 W</b>. Ajusta la reactancia de dispersión equivalente <b>X_eq</b>, referida al lado de AT.¦R_eq = P ÷ I² = 300 ÷ 5² = 12 Ω y Z_eq = V ÷ I = 100 ÷ 5 = 20 Ω, así que X_eq = √(Z_eq² − R_eq²) = √(400 − 144) = 16 Ω. Solo hace falta el 5 % de la tensión nominal, así que el flujo y la pérdida en el núcleo son mínimos y los 300 W son la pérdida en el cobre a plena carga.
6¦Rendimiento máximo¦El mismo transformador de <b>10 kVA</b> tiene una pérdida en el núcleo de <b>75 W</b> (ensayo de vacío) y una pérdida en el cobre a plena carga de <b>300 W</b> (ensayo de cortocircuito). ¿Con qué carga, en kVA, es máximo su rendimiento?¦El rendimiento es máximo cuando pérdida en el cobre = pérdida en el núcleo: x² × 300 = 75, así que x = √(75 ÷ 300) = 0.5, es decir 0.5 × 10 = 5 kVA. Con factor de potencia 0.8 eso da η = 4000 ÷ (4000 + 75 + 75) ≈ 96.4 %.
7¦Regulación de tensión¦Según el ensayo de cortocircuito, a plena carga la caída resistiva es el <b>3 %</b> y la caída por reactancia de dispersión es el <b>4 %</b> de la tensión nominal. Estima la regulación a plena carga con factor de potencia <b>0.8 inductivo</b>.¦Regulación ≈ ε_r cos φ + ε_x sen φ = 3 × 0.8 + 4 × 0.6 = 2.4 + 2.4 = 4.8 %. 5.0 % es solo la caída de impedancia √(3² + 4²), 7.0 % ignora el factor de potencia y 0 % usa el signo menos que corresponde a una carga capacitiva.
8¦Ensayo de polaridad¦Un técnico une <b>H1</b> con <b>X1</b> de un transformador de <b>2000/200 V</b> y aplica <b>200 V</b> al devanado de AT. El voltímetro entre <b>H2</b> y <b>X2</b> marca <b>180 V</b>. ¿Qué indica esto?¦El devanado de BT da 200 ÷ 10 = 20 V. El voltímetro marca 200 − 20 = 180 V, así que las dos tensiones se oponen: polaridad sustractiva, con H1 y X1 de la misma polaridad en todo instante. Con polaridad aditiva marcaría 200 + 20 = 220 V.
`);
LABELS('es', `
one drawn line ≈ 50 turns¦una línea dibujada ≈ 50 espiras
open¦abierto
shorted¦en cortocircuito
equivalent circuit, referred to HV¦circuito equivalente, referido a AT
load: 1 kVA per lamp¦carga: 1 kVA por lámpara
voltage drops drawn 8× larger¦caídas de tensión dibujadas 8× mayores
HV turns N¦espiras de AT N
magnetising current I_m (A)¦corriente magnetizante I_m (A)
leakage reactance X_eq (Ω)¦reactancia de dispersión X_eq (Ω)
load for highest η (kVA)¦carga para η máximo (kVA)
Autotransformer (Variac)¦Autotransformador (Variac)
Current transformer (CT)¦Transformador de corriente (TC)
Voltage transformer (VT)¦Transformador de tensión (TT)
Isolation transformer¦Transformador de aislamiento
Full-load copper loss¦Pérdida en el cobre a plena carga
Core (iron) loss¦Pérdida en el núcleo (hierro)
Power delivered to a load¦Potencia entregada a una carga
Total losses at full load¦Pérdidas totales a plena carga
Additive polarity¦Polaridad aditiva
Subtractive polarity¦Polaridad sustractiva
A short between the windings¦Un cortocircuito entre devanados
The turns ratio is 9 : 1¦La relación de espiras es 9 : 1
`);
