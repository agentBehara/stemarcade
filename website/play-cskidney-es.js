/* Real-world game cskidney (H144, Career Case File: kidney exchange): play-screen text in Spanish. */
PLAY('es', `
@cskidney
h¦Un riñón es compatible por grupo sanguíneo cuando los glóbulos rojos del donante no llevan ningún marcador que falte en la sangre del paciente. Revisa cada flecha donante → paciente con esa regla. En una cadena, cuenta las flechas: cada flecha es un trasplante.
1¦¿Donante universal?¦Expediente: eres el <b>coordinador de trasplantes</b> de un programa de intercambio de riñones. Los riñones se emparejan primero por <b>grupo sanguíneo ABO</b>; la imagen muestra los marcadores de los glóbulos rojos de cada grupo, y el cuerpo de un paciente ataca cualquier marcador que falte en su propia sangre. Un donante es del grupo <b>O</b>. ¿Qué pacientes pueden recibir este riñón según el grupo sanguíneo?¦Los glóbulos rojos del grupo O no llevan ni el marcador A ni el B, así que los anticuerpos de ningún paciente encuentran nada que atacar: un riñón O sirve a pacientes O, A, B y AB. Por eso a los donantes O se les llama donantes universales (los anticuerpos de los tejidos se revisan igualmente).
2¦¿Paciente universal?¦Cada grupo sanguíneo fabrica <b>anticuerpos</b> contra los marcadores que no tiene, como muestra la imagen. Un paciente es del grupo <b>AB</b>. ¿Qué donantes pueden darle un riñón según el grupo sanguíneo?¦La sangre AB lleva los dos marcadores, así que no fabrica ni anti-A ni anti-B, y nada de un riñón O, A, B o AB es atacado. Los pacientes AB pueden recibir de todos los grupos, pero los donantes AB solo pueden dar a pacientes AB.
3¦¿Quién no encaja?¦Cinco pacientes vinieron cada uno con un donante dispuesto. Las parejas son <b>A→B</b>, <b>B→A</b>, <b>O→A</b>, <b>A→O</b> y <b>B→AB</b> (donante → paciente). ¿Cuántas parejas son <b>incompatibles</b> por grupo sanguíneo, es decir, el donante no puede dar a su propio paciente?¦A→B no (la sangre B tiene anti-A), B→A no (la sangre A tiene anti-B), O→A sí (O sirve a todos), A→O no (la sangre O tiene los dos anticuerpos), B→AB sí (AB acepta todo). Son 3 parejas incompatibles: las parejas 1, 2 y 4.
4¦Intercambio de dos¦En un <b>intercambio de dos</b>, dos parejas cambian de donante: cada donante da al paciente de la <b>otra</b> pareja. ¿Qué dos parejas pueden intercambiar para que <b>ambos</b> pacientes reciban un riñón compatible por grupo sanguíneo?¦La pareja 1 es A→B y la pareja 2 es B→A. Al intercambiar, el donante A de la pareja 1 da al paciente A de la pareja 2, y el donante B de la pareja 2 da al paciente B de la pareja 1: ambos encajan. Con la pareja 4 un riñón A o B iría a un paciente O, y con la pareja 5 el paciente A de la pareja 2 recibiría un riñón B.
5¦Ayuda para la pareja 4¦El paciente de la pareja 4 es del grupo <b>O</b> y solo puede recibir un riñón O, pero su donante es del grupo A. ¿Qué pareja debe intercambiar donantes con la pareja 4 para que <b>ambos</b> pacientes del intercambio reciban un riñón compatible por grupo sanguíneo?¦Solo la pareja 3 tiene un donante O. Su riñón O va al paciente O de la pareja 4, y el donante A de la pareja 4 da al paciente A de la pareja 3, que sigue recibiendo un riñón compatible. Una pareja que podría encajar por sí sola puede unirse a un intercambio y abrir el único camino hacia un riñón compatible para otra persona.
6¦Empieza una cadena¦Un <b>donante altruista</b> del grupo <b>O</b> da un riñón a un desconocido y empieza una <b>cadena</b> a través de las <b>4</b> parejas en espera de la imagen: el donante de cada pareja da al siguiente paciente, y el último donante da a un paciente de la <b>lista de espera</b>. ¿Cuántos trasplantes hace la cadena?¦Cuenta las flechas: el donante altruista da a la pareja 1, las parejas 1, 2 y 3 dan cada una a la siguiente pareja, y la pareja 4 da al paciente de la lista de espera: 1 + 3 + 1 = 5 trasplantes, uno más que las 4 parejas.
7¦Todo a la vez¦Planeas un <b>ciclo de tres</b>: el donante de la pareja 1 da al paciente de la pareja 2, la pareja 2 da a la pareja 3, y la pareja 3 da de vuelta a la pareja 1. Las <b>6</b> operaciones se programan a la <b>misma hora</b>, lo que exige muchos equipos el mismo día. ¿Por qué insisten en ello los coordinadores?¦Los donantes pueden cambiar de opinión; si un paciente recibiera ayuda primero, su donante podría retirarse y dejar sin nada a una pareja que ya ha dado un riñón. La otra visión es que reunir tantos equipos a la vez es difícil, por eso los ciclos se limitan a 2 o 3 parejas, mientras que las cadenas de un donante altruista pueden repartirse en semanas: un riñón sigue siendo útil durante horas, y una cadena rota no deja a ninguna pareja peor.
8¦¿Quién espera más?¦Los programas de intercambio ven que los pacientes del grupo <b>O</b> son los que más esperan un riñón compatible. ¿Cuál es la razón principal?¦Un paciente O solo puede recibir un riñón O, pero un riñón O sirve a todos los grupos, así que muchos riñones O van también a pacientes A, B y AB. De hecho, O es el grupo más común. La lección: las parejas compatibles y los donantes O altruistas que se unen a un intercambio acortan la espera de los pacientes O.
`);
LABELS('es', `
donor¦donante
patient¦paciente
patients¦pacientes
donors¦donantes
red blood cells¦glóbulos rojos
A marker¦marcador A
B marker¦marcador B
antibodies in the blood¦anticuerpos en la sangre
anti-A¦anti-A
anti-B¦anti-B
altruistic donor¦donante altruista
waiting list¦lista de espera
waiting patients¦pacientes en espera
Pair 1¦Pareja 1
Pair 2¦Pareja 2
Pair 3¦Pareja 3
Pair 4¦Pareja 4
Pair 5¦Pareja 5
incompatible pairs¦parejas incompatibles
transplants in the chain¦trasplantes en la cadena
Only type O patients¦Solo los pacientes de tipo O
Types A and B only¦Solo los grupos A y B
All four blood types¦Los cuatro grupos sanguíneos
Only type AB patients¦Solo los pacientes de tipo AB
Only type AB donors¦Solo los donantes de tipo AB
Only type O donors¦Solo los donantes de tipo O
Pairs 1 and 4¦Parejas 1 y 4
Pairs 1 and 2¦Parejas 1 y 2
Pairs 2 and 5¦Parejas 2 y 5
Pairs 2 and 4¦Parejas 2 y 4
Kidneys spoil within minutes¦Los riñones se estropean en minutos
So no donor can back out later¦Para que ningún donante se eche atrás
Blood types change during the day¦El grupo sanguíneo cambia durante el día
One team must do every operation¦Un solo equipo debe hacer cada operación
Type O is the rarest blood group¦El grupo O es el más raro
O kidneys fail sooner after transplant¦Los riñones O fallan antes tras el trasplante
Only O fits them; O fits everyone¦Solo les sirve O; O sirve a todos
O patients are always more ill¦Los pacientes O siempre están más graves
`);
