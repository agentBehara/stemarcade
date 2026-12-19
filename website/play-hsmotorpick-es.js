/* Real-world game hsmotorpick (H63, picking the right electric motor): play-screen text in Spanish. */
PLAY('es', `
@hsmotorpick
h¦Para elegir, pregúntate qué necesita más el trabajo: pasos exactos sin sensor, un ángulo sostenido con realimentación, larga vida a alta velocidad o robustez con la red eléctrica. Para los números, divide una vuelta (360° o el avance del tornillo) entre los pasos por vuelta, y la potencia de salida entre la de entrada.
1¦Imprimir a pasos¦Una impresora 3-D debe mover su cabezal en <b>pasos exactos y repetibles</b> y <b>no tiene sensor de posición</b>. ¿Qué motor sirve para el trabajo?¦Un motor paso a paso gira el mismo ángulo fijo por cada pulso que recibe, así que la impresora sabe dónde está el cabezal solo contando pulsos. Los demás giran de forma continua y no conocen su posición sin un sensor.
2¦Un paso¦Un motor paso a paso da <b>200 pasos</b> en una vuelta completa de <b>360°</b>. Ajusta el ángulo de <b>un paso</b>.¦360 ÷ 200 = 1.8° por paso. Envía 50 pulsos al motor y gira 50 × 1.8 = 90°, un cuarto de vuelta.
3¦De pasos a milímetros¦El mismo motor de <b>200 pasos</b> gira un husillo que mueve el cabezal <b>8 mm</b> por vuelta. Ajusta cuánto avanza el cabezal en <b>un paso</b>, en mm.¦Distancia por paso = 8 ÷ 200 = 0.04 mm, más fino que un cabello. Así, 25 pasos mueven el cabezal solo 1 mm, y por eso las impresoras colocan el plástico con tanta precisión.
4¦Motor de dron¦Un motor de dron debe ser <b>ligero</b>, <b>eficiente</b> y girar muy rápido durante horas <b>sin piezas que rocen y se desgasten</b>. ¿Qué motor sirve?¦Un motor BLDC conmuta sus bobinas electrónicamente, así que ninguna escobilla roza un colector: poco desgaste, pocas pérdidas, y su ligera campana de imanes gira miles de veces por minuto. Las escobillas se gastan; los motores paso a paso y de inducción son pesados para su potencia.
5¦Articulación de robot¦Una articulación de un brazo robótico debe girar a un <b>ángulo exacto</b>, mantenerlo con carga y <b>comprobar su propia posición</b>. ¿Qué motor sirve?¦Un servo mide su ángulo, lo compara con el objetivo y corrige cualquier error, incluso cuando la carga empuja. Un motor paso a paso sin realimentación puede perder pasos con carga y no enterarse nunca.
6¦Eficiencia de la bomba¦El motor de inducción de una bomba de agua recibe <b>2.0 kW</b> de potencia eléctrica y entrega <b>1.5 kW</b> de potencia mecánica. Ajusta su eficiencia.¦Eficiencia = salida ÷ entrada = 1.5 ÷ 2.0 = 0.75 = 75 %. Los otros 0.5 kW se convierten en calor en los devanados, el hierro y los cojinetes.
`);
LABELS('es', `
stepper¦paso a paso
BLDC¦BLDC
induction¦inducción
universal¦universal
brushed DC¦CC con escobillas
servo¦servo
3-D printer¦impresora 3D
drone¦dron
robot arm joint¦articulación del brazo robótico
steps per turn¦pasos por vuelta
turn¦vuelta
one step¦un paso
per turn¦por vuelta
zoomed view of the head¦vista ampliada del cabezal
pump¦bomba
induction motor¦motor de inducción
electrical in¦entrada eléctrica
mechanical out¦salida mecánica
heat¦calor
step angle (°)¦ángulo de paso (°)
distance per step (mm)¦distancia por paso (mm)
efficiency (%)¦eficiencia (%)
Brushless DC (BLDC) motor¦Motor CC sin escobillas (BLDC)
Stepper motor¦Motor paso a paso
Induction motor¦Motor de inducción
Universal motor¦Motor universal
Brushed DC motor¦Motor CC con escobillas
Servo motor (motor + position feedback)¦Servo (motor + sensor de posición)
Stepper motor without feedback¦Paso a paso sin realimentación
`);
