/* Physics game hsfuse (H106, fuses): play-screen text in Spanish. */
PLAY('es', `
@hsfuse
h¦Calcula primero la corriente con I = P ÷ V y luego sube al siguiente valor normalizado. En P = I²R, eleva la corriente al cuadrado antes de multiplicar por la resistencia.
1¦Corriente del hervidor¦Un hervidor es de <b>2760 W</b> en la red de <b>230 V</b>. Ajusta la corriente que consume, en amperios.¦I = P ÷ V = 2760 ÷ 230 = 12 A. Los fusibles de enchufe son de 3 A, 5 A y 13 A, así que el valor inmediatamente superior a 12 A es el fusible de 13 A.
2¦Fusible de cuchilla del coche¦Dos faros consumen <b>120 W</b> en total de la batería de <b>12 V</b> de un coche. Los fusibles de cuchilla vienen en 5, 7.5, 10, 15, 20, 25 y 30 A. ¿Qué cuchilla debe proteger este circuito: el valor inmediatamente superior a la corriente de la carga?¦I = P ÷ V = 120 ÷ 12 = 10 A. Una cuchilla de 5 A se funde enseguida, y una de 10 A trabaja justo en su límite y se funde con pequeños picos. 15 A es el valor siguiente por encima de 10 A; una cuchilla de 30 A podría dejar que el cable se recaliente antes de fundirse.
3¦Pico de arranque¦Una amoladora de banco consume <b>4 A</b> mientras gira, pero unos <b>30 A</b> durante los primeros <b>0.2 s</b> al arrancar su motor. ¿Qué fusible la protege sin fundirse en cada arranque?¦Un fusible rápido de poco más de 4 A se fundiría con el pico de 30 A. Un fusible lento tiene un elemento más grueso que necesita tiempo para calentarse, así que aguanta un pico de 0.2 s pero aun así se funde si una avería mantiene alta la corriente.
4¦Elige el fusible: dos tareas¦Elige un tipo de fusible para cada tarea. <b>Tarea 1</b>: un puerto USB de un portátil que puede sufrir un cortocircuito y luego debe rearmarse solo. <b>Tarea 2</b>: el cable principal de la batería de un coche eléctrico, que lleva cientos de amperios.¦Tarea 1: un fusible PTC se calienta en un cortocircuito, su resistencia sube de golpe y la corriente baja a un hilo; cuando se quita el cortocircuito se enfría y se rearma. Tarea 2: un fusible de alta potencia atornillado tiene un elemento grueso y extremos atornillados, hecho para cientos de amperios y una unión firme.
5¦Fase, no neutro¦En un enchufe de red el fusible va en el cable de <b>fase</b>, nunca en el neutro. ¿Por qué?¦La corriente pasa por la fase y por el neutro, así que un fusible en cualquiera de los dos la cortaría. Pero solo la fase está a 230 V: cuando se funde un fusible en la fase, el aparato queda separado de la alta tensión y una pieza metálica averiada no puede dar calambre. Un fusible en el neutro dejaría las piezas con tensión.
6¦Calor en el elemento¦Un fusible de <b>20 A</b> lleva su corriente nominal de <b>20 A</b>. Su elemento fino tiene una resistencia de <b>0.005 Ω</b>. Ajusta el calor producido en el elemento cada segundo, P = I²R, en vatios.¦P = I²R = 20² × 0.005 = 400 × 0.005 = 2 W. Este poco calor se escapa al aire, así que el elemento se queda por debajo de su punto de fusión.
7¦Corriente de avería¦Un cortocircuito hace pasar <b>100 A</b> por el mismo elemento de <b>0.005 Ω</b>. Suponiendo que su resistencia no cambia, ajusta el calor producido en el elemento cada segundo, en vatios.¦P = I²R = 100² × 0.005 = 10 000 × 0.005 = 50 W. Cinco veces la corriente da 5² = 25 veces el calor (25 × 2 W = 50 W), así que el elemento fino se funde en un instante y abre el circuito.
8¦¿Un fusible mayor?¦El fusible de <b>5 A</b> del enchufe de una lámpara se funde una y otra vez, y alguien quiere poner uno de <b>13 A</b>. El cable fino de la lámpara está hecho para unos <b>6 A</b>. ¿Qué podría pasar?¦Entre 6 A y 13 A el fusible de 13 A sigue entero mientras el cable se calienta (P = I²R), funde su aislante y puede provocar un incendio. Un fusible que se funde una y otra vez indica una avería: desconecta, busca la avería y pon solo el fusible nominal de 5 A.
`);
LABELS('es', `
fuse¦fusible
live¦fase
neutral¦neutro
earth¦tierra
spare blade fuses¦fusibles de cuchilla de repuesto
battery¦batería
headlamps¦faros
fuse element¦elemento del fusible
flex¦cable flexible
current (A)¦corriente (A)
power (W)¦potencia (W)
5 A blade¦cuchilla de 5 A
10 A blade¦cuchilla de 10 A
15 A blade¦cuchilla de 15 A
30 A blade¦cuchilla de 30 A
Fast-acting glass fuse¦Fusible rápido de vidrio
Slow-blow (time-delay) fuse¦Fusible lento (con retardo)
Thermal fuse that opens at 152 °C¦Fusible térmico que abre a 152 °C
Tiny SMD fuse¦Fusible SMD diminuto
PTC resettable; bolt-down¦PTC rearmable; atornillado
Bolt-down; PTC resettable¦Atornillado; PTC rearmable
Glass; SMD¦Vidrio; SMD
Thermal; ceramic¦Térmico; cerámico
The neutral carries no current¦El neutro no lleva corriente
A blown fuse leaves nothing inside live¦Un fusible fundido no deja nada dentro con tensión
The live wire is thicker¦El cable de fase es más grueso
It makes the fuse blow faster¦Hace que el fusible se funda antes
The lamp just gets brighter¦La lámpara solo da más luz
Nothing: a bigger fuse is safer¦Nada: un fusible mayor es más seguro
The flex overheats before the fuse blows¦El cable se recalienta antes de que se funda el fusible
The new fuse blows even sooner¦El nuevo fusible se funde aún antes
`);
