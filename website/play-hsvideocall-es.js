/* Real-world game hsvideocall (H138, the video call journey): play-screen text in Spanish. Unreviewed translation. */
PLAY('es', `
@hsvideocall
h¦Mantén las unidades claras: 1 Mb = 1 000 000 bits, 1 byte = 8 bits, 1 km = 1000 m, 1 s = 1000 ms y 1 h = 3600 s. En las rondas de opciones, piensa en qué puede esperar y qué no puede esperar una conversación en directo.
1¦Vídeo sin comprimir¦La cámara de un móvil graba una llamada en HD: <b>1280 × 720</b> píxeles, <b>24 bits</b> de color por píxel y <b>30 fotogramas</b> cada segundo. Ajusta la tasa de bits sin comprimir en Mb/s (1 Mb = 1 000 000 bits).¦Bits en un fotograma = 1280 × 720 × 24 = 22 118 400. Bits por segundo = 22 118 400 × 30 = 663 552 000, unos 664 Mb/s: mucho más de lo que pueden llevar la mayoría de las conexiones de casa.
2¦Comprímelo¦El móvil no envía ese flujo sin comprimir de unos <b>664 Mb/s</b>. Su codificador de vídeo reduce la llamada a solo <b>2 Mb/s</b>. Ajusta la relación de compresión: cuántas veces más pequeño se hace el flujo.¦Relación = 664 ÷ 2 = 332, así que el flujo es unas 332 veces más pequeño. Funciona porque la mayor parte de la imagen apenas cambia de un fotograma al siguiente: el codificador envía sobre todo las partes que se movieron y descarta detalles que el ojo no nota.
3¦Cortado en paquetes¦El flujo de <b>2 Mb/s</b> se corta en paquetes que llevan cada uno <b>1200 bytes</b> de vídeo (1 byte = 8 bits). Ajusta el número de paquetes enviados cada segundo.¦Un paquete lleva 1200 × 8 = 9600 bits. Paquetes por segundo = 2 000 000 ÷ 9600 ≈ 208. Cada uno lleva además una pequeña cabecera con su dirección y su lugar en el orden, para que la red pueda encaminarlo y el otro móvil pueda volver a juntar los paquetes.
4¦Bajo el océano¦La llamada va a un primo en otro continente, a través de unos <b>13 000 km</b> de cable submarino de fibra. En la fibra, la luz viaja a <b>2 × 10⁸ m/s</b>. Ajusta el retardo de ida en milisegundos.¦d = 13 000 km = 13 000 000 m = 1.3 × 10⁷ m. t = d ÷ v = 1.3 × 10⁷ ÷ (2 × 10⁸) = 0.065 s = 65 ms, sin contar el tiempo en los routers ni en los propios móviles.
5¦Más lenta en el vidrio¦En el vacío, la luz viaja a <b>3 × 10⁸ m/s</b>, pero en el núcleo de vidrio de la fibra solo a unos <b>2 × 10⁸ m/s</b>. ¿Por qué la luz es más lenta en la fibra?¦La luz se frena en cualquier material transparente: su velocidad es v = c ÷ n, y para el vidrio de una fibra n ≈ 1.5, así que v = 3 × 10⁸ ÷ 1.5 = 2 × 10⁸ m/s. Perder intensidad no cambia su velocidad, y la señal la lleva la propia luz, no los electrones.
6¦Un paquete perdido¦En una llamada en directo cada paquete de audio lleva unos <b>20 ms</b> de sonido. Un paquete se pierde por el camino. ¿Qué hace el móvil que lo recibe?¦Pedir el paquete otra vez costaría al menos otro viaje por la red, así que el sonido llegaría demasiado tarde para servir. El móvil simplemente sigue reproduciendo, y el códec rellena el hueco de 20 ms estirando o mezclando el sonido de alrededor, algo que apenas oímos.
7¦Pausas incómodas¦Los ingenieros intentan que el retardo de ida de una llamada quede por debajo de unos <b>150 ms</b>. En un enlace con un retardo de <b>300 ms</b> en cada sentido, ¿por qué la conversación resulta incómoda?¦Cuando dejas de hablar, la primera respuesta te llega 300 + 300 = 600 ms después. Crees que no te han oído y vuelves a empezar justo cuando llega la respuesta, así que los dos habláis a la vez. El retardo cambia cuándo llega el sonido, no su tono, su color ni sus datos.
8¦Datos usados¦Una videollamada funciona a <b>2 Mb/s</b> durante <b>1 hora</b>. Ajusta los datos que usa en megabytes (MB), con 1 byte = 8 bits.¦1 h = 3600 s. Datos = 2 Mb/s × 3600 s = 7200 Mb, y 7200 ÷ 8 = 900 MB, casi 1 GB en una sola hora de vídeo.
`);
LABELS('es', `
raw video bit rate (Mb/s)¦vídeo sin comprimir (Mb/s)
video compression ratio (: 1)¦compresión del vídeo (: 1)
packets per second¦paquetes por segundo
one-way delay (ms)¦retardo de ida (ms)
data used (MB)¦datos usados (MB)
pixels¦píxeles
video encoder¦codificador de vídeo
header¦cabecera
undersea fibre cable¦cable submarino de fibra
light in a vacuum¦luz en el vacío
glass core¦núcleo de vidrio
cladding¦revestimiento
protective jacket¦cubierta protectora
packet lost¦paquete perdido
The light gets dimmer along the way¦La luz pierde intensidad por el camino
Amplifiers along the way hold up each pulse¦Los amplificadores del cable retienen cada pulso
Glass has a refractive index of about 1.5¦El vidrio tiene índice de refracción de unos 1.5
Electrons in the glass carry the signal¦Los electrones del vidrio transportan la señal
It waits until the packet is sent again¦Espera a que le vuelvan a enviar el paquete
It plays on and hides the short gap¦Sigue sonando y disimula el hueco
It ends the call and dials once more¦Corta la llamada y vuelve a marcar
It asks the sender to stop the video¦Pide al emisor que detenga el vídeo
Voices sound higher and faster than usual¦Las voces suenan más agudas y más rápidas
The picture loses its colours and detail¦La imagen pierde sus colores y detalles
The call uses twice as much mobile data¦La llamada gasta el doble de datos móviles
Replies come late, so people talk at once¦Las respuestas tardan y hablan a la vez
`);
