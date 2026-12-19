/* Real-world game hslap (H125, rebar lap splices): play-screen text in Spanish. */
PLAY('es', `
@hslap
h¦Cuida las unidades: con d en mm el solape sale en mm, y 1000 mm = 1 m. El número de solapes es uno menos que el número de trozos de barra; redondea los trozos hacia arriba. La longitud real de solape la dan el plano y la norma, no la regla práctica.
1¦Longitud de solape¦Para una barra en tracción, una regla práctica habitual es un solape de <b>50 × el diámetro de la barra</b>. Una viga usa barras de <b>16 mm</b>. Ajusta la longitud de solape, en mm.¦Solape = 50 × d = 50 × 16 = 800 mm (0.8 m). En una obra real la longitud de solape se toma del plano estructural y de la norma local (por ejemplo IS 456), que dependen de la calidad del hormigón y del acero.
2¦Barra a partir del solape¦Un plano indica un solape en tracción de <b>1000 mm</b>, con la misma regla: solape = <b>50 × d</b>. Ajusta el diámetro de la barra, en mm.¦d = solape ÷ 50 = 1000 ÷ 50 = 20 mm. La barra de 20 mm es un tamaño normal; con barras de 16 mm la misma regla daría solo 800 mm.
3¦Una viga corta¦Las barras de acero llegan en largos de unos <b>12 m</b>. Una viga pequeña tiene una luz de <b>3 m</b> entre dos columnas. ¿Necesita un solape su barra inferior?¦Una barra de 12 m es mucho más larga que la luz de 3 m (más el tramo anclado en las columnas), así que una sola pieza la recorre entera sin solape. Un solape es una unión, no una resistencia extra, y toda viga de hormigón sigue necesitando acero para la tracción.
4¦Solapes en una viga larga¦Una viga continua mide <b>30 m</b> y sus barras inferiores vienen en largos de <b>12 m</b>. ¿Cuántos solapes necesita como mínimo una línea de barra inferior? (Ignora la longitud que gastan los solapes.)¦30 ÷ 12 = 2.5, así que hacen falta al menos 3 trozos de barra (redondea hacia arriba). 3 trozos se unen con 3 − 1 = 2 solapes. Aquí 3 × 12 = 36 m dejan 6 m de sobra para los 2 solapes, así que 2 solapes bastan.
5¦Solapes en una viga simple¦Una viga se apoya en <b>dos apoyos</b> y lleva una carga a lo largo, así que sus barras inferiores están en tracción. ¿Dónde se deben solapar las barras inferiores?¦En una viga simplemente apoyada la flexión, y por tanto la tracción de las barras inferiores, es máxima en el centro del vano y casi nula en los apoyos. El solape es el eslabón débil, así que va donde la barra trabaja menos: cerca de los apoyos, nunca en el centro del vano. El hormigón se fisura en tracción, así que no puede sustituir al acero.
6¦Solapes de las barras superiores¦Una viga es <b>continua</b> sobre tres columnas. Sobre la columna central se curva al revés, así que allí sus barras superiores están en tracción. ¿Dónde se deben solapar las barras superiores?¦Sobre un apoyo de una viga continua la parte superior está en tracción (momento negativo), así que las barras superiores trabajan más allí y en las caras de las columnas. En la parte central de cada vano la parte superior está en compresión, así que las barras superiores se solapan allí, donde su tensión es baja.
7¦Escalonar los solapes¦Una viga tiene <b>8</b> barras inferiores. La buena práctica, y la mayoría de las normas, permiten solapar como mucho alrededor del <b>50 %</b> de las barras en la misma sección; las demás se solapan más adelante. ¿Cuántas barras como máximo se pueden solapar en una sección?¦50 % de 8 = 0.5 × 8 = 4 barras. Escalonar los solapes hace que una fisura en una sección nunca encuentre todas las uniones a la vez, y el hormigón no queda saturado de barras dobles en un mismo sitio.
8¦Acero en los solapes¦Una viga tiene <b>4</b> solapes, cada uno de <b>800 mm</b>, en barra de <b>16 mm</b> que pesa <b>1.58 kg/m</b>. ¿Cuánto acero extra añaden los solapes, en kg (al 0.1 kg más cercano)?¦Solape total = 4 × 0.8 = 3.2 m. Masa = 3.2 × 1.58 = 5.056 ≈ 5.1 kg. (1.58 kg/m sale de d² ÷ 162 = 256 ÷ 162 para una barra de 16 mm.)
`);
LABELS('es', `
lap length¦longitud de solape
steel bar¦barra de acero
concrete¦hormigón
bar section¦sección de la barra
beam¦viga
stock bars¦barras de almacén
stock bar¦barra de almacén
tension¦tracción
compression¦compresión
support¦apoyo
mid-span¦centro del vano
middle column¦columna central
section¦sección
bars¦barras
lap pieces¦trozos de solape
lap length (mm)¦longitud de solape (mm)
bar diameter (mm)¦diámetro de la barra (mm)
laps¦solapes
bars lapped at one section¦barras solapadas en una sección
extra steel (kg)¦acero extra (kg)
No: one stock bar covers the span¦No: una barra entera cubre toda la luz
Yes: every beam needs at least one lap¦Sí: toda viga necesita al menos un solape
Yes: a lap makes any beam stronger¦Sí: un solape hace más fuerte cualquier viga
No: a short beam needs no steel at all¦No: una viga corta no necesita acero
Near the supports, where bending is low¦Cerca de los apoyos, donde la flexión es baja
At mid-span, where the beam sags most¦En el centro del vano, donde más se flecha
Anywhere: the concrete takes the tension¦En cualquier sitio: el hormigón toma la tracción
All the bars lapped together at one point¦Todas las barras juntas en un mismo punto
In the middle part of each span¦En la parte central de cada vano
Right over the middle column¦Justo encima de la columna central
At the face of each column¦En la cara de cada columna
Anywhere: top bars carry no force¦En cualquier sitio: arriba no hay fuerza
`);
