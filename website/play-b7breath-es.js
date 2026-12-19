/* Middle-school game b7breath (H217, breathing and respiration): play-screen text in Spanish. Unreviewed translation. */
PLAY('es', `
@b7breath
h¦Divide un ritmo entre el otro para saber "cuántas veces". Multiplica las respiraciones por los litros de cada respiración. Para el oxígeno que se queda, halla primero qué porcentaje del aire guarda el cuerpo.
1¦Dos trabajos distintos¦La <b>respiración pulmonar</b> mete y saca aire de los pulmones. Entonces, ¿qué es la <b>respiración celular</b>?¦La respiración celular es un proceso químico en cada célula: la glucosa se descompone, casi siempre con oxígeno, para liberar energía para la célula. Respirar solo trae el oxígeno y se lleva el dióxido de carbono.
2¦Después de saltar a la comba¦En reposo, Asha hace <b>15 respiraciones</b> por minuto. Justo después de saltar a la comba hace <b>45 respiraciones</b> por minuto. ¿Cuántas veces más rápido respira?¦45 ÷ 15 = 3, así que respira 3 veces más rápido. Sus músculos en acción respiran más deprisa, necesitan más oxígeno y producen más dióxido de carbono que expulsar.
3¦Aire cada minuto¦En reposo, cada respiración mueve unos <b>0.5 L</b> de aire. Si haces <b>16 respiraciones</b> por minuto, ¿cuántos litros de aire entran cada minuto?¦Aire por minuto = 16 × 0.5 L = 8 L. Son unas 8 botellas grandes de aire cada minuto, aunque estés sentado.
4¦El aire que sale¦Comparado con el aire que <b>inspiras</b>, ¿qué cambia en el aire que <b>espiras</b>?¦Tus células toman algo de oxígeno para la respiración y añaden dióxido de carbono, así que el aire espirado tiene menos oxígeno (cerca del 16 %) y más dióxido de carbono (cerca del 4 %). Aún tiene mucho nitrógeno y algo de oxígeno.
5¦Oxígeno que se queda¦Riya respira <b>8 L</b> de aire cada minuto. El aire inspirado tiene <b>21 %</b> de oxígeno y el espirado <b>16 %</b>. ¿Cuántos litros de oxígeno guarda su cuerpo cada minuto?¦Su cuerpo guarda 21 % − 16 % = 5 % del aire como oxígeno. El 5 % de 8 L = 8 × 5 ÷ 100 = 0.4 L de oxígeno cada minuto.
6¦Piernas doloridas¦En un <b>sprint de 100 m</b>, los músculos de las piernas no reciben oxígeno lo bastante rápido y empiezan a doler. ¿Qué se acumula en ellos?¦Sin suficiente oxígeno, las células del músculo pasan a la respiración anaerobia: glucosa → ácido láctico + un poco de energía. El ácido láctico causa el dolor, y respirar hondo después aporta el oxígeno para eliminarlo.
7¦Branquias de pez¦Un pez pequeño hace pasar <b>2 L</b> de agua por sus branquias cada minuto. Cada litro de esa agua lleva <b>8 mg</b> de oxígeno disuelto. ¿Cuántos miligramos de oxígeno pasan por sus branquias cada minuto?¦Oxígeno = 2 L × 8 mg por litro = 16 mg cada minuto. Las branquias, finas y como plumas, tienen mucha superficie llena de sangre, así que el pez puede tomar gran parte de ese oxígeno.
8¦Plantas de noche¦Una planta en maceta pasa toda la noche dentro de un <b>frasco de vidrio cerrado</b>, a oscuras. ¿Qué gas desprende la planta por la noche?¦Las plantas respiran siempre, como los animales: usan oxígeno y desprenden dióxido de carbono. De día también fabrican alimento por fotosíntesis y desprenden más oxígeno del que usan, pero a oscuras solo hay respiración.
`);
LABELS('es', `
times faster¦veces más rápido
air per minute (L)¦aire por minuto (L)
oxygen kept (L/min)¦oxígeno que se queda (L/min)
oxygen past the gills (mg/min)¦oxígeno por las branquias (mg/min)
at rest: 15 breaths/min¦en reposo: 15 resp./min
after skipping: 45 breaths/min¦tras saltar: 45 resp./min
at rest¦en reposo
after skipping¦tras saltar a la comba
breaths/min¦resp./min
each breath¦cada respiración
in: 21 % oxygen¦inspirado: 21 % de oxígeno
out: 16 % oxygen¦espirado: 16 % de oxígeno
breathed in¦aire inspirado
breathed out¦aire espirado
of water each minute¦de agua por minuto
oxygen in each litre¦de oxígeno por litro
Moving air into and out of the lungs¦Meter y sacar aire de los pulmones
Cells breaking down food to release energy¦Células que rompen alimento para dar energía
The heart pumping blood round the body¦El corazón que bombea sangre por el cuerpo
Plants making food from sunlight¦Plantas que fabrican alimento con luz
More oxygen and less carbon dioxide¦Más oxígeno y menos dióxido de carbono
Less oxygen and more carbon dioxide¦Menos oxígeno y más dióxido de carbono
The very same gases in the same amounts¦Los mismos gases en las mismas cantidades
No oxygen and no nitrogen left at all¦Ya no queda nada de oxígeno ni de nitrógeno
Carbon dioxide trapped in the bones¦Dióxido de carbono atrapado en los huesos
Extra oxygen stored in the muscle¦Oxígeno extra guardado en el músculo
Lactic acid, made without oxygen¦Ácido láctico, hecho sin oxígeno
Water from the sweat on the skin¦Agua del sudor de la piel
Oxygen, from making its food¦Oxígeno, al fabricar su propio alimento
Carbon dioxide, from respiration¦Dióxido de carbono, de la respiración
No gas: plants rest at night¦Ningún gas: de noche las plantas descansan
Nitrogen, pulled up by the roots¦Nitrógeno, que suben las raíces del suelo
`);
