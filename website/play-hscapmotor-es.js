/* Physics game hscapmotor (H160, the capacitor-start motor): play-screen text in Spanish. Concept only: no wiring steps. */
PLAY('es', `
@hscapmotor
h¦Ns = 120 × f ÷ P, donde P es el número de polos. Velocidad del rotor = Ns × (1 − s). Pasa los µF a faradios antes de usar Xc = 1 / (2πfC).
1¦Un solo devanado¦Un motor monofásico tiene solo su <b>devanado principal</b> alimentado por la red de <b>CA</b>, y su rotor está en reposo. ¿Qué pasa al encenderlo?¦Un solo devanado con CA crea un campo que crece, disminuye y se invierte a lo largo de una línea: un campo pulsante. Tira del rotor igual en ambos sentidos de giro, así que no hay par de arranque y el motor solo zumba. Si se le diera un giro, seguiría girando en ese sentido.
2¦Desfase¦La corriente del devanado principal va <b>retrasada</b> <b>30°</b> respecto a la tensión de red. El condensador hace que la corriente del devanado auxiliar vaya <b>adelantada</b> <b>50°</b> respecto a la tensión. Ajusta la <b>diferencia de fase</b> entre las dos corrientes.¦Una corriente va 30° por detrás de la tensión y la otra 50° por delante, así que la separación entre ellas es 30 + 50 = 80°. Está cerca del ideal de 90°, por lo que los dos devanados, colocados a 90° entre sí, forman un campo giratorio casi circular.
3¦Velocidad síncrona¦El motor funciona con una red de <b>50 Hz</b> y tiene <b>4 polos</b>. Ajusta la velocidad de su campo giratorio, <b>Ns = 120 f / P</b>, en rpm.¦Ns = 120 × f ÷ P = 120 × 50 ÷ 4 = 6000 ÷ 4 = 1500 rpm. Con la red de 60 Hz que se usa en EE. UU., el campo del mismo motor giraría a 1800 rpm.
4¦Deslizamiento¦El campo gira a <b>Ns = 1500 rpm</b> y el rotor con carga funciona con un deslizamiento del <b>4 %</b>. Ajusta la velocidad del rotor en rpm.¦N = Ns × (1 − s) = 1500 × (1 − 0.04) = 1500 × 0.96 = 1440 rpm. El rotor debe ir por detrás del campo; si no, ninguna línea de campo cortaría sus barras y no circularía corriente por ellas.
5¦Velocidad de desconexión¦Mientras el motor acelera, un <b>interruptor centrífugo</b> desconecta el circuito auxiliar. Se abre al <b>75 %</b> de la velocidad síncrona de <b>1500 rpm</b>. Ajusta la velocidad a la que se abre.¦75 % de 1500 = 0.75 × 1500 = 1125 rpm. Por encima de esta velocidad basta el devanado principal para mantener el rotor girando, y el condensador de arranque, hecho solo para un uso breve, queda protegido.
6¦Reactancia del condensador¦El condensador de arranque es de <b>100 µF</b> en una red de <b>50 Hz</b>. Ajusta su reactancia <b>Xc = 1 / (2πfC)</b> en ohmios (π ≈ 3.14).¦C = 100 µF = 0.0001 F. 2πfC = 2 × 3.14 × 50 × 0.0001 ≈ 0.0314, así que Xc = 1 ÷ 0.0314 ≈ 31.8 Ω. Si olvidas pasar los µF a faradios, obtienes una respuesta demasiado pequeña.
7¦¿Arranque o marcha?¦Un <b>ventilador de techo</b> y una <b>bomba</b> que debe arrancar con una carga pesada usan motores monofásicos con condensadores. ¿Qué tipo conviene a cada uno?¦Un ventilador de techo necesita poco par de arranque pero funciona durante horas, así que un condensador pequeño queda conectado todo el tiempo (condensador permanente) para una marcha suave y silenciosa. Una bomba o un compresor debe arrancar con una carga pesada, así que un condensador grande da un par de arranque alto y se desconecta cerca de la velocidad de marcha (condensador de arranque).
8¦Zumba y no arranca¦Un motor de bomba <b>zumba</b> pero no arranca. En cuanto su eje recibe un giro, <b>funciona</b> con normalidad. ¿Qué es lo más probable que haya fallado?¦El zumbido muestra que el devanado principal recibe corriente, y que funcione tras un giro muestra que el rotor y los cojinetes están bien. Falta el campo giratorio para arrancar, así que ha fallado el condensador de arranque o el circuito auxiliar. Localizarlo y cambiarlo es trabajo de un electricista autorizado: el condensador puede conservar carga después de apagarlo.
`);
LABELS('es', `
main winding¦devanado principal
auxiliary winding¦devanado auxiliar
capacitor¦condensador
rotor¦rotor
stator¦estátor
AC supply¦red de CA
I main¦I principal
I aux¦I auxiliar
animation slowed down¦animación ralentizada
speed¦velocidad
time¦tiempo
centrifugal switch¦interruptor centrífugo
can stay charged after switch-off¦puede seguir cargado tras apagarlo
ceiling fan¦ventilador de techo
pump or compressor¦bomba o compresor
phase gap of currents (°)¦desfase entre las corrientes (°)
synchronous speed Ns (rpm)¦velocidad síncrona Ns (rpm)
loaded rotor speed (rpm)¦velocidad del rotor con carga (rpm)
switch-out speed (rpm)¦velocidad de desconexión (rpm)
capacitive reactance Xc (Ω)¦reactancia capacitiva Xc (Ω)
Field rotates: it starts at once¦El campo gira: arranca enseguida
Steady field: it stays silent¦Campo fijo: se queda en silencio
Field only pulses: hums, will not start¦El campo solo pulsa: zumba, no arranca
It starts, but always backwards¦Arranca, pero siempre al revés
Fan: capacitor-start; pump: capacitor-run¦Ventilador: de arranque; bomba: permanente
Fan: capacitor-run; pump: capacitor-start¦Ventilador: permanente; bomba: de arranque
Both: capacitor switched out at speed¦Ambos: condensador desconectado al girar
Neither motor needs a capacitor¦Ningún motor necesita condensador
Main winding is broken¦El devanado principal está roto
Supply frequency is too high¦La frecuencia de red es demasiado alta
Shaft bearings have seized¦Los cojinetes del eje están agarrotados
Start capacitor or auxiliary circuit¦Condensador de arranque o circuito auxiliar
`);
