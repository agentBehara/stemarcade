/* Real-world game hsatm (H68, inside an ATM): play-screen text in Spanish. */
PLAY('es', `
@hsatm
h¦Cuenta primero los billetes (cantidad ÷ valor del billete) y luego divide entre el ritmo de salida. Para la energía, pasa W a kW antes de dividir kWh entre kW. Para las recargas, divide el dinero del cajero entre lo que entrega cada día.
1¦Contando billetes¦Un cliente retira <b>₹10,000</b> en billetes de <b>₹500</b>. El dispensador saca billetes del casete a <b>8 billetes por segundo</b>. ¿Cuánto tarda?¦₹10,000 ÷ ₹500 = 20 billetes. Tiempo = billetes ÷ ritmo = 20 ÷ 8 = 2.5 segundos.
2¦Vigilando la cinta¦Cada billete de la cinta pasa por un <b>sensor de grosor</b> y un <b>haz de luz</b> antes de llegar a la ranura. ¿Qué comprueban sobre todo?¦Dos billetes pegados parecen el doble de gruesos y tapan más luz. El cajero los manda a la caja de rechazo, así el cliente recibe exactamente lo que pidió.
3¦Un casete lleno¦Un casete guarda <b>2,500</b> billetes de <b>₹500</b>. ¿Cuánto dinero es, en <b>lakh</b> de rupias? (1 lakh = ₹1,00,000)¦2,500 × ₹500 = ₹12,50,000. Al dividir entre ₹1,00,000 salen 12.5 lakh de rupias en un solo casete.
4¦Corte de luz¦En un corte de luz las baterías del <b>SAI</b> dan <b>1.2 kWh</b> de energía útil y el cajero consume <b>300 W</b>. ¿Cuántas horas puede seguir funcionando?¦300 W = 0.3 kW. Tiempo = energía ÷ potencia = 1.2 kWh ÷ 0.3 kW = 4 horas.
5¦Preguntar al banco¦Escribes la cantidad y tu PIN. ¿Qué parte envía la petición a <b>tu banco</b> y espera a que diga sí o no?¦El módulo de red lleva la petición cifrada al ordenador del banco y trae la aprobación. El lector solo lee la tarjeta, y el dispensador y la impresora actúan después de que el banco dice sí.
6¦Cuándo recargar¦Un cajero se carga con <b>₹20 lakh</b> y entrega de media <b>₹4 lakh</b> al día. ¿Después de cuántos días debe recargarlo el furgón?¦Días = dinero cargado ÷ dinero entregado al día = 20 ÷ 4 = 5 días. Los bancos recargan un poco antes para que nunca se quede vacío.
`);
LABELS('es', `
Welcome¦Bienvenido
screen & keypad¦pantalla y teclado
card reader¦lector de tarjetas
receipt printer¦impresora de recibos
controller¦controlador
network module¦módulo de red
dispenser slot¦ranura de salida
vault¦caja fuerte
sensor¦sensor
reject¦rechazo
UPS batteries¦baterías del SAI
cassette¦casete
Power cut¦Corte de luz
hours¦horas
Please wait…¦Espere…
loaded¦cargado
paid out¦entregado
lakh¦lakh
day¦día
notes per second¦billetes por segundo
seconds¦segundos
time (s)¦tiempo (s)
refill¦recarga
notes¦billetes
cash (lakh ₹)¦dinero (lakh ₹)
backup (hours)¦autonomía (horas)
days¦días
Two notes stuck together¦Dos billetes pegados
The serial number of each note¦El número de serie de cada billete
How warm each note is¦Lo caliente que está cada billete
Whether the card is valid¦Si la tarjeta es válida
The receipt printer¦La impresora de recibos
The network module¦El módulo de red
The cash dispenser¦El dispensador de billetes
The card reader¦El lector de tarjetas
`);
