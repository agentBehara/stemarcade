/* Real-world game hsspam (H168, spam filters): play-screen text in Spanish. Unreviewed translation. */
PLAY('es', `
@hsspam
h¦Primero convierte los porcentajes en cantidades: el 60 % de 300 es 0.6 × 300. Para una probabilidad «dado» algo, divide por el tamaño del grupo dentro del cual miras. La exhaustividad (recall) mira dentro de todo el spam real; la precisión mira dentro de todo lo que el filtro marcó.
1¦Primera estimación¦Un filtro aprende de <b>1000</b> correos de entrenamiento que unas personas han etiquetado. <b>300</b> de ellos están etiquetados como spam. Antes de mirar ninguna palabra, ¿cuál es su estimación inicial P(spam) para un correo nuevo, en %?¦P(spam) = 300 ÷ 1000 = 0.3 = 30 %. Esta estimación inicial se llama probabilidad a priori: es lo que el filtro cree antes de leer cualquier pista del correo.
2¦Contar una palabra pista¦De los <b>1000</b> correos de entrenamiento, <b>300</b> son spam y <b>700</b> son normales. La palabra «premio» aparece en el <b>60 %</b> del spam y en el <b>5 %</b> de los correos normales. ¿Cuántos correos de entrenamiento contienen «premio»?¦Spam con «premio»: 60 % × 300 = 0.6 × 300 = 180. Normales con «premio»: 5 % × 700 = 0.05 × 700 = 35. En total, 180 + 35 = 215 correos contienen la palabra.
3¦Regla de Bayes¦Exactamente <b>215</b> correos de entrenamiento contienen «premio»: <b>180</b> spam y <b>35</b> normales. Llega un correo nuevo que contiene «premio». ¿Cuál es P(spam | «premio»), la probabilidad de que sea spam, en %?¦Mira solo dentro de los 215 correos con la palabra: P(spam | «premio») = 180 ÷ 215 ≈ 0.837 = 83.7 %. Esta es la regla de Bayes: 0.6 × 0.3 ÷ 0.215 ≈ 0.837. La pista subió la probabilidad desde el 30 % a priori hasta cerca del 84 %.
4¦Primera pregunta¦Un <b>árbol de decisión</b> clasifica correos con preguntas de sí o no. Cada panel muestra cómo una pregunta dividiría los mismos <b>20</b> correos de entrenamiento: <b>10</b> spam (naranja) y <b>10</b> normales (azul). ¿Qué pregunta debe hacer primero el árbol?¦«¿Contiene premio?» deja 9 spam + 1 normal en el lado del sí y 1 spam + 9 normales en el lado del no, así que cada grupo es en un 90 % de un solo tipo. Las demás dejan grupos mezclados, como 6 + 5 y 4 + 5 para «¿tiene un enlace?». El árbol pregunta primero lo que deja los grupos más puros.
5¦Exhaustividad¦El filtro se prueba con correos nuevos que nunca ha visto. Entre ellos hay <b>60</b> correos spam, y el filtro atrapa <b>54</b> (los manda a la carpeta de spam). La exhaustividad (recall) es la parte de todo el spam real que atrapa. ¿Cuál es su exhaustividad, en %?¦Exhaustividad = spam atrapado ÷ todo el spam real = 54 ÷ 60 = 0.9 = 90 %. Los otros 60 − 54 = 6 correos spam se colaron en la bandeja de entrada.
6¦Precisión¦En la misma prueba el filtro marcó <b>72</b> correos como spam, y <b>54</b> de ellos eran spam de verdad. La precisión es la parte de los correos marcados que realmente son spam. ¿Cuál es su precisión, en %?¦Precisión = spam real marcado ÷ todos los marcados = 54 ÷ 72 = 0.75 = 75 %. Los otros 72 − 54 = 18 correos marcados eran correo real enviado a la carpeta de spam por error. Un filtro puede atrapar casi todo el spam y aun así esconder mucho correo real; por eso se miden la exhaustividad y la precisión.
7¦Perfecto en la práctica¦Un filtro nuevo acierta el <b>100 %</b> con sus correos de entrenamiento, pero solo el <b>70 %</b> con correos nuevos. ¿Qué salió mal?¦Acertar el 100 % con correos que ya ha visto pero solo el 70 % con los nuevos significa que aprendió detalles de esos ejemplos exactos en lugar de patrones que sirven para otros casos: sobreajuste. Por eso un modelo siempre se prueba con datos apartados, nunca con sus propios datos de entrenamiento.
8¦Más vale prevenir¦Los ingenieros suelen ajustar un filtro de spam para que <b>rara vez</b> envíe un correo real a la carpeta de spam, aunque entonces llegue algo más de spam a la bandeja de entrada. ¿Por qué?¦Un correo real perdido en la carpeta de spam, como un mensaje del colegio o una respuesta sobre un empleo, puede costar mucho, mientras que un spam de más en la bandeja de entrada se borra en un segundo. Por eso los filtros piden pruebas fuertes antes de marcar un correo: ceden un poco de exhaustividad para mantener alta la precisión.
`);
LABELS('es', `
P(spam) from training (%)¦P(spam) según el entrenamiento (%)
emails with the clue word¦correos con la palabra pista
P(spam | clue word) (%)¦P(spam | palabra pista) (%)
recall of the filter (%)¦exhaustividad del filtro (%)
precision of the filter (%)¦precisión del filtro (%)
Has a link?¦¿Tiene un enlace?
Sent on a weekday?¦¿Enviado entre semana?
Contains "prize"?¦¿Contiene «premio»?
Longer than 100 words?¦¿Más de 100 palabras?
The new emails are all mislabelled¦Los correos nuevos están mal etiquetados
It memorised the examples: overfitting¦Memorizó los ejemplos: sobreajuste
It needs more computer memory¦Necesita más memoria de ordenador
Test it again on the training emails¦Probarlo otra vez con los de entrenamiento
A spam folder holds only a few emails¦La carpeta de spam admite pocos correos
Spam emails are always harmless¦El spam nunca hace daño
It makes the filter learn faster¦Así el filtro aprende más rápido
Missing a real email usually costs more¦Perder un correo real suele costar más
sp: prize¦premio
sp: spam¦spam
sp: normal¦normal
sp: training emails¦correos de entrenamiento
sp: labelled spam¦etiquetados como spam
sp: learning¦aprendiendo
sp: filter¦filtro
sp: emails with the word¦correos con la palabra
sp: yes¦sí
sp: no¦no
sp: inbox¦bandeja de entrada
sp: spam folder¦carpeta de spam
sp: real spam¦spam real
sp: recall¦exhaustividad
sp: precision¦precisión
sp: flagged¦marcados
sp: right answers¦aciertos
sp: new emails¦correos nuevos
sp: strictness¦rigor
`);
