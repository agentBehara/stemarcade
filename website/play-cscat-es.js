/* Real-world game cscat (H152, Career Case File: the catastrophe underwriter): play-screen text in Spanish. */
PLAY('es', `
@cscat
h¦Escribe cada porcentaje como decimal antes de multiplicar (2 % = 0.02). Una casa sufre daños solo si llega un año de incendio y el fuego alcanza esa casa, así que multiplica esas dos probabilidades. La pérdida esperada es la probabilidad por el coste de la pérdida.
1¦El historial de incendios¦<b>Expediente:</b> eres suscriptor de riesgos y decides cómo asegurar las casas de un pueblo de montaña ficticio. Reconstruir una casa cuesta <b>300 000</b> unidades. Los registros del pueblo muestran que un incendio forestal alcanzó casas en <b>2</b> de los últimos <b>20</b> años. Fija la probabilidad anual de un año así con incendio, en %.¦Probabilidad = años con incendio forestal ÷ años registrados = 2 ÷ 20 = 0.1 = 10 % al año. Veinte años es un registro corto, así que los suscriptores también usan datos meteorológicos, mapas y modelos informáticos de incendios.
2¦La probabilidad de una casa¦En cada uno de esos años de incendio, el fuego alcanzó cerca del <b>20 %</b> de las casas del pueblo. Con una probabilidad del <b>10 %</b> de un año de incendio, fija la probabilidad anual de que una casa concreta sea alcanzada, en %.¦Una casa es alcanzada solo si llega un año de incendio (0.1) y el fuego llega a esa casa (0.2): 0.1 × 0.2 = 0.02 = 2 % al año. A lo largo de muchos años son unas 2 casas de cada 100 al año, en promedio.
3¦Pérdida esperada¦Cada casa tiene una probabilidad anual de pérdida del <b>2 %</b>, y reconstruirla cuesta <b>300 000</b> unidades. Fija la <b>pérdida esperada</b> por casa y por año, en unidades.¦Pérdida esperada = probabilidad × coste = 0.02 × 300 000 = 6000 unidades por casa al año. Ninguna casa pierde exactamente 6000: la mayoría no pierde nada y unas pocas pierden 300 000, pero con muchas casas y muchos años el promedio es 6000.
4¦Fijar la prima¦La compañía añade un <b>recargo del 30 %</b> a la pérdida esperada de <b>6000</b> unidades, para gastos de funcionamiento, capital y un margen de error. Fija la prima anual por casa, en unidades.¦Prima = pérdida esperada × (1 + recargo) = 6000 × 1.3 = 7800 unidades al año: 6000 para los siniestros esperados y 1800 para gastos y capital.
5¦El riesgo crece¦Nuevos modelos de incendios dicen que la probabilidad anual de cada casa se ha <b>duplicado</b> hasta el <b>4 %</b>, y reconstruir una casa de <b>300 000</b> unidades cuesta ahora un <b>30 %</b> más, porque los costes de construcción subieron más rápido que los precios en general. Fija la nueva pérdida esperada por casa, en unidades.¦Nuevo coste de reconstrucción = 300 000 × 1.3 = 390 000 unidades, así que la pérdida esperada = 0.04 × 390 000 = 15 600 unidades, 2.6 veces los 6000 de antes. Con el mismo recargo del 30 % la prima sería 15 600 × 1.3 = 20 280 unidades.
6¦Compartir con un reasegurador¦Para sobrevivir a un año muy malo, la compañía contrata un <b>reaseguro</b>: un reasegurador asume el <b>40 %</b> de cada pérdida a cambio del 40 % de la prima. De la pérdida esperada de <b>15 600</b> unidades por casa, fija cuánto se queda la compañía.¦La compañía se queda con 100 % − 40 % = 60 %: 0.6 × 15 600 = 9360 unidades por casa, y el reasegurador asume 0.4 × 15 600 = 6240. Cuando el reaseguro escasea o se encarece, una compañía tiene que quedarse con más riesgo o emitir menos pólizas.
7¦La decisión¦La nueva pérdida esperada está muy por encima de la prima antigua. ¿Qué medida equilibra mejor mantener aseguradas las casas del pueblo y mantener sólida a la compañía?¦Despejar la maleza alrededor de una casa y poner rejillas de ventilación resistentes a las brasas reducen la probabilidad real de pérdida, así que un descuento premia a los dueños por reducir el riesgo mismo, junto con precios que siguen al riesgo. Mantener el precio antiguo ignora una pérdida esperada de 15 600 unidades; duplicar todos los precios trata igual a las casas seguras y a las inseguras; dejar de vender protege el capital de la compañía, como eligió una gran aseguradora en 2023, pero deja a los nuevos compradores con menos opciones. Las aseguradoras señalan que los precios deben seguir reflejando todo el riesgo para que la cobertura dure.
8¦La lección¦Una aseguradora puede predecir bien el total de sus siniestros por accidentes de coche de un año a otro, pero sus siniestros por incendios forestales se llaman <b>correlacionados</b>. ¿Qué los hace correlacionados?¦Un incendio puede alcanzar cientos de casas aseguradas de la misma zona a la vez, como en los años de incendio del pueblo, cuando cerca del 20 % de las casas fueron alcanzadas juntas. Los choques de coche son en su mayoría independientes, así que con muchos conductores el total se mantiene cerca de su promedio. Las pérdidas correlacionadas no se compensan, y por eso las aseguradoras guardan capital, contratan reaseguro y limitan cuántas casas aseguran en una misma zona.
`);
LABELS('es', `
hill town¦pueblo de montaña
20-year record¦registro de 20 años
year with a wildfire¦año con incendio forestal
chance of a fire year¦probabilidad de un año de incendio
years on record¦años registrados
years with a wildfire¦años con incendio forestal
area reached in a fire year¦zona alcanzada en un año de incendio
one home: each square = 1 % chance¦una casa: cada cuadro = 1 % de probabilidad
homes reached in a fire year¦casas alcanzadas en un año de incendio
one home, one year¦una casa, un año
loss: rebuild the home¦pérdida: reconstruir la casa
no loss¦sin pérdida
expected loss per home¦pérdida esperada por casa
rebuild cost¦coste de reconstrucción
chance per home¦probabilidad por casa
expected loss¦pérdida esperada
premium¦prima
loading¦recargo
cost to rebuild a home¦coste de reconstruir una casa
then¦antes
now¦ahora
old¦anterior
new¦nueva
company¦compañía
reinsurer¦reasegurador
share of the premium¦parte de la prima
share of every loss¦parte de cada pérdida
kept by the company¦lo que retiene la compañía
reinsurer's share¦parte del reasegurador
wildfire risk map¦mapa de riesgo de incendio forestal
low¦bajo
medium¦medio
high¦alto
home policies¦pólizas de hogar
car policies¦pólizas de coche
chance of a fire year (%)¦probabilidad de incendio (%)
chance per home per year (%)¦probabilidad por casa (%)
expected loss (units)¦pérdida esperada (unidades)
yearly premium (units)¦prima anual (unidades)
new expected loss (units)¦nueva pérdida (unidades)
expected loss kept (units)¦pérdida retenida (unidades)
Stop selling new policies in the town¦Dejar de vender pólizas nuevas en el pueblo
Keep charging every home the old price¦Cobrar a todas las casas el precio antiguo
Discount homes with fire-safe upgrades¦Descuento a casas con mejoras antiincendios
Double the price for every home in town¦Duplicar el precio de todas las casas del pueblo
Wildfires cost more than car crashes¦Los incendios cuestan más que los choques
One fire can hit many homes at once¦Un incendio afecta a muchas casas a la vez
Homes stay insured for many years¦Las casas siguen aseguradas muchos años
Fires happen more often than crashes¦Los incendios ocurren más que los choques
`);
