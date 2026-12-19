/* Real-world game hsfaceid (H140, face unlock): play-screen text in Spanish. */
PLAY('es', `
@hsfaceid
h¦Para la profundidad, multiplica f por b (en metros) y divide entre el desplazamiento d: f y d están en píxeles, así que se cancelan. Para la distancia entre dos listas, resta los números que se corresponden, eleva al cuadrado, suma y saca la raíz cuadrada. Para comparar probabilidades de "1 entre N", divide la N mayor entre la menor.
1¦¿Por qué infrarrojo?¦El teléfono proyecta su cuadrícula de miles de puntos con luz <b>infrarroja</b>, no con luz visible normal. ¿Por qué infrarroja?¦El infrarrojo es invisible para nuestros ojos, así que se pueden lanzar miles de puntos sobre una cara sin deslumbrar a nadie, y como el teléfono trae su propia luz, también funciona en una habitación a oscuras. No es una cámara térmica ni ve bajo la piel: solo mide dónde caen sus propios puntos.
2¦Profundidad por el desplazamiento¦La cámara IR está a <b>b = 0.02 m</b> del proyector de puntos y tiene una distancia focal de <b>f = 600 px</b>. Un punto en la punta de la nariz aparece desplazado <b>d = 40 px</b>. Usa <b>z = f × b ÷ d</b> para hallar a qué distancia del teléfono está la nariz, en metros.¦z = f × b ÷ d = 600 × 0.02 ÷ 40 = 12 ÷ 40 = 0.3 m, unos 30 cm. Un punto más cercano se desplazaría más (una d mayor), así que la profundidad de cada punto sale de su propio desplazamiento.
3¦¿A qué distancia?¦Una plantilla real tiene muchos números; aquí se reduce a dos. La cara <b>guardada</b> da <b>(3, 4)</b> y un <b>nuevo escaneo</b> da <b>(6, 8)</b>. Indica la distancia entre las dos plantillas.¦distancia = √((6 − 3)² + (8 − 4)²) = √(3² + 4²) = √(9 + 16) = √25 = 5. Una plantilla real con muchos números funciona igual: eleva al cuadrado cada diferencia, súmalas todas y saca la raíz cuadrada.
4¦¿Se desbloquea o no?¦El teléfono solo se desbloquea cuando la distancia entre el nuevo escaneo y la plantilla guardada está por debajo del <b>umbral</b>, que vale <b>0.6</b>. Un nuevo escaneo da una distancia de <b>0.4</b>. ¿Qué pasa?¦Una distancia de 0.4 está por debajo del umbral de 0.6, así que el nuevo escaneo se parece lo bastante a la plantilla guardada y el teléfono se desbloquea. Dos escaneos de la misma cara nunca son exactamente iguales, así que un teléfono que esperara una distancia de 0 dejaría fuera a su dueño siempre.
5¦Probabilidades más seguras¦El sistema A acepta por error a un desconocido cualquiera <b>1 vez de cada 50 000</b>. El sistema B, con sensor de profundidad, lo hace <b>1 vez de cada 1 000 000</b>. ¿Cuántas veces menos probable es una coincidencia falsa con el sistema B?¦1 000 000 ÷ 50 000 = 20, así que es 20 veces menos probable que el sistema B deje pasar a un desconocido. Restar las probabilidades no sirve para compararlas: "cuántas veces" significa dividir.
6¦Un umbral más estricto¦Una <b>aceptación falsa</b> deja pasar a un desconocido; un <b>rechazo falso</b> deja fuera al dueño. El umbral se hace más estricto: baja de <b>0.6</b> a <b>0.4</b>, así que un escaneo debe parecerse más. ¿Qué pasa?¦Con un límite de 0.4 en lugar de 0.6, las caras de desconocidos, que suelen estar lejos de la plantilla, casi nunca se acercan lo suficiente, así que bajan las aceptaciones falsas. Pero los escaneos del propio dueño (gafas nuevas, poca luz, la cabeza inclinada) fallan el límite más estrecho más a menudo, así que suben los rechazos falsos. Todo umbral cambia un error por el otro.
7¦Una foto impresa¦Alguien pone delante del teléfono una <b>foto</b> impresa y nítida de la cara del dueño. ¿Por qué la rechaza un desbloqueo facial que mide profundidad?¦En una foto plana todos los puntos están casi a la misma profundidad, así que el mapa de profundidad es una hoja plana sin nariz, cuencas de los ojos ni mejillas, y sus números quedan lejos de la plantilla del dueño. El papel sí refleja los puntos; lo que lo delata es la forma que falta.
8¦Gemelos idénticos¦Los gemelos idénticos pueden tener una forma de cara casi igual. ¿Qué significa esto para el desbloqueo facial?¦El teléfono solo compara la forma de la cara, no el ADN ni las huellas. La plantilla de un gemelo puede estar tan cerca de la del dueño que la distancia quede por debajo del umbral, por eso los fabricantes aconsejan un código a quien tenga un gemelo o un hermano muy parecido que pueda tomar el teléfono.
`);
LABELS('es', `
dot projector¦proyector de puntos
IR camera¦cámara IR
stored face¦cara guardada
new scan¦nuevo escaneo
unlock threshold¦umbral de desbloqueo
false match¦coincidencia falsa
owner¦dueño
strangers¦desconocidos
match distance¦distancia de coincidencia
printed photo¦foto impresa
face distance z (m)¦distancia a la cara z (m)
template distance¦distancia entre plantillas
times less likely (×)¦veces menos probable (×)
It senses the heat of the skin¦Detecta el calor de la piel
It shows the colours of the face¦Muestra los colores de la cara
Invisible, and works in the dark¦Es invisible y va a oscuras
It sees through the skin to bones¦Ve a través de la piel
Locked: it must be above 0.6¦Bloqueado: debe pasar de 0.6
Unlocks: 0.4 is within the limit¦Se abre: 0.4 cumple el límite
Locked: only 0 means the same face¦Bloqueado: solo 0 es la misma cara
Unlocks only at exactly 0.6¦Se abre solo con 0.6 exacto
More false accepts, fewer false rejects¦Más aceptaciones falsas, menos rechazos
Fewer false accepts and false rejects¦Menos aceptaciones y rechazos falsos
More false accepts and false rejects¦Más aceptaciones y rechazos falsos
Fewer false accepts, more false rejects¦Menos aceptaciones falsas, más rechazos
A photo is flat: it has no depth¦La foto es plana: no tiene relieve
A photo has the wrong colours¦La foto tiene colores erróneos
A photo is too small and blurry¦La foto es pequeña y borrosa
Paper blocks all infrared light¦El papel frena todo el infrarrojo
Never fooled: twins have different DNA¦Nunca: los gemelos tienen otro ADN
Never fooled: it scans fingerprints too¦Nunca: también lee las huellas
A twin may unlock it: use a passcode¦Un gemelo puede abrirlo: usa código
Twins can never set up face unlock¦Los gemelos no pueden activarlo
`);
