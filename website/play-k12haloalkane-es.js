/* Chemistry game k12haloalkane (H215, haloalkanes, SN1 and SN2): play-screen text in Spanish. Unreviewed translation. */
PLAY('es', `
@k12haloalkane
h¦En una ley de velocidad, multiplica la velocidad por el factor en que cambia cada concentración, elevado a su orden (un orden 0 no tiene efecto). Para la estereoquímica pregúntate: ¿un solo paso por detrás, o un carbocatión plano?
1¦¿Qué tipo de haluro?¦En el <b>2-cloropropano</b>, (CH₃)₂CHCl, el cloro está en el carbono central. ¿Cómo se clasifica este haloalcano?¦El carbono que lleva el Cl está unido a otros dos carbonos (los dos grupos CH₃), así que es un haloalcano secundario (2°).
2¦Velocidad SN2¦Una reacción SN2 sigue <b>velocidad = k[RX][OH⁻]</b>. La concentración de RX se <b>duplica</b> y la de OH⁻ se <b>triplica</b>. ¿Por qué factor cambia la velocidad?¦Ambos son de primer orden, así que la velocidad se multiplica por 2 × 3 = 6.
3¦Velocidad SN1¦Una reacción SN1 sigue <b>velocidad = k[RX]</b>. Su velocidad es <b>2.0 × 10⁻⁴</b> mol L⁻¹ s⁻¹. Luego [RX] se <b>reduce a la mitad</b> y la concentración del nucleófilo se hace <b>4 veces</b> mayor. ¿Cuál es la nueva velocidad, en unidades de 10⁻⁴ mol L⁻¹ s⁻¹?¦El nucleófilo no aparece en la ley de velocidad, así que solo cuenta la mitad: 2.0 × 10⁻⁴ ÷ 2 = 1.0 × 10⁻⁴ mol L⁻¹ s⁻¹.
4¦SN2 y el espejo¦El <b>(R)-2-bromobutano</b>, ópticamente activo, reacciona con OH⁻ por un mecanismo <b>SN2</b> puro. ¿Cuál es el producto?¦En la SN2 el OH⁻ ataca por detrás mientras sale el Br⁻, así que la molécula se invierte como un paraguas con el viento. El OH ocupa el lugar del Br en prioridad, así que (R) pasa a (S).
5¦SN1 y el espejo¦El <b>(R)-3-bromo-3-metilhexano</b>, ópticamente activo y un bromuro terciario, se calienta en agua y reacciona por <b>SN1</b>. ¿Cuál es principalmente el producto?¦Primero sale el Br⁻ y el carbocatión que se forma es plano. El agua puede atacar por cualquiera de las dos caras, así que los alcoholes (R) y (S) se forman en cantidades casi iguales: una mezcla racémica.
6¦La SN2 más rápida¦Cada bromuro se mezcla con yoduro de sodio en <b>acetona</b>, donde la reacción va por <b>SN2</b>. ¿Cuál reacciona <b>más rápido</b>?¦La SN2 necesita que el nucleófilo llegue a la parte de atrás del carbono. El bromometano solo tiene átomos H pequeños alrededor de ese carbono, así que está menos impedido y es el más rápido; el bromuro terciario es el más lento.
7¦Tres vidas medias¦Un bromuro terciario se hidroliza por SN1, que es de <b>primer orden</b> con una vida media de <b>30 min</b>. ¿Qué porcentaje del bromuro queda después de <b>90 min</b>?¦90 min son 90 ÷ 30 = 3 vidas medias: 100 → 50 → 25 → 12.5 %, es decir (1/2)³ = 1/8.
8¦Un CFC, muchos ozonos¦En la estratosfera, la luz ultravioleta libera los dos átomos de cloro de una molécula de <b>CCl₂F₂</b>. Cada átomo de Cl puede destruir unas <b>100 000</b> moléculas de ozono antes de quedar atrapado. ¿Unas cuántas moléculas de ozono puede destruir una molécula de CCl₂F₂?¦Un CCl₂F₂ da 2 átomos de Cl, así que 2 × 100 000 = 200 000 moléculas de ozono.
`);
LABELS('es', `
rate changes by (×)¦la velocidad cambia (×)
new rate (× 10⁻⁴ mol/L/s)¦nueva velocidad (× 10⁻⁴ mol/L/s)
bromide left (%)¦bromuro que queda (%)
ozone molecules destroyed¦moléculas de ozono destruidas
A primary (1°) halide¦Haluro primario (1°)
A secondary (2°) halide¦Haluro secundario (2°)
A tertiary (3°) halide¦Haluro terciario (3°)
An aryl (benzene-ring) halide¦Haluro de arilo (anillo de benceno)
(R)-butan-2-ol only¦Solo (R)-butan-2-ol
(S)-butan-2-ol only¦Solo (S)-butan-2-ol
A 50:50 racemic mixture¦Mezcla racémica 50:50
But-2-ene only¦Solo but-2-eno
The (R)-alcohol only¦Solo el alcohol (R)
The (S)-alcohol only¦Solo el alcohol (S)
A racemic mixture¦Mezcla racémica
No alcohol at all¦Nada de alcohol
2-Bromo-2-methylpropane¦2-Bromo-2-metilpropano
2-Bromopropane¦2-Bromopropano
Bromoethane¦Bromoetano
Bromomethane¦Bromometano
`);
