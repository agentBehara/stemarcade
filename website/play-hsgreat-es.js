/* High-school physics game hsgreat (H104, four great equations): play-screen text in Spanish. */
PLAY('es', `
@hsgreat
h¦Trata las potencias de diez por separado: multiplica los números de delante y suma los exponentes. Para el hidrógeno, eleva n al cuadrado y luego divide 13.6 entre ese valor; un fotón lleva la diferencia entre dos niveles.
1¦Maxwell predice la luz¦Las ecuaciones de Maxwell dan ondas de campo eléctrico y magnético que viajan a <b>c = 1/√(μ₀ε₀)</b>. Usa <b>μ₀ = 4π × 10⁻⁷</b> T·m/A y <b>ε₀ = 8.85 × 10⁻¹²</b> F/m. Ajusta la velocidad en unidades de 10⁸ m/s.¦μ₀ε₀ = 4π × 10⁻⁷ × 8.85 × 10⁻¹² ≈ 1.11 × 10⁻¹⁷ s²/m², y √(1.11 × 10⁻¹⁷) ≈ 3.34 × 10⁻⁹ s/m, así que c ≈ 1 ÷ (3.34 × 10⁻⁹) ≈ 3.0 × 10⁸ m/s. Es la velocidad medida de la luz, y Maxwell concluyó que la luz es una onda electromagnética.
2¦Sin monopolos magnéticos¦Corta un imán de barra por la mitad y obtienes dos imanes más pequeños, cada uno con un polo N y un polo S: nunca aparece un polo N solo. ¿Cuál de las <b>cuatro ecuaciones de Maxwell</b> lo dice?¦∇·B = 0 dice que el campo magnético no tiene fuentes ni sumideros: toda línea de campo que sale de una región vuelve a entrar en ella, así que las líneas forman lazos cerrados y no hay cargas magnéticas. ∇·E = ρ/ε₀ es la versión eléctrica, donde las líneas sí empiezan en las cargas.
3¦Campos que cambian¦La dinamo de una bicicleta y todo generador de una central funcionan por la <b>ley de Faraday</b>, una de las ecuaciones de Maxwell: <b>∇×E = −∂B/∂t</b>. ¿Qué dice?¦Un campo magnético que cambia con el tiempo crea un campo eléctrico que gira a su alrededor. En un generador gira el imán o la bobina, así que el flujo cambia sin parar y ese campo eléctrico circular empuja una corriente por la bobina. Un imán quieto junto a una bobina quieta no da corriente.
4¦Niveles del hidrógeno¦Al resolver la <b>ecuación de Schrödinger</b> para el átomo de hidrógeno solo salen ciertas energías: <b>Eₙ = −13.6/n² eV</b>. Ajusta la energía del nivel <b>n = 2</b>.¦E₂ = −13.6 ÷ 2² = −13.6 ÷ 4 = −3.4 eV. El signo menos indica que el electrón está ligado: necesita 3.4 eV para escapar desde n = 2, frente a 13.6 eV desde n = 1.
5¦La línea roja del hidrógeno¦En el hidrógeno un electrón cae del nivel <b>n = 3</b> al nivel <b>n = 2</b> y emite un fotón. Con <b>Eₙ = −13.6/n² eV</b>, ajusta la energía del fotón con precisión de 0.01 eV.¦E₃ = −13.6 ÷ 9 ≈ −1.51 eV y E₂ = −13.6 ÷ 4 = −3.40 eV, así que el fotón lleva −1.51 − (−3.40) = 1.89 eV. Su longitud de onda es λ = 1240 ÷ 1.89 ≈ 656 nm: la línea roja del espectro del hidrógeno.
6¦Tamaño de un agujero negro¦Las ecuaciones de campo de Einstein dicen que una masa M comprimida dentro del <b>radio de Schwarzschild r = 2GM/c²</b> atrapa incluso la luz: un agujero negro. Para el Sol, <b>M = 2 × 10³⁰ kg</b>. Usa <b>G = 6.67 × 10⁻¹¹</b> N·m²/kg² y <b>c = 3 × 10⁸ m/s</b>. Ajusta r en km, con precisión de 0.1 km.¦r = 2GM/c² = 2 × 6.67 × 10⁻¹¹ × 2 × 10³⁰ ÷ (3 × 10⁸)² = 2.668 × 10²⁰ ÷ (9 × 10¹⁶) ≈ 2960 m ≈ 3.0 km. El Sol real tiene un radio de unos 7 × 10⁵ km, así que está muy lejos de ser un agujero negro.
7¦La sorpresa de Dirac¦La <b>ecuación de Dirac</b> (1928) unió la mecánica cuántica con la relatividad especial para el electrón. También tenía soluciones con <b>energía negativa</b>. ¿Qué predijo Dirac a partir de ellas, una partícula hallada en los rayos cósmicos en 1932?¦Dirac predijo la antimateria: un antielectrón con la misma masa que el electrón pero con carga +e. Anderson encontró este positrón en trazas de una cámara de niebla en 1932. Un electrón y un positrón que se encuentran se aniquilan en fotones con una energía total de 2mc².
8¦Dos estados de espín¦La ecuación de Dirac también explica el <b>espín ½</b> del electrón: medido a lo largo de cualquier eje, su espín solo puede estar <b>arriba</b> o <b>abajo</b>. Dos electrones de un átomo no pueden estar exactamente en el mismo estado (Pauli). ¿Cuántos electrones pueden compartir un orbital?¦Un orbital fija los demás números cuánticos del electrón (n, l, m), así que solo puede cambiar el espín: uno arriba y otro abajo, 2 electrones. Por eso las capas admiten 2, 8, 18 … electrones y la tabla periódica tiene su forma.
`);
LABELS('es', `
speed (× 10⁸ m/s)¦velocidad (× 10⁸ m/s)
energy E₂ (eV)¦energía E₂ (eV)
photon energy (eV)¦energía del fotón (eV)
radius (km)¦radio (km)
A still magnet next to a coil drives a steady current¦Un imán quieto junto a una bobina da una corriente constante
A changing magnetic field makes a circling electric field¦Un campo magnético que cambia crea un campo eléctrico circular
Magnetic field lines start and end on magnetic charges¦Las líneas de campo magnético empiezan y acaban en cargas magnéticas
An electric field always points straight away from a charge¦Un campo eléctrico siempre apunta directamente lejos de una carga
The proton: a heavier electron¦El protón: un electrón más pesado
The neutron: an electron with no charge¦El neutrón: un electrón sin carga
The photon: a particle of light¦El fotón: una partícula de luz
The positron: same mass, opposite charge¦El positrón: misma masa, carga opuesta
2: one spin up, one spin down¦2: uno con espín arriba y otro abajo
1: electrons never share¦1: los electrones nunca comparten
4: two up and two down¦4: dos arriba y dos abajo
8: a full shell¦8: una capa completa
`);
