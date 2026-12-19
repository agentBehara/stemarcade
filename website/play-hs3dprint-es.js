/* Real-world game hs3dprint (H135, the 3D printer): play-screen text in Spanish. */
PLAY('es', `
@hs3dprint
h¦Mantén las unidades a juego: mm con mm, cm³ con cm² (eso da cm, y 100 cm = 1 m), mm³ con mm³/s (eso da segundos; ÷ 60 para minutos). En las rondas de opciones, imagina la boquilla poniendo una línea caliente de plástico encima de la capa de abajo.
1¦Cuenta las capas¦El taller maker de un colegio imprime un soporte para móvil de <b>30 mm</b> de alto con una altura de capa de <b>0.2 mm</b>. ¿Cuántas capas pone la impresora?¦Número de capas = altura ÷ altura de capa = 30 ÷ 0.2 = 150 capas. Tras cada una, la cama baja 0.2 mm y la boquilla traza el corte siguiente.
2¦Capas más finas¦El mismo soporte de <b>30 mm</b> se imprime otra vez con capas de <b>0.1 mm</b> en lugar de <b>0.2 mm</b>, con la misma velocidad de boquilla y el mismo recorrido en cada capa. ¿Cuánto tarda ahora la impresión, más o menos?¦30 ÷ 0.1 = 300 capas en lugar de 30 ÷ 0.2 = 150, el doble. Cada capa tarda más o menos lo mismo en trazarse, así que la impresión tarda más o menos el doble, a cambio de una superficie más lisa.
3¦Masa de plástico¦El soporte necesita <b>12 cm³</b> de plástico PLA, y el PLA tiene una densidad de <b>1.25 g/cm³</b>. Ajusta la masa de plástico que usa, en gramos.¦Masa = densidad × volumen = 1.25 × 12 = 15 g, más o menos la masa de tres hojas de papel de impresora.
4¦Metros de filamento¦Los <b>12 cm³</b> de plástico salen de un filamento de <b>1.75 mm</b> de grosor, cuya sección mide unos <b>0.024 cm²</b>. ¿Cuántos metros de filamento salen de la bobina?¦Longitud = volumen ÷ área = 12 ÷ 0.024 = 500 cm = 5 m. El área sale de π × 0.0875² ≈ 0.024 cm², ya que el radio es 0.875 mm = 0.0875 cm.
5¦Coste de impresión¦El filamento cuesta <b>0.02</b> unidades monetarias por gramo, y el soporte usa <b>15 g</b>. Ajusta el coste del plástico, en unidades monetarias.¦Coste = masa × precio por gramo = 15 × 0.02 = 0.30 unidades monetarias. La electricidad y el desgaste de la impresora añaden un poco más.
6¦Tiempo de impresión¦La boquilla saca plástico fundido a <b>8 mm³</b> por segundo, y el soporte necesita <b>12 000 mm³</b> (12 cm³) de plástico. ¿Cuánto tarda la impresión, en minutos?¦Tiempo = volumen ÷ caudal = 12 000 ÷ 8 = 1500 s, y 1500 ÷ 60 = 25 minutos, sin contar los movimientos en que la boquilla se desplaza sin imprimir.
7¦Imprimir sobre el aire¦Una escuadra de estante tiene brazos anchos que sobresalen mucho hacia los lados sobre el vacío (un <b>voladizo</b>). El programa añade <b>soportes</b> finos bajo los brazos, que se quitan al terminar. ¿Por qué hacen falta?¦El plástico fundido no se puede poner sobre el aire: cada línea nueva debe apoyarse en la capa de abajo. Bajo un voladizo ancho no hay nada, así que la línea se caería. Los soportes le dan dónde apoyarse. Las pendientes suaves de hasta unos 45° se imprimen sin ellos, porque cada capa sigue montando sobre la de abajo.
8¦Dirección débil¦La misma barra de prueba se imprime dos veces: una vez <b>de pie</b> y otra <b>tumbada</b>. Al tirar fuerte a lo largo, la barra de pie se parte limpiamente <b>entre dos capas</b>, mientras que la tumbada solo se estira. ¿Por qué una pieza impresa es más débil a través de sus capas?¦Dentro de una capa el plástico es una sola línea continua. Entre capas solo se funde donde la línea nueva y caliente toca la capa más fría de abajo, así que esa unión es más débil. Si se tira a través de las capas, la pieza se abre por una de ellas, por eso los diseñadores giran la pieza para que el tirón principal vaya a lo largo de las capas.
`);
LABELS('es', `
filament¦filamento
hot nozzle¦boquilla caliente
print bed¦cama de impresión
layer height¦altura de capa
supports¦soportes
number of layers¦número de capas
PLA mass (g)¦masa de PLA (g)
filament length (m)¦longitud de filamento (m)
cost (currency units)¦coste (unidades monetarias)
print time (min)¦tiempo de impresión (min)
About half as long¦Más o menos la mitad
About the same time¦Más o menos lo mismo
About twice as long¦Más o menos el doble
About four times as long¦Más o menos cuatro veces más
They make the finished part stronger¦Hacen más fuerte la pieza final
Each layer must sit on something¦Cada capa debe apoyarse en algo
They stop the nozzle from overheating¦Evitan que la boquilla se recaliente
They let the printer move faster¦Dejan que la impresora vaya más rápido
Gravity pulls the upper layers down¦La gravedad tira de las capas de arriba
The top layers hold less plastic¦Las capas de arriba llevan menos plástico
The nozzle melts lower layers again¦La boquilla vuelve a fundir las de abajo
Layers bond weakly to each other¦Las capas se unen débilmente entre sí
`);
