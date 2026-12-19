/* Maths chapter game m6integer: play-screen text in Spanish. */
PLAY('es', `
@m6integer
h¦Dibuja una recta numérica con el 0 en el centro. Muévete a la derecha (arriba) para sumar y a la izquierda (abajo) para restar. La distancia al 0 no tiene en cuenta el signo.
1¦Del más frío al más cálido¦Cuatro pueblos tienen estas temperaturas por la noche: <b>−3 °C, 2 °C, −7 °C y 0 °C</b>. ¿Qué lista va del <b>más frío al más cálido</b>?¦En la recta numérica −7 está más a la izquierda, así que es el más frío. Después vienen −3, 0 y 2: −7 < −3 < 0 < 2.
2¦El submarino sube¦Un submarino está a <b>−40 m</b> (40 m bajo el nivel del mar). Sube <b>15 m</b>. ¿Dónde está ahora?¦−40 + 15 = −25. Ahora el submarino está 25 m bajo el nivel del mar.
3¦Noche fría¦Al mediodía había <b>4 °C</b>. Por la noche había <b>−6 °C</b>. ¿Cuántos grados <b>bajó</b> la temperatura?¦4 − (−6) = 4 + 6 = 10 grados: 4 pasos hasta 0 y luego 6 más.
4¦Lo más lejos del cero¦Una cometa vuela a <b>+12 m</b>, un pez nada a <b>−15 m</b>, un pájaro está a <b>+9 m</b> y un cangrejo está a <b>−4 m</b>. ¿Cuál está <b>más lejos</b> del nivel del mar?¦La distancia al 0 es el valor absoluto: |+12| = 12, |+9| = 9, |−15| = 15, |−4| = 4. El pez a −15 m es el que está más lejos.
5¦Puntos del concurso¦En un concurso, una respuesta correcta da <b>+10</b> y una incorrecta da <b>−5</b>. Un equipo tiene <b>3 correctas</b> y <b>7 incorrectas</b>. ¿Cuántos puntos tiene?¦3 × 10 + 7 × (−5) = 30 − 35 = −5.
6¦Colina y lago¦La cima de una colina está a <b>+350 m</b>. El fondo de un lago está a <b>−150 m</b>. ¿Cuánto más alta está la cima?¦350 − (−150) = 350 + 150 = 500 m.
7¦La buceadora baja¦Una buceadora empieza en el nivel del mar. Baja <b>4 m</b> cada minuto. ¿Dónde está después de <b>6 minutos</b>?¦6 × (−4) = −24. Está 24 m bajo el nivel del mar.
8¦Más doce¦¿Qué multiplicación da <b>+12</b>?¦Dos negativos dan un positivo: (−3) × (−4) = +12. Cada una de las otras tiene un número negativo, así que da −12.
`);
LABELS('es', `
submarine level (m)¦nivel del submarino (m)
fall in temperature (°C)¦bajada de temperatura (°C)
team score¦puntos del equipo
height difference (m)¦diferencia de altura (m)
diver level (m)¦nivel de la buceadora (m)
`);
