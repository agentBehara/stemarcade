/* Real-world game csfailsafe (H143, career case file: single point of failure): play-screen text in Spanish. */
PLAY('es', `
@csfailsafe
h¦Sigue cada camino desde la fuente hasta el trabajo que hace: una pieza por la que pasan todos los caminos, sin un segundo camino que la rodee, es un punto único de fallo. Para piezas independientes multiplica las probabilidades; con potencias de diez, suma los exponentes. Para votar 2 de 3, ordena las lecturas y toma la del medio.
1¦Expediente: el dron¦<b>Expediente:</b> eres la persona <b>ingeniera de seguridad</b> que revisa el diseño de un dron de reparto antes de que pueda volar sobre viviendas. Sigue cómo llegan la energía y las señales a los <b>cuatro motores</b> en el diagrama. ¿Cuál de estas piezas es un <b>punto único de fallo</b>, una cuyo fallo, por sí solo, haría caer el dron?¦Cada batería y cada ordenador de vuelo tiene un gemelo que puede tomar el relevo, y si falla la cámara el dron aún puede volver a casa. Pero la energía de las dos baterías llega a los cuatro motores a través del único conector, así que si este falla todos los motores se paran a la vez. La solución es un segundo camino de energía separado.
2¦El ascensor¦Siguiente expediente: un ascensor para un hospital. Estudia la sala de máquinas y la cabina en el diagrama. ¿Cuál de estas piezas es un <b>punto único de fallo</b> para evitar que la cabina caiga?¦Cualquiera de los cuatro cables podría sostener la cabina por sí solo, y cada sensor de puerta tiene un gemelo; la luz es única, pero la cabina sigue segura sin ella. El único freno del eje del motor es lo único que mantiene quieta la cabina, sin respaldo, así que un ascensor real añade un segundo freno y un paracaídas que se agarra a las guías.
3¦Dos sensores¦El <b>sensor de ángulo</b> de un avión (una pequeña veleta en el morro) da una lectura errónea en cerca de <b>1 de cada 10 000</b> vuelos, una probabilidad de <b>10⁻⁴</b>. Se añade un segundo sensor <b>independiente</b>. La probabilidad de que <b>ambos</b> fallen en el mismo vuelo es 1 entre 10ⁿ. Ajusta <b>n</b>.¦Las probabilidades independientes se multiplican: 10⁻⁴ × 10⁻⁴ = 10⁻⁸, porque los exponentes se suman, 4 + 4 = 8. Es cerca de 1 vuelo de cada 100 000 000, pero solo si nada (el mismo choque con un ave, el mismo error de software) puede hacer fallar a los dos a la vez.
4¦Tres sensores¦Se añade un tercer sensor de ángulo independiente, que también falla en cerca de <b>1 de cada 10 000</b> vuelos. Los <b>tres</b> tienen que fallar en el mismo vuelo para engañar al sistema. La probabilidad es 1 entre 10ⁿ. Ajusta <b>n</b>.¦10⁻⁴ × 10⁻⁴ × 10⁻⁴ = 10⁻¹², porque 4 + 4 + 4 = 12: un vuelo entre un billón. Cada sensor independiente extra hace un fallo total otras 10 000 veces menos probable.
5¦Dos de tres¦Ahora el ordenador <b>vota</b>: usa la lectura que respaldan al menos <b>2 de los 3</b> sensores, que es la lectura del medio (la mediana). El sensor A marca <b>12°</b>, el sensor B marca <b>40°</b> y el sensor C marca <b>12°</b>. Ajusta el ángulo votado.¦Ordenadas, las lecturas son 12°, 12°, 40°, y la del medio es 12°. Dos sensores coinciden, así que el 40° erróneo queda descartado por mayoría. Un promedio, (12 + 40 + 12) ÷ 3 = 64 ÷ 3 ≈ 21°, habría dejado que el único sensor malo arrastrara el valor muy lejos.
6¦La regla de votación¦La regla es: <b>actuar</b> solo si <b>al menos 2 de los 3</b> sensores dicen sí. La tabla de verdad recoge las <b>8</b> combinaciones de sí (1) y no (0) para los sensores A, B y C. ¿En cuántas filas dice la regla que hay que actuar?¦Las filas con dos o tres síes son 011, 101, 110 y 111, así que 4 de las 8 filas dicen actuar. Tres filas tienen un sí y una fila no tiene ninguno: 4 + 3 + 1 = 8.
7¦No coinciden¦En un vuelo de prueba un avión tiene solo <b>dos</b> sensores de ángulo. Uno marca <b>5°</b> y el otro <b>25°</b>. Un sistema automático que baja el morro usa este ángulo. ¿Qué debe hacer el diseño?¦Con solo dos sensores que no coinciden, el ordenador no puede saber cuál está mal, y actuar con un ángulo erróneo es el peligro. Por eso el diseño seguro detiene la acción automática y avisa a la tripulación, que puede consultar otros instrumentos. Hay quien piensa que la automatización debería seguir ayudando en un momento difícil; la forma de tener ambas cosas es usar tres sensores y una votación.
8¦La lección¦Tras la revisión, el diseño compara <b>dos</b> sensores y muestra un aviso de desacuerdo. ¿Por qué los <b>avisos</b> claros y la <b>formación</b> de los pilotos importan tanto como el hardware extra?¦El hardware aún puede fallar de formas que nadie previó, así que la última línea de defensa es una tripulación que recibe un aviso claro, sabe qué hace el sistema y ha practicado cómo desconectarlo. En el caso real, los manuales de los pilotos al principio no describían el MCAS; la vuelta al servicio añadió formación sobre él.
`);
LABELS('es', `
battery pack¦batería
power connector¦conector de energía
motors¦motores
GPS¦GPS
flight computer¦ordenador de vuelo
camera¦cámara
power¦energía
signals¦señales
drive wheel¦polea motriz
steel ropes¦cables de acero
door sensor¦sensor de puerta
brake¦freno
motor¦motor
controller¦controlador
ceiling light¦luz del techo
counterweight¦contrapeso
angle sensor¦sensor de ángulo
computer¦ordenador
voter¦votador
voted angle¦ángulo votado
act?¦¿actuar?
yes¦sí
no¦no
rows that say act¦filas que dicen actuar
angle sensors¦sensores de ángulo
tail control¦mando de cola
cockpit display¦pantalla de cabina
exponent n (1 in 10ⁿ)¦exponente n (1 entre 10ⁿ)
voted angle (°)¦ángulo votado (°)
One battery pack¦Una batería
One flight computer¦Un ordenador de vuelo
The camera¦La cámara
The power connector¦El conector de energía
One steel rope¦Un cable de acero
One door sensor¦Un sensor de puerta
The ceiling light¦La luz del techo
The motor brake¦El freno del motor
Trust the higher reading and act¦Fiarse de la lectura alta y actuar
Use their average and act¦Usar su promedio y actuar
Switch it off and warn the pilots¦Apagarlo y avisar a los pilotos
Trust the lower reading and act¦Fiarse de la lectura baja y actuar
Extra hardware can then be removed¦Así se puede quitar el hardware extra
They make sensor faults impossible¦Hacen imposibles los fallos de sensor
Crews must spot and stop a fault¦La tripulación debe ver y parar fallos
Pilots can then skip their checklists¦Así los pilotos omiten sus listas
`);
