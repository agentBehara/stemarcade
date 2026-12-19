/* Real-world game csgrid (H148, Career Case File: Grid Emergency Room): play-screen text in Spanish. Fictional grid modelled on a real case. */
PLAY('es', `
@csgrid
h¦Resta la oferta a la demanda para hallar el déficit. Para repartirlo, divide entre el tamaño del bloque o entre el número de zonas, y nunca cuentes la carga crítica como carga que se puede desconectar.
1¦Expediente: la noche de la tormenta¦<b>Expediente:</b> una tormenta de invierno en una red ficticia inspirada en una real. Eres el <b>operador de la red</b> en el turno de noche. La calefacción eleva la demanda hasta <b>70 GW</b>, pero los equipos congelados han reducido la oferta a <b>52 GW</b>. ¿Cuántos gigavatios le faltan a la red?¦déficit = demanda − oferta = 70 − 52 = 18 GW. La oferta debe igualar a la demanda cada segundo, así que el operador tiene que encontrar o quitar 18 GW.
2¦Qué hace la frecuencia¦La demanda (<b>70 GW</b>) supera a la oferta (<b>52 GW</b>). Los grandes generadores giran todos sincronizados, y su velocidad fija la frecuencia de la red, normalmente <b>60 Hz</b>. ¿Qué le pasa a la frecuencia?¦Por un momento, la potencia que falta se toma de la energía cinética de los generadores que giran, así que se frenan y la frecuencia baja de 60 Hz. Si la oferta superara a la demanda, se acelerarían y la frecuencia subiría. Las redes de 50 Hz se comportan igual.
3¦El reloj corre¦La frecuencia lleva ya <b>4.4 minutos</b> por debajo de <b>59.4 Hz</b>. Muchas centrales están programadas para desconectarse si sigue por debajo de 59.4 Hz durante <b>9 minutos</b>, lo que agrandaría aún más el déficit. ¿Cuántos minutos quedan?¦tiempo restante = 9 − 4.4 = 4.6 minutos. Si se desconectaran más centrales, la oferta caería aún más y la frecuencia bajaría más rápido, así que el operador debe actuar mucho antes del límite.
4¦Apagones rotativos¦La forma más rápida de cerrar un hueco de <b>18 GW</b> es reducir la demanda. El operador ordena <b>apagones rotativos</b> en bloques de <b>1.5 GW</b>: cada bloque es un grupo de barrios que se desconecta por turnos. ¿Cuántos bloques deben estar apagados a la vez?¦bloques = 18 ÷ 1.5 = 12. Comprobación: 12 × 1.5 = 18 GW. Ir cambiando qué bloques están apagados reparte las horas sin luz entre los barrios.
5¦Repartir los cortes¦La red tiene <b>6</b> zonas, de la A a la F, y los <b>18 GW</b> de cortes se reparten por igual entre ellas. ¿Cuántos gigavatios debe cortar cada zona?¦cada zona = 18 ÷ 6 = 3 GW. Comprobación: 6 × 3 = 18 GW. Los operadores reales reparten los cortes en proporción a la carga de cada zona; aquí las zonas se toman como iguales.
6¦Proteger los circuitos críticos¦La zona C consume <b>5 GW</b>. De eso, <b>2 GW</b> pasan por circuitos marcados como <b>críticos</b>, que deben seguir encendidos. ¿Cuál es la mayor carga que el operador puede desconectar en la zona C?¦se puede desconectar = 5 − 2 = 3 GW, justo lo necesario para la cuota de 3 GW de la zona. Una zona con más carga crítica tendría que pasar parte de su cuota a las demás zonas.
7¦Decisión: qué sigue encendido¦Los apagones rotativos deben saltarse algunos circuitos, pero cada circuito protegido alarga los apagones de todos los demás. ¿Qué cargas no se deben cortar <b>nunca</b>?¦Los hospitales y el tratamiento de agua mantienen a la gente sana y a salvo, y las centrales necesitan gas y combustible para funcionar: cortarles el suministro elimina aún más generación. Turnos iguales para todos los circuitos parece lo más justo, y cada circuito protegido sí alarga los demás apagones, así que los operadores mantienen la lista de protegidos corta y al día.
8¦La lección: qué cambió¦Tras la tormenta, la revisión concluye que la mayor parte de la oferta perdida se debió a equipos congelados y a problemas de combustible en centrales y yacimientos de gas. ¿Qué cambio ayuda más a que no se repita?¦Aislar y calentar tuberías, válvulas y sensores (preparar para el invierno) mantiene funcionando las centrales y el gas con frío, y una capacidad de reserva por encima del pico previsto da margen al operador. Hacer funcionar las máquinas por debajo de su frecuencia segura puede dañarlas, los apagones son un último recurso y no un plan, y con el frío fallaron unidades de todos los tipos de central.
`);
LABELS('es', `
grid shortfall (GW)¦déficit de la red (GW)
minutes until plants trip¦minutos que quedan
outage blocks of 1.5 GW¦bloques de apagón de 1.5 GW
GW cut in each zone¦GW cortados en cada zona
GW to shed in zone C¦GW a cortar en la zona C
demand¦demanda
supply¦oferta
shortfall¦déficit
time left¦tiempo restante
trip limit¦límite de desconexión
one block¦un bloque
cut in each zone¦corte en cada zona
critical circuit¦circuito crítico
can be shed¦se puede desconectar
It rises above 60 Hz¦Sube por encima de 60 Hz
It falls below 60 Hz¦Baja por debajo de 60 Hz
It stays fixed at 60 Hz¦Se queda fija en 60 Hz
It jumps straight to 50 Hz¦Salta de golpe a 50 Hz
Big factories, offices and shopping centres¦Grandes fábricas, oficinas y centros comerciales
Hospitals, water plants and power-plant fuel¦Hospitales, plantas de agua y gas de las centrales
The areas that use the most electricity¦Las zonas que consumen más electricidad
None: every circuit takes equal turns¦Ninguna: todos los circuitos por turnos iguales
Winterise plants and keep spare reserve capacity¦Preparar las centrales para el frío y tener reserva
Lower the 59.4 Hz limit so plants stay on longer¦Bajar el límite de 59.4 Hz para no desconectar
Build only one kind of power plant everywhere¦Construir un solo tipo de central en todas partes
Plan rolling outages for every cold day¦Planear apagones rotativos cada día de frío
`);
