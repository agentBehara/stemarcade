/* Middle-school game msplantmove (H133, moving plants): play-screen text in Spanish. */
PLAY('es', `
@msplantmove
h¦Pregúntate qué gana o qué arriesga la planta con cada movimiento. Para una señal a lo largo de un tallo usa tiempo = distancia ÷ rapidez, y para comparar dos movimientos divide el tiempo más lento entre el más rápido.
1¦Dos toques¦Una <b>dionea (atrapamoscas)</b> solo se cierra si sus <b>pelos sensores</b> se tocan <b>dos veces</b> en unos <b>20 s</b>. Un solo toque no basta. ¿Por qué es una buena regla para la planta?¦Cada toque sí produce una pequeña señal eléctrica, pero la trampa espera una segunda. Una gota de lluvia o una mota de polvo suele tocar solo una vez, así que la trampa no malgasta un cierre; un insecto vivo que camina pronto vuelve a tocar un pelo.
2¦¿Es comida?¦Una hormiga roza un pelo sensor a los <b>0 s</b> y otro pelo sensor a los <b>12 s</b>. La regla es dos toques en unos <b>20 s</b>. ¿Se cierra la trampa?¦El segundo toque llegó 12 − 0 = 12 s después del primero, menos de unos 20 s, así que la trampa se cierra de golpe. Los dos toques pueden ser en el mismo pelo o en pelos distintos.
3¦Más rápida que un parpadeo¦Una dionea se cierra en unos <b>0.1 s</b>. Un parpadeo de tu ojo dura unos <b>0.3 s</b>. ¿Cuántas veces más rápido que un parpadeo es el cierre?¦veces más rápido = tiempo más lento ÷ tiempo más rápido = 0.3 ÷ 0.1 = 3. La trampa se cierra 3 veces más rápido de lo que parpadeas, demasiado rápido para que la mayoría de los insectos escapen.
4¦Esperar antes de comer¦La trampa se ha cerrado sobre un insecto pequeño. Solo después de que el insecto toque los pelos sensores unas <b>cinco veces más</b> la trampa se sella y empieza a digerir. ¿Por qué esperar esos toques de más?¦Solo una presa viva sigue moviéndose. Contar unos cinco toques más le indica a la trampa que su captura está viva y es alimento, así no malgasta jugos digestivos en una gota de lluvia, una semilla o una hoja muerta.
5¦Sensitiva¦Toca la punta de una hoja de <b>mimosa púdica (sensitiva)</b> y sus folíolos se pliegan <b>par a par</b> en segundos. La planta no tiene músculos. ¿Qué hace que cada folíolo se pliegue?¦El toque envía una señal eléctrica por la hoja. Unas células especiales en la base de cada folíolo dejan salir agua, pierden su presión (turgencia) y se aflojan, así que el folíolo se pliega. Cuando las células vuelven a llenarse de agua, la hoja se abre despacio.
6¦Una señal en marcha¦En una hoja de <b>mimosa</b>, la señal de plegado recorre el tallo a unos <b>1 cm</b> por segundo. El tallo mide <b>15 cm</b>. ¿Cuántos segundos tarda la señal en llegar al otro extremo?¦tiempo = distancia ÷ rapidez = 15 cm ÷ 1 cm/s = 15 s. Por eso los folíolos se pliegan un par tras otro y no todos a la vez.
7¦Seguir al Sol¦Un <b>girasol joven</b> mira al este al amanecer y gira su capullo siguiendo al Sol hacia el oeste durante el día; por la noche vuelve a mirar al este. ¿Cómo se dobla su tallo?¦Los girasoles giran creciendo, no por turgencia: de día el lado este del tallo crece más rápido, así que el tallo se dobla hacia el oeste tras el Sol; de noche crece más el lado oeste y vuelve. Los girasoles adultos dejan de girar y se quedan mirando al este.
8¦No para todo¦Durante un día, una gota de lluvia, una semilla que cae y una mota de polvo rozan los pelos de la trampa. ¿Por qué la dionea no se cierra ante <b>todo</b> lo que la toca?¦Cada cierre gasta mucha energía de la planta, reabrirse lleva muchas horas y una trampa solo puede cerrarse unas pocas veces antes de secarse. Cerrarse ante la lluvia o el polvo malgastaría todo eso sin conseguir alimento.
`);
LABELS('es', `
times faster¦veces más rápido
signal time (s)¦tiempo de la señal (s)
A single touch makes no signal at all¦Un solo toque no produce ninguna señal
So a raindrop or speck won't waste a snap¦Así una gota o una mota no gastan un cierre
Its muscles need two pushes before closing¦Sus músculos necesitan dos empujes
The first touch only wakes the plant up¦El primer toque solo despierta a la planta
No: both touches must hit the same hair¦No: ambos toques deben ser en un pelo
Yes: 12 s is less than about 20 s¦Sí: 12 s es menos que unos 20 s
No: the touches had to be at once¦No: los toques debían ser a la vez
Only after a third touch within 20 s¦Solo tras un tercer toque en 20 s
They prove that live prey is trapped inside¦Prueban que dentro hay una presa viva
They warm the trap up so its juices work¦Calientan la trampa para que actúen los jugos
They squeeze the insect into small pieces¦Aprietan al insecto hasta trocearlo
They tell the roots to send up more water¦Avisan a las raíces para que envíen agua
Cells at its base quickly lose water¦Células de su base pierden agua rápido
Tiny muscles in the leaf stalk pull it¦Músculos diminutos del tallo tiran de él
The leaflet dries out in the sunlight¦El folíolo se seca con la luz del sol
The leaflet grows faster on one side¦El folíolo crece más rápido por un lado
Cells at a joint lose water, like Mimosa¦Células de una articulación pierden agua
The stem's east side grows faster by day¦El lado este del tallo crece más de día
Tiny muscles in the stem pull on it¦Unos músculos del tallo tiran de él
The wind pushes the bud round each day¦El viento empuja el capullo cada día
A snap costs energy; traps reopen only a few times¦Cerrarse gasta energía; reabre pocas veces
Snapping too often would tire out its muscles¦Cerrarse a menudo cansaría sus músculos
Its trigger hairs can only sense things at night¦Sus pelos sensores solo sienten de noche
It cannot feel anything lighter than a large fly¦No siente nada más ligero que una mosca
`);
