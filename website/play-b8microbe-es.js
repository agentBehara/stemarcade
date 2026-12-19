/* Middle-school game b8microbe (H218, microbes: friend and foe): play-screen text in Spanish. Unreviewed translation. */
PLAY('es', `
@b8microbe
h¦Usa la misma unidad para los dos tamaños antes de dividir. Para duplicar, cuenta primero cuántas veces cabe el tiempo de duplicación en el tiempo total. Para un recuento de colonias, divide entre el volumen extendido en la placa.
1¦Gota de charca¦Una gota de agua de charca al microscopio muestra una <b>sola célula</b> con <b>núcleo</b>, que nada moviendo filas de pelillos. ¿A qué grupo de microbios pertenece?¦Es un protozoo, como el paramecio: una célula con núcleo que nada con cilios parecidos a pelos. Las bacterias no tienen núcleo, los virus no son células y los mohos crecen en forma de hilos.
2¦Compara tamaños¦Una bacteria en forma de bastón mide <b>2 µm</b> de largo. Un virus pequeño mide <b>0.1 µm</b> de ancho. ¿Cuántos de estos virus cabrían en fila a lo largo de una bacteria?¦Número = 2 µm ÷ 0.1 µm = 20. Los virus son tan pequeños que un microscopio óptico normal no los muestra; los científicos usan microscopios electrónicos.
3¦Tiempo de duplicación¦En leche tibia, una bacteria se divide en dos cada <b>20 minutos</b>. Empezando con <b>1</b> bacteria, ¿cuántas hay después de <b>2 horas</b>?¦2 horas = 120 minutos = 120 ÷ 20 = 6 duplicaciones: 1 → 2 → 4 → 8 → 16 → 32 → 64. Por eso la leche que se deja fuera en un día caluroso se agria tan rápido.
4¦Bultos en la raíz¦Los guisantes y las judías tienen pequeños <b>bultos redondos (nódulos)</b> en las raíces, llenos de bacterias. ¿Cómo ayudan estas bacterias?¦Estas bacterias fijan nitrógeno: toman el gas nitrógeno del aire del suelo y lo convierten en compuestos que la planta usa para hacer proteínas. Los agricultores siembran judías y guisantes para enriquecer el suelo.
5¦El anillo claro¦Una científica ve un <b>moho</b> verde azulado en una placa con bacterias. Alrededor del moho hay un <b>anillo claro</b> donde no crecen bacterias. ¿Qué está fabricando el moho?¦El moho Penicillium fabrica penicilina, un antibiótico que se extiende por la gelatina y mata a las bacterias cercanas. Este descubrimiento de 1928 de Alexander Fleming llevó a medicinas que curan infecciones bacterianas. Los antibióticos no funcionan contra los virus.
6¦Fabricantes de compost¦Una escuela echa <b>60 kg</b> de restos de cocina y jardín en un compostador. Los microbios descomponedores los degradan hasta que queda como compost más o menos <b>una cuarta parte</b> de la masa. ¿Cuántos kilogramos de compost son?¦Compost = 60 kg ÷ 4 = 15 kg. Los microbios usaron el resto como alimento: lo respiraron y lo convirtieron en dióxido de carbono y agua, por eso el compostador se calienta.
7¦Pescado en sal¦El pescado cubierto con una capa gruesa de <b>sal</b> dura meses sin estropearse. ¿Por qué?¦Los microbios necesitan agua para crecer. La sal saca el agua del pescado y de las células de cualquier microbio, así que no pueden crecer. El azúcar de la mermelada funciona igual.
8¦Cuenta las colonias¦Para analizar leche, un laboratorio extiende <b>0.1 mL</b> en una placa. Cada bacteria crece hasta formar un punto llamado colonia. Al día siguiente hay <b>45 colonias</b>. ¿Cuántas bacterias había en cada mL de leche?¦Bacterias por mL = 45 ÷ 0.1 = 450. Los laboratorios de alimentos usan recuentos así para comprobar que la leche se calentó y guardó bien.
`);
LABELS('es', `
viruses along one bacterium¦virus a lo largo de una bacteria
bacteria after 2 hours¦bacterias tras 2 horas
compost (kg)¦compost obtenido (kg)
bacteria per mL¦bacterias por mL
bacterium¦bacteria
virus¦virus
splits every 20 min¦se divide cada 20 min
start: 1¦inicio: 1
kitchen waste¦de restos de cocina
about one quarter left¦queda una cuarta parte
of milk¦de leche
colonies¦colonias
Bacteria, single cells with no nucleus¦Bacterias, células sin núcleo
Protozoa, single cells with a nucleus¦Protozoos, células con núcleo
Viruses, which live only inside cells¦Virus, que solo viven dentro de células
Fungi, like the mould on old bread¦Hongos, como el moho del pan viejo
They eat the old roots so new ones grow¦Se comen las raíces viejas para que crezcan otras
They turn nitrogen from air into plant food¦Convierten el nitrógeno del aire en abono
They make oxygen for the roots at night¦Fabrican oxígeno para las raíces de noche
They kill every other microbe in the soil¦Matan a todos los demás microbios del suelo
A vaccine that trains the bacteria¦Una vacuna que entrena a las bacterias
An antibiotic that kills the bacteria¦Un antibiótico que mata a las bacterias
Extra food that the bacteria need¦Comida extra que necesitan las bacterias
Alcohol and gas from the sugar¦Alcohol y gas a partir del azúcar
The salt makes the fish too cold for microbes¦La sal enfría el pescado demasiado para los microbios
The salt draws out water that microbes need¦La sal saca el agua que necesitan los microbios
The salt adds an antibiotic to the fish¦La sal añade un antibiótico al pescado
The salt seals out all the air from the fish¦La sal impide que llegue el aire al pescado
`);
