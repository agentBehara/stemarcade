/* Real-world game spfbgates (H186, stadium gates): play-screen text in Spanish. */
PLAY('es', `
@spfbgates
h¦Calcula primero el ritmo total (puertas × personas por puerta cada minuto) y luego divide el número de personas entre él. Una cola crece cada minuto en las llegadas menos las personas que pasan.
1¦Llenar el estadio¦Un estadio tiene capacidad para <b>60 000</b> aficionados. Tiene <b>80</b> torniquetes y cada uno deja pasar <b>10</b> aficionados por minuto. ¿Cuántos minutos se tarda en dejar entrar a todos?¦Ritmo = 80 × 10 = 800 aficionados por minuto. Tiempo = 60 000 ÷ 800 = 75 minutos.
2¦Entrada más rápida¦Los organizadores quieren a los <b>60 000</b> aficionados dentro en <b>60 minutos</b>. Si cada torniquete deja pasar <b>10</b> aficionados por minuto, ¿cuántos torniquetes hacen falta?¦Ritmo necesario = 60 000 ÷ 60 = 1000 aficionados por minuto. Torniquetes = 1000 ÷ 10 = 100.
3¦La avalancha final¦Los aficionados no llegan de forma pareja: el <b>70 %</b> de los <b>60 000</b> aficionados llega en los últimos <b>30 minutos</b> antes del saque inicial. ¿Cuántos aficionados llegan por minuto durante esa avalancha?¦El 70 % de 60 000 = 0.7 × 60 000 = 42 000 aficionados. Ritmo = 42 000 ÷ 30 = 1400 aficionados por minuto.
4¦Llegan más de los que pasan¦En la avalancha llegan <b>1400</b> aficionados cada minuto, pero los <b>100</b> torniquetes solo dejan pasar <b>1000</b> por minuto. ¿Qué pasa delante de las puertas?¦Cada minuto llegan 1400 aficionados pero solo pasan 1000, así que 1400 − 1000 = 400 personas más se suman a la cola cada minuto.
5¦La cola en el saque inicial¦La cola crece en <b>400</b> personas cada minuto durante la avalancha de <b>30 minutos</b>, empezando sin cola. ¿Cuántas personas siguen en la cola en el saque inicial?¦La cola crece 400 por minuto durante 30 minutos: 400 × 30 = 12 000 personas siguen esperando en el saque inicial.
6¦¿Cuánto hay que esperar?¦Ley de Little: espera media = número de personas esperando ÷ ritmo de atención. Con <b>12 000</b> personas en la cola y <b>1000</b> que entran cada minuto, ¿cuántos minutos espera un aficionado que se pone al final?¦Espera = 12 000 ÷ 1000 = 12 minutos: todos los que tiene delante deben pasar antes, a 1000 por minuto.
7¦Vaciar el estadio¦Tras el partido, los <b>60 000</b> aficionados salen por <b>20</b> salidas, y cada salida deja salir <b>250</b> personas por minuto. ¿Cuántos minutos se tarda en vaciar el estadio?¦Ritmo de salida = 20 × 250 = 5000 personas por minuto. Tiempo = 60 000 ÷ 5000 = 12 minutos.
8¦Diseñar las salidas¦Los responsables de seguridad quieren el estadio (<b>60 000</b> aficionados) vacío en <b>8 minutos</b>. Si cada salida deja salir <b>250</b> personas por minuto, ¿cuántas salidas hacen falta?¦Ritmo necesario = 60 000 ÷ 8 = 7500 personas por minuto. Salidas = 7500 ÷ 250 = 30, es decir, 60 000 ÷ (8 × 250) = 30.
`);
LABELS('es', `
time to fill (min)¦tiempo de llenado (min)
turnstiles needed¦torniquetes necesarios
arrival rate (fans/min)¦ritmo de llegada (aficionados/min)
people queuing¦personas en la cola
wait (min)¦espera (min)
time to empty (min)¦tiempo de vaciado (min)
exits needed¦salidas necesarias
No queue forms: the gates keep up¦No se forma cola: las puertas dan abasto
A queue grows by 1400 people a minute¦Una cola crece 1400 personas por minuto
A queue grows by 400 people a minute¦Una cola crece 400 personas por minuto
The queue shrinks by 400 people a minute¦La cola se reduce 400 personas por minuto
`);
