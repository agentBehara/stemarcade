/* Physics chapter game p9sound (H205, Grade 9, sound, echo and hearing): play-screen text in Spanish. */
PLAY('es', `
@p9sound
h¦En un eco el sonido va y vuelve, así que divide entre dos la distancia total. Pasa los kHz a Hz (× 1000) antes de dividir.
1¦Aire apretado¦Un diapasón vibra y envía sonido por el aire. En el dibujo, en algunas zonas las partículas de aire están muy juntas. ¿Cómo se llaman esas zonas?¦Donde las partículas se juntan la presión es alta: una compresión. Donde se separan es una rarefacción. Las crestas y los valles son de las ondas transversales, como las ondas en el agua.
2¦Dos sonidos¦En la misma pantalla se ven dos sonidos. El sonido A tiene una frecuencia de <b>500 Hz</b> y una onda alta. El sonido B tiene una frecuencia de <b>1000 Hz</b> y una onda de la mitad de altura. ¿Qué es cierto?¦La intensidad depende de la amplitud: la onda de A es más alta, así que A suena más fuerte. El tono depende de la frecuencia: B vibra 1000 veces por segundo, el doble que A, así que B tiene el tono más agudo.
3¦Longitud de onda¦Un altavoz toca una nota de <b>680 Hz</b>. El sonido viaja por el aire a <b>340 m/s</b>. Usa <b>v = fλ</b>. ¿Cuál es la longitud de onda?¦λ = v ÷ f = 340 ÷ 680 = 0.5 m. Es la distancia de una compresión a la siguiente.
4¦¿Lo puedes oír?¦Las personas oyen sonidos de unos <b>20 Hz</b> a <b>20 kHz</b>. ¿Cuál de estas frecuencias puede oír una persona?¦2000 Hz está entre 20 Hz y 20 000 Hz (20 kHz), así que lo oímos. 10 Hz es infrasonido (demasiado grave); 30 000 Hz y 2 000 000 Hz son ultrasonido (demasiado agudos).
5¦Golpe en un riel¦Alguien golpea un riel de acero a <b>1020 m</b>. El sonido por el aire tarda <b>3 s</b> en llegarte. El sonido por el riel llega <b>2.8 s</b> antes. ¿Cuál es la rapidez del sonido en el acero?¦Tiempo en el acero = 3 − 2.8 = 0.2 s. Rapidez = 1020 ÷ 0.2 = 5100 m/s, unas 15 veces más que en el aire (1020 ÷ 3 = 340 m/s).
6¦Eco en un acantilado¦Ana da una palmada y oye el eco de un acantilado <b>1.2 s</b> después. El sonido viaja a <b>340 m/s</b>. ¿A qué distancia está el acantilado?¦El sonido va al acantilado y vuelve: 2d = vt = 340 × 1.2 = 408 m, así que d = 408 ÷ 2 = 204 m.
7¦Distancia mínima para un eco¦El oído conserva un sonido unos <b>0.1 s</b>. Para oír un eco claro, el sonido reflejado debe volver al menos <b>0.1 s</b> después del grito. El sonido viaja a <b>340 m/s</b>. ¿Cuál es la distancia mínima a la pared?¦En 0.1 s el sonido recorre 340 × 0.1 = 34 m, de ida y vuelta. Así que la pared debe estar al menos a 34 ÷ 2 = 17 m.
8¦Profundidad con SONAR¦El SONAR de un barco envía un pulso de ultrasonido hacia abajo. El eco del fondo del mar vuelve <b>2 s</b> después. El sonido viaja en el agua de mar a <b>1500 m/s</b>. ¿Qué profundidad tiene el mar ahí?¦2d = vt = 1500 × 2 = 3000 m, así que d = 3000 ÷ 2 = 1500 m.
`);
LABELS('es', `
wavelength of the note (m)¦longitud de onda de la nota (m)
speed of sound in steel (m/s)¦rapidez del sonido en el acero (m/s)
distance to the cliff (m)¦distancia al acantilado (m)
least distance to the wall (m)¦distancia mínima a la pared (m)
depth of the sea (m)¦profundidad del mar (m)
Compressions¦Compresiones
Rarefactions¦Rarefacciones
Crests of the wave¦Crestas de la onda
Troughs of the wave¦Valles de la onda
A is louder; B has the higher pitch¦A suena más fuerte; B es más agudo
B is louder; A has the higher pitch¦B suena más fuerte; A es más agudo
A is louder and has the higher pitch¦A suena más fuerte y es más agudo
Both have the same loudness and pitch¦Los dos suenan igual de fuerte y agudo
`);
