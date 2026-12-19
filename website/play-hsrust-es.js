/* Rust Guard (hsrust): play-screen text in Spanish. */
PLAY('es', `
@hsrust
h¦El óxido necesita oxígeno y agua a la vez. Un metal más alto en la serie de reactividad cede antes sus electrones. Para las masas, pasa los gramos a moles (Fe = 56, O = 16 g/mol), usa la proporción de la ecuación y vuelve a gramos.
1¦Tres clavos¦Se dejan tres clavos de hierro limpios durante una semana. Tubo <b>1</b>: aire seco, con un desecante en el fondo. Tubo <b>2</b>: agua hervida (sin aire disuelto) bajo una capa de aceite. Tubo <b>3</b>: agua corriente, abierto al aire. ¿Qué clavo se oxida?¦La oxidación del hierro necesita oxígeno y agua a la vez. En el tubo 1 el desecante quita el agua; en el tubo 2 al hervir se expulsa el aire disuelto y el aceite impide que entre más. Solo el clavo del tubo 3 tiene ambos, así que solo él se oxida.
2¦¿Quién se corroe primero?¦Tiras limpias de <b>cinc</b>, <b>hierro</b>, <b>cobre</b> y <b>oro</b> están juntas al aire húmedo. Según la serie de reactividad, ¿qué metal cede con más facilidad sus electrones al oxígeno y por eso se corroe primero?¦La serie de reactividad va Zn > Fe > Cu > Au, así que el cinc se oxida con más facilidad: Zn → Zn²⁺ + 2e⁻. El oro es tan poco reactivo que los objetos de oro siguen brillando durante miles de años.
3¦Masa de óxido¦<b>112 g</b> de hierro se oxidan por completo: 4Fe + 3O₂ → 2Fe₂O₃. Con Fe = 56 y O = 16 g/mol, ajusta la masa de óxido (Fe₂O₃) que se forma.¦112 ÷ 56 = 2 mol de Fe. La ecuación da 2 mol de Fe₂O₃ por cada 4 mol de Fe, así que 2 mol de Fe dan 1 mol de Fe₂O₃. M(Fe₂O₃) = 2 × 56 + 3 × 16 = 160 g/mol, así que 1 × 160 = 160 g de óxido.
4¦Más pesado oxidado¦Una barra de hierro de <b>56 g</b> se oxida por completo a Fe₂O₃ (Fe = 56, O = 16 g/mol). ¿En qué porcentaje ha aumentado su masa? Redondea al entero más cercano.¦56 ÷ 56 = 1 mol de Fe, que forma 0.5 mol de Fe₂O₃ = 0.5 × 160 = 80 g. La barra ganó 80 − 56 = 24 g de oxígeno, y 24 ÷ 56 × 100 ≈ 42.9 %, o sea unos 43 %. La oxidación añade masa porque el oxígeno se une al hierro.
5¦Cinc en el casco¦Un barco de acero lleva bloques de <b>cinc</b> atornillados al casco bajo la línea de flotación. Cada pocos años los bloques de cinc se gastan y se cambian, mientras el acero sigue sano. ¿Por qué funciona?¦El cinc está por encima del hierro en la serie de reactividad, así que pierde electrones con más facilidad: Zn → Zn²⁺ + 2e⁻. Esos electrones pasan al acero, así que el hierro no se oxida. Se sacrifica el cinc en su lugar: es la protección de sacrificio.
6¦Poste galvanizado¦Un poste de acero galvanizado tiene una capa de cinc de <b>85 µm</b> de grosor. A la intemperie el cinc se desgasta unos <b>1.7 µm</b> cada año. Ajusta cuántos años dura la capa antes de que el acero quede al descubierto.¦Vida = grosor ÷ pérdida por año = 85 ÷ 1.7 = 50 años. Incluso donde la capa está rayada, el cinc de alrededor sigue protegiendo el acero, porque el cinc es más reactivo que el hierro.
7¦Marcos de aluminio¦El aluminio está <b>más alto</b> que el hierro en la serie de reactividad, pero los marcos de ventana y las escaleras de aluminio siguen brillantes durante décadas bajo la lluvia. ¿Por qué deja de corroerse el aluminio?¦El aluminio reacciona enseguida con el oxígeno, pero el Al₂O₃ que forma es una capa fina y compacta que se pega al metal y lo sella del aire y del agua. El óxido del hierro es escamoso y poroso, así que se desprende y el hierro de debajo sigue oxidándose.
8¦Agua de mar¦Un clavo en <b>agua de mar</b> se oxida mucho más rápido que el mismo clavo en agua del grifo. ¿Por qué la sal disuelta acelera la oxidación?¦La oxidación del hierro es un proceso redox en el que los electrones se mueven por el hierro y los iones por el agua. Los iones Na⁺ y Cl⁻ disueltos hacen que el agua conduzca mucho mejor, así que la reacción redox va más rápido. Por eso los barcos, los muelles y los coches junto al mar necesitan protección extra.
`);
LABELS('es', `
mass of rust (g)¦masa de óxido (g)
mass gain (%)¦aumento de masa (%)
coating life (years)¦vida de la capa (años)
Tube 1: dry air, no water¦Tubo 1: aire seco, sin agua
Tube 2: water, but no air¦Tubo 2: agua, pero sin aire
Tube 3: air and water¦Tubo 3: aire y agua
All three rust at the same speed¦Los tres se oxidan igual de rápido
Copper (Cu)¦Cobre (Cu)
Zinc (Zn)¦Cinc (Zn)
Gold (Au)¦Oro (Au)
Iron (Fe)¦Hierro (Fe)
Zinc is harder, so it shields the steel from waves¦El cinc es más duro y protege el acero de las olas
Zinc takes the salt out of the water¦El cinc quita la sal del agua
Zinc spreads over the hull like paint¦El cinc cubre el casco como una pintura
Zinc is more reactive, so it corrodes first¦El cinc es más reactivo y se corroe él
A thin, tight oxide layer seals it¦Una fina capa de óxido lo sella
It is less reactive than iron¦Es menos reactivo que el hierro
Its rust flakes off and leaves fresh, clean metal¦Su óxido se desprende y deja el metal limpio y nuevo
It does not react with oxygen¦No reacciona con el oxígeno
Salt water holds far more dissolved oxygen¦El agua salada lleva mucho más oxígeno disuelto
Its ions conduct, so redox runs faster¦Sus iones conducen: el redox va más rápido
Salt reacts directly with the iron to make rust¦La sal reacciona directamente con el hierro y forma óxido
Salt makes the water colder, denser and heavier¦La sal hace el agua más fría, densa y pesada
drying agent¦desecante
boiled water¦agua hervida
water¦agua
oil¦aceite
iron¦hierro
rust¦óxido
zinc block¦bloque de cinc
steel hull¦casco de acero
sea water¦agua de mar
zinc¦cinc
steel¦acero
each year¦cada año
aluminium frame¦marco de aluminio
tap water¦agua del grifo
salt¦sal
`);
