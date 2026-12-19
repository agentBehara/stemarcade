/* High-school biology game b9tissue (H219, plant and animal tissues): play-screen text in Spanish. Unreviewed translation. */
PLAY('es', `
@b9tissue
h¦Pasa los mm a µm (× 1000) antes o después de dividir entre los aumentos. Para el campo de visión, divide su ancho entre el número de células que lo cruzan. Para un recuento, multiplica el número por mm² por el área que ves.
1¦Punta que crece¦Una raíz de judía se hace cada vez <b>más larga</b> toda la temporada y añade células nuevas justo detrás de la punta. ¿Qué tejido trabaja ahí?¦El meristemo apical de la punta tiene células pequeñas, de pared fina y núcleo grande, que se dividen una y otra vez. Las células nuevas de detrás se alargan y luego se convierten en tejidos permanentes como el xilema y el floema.
2¦Tamaño real¦Miras células de la mejilla a <b>400×</b> aumentos. La imagen de una célula mide <b>24 mm</b> de ancho. ¿Cuál es su ancho real en micrómetros (µm)?¦Tamaño real = 24 mm ÷ 400 = 0.06 mm, y 0.06 × 1000 = 60 µm. Las células de la mejilla son epitelio plano (escamoso), como baldosas que recubren la boca.
3¦Células de cebolla¦El campo de visión de un microscopio mide <b>2000 µm</b> de ancho. A lo ancho cuentas <b>8 células</b> de piel de cebolla puestas una tras otra. ¿Cuánto mide más o menos una célula?¦Longitud ≈ 2000 µm ÷ 8 = 250 µm, un cuarto de milímetro. La piel de cebolla es una epidermis protectora de células muy juntas, sin huecos entre ellas.
4¦Tubos de alimento¦En un tallo, el <b>xilema</b> sube agua y minerales desde las raíces. ¿Qué transporta el <b>floema</b>?¦El floema lleva azúcares y otros alimentos fabricados en las hojas a todas las partes que los necesitan: hacia arriba a flores y frutos, y hacia abajo a raíces y órganos de reserva. El xilema solo sube agua y minerales.
5¦Nunca se cansa¦Un tejido muscular tiene células <b>estriadas y ramificadas</b> unidas por los extremos, y se contrae toda la vida sin cansarse. ¿Qué músculo es?¦El músculo cardiaco es estriado como el esquelético, pero sus células se ramifican y se unen en discos especiales para que todo el corazón lata a la vez. Trabaja de forma involuntaria, unas 100,000 veces al día.
6¦La sangre es un tejido¦La sangre es un tejido conectivo. Una muestra tiene unos <b>5,000,000</b> glóbulos rojos y <b>8,000</b> glóbulos blancos en cada microlitro. ¿Cuántos glóbulos rojos hay por cada glóbulo blanco?¦5,000,000 ÷ 8,000 = 625 glóbulos rojos por cada blanco. Los rojos llevan oxígeno, los blancos combaten infecciones y las plaquetas ayudan a coagular, todos flotando en el plasma líquido.
7¦Células largas¦Algunas <b>neuronas</b> van desde la parte baja de la columna hasta los dedos del pie: más de <b>1 m</b> de largo. ¿Por qué le sirve a una neurona ser tan larga y fina?¦Una neurona pasa una señal eléctrica a lo largo de su axón. Una sola célula larga, envuelta en mielina grasa, envía el mensaje en unas centésimas de segundo, mucho más rápido que pasándolo de célula en célula.
8¦Poros de la hoja¦La epidermis inferior de una hoja tiene unos <b>300 estomas</b> en cada mm². El campo de visión de tu microscopio cubre <b>0.5 mm²</b>. ¿Cuántos estomas deberías ver, más o menos?¦Número ≈ 300 × 0.5 = 150 estomas. Cada estoma es un poro entre dos células oclusivas, que lo abren para que entre dióxido de carbono y lo cierran para ahorrar agua.
`);
LABELS('es', `
real width (µm)¦ancho real (µm)
length of one cell (µm)¦longitud de una célula (µm)
red cells per white cell¦glóbulos rojos por blanco
stomata in view¦estomas a la vista
image¦imagen
field of view¦campo de visión
8 cells end to end¦8 células seguidas
xylem¦xilema
phloem¦floema
red cells¦glóbulos rojos
white cells¦glóbulos blancos
stomata per mm²¦estomas por mm²
Apical meristem, with cells that keep dividing¦Meristemo apical, células que se dividen
Xylem, which carries water up to the leaves¦Xilema, que sube el agua hasta las hojas
Cork, made of dead cells that protect¦Corcho, hecho de células muertas que protegen
Phloem, which brings food down to the root¦Floema, que baja el alimento hasta la raíz
Water from the roots, only upwards¦Agua de las raíces, solo hacia arriba
Food made in the leaves, up and down¦Alimento de las hojas, arriba y abajo
Air from the leaves down to the roots¦Aire de las hojas hacia las raíces
Minerals from the soil, only downwards¦Minerales del suelo, solo hacia abajo
Skeletal muscle in the arm¦Músculo esquelético del brazo
Smooth muscle in the gut wall¦Músculo liso de la pared del intestino
Cardiac muscle in the heart¦Músculo cardiaco del corazón
Nervous tissue in the brain¦Tejido nervioso del cerebro
It stores more fat to give energy¦Guarda más grasa para dar energía
It holds the bones of the leg together¦Mantiene unidos los huesos de la pierna
It carries signals fast over long distances¦Lleva señales rápido a mucha distancia
It carries oxygen from the lungs to the toes¦Lleva oxígeno de los pulmones a los pies
`);
