/* Physics game hsrelay (H98, relays): play-screen text in Spanish. */
PLAY('es', `
@hsrelay
h¦Pasa los mA a A (÷ 1000) antes de multiplicar. Para la capacidad de los contactos, calcula primero la corriente de la carga y luego elige la menor capacidad por encima de ella.
1¦Corriente de la bobina¦La bobina de un relé es de <b>12 V</b> y tiene una resistencia de <b>240 Ω</b>. Ajusta la corriente que pasa por la bobina, en mA.¦I = V ÷ R = 12 ÷ 240 = 0.05 A, y 0.05 × 1000 = 50 mA. Esta pequeña corriente basta para atraer la armadura y conmutar una carga mucho mayor.
2¦Capacidad de los contactos¦Un relé va a conmutar un calefactor de <b>2 kW</b> en la red de <b>230 V</b>. Sus contactos deben soportar más que la corriente de la carga. ¿Cuál es el relé más pequeño que es seguro?¦Corriente de la carga I = P ÷ V = 2000 ÷ 230 ≈ 8.7 A. Unos contactos de 5 A u 8 A están por debajo de 8.7 A y se recalentarían; 10 A es la menor capacidad por encima (16 A también sirve, pero es más de lo necesario).
3¦Elige el relé: calor¦Elige un tipo de relé para cada tarea. <b>Tarea 1</b>: encender y apagar un calefactor sin ruido, muchas veces por minuto. <b>Tarea 2</b>: desconectar un motor que sigue consumiendo demasiada corriente y se está recalentando.¦Tarea 1: un relé de estado sólido (SSR) conmuta con un semiconductor, sin contactos móviles, así que es silencioso, rápido y no se desgasta. Tarea 2: un relé térmico de sobrecarga se calienta con la corriente del motor y dispara cuando la corriente sigue demasiado alta durante demasiado tiempo.
4¦Elige el relé: tiempo e imanes¦Elige un tipo de relé para cada tarea. <b>Tarea 1</b>: la luz de una escalera que se apaga sola <b>2 minutos</b> después de pulsar el botón. <b>Tarea 2</b>: una alarma que detecta cuándo se abre una puerta con un pequeño imán en el canto.¦Tarea 1: un relé temporizado mantiene la luz encendida un tiempo fijado (aquí 2 minutos) y luego la apaga solo. Tarea 2: un interruptor reed en el marco se cierra cuando el imán de la puerta está cerca; al abrir la puerta el imán se aleja y el reed se abre.
5¦Potencia de un relé reed¦Un pequeño <b>relé reed</b> tiene una bobina enrollada sobre un tubo de vidrio sellado. La bobina es de <b>5 V</b> y consume <b>10 mA</b>. Ajusta la potencia que usa la bobina, en mW.¦10 mA = 0.01 A, así que P = VI = 5 × 0.01 = 0.05 W, y 0.05 × 1000 = 50 mW. El campo de la bobina imanta las dos láminas de hierro, que se atraen y se tocan.
6¦Elige el relé: cortes de luz y protecciones¦Elige un tipo de relé para cada tarea. <b>Tarea 1</b>: una válvula de jardín debe quedarse en su última posición durante un corte de luz, sin gastar energía para mantenerla. <b>Tarea 2</b>: una máquina de corte debe pararse con total seguridad siempre que se abra su protección.¦Tarea 1: un relé biestable cambia con un pulso corto y luego se queda donde está sin energía, así que un corte de luz no lo cambia. Tarea 2: un relé de seguridad usa contactos dobles que se vigilan a sí mismos, así que un solo fallo no puede dejar la máquina en marcha con la protección abierta.
7¦Diodo en la bobina¦Un transistor enciende y apaga la bobina de un relé de <b>12 V</b>. Se conecta un diodo en paralelo con la bobina, apuntando hacia <b>+12 V</b> para que no conduzca mientras la bobina está encendida. ¿Para qué sirve?¦El campo magnético de una bobina almacena energía. Cuando el transistor se apaga, la bobina intenta mantener su corriente y puede producir un pico de cientos de voltios que destruiría el transistor. El diodo deja que esa corriente circule por la bobina y se extinga sin peligro.
8¦¿NA o NC?¦Un relé tiene los terminales <b>COM</b>, <b>NO</b> y <b>NC</b>. Una bomba debe <b>funcionar mientras la bobina está apagada</b> y pararse cuando la bobina se activa. ¿Por qué dos terminales hay que conectar la bomba?¦NC (normalmente cerrado) toca COM mientras la bobina está apagada, así que la bomba funciona. Al activar la bobina se atrae la armadura, que mueve COM de NC a NO (normalmente abierto), corta el circuito de la bomba y la para.
`);
LABELS('es', `
coil current (mA)¦corriente de la bobina (mA)
coil power (mW)¦potencia de la bobina (mW)
5 A contacts¦contactos de 5 A
8 A contacts¦contactos de 8 A
10 A contacts¦contactos de 10 A
16 A contacts¦contactos de 16 A
SSR; thermal overload¦SSR; sobrecarga térmica
Reed; time delay¦Reed; temporizado
Thermal overload; SSR¦Sobrecarga térmica; SSR
Latching; reed¦Biestable; reed
Latching; SSR¦Biestable; SSR
Time delay; reed¦Temporizado; reed
Safety; latching¦Seguridad; biestable
Time delay; latching¦Temporizado; biestable
Reed; SSR¦Reed; SSR (estado sólido)
Latching; safety¦Biestable; seguridad
Turns AC into DC for the coil¦Convierte la CA en CC para la bobina
Gives the coil current a path at switch-off¦Da un camino a la corriente de la bobina al apagarla
Makes the armature pull in faster¦Hace que la armadura se atraiga más rápido
Limits the coil current while it is on¦Limita la corriente de la bobina mientras está encendida
COM and NC¦COM y NC
COM and NO¦COM y NO
NO and NC¦NO y NC
The two coil pins¦Los dos pines de la bobina
spring¦muelle
armature¦armadura
iron core¦núcleo de hierro
coil¦bobina
contacts¦contactos
lamp¦lámpara
heater¦calefactor
motor¦motor
magnet¦imán
door¦puerta
alarm¦alarma
button¦botón
glass tube¦tubo de vidrio
blades¦láminas
valve¦válvula
power¦red eléctrica
guard¦protección
cutter¦cuchilla
diode¦diodo
transistor¦transistor
pump¦bomba
`);
