/* Reaction Detective (hsorgrx): play-screen text in Spanish. */
PLAY('es', `
@hsorgrx
h¦Markovnikov: el H va donde ya hay más H. La SN1 prefiere carbonos 3° impedidos (carbocatión estable); la SN2 prefiere carbonos CH₃ y 1° despejados. Bromamida de Hoffmann: un carbono menos. Wurtz: une dos grupos alquilo. La aldólica necesita un hidrógeno α; sin hidrógeno α hay Cannizzaro.
1¦¿Markovnikov o no?¦Se burbujea propeno, <b>CH₃CH=CH₂</b>, con gas HBr en dos matraces. El matraz A <b>no tiene peróxido</b>; el matraz B contiene <b>peróxido de benzoílo</b>. ¿Qué producto principal se forma en cada matraz?¦En el matraz A, el H⁺ se une al carbono CH₂ del extremo (el que tiene más H) y da el carbocatión 2° más estable, así que el Br queda en el carbono central: 2-bromopropano (Markovnikov). El peróxido del matraz B hace que el HBr se adicione por un camino de radicales libres, así que el Br va al carbono del extremo: 1-bromopropano (efecto peróxido o de Kharasch).
2¦¿SN1 o SN2?¦Hay cuatro bromuros en la mesa: <b>CH₃Br</b> (metilo), <b>CH₃CH₂Br</b> (1°), <b>(CH₃)₂CHBr</b> (2°) y <b>(CH₃)₃CBr</b> (3°). ¿Qué par de órdenes de reactividad (el más rápido primero) es correcto?¦La SN1 pasa por un carbocatión, y un carbocatión 3° es el más estable, así que el (CH₃)₃CBr reacciona más rápido por SN1. La SN2 necesita que el nucleófilo ataque por detrás en un solo paso, así que el CH₃Br, el menos impedido, es el más rápido y el voluminoso bromuro 3° es el más lento.
3¦Un carbono menos¦La hexanamida, <b>CH₃CH₂CH₂CH₂CH₂CONH₂</b>, se calienta con <b>Br₂ y NaOH acuoso</b> (reacción de bromamida de Hoffmann). ¿Cuántos átomos de carbono tiene la amina producida?¦La amida tiene 6 carbonos. En la reacción de bromamida de Hoffmann, el carbono del C=O sale como carbonato (Na₂CO₃), así que la amina tiene un carbono menos: 6 − 1 = 5. El producto es la pentan-1-amina, CH₃CH₂CH₂CH₂CH₂NH₂.
4¦¿Aldólica o Cannizzaro?¦Cada uno de cuatro aldehídos se agita con <b>NaOH diluido</b>. ¿Cuál experimenta <b>condensación aldólica</b>?¦La condensación aldólica necesita un hidrógeno α en el carbono vecino al grupo C=O. El etanal tiene 3 hidrógenos α, así que dos moléculas se unen y dan 3-hidroxibutanal (aldol). El metanal, el benzaldehído y el 2,2-dimetilpropanal no tienen hidrógeno α, así que con álcali concentrado dan en cambio la reacción de Cannizzaro.
5¦Espejo de plata¦Dos frascos sin etiqueta contienen <b>propanal, CH₃CH₂CHO</b>, y <b>propanona, CH₃COCH₃</b>. Ambos son C₃H₆O. ¿Qué prueba los distingue?¦Los aldehídos se oxidan con facilidad: el propanal reduce el reactivo de Tollens a plata metálica, que recubre el tubo como un espejo. Las cetonas como la propanona resisten los oxidantes suaves, así que no dan espejo de plata ni Cu₂O rojo con el reactivo de Fehling. Ambos compuestos tienen C=O, así que ambos dan un precipitado naranja con 2,4-DNP.
6¦Wurtz une dos¦El 1-bromopropano, <b>CH₃CH₂CH₂Br</b>, se calienta con <b>sodio en éter seco</b> (reacción de Wurtz). ¿Cuántos átomos de carbono tiene el alcano formado?¦La reacción de Wurtz une dos grupos alquilo: 2 CH₃CH₂CH₂Br + 2 Na → CH₃CH₂CH₂–CH₂CH₂CH₃ + 2 NaBr. Dos grupos propilo de 3 carbonos cada uno dan 3 + 3 = 6 carbonos: hexano.
`);
LABELS('es', `
carbon atoms in the amine¦átomos de carbono en la amina
carbon atoms in the alkane¦átomos de carbono en el alcano
Flask A: CH₃CH₂CH₂Br, flask B: CH₃CH(Br)CH₃¦Matraz A: CH₃CH₂CH₂Br, matraz B: CH₃CH(Br)CH₃
Flask A: CH₃CH(Br)CH₃, flask B: CH₃CH₂CH₂Br¦Matraz A: CH₃CH(Br)CH₃, matraz B: CH₃CH₂CH₂Br
Both flasks: CH₃CH(Br)CH₃¦Ambos matraces: CH₃CH(Br)CH₃
Both flasks: CH₃CH₂CH₂Br¦Ambos matraces: CH₃CH₂CH₂Br
Both: CH₃ > 1° > 2° > 3°¦Ambas: CH₃ > 1° > 2° > 3°
Both: 3° > 2° > 1° > CH₃¦Ambas: 3° > 2° > 1° > CH₃
HCHO (methanal)¦HCHO (metanal)
C₆H₅CHO (benzaldehyde)¦C₆H₅CHO (benzaldehído)
CH₃CHO (ethanal)¦CH₃CHO (etanal)
(CH₃)₃CCHO (2,2-dimethylpropanal)¦(CH₃)₃CCHO (2,2-dimetilpropanal)
Tollens' reagent: silver mirror with propanone only¦Reactivo de Tollens: espejo de plata solo con propanona
2,4-DNP: orange precipitate with propanal only¦2,4-DNP: precipitado naranja solo con propanal
Tollens' reagent: silver mirror with propanal only¦Reactivo de Tollens: espejo de plata solo con propanal
Fehling's solution: red precipitate with propanone only¦Reactivo de Fehling: precipitado rojo solo con propanona
no peroxide¦sin peróxido
with peroxide¦con peróxido
dilute¦diluido
Tollens'¦Tollens
Fehling's¦Fehling
dry ether¦éter seco
`);
