/* Real-world game cslawai (H146, Career Case File: algorithm on trial): play-screen text in Spanish. */
PLAY('es', `
@cslawai
h¦Pregunta siempre «¿de quiénes?». La exactitud divide entre todas las personas; la tasa de falsos positivos divide entre las personas que no reincidieron; la precisión divide entre las personas marcadas.
1¦Las fichas marcadas¦<b>Expediente:</b> eres auditor de datos de un tribunal y revisas una herramienta de riesgo que marca a personas como de <b>alto riesgo</b> antes del juicio. En el <b>Grupo A</b> ficticio se siguió a <b>100</b> personas durante dos años: <b>50</b> reincidieron y <b>50</b> no. La herramienta había marcado a <b>35</b> de las 50 que reincidieron y a <b>20</b> de las 50 que no. Un <b>falso positivo</b> es una persona marcada que no reincidió. Indica el número de falsos positivos del Grupo A.¦Un falso positivo fue marcado pero no reincidió: son las 20 personas marcadas entre las 50 que no reincidieron. Las 35 marcadas que sí reincidieron son verdaderos positivos, y las 50 − 35 = 15 no marcadas que reincidieron son falsos negativos.
2¦¿Cuántas veces acierta? Grupo A¦Los cuatro recuentos del Grupo A forman una <b>matriz de confusión</b>: marcadas y reincidieron <b>35</b>, marcadas pero no reincidieron <b>20</b>, no marcadas pero reincidieron <b>15</b>, no marcadas y no reincidieron <b>30</b>. La <b>exactitud</b> es la parte de las <b>100</b> personas que la herramienta clasificó bien. Indica la exactitud del Grupo A, en %.¦Aciertos = marcadas que reincidieron + no marcadas que no reincidieron = 35 + 30 = 65 de 100, así que la exactitud es del 65 %. Las otras 20 + 15 = 35 personas fueron errores.
3¦¿Cuántas veces acierta? Grupo B¦El <b>Grupo B</b> ficticio también tiene <b>100</b> personas, pero solo <b>30</b> reincidieron. La herramienta marcó a <b>18</b> de esas 30 y a <b>10</b> de las <b>70</b> que no reincidieron. Indica la exactitud del Grupo B, en %.¦No marcadas y no reincidieron = 70 − 10 = 60. Aciertos = 18 + 60 = 78 de 100, así que la exactitud es del 78 %. El Grupo B puntúa más alto en parte porque más personas suyas no reincidieron, y la mayoría de ellas quedaron, con razón, sin marcar.
4¦Marcadas por error: Grupo A¦La <b>tasa de falsos positivos</b> pregunta: de las personas que <b>no</b> reincidieron, ¿qué parte fue marcada igualmente? En el Grupo A, <b>20</b> de las <b>50</b> personas que no reincidieron fueron marcadas. Indica la tasa de falsos positivos del Grupo A, en %.¦Tasa de falsos positivos = falsos positivos ÷ todas las personas que no reincidieron = 20 ÷ 50 = 0.4 = 40 %. Cuatro de cada diez personas del Grupo A que no reincidieron fueron etiquetadas aun así de alto riesgo.
5¦Marcadas por error: Grupo B¦En el Grupo B, <b>10</b> de las <b>70</b> personas que no reincidieron fueron marcadas. Indica la tasa de falsos positivos del Grupo B, en %.¦Tasa de falsos positivos = 10 ÷ 70 ≈ 0.143 = 14.3 %. Una persona del Grupo A que no va a reincidir tiene 40 ÷ 14.3 ≈ 2.8 veces más probabilidad de ser marcada por error que una persona del Grupo B.
6¦¿Qué significa una marca?¦La <b>precisión</b> hace la pregunta inversa: de las personas que la herramienta <b>marcó</b>, ¿qué parte reincidió? En el Grupo B fueron marcadas <b>28</b> personas y <b>18</b> de ellas reincidieron. Indica la precisión del Grupo B, en %.¦Precisión = 18 ÷ 28 ≈ 0.643 = 64.3 %. En el Grupo A es 35 ÷ 55 ≈ 63.6 %, casi igual: una marca significa casi la misma probabilidad de reincidir en ambos grupos, aunque las tasas de falsos positivos son del 40 % y del 14.3 %.
7¦¿Puede una herramienta ser justa en todo?¦La <b>tasa base</b> (la parte que reincide) es del <b>50 %</b> en el Grupo A y del <b>30 %</b> en el Grupo B. Un lado quiere <b>tasas de error iguales</b> en ambos grupos; el otro quiere <b>precisión igual</b>, para que una marca signifique lo mismo en los dos. ¿Puede una herramienta que comete algunos errores dar a ambos grupos tasas de error iguales y precisión igual?¦No. Las medidas están ligadas: FPR = p ÷ (1 − p) × (1 − precisión) ÷ precisión × TPR, donde p es la tasa base y TPR la parte de quienes reinciden que es marcada. Grupo A: 1 × (20 ÷ 35) × 0.7 = 40 %; Grupo B: (30 ÷ 70) × (10 ÷ 18) × 0.6 ≈ 14.3 %. Con precisión igual, unas tasas base distintas obligan a tasas de error distintas, y al revés. La postura de los creadores (precisión igual: una marca significa lo mismo) y la de los críticos (tasas de error iguales: ningún grupo carga con más marcas falsas) son ideas reales de justicia, así que los tribunales y la sociedad deben elegir el equilibrio y explicarlo.
8¦La lección del auditor¦La lección: la exactitud global fue del <b>65 %</b> en el Grupo A y del <b>78 %</b> en el Grupo B, pero las tasas de error contaban otra historia. Antes de que un tribunal use una herramienta de riesgo, ¿qué debe pedir un auditor?¦La exactitud global (65 % y 78 %) ocultaba tasas de falsos positivos del 40 % y del 14.3 %. Una auditoría informa de cada tasa de error y de la precisión por grupo, de las tasas base y de cómo se registraron los datos, y mantiene a un juez revisando cada puntuación, con derecho a impugnarla. Una promesa o una sola cifra de exactitud no muestran quién carga con los errores, y un umbral más estricto solo cambia falsos positivos por falsos negativos.
`);
LABELS('es', `
Group A¦Grupo A
Group B¦Grupo B
reoffended¦reincidió
did not reoffend¦no reincidió
flagged¦marcadas
not flagged¦no marcadas
flagged as high risk¦marcada de alto riesgo
false positives¦falsos positivos
new cases¦casos nuevos
accuracy¦exactitud
false-positive rate¦tasa de falsos positivos
precision¦precisión
threshold¦umbral
low risk¦riesgo bajo
high risk¦riesgo alto
false positives in Group A¦falsos positivos en el Grupo A
Group A accuracy (%)¦exactitud del Grupo A (%)
Group B accuracy (%)¦exactitud del Grupo B (%)
Group A false-positive rate (%)¦falsos positivos, Grupo A (%)
Group B false-positive rate (%)¦falsos positivos, Grupo B (%)
Group B precision (%)¦precisión del Grupo B (%)
No: with unequal base rates they cannot all match¦No: con tasas base distintas no pueden coincidir todas
Yes: a shared cut-off score makes all of them match¦Sí: un umbral común hace que coincidan todas
Yes: deleting the group column makes them all match¦Sí: borrar la columna del grupo hace que coincidan
Yes: training on more past cases makes them all match¦Sí: entrenar con más casos pasados hace que coincidan
Error rates by group, base rates and human review¦Tasas de error por grupo, tasas base y revisión humana
Just the overall accuracy for everyone together¦Solo la exactitud global de todos juntos
A promise from the makers that the score is right¦Una promesa de los creadores de que la puntuación acierta
One stricter cut-off score used for every person¦Un umbral más estricto para todas las personas
`);
