/* Real-world game hsdrive (H159, drivetrains and differentials): play-screen text in Spanish. */
PLAY('es', `
@hsdrive
h¦En una curva cada rueda recorre una distancia proporcional al radio de su trayectoria. El portasatélites gira a la media de las velocidades de las dos ruedas. Solo el peso sobre las ruedas motrices da agarre: F = μ × ese peso, y a = F ÷ m.
1¦¿Por qué un diferencial?¦El motor mueve el <b>eje trasero</b> de este coche a través del árbol de transmisión. En el centro del eje motriz hay un <b>diferencial</b>. ¿Por qué lo necesita un eje motriz?¦En una curva la rueda exterior sigue un círculo más grande que la interior, así que debe dar más vueltas en el mismo tiempo. Un eje rígido obligaría a las dos ruedas a ir a la misma velocidad, un neumático arrastraría y el coche lucharía contra la curva; el diferencial deja que las dos ruedas giren a velocidades distintas.
2¦Rueda interior y exterior¦El coche da vueltas en círculo. La rueda trasera <b>interior</b> sigue una trayectoria de radio <b>5 m</b> y la rueda trasera <b>exterior</b> una de radio <b>6.5 m</b>. Mientras la rueda interior da <b>100</b> vueltas, ¿cuántas vueltas da la exterior?¦Las dos ruedas completan su círculo en el mismo tiempo y cada trayectoria mide 2πr, así que las vueltas están en la razón de los radios: 100 × 6.5 ÷ 5 = 100 × 1.3 = 130 vueltas, 30 más que la rueda interior.
3¦Velocidad del portasatélites¦En una curva a la izquierda la rueda <b>izquierda</b> gira a <b>100 rpm</b> y la <b>derecha</b> a <b>130 rpm</b>. El <b>portasatélites</b> del diferencial abierto, atornillado a la corona, gira a la media de las velocidades de las dos ruedas. Ajusta la velocidad del portasatélites.¦ω_carrier = (ω_L + ω_R) ÷ 2 = (100 + 130) ÷ 2 = 230 ÷ 2 = 115 rpm. Los satélites giran sobre su eje para que una rueda vaya 15 rpm más lenta y la otra 15 rpm más rápida que el portasatélites.
4¦Una rueda sobre hielo¦Este coche de propulsión trasera tiene un <b>diferencial abierto</b>. Su rueda trasera izquierda está sobre <b>hielo</b> y la derecha sobre asfalto seco. El conductor pisa el acelerador. ¿Qué pasa?¦Un diferencial abierto siempre da el mismo par a las dos ruedas. El hielo solo puede devolver una fuerza muy pequeña, así que el par se queda pequeño y la rueda del hielo patina deprisa; la rueda seca recibe el mismo par pequeño, demasiado poco para mover el coche. Un diferencial autoblocante o bloqueable lo soluciona.
5¦Reparto de par AWD¦En un coche <b>AWD</b> el diferencial central reparte el par <b>40 : 60</b> entre el eje delantero y el trasero. Las ruedas reciben <b>2000 N·m</b> en total. Ajusta el par que va al eje <b>trasero</b>.¦El eje trasero recibe 60 partes de 40 + 60 = 100, así que el 60 % de 2000 = 0.6 × 2000 = 1200 N·m, y el delantero recibe los otros 800 N·m. Más par atrás aprovecha el peso que se desplaza hacia atrás al acelerar.
6¦Tracción delantera en mojado¦Un coche de <b>tracción delantera</b> tiene una masa de <b>1500 kg</b>, con el <b>60 %</b> de su peso sobre las ruedas delanteras. En carretera mojada <b>μ = 0.4</b> (g = 10 m/s²). Ajusta la mayor fuerza motriz que pueden dar los neumáticos delanteros antes de patinar.¦Peso = mg = 1500 × 10 = 15 000 N, así que las ruedas delanteras soportan N = 0.6 × 15 000 = 9000 N. F = μN = 0.4 × 9000 = 3600 N. Solo el peso sobre las ruedas motrices da agarre para impulsar.
7¦AWD en la misma carretera¦El mismo coche en versión <b>AWD</b> mueve las cuatro ruedas, así que <b>todo</b> su peso descansa sobre ruedas motrices (<b>μ = 0.4</b>, <b>m = 1500 kg</b>, g = 10 m/s²). Halla la mayor fuerza motriz y ajusta la mayor aceleración que permite.¦F = μmg = 0.4 × 1500 × 10 = 0.4 × 15 000 = 6000 N, así que a = F ÷ m = 6000 ÷ 1500 = 4 m/s². Con tracción delantera el mismo coche solo llegaría a 3600 ÷ 1500 = 2.4 m/s².
8¦4WD bloqueado en curva cerrada¦Un <b>4WD conectable</b> tiene los ejes delantero y trasero <b>bloqueados</b> juntos, sin diferencial central. El conductor hace un <b>giro cerrado</b> sobre asfalto seco en un aparcamiento. ¿Qué pasa y cuál es la regla?¦En una curva el eje delantero sigue un arco mayor que el trasero, así que debe girar más rápido. Los ejes bloqueados imponen la misma velocidad, así que la transmisión se tensa y los neumáticos arrastran y saltan para liberarla, forzando las piezas. En terreno suelto o resbaladizo los neumáticos deslizan con facilidad y no hay daño; el AWD tiene diferencial central, así que va bien en carretera seca.
`);
LABELS('es', `
4WD locked¦4WD bloqueado
carrier¦portasatélites
dry pavement¦asfalto seco
front : rear¦delante : detrás
inner wheel path¦trayectoria de la rueda interior
inner wheel¦rueda interior
left wheel¦rueda izquierda
outer wheel path¦trayectoria de la rueda exterior
outer wheel¦rueda exterior
right wheel¦rueda derecha
share of the weight¦reparto del peso
torque at the wheels¦par total en las ruedas
all four wheels driven¦las cuatro ruedas motrices
centre differential¦diferencial central
differential¦diferencial
driveshaft¦árbol de transmisión
dry road¦carretera seca
engine¦motor
front differential¦diferencial delantero
ice¦hielo
open differential¦diferencial abierto
rear axle¦eje trasero
rear differential¦diferencial trasero
ring gear¦corona
spider gears¦satélites
wet road¦carretera mojada
outer wheel turns¦vueltas de la rueda exterior
carrier speed (rpm)¦velocidad del portasatélites (rpm)
rear axle torque (N·m)¦par del eje trasero (N·m)
max driving force (N)¦fuerza motriz máxima (N)
max acceleration (m/s²)¦aceleración máxima (m/s²)
To keep both wheels at exactly the same speed¦Para mantener las dos ruedas a la misma velocidad exacta
In a turn the two wheels must turn at different speeds¦En una curva las dos ruedas deben girar a velocidades distintas
To let the car drive in reverse¦Para que el coche pueda ir marcha atrás
To make the steering wheel lighter¦Para que el volante pese menos
The dry-road wheel gets all the torque and pulls away¦La rueda en seco recibe todo el par y arranca
Both wheels lock and the engine stalls¦Las dos ruedas se bloquean y el motor se cala
The ice wheel spins and the car barely moves¦La rueda del hielo patina y el coche apenas se mueve
Both wheels turn slowly together and the car moves¦Las dos ruedas giran despacio juntas y el coche avanza
Axles fight ("wind-up"), tyres scrub: use only on loose ground¦Los ejes se tensan («wind-up»), los neumáticos arrastran: solo en terreno suelto
Nothing: locked 4WD is always best on any road¦Nada: el 4WD bloqueado es siempre mejor en cualquier carretera
The centre differential gets hot and wears out¦El diferencial central se calienta y se desgasta
The front wheels lose all their steering¦Las ruedas delanteras pierden toda la dirección
`);
