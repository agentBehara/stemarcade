/* Real-world game csinsure (H145, Career Case File: the insurance desk): play-screen text in Spanish. */
PLAY('es', `
@csinsure
h¦Convierte un porcentaje en decimal antes de multiplicar (5 % = 0.05). Un coste esperado es siempre probabilidad × tamaño de la pérdida. En una reclamación, resta primero el deducible y después aplica la parte que se paga.
1¦El fondo de los agricultores¦<b>Expediente:</b> eres actuario júnior en un fondo de seguros de agricultores. <b>1000</b> agricultores tienen cada uno un <b>5 %</b> de probabilidad de perder <b>20 000</b> unidades de cosecha este año, así que el fondo espera reclamaciones de <b>1 000 000</b> unidades en total. Fija la <b>prima justa</b> que paga cada agricultor, en unidades.¦La pérdida esperada de cada agricultor es 0.05 × 20 000 = 1000 unidades, así que todo el fondo espera 1000 × 1000 = 1 000 000 unidades. Repartido con justicia: 1 000 000 ÷ 1000 = 1000 unidades por agricultor.
2¦Costes y un colchón¦El fondo también paga personal, oficinas y revisiones de reclamaciones, y necesita un colchón para un mal año. La mesa añade un <b>recargo del 20 %</b> a la prima justa de <b>1000</b> unidades. Fija la prima que se cobra a cada agricultor.¦Prima = prima justa × (1 + recargo) = 1000 × 1.2 = 1200 unidades: 1000 para las reclamaciones esperadas y 200 para costes y seguridad.
3¦Por qué el fondo es predecible¦Nadie puede decir si una sola granja perderá su cosecha este año: para una granja es todo o nada. Aun así, las reclamaciones del fondo salen cerca de <b>1 000 000</b> unidades casi todos los años. ¿Por qué?¦Es la ley de los grandes números: con 1000 granjas independientes, las que tienen suerte y las que no se equilibran, así que la pérdida media por granja queda cerca de 0.05 × 20 000 = 1000 unidades. El fondo no cambia la probabilidad de ninguna granja; solo hace predecible el total. Falla si una misma sequía golpea a todas las granjas a la vez.
4¦El parte de reclamación¦Llega una reclamación: el granizo dañó la cosecha de un agricultor, una pérdida de <b>8000</b> unidades. La póliza tiene un <b>deducible</b> de <b>1000</b> unidades (el agricultor paga esa primera parte) y luego paga el <b>80 %</b> de la pérdida que lo supera. Fija la indemnización.¦Pérdida por encima del deducible = 8000 − 1000 = 7000 unidades, y la póliza paga el 80 %: 0.8 × 7000 = 5600 unidades. El agricultor asume 1000 + 1400 = 2400 unidades, lo que evita reclamaciones mínimas y premia el cuidado.
5¦Leer una tabla de vida¦Una aseguradora de vida usa una <b>tabla de vida</b>. De <b>100 000</b> personas vivas a los <b>40</b> años, <b>99 700</b> siguen vivas a los <b>41</b>. Fija la probabilidad de que una persona de 40 años muera durante ese año, en %.¦Muertes en el año = 100 000 − 99 700 = 300, así que la probabilidad es 300 ÷ 100 000 = 0.003 = 0.3 %. Un año de cobertura para una persona de 40 años se calcula a partir de esta probabilidad.
6¦Dos conductores¦El conductor <b>A</b> tiene un <b>10 %</b> de probabilidad de reclamar este año y el conductor <b>B</b> un <b>4 %</b>. Una reclamación típica cuesta <b>5000</b> unidades. ¿En cuántas unidades supera el coste anual esperado de A al de B?¦A: 0.10 × 5000 = 500 unidades; B: 0.04 × 5000 = 200 unidades. La diferencia es 500 − 200 = 300 unidades, así que un precio basado en el riesgo cobra a A unas 300 unidades más, antes del recargo.
7¦¿Justo para quién?¦Muchos factores ayudan a una aseguradora a predecir las reclamaciones de un conductor. ¿Qué factor considera <b>justo</b> la mayoría de la gente para usar en el precio?¦El historial de conducción sale de las propias decisiones del conductor y puede mejorar, así que la mayoría lo acepta. La edad, el género y la zona donde vive también predicen reclamaciones en promedio, y las aseguradoras dicen que usarlos ajusta el precio al riesgo; pero la gente no puede cambiarlos fácilmente, así que se debaten, y algunos lugares los limitan (la Unión Europea prohíbe fijar precios según el género desde 2012).
8¦Pagado por el pluviómetro¦La lección de las pólizas nuevas: una <b>póliza de índice</b> paga según un número medido en lugar de revisar cada campo. Paga <b>50</b> unidades por cada mm de lluvia de la temporada por debajo de <b>300 mm</b>. Esta temporada el pluviómetro marca <b>260 mm</b>. Fija la indemnización para cada agricultor asegurado.¦Déficit = 300 − 260 = 40 mm, y 40 × 50 = 2000 unidades. Paga rápido sin visitar los campos, pero una granja puede perder su cosecha y no recibir nada si el pluviómetro marca lo normal (esto se llama riesgo de base).
`);
LABELS('es', `
1000 farms¦1000 granjas
pool¦fondo
farmers¦agricultores
chance of a loss¦probabilidad de pérdida
loss¦pérdida
expected claims¦reclamaciones esperadas
claims¦reclamaciones
costs¦costes
fair premium¦prima justa
premium¦prima
loading¦recargo
one farm: loss each year¦una granja: pérdida de cada año
whole pool: average loss per farm¦todo el fondo: pérdida media por granja
year¦año
claim form¦parte de reclamación
deductible¦deducible
paid above it¦se paga por encima
payout¦indemnización
1000 people aged 40¦1000 personas de 40 años
age¦edad
life table¦tabla de vida
alive¦vivas
claim chance (each square = 1 %)¦probabilidad de reclamar (cada cuadro = 1 %)
price gap¦diferencia de precio
cost of a claim¦coste de una reclamación
trigger¦gatillo
rain gauge¦pluviómetro
pays per mm below 300 mm¦paga por mm bajo 300 mm
season rainfall¦lluvia de la temporada
fair premium (units)¦prima justa (unidades)
premium charged (units)¦prima cobrada (unidades)
claim payout (units)¦indemnización (unidades)
yearly chance of death (%)¦probabilidad anual de muerte (%)
extra expected cost (units)¦coste esperado extra (unidades)
index payout (units)¦pago por índice (unidades)
Many independent risks average out¦Muchos riesgos independientes se compensan
Each farm loses its crop in turn¦Cada granja pierde su cosecha por turnos
A big pool lowers each farm's chance¦Un fondo grande baja el riesgo de cada granja
Bad and good years always alternate¦Los años malos y buenos siempre se alternan
The driver's own driving record¦El propio historial de conducción
The driver's age group¦El grupo de edad del conductor
Whether the driver is a man or a woman¦Si el conductor es hombre o mujer
The area where the driver lives¦La zona donde vive el conductor
`);
